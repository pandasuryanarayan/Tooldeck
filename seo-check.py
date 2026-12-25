"""Pre-deploy SEO check. Run from the site root: python3 seo-check.py"""
import re, json, sys, os
import xml.etree.ElementTree as ET

BASE = 'https://tooldeck.onslate.in/'
SITE = sys.argv[1] if len(sys.argv) > 1 else '.'
PAGES = ['index.html','all-tools.html','category.html','tool.html','legal.html','404.html']
ok, fail = [], []
def check(name, cond, detail=''):
    (ok if cond else fail).append(name)
    print(('PASS  ' if cond else 'FAIL  ') + name + (('  — ' + str(detail)) if detail else ''))

# ---- sitemap ----
sm = os.path.join(SITE, 'sitemap.xml')
try:
    tree = ET.parse(sm); root = tree.getroot()
    urls = [u.find('{http://www.sitemaps.org/schemas/sitemap/0.9}loc').text for u in root]
    check('sitemap is well-formed XML', True)
except Exception as e:
    check('sitemap is well-formed XML', False, e); urls = []

check('sitemap has URLs', len(urls) > 0, len(urls))
check('every sitemap URL is on ' + BASE, all(u.startswith(BASE) for u in urls))
check('no duplicate URLs', len(urls) == len(set(urls)), f'{len(urls)} entries, {len(set(urls))} unique')
check('no unescaped ampersands', '&' not in open(sm).read().replace('&amp;','').replace('&lt;','').replace('&gt;',''))
check('every URL has a lastmod', all('lastmod' in ET.tostring(u).decode() for u in root))

# ---- robots ----
rb = open(os.path.join(SITE,'robots.txt')).read()
check('robots allows crawling', 'User-agent: *' in rb and 'Disallow: /' not in rb)
check('robots points at the sitemap', BASE + 'sitemap.xml' in rb)

# ---- pages ----
for f in PAGES:
    p = os.path.join(SITE, f); s = open(p).read()
    noindex = 'name="robots" content="noindex"' in s
    if f == '404.html':
        check('404 is noindex', noindex); continue
    if f in ('tool.html', 'category.html'):
        # per-tool / per-category pages: a static canonical would merge them all into one
        check(f + ': no static canonical (script sets it)', s.count('rel="canonical"') == 0)
        check(f + ': no static og:url (script sets it)', 'property="og:url"' not in s)
    else:
        check(f + ': canonical', f'<link rel="canonical" href="{BASE}' in s)
        check(f + ': one canonical', s.count('rel="canonical"') == 1)
    check(f + ': description 70-160 chars',
          bool(re.search(r'<meta name="description" content="(.{70,160})">', s)))
    need = ['property="og:title"','property="og:description"','property="og:image"']
    if f not in ('tool.html','category.html'): need.append('property="og:url"')
    check(f + ': og tags', all(k in s for k in need))
    check(f + ': twitter card', 'name="twitter:card"' in s and 'name="twitter:image"' in s)
    check(f + ': lang', '<html lang="en-IN">' in s)
    check(f + ': exactly one h1', s.count('<h1') == 1, s.count('<h1'))
    check(f + ': no duplicate og:title', s.count('property="og:title"') == 1)
    check(f + ': no stale host', 'github.io' not in s)
    check(f + ': not noindexed', not noindex)
    for img in re.findall(r'<img[^>]*>', s):
        if 'alt=' not in img: check(f + ': img alt', False, img[:50])

# ---- JSON-LD ----
for f in ['index.html','all-tools.html','category.html']:
    s = open(os.path.join(SITE,f)).read()
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
    good = True
    for b in blocks:
        try:
            d = json.loads(b); assert '@context' in d and '@type' in d
        except Exception as e:
            good = False
    check(f + ': JSON-LD valid', blocks and good, len(blocks))

# ---- the verification tag ----
home = open(os.path.join(SITE,'index.html')).read()
check('Search Console tag present', 'google-site-verification' in home,
      re.search(r'content="([^"]+)"', home[home.find('google-site-verification'):]).group(1)[:12] + '…')

# ---- social image ----
og = os.path.join(SITE, 'assets/img/og.png')
check('og image exists', os.path.exists(og))
if os.path.exists(og):
    from PIL import Image
    im = Image.open(og)
    check('og image is 1200x630', im.size == (1200,630), im.size)
    check('og image under 300 KB', os.path.getsize(og) < 300*1024, f'{os.path.getsize(og)//1024} KB')

# ---- build id: pages, asset URLs and version.json must agree ----
import json as _json
_v = _json.load(open(os.path.join(SITE, 'version.json')))['v']
_home = open(os.path.join(SITE, 'index.html')).read()
check('version.json matches the build stamp', f'<meta name="build" content="{_v}">' in _home, _v)
_mismatch = [f for f in PAGES if f'?v={_v}' not in open(os.path.join(SITE, f)).read()]
check('every page versions its assets with the same build', not _mismatch, _mismatch)
check('every page carries the reload checker', all('<!--build-check-->' in open(os.path.join(SITE, f)).read() for f in PAGES))

print(f"\n{len(ok)} passed, {len(fail)} failed")
if fail:
    print('FAILED:', ', '.join(fail)); sys.exit(1)
