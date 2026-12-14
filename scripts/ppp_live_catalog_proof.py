"""PPP public catalogue acceptance probe: anonymous GET only, never writes or opens checkout."""
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener

HOSTS = ("pppmtl.com", "www.pppmtl.com")
TARGETS = ("clean-water", "cheesecake-chocolat-chips", "service-traiteur-noel", "7up")
SHA = re.compile(r"[0-9a-f]{40}")
MAP = Path(__file__).resolve().parents[1] / "src/config/clover-item-map.ts"
LIMIT = 4_000_000

class Invalid(ValueError):
    pass

def require(ok, reason):
    if not ok:
        raise Invalid(reason)

def read_map(text):
    pairs = re.findall(r'\bsite:\s*"([^"]+)"\s*,\s*clover:\s*"([^"]+)"', text)
    require(pairs and len(pairs) == len(re.findall(r'\bsite:\s*"', text)), "map_parse")
    require(len(dict(pairs)) == len(pairs) == len({v for _, v in pairs}), "map_duplicate")
    require(all(t in dict(pairs) for t in TARGETS), "map_targets")
    return dict(pairs)

def index(rows, key="id"):
    require(isinstance(rows, list), "not_list")
    result = {}
    for row in rows:
        require(isinstance(row, dict), "not_object")
        ident = row.get(key)
        require(isinstance(ident, str) and bool(ident), "bad_id")
        require(ident not in result, "duplicate_id")
        result[ident] = row
    return result

def integer(value):
    require(type(value) is int, "not_integer")
    return value

def cents(value):
    require(type(value) in (int, float, Decimal), "invalid_money")
    n = Decimal(str(value)) * 100
    require(n.is_finite() and n == n.to_integral_value(), "fractional_cent")
    return int(n)

def boolean(value):
    require(type(value) is bool, "not_boolean")
    return value

def ids(value):
    require(isinstance(value, list) and all(isinstance(x, str) and x for x in value),
            "invalid_id_list")
    require(len(value) == len(set(value)), "duplicate_reference")
    return value

def group_signature(group_id, minimum, maximum, choices):
    require(0 <= minimum <= maximum <= len(choices), "invalid_group_bounds")
    return (group_id, minimum, maximum, tuple(sorted(choices.items())))

def clover_offers(feed, mapping):
    categories = index(feed["categories"])
    inventory = index(feed["items"])
    groups = index(feed["modifierGroups"])
    require(categories and inventory, "empty_clover")
    expected = {}
    for site, clover_id in mapping.items():
        row = inventory.get(clover_id)
        if row is None:
            continue
        category_ids = ids(row["categoryIds"])
        require(all(c in categories for c in category_ids), "unknown_category")
        if not category_ids or not boolean(row["available"]):
            continue
        signatures = []
        for gid in ids(row["modifierGroupIds"]):
            require(gid in groups, "unknown_group")
            group = groups[gid]
            require(isinstance(group["name"], str), "invalid_group_name")
            # siteGroupsFor excludes suggested cross-sells and unavailable choices.
            if re.search("sugg", group["name"], re.I):
                continue
            choices = {slug: integer(m["price"]) for slug, m in
                       index(group["modifiers"], "slug").items() if boolean(m["available"])}
            if not choices:
                continue
            maximum = min(integer(group["max"]), len(choices))
            minimum = min(integer(group["min"]), maximum)
            signatures.append(group_signature(gid, minimum, maximum, choices))
        expected[site] = (integer(row["price"]), tuple(sorted(signatures)))
    require(expected, "empty_expected_offers")
    return expected, (len(inventory), len(categories), len(groups))

def mobile_offers(feed):
    categories = index(feed["categories"])
    inventory = index(feed["items"])
    require(categories and inventory, "empty_mobile")
    offers = {}
    for site, row in inventory.items():
        require(row["categoryId"] in categories, "unknown_mobile_category")
        require(boolean(row["orderable"]), "nonorderable_mobile_row")
        signatures = []
        for gid, group in index(row["modifierGroups"]).items():
            choices = {cid: cents(choice["priceDelta"]) for cid, choice in
                       index(group["choices"]).items()}
            minimum, maximum = integer(group["min"]), integer(group["max"])
            require(boolean(group["required"]) == (minimum > 0), "required_mismatch")
            signatures.append(group_signature(gid, minimum, maximum, choices))
        offers[site] = (cents(row["price"]), tuple(sorted(signatures)))
    return offers, len(categories)

