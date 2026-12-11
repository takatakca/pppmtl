"""Production smoke tests. Isolated empty browser profiles. Never perform a checkout or fill a form."""
import re
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect
import json

def audit(browser, host, width, lang):
    mobile = width < 500
    ctx = browser.new_context(viewport=dict(width=width, height=844 if mobile else 950),
                              locale="en-CA",is_mobile=mobile,has_touch=mobile,service_workers="block")
    denied=[]
    # Never follow a marketplace link, submit a form, or allow an API mutation.
    def guard(route):
        req=route.request
        u=urlparse(req.url)
        if req.method!='GET' or u.scheme!='https' or u.netloc!=host or (
          u.path.startswith('/api/') and u.path!='/api/mobile/v1/catalog'
        ):
            denied.append(req.method)
            return route.abort()
        if req.resource_type in ('media','image','font'):
            return route.abort()
        route.continue_()
    ctx.route('**/*',guard)
    page = ctx.new_page()
    page.set_default_timeout(5200)
    errors=[]
    page.on('pageerror',lambda e: errors.append(type(e).__name__))
    origin='https://'+host
    def visit(path):
        r=page.goto(origin+path,wait_until='domcontentloaded',timeout=18000)
        assert r and r.status==200
    def health():
        visit('/healthz')
        commit=json.loads(page.locator('body').inner_text())['commit']
        assert re.fullmatch('[a-f0-9]{40}',commit)
        print('version',commit,flush=True)
    def act(locator):
        if mobile:
            locator.tap()
        else:
            locator.focus()
            locator.press('Enter')
    print('case',host,width,lang,flush=True)
    problems=[]
    stage='version'
    try:
        health()
        stage='localisation'
        visit('/order')
        switch=page.locator('button[lang^="'+lang+'"]:visible').first
        expect(switch).to_be_visible()
        page.wait_for_timeout(850)
        act(switch)
        expect(switch).to_have_attribute('aria-pressed','true')
        print('locale ok',lang)
        stage='item'
        visit('/order?item=poutine-steak')
        welcome=page.locator('[aria-labelledby="ppp-welcome-title"]')
        if welcome.is_visible():
            page.keyboard.press('Escape')
        dialog=page.locator('[role="dialog"][aria-label]').filter(has_text=re.compile('bistec|steak',re.I)).first
        expect(dialog).to_be_visible()
        assert re.search('bistec' if lang=='es' else 'steak',dialog.inner_text(),re.I)
        assert 'bacon' not in dialog.inner_text().lower().split('\n')[0]
        stage='options'
        groups=dialog.locator('[data-sheet-group]')
        n=groups.count()
        chosen=0
        for i in range(n):
            group=groups.nth(i)
            if group.locator('button[aria-pressed="true"]').count():
                continue
            if i == 0 or re.search('required|obligatoire|obligatoria|obligatorio|^choose|^choisissez|^elige',group.locator('legend').inner_text(),re.I|re.M):
                b=group.locator('button[aria-pressed]').first
                act(b)
                expect(b).to_have_attribute('aria-pressed','true')
                chosen+=1
        print('groups',n,'choices activated',chosen)
        stage='quantity'
        act(dialog.get_by_role('button',name=re.compile('increase quantity|augmenter la quantité|aumentar cantidad',re.I)))
        expect(dialog.locator('span[aria-live="polite"]').filter(has_text=re.compile('^2$')).first).to_be_visible()
        stage='local cart'
        add=dialog.get_by_role('button',name=re.compile('add to order|ajouter à la commande|añadir al pedido',re.I))
        expect(add).to_be_enabled()
        act(add)
        cart=page.get_by_role('dialog',name=re.compile('your order|votre commande|tu pedido',re.I))
        expect(cart).to_be_visible()
        assert re.search('bistec' if lang=='es' else 'steak',cart.inner_text(),re.I)
        assert page.evaluate("() => JSON.parse(localStorage.getItem('ppp.session.v1')).cart[0].quantity") == 2
        print('local cart with two servings ok')
        stage='remove'
        act(cart.get_by_role('button',name=re.compile('^(remove|retirer|quitar)$',re.I)))
        assert page.evaluate("() => JSON.parse(localStorage.getItem('ppp.session.v1')).cart.length") == 0
        page.keyboard.press('Escape')
        expect(cart).to_be_hidden()
        print('cart cleared and dismissed')
    except Exception as e:
        problems.append(stage)
        print('REVIEW',stage,type(e).__name__,'dialogs',page.locator('[role="dialog"]').count(),'buttons',page.locator('[role="dialog"] button').count(),flush=True)
    for path in ['/support','/orders','/locations/saint-leonard']:
        try:
            visit(path)
            expect(page.locator('main h1').first).to_be_visible()
            page.wait_for_timeout(750)
            overflow=page.evaluate("() => document.documentElement.scrollWidth - innerWidth")
            print(path,'heading visible','overflow',overflow,'inactive DD anchors',page.locator('a[href*="33598081"],a[href*="28040070"]').count() if path.endswith('leonard') else 'n/a')
            assert overflow <= 1
            if path.endswith('leonard'):
                print('serialized DD marker', '33598081' in page.content())
                assert not page.locator('a[href*="doordash.com"]').count()
            if path=='/support':
                print('FAQ',page.locator('a[href="/faq"]').count(),'phone',page.locator('a[href^="tel:"]').count())
            if path=='/orders':
                print('old opening notice', 'as soon as online ordering opens' in page.locator('main').inner_text().lower())
        except Exception as e:
            problems.append(path)
            print('REVIEW',path,type(e).__name__)
    health()
    print('profile closed','non-GET blocked',sum(m!='GET' for m in denied),'page errors',len(errors),flush=True)
    ctx.close()
    assert not errors and not problems, (errors,problems)

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    for args in [('pppmtl.com',1366,'fr'),('www.pppmtl.com',390,'es'),('pppmtl.com',390,'en')]:
        audit(browser,*args)
    browser.close()
