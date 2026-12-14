#!/usr/bin/env python3
"""Anonymous live PPP hydrated deep-link QA. GET/HEAD only; never place an order."""
import json
import re
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright

HOSTS = ("pppmtl.com", "www.pppmtl.com")
LOCALES = {
    "en": ("en-CA", "This item is currently unavailable online.", "Back to menu",
           "Add to order", "Increase quantity", "Close"),
    "fr": ("fr-CA", "Cet article est indisponible en ligne pour le moment.", "Retour au menu",
           "Ajouter à la commande", "Augmenter la quantité", "Fermer"),
    "es": ("es", "Este artículo no está disponible en línea por el momento.", "Volver al menú",
           "Añadir al pedido", "Aumentar cantidad", "Cerrar"),
}
VIEWPORTS = {
    "desktop": {"width": 1280, "height": 900},
    "mobile": {"width": 390, "height": 844},
}
TARGETS = ("clean-water", "cheesecake-chocolat-chips", "service-traiteur-noel", "7up")
NDG = "loc-ndg-somerled"


def make_context(browser, host, mode, lang):
    viewport = VIEWPORTS[mode]
    context = browser.new_context(
        viewport=viewport,
        is_mobile=mode == "mobile",
        has_touch=mode == "mobile",
        locale=LOCALES[lang][0],
        service_workers="block",
        reduced_motion="reduce",
    )
    blocked = {"external": 0, "mutation": 0, "credentials": 0}
    errors = []

    def intercept(route):
        request = route.request
        parsed = urlsplit(request.url)
        if request.method not in ("GET", "HEAD"):
            blocked["mutation"] += 1
            route.abort()
        elif request.headers.get("cookie") or request.headers.get("authorization") or request.headers.get("proxy-authorization"):
            blocked["credentials"] += 1
            route.abort()
        elif parsed.scheme != "https" or parsed.hostname not in HOSTS:
            blocked["external"] += 1
            route.abort()
        else:
            route.continue_()

    context.route("**/*", intercept)
    state = json.dumps({
        "lang": lang,
        "preferredLanguage": lang,
        "locationId": NDG,
        "selectedLocationId": NDG,
        "mode": "pickup",
        "cart": [],
    })
    context.add_init_script(
        "if (location.protocol === 'https:' && "
        "['pppmtl.com','www.pppmtl.com'].includes(location.hostname)) {"
        "localStorage.setItem('ppp.session.v1', " + json.dumps(state) + ");"
        "sessionStorage.setItem('ppp.welcome.dismissed.v1','1');}"
    )
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    return context, page, blocked, errors


def cart_is_empty(page):
    return page.evaluate("""() => {
      const state = JSON.parse(localStorage.getItem('ppp.session.v1') || '{}');
      return Array.isArray(state.cart) && state.cart.length === 0;
    }""")


