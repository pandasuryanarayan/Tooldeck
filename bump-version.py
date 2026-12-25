#!/usr/bin/env python3
"""Stamp a new build id into the site.

Run before deploying:  python3 bump-version.py [id]

It does three things:
  1. writes version.json, which the page checks on every load
  2. puts the same id in <meta name="build"> on every page
  3. appends ?v=<id> to every CSS and JS URL, so a new page never runs old code

A phone that cached the old page still runs its own old copy of the checker,
which reads version.json, sees a different id, and reloads once on the new URL.
"""
import json, re, sys, datetime, pathlib

ROOT = pathlib.Path(__file__).parent
PAGES = ['index.html', 'all-tools.html', 'category.html', 'tool.html', 'legal.html', '404.html']
START, END = '<!--build-check-->', '<!--/build-check-->'

CHECKER = """<!--build-check-->
<meta name="build" content="{v}">
<script>
/* A cached page still runs this, notices a newer deploy in version.json,
   and reloads once on a URL that cannot be cached. */
(function () {{
  var mine = '{v}';
  function stripV(s) {{
    var p = (s || '').replace(/^\\?/, '').split('&').filter(function (x) {{ return x && x.indexOf('v=') !== 0; }});
    return p.length ? '?' + p.join('&') : '';
  }}
  function check() {{
    if (!window.fetch) return;
    fetch('version.json?t=' + Date.now(), {{ cache: 'no-store' }})
      .then(function (r) {{ return r.ok ? r.json() : null; }})
      .then(function (j) {{
        if (!j || !j.v || j.v === mine) return;
        var k = 'td-reload-' + j.v;
        try {{ if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); }} catch (e) {{}}
        var base = location.pathname + stripV(location.search);
        location.replace(base + (base.indexOf('?') > -1 ? '&' : '?') + 'v=' + encodeURIComponent(j.v));
      }})
      .catch(function () {{}});
  }}
  check();
  document.addEventListener('visibilitychange', function () {{ if (!document.hidden) check(); }});
  if (/[?&]v=/.test(location.search) && history.replaceState) {{
    history.replaceState(null, '', location.pathname + stripV(location.search) + location.hash);
  }}
}})();
</script>
<!--/build-check-->"""

def new_id():
    return datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M')

def main():
    v = sys.argv[1] if len(sys.argv) > 1 else new_id()
    block = CHECKER.format(v=v)
    changed = []
    for name in PAGES:
        p = ROOT / name
        if not p.exists():
            continue
        s = p.read_text()
        # 1. the checker block — always at the end of <head>, so <meta charset> stays first
        if START in s and END in s:
            s = re.sub(re.escape(START) + r'.*?' + re.escape(END) + r'\n?', '', s, flags=re.S)
        s = s.replace('</head>', block + '\n</head>', 1)
        # 2. version every CSS and JS URL
        s = re.sub(r'(href="assets/[^"]+\.css)(\?v=[^"]*)?"', r'\1?v=' + v + '"', s)
        s = re.sub(r'(src="assets/[^"]+\.js)(\?v=[^"]*)?"', r'\1?v=' + v + '"', s)
        p.write_text(s)
        changed.append(name)
    (ROOT / 'version.json').write_text(json.dumps({'v': v}) + '\n')
    print('build', v, '->', ', '.join(changed))

if __name__ == '__main__':
    main()
