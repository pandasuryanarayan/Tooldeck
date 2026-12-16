/* ToolDeck — 06 Document & print + 07 Fun + 08 Study */
(function () {

  /* ---------------- Resume to PDF ---------------- */
  T['resume-to-pdf'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('rt-name', 'Name', 'Suryanarayan Panda')}
      ${F.text('rt-role', 'Role', 'Frontend Developer')}
      ${F.text('rt-contact', 'Contact line', 'psuryanarayan94@gmail.com · +91 98765 43210 · Bengaluru')}
      <div class="full">${F.area('rt-exp', 'Experience — Role | Company | Dates', 'Frontend Developer | Zeta | 2022–2025\nWeb Developer | Freelance | 2021–2022', 4)}</div>
      <div class="full">${F.area('rt-edu', 'Education — Course | Institute | Year', 'B.Tech CSE | VSSUT Burla | 2021', 2)}</div>
      <div class="full">${F.area('rt-skills', 'Skills', 'JavaScript, React, CSS, SQL, Figma', 2)}</div>
    </div>
    <div class="actions">${F.btn('rt-go', 'Print / Save as PDF')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>A tighter one-page layout than the Resume Builder — for when everything has to fit on one sheet.</span></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    $('#rt-go', root).onclick = () => {
      const lines = t => t.split('\n').map(s => s.split('|').map(x => x.trim())).filter(a => a[0]);
      printHTML(`<div style="font-family:Inter,Arial,sans-serif;color:#111;font-size:11.5pt;line-height:1.45;max-width:175mm">
        <div style="font-size:26pt;font-weight:700;letter-spacing:-.02em;line-height:1.05">${esc(v('rt-name'))}</div>
        <div style="font-size:12pt;color:#333;margin-top:2pt">${esc(v('rt-role'))}</div>
        <div style="font-size:9pt;color:#555;margin-top:4pt">${esc(v('rt-contact'))}</div>
        <div style="border-top:1px solid #111;margin:10pt 0 0"></div>
        <h2 style="font-size:8.5pt;letter-spacing:.16em;text-transform:uppercase;margin:12pt 0 4pt">Experience</h2>
        ${lines(v('rt-exp')).map(a => `<div style="margin-bottom:5pt"><b>${esc(a[0])}</b>${a[1] ? ' — ' + esc(a[1]) : ''}<span style="color:#666;font-size:9pt"> ${a[2] ? '· ' + esc(a[2]) : ''}</span></div>`).join('')}
        <h2 style="font-size:8.5pt;letter-spacing:.16em;text-transform:uppercase;margin:12pt 0 4pt">Education</h2>
        ${lines(v('rt-edu')).map(a => `<div>${esc(a.join(' · '))}</div>`).join('')}
        <h2 style="font-size:8.5pt;letter-spacing:.16em;text-transform:uppercase;margin:12pt 0 4pt">Skills</h2>
        <div>${esc(v('rt-skills'))}</div>
      </div>`);
    };
  };

  /* ---------------- Biodata ---------------- */
  T['biodata'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('bd-name', 'Full name', 'Suryanarayan Panda')}
      ${F.text('bd-dob', 'Date of birth', '14 August 1994')}
      ${F.text('bd-height', 'Height', "5' 9\"")}
      ${F.sel('bd-marital', 'Marital status', [['', 'Not stated'], ['Never married', 'Never married'],
        ['Divorced', 'Divorced'], ['Widowed', 'Widowed'], ['Separated', 'Separated']])}
      ${F.text('bd-mother', 'Mother tongue', 'Odia')}
      ${F.text('bd-lang', 'Languages spoken', 'Odia, Hindi, English')}
      ${F.sel('bd-blood', 'Blood group', [['', 'Not stated'], ['A+', 'A+'], ['A-', 'A-'], ['B+', 'B+'],
        ['B-', 'B-'], ['O+', 'O+'], ['O-', 'O-'], ['AB+', 'AB+'], ['AB-', 'AB-']])}
      ${F.text('bd-educ', 'Education', 'B.Tech, Computer Science')}
      ${F.text('bd-job', 'Occupation', 'Software Engineer, Bengaluru')}
      ${F.text('bd-family', 'Family', 'Father: retired teacher · Mother: homemaker')}
      ${F.text('bd-contact', 'Contact', '+91 98765 43210')}
      ${F.text('bd-extra', 'Other', 'Vegetarian · No habits')}
      <div class="full">${F.file('bd-photo', 'Photo (optional — printed at the top of the page)')}</div>
    </div>
    <div id="bd-photo-preview" style="margin-top:14px"></div>
    <div class="actions">${F.btn('bd-go', 'Print / Save as PDF')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Add or remove rows by leaving a field blank — blank rows are dropped from the printed page.</span></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    let photo = '';
    $('#bd-photo', root).addEventListener('change', async e => {
      const f = e.target.files[0];
      const box = $('#bd-photo-preview', root);
      if (!f) { photo = ''; box.innerHTML = ''; return; }
      photo = await readAsDataURL(f);
      box.innerHTML = `<div class="preview"><img src="${photo}" alt="Photo preview"
        style="width:120px;height:150px;object-fit:cover;border-radius:8px"></div>`;
    });
    $('#bd-go', root).onclick = () => {
      const rows = [
        ['Date of birth', v('bd-dob')], ['Height', v('bd-height')],
        ['Marital status', v('bd-marital')], ['Mother tongue', v('bd-mother')],
        ['Languages spoken', v('bd-lang')], ['Blood group', v('bd-blood')],
        ['Education', v('bd-educ')], ['Occupation', v('bd-job')], ['Family', v('bd-family')],
        ['Other', v('bd-extra')], ['Contact', v('bd-contact')]
      ].filter(r => r[1]);
      const head = `<div style="text-align:center">
          <div style="font-size:9pt;letter-spacing:.28em;text-transform:uppercase;color:#777">Marriage biodata</div>
          <div style="font-size:24pt;margin-top:6pt">${esc(v('bd-name'))}</div>
          <div style="width:60pt;height:1px;background:#111;margin:10pt auto"></div>
        </div>`;
      const withPhoto = photo
        ? `<div style="display:flex;gap:14pt;align-items:flex-start">
             <div style="flex:1">${head}</div>
             <img src="${photo}" alt="" style="width:32mm;height:40mm;object-fit:cover;border-radius:2mm">
           </div>`
        : head;
      printHTML(`<div style="font-family:Georgia,serif;color:#111;max-width:165mm">
        ${withPhoto}
        <table style="width:100%;border-collapse:collapse;margin-top:16pt;font-size:12pt">
          ${rows.map(r => `<tr><td style="padding:7pt 0;border-bottom:1px solid #ddd;width:38%;color:#555">${esc(r[0])}</td>
            <td style="padding:7pt 0;border-bottom:1px solid #ddd">${esc(r[1])}</td></tr>`).join('')}
        </table>
      </div>`);
    };
  };

  /* ---------------- Timetable ---------------- */
  T['timetable'] = root => {
    const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const SAMPLE = [
      ['Maths', 'Algebra', 'Geometry', 'Algebra', 'Calculus', 'Revision'],
      ['Physics', 'Optics', 'Motion', 'Optics', 'Motion', 'Lab'],
      ['English', 'Prose', 'Poetry', 'Prose', 'Writing', 'Reading']
    ];
    root.innerHTML = `<div class="form-grid one">
        ${F.text('tt-title', 'Heading', '', 'Class XII-B · Weekly timetable')}
      </div>
      <div class="grid-wrap"><table class="grid-table">
        <thead><tr><th class="grid-th">Period</th>${DAYS.map(d => `<th class="grid-th">${d}</th>`).join('')}
        <th class="grid-th grid-x"></th></tr></thead>
        <tbody id="tt-rows"></tbody>
      </table></div>
      <div class="row-inline" style="margin-top:12px">
        <button class="btn btn-line btn-sm" id="tt-add" type="button">+ Add row</button>
        <span class="tiny" style="color:var(--muted);text-transform:none;letter-spacing:0">Add as many periods as you need — the × on the right removes one.</span>
      </div>
      <div class="actions">${F.btn('tt-go', 'Print / Save as PDF')}</div>`;

    const rowsBox = $('#tt-rows', root);

    const addRow = vals => {
      const v = vals || ['', '', '', '', '', ''];
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><input class="grid-in grid-lead" type="text" placeholder="Period" value="${esc(v[0] || '')}" aria-label="Period"></td>
        ${DAYS.map((d, i) => `<td><input class="grid-in" type="text" placeholder="${d}" value="${esc(v[i + 1] || '')}" aria-label="${d}"></td>`).join('')}
        <td class="grid-x"><button class="grid-del" type="button" title="Remove this row" aria-label="Remove this row">&times;</button></td>`;
      tr.querySelector('.grid-del').addEventListener('click', () => {
        tr.remove();
        if (!$('#tt-rows tr', root)) addRow();      /* never leave the table empty */
      });
      rowsBox.appendChild(tr);
      return tr;
    };

    const readRows = () => $$('#tt-rows tr', root).map(tr => $$('input', tr).map(i => i.value.trim()));

    const buildSheet = () => {
      const rows = readRows().filter(r => r.some(Boolean));
      const title = ($('#tt-title', root).value || '').trim();
      const cell = 'border:1px solid #999;padding:6pt';
      const head = 'border:1px solid #111;padding:6pt;background:#F2F0EB;font-size:8pt;letter-spacing:.1em;text-transform:uppercase';
      return `<div style="font-family:Inter,Arial,sans-serif;color:#111">
        ${title ? `<div style="font-size:16pt;font-weight:700;margin-bottom:10pt">${esc(title)}</div>` : ''}
        <table style="width:100%;border-collapse:collapse;font-size:9.5pt">
          <thead><tr><th style="text-align:left;${head}">Period</th>
          ${DAYS.map(d => `<th style="${head}">${d}</th>`).join('')}</tr></thead>
          <tbody>${rows.length
            ? rows.map(r => `<tr><td style="${cell};font-weight:600">${esc(r[0])}</td>
              ${DAYS.map((d, i) => `<td style="${cell}">${esc(r[i + 1] || '')}</td>`).join('')}</tr>`).join('')
            : `<tr><td colspan="6" style="${cell};padding:14pt;color:#777">Fill a row above and it appears here.</td></tr>`}</tbody>
        </table>
      </div>`;
    };

    $('#tt-add', root).addEventListener('click', () => {
      const tr = addRow();
      $$('input', tr)[0].focus();
    });
    $('#tt-go', root).onclick = () => printHTML(buildSheet());

    SAMPLE.forEach(r => addRow(r));
  };

  /* ---------------- Price List ---------------- */
  T['price-list'] = root => {
    const SAMPLE = [
      ['Basmati rice', '1 kg', '120'], ['Toor dal', '1 kg', '145'],
      ['Sunflower oil', '1 L', '158'], ['Sugar', '1 kg', '46']
    ];
    root.innerHTML = `<div class="form-grid">
        ${F.text('pl-title', 'Business name', '', 'Panda Stores')}
        ${F.text('pl-sub', 'Subtitle', '', 'Wholesale rates · December 2026')}
      </div>
      <div class="grid-wrap"><table class="grid-table compact">
        <thead><tr><th class="grid-th">Item</th><th class="grid-th grid-narrow">Unit</th>
        <th class="grid-th grid-narrow">Rate (₹)</th><th class="grid-th grid-x"></th></tr></thead>
        <tbody id="pl-rows"></tbody>
      </table></div>
      <div class="row-inline" style="margin-top:12px">
        <button class="btn btn-line btn-sm" id="pl-add" type="button">+ Add row</button>
        <span class="tiny" style="color:var(--muted);text-transform:none;letter-spacing:0">Add as many items as you need — the × on the right removes one.</span>
      </div>
      <div class="actions">${F.btn('pl-go', 'Print / Save as PDF')}</div>`;

    const rowsBox = $('#pl-rows', root);

    const addRow = vals => {
      const v = vals || ['', '', ''];
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><input class="grid-in grid-lead" type="text" placeholder="Basmati rice" value="${esc(v[0] || '')}" aria-label="Item"></td>
        <td><input class="grid-in" type="text" placeholder="1 kg" value="${esc(v[1] || '')}" aria-label="Unit"></td>
        <td><input class="grid-in" type="text" inputmode="decimal" placeholder="120" value="${esc(v[2] || '')}" aria-label="Rate"></td>
        <td class="grid-x"><button class="grid-del" type="button" title="Remove this row" aria-label="Remove this row">&times;</button></td>`;
      tr.querySelector('.grid-del').addEventListener('click', () => {
        tr.remove();
        if (!$('#pl-rows tr', root)) addRow();
      });
      rowsBox.appendChild(tr);
      return tr;
    };

    const readRows = () => $$('#pl-rows tr', root).map(tr => $$('input', tr).map(i => i.value.trim()));

    const buildSheet = () => {
      const rows = readRows().filter(r => r.some(Boolean));
      const title = ($('#pl-title', root).value || '').trim();
      const sub = ($('#pl-sub', root).value || '').trim();
      return `<div style="font-family:Inter,Arial,sans-serif;color:#111">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12pt;flex-wrap:wrap;border-bottom:2px solid #111;padding-bottom:8pt">
          <div style="font-size:18pt;font-weight:700">${esc(title)}</div>
          <div style="font-size:9pt;color:#666">${esc(sub)}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-top:10pt;font-size:11pt">
          <tbody>${rows.length
            ? rows.map(r => `<tr>
                <td style="padding:6pt 0;border-bottom:1px solid #ddd">${esc(r[0])}</td>
                <td style="padding:6pt 0;border-bottom:1px solid #ddd;color:#666;width:22%">${esc(r[1])}</td>
                <td style="padding:6pt 0;border-bottom:1px solid #ddd;text-align:right;width:22%;font-variant-numeric:tabular-nums">₹${esc(r[2])}</td>
              </tr>`).join('')
            : `<tr><td colspan="3" style="padding:14pt 0;color:#777">Fill a row above and it appears here.</td></tr>`}</tbody>
        </table>
        <div style="margin-top:14pt;font-size:8.5pt;color:#777">Prices are per unit shown and subject to change without notice.</div>
      </div>`;
    };

    $('#pl-add', root).addEventListener('click', () => {
      const tr = addRow();
      $$('input', tr)[0].focus();
    });
    $('#pl-go', root).onclick = () => printHTML(buildSheet());

    SAMPLE.forEach(r => addRow(r));
  };

  /* ---------------- Certificate / ID Card (print) ---------------- */
  T['certificate-print'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('cq-name', 'Recipient', 'Suryanarayan Panda')}
      ${F.text('cq-what', 'For', 'completing the ToolDeck frontend course')}
      ${F.text('cq-by', 'Signed by', 'Programme Director')}
      ${F.text('cq-date', 'Date', new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }))}
    </div>
    <div class="actions">${F.btn('cq-go', 'Print')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Set your printer to A4 landscape for this one.</span></div>`;
    const v = id => ($('#' + id, root).value || '').trim();
    $('#cq-go', root).onclick = () => {
      printHTML(`<div style="font-family:Georgia,serif;color:#111;border:3px double #111;padding:40pt;text-align:center;max-width:250mm">
        <div style="font-size:9pt;letter-spacing:.3em;text-transform:uppercase;color:#777">Certificate</div>
        <div style="font-size:26pt;margin:14pt 0 6pt">of achievement</div>
        <div style="font-size:11pt;color:#555;margin-bottom:18pt">This is to certify that</div>
        <div style="font-size:24pt;border-bottom:1px solid #111;display:inline-block;padding:0 20pt 4pt">${esc(v('cq-name'))}</div>
        <div style="font-size:12pt;margin:18pt auto 0;max-width:150mm;line-height:1.6">has been awarded this certificate for ${esc(v('cq-what'))}.</div>
        <div style="display:flex;justify-content:space-between;margin-top:46pt;font-size:10pt">
          <div style="text-align:left"><div style="border-top:1px solid #111;padding-top:5pt;min-width:60mm">${esc(v('cq-by'))}</div></div>
          <div style="text-align:right"><div style="border-top:1px solid #111;padding-top:5pt;min-width:60mm">${esc(v('cq-date'))}</div></div>
        </div>
      </div>`);
    };
  };

  /* ---------------- ID Card Sheet ---------------- */
  T['id-card-sheet'] = root => {
    const LAYOUT = {
      portrait:  { cols: 3, per: 9, w: '54mm', h: '86mm' },
      landscape: { cols: 2, per: 8, w: '86mm', h: '54mm' }
    };
    const PHOTO_W = 168, PHOTO_H = 200;          /* stored at card size: light, fast, still sharp */

    root.innerHTML = `<div class="form-grid">
        ${F.text('ids-org', 'Organisation', '', 'Greenwood Public School')}
        ${F.text('ids-tag', 'Line under the name (optional)', '', '')}
      </div>
      <div class="form-grid" style="margin-top:16px">
        ${F.color('ids-color', 'Accent colour', '#1447E6')}
        ${F.sel('ids-layout', 'Card layout', [['portrait', 'Portrait — 9 per A4'], ['landscape', 'Landscape — 8 per A4']])}
        ${F.sel('ids-style', 'Colour style', [['strip', 'Strip along the top'], ['full', 'Whole card in the colour']])}
        ${F.num('ids-copies', 'Copies of each card', 1, 1, 30, 1)}
        <div class="f"><span>Back side</span>
          <label class="check"><input type="checkbox" id="ids-back"> Print a back side for each card</label>
        </div>
        <div class="f"><span>Logo (optional)</span>
          <div class="row-inline">
            <button class="btn btn-line btn-sm" id="ids-logo-btn" type="button">Choose logo</button>
            <input id="ids-logo" type="file" accept="image/*" hidden>
            <span class="tiny" id="ids-logo-name" style="color:var(--muted);text-transform:none;letter-spacing:0">None</span>
          </div>
        </div>
        <div class="f"><span>Extras on each card</span>
          <div class="row-inline" style="gap:16px">
            <label class="check"><input type="checkbox" id="ids-qr"> QR code</label>
            <label class="check"><input type="checkbox" id="ids-bar"> Barcode</label>
            <label class="check"><input type="checkbox" id="ids-sign"> Signature line</label>
          </div>
        </div>
      </div>

      <div class="form-grid" id="ids-back-fields" hidden style="margin-top:16px">
        <div class="full">${F.area('ids-address', 'Address / contact block (back side)', 'Greenwood Public School, Plot 12, Sector 5, Navi Mumbai 400703 · +91 22 4000 1234', 3, '')}</div>
        <div class="full">${F.area('ids-notes', 'Back notes — rules, emergency contact, anything else', 'If found, please return to the address above.\nThis card is the property of the school and is not transferable.', 3, '')}</div>
      </div>
      <div class="row-inline" style="margin-top:26px;gap:10px">
        <button class="btn btn-line btn-sm" id="ids-add" type="button">+ Add person</button>
        <button class="btn btn-line btn-sm" id="ids-import-btn" type="button">Import a list</button>
        <span class="tiny" style="color:var(--muted);text-transform:none;letter-spacing:0">Nothing is compulsory — only what you fill in gets printed.</span>
      </div>

      <div class="pc-import" id="ids-import" hidden>
        <label class="f"><span>Paste rows — one person per line: Name, Class or role, Card no., Contact</span>
          <textarea class="i" id="ids-import-text" rows="5" placeholder="Aarav Sharma, Class VIII-A, TD-2601, +91 98765 43210
Ira Nair, Class VIII-A, TD-2602"></textarea></label>
        <div class="row-inline" style="margin-top:12px">
          <button class="btn btn-dark btn-sm" id="ids-import-go" type="button">Add these people</button>
          <button class="btn btn-line btn-sm" id="ids-import-file" type="button">…or pick a .csv</button>
          <input id="ids-csv" type="file" accept=".csv,text/csv,text/plain" hidden>
          <button class="btn btn-line btn-sm" id="ids-import-cancel" type="button">Close</button>
        </div>
      </div>

      <div class="pc-grid" style="margin-top:14px">
        <div class="pc-head"><span>Name</span><span>Class / role</span><span>Card no.</span>
          <span>Contact</span><span class="pc-c">Photo</span><span class="pc-c"></span></div>
        <div id="ids-rows"></div>
      </div>

      <div class="actions">${F.btn('ids-go', 'Print / Save as PDF')}</div>
      <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Photos are shrunk to card size when you upload them, so a full class stays light. Tap a photo to re-crop it. One card prints per person — set <b>Copies of each card</b> if you want the same badge repeated. Barcodes are Code 39, so letters, digits and - . / + are all fine; QR codes take any text. <b>Whole card in the colour</b> prints as a filled background — keep <b>Background graphics</b> on in the print dialog, or the card comes out white. The strip style prints in colour either way.</span></div>`;

    const rowsBox = $('#ids-rows', root);
    let logo = '';

    /* ---------- people ---------- */
    const addRow = (v) => {
      v = v || {};
      const row = document.createElement('div');
      row.className = 'pc-row';
      row.innerHTML = `
        <label class="pc-cell"><span>Name</span><input class="grid-in" data-f="name" type="text" placeholder="Aarav Sharma" value="${esc(v.name || '')}"></label>
        <label class="pc-cell"><span>Class / role</span><input class="grid-in" data-f="role" type="text" placeholder="Class VIII-A" value="${esc(v.role || '')}"></label>
        <label class="pc-cell"><span>Card no.</span><input class="grid-in" data-f="no" type="text" placeholder="TD-2601" value="${esc(v.no || '')}"></label>
        <label class="pc-cell"><span>Contact</span><input class="grid-in" data-f="contact" type="text" placeholder="+91 98765 43210" value="${esc(v.contact || '')}"></label>
        <div class="pc-cell pc-photo"><span>Photo</span>
          <button class="photo-btn" type="button" title="Add a photo" aria-label="Add a photo">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.2a2 2 0 0 0 1.7-1l.5-.8A1.5 1.5 0 0 1 10.2 3h3.6a1.5 1.5 0 0 1 1.3.7l.5.9a2 2 0 0 0 1.7 1h1.2A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/>
              <circle cx="12" cy="12.5" r="3.4"/></svg>
          </button>
          <input class="photo-in" type="file" accept="image/*" hidden>
        </div>
        <div class="pc-cell pc-del"><button class="grid-del" type="button" title="Remove this person" aria-label="Remove this person">&times;</button></div>`;

      row.querySelector('.grid-del').addEventListener('click', () => {
        row.remove();
        if (!$('#ids-rows .pc-row', root)) addRow();
      });
      const btn = row.querySelector('.photo-btn'), file = row.querySelector('.photo-in');
      btn.addEventListener('click', () => file.click());
      file.addEventListener('change', async e => {
        const f = e.target.files[0];
        if (!f) return;
        file.value = '';
        const src = await readAsDataURL(f);
        openCrop(src, dataUrl => {
          row._photo = dataUrl;
          btn.innerHTML = `<img src="${dataUrl}" alt="">`;
          btn.classList.add('has-photo');
          btn.title = 'Change or re-crop the photo';
        });
      });
      rowsBox.appendChild(row);
      return row;
    };

    const readRows = () => $$('#ids-rows .pc-row', root).map(row => ({
      name: (row.querySelector('[data-f=name]').value || '').trim(),
      role: (row.querySelector('[data-f=role]').value || '').trim(),
      no: (row.querySelector('[data-f=no]').value || '').trim(),
      contact: (row.querySelector('[data-f=contact]').value || '').trim(),
      photo: row._photo || ''
    }));

    /* ---------- crop dialog ---------- */
    function openCrop(src, done) {
      loadImage(src).then(img => {
        const el = document.createElement('div');
        el.className = 'modal';
        el.id = 'crop-modal';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.innerHTML = `<div class="modal-back" data-close></div>
          <div class="modal-panel crop-panel">
            <div class="mono modal-eyebrow">Photo</div>
            <h2>Fit the photo</h2>
            <p class="modal-sub">Slide to move and zoom. The frame is the shape it prints in.</p>
            <div class="crop-frame"><canvas id="crop-canvas" width="${PHOTO_W}" height="${PHOTO_H}"></canvas></div>
            <div class="crop-controls">
              ${F.range('crop-zoom', 'Zoom', 100, 100, 300, 1)}
              ${F.range('crop-x', 'Across', 50, 0, 100, 1)}
              ${F.range('crop-y', 'Down', 50, 0, 100, 1)}
            </div>
            <div class="row-inline" style="margin-top:18px;gap:10px">
              <button class="btn btn-dark" id="crop-ok" type="button">Use this photo</button>
              <button class="btn btn-line" id="crop-cancel" type="button">Cancel</button>
            </div>
          </div>`;
        document.body.appendChild(el);
        document.body.classList.add('modal-open');
        const cv = el.querySelector('#crop-canvas'), c = cv.getContext('2d');
        const paint = () => {
          const z = +el.querySelector('#crop-zoom').value / 100;
          const fx = +el.querySelector('#crop-x').value / 100;
          const fy = +el.querySelector('#crop-y').value / 100;
          const scale = Math.max(PHOTO_W / img.width, PHOTO_H / img.height) * z;
          const w = img.width * scale, h = img.height * scale;
          c.fillStyle = '#fff'; c.fillRect(0, 0, PHOTO_W, PHOTO_H);
          c.drawImage(img, (PHOTO_W - w) * fx, (PHOTO_H - h) * fy, w, h);
        };
        ['crop-zoom', 'crop-x', 'crop-y'].forEach(id => {
          const inp = el.querySelector('#' + id);
          inp.addEventListener('input', () => {
            const out = el.querySelector('#' + id + '-v');
            if (out) out.textContent = inp.value;
            paint();
          });
        });
        paint();
        const close = () => {
          el.remove();
          document.body.classList.remove('modal-open');
          document.removeEventListener('keydown', onKey);
        };
        const onKey = e => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', onKey);
        el.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
        el.querySelector('#crop-cancel').addEventListener('click', close);
        el.querySelector('#crop-ok').addEventListener('click', () => {
          done(cv.toDataURL('image/jpeg', 0.82));
          close();
        });
        el.querySelector('#crop-ok').focus();
      }).catch(() => {});
    }

    /* ---------- logo ---------- */
    $('#ids-logo-btn', root).addEventListener('click', () => $('#ids-logo', root).click());
    $('#ids-logo', root).addEventListener('change', async e => {
      const f = e.target.files[0];
      if (!f) return;
      const img = await loadImage(await readAsDataURL(f));
      const s = Math.min(1, 240 / (img.width || 240));
      const cv = makeCanvas(Math.max(1, Math.round((img.width || 120) * s)), Math.max(1, Math.round((img.height || 60) * s)));
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      logo = cv.toDataURL('image/png');
      $('#ids-logo-name', root).textContent = f.name;
    });

    /* ---------- import ---------- */
    const parseList = text => {
      const lines = String(text).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      const out = [];
      lines.forEach((line, i) => {
        const sep = line.includes('\t') ? '\t' : ',';
        const cells = [];
        let cur = '', q = false;
        for (let k = 0; k < line.length; k++) {
          const ch = line[k];
          if (q) {
            if (ch === '"' && line[k + 1] === '"') { cur += '"'; k++; }
            else if (ch === '"') q = false;
            else cur += ch;
          } else if (ch === '"') q = true;
          else if (ch === sep) { cells.push(cur.trim()); cur = ''; }
          else cur += ch;
        }
        cells.push(cur.trim());
        if (i === 0 && /^(name|full name)$/i.test(cells[0] || '')) return;    /* skip a header row */
        out.push({ name: cells[0] || '', role: cells[1] || '', no: cells[2] || '', contact: cells[3] || '' });
      });
      return out;
    };
    $('#ids-import-btn', root).addEventListener('click', () => {
      const box = $('#ids-import', root);
      box.hidden = !box.hidden;
      if (!box.hidden) $('#ids-import-text', root).focus();
    });
    $('#ids-import-cancel', root).addEventListener('click', () => { $('#ids-import', root).hidden = true; });
    $('#ids-import-go', root).addEventListener('click', () => {
      const people = parseList($('#ids-import-text', root).value);
      if (!people.length) return;
      const existing = $$('#ids-rows .pc-row', root);
      const first = readRows()[0];
      if (existing.length === 1 && !first.name && !first.no && !first.role && !first.contact) existing[0].remove();
      people.forEach(p => addRow(p));
      $('#ids-import-text', root).value = '';
      $('#ids-import', root).hidden = true;
    });
    $('#ids-import-file', root).addEventListener('click', () => $('#ids-csv', root).click());
    $('#ids-csv', root).addEventListener('change', async e => {
      const f = e.target.files[0];
      if (!f) return;
      $('#ids-import-text', root).value = await f.text();
      $('#ids-csv', root).value = '';
    });

    /* ---------- codes ---------- */
    const barcodeFor = no => {
      if (!no) return '';
      try {
        const cv = CODE39.toCanvas(no, { module: 2, height: 60, pad: 6 });
        return cv ? cv.toDataURL('image/png') : '';
      } catch (e) { return ''; }
    };
    const qrFor = text => {
      if (!text) return '';
      try { return QR.toCanvas(text, 128).toDataURL('image/png'); } catch (e) { return ''; }
    };

    /* ---------- the printed card ---------- */
    const cardHTML = (p, o, side) => {
      const portrait = o.layout === 'portrait';
      const full = o.style === 'full';
      const ink = full ? '#fff' : '#111';
      const sub = full ? 'rgba(255,255,255,.82)' : '#555';
      const faint = full ? 'rgba(255,255,255,.72)' : '#777';
      const rule = full ? 'rgba(255,255,255,.65)' : '#999';

      const photoBox = (w, h) => p.photo
        ? `<img src="${p.photo}" alt="" style="width:${w};height:${h};object-fit:cover;border:1px solid ${full ? '#fff' : '#DDD'};border-radius:1mm;flex:none">`
        : `<div style="width:${w};height:${h};background:${full ? 'rgba(255,255,255,.22)' : '#F2F0EB'};border:1px solid ${full ? 'rgba(255,255,255,.5)' : '#DDD'};border-radius:1mm;flex:none"></div>`;
      const logoImg = o.logo
        ? `<span style="background:#fff;border-radius:1mm;padding:.6mm 1mm;display:inline-flex;flex:none">
             <img src="${o.logo}" alt="" style="height:5mm;max-width:10mm;object-fit:contain"></span>`
        : '';
      const band = `<div style="${full ? 'margin-bottom:' + (portrait ? '3mm' : '2mm') : 'border-top:2.5mm solid ' + o.colour + ';padding-top:1.5mm;margin-bottom:' + (portrait ? '3mm' : '2mm')};
            display:flex;align-items:center;gap:2mm">
          ${logoImg}
          <div style="color:${full ? '#fff' : o.colour};font-size:6.5pt;font-weight:700;letter-spacing:.08em;
            text-transform:uppercase;line-height:1.15;overflow:hidden;flex:1">${esc(o.org)}</div>
        </div>`;
      const codes = (o.qr || o.bar)
        ? `<div style="${full ? 'background:#fff;border-radius:1.2mm;padding:1.2mm;' : ''}display:flex;
             align-items:center;gap:2mm;margin-top:${portrait ? '2.5mm' : '1.5mm'};
             ${portrait ? 'justify-content:center;' : ''}${full && portrait ? 'align-self:center;' : ''}">
             ${o.qr ? `<img src="${o.qr}" alt="" style="width:11mm;height:11mm">` : ''}
             ${o.bar ? `<img src="${o.bar}" alt="" style="height:7mm;max-width:24mm">` : ''}
           </div>` : '';

      let body;
      if (side === 'back') {
        /* nothing repeats the front: no band, no logo, no name — address, notes, signature */
        body = `
          ${o.address ? `<div style="font-size:6pt;line-height:1.45;color:${sub};white-space:pre-wrap">${esc(o.address)}</div>` : ''}
          ${o.notes ? `<div style="font-size:5.6pt;line-height:1.4;color:${faint};margin-top:1.5mm;white-space:pre-wrap">${esc(o.notes)}</div>` : ''}
          ${o.sign ? `<div style="margin-top:auto;padding-top:1mm">
            <div style="width:60%;border-top:.3mm solid ${rule};padding-top:.8mm;font-size:5.5pt;color:${faint}">Signature</div>
          </div>` : ''}`;
      } else {
        const detail = `
          ${p.name ? `<div style="font-size:${portrait ? '10pt' : '9pt'};font-weight:700;line-height:1.2;overflow:hidden;color:${ink}">${esc(p.name)}</div>` : ''}
          ${p.role ? `<div style="font-size:6.5pt;color:${sub};margin-top:.8mm">${esc(p.role)}</div>` : ''}
          ${o.tag ? `<div style="font-size:6pt;color:${faint};margin-top:.6mm">${esc(o.tag)}</div>` : ''}
          ${p.no ? `<div style="font-size:6.5pt;font-family:'JetBrains Mono',monospace;margin-top:1.4mm;color:${ink}">${esc(p.no)}</div>` : ''}
          ${p.contact ? `<div style="font-size:6pt;color:${sub};margin-top:.8mm">${esc(p.contact)}</div>` : ''}`;
        const signFront = (o.sign && !o.backOn)
          ? `<div style="border-top:.3mm solid ${rule};margin-top:auto;padding-top:.8mm;font-size:5.5pt;color:${faint}">Signature</div>` : '';
        body = portrait
          ? `<div style="display:flex;justify-content:center">${photoBox('22mm', '26mm')}</div>
             <div style="text-align:center;margin-top:2.5mm">${detail}</div>${codes}${signFront}`
          : `<div style="display:flex;gap:2.5mm;flex:1">${photoBox('16mm', '19mm')}
               <div style="min-width:0;flex:1">${detail}</div></div>${codes}${signFront}`;
      }

      /* the pair number ties a cut back to its front */
      const mark = o.mark
        ? `<span style="position:absolute;right:2.6mm;bottom:2mm;font-family:'JetBrains Mono',monospace;
             font-size:5pt;letter-spacing:.04em;color:${faint}">${side === 'back' ? 'BACK ' : ''}${esc(String(o.mark))}</span>`
        : '';
      return `<div style="position:relative;width:${LAYOUT[o.layout].w};height:${LAYOUT[o.layout].h};box-sizing:border-box;
          border:1px dashed ${full ? '#fff' : '#999'};border-radius:2mm;padding:3mm;overflow:hidden;
          page-break-inside:avoid;display:flex;flex-direction:column;
          background:${full ? o.colour : '#fff'};
          font-family:Inter,Arial,sans-serif;color:${ink}">
        ${side === 'back' ? '' : band}${body}${mark}
      </div>`;
    };

    const buildSheet = () => {
      const people = readRows().filter(p => p.name || p.role || p.no || p.contact || p.photo);
      const layout = $('#ids-layout', root).value;
      const backOn = $('#ids-back', root).checked;
      /* with a back side, each person takes two slots side by side so front and back cut together */
      const cfg = backOn ? { cols: 2, per: 8 } : LAYOUT[layout];
      if (!people.length) {
        return `<div style="font-family:Inter,Arial,sans-serif;color:#777;font-size:11pt;padding:10mm 0">
          Add a person above and the cards appear here.</div>`;
      }
      const copies = Math.min(30, Math.max(1, parseInt($('#ids-copies', root).value, 10) || 1));
      const slots = [];
      people.forEach((p, idx) => {
        for (let i = 0; i < copies; i++) {
          slots.push({ p, side: 'front', mark: backOn ? idx + 1 : 0 });
          if (backOn) slots.push({ p, side: 'back', mark: idx + 1 });
        }
      });

      const opt = {
        layout,
        style: $('#ids-style', root).value,
        org: ($('#ids-org', root).value || '').trim(),
        tag: ($('#ids-tag', root).value || '').trim(),
        address: ($('#ids-address', root).value || '').trim(),
        notes: ($('#ids-notes', root).value || '').trim(),
        colour: $('#ids-color', root).value || '#1447E6',
        logo,
        qr: $('#ids-qr', root).checked,
        bar: $('#ids-bar', root).checked,
        sign: $('#ids-sign', root).checked,
        backOn
      };
      const pages = [];
      for (let i = 0; i < slots.length; i += cfg.per) pages.push(slots.slice(i, i + cfg.per));
      return `<div style="font-family:Inter,Arial,sans-serif;color:#111">${pages.map((page, i) => `
        <div style="display:grid;grid-template-columns:repeat(${cfg.cols},max-content);gap:3mm;
          justify-content:start;${i < pages.length - 1 ? 'page-break-after:always;' : ''}">
          ${page.map(sl => cardHTML(sl.p, {
            ...opt,
            mark: sl.mark,
            qr: opt.qr ? qrFor(sl.p.no || sl.p.name) : '',
            bar: opt.bar && sl.side === 'front' ? barcodeFor(sl.p.no) : ''
          }, sl.side)).join('')}
        </div>`).join('')}</div>`;
    };

    $('#ids-back', root).addEventListener('change', () => {
      $('#ids-back-fields', root).hidden = !$('#ids-back', root).checked;
    });

    $('#ids-add', root).addEventListener('click', () => {
      const row = addRow();
      row.querySelector('[data-f=name]').focus();
    });
    $('#ids-go', root).onclick = () => printHTML(buildSheet());

    addRow();
  };

  T['decision-wheel'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('dw-opts', 'Options — one per line', 'Biryani\nDosa\nPasta\nChole bhature\nSalad\nLeftovers', 6, 'Biryani\nDosa\nPasta\nChole bhature\nSalad\nLeftovers')}
    </div>
    <div class="actions">${F.btn('dw-go', 'Spin the wheel')}</div>
    <div class="result"><span class="result-label">The wheel says</span><div class="result-val" id="dw-out">—</div></div>
    <div id="dw-canvas" style="display:flex;justify-content:center;margin-top:22px"></div>`;
    const COL = ['#1447E6', '#0E1014', '#C9F76F', '#4A6BE8', '#666B75', '#9AA8F0', '#17924A', '#9A5B00'];
    let angle = 0, spinning = false;
    const items = () => ($('#dw-opts', root).value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const cv = makeCanvas(520, 520);
    $('#dw-canvas', root).appendChild(cv);
    const c = cv.getContext('2d');
    const draw = () => {
      const list = items();
      const R = 240, cx = 260, cy = 260;
      c.clearRect(0, 0, 520, 520);
      if (!list.length) { c.fillStyle = '#DCD9D1'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); return; }
      const step = Math.PI * 2 / list.length;
      list.forEach((label, i) => {
        const a0 = angle + i * step;
        c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, a0, a0 + step); c.closePath();
        c.fillStyle = COL[i % COL.length]; c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
        c.save();
        c.translate(cx, cy); c.rotate(a0 + step / 2);
        c.fillStyle = i % COL.length === 2 ? '#0E1014' : '#fff';
        c.font = '600 17px Inter, Arial, sans-serif';
        c.textAlign = 'right'; c.textBaseline = 'middle';
        c.fillText(label.length > 18 ? label.slice(0, 17) + '…' : label, R - 18, 0);
        c.restore();
      });
      c.beginPath(); c.arc(cx, cy, 34, 0, 7); c.fillStyle = '#fff'; c.fill();
      c.strokeStyle = '#12141A'; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.moveTo(cx, 36); c.lineTo(cx - 14, 4); c.lineTo(cx + 14, 4); c.closePath();
      c.fillStyle = '#12141A'; c.fill();
    };
    const spin = () => {
      const list = items();
      if (list.length < 2 || spinning) return;
      spinning = true;
      $('#dw-out', root).textContent = '…';
      const target = Math.PI * 2 * (3 + Math.random() * 2) + Math.random() * Math.PI * 2;
      const start = angle, t0 = performance.now(), dur = 2600;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        angle = start + target * (1 - Math.pow(1 - p, 3));
        draw();
        if (p < 1) requestAnimationFrame(tick);
        else {
          spinning = false;
          const step = Math.PI * 2 / list.length;
          /* slices run clockwise from `angle`; the pointer sits at the top (3π/2 in
             canvas angles), so measure the offset from there, not from 3 o'clock */
          const pointer = Math.PI * 1.5;
          const norm = (((pointer - angle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const idx = Math.floor(norm / step) % list.length;
          $('#dw-out', root).textContent = list[idx];
        }
      };
      requestAnimationFrame(tick);
    };
    $('#dw-go', root).onclick = spin;
    $('#dw-opts', root).addEventListener('input', debounce(() => {
      $('#dw-out', root).textContent = '—';   /* the old winner no longer applies */
      draw();
    }, 300));
    draw();
  };

  /* ---------------- Dice Roller ---------------- */
  T['dice'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('dice-n', 'How many dice', 2, 1, 12, 1)}
      ${F.sel('dice-s', 'Sides', [['6', 'Six'], ['20', 'Twenty'], ['12', 'Twelve'], ['4', 'Four']])}
    </div>
    <div class="actions">${F.btn('dice-go', 'Roll')}</div>
    <div id="dice-faces" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px"></div>
    <div class="result"><span class="result-label">Total</span><div class="result-val" id="dice-out">—</div></div>`;
    const run = () => {
      const n = Math.min(12, Math.max(1, +$('#dice-n', root).value || 1));
      const s = +$('#dice-s', root).value;
      const rolls = Array.from({ length: n }, () => 1 + rnd(s));
      const box = $('#dice-faces', root);
      box.innerHTML = '';
      rolls.forEach(v => {
        const d = document.createElement('div');
        d.style.cssText = 'width:64px;height:64px;border:1.5px solid var(--ink);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;background:#fff';
        d.textContent = v;
        box.appendChild(d);
      });
      $('#dice-out', root).textContent = rolls.reduce((a, b) => a + b, 0);
    };
    $('#dice-go', root).onclick = run;
    run();
  };

  /* ---------------- Random Team Picker ---------------- */
  T['team-picker'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('tp-teams', 'Number of teams', 2, 2, 10, 1)}
      <div class="full">${F.area('tp-names', 'Names — one per line', 'Aarav\nIra\nKabir\nMeera\nVivaan\nAnaya\nReyansh\nSaanvi', 8)}</div>
    </div>
    <div class="actions">${F.btn('tp-go', 'Pick teams')}</div>
    <div id="tp-out"></div>`;
    const run = () => {
      const names = ($('#tp-names', root).value || '').split('\n').map(s => s.trim()).filter(Boolean);
      const k = Math.min(10, Math.max(2, +$('#tp-teams', root).value || 2));
      const box = $('#tp-out', root);
      if (names.length < k) { box.innerHTML = '<div class="err">Add at least as many names as teams.</div>'; return; }
      const teams = Array.from({ length: k }, () => []);
      shuffle(names).forEach((n, i) => teams[i % k].push(n));
      box.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-top:20px">
        ${teams.map((t, i) => `<div style="border:1px solid var(--line);border-radius:12px;padding:16px;background:#fff">
          <div class="mono" style="color:var(--signal);margin-bottom:8px">Team ${i + 1} · ${t.length}</div>
          ${t.map(n => `<div style="font-size:15px;padding:3px 0;border-bottom:1px solid #F1EFE9">${esc(n)}</div>`).join('')}
        </div>`).join('')}</div>`;
    };
    $('#tp-go', root).onclick = run;
    run();
  };

  /* ---------------- Coin Toss ---------------- */
  T['coin-toss'] = root => {
    root.innerHTML = `<div class="actions" style="margin-top:0">
      ${F.btn('ct-go', 'Flip the coin')}${F.btn('ct-reset', 'Reset tally', 'btn-line')}</div>
    <div class="result" style="text-align:center;padding:44px 18px">
      <span class="result-label" style="text-align:center">Result</span>
      <div class="result-val" id="ct-out" style="font-size:44px;letter-spacing:-.02em">—</div></div>
    <table class="kv" id="ct-kv">
      <tr><th>Heads</th><td id="ct-h">0</td></tr>
      <tr><th>Tails</th><td id="ct-t">0</td></tr>
      <tr><th>Flips</th><td id="ct-n">0</td></tr>
    </table>`;
    let h = 0, t = 0;
    const sync = () => {
      $('#ct-h', root).textContent = h; $('#ct-t', root).textContent = t;
      $('#ct-n', root).textContent = h + t;
    };
    $('#ct-go', root).onclick = () => {
      const heads = srnd(2) === 0;
      heads ? h++ : t++;
      $('#ct-out', root).textContent = heads ? 'Heads' : 'Tails';
      sync();
    };
    $('#ct-reset', root).onclick = () => { h = t = 0; $('#ct-out', root).textContent = '—'; sync(); };
    sync();
  };

  /* ---------------- Typing Test ---------------- */
  T['typing-test'] = root => {
    const TEXT = 'The quick brown fox jumps over the lazy dog while the evening train pulls out of the station. Small tools save more time than big plans, and a page that loads in a second is worth more than a feature nobody opens. Type at the speed you can hold, not the speed you can reach.';
    root.innerHTML = `<div style="border:1px solid var(--line);border-radius:12px;padding:20px;background:#fff;font-size:17px;line-height:1.7;font-family:var(--mono)" id="ty-text"></div>
      <div class="form-grid one" style="margin-top:18px">
        <label class="f"><span>Type here — the clock starts on the first keystroke</span>
        <textarea class="i" id="ty-in" rows="3" placeholder="Start typing…" spellcheck="false" autocomplete="off"></textarea></label>
      </div>
      <div class="results-2">
        <div class="result"><span class="result-label">Words per minute</span><div class="result-val" id="ty-wpm">0</div></div>
        <div class="result"><span class="result-label">Time left</span><div class="result-val" id="ty-time">60s</div></div>
      </div>
      <table class="kv">
        <tr><th>Accuracy</th><td id="ty-acc">—</td></tr>
        <tr><th>Characters typed</th><td id="ty-ch">0</td></tr>
      </table>
      <div class="actions">${F.btn('ty-go', 'Start over', 'btn-line')}</div>`;
    const target = TEXT;
    let started = 0, timer = null, done = false;
    const paint = typed => {
      const el = $('#ty-text', root);
      let html = '';
      for (let i = 0; i < target.length; i++) {
        const ch = esc(target[i]);
        if (i < typed.length) html += typed[i] === target[i]
          ? `<span style="color:#17924A">${ch}</span>`
          : `<span style="background:#FBE3E1;color:#B42318">${ch}</span>`;
        else if (i === typed.length) html += `<span style="background:#1447E6;color:#fff">${ch === ' ' ? '&nbsp;' : ch}</span>`;
        else html += `<span style="color:#9A9FA8">${ch}</span>`;
      }
      el.innerHTML = html;
    };
    const finish = () => {
      done = true;
      clearInterval(timer);
      $('#ty-time', root).textContent = '0s';
    };
    const tick = () => {
      const left = Math.max(0, 60 - Math.floor((Date.now() - started) / 1000));
      $('#ty-time', root).textContent = left + 's';
      if (left <= 0) finish();
    };
    const update = () => {
      const typed = $('#ty-in', root).value;
      paint(typed);
      if (!started && typed.length) { started = Date.now(); timer = setInterval(tick, 250); }
      if (!started) return;
      const mins = Math.max((Date.now() - started) / 60000, 1 / 60);
      const correct = typed.split('').filter((c, i) => c === target[i]).length;
      $('#ty-wpm', root).textContent = Math.round((correct / 5) / mins);
      $('#ty-acc', root).textContent = typed.length ? Math.round(correct / typed.length * 100) + '%' : '—';
      $('#ty-ch', root).textContent = typed.length;
      if (typed.length >= target.length) finish();
    };
    $('#ty-in', root).addEventListener('input', update);
    $('#ty-go', root).onclick = () => {
      clearInterval(timer); started = 0; done = false;
      $('#ty-in', root).value = ''; $('#ty-wpm', root).textContent = '0';
      $('#ty-time', root).textContent = '60s'; $('#ty-acc', root).textContent = '—';
      $('#ty-ch', root).textContent = '0';
      paint(''); $('#ty-in', root).focus();
    };
    paint('');
  };

  /* ---------------- Word Counter ---------------- */
  T['word-counter'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('wc-in', 'Your text', 'Paste or type here…', 9)}
    </div>
    <div class="results-2">
      <div class="result"><span class="result-label">Words</span><div class="result-val" id="wc-w">0</div></div>
      <div class="result"><span class="result-label">Characters</span><div class="result-val" id="wc-c">0</div></div>
      <div class="result"><span class="result-label">Sentences</span><div class="result-val" id="wc-s">0</div></div>
      <div class="result"><span class="result-label">Reading time</span><div class="result-val" id="wc-r">0s</div></div>
    </div>
    <table class="kv">
      <tr><th>Characters without spaces</th><td id="wc-c2">0</td></tr>
      <tr><th>Paragraphs</th><td id="wc-p">0</td></tr>
      <tr><th>Longest word</th><td id="wc-lw">—</td></tr>
    </table>`;
    const run = () => {
      const t = $('#wc-in', root).value;
      const words = t.trim() ? t.trim().split(/\s+/).length : 0;
      const sentences = t.trim() ? (t.match(/[.!?]+(\s|$)/g) || []).length || 1 : 0;
      const secs = Math.round(words / 200 * 60);
      $('#wc-w', root).textContent = words.toLocaleString('en-IN');
      $('#wc-c', root).textContent = t.length.toLocaleString('en-IN');
      $('#wc-s', root).textContent = sentences;
      $('#wc-r', root).textContent = secs >= 60 ? Math.floor(secs / 60) + 'm ' + (secs % 60) + 's' : secs + 's';
      $('#wc-c2', root).textContent = t.replace(/\s/g, '').length.toLocaleString('en-IN');
      $('#wc-p', root).textContent = t.trim() ? t.trim().split(/\n\s*\n/).length : 0;
      const lw = t.trim() ? t.trim().split(/\s+/).sort((a, b) => b.length - a.length)[0] : '';
      $('#wc-lw', root).textContent = lw ? lw.slice(0, 24) : '—';
    };
    $('#wc-in', root).addEventListener('input', run);
    run();
  };

})();
