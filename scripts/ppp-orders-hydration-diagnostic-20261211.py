"""Read-only Chromium probe of PPP /orders after hydration.
Fresh anonymous context; no customer cookie/account, no order, no form, no payment.
Only the exact listMyOrders server-function POST observed in the first diagnostic is allowed.
Every other POST, /api call, cross-host request and marketplace request is blocked.
"""
import json
import re
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

HOSTS = ("pppmtl.com", "www.pppmtl.com")
# Observed once on the production /orders page with all POSTs blocked.
# Source mapping: src/routes/orders.index.tsx -> useOrderHistory -> listMyOrders.
READ_ONLY_HISTORY_PATH = "/_serverFn/e21d68d2387d036fceb907d1ee8a8a676f7a0bc0090a8ab56ffa31c523e5cb99"

def run(browser, host):
    ctx = browser.new_context(viewport={"width": 1366, "height": 900},
                             locale="en-CA", service_workers="block")
    blocked = []
    allowed_posts = []
    responses = []
    errors = []

    def guard(route):
        req = route.request
        parsed = urlsplit(req.url)
        same_host = parsed.scheme == "https" and parsed.netloc == host
        if req.method == "GET" and same_host and not parsed.path.startswith("/api/"):
            return route.continue_()
        if (req.method == "POST" and same_host and
            parsed.path == READ_ONLY_HISTORY_PATH and
            req.headers.get("content-type", "").lower().startswith("application/json") and
            bool(req.headers.get("x-tsr-serverfn")) and
            len(allowed_posts) == 0):
            try:
                body = req.post_data_json
                if not isinstance(body, dict) or set(body.keys()) != {"f", "m", "t"}:
                    raise ValueError("unexpected server-function envelope")
            except Exception:
                blocked.append({"method": req.method, "path": parsed.path, "reason": "unexpected-body"})
                return route.abort()
            allowed_posts.append({"path": parsed.path, "body_keys": ["f", "m", "t"]})
            return route.continue_()
        blocked.append({"method": req.method, "path": parsed.path})
        return route.abort()

    ctx.route("**/*", guard)
    page = ctx.new_page()
    page.set_default_timeout(8000)
    page.on("pageerror", lambda e: errors.append(type(e).__name__))

    def on_response(response):
        if urlsplit(response.url).path == READ_ONLY_HISTORY_PATH:
            info = {"status": response.status}
            try:
                data = response.json()
                orders = data.get("orders") if isinstance(data, dict) else None
                info["orders_count"] = len(orders) if isinstance(orders, list) else None
            except Exception:
                info["orders_count"] = None
            responses.append(info)
    page.on("response", on_response)

    response = page.goto(f"https://{host}/orders", wait_until="domcontentloaded", timeout=18000)
    if not response or response.status != 200:
        raise RuntimeError(f"{host} /orders did not return 200")
    page.wait_for_timeout(8000)
    main = page.locator("main").inner_text()
    state = {
        "host": host,
        "http": response.status,
        "allowed_read_only_history_posts": len(allowed_posts),
        "history_function_responses": responses,
        "loading_text_present_after_hydration": bool(re.search(r"loading orders", main, re.I)),
        "anonymous_empty_state_present": bool(re.search(r"no orders|aucune commande|no hay pedidos", main, re.I)),
        "error_alert_present": page.locator('[role="alert"]').count() > 0,
        "page_errors": len(errors),
        "other_blocked_requests": blocked,
    }
    print("ORDERS_HYDRATION_RESULT " + json.dumps(state, sort_keys=True), flush=True)
    ctx.close()
    if len(allowed_posts) != 1 or len(responses) != 1 or responses[0].get("status") != 200:
        raise AssertionError(f"{host}: read-only listMyOrders did not return HTTP 200 exactly once")
    if responses[0].get("orders_count") != 0:
        raise AssertionError(f"{host}: fresh anonymous context should have no guest receipt IDs")
    if state["loading_text_present_after_hydration"] or not state["anonymous_empty_state_present"]:
        raise AssertionError(f"{host}: /orders did not resolve to the anonymous empty state")
    if state["error_alert_present"] or errors:
        raise AssertionError(f"{host}: page or server-function error observed")
    if blocked:
        raise AssertionError(f"{host}: unexpected request blocked: {blocked}")

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    for host in HOSTS:
        run(browser, host)
    browser.close()