def run_case(browser, host, mode, lang, target):
    context, page, blocked, errors = make_context(browser, host, mode, lang)
    origin = "https://" + host
    _, notice, back, add, increase, close = LOCALES[lang]
    try:
        response = page.goto(
            origin + "/order?item=" + target,
            wait_until="domcontentloaded",
            timeout=30000,
        )
        assert response is not None and response.status == 200, (
            f"deep link returned {response.status if response else 'no response'}"
        )
        expect(page.locator("html")).to_have_attribute("lang", LOCALES[lang][0], timeout=20000)
        dialog = page.locator('[role="dialog"][aria-label]')
        expect(dialog).to_have_count(1, timeout=20000)
        expect(dialog).to_be_visible()
        expect(dialog).to_have_attribute("aria-modal", "true")
        assert parse_qs(urlsplit(page.url).query).get("item") == [target]
        dialog_text = dialog.inner_text()
        button_texts = dialog.get_by_role("button").all_text_contents()
        button_count = dialog.get_by_role("button").count()
        add_count = dialog.get_by_role("button", name=add, exact=False).count()
        field_count = dialog.locator("input,textarea,select").count()
        price_lines = [line.strip() for line in dialog_text.splitlines() if "$" in line]
        print(
            f"OBSERVE host={host} mode={mode} locale={lang} item={target} "
            f"dialog_text={json.dumps(dialog_text[:500], ensure_ascii=False)} "
            f"buttons={json.dumps(button_texts, ensure_ascii=False)} "
            f"button_count={button_count} add_count={add_count} "
            f"fields={field_count} price_lines={json.dumps(price_lines)}",
            flush=True,
        )
        box = dialog.bounding_box()
        viewport = VIEWPORTS[mode]
        assert box and box["x"] >= -1 and box["x"] + box["width"] <= viewport["width"] + 1
        assert box["y"] >= -1 and box["y"] + box["height"] <= viewport["height"] + 1

        if target != "7up":
            # Fast-fail on the actual DOM state instead of waiting 15s for a
            # count that is already wrong on the public site.
            assert button_count == 1, f"stale item exposes {button_count} buttons: {button_texts}"
            assert button_texts[0].strip() == back, f"unexpected exit button: {button_texts}"
            assert field_count == 0, f"stale item exposes form fields: {field_count}"
            structure_count = dialog.locator("[data-sheet-group],a[href]").count()
            assert structure_count == 0, f"stale item exposes options/links: {structure_count}"
            assert not price_lines, f"stale item still exposes prices: {price_lines}"
            expect(dialog.get_by_text(notice, exact=True)).to_be_visible()
            described = dialog.get_attribute("aria-describedby")
            assert described and dialog.locator("[id=" + json.dumps(described) + "]").inner_text() == notice
            exit_button = dialog.get_by_role("button", name=back, exact=True)
            expect(exit_button).to_be_focused()
            page.keyboard.press("Tab")
            expect(exit_button).to_be_focused()
            page.keyboard.press("Shift+Tab")
            expect(exit_button).to_be_focused()
            exit_button.click()
            expect(dialog).to_have_count(0)
            page.wait_for_function("!new URL(location.href).searchParams.has('item')")
            assert urlsplit(page.url).path == "/order"
            assert cart_is_empty(page)
            dialog = page.goto(
                origin + "/order?item=" + target,
                wait_until="domcontentloaded",
                timeout=30000,
            )
            assert dialog is not None and dialog.status == 200
            dialog = page.locator('[role="dialog"][aria-label]')
            expect(dialog).to_be_visible()
            page.keyboard.press("Escape")
            expect(dialog).to_have_count(0)
            page.wait_for_function("!new URL(location.href).searchParams.has('item')")
        else:
            expect(dialog.get_by_text(notice, exact=True)).to_have_count(0)
            add_button = dialog.get_by_role("button", name=add, exact=False)
            expect(add_button).to_have_count(1)
            expect(add_button).to_be_enabled()
            expect(add_button).to_have_attribute("aria-disabled", "false")
            expect(dialog.get_by_role("button", name=increase, exact=True)).to_be_visible()
            # Positive control only: inspect Add, never click it.
            dialog.get_by_role("button", name=close, exact=True).click()
            expect(dialog).to_have_count(0)

        assert cart_is_empty(page), "browser cart changed"
        assert blocked["mutation"] == 0, f"non-GET request attempted: {blocked['mutation']}"
        assert blocked["credentials"] == 0, f"credentialed request blocked: {blocked['credentials']}"
        assert not errors, "page JS error: " + "; ".join(errors[:3])
        print(
            f"PASS host={host} mode={mode} locale={lang} item={target} "
            f"external_blocked={blocked['external']} mutation=0 credentials=0",
            flush=True,
        )
        return True
    except Exception as error:
        print(
            f"FAIL host={host} mode={mode} locale={lang} item={target} "
            f"external_blocked={blocked['external']} mutation={blocked['mutation']} "
            f"reason={str(error)[:900]}",
            flush=True,
        )
        return False
    finally:
        context.close()



