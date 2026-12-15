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
    const SAMPLE = [
      ['Aarav Sharma', 'Class VIII-A', 'TD-2601'], ['Ira Nair', 'Class VIII-A', 'TD-2602'],
      ['Kabir Reddy', 'Class VIII-A', 'TD-2603'], ['Meera Patel', 'Class VIII-A', 'TD-2604'],
      ['Vivaan Das', 'Class VIII-A', 'TD-2605'], ['Anaya Bose', 'Class VIII-A', 'TD-2606'],
      ['Reyansh Rao', 'Class VIII-A', 'TD-2607'], ['Saanvi Iyer', 'Class VIII-A', 'TD-2608']
    ];
    root.innerHTML = `<div class="form-grid">
        ${F.text('ids-org', 'Organisation', '', 'Greenwood Public School')}
        ${F.color('ids-color', 'Accent', '#1447E6')}
      </div>
      <div class="grid-wrap"><table class="grid-table compact">
        <thead><tr><th class="grid-th">Name</th><th class="grid-th grid-narrow">Class / role</th>
        <th class="grid-th grid-narrow">Card no.</th><th class="grid-th grid-photo">Photo</th>
        <th class="grid-th grid-x"></th></tr></thead>
        <tbody id="ids-rows"></tbody>
      </table></div>
      <div class="row-inline" style="margin-top:12px">
        <button class="btn btn-line btn-sm" id="ids-add" type="button">+ Add person</button>
        <span class="tiny" style="color:var(--muted);text-transform:none;letter-spacing:0">Eight cards fit on one A4 sheet — add as many people as you need.</span>
      </div>
      <div class="actions">${F.btn('ids-go', 'Print / Save as PDF')}</div>
      <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Tap the camera on any row to add that person's photo — it prints inside the card's photo box. Set your printer to A4 portrait with default margins. If the colour bar comes out white, turn on <b>Background graphics</b> in the print dialog — browsers leave it off by default.</span></div>`;

    const rowsBox = $('#ids-rows', root);

    const addRow = vals => {
      const v = vals || ['', '', ''];
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><input class="grid-in grid-lead" type="text" placeholder="Aarav Sharma" value="${esc(v[0] || '')}" aria-label="Name"></td>
        <td><input class="grid-in" type="text" placeholder="Class VIII-A" value="${esc(v[1] || '')}" aria-label="Class or role"></td>
        <td><input class="grid-in" type="text" placeholder="TD-2601" value="${esc(v[2] || '')}" aria-label="Card number"></td>
        <td class="grid-photo">
          <button class="photo-btn" type="button" title="Add or change the photo" aria-label="Add or change the photo">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.2a2 2 0 0 0 1.7-1l.5-.8A1.5 1.5 0 0 1 10.2 3h3.6a1.5 1.5 0 0 1 1.3.7l.5.9a2 2 0 0 0 1.7 1h1.2A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5z"/>
              <circle cx="12" cy="12.5" r="3.4"/>
            </svg>
          </button>
          <input class="photo-in" type="file" accept="image/*" hidden>
        </td>
        <td class="grid-x"><button class="grid-del" type="button" title="Remove this row" aria-label="Remove this row">&times;</button></td>`;
      tr.querySelector('.grid-del').addEventListener('click', () => {
        tr.remove();
        if (!$('#ids-rows tr', root)) addRow();
      });
      /* the photo lives on the row, not in an input, so it travels to the card */
      const btn = tr.querySelector('.photo-btn'), file = tr.querySelector('.photo-in');
      btn.addEventListener('click', () => file.click());
      file.addEventListener('change', async e => {
        const f = e.target.files[0];
        if (!f) return;
        tr._photo = await readAsDataURL(f);
        btn.innerHTML = `<img src="${tr._photo}" alt="">`;
        btn.classList.add('has-photo');
      });
      rowsBox.appendChild(tr);
      return tr;
    };

    const readRows = () => $$('#ids-rows tr', root).map(tr => {
      const v = $$('input:not([type=file])', tr).map(i => i.value.trim());
      return { name: v[0] || '', role: v[1] || '', no: v[2] || '', photo: tr._photo || '' };
    });

    const card = (r, org, colour) => `<div style="border:1px dashed #999;border-radius:3mm;height:44mm;
        padding:4mm;overflow:hidden;box-sizing:border-box;page-break-inside:avoid;
        display:flex;flex-direction:column">
        <div style="border-top:2.5mm solid ${colour};padding-top:2mm;margin-bottom:2.5mm">
          <div style="color:${colour};font-size:7pt;letter-spacing:.12em;text-transform:uppercase;
            font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(org)}</div>
        </div>
        <div style="display:flex;gap:3mm;align-items:flex-start">
          ${r.photo
            ? `<img src="${r.photo}" alt="" style="width:16mm;height:19mm;object-fit:cover;border:1px solid #DDD;border-radius:1mm;flex:none">`
            : `<div style="width:16mm;height:19mm;background:#F2F0EB;border:1px solid #DDD;border-radius:1mm;flex:none"></div>`}
          <div style="min-width:0">
            <div style="font-size:9.5pt;font-weight:700;line-height:1.25;overflow:hidden">${esc(r.name)}</div>
            <div style="font-size:7pt;color:#555;margin-top:1mm">${esc(r.role)}</div>
            <div style="font-size:7pt;font-family:'JetBrains Mono',monospace;color:#333;margin-top:2.5mm">${esc(r.no)}</div>
          </div>
        </div>
      </div>`;

    const buildSheet = () => {
      const rows = readRows().filter(r => r.name || r.role || r.no);
      const org = ($('#ids-org', root).value || '').trim();
      const colour = $('#ids-color', root).value || '#1447E6';
      if (!rows.length) {
        return `<div style="font-family:Inter,Arial,sans-serif;color:#777;font-size:11pt;padding:10mm 0">
          Fill a row above and the cards appear here.</div>`;
      }
      const pages = [];
      for (let i = 0; i < rows.length; i += 8) pages.push(rows.slice(i, i + 8));
      return `<div style="font-family:Inter,Arial,sans-serif;color:#111">${pages.map((p, i) => `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;${i < pages.length - 1 ? 'page-break-after:always;' : ''}">
          ${p.map(r => card(r, org, colour)).join('')}
        </div>`).join('')}</div>`;
    };

    $('#ids-add', root).addEventListener('click', () => {
      const tr = addRow();
      $$('input', tr)[0].focus();
    });
    $('#ids-go', root).onclick = () => printHTML(buildSheet());

    SAMPLE.forEach(r => addRow(r));
  };

  /* ---------------- Decision Wheel ---------------- */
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
