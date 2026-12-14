#!/usr/bin/env python3
"""Anonymous production readiness proof for PPP/ON2GO.

GET/HEAD only. It never authenticates, writes, opens checkout, creates an order,
calls a deploy endpoint, or prints secret values.
"""
from __future__ import annotations

import json
import os
import re
import ssl
import sys
from urllib.error import HTTPError
from urllib.parse import urlparse
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen

SHA_RE = re.compile(r"^[0-9a-f]{40}$")
MAX_JSON = 4_000_000
UA = "PPPMTL-readiness-proof/2026-12-14"


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def fail(msg: str) -> None:
    print(f"FAIL={msg}", flush=True)
    raise SystemExit(1)


def read(url: str, *, max_bytes: int = MAX_JSON) -> tuple[int, str, bytes]:
    req = Request(
        url,
        method="GET",
        headers={
            "Accept": "application/json,text/html;q=0.8",
            "Cache-Control": "no-cache, no-store, max-age=0",
            "Pragma": "no-cache",
            "User-Agent": UA,
        },
    )
    with urlopen(req, timeout=25, context=ssl.create_default_context()) as res:
        body = res.read(max_bytes + 1)
        if len(body) > max_bytes:
            fail("oversized_response")
        return res.status, res.geturl(), body


def json_get(url: str) -> dict:
    status, final, body = read(url)
    if status != 200 or final != url:
        fail(f"unexpected_json_response:{status}")
    try:
        value = json.loads(body)
    except json.JSONDecodeError:
        fail("invalid_json")
    if not isinstance(value, dict):
        fail("json_not_object")
    return value


def html_get(url: str) -> str:
    status, final, body = read(url, max_bytes=2_000_000)
    if status != 200 or final != url:
        fail(f"unexpected_html_response:{status}")
    return body.decode("utf-8", "replace")


def coolify_public_root() -> None:
    url = "https://coolify.takatak.ca/"
    req = Request(url, method="GET", headers={"User-Agent": UA, "Cache-Control": "no-cache"})
    initial = None
    location = None
    try:
        with build_opener(NoRedirect()).open(req, timeout=20) as res:
            initial = res.status
            location = res.headers.get("Location")
    except HTTPError as exc:
        initial = exc.code
        location = exc.headers.get("Location")

    print(f"COOLIFY_INITIAL_HTTP={initial}", flush=True)
    if location:
        parsed = urlparse(location)
        print(f"COOLIFY_REDIRECT_PATH={parsed.path or '/'}", flush=True)
    if initial not in (200, 301, 302, 303, 307, 308):
        fail(f"coolify_initial_http_{initial}")

    follow_req = Request(url, method="GET", headers={"User-Agent": UA, "Cache-Control": "no-cache"})
    try:
        with urlopen(follow_req, timeout=20, context=ssl.create_default_context()) as res:
            status = res.status
            final = res.geturl()
    except HTTPError as exc:
        # An unauthenticated Coolify login gate may deliberately answer 401.
        # The TLS handshake and redirect chain still completed successfully.
        status = exc.code
        final = exc.geturl()
    parsed = urlparse(final)
    print(f"COOLIFY_FINAL_HTTP={status}", flush=True)
    print(f"COOLIFY_FINAL_HOST={parsed.hostname or ''}", flush=True)
    print("COOLIFY_TLS_VERIFIED=true", flush=True)
    print(
        f"COOLIFY_PUBLIC_REACHABLE={str(status in (200, 401) and parsed.hostname == 'coolify.takatak.ca').lower()}",
        flush=True,
    )
    if status not in (200, 401) or parsed.hostname != "coolify.takatak.ca":
        fail("coolify_public_not_reachable")


