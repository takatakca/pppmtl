from datetime import datetime, timezone
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.error import HTTPError
from collections import Counter
from html.parser import HTMLParser

class AnchorCollector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            values = dict(attrs)
            self.current = {
                'href': values.get('href', ''),
                'aria': values.get('aria-label', ''),
                'text': '',
            }
        elif self.current is not None and tag == 'img':
            alt = dict(attrs).get('alt', '')
            if alt:
                self.current['text'] += ' ' + alt

    def handle_data(self, data):
        if self.current is not None:
            self.current['text'] += data

    def handle_endtag(self, tag):
        if tag == 'a' and self.current is not None:
            self.links.append(self.current)
            self.current = None

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

client = build_opener(NoRedirect())
mapping = dict(re.findall(r'site:\s*"([^"]+)",\s*clover:\s*"([A-Z0-9]+)"', Path('src/config/clover-item-map.ts').read_text()))
assert len(mapping) >= 173
def fetch(path):
    code, data = 0, b''
    try:
        with client.open(Request(host+path, headers={'Cache-Control':'no-cache','User-Agent':'PPPMTL-release-check/1.0'}), timeout=12) as r:
            code, data = r.status, r.read(12000000)
    except HTTPError as e:
        code = e.code
    except Exception as e:
        print('network', path, type(e).__name__)
    counts[code] += 1
    print(path, code, end=' ')
    return data

def read_json(path):
    raw = fetch(path)
    try:
        return json.loads(raw)
    except (ValueError, UnicodeError):
        return {}

def health():
    body = read_json('/healthz')
    sha = str(body.get('commit'))
    print(datetime.now(timezone.utc).isoformat(), 'healthy', body.get('status')=='ok' and body.get('service')=='pppmtl', 'commit', sha if re.fullmatch('[0-9a-f]{40}',sha) else 'unknown')
    return sha

for host in ['https://pppmtl.com','https://www.pppmtl.com']:
    print(host)
    counts = Counter()
    first = health()
    catalog = read_json('/api/mobile/v1/catalog')
    items = catalog.get('items',[])
    categories = catalog.get('categories',[])
    print('items',len(items),'unique',len({i['id'] for i in items}),'categories',len(categories))
    for k,rows in [('items',items),('categories',categories)]:
        for language in ['fr','en','es']:
            print(k, language, 'descriptions',sum(bool((i.get('description',{}).get(language) or '').strip()) for i in rows))
    def dedicated(i):
        key=mapping.get(i['id'])
        return bool(key) and i['image'].endswith('/menu/clover/'+key+'-1200.webp') and i['thumb'].endswith('/menu/clover/'+key+'-400.webp')
    print('dedicated pairs',sum(map(dedicated,items)))
    print('kitchens',[k['id'] for k in catalog.get('kitchens',[]) if re.fullmatch('[a-z_-]+',k['id'])])
    print('brands with hochelaga',sum(any(k.get('kitchen')=='hochelaga' for k in b['kitchens']) for b in catalog.get('brands',[])))
    print('groups',sum(len(i['modifierGroups']) for i in items),'choices',sum(len(g['choices']) for i in items for g in i['modifierGroups']))
    for i in items:
        if i['id']=='poutine-steak':
            print('steak cents',round(i['price']*100),'mentions bacon in EN', 'bacon' in i['description']['en'].lower())
    clover=read_json('/api/public/clover-menu')
    inventory={i['id']:i for i in clover.get('items',[])}
    pairs=[(i,inventory.get(mapping.get(i['id']),{})) for i in items]
    print('ids',sum(bool(b) for _,b in pairs),'prices',sum(round(a['price']*100)==b.get('price') for a,b in pairs if a['price'] is not None),'orderable',sum(a['orderable']==b.get('available') for a,b in pairs),'FR',sum(a['description']['fr']==b.get('description') for a,b in pairs))
    for key in ['GX9APBAA9SG9W','K199BVVZJ3WEP']:
        for width in [400,1200]:
            url=f'/menu/clover/{key}-{width}.webp'
            expected=sha256(Path('public'+url).read_bytes()).hexdigest()
            data=fetch(url)
            print('expected SHA256',expected,'match',sha256(data).hexdigest()==expected)
    for path in ['/','/menu','/order','/orders','/support','/locations/saint-leonard','/careers','/franchise']:
        body=fetch(path).decode('utf-8','ignore')
        if path.endswith('saint-leonard'):
            print('old DD links in HTML',[(k,k in body) for k in ['33598081','28040070']], 'hours unconfirmed', 'Hours not confirmed' in body)
            anchors = AnchorCollector()
            anchors.feed(body)
            for link in anchors.links:
                label = (link['text'] + ' ' + link['aria']).strip()
                if re.search(r'PPP Direct|Uber Eats|DoorDash|SkipTheDishes|Skip', label, re.I):
                    print('location ordering anchor', repr(label), 'href', link['href'])
        elif path=='/':
            print('support link', 'href="/support"' in body)
        elif path=='/order':
            headings = re.findall(r'<h1[^>]*>(.*?)</h1>', body, re.I|re.S)
            print('order page h1', [re.sub('<[^>]+>', ' ', x).strip() for x in headings[:3]])
        else:
            print('html bytes',len(body.encode()))
    last = health()
    print('same version at start and end',first == last and first!='None','counts',dict(counts))

    # Per-host reference check. Only fixed public paths generated from the checked-in ID map.
    import http.client, time
    from urllib.parse import urlsplit
    conn=http.client.HTTPSConnection(urlsplit(host).hostname, timeout=8)
    wanted=sorted({mapping[i['id']] for i in items if dedicated(i)})
    ok=set()
    errors=[]
    started=time.monotonic()
    for key in wanted:
        if len(errors)>=3:
            break
        for width in (400,1200):
            path=f'/menu/clover/{key}-{width}.webp'
            expected=Path('public'+path).read_bytes()
            if not expected.startswith(b'RIFF') or expected[8:12]!=b'WEBP':
                raise ValueError('unexpected source format')
            begin=time.monotonic()
            try:
                conn.request('GET',path,headers={'User-Agent':'PPPMTL-photo-check/1.0'})
                response=conn.getresponse()
                payload=response.read(len(expected)+1)
                if response.status in (429,503):
                    raise SystemExit('stopping after a rate or service limit')
                if response.status==200 and sha256(payload).digest()==sha256(expected).digest():
                    ok.add((key,width))
                else:
                    errors.append((key,width,response.status))
                    conn.close()
            except (OSError,http.client.HTTPException) as err:
                conn.close()
                errors.append((key,width,type(err).__name__))
            time.sleep(max(0,0.22-time.monotonic()+begin))
    conn.close()
    print(host,'photo checks',len(wanted),'unique IDs',len(ok),'matching files',
          sum((key,400) in ok and (key,1200) in ok for key in wanted),'complete pairs',
          'seconds',round(time.monotonic()-started),'mismatches',errors,flush=True)
    health()
