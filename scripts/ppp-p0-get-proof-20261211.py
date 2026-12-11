#!/usr/bin/env python3
"""PPP P0 anonymous GET-only release probe. Never sends an order or uses credentials."""
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

TARGET_MAIN = "84cb2f461e51fa232c97e0a03db181f88c236e1a"
HOSTS = ("pppmtl.com", "www.pppmtl.com")
PATHS = ("/healthz", "/orders", "/support/order", "/locations/saint-leonard")

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *_args):
        return None

http = build_opener(NoRedirect())
failures = []
served = {}
stamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
print(f"PPP P0 anonymous GET-only audit at {stamp} target_main={TARGET_MAIN}", flush=True)

for host in HOSTS:
    base = "https://" + host
    for path in PATHS:
        url = base + path
        # No session, no cookies, no authorization, no POST, no marketplace or finance APIs.
        req = Request(
            url,
            method="GET",
            headers={
                "Accept": "application/json" if path == "/healthz" else "text/html",
                "Cache-Control": "no-store, no-cache, max-age=0",
                "Pragma": "no-cache",
                "User-Agent": "PPPMTL-public-readonly-release-proof/2026-12-11",
            },
        )
        try:
            with http.open(req, timeout=20) as resp:
                status = resp.status
                actual = resp.url
                kind = resp.headers.get("Content-Type", "")
                payload = resp.read(2_000_000)
        except HTTPError as err:
            print(f"host={host} path={path} HTTP_ERROR={err.code}", flush=True)
            failures.append(f"{host}{path} HTTP {err.code}")
            continue
        except (URLError, TimeoutError, OSError) as err:
            print(f"host={host} path={path} NETWORK_ERROR={type(err).__name__}", flush=True)
            failures.append(f"{host}{path} {type(err).__name__}")
            continue
        if status != 200 or urlsplit(actual).hostname != host:
            failures.append(f"{host}{path} unexpected_status_or_redirect")
        digest = hashlib.sha256(payload).hexdigest()
        print(f"host={host} path={path} http={status} type={kind.split(';')[0]} bytes={len(payload)} sha256={digest[:16]}", flush=True)
        if path == "/healthz":
            try:
                health = json.loads(payload)
                commit = health.get("commit", "")
                healthy = health.get("status") == "ok" and health.get("service") == "pppmtl"
                valid = bool(re.fullmatch("[a-f0-9]{40}", str(commit)))
            except (ValueError, UnicodeDecodeError, TypeError, AttributeError):
                commit, healthy, valid = "invalid", False, False
            served[host] = str(commit)
            print(f"host={host} HEALTH status_ok={healthy} sha_valid={valid} served={commit} equals_target={commit == TARGET_MAIN}", flush=True)
            if not (healthy and valid):
                failures.append(f"{host} invalid_health")
        else:
            html = payload.decode("utf-8", "replace")
            has_doctype = "<html" in html.lower()
            print(f"host={host} path={path} html_document={has_doctype}", flush=True)
            if not has_doctype or not kind.lower().startswith("text/html"):
                failures.append(f"{host}{path} not_html")
            if path == "/orders":
                old_notice = "as soon as online ordering opens" in html.lower()
                page_title = "my orders" in html.lower()
                print(f"host={host} ORDERS old_opening_notice={old_notice} my_orders_in_html={page_title}", flush=True)
                if old_notice:
                    failures.append(f"{host}{path} old_notice")
            elif path == "/support/order":
                help_title = "order help" in html.lower() or "find your" in html.lower()
                print(f"host={host} SUPPORT_ORDER route_marker={help_title} html_initial_checked=True", flush=True)
                if not help_title:
                    failures.append(f"{host}{path} missing_route_marker")
            else:
                marker_335 = "33598081" in html
                marker_280 = "28040070" in html
                print(f"host={host} SAINT_LEONARD_RAW_SSR inactive_33598081={marker_335} ndg_28040070={marker_280}", flush=True)
                if marker_335 or marker_280:
                    failures.append(f"{host}{path} inactive_store_in_ssr")

print(f"MAIN_RELEASE_MATCHES_BOTH={len(served) == 2 and all(v == TARGET_MAIN for v in served.values())}", flush=True)
print(f"PROBE_VALID={not failures} failures={len(failures)}", flush=True)
for fail in failures:
    print(f"FAIL={fail}", flush=True)
# A valid observation is not a production certification if the version is stale.
if any(v != TARGET_MAIN for v in served.values()):
    print("NOTICE: public runtime != source main; no deployment was performed.", flush=True)
sys.exit(1 if failures else 0)
