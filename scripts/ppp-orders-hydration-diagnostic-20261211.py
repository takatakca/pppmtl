"""Read-only Chromium probe of the anonymous /orders hydration path.
Fresh isolated context; no account cookies, no order, no form submission, no payment.
First pass blocks all POSTs and records only request path/header names/body key names.
"""
import json
import re
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

HOSTS = ("pppmtl.com", "www.pppmtl.com")

def keys(value, prefix=""):
    out = []
    if isinstance(value, dict):
        for k, v in value.items():
            name = f"{prefix}.{k}" if prefix else str(k)
            out.append(name)
            out.extend(keys(v, name))
    elif isinstance(value, list):
        for v in value[:5]:
            out.extend(keys(v, prefix + "[]"))
    return out

def run(browser, host):
    ctx = browser.new_context(viewport={"width": 1366, "height": 900},
                             locale="en-CA", service_workers="block")
    blocked = []
    errors = []
    def guard(route):
        req = route.request
        parsed = urlsplit(req.url)
        if req.method != "GET" or parsed.scheme != "https" or parsed.netloc != host or parsed.path.startswith("/api/"):
            item = {"method": req.method, "path": parsed.path}
            if req.method == "POST" and parsed.netloc == host:
                item["header_names"] = sorted(req.headers.keys())
                try:
                    body = req.post_data_json
                    item["body_key_paths"] = sorted(set(keys(body)))
                    item["body_shape"] = type(body).__name__
                except Exception:
                    item["body_shape"] = "unparsed"
            blocked.append(item)
            return route.abort()
        return route.continue_()
    ctx.route("**/*", guard)
    page = ctx.new_page()
    page.set_default_timeout(6000)
    page.on("pageerror", lambda e: errors.append(type(e).__name__))
    response = page.goto(f"https://{host}/orders", wait_until="domcontentloaded", timeout=18000)
    if not response or response.status != 200:
        raise RuntimeError(f"{host} /orders did not return 200")
    page.wait_for_timeout(6500)
    main = page.locator("main").inner_text()
    state = {
        "host": host,
        "http": response.status,
        "loading_text_present": bool(re.search(r"loading orders", main, re.I)),
        "empty_state_present": bool(re.search(r"no orders|aucune commande|no hay pedidos", main, re.I)),
        "error_alert_present": page.locator('[role="alert"]').count() > 0,
        "status_text": page.locator('[role="status"]').first.inner_text() if page.locator('[role="status"]').count() else None,
        "page_errors": len(errors),
        "blocked_requests": blocked,
    }
    print("ORDERS_HYDRATION_DIAGNOSTIC " + json.dumps(state, sort_keys=True), flush=True)
    ctx.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    for host in HOSTS:
        run(browser, host)
    browser.close()
