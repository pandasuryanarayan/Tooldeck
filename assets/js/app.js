/* ToolDeck — page wiring and the tool router */

(function () {
  const qs = new URLSearchParams(location.search);

  /* ---------- mobile menu ---------- */
  const menuBtn = $('.menu-btn'), nav = $('.nav');
  if (menuBtn && nav) menuBtn.addEventListener('click', () => nav.classList.toggle('open'));

  /* ---------- counters that appear in copy ---------- */
  $$('[data-total]').forEach(el => el.textContent = TOTAL);
  $$('[data-live]').forEach(el => el.textContent = LIVE);
  $$('[data-outs]').forEach(el => el.textContent = TOTAL - LIVE);

  /* ---------- site chooser (tools that offer more than one site) ---------- */
  const hostOf = url => String(url || '').replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  let closeChooser = null;

  function openChooser(t) {
    if (closeChooser) closeChooser();
    const opts = [{ name: t.site || hostOf(t.url), url: t.url, note: t.siteNote || t.desc }]
      .concat(t.alts || []);
    const el = document.createElement('div');
    el.className = 'modal';
    el.id = 'chooser';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'chooser-title');
    el.innerHTML = `<div class="modal-back" data-close></div>
      <div class="modal-panel">
        <div class="mono modal-eyebrow">Opens on another site</div>
        <h2 id="chooser-title">${esc(t.name)}</h2>
        <p class="modal-sub">${esc(t.desc)}</p>
        ${opts.map(o => `<a class="modal-opt" href="${esc(o.url)}" target="_blank" rel="noopener">
          <b>${esc(o.name)}</b><span>${esc(o.note || '')}</span><em>&#8599;</em></a>`).join('')}
        <button class="btn btn-line modal-close" type="button" data-close>Close</button>
      </div>`;
    document.body.appendChild(el);
    document.body.classList.add('modal-open');

    const close = () => {
      el.remove();
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKey);
      closeChooser = null;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    const onKey = e => { if (e.key === 'Escape') close(); };
    const lastFocus = document.activeElement;
    document.addEventListener('keydown', onKey);
    $$('[data-close]', el).forEach(b => b.addEventListener('click', close));
    const first = el.querySelector('.modal-opt');
    if (first) first.focus();
    closeChooser = close;
  }

  /* a card flagged with data-choose opens the chooser instead of jumping away;
     ctrl/cmd/middle click still open the link itself */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-choose]');
    if (!el) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
    const t = byId(el.getAttribute('data-choose'));
    if (!t) return;
    e.preventDefault();
    openChooser(t);
  });

  /* ---------- home ---------- */
  const homeCats = $('#home-cats');
  if (homeCats) {
    homeCats.innerHTML = CATS.map((c, i) => {
      const list = byCat(c.slug);
      return `<a class="cat-row" href="category.html?c=${c.slug}">
        <span class="cat-n mono">${String(i + 1).padStart(2, '0')}</span>
        <span class="cat-name">${esc(c.name)}</span>
        <span class="cat-cnt">${String(list.length).padStart(2, '0')} tools</span>
        <span class="cat-samp">${esc(list.slice(0, 3).map(t => t.name).join(', '))}</span>
        <span class="cat-go">→</span></a>`;
    }).join('');
  }
  const homeIndex = $('#home-index');
  if (homeIndex) {
    homeIndex.innerHTML = CATS.map(c =>
      `<a class="index-row" href="category.html?c=${c.slug}"><span>${esc(c.name)}</span>
       <span>${String(byCat(c.slug).length).padStart(2, '0')}</span></a>`).join('');
  }
  const homePanels = $('#home-panels');
  if (homePanels) {
    const picks = [
      { id: 'password-generator', body: () => `<div class="out"><span id="hp-pw">—</span><em>24 chars</em></div>
        <div class="meter" id="hp-meter"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i></div>
        <div class="panel-foot"><span class="tiny">A–Z a–z 0–9 !#$</span>
          <button class="mini-btn solid" data-copy="#hp-pw">Copy</button></div>` },
      { id: 'unit-converter', body: () => `<div class="field"><span>Length · km → mi</span><b>12 km</b></div>
        <div class="out"><span>7.4565 mi</span><em>Copy</em></div>
        <div class="panel-foot"><span class="tiny">Length weight temp</span>
          <a class="mini-btn" href="tool.html?t=unit-converter">Open</a></div>` },
      { id: 'word-counter', body: () => `<div class="field"><span>Words</span><b>418</b></div>
        <div class="field"><span>Characters</span><b>2,391</b></div>
        <div class="panel-foot"><span class="tiny">Reading 2 min 05 s</span>
          <a class="mini-btn" href="tool.html?t=word-counter">Open</a></div>` }
    ];
    homePanels.innerHTML = picks.map(p => {
      const t = byId(p.id);
      return `<div class="panel"><div class="panel-top"><h3>${esc(t.name)}</h3>
        <span class="live"><i class="dot"></i>Live</span></div>${p.body()}</div>`;
    }).join('');
    const pw = $('#hp-pw');
    if (pw) {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#$%&*+-=?@^_';
      pw.textContent = Array.from({ length: 24 }, () => chars[srnd(chars.length)]).join('');
    }
    wireCopy(homePanels);
  }
  const homeSearch = $('#home-search');
  if (homeSearch) {
    const go = () => {
      const q = $('#home-search input').value.trim();
      location.href = 'all-tools.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    };
    $('#home-search').addEventListener('submit', e => { e.preventDefault(); go(); });
    $('#home-search button').addEventListener('click', go);
    $$('#home-search .hint b').forEach(b => b.addEventListener('click', () => {
      $('#home-search input').value = b.textContent;
      go();
    }));
  }

  /* ---------- page metadata ---------- */
  const BASE_URL = 'https://pandasuryanarayan.github.io/Tooldeck/';
  const setMeta = (key, val, isProp) => {
    const attr = isProp ? 'property' : 'name';
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', val);
  };
  const setCanonical = href => {
    let l = document.head.querySelector('link[rel="canonical"]');
    if (!l) { l = document.createElement('link'); l.rel = 'canonical'; document.head.appendChild(l); }
    l.setAttribute('href', href);
  };
  const setLD = obj => {
    let sc = document.getElementById('page-ld');
    if (!sc) { sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.id = 'page-ld'; document.head.appendChild(sc); }
    sc.textContent = JSON.stringify(obj);
  };

  /* ---------- category page ---------- */
  const catMount = $('#cat-mount');
  if (catMount) {
    const slug = qs.get('c') || CATS[0].slug;
    const cat = catOf(slug) || CATS[0];
    const list = byCat(cat.slug);
    document.title = cat.name + ' — ToolDeck';
    const catUrl = BASE_URL + 'category.html?c=' + cat.slug;
    setCanonical(catUrl);
    setMeta('description', cat.long + ' ' + list.length + ' tools in ' + cat.name + ' on ToolDeck, free and without a signup.');
    setMeta('og:title', cat.name + ' — ToolDeck', true);
    setMeta('og:description', cat.long, true);
    setMeta('og:url', catUrl, true);
    setMeta('twitter:title', cat.name + ' — ToolDeck');
    setMeta('twitter:description', cat.long);
    setMeta('og:image', BASE_URL + 'assets/img/og.png', true);
    setMeta('twitter:image', BASE_URL + 'assets/img/og.png');
    setLD({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: cat.name + ' — ToolDeck',
      url: catUrl, description: cat.long, inLanguage: 'en-IN',
      mainEntity: { '@type': 'ItemList', numberOfItems: list.length,
        itemListElement: list.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name,
          url: x.mode === 'out' ? x.url : BASE_URL + 'tool.html?t=' + x.id })) } });
    $('#cat-title').textContent = cat.name;
    $('#cat-blurb').textContent = cat.long;
    $('#cat-crumb').textContent = cat.name;
    $('#cat-count').textContent = list.length;
    $('#cat-inline').textContent = list.filter(t => t.mode === 'in').length;
    $('#cat-chips').innerHTML = CATS.map(c =>
      `<a class="chip${c.slug === cat.slug ? ' on' : ''}" href="category.html?c=${c.slug}">${esc(c.name)} ${byCat(c.slug).length}</a>`).join('');
    $('#cat-aside').innerHTML = CATS.filter(c => c.slug !== cat.slug).map(c =>
      `<a href="category.html?c=${c.slug}"><span>${esc(c.name)}</span><span>${String(byCat(c.slug).length).padStart(2, '0')}</span></a>`).join('');
    catMount.innerHTML = list.map(t =>
      `<a class="tool" href="${t.mode === 'out' ? esc(t.url) : 'tool.html?t=' + t.id}"${t.mode === 'out' ? ' target="_blank" rel="noopener"' : ''}${t.choose ? ` data-choose="${t.id}"` : ''}>
        <div><div class="tool-name">${esc(t.name)}</div><div class="tool-desc">${esc(t.desc)}</div></div>
        <div class="act">${esc(t.action)}</div>
        <div>${t.mode === 'in' ? '<span class="badge b-live">runs inline</span>' : '<span class="badge b-out">opens site</span>'}</div>
      </a>`).join('');
  }

  /* ---------- all tools ---------- */
  const allMount = $('#all-mount');
  if (allMount) {
    const render = (filter, query) => {
      let tools = TOOLS.slice();
      if (filter === 'in') tools = tools.filter(t => t.mode === 'in');
      if (filter === 'out') tools = tools.filter(t => t.mode === 'out');
      if (filter && filter !== 'in' && filter !== 'out' && filter !== 'all') tools = tools.filter(t => t.cat === filter);
      if (query) {
        const q = query.toLowerCase();
        tools = tools.filter(t => (t.name + ' ' + t.desc + ' ' + t.action + ' ' + catOf(t.cat).name).toLowerCase().includes(q));
      }
      if (!tools.length) { allMount.innerHTML = '<div class="empty">Nothing matches that. Try “gst”, “qr” or “pdf”.</div>'; return; }
      const groups = CATS.map(c => ({ c, list: tools.filter(t => t.cat === c.slug) })).filter(g => g.list.length);
      const half = Math.ceil(groups.length / 2);
      const col = gs => gs.map(g =>
        `<div class="idx-group"><div class="idx-h mono"><b>${esc(g.c.name)}</b><span>${String(g.list.length).padStart(2, '0')}</span></div>
          ${g.list.map(t => `<a class="idx-row" href="${t.mode === 'out' ? esc(t.url) : 'tool.html?t=' + t.id}"${t.mode === 'out' ? ' target="_blank" rel="noopener"' : ''}${t.choose ? ` data-choose="${t.id}"` : ''}>
            <span>${esc(t.name)}</span><em>${t.mode === 'in' ? 'inline' : 'opens site'}</em></a>`).join('')}</div>`).join('');
      allMount.innerHTML = `<div>${col(groups.slice(0, half))}</div><div>${col(groups.slice(half))}</div>`;
    };
    let filter = qs.get('f') || 'all', query = qs.get('q') || '';
    const chips = [
      ['all', `All ${TOTAL}`], ['in', `Runs inline ${LIVE}`], ['out', `Opens site ${TOTAL - LIVE}`]
    ].concat(CATS.map(c => [c.slug, c.name + ' ' + byCat(c.slug).length]));
    const chipBox = $('#all-chips');
    chipBox.innerHTML = chips.map(c =>
      `<button class="chip${c[0] === filter ? ' on' : ''}" data-f="${c[0]}">${esc(c[1])}</button>`).join('');
    chipBox.addEventListener('click', e => {
      const b = e.target.closest('[data-f]');
      if (!b) return;
      filter = b.dataset.f;
      $$('.chip', chipBox).forEach(x => x.classList.toggle('on', x === b));
      render(filter, query);
    });
    const input = $('#all-search input');
    if (query) input.value = query;
    input.addEventListener('input', debounce(() => { query = input.value.trim(); render(filter, query); }, 160));
    $('#all-search').addEventListener('submit', e => e.preventDefault());
    $('#all-search button').addEventListener('click', () => render(filter, query));
    render(filter, query);
  }

  /* ---------- legal page: highlight the section you are reading ---------- */
  const legalNav = $('.legal-nav');
  if (legalNav) {
    const links = $$('a', legalNav);
    const secs = links.map(a => {
      const id = (a.getAttribute('href') || '').split('#')[1];
      return id ? document.getElementById(id) : null;
    });
    const mark = () => {
      const line = window.scrollY + Math.min(180, window.innerHeight * 0.3);
      let active = 0;
      secs.forEach((sec, i) => {
        if (!sec) return;
        const top = sec.getBoundingClientRect().top + window.scrollY;
        if (top <= line) active = i;
      });
      /* at the very bottom, the last section wins even if it is short */
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) active = secs.length - 1;
      links.forEach((a, i) => a.classList.toggle('on', i === active));
    };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', mark);
    window.addEventListener('load', mark);
    window.addEventListener('hashchange', mark);
    setTimeout(mark, 80);          /* after the browser has restored a #anchor jump */
    links.forEach((a, i) => a.addEventListener('click', () => {
      links.forEach(x => x.classList.remove('on'));
      a.classList.add('on');
    }));
  }

  /* ---------- tool page ---------- */
  const toolMount = $('#tool-body');
  if (toolMount) {
    const id = qs.get('t') || 'password-generator';
    const t = byId(id) || byId('password-generator');
    const cat = catOf(t.cat);
    document.title = t.name + ' — ToolDeck';
    const toolUrl = BASE_URL + 'tool.html?t=' + t.id;
    const toolDesc = t.desc + (t.mode === 'in' ? ' Free, no signup, and it runs entirely in your browser.' : ' Free and without a signup.');
    setCanonical(toolUrl);
    setMeta('description', toolDesc);
    setMeta('og:title', t.name + ' — ToolDeck', true);
    setMeta('og:description', toolDesc, true);
    setMeta('og:url', toolUrl, true);
    setMeta('twitter:title', t.name + ' — ToolDeck');
    setMeta('twitter:description', toolDesc);
    setMeta('og:image', BASE_URL + 'assets/img/og.png', true);
    setMeta('og:image:width', '1200', true);
    setMeta('og:image:height', '630', true);
    setMeta('og:image:alt', t.name + ' — ToolDeck');
    setMeta('twitter:image', BASE_URL + 'assets/img/og.png');
    setLD({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name,
      url: toolUrl, description: toolDesc, applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any — runs in a web browser', browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      isPartOf: { '@type': 'WebSite', name: 'ToolDeck', url: BASE_URL },
      ...(t.mode === 'out' ? { sameAs: t.url } : {}) });
    $('#tool-title').textContent = t.name;
    $('#tool-desc').textContent = t.desc;
    $('#tool-cat').textContent = cat.name;
    $('#tool-cat').href = 'category.html?c=' + cat.slug;
    $('#tool-crumb').textContent = t.name;
    $('#tool-runs').textContent = t.mode === 'in' ? 'Inline' : 'External';
    $('#tool-action').textContent = t.action;

    const related = byCat(t.cat).filter(x => x.id !== t.id).slice(0, 5);
    const others = shuffle(TOOLS.filter(x => x.mode === 'in' && x.id !== t.id)).slice(0, 3);
    $('#tool-aside').innerHTML = `
      <div class="aside-box"><h4>About this tool</h4>
        <p>${esc(t.desc)} ${t.mode === 'in' ? 'It runs entirely in your browser — nothing you type or upload is sent anywhere.' : 'It opens on another site, which we checked by hand.'}</p></div>
      ${related.length ? `<div class="aside-box"><h4>More in ${esc(cat.name)}</h4>
        ${related.map(r => `<a href="${r.mode === 'out' ? esc(r.url) : 'tool.html?t=' + r.id}"${r.mode === 'out' ? ' target="_blank" rel="noopener"' : ''}>
          <span>${esc(r.name)}</span><span>${r.mode === 'in' ? '→' : '↗'}</span></a>`).join('')}</div>` : ''}
      <div class="aside-box"><h4>Runs inline too</h4>
        ${others.map(r => `<a href="tool.html?t=${r.id}"><span>${esc(r.name)}</span><span>→</span></a>`).join('')}</div>`;

    if (t.mode === 'out') {
      toolMount.innerHTML = `<div class="tool-panel" style="text-align:center;padding:48px 30px">
        <div class="mono" style="color:var(--signal);margin-bottom:12px">Opens on another site</div>
        <h3 style="font-size:24px;letter-spacing:-.02em;margin-bottom:10px">${esc(t.name)}</h3>
        <p style="color:var(--muted);max-width:46ch;margin:0 auto 24px">${esc(t.desc)} It opens in a new tab, so you can come straight back.</p>
        <a class="btn btn-sig" href="${esc(t.url)}" target="_blank" rel="noopener"${t.choose ? ` data-choose="${t.id}"` : ''}>${t.choose ? 'Choose a site' : 'Open ' + esc(t.name)} ↗</a>
        <div class="tiny" style="color:var(--muted);margin-top:18px">${esc(t.url.replace(/^https?:\/\//, ''))}</div>
        ${t.alts && t.alts.length ? `<div class="alt-links">
          <div class="mono">Also worth trying</div>
          ${t.alts.map(a => `<a href="${esc(a.url)}" target="_blank" rel="noopener">
            <b>${esc(a.name)}</b><span>${esc(a.note || '')}</span><em>↗</em></a>`).join('')}
        </div>` : ''}
      </div>`;
    } else if (typeof T[t.id] === 'function') {
      toolMount.innerHTML = '<div class="tool-panel"></div>';
      try {
        T[t.id]($('.tool-panel', toolMount));
        /* an inline tool can still point at a site that does the same job better */
        if (t.alts && t.alts.length) {
          const box = document.createElement('div');
          box.className = 'alt-links inline';
          box.innerHTML = '<div class="mono">Also worth trying</div>' +
            t.alts.map(a => `<a href="${esc(a.url)}" target="_blank" rel="noopener">
              <b>${esc(a.name)}</b><span>${esc(a.note || '')}</span><em>↗</em></a>`).join('');
          toolMount.appendChild(box);
        }
      } catch (err) {
        toolMount.innerHTML = '<div class="tool-panel"><div class="err">This tool could not start: ' +
          esc(err.message) + '</div></div>';
        console.error(err);
      }
    } else {
      toolMount.innerHTML = '<div class="tool-panel"><div class="err">This tool is still being built.</div></div>';
    }
  }
})();
