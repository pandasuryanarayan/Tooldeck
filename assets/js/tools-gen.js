/* ToolDeck — 01 Generators */
(function () {

  /* ---------------- Resume Builder ---------------- */
  T['resume-builder'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('r-name', 'Full name', 'Suryanarayan Panda')}
      ${F.text('r-role', 'Target role', 'Frontend Developer')}
      ${F.text('r-email', 'Email', 'you@example.com')}
      ${F.text('r-phone', 'Phone', '+91 98765 43210')}
      ${F.text('r-city', 'City', 'Bengaluru')}
      ${F.text('r-skills', 'Skills (comma separated)', 'JavaScript, React, CSS, SQL')}
      <div class="full">${F.area('r-summary', 'Summary', 'Two or three lines on what you do.', 3)}</div>
      <div class="full">${F.area('r-exp', 'Experience — one per line: Role | Company | Years', 'Frontend Developer | Zeta | 2022–2025', 5)}</div>
      <div class="full">${F.area('r-edu', 'Education — one per line: Course | Institute | Year', 'B.Tech CSE | VSSUT | 2021', 3)}</div>
    </div>
    <div class="actions">${F.btn('r-go', 'Print / Save as PDF')}${F.btn('r-demo', 'Fill sample', 'btn-line')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Your browser's print dialog saves this as a PDF. Choose A4, margins <b>Default</b>, and switch off headers and footers.</span></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    $('#r-demo', root).onclick = () => {
      $('#r-name', root).value = 'Suryanarayan Panda';
      $('#r-role', root).value = 'Frontend Developer';
      $('#r-email', root).value = 'psuryanarayan94@gmail.com';
      $('#r-phone', root).value = '+91 98765 43210';
      $('#r-city', root).value = 'Bengaluru';
      $('#r-skills', root).value = 'JavaScript, React, CSS Grid, SQL, Figma';
      $('#r-summary', root).value = 'Frontend developer with four years building dashboards and internal tools. Comfortable owning a feature from Figma file to production.';
      $('#r-exp', root).value = 'Frontend Developer | Zeta | 2022–2025\nWeb Developer | Freelance | 2021–2022';
      $('#r-edu', root).value = 'B.Tech Computer Science | VSSUT Burla | 2021';
    };
    $('#r-go', root).onclick = () => {
      const lines = t => t.split('\n').map(s => s.split('|').map(x => x.trim())).filter(a => a[0]);
      const exp = lines(v('r-exp')).map(a => `<div style="margin-bottom:9px"><b>${esc(a[0] || '')}</b>${a[1] ? ' · ' + esc(a[1]) : ''}${a[2] ? `<span style="color:#555;font-size:12px"> · ${esc(a[2])}</span>` : ''}</div>`).join('');
      const edu = lines(v('r-edu')).map(a => `<div style="margin-bottom:6px">${esc(a[0] || '')}${a[1] ? ' · ' + esc(a[1]) : ''}${a[2] ? ` · ${esc(a[2])}` : ''}</div>`).join('');
      const skills = v('r-skills').split(',').map(s => s.trim()).filter(Boolean);
      printHTML(`<div style="font-family:Inter,Arial,sans-serif;color:#111;line-height:1.5;max-width:175mm">
        <div style="font-size:30px;font-weight:700;letter-spacing:-.02em">${esc(v('r-name') || 'Your name')}</div>
        <div style="color:#333;font-size:15px;margin-top:2px">${esc(v('r-role'))}</div>
        <div style="font-size:11.5px;color:#555;margin-top:6px">${[v('r-email'), v('r-phone'), v('r-city')].filter(Boolean).map(esc).join(' · ')}</div>
        <div style="border-top:1px solid #111;margin:14px 0 0"></div>
        ${v('r-summary') ? `<h2 style="font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;margin:16px 0 5px">Summary</h2><p style="font-size:12.5px;margin:0">${esc(v('r-summary'))}</p>` : ''}
        ${exp ? `<h2 style="font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;margin:16px 0 5px">Experience</h2><div style="font-size:12.5px">${exp}</div>` : ''}
        ${edu ? `<h2 style="font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;margin:16px 0 5px">Education</h2><div style="font-size:12.5px">${edu}</div>` : ''}
        ${skills.length ? `<h2 style="font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;margin:16px 0 5px">Skills</h2><div style="font-size:12.5px">${skills.map(esc).join(' · ')}</div>` : ''}
      </div>`);
    };
  };

  /* ---------------- Invoice Generator ---------------- */
  T['invoice-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('i-biz', 'Your business', 'Panda Studio')}
      ${F.text('i-gstin', 'GSTIN (optional)', '21ABCDE1234F1Z5')}
      ${F.text('i-client', 'Bill to', 'Acme Pvt Ltd')}
      ${F.text('i-no', 'Invoice number', 'INV-2026-014')}
      ${F.text('i-date', 'Date', new Date().toISOString().slice(0, 10))}
      ${F.sel('i-gst', 'GST rate', [['0', 'No GST'], ['5', '5%'], ['12', '12%'], ['18', '18%'], ['28', '28%']])}
      <div class="full">${F.text('i-addr', 'Your address', 'Indiranagar, Bengaluru 560038')}</div>
      <div class="full">${F.area('i-items', 'Line items — one per line: Description | Qty | Rate', 'Website design | 1 | 35000\nHosting (1 year) | 1 | 4800', 5)}</div>
    </div>
    <div class="actions">${F.btn('i-go', 'Print / Save as PDF')}${F.btn('i-demo', 'Fill sample', 'btn-line')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Amounts are calculated in the page. GST is applied to the line total; the printed page is a normal A4 invoice.</span></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    $('#i-demo', root).onclick = () => {
      $('#i-biz', root).value = 'Panda Studio'; $('#i-gstin', root).value = '21ABCDE1234F1Z5';
      $('#i-client', root).value = 'Acme Pvt Ltd'; $('#i-no', root).value = 'INV-2026-014';
      $('#i-addr', root).value = 'Indiranagar, Bengaluru 560038';
      $('#i-items', root).value = 'Website design | 1 | 35000\nHosting (1 year) | 1 | 4800\nContent writing | 4 | 1500';
    };
    $('#i-go', root).onclick = () => {
      const rows = v('i-items').split('\n').map(l => l.split('|').map(s => s.trim())).filter(a => a[0]);
      const items = rows.map(a => ({ d: a[0], q: parseFloat(a[1]) || 1, r: parseFloat(a[2]) || 0 }));
      const sub = items.reduce((s, i) => s + i.q * i.r, 0);
      const rate = parseFloat(v('i-gst')) || 0;
      const tax = sub * rate / 100;
      const money = n => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      printHTML(`<div style="font-family:Inter,Arial,sans-serif;color:#111;max-width:175mm">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div><div style="font-size:22px;font-weight:700">${esc(v('i-biz') || 'Your business')}</div>
          <div style="font-size:11.5px;color:#555;margin-top:4px">${esc(v('i-addr'))}${v('i-gstin') ? '<br>GSTIN ' + esc(v('i-gstin')) : ''}</div></div>
          <div style="text-align:right"><div style="font-size:26px;letter-spacing:.18em;color:#999">INVOICE</div>
          <div style="font-size:11.5px;color:#555;margin-top:6px">${esc(v('i-no'))}<br>${esc(v('i-date'))}</div></div>
        </div>
        <div style="border-top:1px solid #111;margin:16px 0"></div>
        <div style="font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#777">Bill to</div>
        <div style="font-size:13px;margin-top:3px">${esc(v('i-client'))}</div>
        <table style="width:100%;border-collapse:collapse;margin-top:18px;font-size:12.5px">
          <thead><tr><th style="text-align:left;border-bottom:1px solid #111;padding:6px 0;font-size:10px;letter-spacing:.1em;text-transform:uppercase">Description</th>
          <th style="text-align:right;border-bottom:1px solid #111;padding:6px 0;font-size:10px;letter-spacing:.1em;text-transform:uppercase">Qty</th>
          <th style="text-align:right;border-bottom:1px solid #111;padding:6px 0;font-size:10px;letter-spacing:.1em;text-transform:uppercase">Rate</th>
          <th style="text-align:right;border-bottom:1px solid #111;padding:6px 0;font-size:10px;letter-spacing:.1em;text-transform:uppercase">Amount</th></tr></thead>
          <tbody>${items.map(i => `<tr><td style="padding:7px 0;border-bottom:1px solid #eee">${esc(i.d)}</td>
            <td style="text-align:right;padding:7px 0;border-bottom:1px solid #eee">${i.q}</td>
            <td style="text-align:right;padding:7px 0;border-bottom:1px solid #eee">${money(i.r)}</td>
            <td style="text-align:right;padding:7px 0;border-bottom:1px solid #eee">${money(i.q * i.r)}</td></tr>`).join('')}</tbody>
        </table>
        <table style="margin-left:auto;margin-top:12px;font-size:12.5px;border-collapse:collapse">
          <tr><td style="padding:3px 20px 3px 0;color:#555">Subtotal</td><td style="text-align:right">${money(sub)}</td></tr>
          ${rate ? `<tr><td style="padding:3px 20px 3px 0;color:#555">GST ${rate}%</td><td style="text-align:right">${money(tax)}</td></tr>` : ''}
          <tr><td style="padding:8px 20px 0 0;border-top:1px solid #111;font-weight:700">Total</td>
          <td style="text-align:right;padding-top:8px;border-top:1px solid #111;font-weight:700">${money(sub + tax)}</td></tr>
        </table>
        <div style="margin-top:26px;font-size:10.5px;color:#777">Payment due within 15 days. Thank you.</div>
      </div>`);
    };
  };

  /* ---------------- Visiting Card ---------------- */
  T['visiting-card'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('c-name', 'Name', 'Suryanarayan Panda')}
      ${F.text('c-role', 'Role', 'Frontend Developer')}
      ${F.text('c-phone', 'Phone', '+91 98765 43210')}
      ${F.text('c-email', 'Email', 'hello@tooldeck.in')}
      ${F.text('c-site', 'Website', 'tooldeck.in')}
      ${F.color('c-color', 'Accent', '#1447E6')}
    </div>
    <div class="actions">${F.btn('c-go', 'Download PNG')}</div>
    <div id="c-out"></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    const draw = () => {
      const W = 1063, H = 591;
      const cv = makeCanvas(W, H), c = cv.getContext('2d');
      const accent = v('c-color') || '#1447E6';
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
      c.fillStyle = accent; c.fillRect(0, 0, 18, H);
      c.fillStyle = '#12141A';
      c.font = '700 62px Inter, Arial, sans-serif';
      c.fillText(v('c-name') || 'Your name', 90, 200);
      c.fillStyle = accent;
      c.font = '500 30px Inter, Arial, sans-serif';
      c.fillText(v('c-role') || 'Your role', 92, 250);
      c.fillStyle = '#5A5F68';
      c.font = '400 26px Inter, Arial, sans-serif';
      const lines = [v('c-phone'), v('c-email'), v('c-site')].filter(Boolean);
      lines.forEach((l, i) => c.fillText(l, 92, 340 + i * 44));
      c.fillStyle = accent; c.fillRect(90, 300, 60, 3);
      return cv;
    };
    const refresh = () => preview($('#c-out', root), draw());
    ['c-name', 'c-role', 'c-phone', 'c-email', 'c-site', 'c-color'].forEach(id => {
      const el = $('#' + id, root);
      el.addEventListener('input', refresh);
    });
    refresh();
    $('#c-go', root).onclick = () => downloadCanvas(draw(), 'visiting-card.png');
  };

  /* ---------------- ID Card ---------------- */
  T['id-card'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('d-org', 'Organisation', 'ToolDeck Technologies')}
      ${F.text('d-name', 'Name', 'Suryanarayan Panda')}
      ${F.text('d-role', 'Role', 'Product Designer')}
      ${F.text('d-id', 'Card number', 'TD-2026-0042')}
      ${F.text('d-blood', 'Blood group', 'O+')}
      ${F.text('d-valid', 'Valid till', '12/2027')}
      ${F.color('d-color', 'Accent', '#1447E6')}
    </div>
    <div class="actions">${F.btn('d-go', 'Download PNG')}</div>
    <div id="d-out"></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    const draw = () => {
      const W = 638, H = 1013;
      const cv = makeCanvas(W, H), c = cv.getContext('2d');
      const accent = v('d-color') || '#1447E6';
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
      c.fillStyle = accent; c.fillRect(0, 0, W, 150);
      c.fillStyle = '#FFFFFF';
      c.font = '700 34px Inter, Arial, sans-serif';
      c.textAlign = 'center';
      c.fillText(v('d-org') || 'Organisation', W / 2, 92);
      c.beginPath(); c.arc(W / 2, 330, 105, 0, Math.PI * 2);
      c.fillStyle = '#E9E7E1'; c.fill();
      c.fillStyle = '#9AA0A8';
      c.beginPath(); c.arc(W / 2, 300, 40, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(W / 2, 400, 66, Math.PI, Math.PI * 2); c.fill();
      c.fillStyle = '#12141A'; c.textAlign = 'center';
      c.font = '700 38px Inter, Arial, sans-serif';
      c.fillText(v('d-name') || 'Name', W / 2, 520);
      c.fillStyle = accent; c.font = '500 26px Inter, Arial, sans-serif';
      c.fillText(v('d-role') || 'Role', W / 2, 562);
      c.fillStyle = '#5A5F68'; c.font = '400 22px Inter, Arial, sans-serif';
      c.fillText(v('d-id') || 'ID', W / 2, 610);
      c.strokeStyle = '#DCD9D1'; c.beginPath(); c.moveTo(80, 700); c.lineTo(W - 80, 700); c.stroke();
      c.textAlign = 'left'; c.fillStyle = '#8A8F98'; c.font = '400 19px Inter, Arial, sans-serif';
      c.fillText('BLOOD GROUP', 80, 760); c.fillText('VALID TILL', 340, 760);
      c.fillStyle = '#12141A'; c.font = '600 26px Inter, Arial, sans-serif';
      c.fillText(v('d-blood') || '—', 80, 800); c.fillText(v('d-valid') || '—', 340, 800);
      c.fillStyle = accent; c.fillRect(0, H - 26, W, 26);
      return cv;
    };
    const refresh = () => preview($('#d-out', root), draw());
    ['d-org', 'd-name', 'd-role', 'd-id', 'd-blood', 'd-valid', 'd-color'].forEach(id =>
      $('#' + id, root).addEventListener('input', refresh));
    refresh();
    $('#d-go', root).onclick = () => downloadCanvas(draw(), 'id-card.png');
  };

  /* ---------------- Certificate ---------------- */
  T['certificate'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('e-name', 'Recipient', 'Suryanarayan Panda')}
      ${F.text('e-course', 'For', 'Completion of the Frontend Course')}
      ${F.text('e-org', 'Issued by', 'ToolDeck Academy')}
      ${F.text('e-date', 'Date', new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }))}
      ${F.text('e-sign', 'Signed by', 'Programme Director')}
      ${F.color('e-color', 'Accent', '#1447E6')}
    </div>
    <div class="actions">${F.btn('e-go', 'Download PNG')}</div>
    <div id="e-out"></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    const draw = () => {
      const W = 1600, H = 1131;
      const cv = makeCanvas(W, H), c = cv.getContext('2d');
      const accent = v('e-color') || '#1447E6';
      c.fillStyle = '#FFFDF9'; c.fillRect(0, 0, W, H);
      c.strokeStyle = accent; c.lineWidth = 6; c.strokeRect(48, 48, W - 96, H - 96);
      c.lineWidth = 1.5; c.strokeRect(68, 68, W - 136, H - 136);
      c.textAlign = 'center';
      c.fillStyle = accent; c.font = '500 26px Inter, Arial, sans-serif';
      c.fillText(v('e-org').toUpperCase(), W / 2, 230);
      c.fillStyle = '#12141A'; c.font = '700 84px Inter, Arial, sans-serif';
      c.fillText('Certificate of Completion', W / 2, 360);
      c.fillStyle = '#6B6F76'; c.font = '400 30px Inter, Arial, sans-serif';
      c.fillText('This is to certify that', W / 2, 470);
      c.fillStyle = '#12141A'; c.font = '700 72px Inter, Arial, sans-serif';
      c.fillText(v('e-name') || 'Name', W / 2, 580);
      c.strokeStyle = '#DCD9D1'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(W / 2 - 300, 615); c.lineTo(W / 2 + 300, 615); c.stroke();
      c.fillStyle = '#6B6F76'; c.font = '400 30px Inter, Arial, sans-serif';
      c.fillText('has successfully completed', W / 2, 690);
      c.fillStyle = '#12141A'; c.font = '600 44px Inter, Arial, sans-serif';
      c.fillText(v('e-course') || 'the course', W / 2, 760);
      c.fillStyle = '#8A8F98'; c.font = '400 26px Inter, Arial, sans-serif';
      c.fillText(v('e-date'), W / 2, 840);
      c.strokeStyle = '#12141A'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(W / 2 - 180, 980); c.lineTo(W / 2 + 180, 980); c.stroke();
      c.fillStyle = '#12141A'; c.font = '500 26px Inter, Arial, sans-serif';
      c.fillText(v('e-sign') || 'Signature', W / 2, 1020);
      return cv;
    };
    const refresh = () => preview($('#e-out', root), draw());
    ['e-name', 'e-course', 'e-org', 'e-date', 'e-sign', 'e-color'].forEach(id =>
      $('#' + id, root).addEventListener('input', refresh));
    refresh();
    $('#e-go', root).onclick = () => downloadCanvas(draw(), 'certificate.png');
  };

  /* ---------------- QR Code ---------------- */
  T['qr-code'] = root => {
    root.innerHTML = `<div class="form-grid">
      <div class="full">${F.text('q-text', 'Text, link or UPI ID', 'https://tooldeck.in')}</div>
      ${F.sel('q-size', 'Export size', [['256', '256 × 256'], ['512', '512 × 512'], ['1024', '1024 × 1024']])}
      ${F.color('q-dark', 'Colour', '#000000')}
    </div>
    <div class="actions">${F.btn('q-go', 'Download PNG')}</div>
    <div class="err" id="q-err"></div>
    <div id="q-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Byte mode, error correction level M, versions 1–10 — about 200 characters. Everything is encoded in the page.</span></div>`;
    const draw = () => {
      const txt = $('#q-text', root).value.trim() || 'https://tooldeck.in';
      const px = parseInt($('#q-size', root).value, 10);
      return QR.toCanvas(txt, px, $('#q-dark', root).value, '#FFFFFF');
    };
    const refresh = () => {
      const err = $('#q-err', root);
      try { err.textContent = ''; preview($('#q-out', root), draw()); }
      catch (e) { err.textContent = e.message; $('#q-out', root).innerHTML = ''; }
    };
    ['q-text', 'q-size', 'q-dark'].forEach(id => {
      const el = $('#' + id, root);
      el.addEventListener('input', debounce(refresh, 220));
      el.addEventListener('change', refresh);
    });
    refresh();
    $('#q-go', root).onclick = () => {
      try { downloadCanvas(draw(), 'qr-code.png'); } catch (e) { $('#q-err', root).textContent = e.message; }
    };
  };

  /* ---------------- Barcode ---------------- */
  T['barcode'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('b-value', 'Number', '890123456789')}
      ${F.sel('b-type', 'Format', [['ean13', 'EAN-13 (12 digits + check)'], ['ean8', 'EAN-8 (7 digits + check)'], ['upca', 'UPC-A (11 digits + check)']])}
    </div>
    <div class="actions">${F.btn('b-go', 'Download PNG')}</div>
    <div class="err" id="b-err"></div>
    <div id="b-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Type the digits without the check digit — it is calculated and appended. A full 13-digit EAN-13 is accepted as-is.</span></div>`;
    const full = () => {
      const raw = ($('#b-value', root).value || '').replace(/\D/g, '');
      const type = $('#b-type', root).value;
      const need = { ean13: 12, ean8: 7, upca: 11 }[type];
      if (raw.length === need + 1) return raw;
      if (raw.length !== need) throw new Error(`Enter ${need} digits (or ${need + 1} with the check digit).`);
      return EAN.withCheck(raw);
    };
    const refresh = () => {
      const err = $('#b-err', root), out = $('#b-out', root);
      try { err.textContent = ''; const code = full(); out.innerHTML = ''; preview(out, EAN.toCanvas(code, { module: 4 })); }
      catch (e) { err.textContent = e.message; out.innerHTML = ''; }
    };
    ['b-value', 'b-type'].forEach(id => $('#' + id, root).addEventListener('input', debounce(refresh, 200)));
    refresh();
    $('#b-go', root).onclick = () => {
      try { downloadCanvas(EAN.toCanvas(full(), { module: 4 }), 'barcode.png'); }
      catch (e) { $('#b-err', root).textContent = e.message; }
    };
  };

  /* ---------------- Password Generator ---------------- */
  T['password-generator'] = root => {
    root.innerHTML = `<div class="tp-row"><span class="tp-label">Length</span><span class="tp-val" id="p-len-v">24</span></div>
      <input id="p-len" type="range" min="6" max="64" value="24">
      <div class="opts" style="margin-top:22px">
        <label class="check"><input type="checkbox" id="p-up" checked> Uppercase A–Z</label>
        <label class="check"><input type="checkbox" id="p-low" checked> Lowercase a–z</label>
        <label class="check"><input type="checkbox" id="p-num" checked> Numbers 0–9</label>
        <label class="check"><input type="checkbox" id="p-sym" checked> Symbols !#$%</label>
        <label class="check"><input type="checkbox" id="p-nolook"> No look-alikes</label>
        <label class="check"><input type="checkbox" id="p-words"> One-click words</label>
      </div>
      <div class="tp-out"><code id="p-out">—</code>
        <button class="btn btn-sig" id="p-copy" style="height:36px;padding:0 16px">Copy</button></div>
      <div class="str" id="p-str"><i></i><i></i><i></i><i></i><span></span></div>
      <div class="tp-actions">${F.btn('p-new', 'Generate again')}${F.btn('p-dl', 'Download .txt', 'btn-line')}</div>
      <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span><b>Nothing leaves this page.</b> Built with <code>crypto.getRandomValues</code>, not <code>Math.random</code>, so it is safe for real accounts.</span></div>`;
    const WORDS = ['tiger','maple','river','copper','orbit','pepper','lantern','cobalt','summit','violet','ember','quartz','meadow','falcon','harbor','indigo'];
    const SETS = {
      up: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', low: 'abcdefghijklmnopqrstuvwxyz',
      num: '0123456789', sym: '!#$%&*+-=?@^_'
    };
    const NO_LOOK = { up: 'ABCDEFGHJKLMNPQRSTUVWXYZ', low: 'abcdefghijkmnopqrstuvwxyz', num: '23456789', sym: '!#$%&*+-=?@^_' };
    const gen = () => {
      const len = +$('#p-len', root).value;
      const nolook = $('#p-nolook', root).checked;
      if ($('#p-words', root).checked) {
        const parts = [];
        let n = 0;
        while (n < Math.max(2, Math.round(len / 7))) { parts.push(pick(WORDS)); n++; }
        const sep = pick(['-', '.', '_']);
        return parts.join(sep) + sep + String(srnd(90) + 10);
      }
      let pool = '';
      ['up', 'low', 'num', 'sym'].forEach(k => {
        if ($('#p-' + k, root).checked) pool += (nolook ? NO_LOOK : SETS)[k];
      });
      if (!pool) pool = SETS.low;
      let s = '';
      for (let i = 0; i < len; i++) s += pool[srnd(pool.length)];
      return s;
    };
    const strength = s => {
      let bits = 0;
      if (/[a-z]/.test(s)) bits += 26;
      if (/[A-Z]/.test(s)) bits += 26;
      if (/[0-9]/.test(s)) bits += 10;
      if (/[^a-zA-Z0-9]/.test(s)) bits += 24;
      return Math.round(s.length * Math.log2(Math.max(bits, 1)));
    };
    const run = () => {
      const s = gen();
      $('#p-out', root).textContent = s;
      $('#p-len-v', root).textContent = $('#p-len', root).value;
      const b = strength(s);
      const bars = $$('#p-str i', root), label = $('#p-str span', root);
      const score = b >= 100 ? 4 : b >= 70 ? 3 : b >= 45 ? 2 : 1;
      bars.forEach((el, i) => {
        el.className = i < score ? (score >= 4 ? 'f' : score === 3 ? 'f' : score === 2 ? 'w' : 'b') : '';
      });
      label.textContent = (score >= 4 ? 'Strong' : score === 3 ? 'Good' : score === 2 ? 'Fair' : 'Weak') + ' · ' + b + ' bits';
      label.style.color = score >= 4 ? 'var(--ok)' : score === 3 ? 'var(--ok)' : score === 2 ? '#B0790F' : '#B42318';
    };
    $('#p-len', root).addEventListener('input', run);
    ['p-up', 'p-low', 'p-num', 'p-sym', 'p-nolook', 'p-words'].forEach(id =>
      $('#' + id, root).addEventListener('change', run));
    $('#p-new', root).onclick = run;
    $('#p-copy', root).onclick = e => copyText($('#p-out', root).textContent, e.currentTarget);
    $('#p-dl', root).onclick = () => downloadText($('#p-out', root).textContent, 'password.txt');
    run();
  };

  /* ---------------- Random Name Generator ---------------- */
  T['name-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.sel('n-type', 'What for', [['brand', 'Brand name'], ['baby', 'Baby name'], ['channel', 'YouTube channel'], ['game', 'Game handle']])}
      ${F.num('n-count', 'How many', 12, 1, 40, 1)}
    </div>
    <div class="actions">${F.btn('n-go', 'Generate')}${F.btn('n-copy', 'Copy all', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>Suggestions</span></div><pre id="n-out">—</pre></div>`;
    const B = {
      brand: {
        a: ['Nova', 'Kite', 'Bolt', 'Lumen', 'Terra', 'Verse', 'Pixel', 'Onyx', 'Saffron', 'Quill', 'Mint', 'Atlas', 'Coral', 'Zen'],
        b: ['labs', 'works', 'studio', 'co', 'haus', 'systems', 'collective', 'supply', 'goods', 'craft']
      },
      baby: {
        a: ['Aarav', 'Ira', 'Kabir', 'Meera', 'Vivaan', 'Anaya', 'Reyansh', 'Saanvi', 'Advait', 'Kiara', 'Ishaan', 'Nitya', 'Dev', 'Tara'],
        b: ['', ' (Boy)', ' (Girl)']
      },
      channel: {
        a: ['Daily', 'Tiny', 'Honest', 'Late', 'Rough', 'Slow', 'Second', 'Open', 'Quiet', 'Extra'],
        b: ['Desk', 'Notes', 'Kitchen', 'Garage', 'Diaries', 'Frames', 'Signal', 'Ledger', 'Studio', 'Lab']
      },
      game: {
        a: ['Shadow', 'Neon', 'Iron', 'Frost', 'Ember', 'Ghost', 'Rogue', 'Storm', 'Void', 'Blade'],
        b: ['Fang', 'Wolf', 'Rider', 'Nova', 'Sniper', 'Knight', 'Byte', 'Ronin', 'Hawk', 'Zero']
      }
    };
    const run = () => {
      const t = $('#n-type', root).value, n = Math.min(40, Math.max(1, +$('#n-count', root).value || 12));
      const set = B[t], out = [];
      for (let i = 0; i < n; i++) {
        let s;
        if (t === 'baby') s = pick(set.a) + pick(set.b);
        else if (t === 'brand') s = Math.random() < 0.5 ? pick(set.a) + pick(set.b) : pick(set.a) + '-' + pick(set.b);
        else s = pick(set.a) + pick(set.b);
        out.push(s);
      }
      $('#n-out', root).textContent = out.map((s, i) => String(i + 1).padStart(2, '0') + '  ' + s).join('\n');
    };
    $('#n-go', root).onclick = run;
    $('#n-type', root).addEventListener('change', run);
    $('#n-copy', root).onclick = e => copyText($('#n-out', root).textContent, e.currentTarget);
    run();
  };

  /* ---------------- Hashtag Generator ---------------- */
  T['hashtag-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('h-topic', 'Topic', 'street food')}
      ${F.sel('h-lang', 'Market', [['in', 'India'], ['global', 'Global']])}
    </div>
    <div class="actions">${F.btn('h-go', 'Generate')}${F.btn('h-copy', 'Copy all', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>Hashtags</span></div><pre id="h-out">—</pre></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Generated from the topic plus common modifiers. Check reach in your own analytics before you rely on any of them.</span></div>`;
    const MODS = ['daily', 'lover', 'life', 'gram', 'ofinstagram', 'addict', 'goals', 'vibes', 'diaries', 'inspo', '2026', 'reels', 'explore', 'love', 'style'];
    const IN = ['indian', 'desi', 'mumbai', 'delhi', 'bengaluru', 'madeinindia', 'swadeshi'];
    const run = () => {
      const topic = ($('#h-topic', root).value || 'topic').trim().toLowerCase();
      const key = topic.replace(/[^a-z0-9]/g, '');
      const list = new Set([key, '#' + key]);
      list.delete(key);
      MODS.forEach(m => list.add('#' + key + m));
      list.add('#' + key + 'india');
      if ($('#h-lang', root).value === 'in') IN.forEach(w => list.add('#' + w + key));
      const arr = Array.from(list).slice(0, 30);
      $('#h-out', root).textContent = arr.join('  ');
    };
    $('#h-go', root).onclick = run;
    $('#h-copy', root).onclick = e => copyText($('#h-out', root).textContent.replace(/\s+/g, ' '), e.currentTarget);
    run();
  };

  /* ---------------- Caption Generator ---------------- */
  T['caption-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('k-topic', 'What is the post about', 'first day at the new job')}
      ${F.sel('k-tone', 'Tone', [['plain', 'Plain and warm'], ['fun', 'Funny'], ['pro', 'Professional'], ['short', 'Three words']])}
    </div>
    <div class="actions">${F.btn('k-go', 'Generate')}${F.btn('k-copy', 'Copy', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>Captions</span></div><pre id="k-out">—</pre></div>`;
    const TPL = {
      plain: ['Started something new today: {t}.', '{t} — and it feels right.', 'Small note to self about {t}.', 'Some days are just {t}. This was one.'],
      fun: ['Officially doing {t} now. Please clap.', '{t}? Yes. Sleep? Later.', 'My camera roll is 90% {t} and I am not sorry.', 'Nobody: … me: {t}.'],
      pro: ['Sharing a quick update on {t}.', 'A milestone worth noting: {t}.', 'Grateful for the team behind {t}.', 'Three things I learnt from {t}.'],
      short: ['{t}. That is it.', 'Today: {t}.', 'Just {t}.', '{t} — finally.']
    };
    const run = () => {
      const t = ($('#k-topic', root).value || 'this').trim();
      const tone = $('#k-tone', root).value;
      const set = TPL[tone];
      $('#k-out', root).textContent = shuffle(set).map((s, i) => (i + 1) + '. ' + s.replace('{t}', t)).join('\n\n');
    };
    $('#k-go', root).onclick = run;
    $('#k-copy', root).onclick = e => copyText($('#k-out', root).textContent, e.currentTarget);
    run();
  };

  /* ---------------- Meme Generator ---------------- */
  T['meme-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('m-top', 'Top text', 'WHEN THE BUILD PASSES')}
      ${F.text('m-bot', 'Bottom text', 'FIRST TIME')}
      ${F.file('m-file', 'Image (JPG or PNG)')}
      ${F.sel('m-case', 'Text case', [['up', 'UPPERCASE'], ['as', 'As typed']])}
    </div>
    <div class="actions">${F.btn('m-go', 'Download PNG')}</div>
    <div id="m-out"><div class="drop">Choose an image above, or <b>click here</b> to pick one.</div></div>`;
    let img = null;
    const draw = () => {
      const W = img ? img.width : 800, H = img ? img.height : 800;
      const cv = makeCanvas(W, H), c = cv.getContext('2d');
      if (img) c.drawImage(img, 0, 0, W, H);
      else { c.fillStyle = '#E9E7E1'; c.fillRect(0, 0, W, H); }
      const size = Math.round(W / 12);
      c.font = '700 ' + size + 'px Impact, "Arial Black", sans-serif';
      c.textAlign = 'center';
      c.lineWidth = Math.max(4, size / 12);
      c.strokeStyle = '#000'; c.fillStyle = '#fff';
      const up = $('#m-case', root).value === 'up';
      const put = (txt, y, base) => {
        if (!txt) return;
        c.textBaseline = base;
        c.strokeText(txt, W / 2, y, W * 0.94);
        c.fillText(txt, W / 2, y, W * 0.94);
      };
      const t = $('#m-top', root).value, b = $('#m-bot', root).value;
      put(up ? t.toUpperCase() : t, size * 1.1, 'top');
      put(up ? b.toUpperCase() : b, H - size * 0.5, 'bottom');
      return cv;
    };
    const refresh = () => preview($('#m-out', root), draw());
    $('#m-file', root).addEventListener('change', async e => {
      const f = e.target.files[0];
      if (!f) return;
      img = await loadImage(await readAsDataURL(f));
      refresh();
    });
    ['m-top', 'm-bot', 'm-case'].forEach(id => $('#' + id, root).addEventListener('input', refresh));
    $('#m-out', root).addEventListener('click', () => $('#m-file', root).click());
    refresh();
    $('#m-go', root).onclick = () => downloadCanvas(draw(), 'meme.png');
  };

  /* ---------------- Logo Maker ---------------- */
  T['logo-maker'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('l-name', 'Brand name', 'ToolDeck')}
      ${F.text('l-initials', 'Mark letters', 'TD')}
      ${F.sel('l-shape', 'Mark shape', [['circle', 'Circle'], ['square', 'Square'], ['triangle', 'Triangle'], ['hex', 'Hexagon']])}
      ${F.color('l-color', 'Colour', '#1447E6')}
    </div>
    <div class="actions">${F.btn('l-go', 'Download PNG')}</div>
    <div id="l-out"></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    const draw = (size) => {
      const S = size || 1024, cv = makeCanvas(S, S), c = cv.getContext('2d');
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, S, S);
      const accent = v('l-color') || '#1447E6';
      const cx = S / 2, cy = S * 0.40, r = S * 0.17;
      c.fillStyle = accent;
      const shape = v('l-shape');
      c.beginPath();
      if (shape === 'circle') c.arc(cx, cy, r, 0, Math.PI * 2);
      else if (shape === 'square') c.rect(cx - r, cy - r, r * 2, r * 2);
      else if (shape === 'triangle') {
        c.moveTo(cx, cy - r * 1.15); c.lineTo(cx + r, cy + r * 0.75); c.lineTo(cx - r, cy + r * 0.75); c.closePath();
      } else {
        for (let i = 0; i < 6; i++) {
          const a = Math.PI / 180 * (60 * i - 90);
          const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
          i ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.closePath();
      }
      c.fill();
      c.fillStyle = '#FFFFFF'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '700 ' + Math.round(r * 0.95) + 'px Inter, Arial, sans-serif';
      c.fillText(v('l-initials') || 'TD', cx, cy + r * 0.04);
      c.fillStyle = '#12141A'; c.textBaseline = 'alphabetic';
      c.font = '700 ' + Math.round(S * 0.105) + 'px Inter, Arial, sans-serif';
      c.fillText(v('l-name') || 'Brand', cx, S * 0.74);
      c.fillStyle = '#8A8F98';
      c.font = '400 ' + Math.round(S * 0.032) + 'px Inter, Arial, sans-serif';
      c.fillText('EST. 2026', cx, S * 0.82);
      return cv;
    };
    const refresh = () => preview($('#l-out', root), draw(640));
    ['l-name', 'l-initials', 'l-shape', 'l-color'].forEach(id =>
      $('#' + id, root).addEventListener('input', refresh));
    refresh();
    $('#l-go', root).onclick = () => downloadCanvas(draw(1024), 'logo.png');
  };

  /* ---------------- Favicon Generator ---------------- */
  T['favicon-generator'] = root => {
    const SIZES = [16, 32, 48, 180, 192, 512];
    root.innerHTML = `<div class="form-grid one">
      ${F.file('f-file', 'Square image (PNG or JPG)')}
    </div>
    <div class="actions" id="f-btns"></div>
    <div id="f-out"><div class="drop">Choose a square image to see every favicon size.</div></div>`;
    let img = null;
    const render = () => {
      if (!img) return;
      const out = $('#f-out', root);
      out.innerHTML = '';
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap;margin-top:18px';
      const btns = $('#f-btns', root);
      btns.innerHTML = '';
      SIZES.forEach(s => {
        const cv = makeCanvas(s, s), c = cv.getContext('2d');
        const m = Math.min(img.width, img.height);
        c.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
        const wrap = document.createElement('div');
        wrap.style.cssText = 'text-align:center';
        const show = makeCanvas(Math.min(64, s), Math.min(64, s));
        show.getContext('2d').drawImage(cv, 0, 0, show.width, show.height);
        show.style.cssText = 'border:1px solid var(--line);margin-bottom:6px;width:' + Math.min(64, s) + 'px;height:' + Math.min(64, s) + 'px';
        const lab = document.createElement('div');
        lab.className = 'tiny';
        lab.style.color = 'var(--muted)';
        lab.textContent = s + 'px';
        wrap.appendChild(show); wrap.appendChild(lab);
        row.appendChild(wrap);
        const b = document.createElement('button');
        b.className = 'btn btn-line btn-sm';
        b.textContent = 'Download ' + s + 'px';
        b.onclick = () => downloadCanvas(cv, 'favicon-' + s + 'x' + s + '.png');
        btns.appendChild(b);
      });
      out.appendChild(row);
    };
    $('#f-file', root).addEventListener('change', async e => {
      const f = e.target.files[0];
      if (!f) return;
      img = await loadImage(await readAsDataURL(f));
      render();
    });
  };

  /* ---------------- Salary Slip ---------------- */
  T['salary-slip'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('s-emp', 'Employee name', 'Suryanarayan Panda')}
      ${F.text('s-id', 'Employee ID', 'TD-0042')}
      ${F.text('s-month', 'Month', new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }))}
      ${F.text('s-basic', 'Basic', '48000')}
      ${F.text('s-hra', 'HRA', '19200')}
      ${F.text('s-allow', 'Other allowances', '8000')}
      ${F.text('s-pf', 'PF deduction', '5760')}
      ${F.text('s-tax', 'TDS', '3200')}
    </div>
    <div class="actions">${F.btn('s-go', 'Print / Save as PDF')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Enter monthly figures. Gross, deductions and net pay are worked out in the page.</span></div>`;
    const v = id => parseFloat(($('#' + id, root).value || '0').replace(/,/g, '')) || 0;
    const t = id => ($('#' + id, root).value || '').trim();
    $('#s-go', root).onclick = () => {
      const gross = v('s-basic') + v('s-hra') + v('s-allow');
      const ded = v('s-pf') + v('s-tax');
      const net = gross - ded;
      const row = (l, a) => `<tr><td style="padding:6px 0;border-bottom:1px solid #eee">${l}</td><td style="text-align:right;padding:6px 0;border-bottom:1px solid #eee">${inr(a)}</td></tr>`;
      printHTML(`<div style="font-family:Inter,Arial,sans-serif;color:#111;max-width:175mm">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div><div style="font-size:20px;font-weight:700">Salary Slip</div>
          <div style="font-size:12px;color:#555;margin-top:3px">${esc(t('s-month'))}</div></div>
          <div style="text-align:right;font-size:12px;color:#555">${esc(t('s-emp'))}<br>${esc(t('s-id'))}</div>
        </div>
        <div style="border-top:1px solid #111;margin:14px 0 4px"></div>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-top:10px">
          <tr><th style="text-align:left;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#777;padding-bottom:6px">Earnings</th>
              <th style="text-align:right;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#777;padding-bottom:6px">Amount</th></tr>
          ${row('Basic', v('s-basic'))}${row('HRA', v('s-hra'))}${row('Other allowances', v('s-allow'))}
          <tr><td style="padding:8px 0;font-weight:700">Gross</td><td style="text-align:right;padding:8px 0;font-weight:700">${inr(gross)}</td></tr>
          <tr><th style="text-align:left;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#777;padding:14px 0 6px">Deductions</th><th></th></tr>
          ${row('Provident fund', v('s-pf'))}${row('TDS', v('s-tax'))}
          <tr><td style="padding:8px 0;font-weight:700">Total deductions</td><td style="text-align:right;padding:8px 0;font-weight:700">${inr(ded)}</td></tr>
          <tr><td style="padding:12px 0 0;border-top:2px solid #111;font-weight:700;font-size:14px">Net pay</td>
              <td style="text-align:right;padding:12px 0 0;border-top:2px solid #111;font-weight:700;font-size:14px">${inr(net)}</td></tr>
        </table>
        <div style="margin-top:24px;font-size:10.5px;color:#777">This is a computer-generated slip and does not need a signature.</div>
      </div>`);
    };
  };

  /* ---------------- Application Letter ---------------- */
  T['application-letter'] = root => {
    const TYPES = {
      leave: {
        subject: 'Application for leave',
        body: 'I request leave from 18 to 19 December 2026 on account of a family function at my native place.',
        open: 'With reference to the subject cited above, I wish to apply for leave from my duties for the period mentioned below. I have made the necessary arrangements to ensure that my work does not suffer in my absence, and my colleagues have been briefed on the matters requiring attention.',
        close: 'I request you to kindly sanction the leave applied for. I shall be grateful for your consideration and will report for duty immediately on my return.',
        encl: ''
      },
      job: {
        subject: 'Application for the post of …',
        body: 'I hold a degree in … and have … years of experience in … . I am confident that this background would allow me to contribute from the first month.',
        open: 'I am writing to apply for the position advertised by your organisation. Having gone through the requirements of the role, I believe my background and skills align closely with what you are looking for, and I would welcome the opportunity to contribute to your team.',
        close: 'My curriculum vitae is enclosed for your kind perusal. I would be glad to discuss my suitability in person and can make myself available for an interview at short notice.',
        encl: 'Curriculum vitae'
      },
      bank: {
        subject: 'Request regarding my account',
        body: 'My account number is … and the matter requiring attention is … .',
        open: 'I am writing in connection with the account maintained by me with your branch. I request your kind attention to the matter detailed below and would be grateful for your assistance in resolving it at the earliest.',
        close: 'I request you to look into the matter and do the needful. Kindly let me know if any further documents or particulars are required from my end.',
        encl: ''
      }
    };
    const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    root.innerHTML = `<div class="form-grid">
      ${F.sel('a-type', 'Letter type', [['leave', 'Leave application'], ['job', 'Job application'], ['bank', 'Bank letter']])}
      ${F.text('a-name', 'Your name', 'Suryanarayan Panda', 'Suryanarayan Panda')}
      ${F.text('a-to', 'Addressed to', 'The Manager, Acme Pvt Ltd', 'The Manager, Acme Pvt Ltd')}
      ${F.text('a-date', 'Date', today, today)}
      ${F.text('a-sub', 'Subject line', 'Application for leave', TYPES.leave.subject)}
      <div class="full">${F.area('a-body', 'Details (the middle paragraph)', '', 3, TYPES.leave.body)}</div>
    </div>
    <div class="actions">${F.btn('a-go', 'Generate', 'btn-dark')}${F.btn('a-copy', 'Copy', 'btn-line')}${F.btn('a-print', 'Print', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>Letter</span></div><pre id="a-out">—</pre></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Written in the usual Indian business register: subject line, three paragraphs, and the right complimentary close. Address it to a person — “Dr Meera Nair, Principal” — and it switches to “Dear Dr Nair” with “Yours sincerely”; leave it as an office and it uses “Dear Sir / Madam” with “Yours faithfully”.</span></div>`;

    let lastType = 'leave';

    const build = () => {
      const t = $('#a-type', root).value;
      const cfg = TYPES[t];
      const name = $('#a-name', root).value.trim() || '[your name]';
      const to = $('#a-to', root).value.trim() || 'The Manager';
      const date = $('#a-date', root).value.trim() || today;
      const sub = $('#a-sub', root).value.trim() || cfg.subject;
      const body = $('#a-body', root).value.trim();

      /* "Dear Sir / Madam" pairs with "Yours faithfully"; a named recipient with "Yours sincerely" */
      const named = to.match(/^\s*((?:Mr|Mrs|Ms|Dr|Prof)\.?\s+[^,]+)/i);
      const salutation = named ? 'Dear ' + named[1].trim() + ',' : 'Dear Sir / Madam,';
      const signoff = named ? 'Yours sincerely,' : 'Yours faithfully,';

      const out = [date, '', 'To', to, '', 'Subject: ' + sub, '', salutation, '', cfg.open];
      if (body) out.push('', body);
      out.push('', cfg.close, '', 'Thanking you,', '', signoff, '', name);
      if (cfg.encl) out.push('', 'Enclosure: ' + cfg.encl);
      return out.join('\n');
    };

    const run = () => { $('#a-out', root).textContent = build(); };

    /* switching type swaps the sample subject and details, but never overwrites what you typed */
    $('#a-type', root).addEventListener('change', () => {
      const nt = $('#a-type', root).value;
      const subEl = $('#a-sub', root), bodyEl = $('#a-body', root);
      if (subEl.value.trim() === TYPES[lastType].subject) subEl.value = TYPES[nt].subject;
      if (bodyEl.value.trim() === TYPES[lastType].body) bodyEl.value = TYPES[nt].body;
      lastType = nt;
      run();
    });

    $('#a-go', root).onclick = run;
    $('#a-copy', root).onclick = e => copyText($('#a-out', root).textContent, e.currentTarget);
    $('#a-print', root).onclick = () => printHTML(
      `<pre style="font-family:Georgia,serif;font-size:12pt;line-height:1.75;white-space:pre-wrap;max-width:160mm;margin:0">${esc(build())}</pre>`);
    ['a-name', 'a-to', 'a-date', 'a-sub', 'a-body'].forEach(id =>
      $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Story / Idea Generator ---------------- */
  T['story-generator'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.sel('st-genre', 'Genre', [
        ['thriller', 'Thriller'], ['romance', 'Romance'], ['scifi', 'Science fiction'],
        ['family', 'Family drama'], ['mystery', 'Small-town mystery'], ['work', 'Workplace']])}
      <div></div>
    </div>
    <div class="actions">${F.btn('st-go', 'Generate another')}${F.btn('st-copy', 'Copy', 'btn-line')}</div>
    <div class="out-light"><div class="ol-head"><span>Story idea</span></div><pre id="st-out">—</pre></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Every idea is assembled from that genre's own pool of characters, places, wants, obstacles, turns and stakes — so the logline, the premise and each beat are drawn fresh. It gives you a starting point, not a plot.</span></div>`;

    const G = {
      thriller: {
        who: ['a night-shift nurse', 'a retired inspector who still keeps a notebook', 'a small-town journalist with one contact left', 'a cab driver who knows every back road', 'a forensic accountant who found it by accident'],
        where: ['a hospital that never quite sleeps', 'a coastal town where everyone is related', 'a metro city in a week of power cuts', 'a highway dhaba that sees everything at 2 a.m.'],
        want: ['a ledger that was never meant to surface', 'the truth about a fire everyone agreed to forget', 'one last confession, on the record', 'a name on a list that should not exist', 'the one page missing from the post-mortem'],
        blocks: ['the only witness is lying', 'the file was not lost — it was sold', 'the man who hired them is family', 'the case was closed for a reason', 'the witness is being protected by someone senior'],
        turn: ['the caller is inside the house', 'the body is not who they said', 'the tape has a second voice on it', 'the accident happened twice'],
        stakes: ['their own name on the charge sheet', 'the person they promised to protect', 'the job paying for a parent\'s treatment', 'the only version of the story their family believes'],
        q: ['What would you give to be believed?', 'Who do you protect when the truth costs you your job?', 'How long can you keep a promise you made to the wrong person?'],
        titles: ['Night Shift', 'The Ledger', 'Second Voice', 'Back Road', 'The Case That Closed']
      },
      romance: {
        who: ['a wedding photographer who has stopped believing in weddings', 'a bookstore owner down to the last three months of rent', 'a food delivery rider whose route always passes one window', 'a late-night radio host who takes callers but never calls', 'a caterer who has worked every wedding in the family'],
        where: ['a city too big to bump into anyone twice', 'a hill town in the off season', 'the same building, four floors apart', 'a train that runs the same route every Sunday'],
        want: ['a second chance they have not earned yet', 'one honest conversation', 'a reason to stay in a town they were leaving', 'the courage to say it first', 'to be chosen once, without having to ask'],
        blocks: ['the timing has never once been right', 'there is someone else, technically', 'their families have a history', 'the last time ended badly and publicly', 'the family has already decided for them'],
        turn: ['the letters were written and never sent', 'the other person knew all along', 'the transfer comes through the same week', 'a mutual friend says too much at a wedding'],
        stakes: ['the friendship that survived everything else', 'the life they have carefully rebuilt', 'the job that moves them to another city', 'being the one who ruined the wedding'],
        q: ['Is timing an excuse or a reason?', 'What do you owe a person who never asked?', 'Can you love someone and still leave?'],
        titles: ['Off Season', 'Four Floors Up', 'The Unsent Letter', 'Last Call', 'Sunday Train']
      },
      scifi: {
        who: ['a maintenance engineer on a colony ship', 'a translator who is the only one who can talk to it', 'a data archivist on a planet of backups', 'a drone pilot flying a machine that has started asking questions', 'a cartographer mapping a planet that keeps moving'],
        where: ['a colony ship eleven years out', 'a city built on top of its own ruins', 'a station where the clocks disagree', 'a lab sealed for a decade'],
        want: ['a signal that should not exist', 'the missing eleven minutes', 'a copy of their own memory', 'permission to go back', 'a way to send one message home'],
        blocks: ['the ship has been answering', 'the past keeps editing itself', 'there were two of them all along', 'the archive is the only survivor', 'the system logs every attempt to leave'],
        turn: ['the message is in their own voice', 'the backup is older than the original', 'the colony voted on this and forgot', 'the machine has been waiting for consent'],
        stakes: ['being the only person who remembers', 'the last unedited copy of themselves', 'everyone who trusts them to be right', 'the right to come home'],
        q: ['If a copy remembers better than you, which one is you?', 'What do you owe a machine that learned to ask?', 'Is forgetting a mercy or a failure?'],
        titles: ['Eleven Minutes', 'The Archive', 'Second Copy', 'Quiet Signal', 'Consent']
      },
      family: {
        who: ['the youngest daughter who left and came back', 'a father who has never once explained himself', 'the aunt who kept everything and threw nothing', 'an only son managing the family shop', 'the middle child who kept the peace and the receipts'],
        where: ['a house with one room nobody enters', 'a wedding in a family that has not spoken in years', 'the shop, on the last day before the sale', 'a hospital corridor at 3 a.m.'],
        want: ['the house to stay in the family', 'an apology nobody has made', 'one dinner without a fight', 'the truth about the will', 'to be told the truth without having to ask'],
        blocks: ['everyone is being polite instead of honest', 'the money is gone and nobody will say it', 'the wrong sibling has been blamed for years', 'the letter arrives too late', 'the will names someone nobody has met'],
        turn: ['the diary has a final page', 'the debt was paid long ago, quietly', 'the one who left was asked to', 'the photograph has someone cut out of it'],
        stakes: ['the last family gathering anyone will attend', 'the shop with their grandfather\'s name on it', 'being invited again', 'the version of the story the children will inherit'],
        q: ['What is owed to a family you left?', 'Can you forgive someone who never asked?', 'Who keeps the house when nobody wants it?'],
        titles: ['The Locked Room', 'Last Dinner', 'The Cut Photograph', 'Shop Name', 'Final Page']
      },
      mystery: {
        who: ['the postmaster who reads every address', 'a schoolteacher back after twenty years', 'the man who runs the only repair shop', 'a student home for the holidays', 'the retired bus conductor who remembers every stop'],
        where: ['a town where the bus comes twice a day', 'a hill station in the rain', 'a village on the wrong side of the highway', 'the same tea stall, every evening, for forty years'],
        want: ['the truth about a disappearance nobody reported', 'a name scratched off a plaque', 'the letter that came back unopened', 'the reason the road was never finished', 'the second half of a torn photograph'],
        blocks: ['the whole town agrees on a version that cannot be true', 'the one person who would know has stopped speaking', 'the records burned in a fire nobody investigated', 'everyone is being kind about it, which is worse', 'the one witness left is the one who did it'],
        turn: ['the missing person wrote to themselves', 'the plaque had a second name', 'the road was paid for twice', 'somebody still pays the rent on the empty house'],
        stakes: ['being the outsider who opened it', 'the teaching job they just got back', 'their mother\'s standing in the town', 'the only friend who told them the truth'],
        q: ['Why would a whole town agree to forget?', 'Who benefits from a story nobody tells?', 'Is silence the same as a lie?'],
        titles: ['Two Buses a Day', 'The Unopened Letter', 'Scratched Off', 'The Empty House', 'Tea Stall']
      },
      work: {
        who: ['a team lead promoted for the wrong reasons', 'the newest hire with a better idea than the boss', 'a manager doing two people\'s jobs', 'the one person who reads the contracts', 'a contractor who is not on the payroll and knows it'],
        where: ['an office where the lights stay on all night', 'a startup two months from running out', 'a factory floor during a safety audit', 'a co-working space with too many founders'],
        want: ['to keep the team together through the layoffs', 'credit for the work they actually did', 'one honest performance review', 'the transfer that gets them out', 'a written reason for the decision'],
        blocks: ['the numbers are being moved around', 'the person blocking it signs their salary', 'everyone was told a different version', 'the deadline is real and the plan is not', 'the manager who could fix it is on leave'],
        turn: ['the email was meant for someone else', 'the audit was requested from inside', 'the reference letter was never written', 'the layoff list is alphabetical and they know it'],
        stakes: ['the severance everyone is counting on', 'the reference they will need next', 'the friends they made on that floor', 'being the one who said it out loud'],
        q: ['What do you owe the people you manage?', 'Is loyalty to a team or to a company?', 'When is quiet the wrong answer?'],
        titles: ['Lights On', 'Two Months', 'The Audit', 'Alphabetical', 'Reference']
      }
    };

    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

    const run = () => {
      const g = G[$('#st-genre', root).value];
      const who = pick(g.who), where = pick(g.where), want = pick(g.want);
      const blocks = pick(g.blocks), turn = pick(g.turn), stakes = pick(g.stakes);
      const title = pick(g.titles), question = pick(g.q);

      const logline = `A story about ${who} who wants ${want} — but ${blocks}.`;
      /* the premise says different things: place, the turn, and the price */
      const premise = `Set in ${where}, it follows ${who} — who wants ${want}, and runs straight into the fact that ${blocks}. ` +
        `When ${turn}, the cost of going on becomes ${stakes}.`;

      /* each beat is picked from its own variants, so two ideas rarely outline the same way */
      const beats = [
        pick([
          `Open on ${who} in ${where}, mid-way through something ordinary that will matter later.`,
          `We meet ${who} in ${where}, and something is already slightly wrong.`
        ]),
        pick([
          `They need ${want}. The first thing in the way is that ${blocks}.`,
          `The goal is ${want}; what makes it impossible is that ${blocks}.`
        ]),
        pick([
          `The turn: ${turn}.`,
          `Then the ground shifts — ${turn}.`
        ]),
        pick([
          `Pushing on puts ${stakes} on the table.`,
          `And the price is specific: ${stakes}.`
        ]),
        pick([
          `Close on a choice, not a resolution — the smallest version of what they wanted.`,
          `End before the answer: let them choose, and let the choice cost something.`
        ])
      ];

      $('#st-out', root).textContent =
        'WORKING TITLE\n' + title + '\n\n' +
        'LOGLINE\n' + logline + '\n\n' +
        'PREMISE\n' + premise + '\n\n' +
        'THE QUESTION IT ASKS\n"' + question + '"\n\n' +
        'FIVE BEATS\n' + beats.map((b, i) => (i + 1) + '. ' + b).join('\n');
    };

    $('#st-go', root).onclick = run;
    $('#st-genre', root).addEventListener('change', run);
    $('#st-copy', root).onclick = e => copyText($('#st-out', root).textContent, e.currentTarget);
    run();
  };

})();
