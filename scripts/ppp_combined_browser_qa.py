"""Combined #88/#91 acceptance, fixed candidate and read-only isolated runtime."""
import json
import re
import sys
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, build_opener
from playwright.sync_api import expect
import ppp_candidate_browser_qa as harness

item_case = harness.run_case
ITEMS = tuple(harness.TARGETS)
original_health = harness.health
import ppp_location_browser_qa as location
import ppp_live_catalog_proof as proof

CANDIDATE = "5c3206dbd1df72c3c75a0d4749d833c7f88d71be"
STALE = ITEMS[:3]
COUNTS = {k: [0, 0] for k in ("item", "location", "cross")}
CATALOGUE = []
CHECKED = False

def capture(path):
    records = {}
    for host in proof.HOSTS:
        try:
            before = proof.health(host)
            body = proof.get(host, "/api/public/clover-menu", "application/json")
            after = proof.health(host)
            assert before == after
            records[host] = {"sha": before, "feed": json.loads(body)}
            print(f"CAPTURE_OK host={host} release={before}", flush=True)
        except Exception as err:
            records[host] = {"error": type(err).__name__}
            print(f"CAPTURE_UNVERIFIED host={host} type={type(err).__name__}", flush=True)
    Path(path).write_text(json.dumps(records), encoding="utf-8")

def local_catalogue(root, captured):
    mapping = proof.read_map((root / "src/config/clover-item-map.ts").read_text(encoding="utf-8"))
    snapshot = json.loads((root / "src/data/clover/inventory.snapshot.json").read_text(encoding="utf-8"),
                          parse_float=Decimal)
    url = harness.ORIGIN + "/api/mobile/v1/catalog"
    req = Request(url, method="GET", headers={"Accept": "application/json"})
    with build_opener(proof.NoRedirect()).open(req, timeout=15) as response:
        assert response.status == 200 and response.geturl() == url
        assert response.headers.get_content_type() == "application/json"
        raw = response.read(proof.LIMIT + 1)
        assert len(raw) <= proof.LIMIT
        mobile = json.loads(raw, parse_float=Decimal)
    observed, cats = proof.mobile_offers(mobile)
    assert len(observed) == 173 and cats == 17
    assert not any(s in observed for s in STALE) and "7up" in observed
    print(f"LOCAL_MOBILE_HTTP=200 offers={len(observed)} categories={cats} stale_absent=3 positive_7up=True", flush=True)
    expected, _ = proof.clover_offers(snapshot, mapping)
    diff = proof.differences(expected, observed, mapping)
    ok = not diff and len(expected) == 173
    CATALOGUE.append(ok)
    print(f"COMBINED_SNAPSHOT_PARITY={len(observed)-len(diff)}/{len(observed)} errors={diff}", flush=True)
    captures = json.loads(Path(captured).read_text(encoding="utf-8"), parse_float=Decimal)
    feeds = {}
    shas = set()
    for host in proof.HOSTS:
        record = captures.get(host, {})
        if "feed" not in record:
            CATALOGUE.append(False)
            print(f"COMBINED_PUBLIC_PARITY host={host} UNVERIFIED", flush=True)
            continue
        shas.add(record["sha"])
        expected, _ = proof.clover_offers(record["feed"], mapping)
        feeds[host] = expected
        diff = proof.differences(expected, observed, mapping)
        exact = sum(expected.get(s) == sig for s, sig in observed.items())
        ok = not diff
        CATALOGUE.append(ok)
        print(f"COMBINED_PUBLIC_PARITY host={host} exact={exact}/{len(observed)} expected={len(expected)} errors={diff}", flush=True)
    same = len(feeds) == 2 and len(shas) == 1 and feeds[proof.HOSTS[0]] == feeds[proof.HOSTS[1]]
    CATALOGUE.append(same)
    print(f"CAPTURE_HOSTS_NORMALIZED_PARITY={same} scope=read_only_public_capture_vs_local_candidate", flush=True)

def health_and_catalogue():
    global CHECKED
    original_health()
    if not CHECKED:
        CHECKED = True
        try:
            local_catalogue(Path(sys.argv[1]), sys.argv[2])
        except Exception as err:
            CATALOGUE.append(False)
            print(f"COMBINED_LOCAL_CATALOGUE_ERROR={type(err).__name__}: {str(err)[:200]}", flush=True)