def run_health(browser, host):
    context, page, blocked, errors = make_context(browser, host, "desktop", "en")
    try:
        response = page.goto(
            "https://" + host + "/healthz",
            wait_until="domcontentloaded",
            timeout=30000,
        )
        assert response is not None and response.status == 200, (
            f"healthz returned {response.status if response else 'no response'}"
        )
        health = response.json()
        commit = str(health.get("commit", "")).lower()
        assert health.get("status") == "ok" and health.get("service") == "pppmtl"
        assert re.fullmatch(r"[a-f0-9]{40}", commit), f"invalid served commit: {commit}"
        assert blocked["mutation"] == 0 and blocked["credentials"] == 0
        assert not errors, "health page JS error: " + "; ".join(errors[:3])
        print(f"HEALTH host={host} status=ok served_commit={commit}", flush=True)
        return True
    except Exception as error:
        print(f"HEALTH_FAIL host={host} reason={str(error)[:500]}", flush=True)
        return False
    finally:
        context.close()



def run_mobile_catalog(browser, host):
    context, page, blocked, errors = make_context(browser, host, "desktop", "en")
    try:
        response = page.goto(
            "https://" + host + "/api/mobile/v1/catalog",
            wait_until="domcontentloaded",
            timeout=30000,
        )
        assert response is not None and response.status == 200, (
            f"mobile catalog returned {response.status if response else 'no response'}"
        )
        catalog = response.json()
        items = catalog.get("items")
        assert isinstance(items, list), "mobile catalog has no items array"
        ids = {item.get("id") for item in items if isinstance(item, dict)}
        stale_ids = {"clean-water", "cheesecake-chocolat-chips", "service-traiteur-noel"}
        noel = next(
            (item for item in items if isinstance(item, dict) and item.get("id") == "service-traiteur-noel"),
            None,
        )
        checkout = catalog.get("checkout", {})
        print(
            f"MOBILE_CATALOG host={host} items={len(items)} "
            f"stale_present={json.dumps(sorted(ids & stale_ids))} "
            f"noel_orderable={bool(noel and noel.get('orderable'))} "
            f"noel_price={noel.get('price') if noel else None} "
            f"online_ordering={checkout.get('onlineOrdering') if isinstance(checkout, dict) else None}",
            flush=True,
        )
        assert not (ids & stale_ids), f"public mobile catalog exposes stale IDs: {sorted(ids & stale_ids)}"
        assert "7up" in ids, "mobile catalog lost positive control 7up"
        assert blocked["mutation"] == 0 and blocked["credentials"] == 0
        assert not errors, "mobile catalog JS error: " + "; ".join(errors[:3])
        return True
    except Exception as error:
        print(f"MOBILE_CATALOG_FAIL host={host} reason={str(error)[:500]}", flush=True)
        return False
    finally:
        context.close()


def main():
    results = []
    total_external = 0
    total_mutations = 0
    expect.set_options(timeout=15000)
    health_results = []
    catalog_results = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        for host in HOSTS:
            health_results.append(run_health(browser, host))
            catalog_results.append(run_mobile_catalog(browser, host))
            for mode in VIEWPORTS:
                for lang in LOCALES:
                    for target in TARGETS:
                        results.append(run_case(browser, host, mode, lang, target))
        browser.close()
    health_passed = sum(health_results)
    catalog_passed = sum(catalog_results)
    passed = sum(results)
    print(f"LIVE_HEALTH_PASS={health_passed}/{len(health_results)}", flush=True)
    print(f"LIVE_CATALOG_PASS={catalog_passed}/{len(catalog_results)}", flush=True)
    print(
        f"LIVE_BROWSER_QA_PASS={passed}/{len(results)} "
        f"scope=anonymous_live_readonly hosts={len(HOSTS)} "
        f"viewports={len(VIEWPORTS)} locales={len(LOCALES)} items={len(TARGETS)}",
        flush=True,
    )
    return 0 if all(results) and all(health_results) and all(catalog_results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
