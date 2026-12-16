/* ToolDeck — 04 Design helpers + 05 Developer tools */
(function () {

  const cssBox = (label, code) => `<div class="out-light"><div class="ol-head"><span>${label}</span>
    <button class="mini-btn" data-copy="#css-code">Copy CSS</button></div><pre id="css-code">${esc(code)}</pre></div>`;

  /* ---------------- CSS Gradient ---------------- */
  T['css-gradient'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.color('gr-a', 'First colour', '#1447E6')}
      ${F.color('gr-b', 'Second colour', '#C9F76F')}
      ${F.sel('gr-type', 'Type', [['linear', 'Linear'], ['radial', 'Radial']])}
      ${F.range('gr-ang', 'Angle', 135, 0, 360, 1)}
    </div>
    <div id="gr-prev" style="height:200px;border-radius:14px;margin-top:20px;border:1px solid var(--line)"></div>
    <div id="gr-css"></div>`;
    const run = () => {
      const a = $('#gr-a', root).value, b = $('#gr-b', root).value;
      const type = $('#gr-type', root).value, ang = $('#gr-ang', root).value;
      const css = type === 'linear'
        ? `linear-gradient(${ang}deg, ${a}, ${b})`
        : `radial-gradient(circle at 50% 50%, ${a}, ${b})`;
      $('#gr-prev', root).style.background = css;
      $('#gr-css', root).innerHTML = cssBox('CSS', `.gradient {\n  background: ${css};\n}`);
      wireCopy(root);
    };
    ['gr-a', 'gr-b', 'gr-type'].forEach(id => $('#' + id, root).addEventListener('input', run));
    bindRange('gr-ang', run, root);
    run();
  };

  /* ---------------- Box Shadow ---------------- */
  T['box-shadow'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.range('bs-x', 'Offset X', 0, -40, 40, 1)}
      ${F.range('bs-y', 'Offset Y', 12, -40, 40, 1)}
      ${F.range('bs-b', 'Blur', 28, 0, 80, 1)}
      ${F.range('bs-s', 'Spread', 0, -30, 40, 1)}
      ${F.color('bs-c', 'Colour', '#12141A')}
      ${F.range('bs-o', 'Opacity %', 18, 0, 100, 1)}
    </div>
    <div style="padding:44px;display:flex;justify-content:center;margin-top:20px;background:#FCFBF9;border:1px solid var(--line);border-radius:14px">
      <div id="bs-prev" style="width:180px;height:120px;background:#fff;border-radius:14px"></div>
    </div>
    <div id="bs-css"></div>`;
    const run = () => {
      const c = $('#bs-c', root).value;
      const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
      const o = (+$('#bs-o', root).value / 100).toFixed(2);
      const css = `${$('#bs-x', root).value}px ${$('#bs-y', root).value}px ${$('#bs-b', root).value}px ${$('#bs-s', root).value}px rgba(${r},${g},${b},${o})`;
      $('#bs-prev', root).style.boxShadow = css;
      $('#bs-css', root).innerHTML = cssBox('CSS', `.card {\n  box-shadow: ${css};\n}`);
      wireCopy(root);
    };
    ['bs-x', 'bs-y', 'bs-b', 'bs-s', 'bs-o'].forEach(id => bindRange(id, run, root));
    $('#bs-c', root).addEventListener('input', run);
    run();
  };

  /* ---------------- Colour Palette ---------------- */
  T['color-palette'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.color('cp-base', 'Base colour', '#1447E6')}
      <label class="f"><span>Or</span><button class="btn btn-line" id="cp-rand" type="button">Surprise me</button></label>
    </div>
    <div id="cp-sw" style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:22px"></div>
    <div class="actions">${F.btn('cp-copyall2', 'Copy all HEX', 'btn-line')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Shades are built in HSL: the base, two lighter tints and two darker tones. Click a swatch to copy its hex.</span></div>`;
    let palette = [];
    const hexToHsl = hex => {
      const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      let h = 0, s = 0; const l = (mx + mn) / 2;
      if (mx !== mn) {
        const d = mx - mn;
        s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
      }
      return [h, s * 100, l * 100];
    };
    const hslToHex = (h, s, l) => {
      s /= 100; l /= 100;
      const k = n => (n + h / 30) % 12;
      const a = s * Math.min(l, 1 - l);
      const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
    };
    const run = () => {
      const base = $('#cp-base', root).value;
      const [h, s, l] = hexToHsl(base);
      palette = [
        hslToHex(h, s, Math.min(94, l + 32)),
        hslToHex(h, s, Math.min(86, l + 16)),
        base.toUpperCase(),
        hslToHex(h, s, Math.max(16, l - 14)),
        hslToHex(h, s, Math.max(10, l - 26))
      ];
      const box = $('#cp-sw', root);
      box.innerHTML = '';
      palette.forEach(hex => {
        const d = document.createElement('button');
        d.type = 'button';
        d.style.cssText = `border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff;padding:0;cursor:pointer;text-align:left`;
        d.innerHTML = `<div style="height:110px;background:${hex}"></div>
          <div style="padding:9px 10px;font-family:var(--mono);font-size:11.5px;letter-spacing:.06em">${hex}</div>`;
        d.onclick = () => copyText(hex);
        box.appendChild(d);
      });
    };
    $('#cp-base', root).addEventListener('input', run);
    $('#cp-rand', root).onclick = () => {
      $('#cp-base', root).value = '#' + Array.from({ length: 3 }, () => rnd(256).toString(16).padStart(2, '0')).join('');
      run();
    };
    $('#cp-copyall2', root).onclick = e => copyText(palette.join(', '), e.currentTarget);
    run();
  };

  /* ---------------- Button Generator ---------------- */
  T['button-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('bt-label', 'Label', 'Save changes')}
      ${F.color('bt-bg', 'Background', '#12141A')}
      ${F.color('bt-fg', 'Text', '#FFFFFF')}
      ${F.range('bt-pad', 'Horizontal padding', 20, 4, 48, 1)}
      ${F.range('bt-radius', 'Radius', 8, 0, 40, 1)}
      ${F.num('bt-size', 'Font size', 14, 10, 24, 1)}
    </div>
    <div style="padding:40px;display:flex;justify-content:center;margin-top:20px;background:#FCFBF9;border:1px solid var(--line);border-radius:14px">
      <button id="bt-prev" type="button" style="border:0;cursor:pointer;font-family:inherit;font-weight:600"></button>
    </div>
    <div id="bt-css"></div>`;
    const run = () => {
      const pad = $('#bt-pad', root).value, radius = $('#bt-radius', root).value;
      const size = $('#bt-size', root).value;
      const bg = $('#bt-bg', root).value, fg = $('#bt-fg', root).value;
      const b = $('#bt-prev', root);
      b.textContent = $('#bt-label', root).value || 'Button';
      b.style.cssText = `border:0;cursor:pointer;font-family:inherit;font-weight:600;padding:${Math.round(size * 0.7)}px ${pad}px;border-radius:${radius}px;font-size:${size}px;background:${bg};color:${fg}`;
      $('#bt-css', root).innerHTML = cssBox('CSS',
        `.button {\n  display: inline-flex;\n  align-items: center;\n  padding: ${Math.round(size * 0.7)}px ${pad}px;\n  border: 0;\n  border-radius: ${radius}px;\n  font-size: ${size}px;\n  font-weight: 600;\n  background: ${bg};\n  color: ${fg};\n  cursor: pointer;\n}\n\n.button:hover {\n  filter: brightness(1.15);\n}`);
      wireCopy(root);
    };
    ['bt-label', 'bt-bg', 'bt-fg'].forEach(id => $('#' + id, root).addEventListener('input', run));
    ['bt-pad', 'bt-radius', 'bt-size'].forEach(id => bindRange(id, run, root));
    run();
  };

  /* ---------------- Border Radius ---------------- */
  T['border-radius'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.range('br-all', 'All corners', 18, 0, 100, 1)}
      ${F.sel('br-mode', 'Mode', [['all', 'One value'], ['four', 'Four corners']])}
    </div>
    <div class="form-grid" id="br-four" style="margin-top:18px;display:none">
      ${F.range('br-tl', 'Top left', 18, 0, 100, 1)}
      ${F.range('br-tr', 'Top right', 18, 0, 100, 1)}
      ${F.range('br-br', 'Bottom right', 18, 0, 100, 1)}
      ${F.range('br-bl', 'Bottom left', 18, 0, 100, 1)}
    </div>
    <div style="padding:44px;display:flex;justify-content:center;margin-top:20px;background:#FCFBF9;border:1px solid var(--line);border-radius:14px">
      <div id="br-prev" style="width:200px;height:140px;background:var(--signal)"></div>
    </div>
    <div id="br-css"></div>`;
    const run = () => {
      const mode = $('#br-mode', root).value;
      $('#br-four', root).style.display = mode === 'four' ? 'grid' : 'none';
      const v = mode === 'four'
        ? [$('#br-tl', root).value, $('#br-tr', root).value, $('#br-br', root).value, $('#br-bl', root).value]
        : [$('#br-all', root).value];
      const css = v.length === 1 ? v[0] + 'px' : v.map(x => x + 'px').join(' ');
      $('#br-prev', root).style.borderRadius = css;
      $('#br-css', root).innerHTML = cssBox('CSS', `.box {\n  border-radius: ${css};\n}`);
      wireCopy(root);
    };
    $('#br-all', root).addEventListener('input', run);
    $('#br-mode', root).addEventListener('change', run);
    ['br-tl', 'br-tr', 'br-br', 'br-bl'].forEach(id => bindRange(id, run, root));
    run();
  };

  /* ---------------- CSS Animation ---------------- */
  T['css-animation'] = root => {
    const KF = {
      fade: ['opacity: 0', 'opacity: 1'],
      slide: ['transform: translateY(24px); opacity: 0', 'transform: translateY(0); opacity: 1'],
      pop: ['transform: scale(.8); opacity: 0', 'transform: scale(1); opacity: 1'],
      spin: ['transform: rotate(0deg)', 'transform: rotate(360deg)']
    };
    root.innerHTML = `<div class="form-grid">
      ${F.sel('an-type', 'Animation', [['fade', 'Fade in'], ['slide', 'Slide up'], ['pop', 'Pop in'], ['spin', 'Spin']])}
      ${F.num('an-dur', 'Duration (ms)', 600, 100, 5000, 50)}
      ${F.sel('an-ease', 'Easing', [['ease-out', 'ease-out'], ['ease-in-out', 'ease-in-out'], ['linear', 'linear'], ['cubic-bezier(.2,.8,.2,1)', 'spring-ish']])}
      <label class="f"><span>Replay</span><button class="btn btn-line" id="an-run" type="button">Play again</button></label>
    </div>
    <div style="padding:44px;display:flex;justify-content:center;margin-top:20px;background:#FCFBF9;border:1px solid var(--line);border-radius:14px">
      <div id="an-prev" style="width:120px;height:120px;border-radius:16px;background:var(--signal)"></div>
    </div>
    <div id="an-css"></div>`;
    const run = () => {
      const type = $('#an-type', root).value;
      const dur = $('#an-dur', root).value, ease = $('#an-ease', root).value;
      const box = $('#an-prev', root);
      box.style.animation = 'none';
      void box.offsetWidth;
      box.style.animation = `td-${type} ${dur}ms ${ease} both`;
      $('#an-css', root).innerHTML = cssBox('CSS',
        `.element {\n  animation: td-${type} ${dur}ms ${ease} both;\n}\n\n@keyframes td-${type} {\n  from { ${KF[type][0]}; }\n  to { ${KF[type][1]}; }\n}`);
      wireCopy(root);
    };
    if (!$('#td-kf')) {
      const st = document.createElement('style');
      st.id = 'td-kf';
      st.textContent = Object.keys(KF).map(k =>
        `@keyframes td-${k}{from{${KF[k][0]}}to{${KF[k][1]}}}`).join('');
      document.head.appendChild(st);
    }
    ['an-type', 'an-dur', 'an-ease'].forEach(id => {
      const el = $('#' + id, root);
      el.addEventListener('input', run);
      el.addEventListener('change', run);
    });
    $('#an-run', root).onclick = run;
    run();
  };

  /* ---------------- UUID ---------------- */
  T['uuid'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('uu-n', 'How many', 5, 1, 100, 1)}
      ${F.sel('uu-case', 'Case', [['lower', 'lowercase'], ['upper', 'UPPERCASE']])}
    </div>
    <div class="actions">${F.btn('uu-go', 'Generate')}${F.btn('uu-copy', 'Copy all', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>UUID v4</span></div><pre id="uu-out">—</pre></div>`;
    const gen = () => {
      if (crypto.randomUUID) return crypto.randomUUID();
      const b = new Uint8Array(16);
      crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      const h = Array.from(b).map(x => x.toString(16).padStart(2, '0')).join('');
      return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
    };
    const run = () => {
      const n = Math.min(100, Math.max(1, parseInt($('#uu-n', root).value, 10) || 1));
      const up = $('#uu-case', root).value === 'upper';
      const list = Array.from({ length: n }, () => up ? gen().toUpperCase() : gen());
      $('#uu-out', root).textContent = list.join('\n');
    };
    $('#uu-go', root).onclick = run;
    $('#uu-copy', root).onclick = e => copyText($('#uu-out', root).textContent, e.currentTarget);
    run();
  };

  /* ---------------- Regex Tester ---------------- */
  T['regex-tester'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('rx-pat', 'Pattern', '(\\w+)@(\\w+)\\.com')}
      ${F.text('rx-flags', 'Flags', 'gi')}
      <div class="full">${F.area('rx-txt', 'Test text', 'Write to psuryanarayan94@gmail.com or hello@tooldeck.com', 5, 'Write to psuryanarayan94@gmail.com or hello@tooldeck.com')}</div>
    </div>
    <div class="err" id="rx-err"></div>
    <div class="result"><span class="result-label">Matches</span><div class="result-val" id="rx-count">0</div></div>
    <div class="out-light"><div class="ol-head"><span>Highlighted</span></div><pre id="rx-hl">—</pre></div>
    <div class="out-light"><div class="ol-head"><span>Groups</span></div><pre id="rx-groups">—</pre></div>`;
    const run = () => {
      const pat = $('#rx-pat', root).value, flags = $('#rx-flags', root).value.replace(/[^gimsuy]/g, '');
      const txt = $('#rx-txt', root).value;
      const err = $('#rx-err', root);
      err.textContent = '';
      let re;
      try { re = new RegExp(pat, flags.includes('g') ? flags : flags + 'g'); }
      catch (e) { err.textContent = e.message; $('#rx-count', root).textContent = '0'; return; }
      const matches = Array.from(txt.matchAll(re));
      $('#rx-count', root).textContent = matches.length;
      let hl = '', last = 0;
      matches.forEach(m => {
        hl += esc(txt.slice(last, m.index)) + '[[' + esc(m[0]) + ']]';
        last = m.index + m[0].length;
      });
      hl += esc(txt.slice(last));
      $('#rx-hl', root).textContent = hl || '—';
      $('#rx-groups', root).textContent = matches.length
        ? matches.slice(0, 20).map((m, i) => `#${i + 1} "${m[0]}"` +
          (m.length > 1 ? '\n    ' + m.slice(1).map((g, j) => `$${j + 1} = ${g === undefined ? '—' : g}`).join('   ') : '')).join('\n')
        : 'No matches.';
    };
    ['rx-pat', 'rx-flags', 'rx-txt'].forEach(id => $('#' + id, root).addEventListener('input', debounce(run, 200)));
    run();
  };

  /* ---------------- Password Strength ---------------- */
  T['password-strength'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.text('ps-in', 'Password to test', '')}
    </div>
    <div class="result"><span class="result-label">Verdict</span><div class="result-val" id="ps-verdict">—</div></div>
    <div class="str" id="ps-bars"><i></i><i></i><i></i><i></i><span></span></div>
    <table class="kv" id="ps-kv"></table>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Nothing is sent anywhere — this runs on the value in the box and forgets it when you leave the page.</span></div>`;
    $('#ps-in', root).type = 'text';
    const run = () => {
      const s = $('#ps-in', root).value;
      const sets = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter(r => r.test(s)).length;
      const pool = (/[a-z]/.test(s) ? 26 : 0) + (/[A-Z]/.test(s) ? 26 : 0) + (/[0-9]/.test(s) ? 10 : 0) + (/[^a-zA-Z0-9]/.test(s) ? 33 : 0);
      const bits = s.length ? Math.round(s.length * Math.log2(Math.max(pool, 1))) : 0;
      const common = /^(password|123456|qwerty|admin|welcome|iloveyou|letmein)/i.test(s);
      const score = !s ? 0 : common ? 1 : bits >= 90 ? 4 : bits >= 65 ? 3 : bits >= 40 ? 2 : 1;
      const words = ['—', 'Weak', 'Fair', 'Good', 'Strong'];
      $('#ps-verdict', root).textContent = s ? words[score] : '—';
      $$('#ps-bars i', root).forEach((el, i) => {
        el.className = i < score ? (score >= 3 ? 'f' : score === 2 ? 'w' : 'b') : '';
      });
      $('#ps-bars span', root).textContent = bits + ' bits';
      $('#ps-kv', root).innerHTML = [
        ['Length', s.length],
        ['Character sets used', sets + ' of 4'],
        ['Search space', Math.pow(Math.max(pool, 1), s.length).toExponential(2)],
        ['In the common list', common ? 'Yes — change it' : 'No']
      ].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('');
    };
    $('#ps-in', root).addEventListener('input', run);
    run();
  };

  /* ---------------- JSON Validator ---------------- */
  T['json-validator'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('jv-in', 'JSON', '{"a": 1, "b": [1, 2, 3]}', 10)}
    </div>
    <div class="result"><span class="result-label">Status</span><div class="result-val" id="jv-status">—</div></div>
    <div class="err" id="jv-err"></div>
    <table class="kv" id="jv-kv"></table>`;
    const run = () => {
      const txt = $('#jv-in', root).value;
      const st = $('#jv-status', root), err = $('#jv-err', root), kvBox = $('#jv-kv', root);
      try {
        const v = JSON.parse(txt);
        st.textContent = 'Valid JSON';
        st.style.color = 'var(--ok)';
        err.textContent = '';
        let nodes = 0, depth = 0;
        const walk = (x, d) => {
          nodes++; depth = Math.max(depth, d);
          if (x && typeof x === 'object') Object.values(x).forEach(y => walk(y, d + 1));
        };
        walk(v, 1);
        kvBox.innerHTML = [['Root type', Array.isArray(v) ? 'array' : typeof v],
          ['Top-level keys', v && typeof v === 'object' ? Object.keys(v).length : 0],
          ['Nodes', nodes], ['Max depth', depth], ['Size', txt.length + ' characters']]
          .map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('');
      } catch (e) {
        st.textContent = 'Invalid';
        st.style.color = '#B42318';
        const pos = /position (\d+)/.exec(e.message);
        let where = e.message;
        if (pos) {
          const p = +pos[1];
          const before = txt.slice(0, p);
          const line = before.split('\n').length;
          const col = p - before.lastIndexOf('\n');
          where = `Line ${line}, column ${col} — ${e.message}`;
        }
        err.textContent = where;
        kvBox.innerHTML = '';
      }
    };
    $('#jv-in', root).addEventListener('input', debounce(run, 250));
    run();
  };

  /* ---------------- Lorem Ipsum ---------------- */
  T['lorem-ipsum'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.sel('li-type', 'Give me', [['p', 'Paragraphs'], ['s', 'Sentences'], ['w', 'Words']])}
      ${F.num('li-n', 'How many', 3, 1, 50, 1)}
      <label class="check"><input type="checkbox" id="li-html"> Wrap paragraphs in &lt;p&gt; tags</label>
    </div>
    <div class="actions">${F.btn('li-go', 'Generate')}${F.btn('li-copy', 'Copy', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>Text</span></div><pre id="li-out">—</pre></div>`;
    const W = ('lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore ' +
      'et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea ' +
      'commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur ' +
      'excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum').split(' ');
    const sentence = () => {
      const n = 8 + rnd(8);
      const w = Array.from({ length: n }, () => pick(W));
      return w[0][0].toUpperCase() + w[0].slice(1) + ' ' + w.slice(1).join(' ') + '.';
    };
    const run = () => {
      const type = $('#li-type', root).value, n = Math.min(50, Math.max(1, +$('#li-n', root).value || 1));
      let text;
      if (type === 'w') text = Array.from({ length: n }, () => pick(W)).join(' ');
      else if (type === 's') text = Array.from({ length: n }, sentence).join(' ');
      else {
        text = Array.from({ length: n }, () => Array.from({ length: 4 + rnd(3) }, sentence).join(' ')).join('\n\n');
        if ($('#li-html', root).checked) text = text.split('\n\n').map(p => '<p>' + p + '</p>').join('\n');
      }
      $('#li-out', root).textContent = text;
    };
    $('#li-go', root).onclick = run;
    ['li-type', 'li-n'].forEach(id => $('#' + id, root).addEventListener('input', run));
    $('#li-html', root).addEventListener('change', run);
    $('#li-copy', root).onclick = e => copyText($('#li-out', root).textContent, e.currentTarget);
    run();
  };

  /* ---------------- Fake Data ---------------- */
  T['fake-data'] = root => {
    const FIRST = ['Aarav', 'Ira', 'Kabir', 'Meera', 'Vivaan', 'Anaya', 'Reyansh', 'Saanvi', 'Ishaan', 'Nitya', 'Dev', 'Tara', 'Arjun', 'Diya'];
    const LAST = ['Panda', 'Sharma', 'Iyer', 'Nair', 'Patel', 'Reddy', 'Ghosh', 'Mehta', 'Das', 'Kulkarni', 'Bose', 'Rao'];
    const CITY = ['Bengaluru', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Bhubaneswar'];
    const STREET = ['MG Road', 'Church Street', 'Park Lane', 'Nehru Nagar', 'Gandhi Marg', 'Lake View', 'Sector 12'];
    const DOM = ['example.com', 'mail.test', 'inbox.co'];
    const SOURCES = [
      ['full', 'Full name'], ['first', 'First name'], ['last', 'Last name'],
      ['email', 'Email'], ['phone', 'Phone'], ['city', 'City'], ['address', 'Address'],
      ['id', 'ID like USR-1234'], ['number', 'Number 1–1000'], ['date', 'Date'],
      ['list', 'My own list']
    ];
    /* the defaults are exactly what the tool produced before */
    const DEFAULTS = [
      ['name', 'full'], ['email', 'email'], ['phone', 'phone'],
      ['city', 'city'], ['address', 'address'], ['id', 'id']
    ];

    root.innerHTML = `<div class="form-grid">
        ${F.num('fk-n', 'Rows', 10, 1, 200, 1)}
        ${F.sel('fk-format', 'Format', [['json', 'JSON'], ['csv', 'CSV']])}
      </div>
      <div class="pc-grid three" style="margin-top:16px">
        <div class="pc-head"><span>Field</span><span>What goes in it</span><span>My own values</span><span></span></div>
        <div id="fd-rows"></div>
      </div>
      <div class="row-inline" style="margin-top:12px;gap:10px">
        <button class="btn btn-line btn-sm" id="fd-add" type="button">+ Add field</button>
        <button class="btn btn-line btn-sm" id="fd-reset" type="button">Back to the default six</button>
      </div>
      <div class="actions">${F.btn('fk-go', 'Generate')}${F.btn('fk-copy', 'Copy', 'btn-line')}${F.btn('fk-dl', 'Download', 'btn-line')}</div>
      <div class="out-light"><div class="ol-head"><span>Data</span></div><pre id="fk-out">—</pre></div>
      <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Rename a field, change what it produces, or add your own list of values (for example <b>Department</b> with Admin, Sales, HR). Names, cities and phone formats are Indian. Everything is invented — do not treat it as real personal data.</span></div>`;

    const rowsBox = $('#fd-rows', root);

    const addRow = (label, src, list) => {
      const row = document.createElement('div');
      row.className = 'pc-row';
      row.innerHTML = `
        <label class="pc-cell"><span>Field</span>
          <input class="grid-in" data-f="label" type="text" value="${esc(label || '')}" placeholder="Field name"></label>
        <label class="pc-cell"><span>What goes in it</span>
          <select class="grid-in" data-f="src">
            ${SOURCES.map(o => `<option value="${o[0]}"${o[0] === (src || 'full') ? ' selected' : ''}>${o[1]}</option>`).join('')}
          </select></label>
        <label class="pc-cell"><span>My own values</span>
          <input class="grid-in" data-f="list" type="text" value="${esc(list || '')}" placeholder="Admin, Sales, HR"></label>
        <div class="pc-cell pc-del"><button class="grid-del" type="button" title="Remove this field" aria-label="Remove this field">&times;</button></div>`;
      const sel = row.querySelector('[data-f=src]'), listIn = row.querySelector('[data-f=list]');
      const sync = () => {
        const on = sel.value === 'list';
        listIn.disabled = !on;
        listIn.style.opacity = on ? '1' : '.45';
      };
      sel.addEventListener('change', sync);
      row.querySelector('.grid-del').addEventListener('click', () => {
        row.remove();
        if (!$('#fd-rows .pc-row', root)) addRow('name', 'full', '');
      });
      rowsBox.appendChild(row);
      sync();
      return row;
    };

    const reset = () => {
      rowsBox.innerHTML = '';
      DEFAULTS.forEach(d => addRow(d[0], d[1], ''));
      run();
    };

    const readFields = () => $$('#fd-rows .pc-row', root).map(row => ({
      label: (row.querySelector('[data-f=label]').value || '').trim(),
      src: row.querySelector('[data-f=src]').value,
      list: (row.querySelector('[data-f=list]').value || '').split(',').map(v => v.trim()).filter(Boolean)
    })).filter(f => f.label);

    const value = (f) => {
      const f1 = pick(FIRST), l1 = pick(LAST);
      switch (f.src) {
        case 'full': return f1 + ' ' + l1;
        case 'first': return f1;
        case 'last': return l1;
        case 'email': return (f1 + '.' + l1).toLowerCase() + '@' + pick(DOM);
        case 'phone': return '+91 ' + (70000 + rnd(29999)) + ' ' + String(10000 + rnd(89999));
        case 'city': return pick(CITY);
        case 'address': return rnd(120) + ', ' + pick(STREET) + ', ' + pick(CITY);
        case 'id': return 'USR-' + String(1000 + rnd(8999));
        case 'number': return 1 + rnd(1000);
        case 'date': return new Date(Date.now() - rnd(365 * 3) * 864e5).toISOString().slice(0, 10);
        case 'list': return f.list.length ? pick(f.list) : '';
        default: return '';
      }
    };

    const run = () => {
      const n = Math.min(200, Math.max(1, +$('#fk-n', root).value || 1));
      const fields = readFields();
      if (!fields.length) { $('#fk-out', root).textContent = 'Add a field above.'; return; }
      /* two fields with the same name would overwrite each other in JSON */
      const seen = {};
      fields.forEach(f => {
        if (seen[f.label]) { seen[f.label]++; f.key = f.label + ' ' + seen[f.label]; }
        else { seen[f.label] = 1; f.key = f.label; }
      });
      const rows = Array.from({ length: n }, () => {
        const o = {};
        fields.forEach(f => { o[f.key] = value(f); });
        return o;
      });
      if ($('#fk-format', root).value === 'json') {
        $('#fk-out', root).textContent = JSON.stringify(rows, null, 2);
      } else {
        const head = fields.map(f => f.key);
        const cell = v => (/[",]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
        $('#fk-out', root).textContent = [head.map(cell).join(',')]
          .concat(rows.map(r => head.map(h => cell(r[h])).join(','))).join('\n');
      }
    };

    $('#fd-add', root).addEventListener('click', () => {
      const row = addRow('', 'list', '');
      row.querySelector('[data-f=label]').focus();
    });
    $('#fd-reset', root).addEventListener('click', reset);
    $('#fk-go', root).onclick = run;
    $('#fk-n', root).addEventListener('input', debounce(run, 300));
    $('#fk-format', root).addEventListener('change', run);
    rowsBox.addEventListener('input', debounce(run, 300));
    rowsBox.addEventListener('change', run);
    $('#fk-copy', root).onclick = e => copyText($('#fk-out', root).textContent, e.currentTarget);
    $('#fk-dl', root).onclick = () => {
      const json = $('#fk-format', root).value === 'json';
      downloadText($('#fk-out', root).textContent, 'fake-data.' + (json ? 'json' : 'csv'),
        json ? 'application/json' : 'text/csv');
    };

    DEFAULTS.forEach(d => addRow(d[0], d[1], ''));
    run();
  };

})();