def cross_case(browser, mode, lang, target):
    ctx = browser.new_context(viewport=harness.VIEWPORTS[mode], is_mobile=mode == "mobile",
                              has_touch=mode == "mobile", locale=harness.LOCALES[lang][0],
                              service_workers="block", reduced_motion="reduce")
    blocked = {"external": 0, "mutation": 0}
    errors = []
    def intercept(route):
        request = route.request
        parsed = urlsplit(request.url)
        if request.method not in ("GET", "HEAD"):
            blocked["mutation"] += 1
            route.abort()
        elif (parsed.scheme, parsed.netloc) != ("http", "127.0.0.1:4173"):
            blocked["external"] += 1
            route.abort()
        else:
            route.continue_()
    ctx.route("**/*", intercept)
    state = json.dumps({"lang": lang, "preferredLanguage": lang, "locationId": location.NDG,
                        "selectedLocationId": location.SL, "mode": "pickup", "cart": []})
    ctx.add_init_script("if(location.origin === " + json.dumps(harness.ORIGIN) + ") {"
                        "if (!localStorage.getItem('ppp.session.v1')) localStorage.setItem('ppp.session.v1', "
                        + json.dumps(state) + "); sessionStorage.setItem('ppp.welcome.dismissed.v1','1');}")
    page = ctx.new_page()
    page.on("pageerror", lambda err: errors.append(str(err)))
    try:
        # The stale link cannot bypass Saint-Léonard's storefront gate.
        location.visit(page, "/order?item=" + target, lang)
        location.selected(page, location.SL)
        location.check_order(page, lang, location.SL, item=True)
        # Switch in the actual blocked route, retaining the deep link.
        page.locator("main").get_by_role("button", name=location.COPY[lang]["switch"], exact=True).click()
        location.choose_location(page, lang, location.NDG)
        dialog = page.locator('[role="dialog"][aria-label]')
        expect(dialog).to_have_count(1)
        _, notice, back, add, _, _ = harness.LOCALES[lang]
        expect(dialog.get_by_text(notice, exact=True)).to_be_visible()
        expect(dialog.get_by_role("button")).to_have_count(1)
        expect(dialog.get_by_role("button", name=add, exact=False)).to_have_count(0)
        expect(dialog.locator("input,textarea,select,[data-sheet-group],a[href]")).to_have_count(0)
        dialog.get_by_role("button", name=back, exact=True).click()
        expect(dialog).to_have_count(0)
        harness.no_item_in_url(page)
        # Same guest and candidate: visible home/menu counts match the local API.
        location.visit(page, "/", lang)
        hero, _ = location.check_home(page, lang, location.NDG)
        count_words = {"en": "items", "fr": "articles", "es": "artículos"}
        expect(hero.get_by_text(re.compile(r"\b173 " + count_words[lang] + r"\b"))).to_be_visible()
        location.visit(page, "/menu", lang)
        menu_words = {"en": "products", "fr": "produits", "es": "productos"}
        expect(page.locator("main").get_by_text(re.compile(r"\b173 " + menu_words[lang] + r"\b"))).to_be_visible()
        harness.assert_cart_empty(page)
        assert blocked["mutation"] == 0 and not errors
        print(f"PASS phase=cross mode={mode} locale={lang} item={target} SL_to_NDG=true home_menu_173=true external_requests_blocked={blocked['external']}", flush=True)
        return True
    except Exception as err:
        print(f"FAIL phase=cross mode={mode} locale={lang} item={target} reason={str(err)[:700]}", flush=True)
        return False
    finally:
        ctx.close()

def run_case(browser, mode, lang, target):
    phase, key = target.split(":", 1)
    result = {"item": item_case, "location": location.run_case, "cross": cross_case}[phase](browser, mode, lang, key)
    COUNTS[phase][1] += 1
    COUNTS[phase][0] += bool(result)
    return result

if __name__ == "__main__":
    if sys.argv[1] == "capture":
        capture(sys.argv[2])
        raise SystemExit(0)
    harness.CANDIDATE = CANDIDATE
    harness.TARGETS = (tuple("item:" + item for item in ITEMS)
                       + tuple("location:" + loc for loc in location.LOCATIONS)
                       + tuple("cross:" + item for item in STALE))
    harness.health = health_and_catalogue
    harness.run_case = run_case
    status = harness.main()
    print("COMBINED_BROWSER_COUNTS=" + json.dumps(COUNTS), flush=True)
    print(f"COMBINED_HERO_LABEL_CHECKS={location.LABEL_CHECKS} GAPS={len(location.LABEL_GAPS)}", flush=True)
    print(f"COMBINED_CATALOGUE_CHECKS={sum(CATALOGUE)}/{len(CATALOGUE)}", flush=True)
    expected = {"item": [24, 24], "location": [36, 36], "cross": [18, 18]}
    raise SystemExit(status or COUNTS != expected or location.LABEL_CHECKS != 108
                     or bool(location.LABEL_GAPS) or CATALOGUE != [True] * 4)