def ppp_public_readiness() -> None:
    expected = os.environ.get("EXPECTED_MAIN_SHA", "").strip()
    if not SHA_RE.fullmatch(expected):
        fail("invalid_expected_main_sha")

    health = json_get("https://pppmtl.com/healthz")
    served = health.get("commit")
    ok = (
        health.get("status") == "ok"
        and health.get("service") == "pppmtl"
        and isinstance(served, str)
        and SHA_RE.fullmatch(served)
    )
    print("PPP_HEALTH_HTTP=200", flush=True)
    print(f"PPP_SERVED_SHA={served}", flush=True)
    print(f"PPP_SHA_EQUALS_MAIN={served == expected}", flush=True)
    if not ok or served != expected:
        fail("ppp_health_or_sha")

    mobile = json_get("https://pppmtl.com/api/mobile/v1/catalog")
    checkout = mobile.get("checkout")
    items = mobile.get("items")
    categories = mobile.get("categories")
    if not isinstance(checkout, dict) or not isinstance(items, list) or not isinstance(categories, list):
        fail("invalid_mobile_catalog_shape")

    online = checkout.get("onlineOrdering")
    card = checkout.get("card")
    interac = checkout.get("interac")
    if not all(isinstance(v, bool) for v in (online, card, interac)):
        fail("invalid_checkout_flags")

    item_count = len(items)
    category_count = len(categories)
    print(f"MOBILE_ITEMS={item_count}", flush=True)
    print(f"MOBILE_CATEGORIES={category_count}", flush=True)
    print(f"ONLINE_ORDERING_READY={str(online).lower()}", flush=True)
    print(f"CARD_READY={str(card).lower()}", flush=True)
    print(f"INTERAC_ENABLED={str(interac).lower()}", flush=True)

    # In current production source, onlineOrdering=true is derived server-side from:
    # PPP_ORDER_ACCESS_SECRET + Clover location mapping + merchant id + Hosted Checkout
    # key + webhook secret + REST token + durable DATABASE_URL presence.
    if online is not True or card is not True:
        fail("online_ordering_not_ready")

    # Resolve search-index/cache ambiguity with direct no-cache HTML from the live host.
    home = html_get("https://pppmtl.com/")
    menu = html_get("https://pppmtl.com/menu")
    home_match = re.search(r"—\s*(\d+)\s+items,\s*pickup or delivery\.", home, re.I)
    menu_match = re.search(r"(\d+)\s+categories\s*[·&middot;]+\s*(\d+)\s+products", menu, re.I)
    if not home_match or not menu_match:
        fail("public_html_count_marker_missing")
    home_items = int(home_match.group(1))
    menu_categories = int(menu_match.group(1))
    menu_items = int(menu_match.group(2))
    print(f"HOME_DIRECT_ITEMS={home_items}", flush=True)
    print(f"MENU_DIRECT_ITEMS={menu_items}", flush=True)
    print(f"MENU_DIRECT_CATEGORIES={menu_categories}", flush=True)
    print(
        f"PUBLIC_HTML_MOBILE_COUNT_MATCH={str(home_items == menu_items == item_count and menu_categories == category_count).lower()}",
        flush=True,
    )
    if home_items != item_count or menu_items != item_count or menu_categories != category_count:
        fail("public_html_mobile_count_mismatch")

    clover = json_get("https://pppmtl.com/api/public/clover-menu")
    items_live = clover.get("items")
    categories_live = clover.get("categories")
    groups_live = clover.get("modifierGroups")
    if not isinstance(items_live, list) or not isinstance(categories_live, list) or not isinstance(groups_live, list):
        fail("invalid_clover_live_menu")
    print(f"CLOVER_LIVE_ITEMS={len(items_live)}", flush=True)
    print(f"CLOVER_LIVE_CATEGORIES={len(categories_live)}", flush=True)
    print(f"CLOVER_LIVE_GROUPS={len(groups_live)}", flush=True)
    print("CLOVER_READ_PATH_OK=true", flush=True)


def main() -> int:
    coolify_public_root()
    ppp_public_readiness()
    print("READINESS_PROBE_VALID=true", flush=True)
    print("MUTATION=0", flush=True)
    print("AUTH_CREDENTIALS=0", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