def differences(expected, observed, mapping):
    # Unknown observed IDs are counted, not printed. Only known public site IDs are logged.
    errors = []
    errors.extend("missing_offer:" + s for s in sorted(expected.keys() - observed.keys()))
    errors.extend("unexpected_offer:" + s for s in sorted(observed.keys() - expected.keys())
                  if s in mapping)
    unknown = len(observed.keys() - mapping.keys())
    if unknown:
        errors.append("unmapped_mobile_count:" + str(unknown))
    for s in sorted(expected.keys() & observed.keys()):
        if expected[s][0] != observed[s][0]:
            errors.append("price:" + s)
        if expected[s][1] != observed[s][1]:
            errors.append("options:" + s)
    return errors

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def get(host, path, accept):
    require(host in HOSTS, "unexpected_host")
    url = "https://" + host + path
    request = Request(url, method="GET", headers={
        "Accept": accept, "Cache-Control": "no-cache, no-store, max-age=0",
        "Pragma": "no-cache", "User-Agent": "PPPMTL-public-catalog-proof/2026-12-13",
    })
    with build_opener(NoRedirect()).open(request, timeout=20) as response:
        require(response.status == 200 and response.geturl() == url, "unexpected_response")
        content_type = response.headers.get_content_type()
        require(content_type == accept, "unexpected_content_type")
        data = response.read(LIMIT + 1)
        require(len(data) <= LIMIT, "oversized_response")
        print(f"GET {host}{path} HTTP 200 type={content_type} bytes={len(data)} "
              f"sha256={hashlib.sha256(data).hexdigest()[:16]}", flush=True)
        return data

def get_json(host, path):
    body = json.loads(get(host, path, "application/json"), parse_float=Decimal)
    require(isinstance(body, dict), "not_json_object")
    return body

def health(host):
    obj = get_json(host, "/healthz")
    value = obj.get("commit")
    require(obj.get("status") == "ok" and obj.get("service") == "pppmtl"
            and isinstance(value, str) and SHA.fullmatch(value), "invalid_health")
    return value

def safely(fn, errors, label):
    try:
        return fn()
    except HTTPError as e:
        errors.append(f"{label}:HTTP_{e.code}")
    except (URLError, TimeoutError, OSError) as e:
        errors.append(f"{label}:NETWORK_{type(e).__name__}")
    except (Invalid, KeyError, TypeError, ValueError, ArithmeticError) as e:
        errors.append(f"{label}:INVALID_{str(e) if isinstance(e, Invalid) else type(e).__name__}")
    return None

def run():
    print("PPP public GET-only catalogue audit " + datetime.now(timezone.utc).isoformat(), flush=True)
    mapping = read_map(MAP.read_text(encoding="utf-8"))
    print(f"mapped_slots={len(mapping)}", flush=True)
    errors, results = [], {}
    for host in HOSTS:
        before = safely(lambda: health(host), errors, host + ":health_before")
        live = safely(lambda: clover_offers(get_json(host, "/api/public/clover-menu"), mapping),
                      errors, host + ":clover")
        mobile = safely(lambda: mobile_offers(get_json(host, "/api/mobile/v1/catalog")),
                        errors, host + ":mobile")
        if live is not None and mobile is not None:
            expected, counts = live
            observed, category_count = mobile
            diff = differences(expected, observed, mapping)
            errors.extend(host + ":" + e for e in diff)
            exact = sum(expected.get(s) == sig for s, sig in observed.items())
            print(f"{host} clover_items={counts[0]} categories={counts[1]} groups={counts[2]} "
                  f"expected={len(expected)} mobile={len(observed)} mobile_categories={category_count} "
                  f"exact={exact}/{len(observed)} parity={not diff}", flush=True)
            for target in TARGETS:
                print(f"{host} target={target} live_offer={target in expected} "
                      f"mobile_offer={target in observed}", flush=True)
            if "7up" not in expected:
                errors.append(host + ":positive_control_unavailable")
            results[host] = (expected, observed)
        for target in TARGETS:
            path = "/order?" + urlencode({"item": target})
            safely(lambda: require(b"<html" in get(host, path, "text/html").lower(),
                                   "missing_html"), errors, host + ":" + target)
        after = safely(lambda: health(host), errors, host + ":health_after")
        print(f"{host} release_before={before} release_after={after}", flush=True)
        if not before or before != after:
            errors.append(host + ":release_not_stable")
        results.setdefault(host, (None, None))
        results[host] += (before, after)
    a, b = (results[h] for h in HOSTS)
    if a[:2] != b[:2]:
        errors.append("apex_www_catalogue_mismatch")
    if not a[2] or a[2] != b[2]:
        errors.append("apex_www_release_mismatch")
    print("DEEP_LINK_SCOPE=HTTP_HTML_ONLY; hydrated dialogs and locale need browser QA", flush=True)
    for error in errors:
        print("FAIL=" + error, flush=True)
    print(f"CATALOGUE_PROBE_VALID={not errors} failures={len(errors)}", flush=True)
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(run())
