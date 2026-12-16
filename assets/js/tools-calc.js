/* ToolDeck — 03 Calculators */
(function () {

  const out = (label, value, sub) => `<div class="result"><span class="result-label">${label}</span>
    <div class="result-val">${value}</div>${sub ? `<div class="tiny" style="color:var(--muted);margin-top:6px">${sub}</div>` : ''}</div>`;
  const kv = rows => `<table class="kv">${rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`;

  /* ---------------- BMI ---------------- */
  T['bmi'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.sel('bm-unit', 'Units', [['m', 'Metric (kg, cm)'], ['i', 'Imperial (lb, in)']])}
      <div></div>
      ${F.num('bm-w', 'Weight', 68)}
      ${F.num('bm-h', 'Height', 172)}
    </div>
    <div id="bm-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>BMI = weight in kg ÷ (height in metres)². Bands are the WHO cut-offs for adults.</span></div>`;
    const run = () => {
      const metric = $('#bm-unit', root).value === 'm';
      let w = parseFloat($('#bm-w', root).value), h = parseFloat($('#bm-h', root).value);
      if (isNaN(w) || isNaN(h) || h <= 0) { $('#bm-out', root).innerHTML = out('BMI', '—'); return; }
      const kg = metric ? w : w * 0.453592;
      const m = metric ? h / 100 : h * 0.0254;
      const bmi = kg / (m * m);
      const band = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
      $('#bm-out', root).innerHTML = out('BMI', bmi.toFixed(1), band + ' · healthy range is 18.5 to 24.9');
    };
    ['bm-w', 'bm-h', 'bm-unit'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Age ---------------- */
  T['age'] = root => {
    const today = new Date().toISOString().slice(0, 10);
    root.innerHTML = `<div class="form-grid">
      ${`<label class="f"><span>Date of birth</span><input class="i" id="ag-dob" type="date" value="1994-08-14"></label>`}
      ${`<label class="f"><span>As on</span><input class="i" id="ag-on" type="date" value="${today}"></label>`}
    </div>
    <div id="ag-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Counted the calendar way: whole years first, then whole months, then days.</span></div>`;
    const run = () => {
      const dob = new Date($('#ag-dob', root).value), on = new Date($('#ag-on', root).value);
      const box = $('#ag-out', root);
      if (isNaN(dob) || isNaN(on) || on < dob) { box.innerHTML = out('Age', '—'); return; }
      let y = on.getFullYear() - dob.getFullYear();
      let m = on.getMonth() - dob.getMonth();
      let d = on.getDate() - dob.getDate();
      if (d < 0) { m--; d += new Date(on.getFullYear(), on.getMonth(), 0).getDate(); }
      if (m < 0) { y--; m += 12; }
      const days = Math.floor((on - dob) / 86400000);
      box.innerHTML = out('Age', `${y} years, ${m} months, ${d} days`,
        days.toLocaleString('en-IN') + ' days in total');
    };
    ['ag-dob', 'ag-on'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- EMI ---------------- */
  T['emi'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('em-p', 'Loan amount (₹)', 2500000)}
      ${F.num('em-r', 'Interest rate (% per year)', 8.5)}
      ${F.num('em-n', 'Tenure (months)', 240)}
      <div></div>
    </div>
    <div id="em-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>EMI = P × r × (1+r)ⁿ ÷ ((1+r)ⁿ − 1), where r is the monthly rate.</span></div>`;
    const run = () => {
      const P = parseFloat($('#em-p', root).value), r = parseFloat($('#em-r', root).value) / 1200, n = parseFloat($('#em-n', root).value);
      const box = $('#em-out', root);
      if (!(P > 0) || !(n > 0)) { box.innerHTML = out('Monthly EMI', '—'); return; }
      const emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      const total = emi * n;
      box.innerHTML = out('Monthly EMI', inr(emi)) +
        kv([['Principal', inr(P)], ['Total interest', inr(total - P)], ['Total payment', inr(total)],
            ['Interest as share', ((total - P) / total * 100).toFixed(1) + '%']]);
    };
    ['em-p', 'em-r', 'em-n'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- SIP ---------------- */
  T['sip'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('sp-p', 'Monthly investment (₹)', 5000)}
      ${F.num('sp-r', 'Expected return (% per year)', 12)}
      ${F.num('sp-n', 'Years', 15)}
      <div></div>
    </div>
    <div id="sp-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>FV = P × (((1+i)ⁿ − 1) ÷ i) × (1+i), with i the monthly rate and n the number of months.</span></div>`;
    const run = () => {
      const P = parseFloat($('#sp-p', root).value), r = parseFloat($('#sp-r', root).value) / 1200, y = parseFloat($('#sp-n', root).value);
      const box = $('#sp-out', root);
      if (!(P > 0) || !(y > 0)) { box.innerHTML = out('Maturity value', '—'); return; }
      const n = y * 12;
      const fv = r === 0 ? P * n : P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      const invested = P * n;
      box.innerHTML = out('Maturity value', inr(fv)) +
        kv([['Invested', inr(invested)], ['Gain', inr(fv - invested)],
            ['Gain as share', ((fv - invested) / fv * 100).toFixed(1) + '%']]);
    };
    ['sp-p', 'sp-r', 'sp-n'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- FD / RD ---------------- */
  T['fd-rd'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.sel('fd-type', 'Type', [['fd', 'Fixed deposit (lump sum)'], ['rd', 'Recurring deposit (monthly)']])}
      ${F.num('fd-p', 'Amount per deposit (₹)', 100000)}
      ${F.num('fd-r', 'Rate (% per year)', 7.1)}
      ${F.num('fd-t', 'Years', 5)}
    </div>
    <div id="fd-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>FD compounds quarterly. RD is modelled month by month at the monthly rate, which is close to the bank figure but not identical.</span></div>`;
    const run = () => {
      const P = parseFloat($('#fd-p', root).value), r = parseFloat($('#fd-r', root).value), t = parseFloat($('#fd-t', root).value);
      const box = $('#fd-out', root);
      if (!(P > 0) || !(t > 0)) { box.innerHTML = out('Maturity value', '—'); return; }
      if ($('#fd-type', root).value === 'fd') {
        const m = P * Math.pow(1 + r / 400, 4 * t);
        box.innerHTML = out('Maturity value', inr(m)) +
          kv([['Invested', inr(P)], ['Interest', inr(m - P)], ['Effective yield', ((m / P - 1) * 100).toFixed(2) + '%']]);
      } else {
        const i = r / 1200, n = Math.round(t * 12);
        let m = 0;
        for (let k = 1; k <= n; k++) m += P * Math.pow(1 + i, n - k + 1);
        box.innerHTML = out('Maturity value', inr(m)) +
          kv([['Deposited', inr(P * n)], ['Interest', inr(m - P * n)], ['Months', n]]);
      }
    };
    ['fd-p', 'fd-r', 'fd-t', 'fd-type'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- GST ---------------- */
  T['gst'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('g-amt', 'Amount (₹)', 10000)}
      ${F.sel('g-rate', 'GST rate', [['5', '5%'], ['12', '12%'], ['18', '18%'], ['28', '28%']])}
      ${F.sel('g-mode', 'This amount is', [['ex', 'Before GST (add it)'], ['in', 'After GST (remove it)']])}
      <div></div>
    </div>
    <div id="g-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>For an intra-state sale the tax is split equally into CGST and SGST; for inter-state it is all IGST. Both are shown.</span></div>`;
    const run = () => {
      const a = parseFloat($('#g-amt', root).value), rate = parseFloat($('#g-rate', root).value) / 100;
      const box = $('#g-out', root);
      if (isNaN(a)) { box.innerHTML = out('Total', '—'); return; }
      const base = $('#g-mode', root).value === 'ex' ? a : a / (1 + rate);
      const tax = base * rate;
      box.innerHTML = out('GST amount', inr(tax)) +
        kv([['Base price', inr(base)], ['GST ' + (rate * 100) + '%', inr(tax)],
            ['Total', inr(base + tax)], ['CGST / SGST', inr(tax / 2) + ' each'], ['IGST', inr(tax)]]);
    };
    ['g-amt', 'g-rate', 'g-mode'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Income Tax ---------------- */
  T['income-tax'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('it-inc', 'Annual income (₹)', 1200000)}
      ${F.sel('it-reg', 'Regime', [['new', 'New regime (default)'], ['old', 'Old regime']])}
    </div>
    <div id="it-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>New-regime slabs as announced in Budget 2025 (FY 2025-26) with the ₹75,000 standard deduction and the section 87A rebate. Old regime uses the ₹50,000 deduction and the 5%–30% slabs. Surcharge and capital gains are not modelled — check with a professional before you rely on this.</span></div>`;
    const NEW = [[400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]];
    const OLD = [[250000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]];
    const slabTax = (inc, slabs) => {
      let tax = 0, prev = 0;
      for (const [cap, rate] of slabs) {
        if (inc > prev) tax += (Math.min(inc, cap) - prev) * rate;
        prev = cap;
      }
      return tax;
    };
    const run = () => {
      const inc = parseFloat($('#it-inc', root).value) || 0;
      const isNew = $('#it-reg', root).value === 'new';
      const sd = isNew ? 75000 : 50000;
      const taxable = Math.max(0, inc - sd);
      let tax = slabTax(taxable, isNew ? NEW : OLD);
      if (isNew && taxable <= 1200000) tax = Math.max(0, tax - 60000);
      if (!isNew && taxable <= 500000) tax = Math.max(0, tax - 12500);
      const cess = tax * 0.04;
      const total = tax + cess;
      $('#it-out', root).innerHTML = out('Tax payable', inr(total), 'Effective rate ' + (inc ? (total / inc * 100).toFixed(1) : 0) + '% of gross') +
        kv([['Standard deduction', inr(sd)], ['Taxable income', inr(taxable)], ['Tax before cess', inr(tax)],
            ['Health & education cess', inr(cess)], ['Monthly TDS', inr(total / 12)], ['Take-home (yearly)', inr(inc - total)]]);
    };
    ['it-inc', 'it-reg'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Percentage / CGPA ---------------- */
  T['percentage-cgpa'] = root => {
    /* every formula below is from the institution's own document — see the note */
    const METHODS = [
      ['cbse', 'CBSE Class X — CGPA × 9.5'],
      ['x10', 'CGPA × 10 — VTU 2021/22, Anna Univ.'],
      ['vtu', 'VTU 2015–18 — (CGPA − 0.75) × 10'],
      ['custom', 'My own multiplier']
    ];
    root.innerHTML = `<div class="tabs" id="pc-tabs">
        <button data-t="of" class="on" type="button">X% of Y</button>
        <button data-t="is" type="button">X is what % of Y</button>
        <button data-t="ch" type="button">Percentage change</button>
        <button data-t="cg" type="button">CGPA to percentage</button>
      </div>
      <div class="form-grid" id="pc-fields" style="margin-top:20px"></div>
      <div id="pc-hint"></div>
      <div id="pc-out"></div>`;
    let mode = 'of', cgMethod = 'cbse';

    const fields = {
      of: [F.num('pc-a', 'Percent', 18), F.num('pc-b', 'Of number', 4500)],
      is: [F.num('pc-a', 'Part', 45), F.num('pc-b', 'Whole', 180)],
      ch: [F.num('pc-a', 'From', 250), F.num('pc-b', 'To', 310)]
    };
    const cgFields = () => {
      const arr = [F.num('pc-a', 'CGPA', 8.4), F.sel('pc-m', 'Conversion', METHODS)];
      if (cgMethod === 'custom') arr.push(F.num('pc-k', 'Multiplier k — percentage = CGPA × k', 9.5));
      return arr;
    };
    const numAt = id => {
      const el = $('#' + id, root);
      return el ? parseFloat(el.value) : NaN;
    };
    const cgCalc = cgpa => {
      const custom = numAt('pc-k');
      if (cgMethod === 'x10') return { pct: cgpa * 10, work: 'CGPA ' + cgpa + ' × 10' };
      if (cgMethod === 'vtu') return { pct: (cgpa - 0.75) * 10, work: '(' + cgpa + ' − 0.75) × 10' };
      if (cgMethod === 'custom') {
        const k = isNaN(custom) ? 9.5 : custom;
        return { pct: cgpa * k, work: 'CGPA ' + cgpa + ' × ' + k };
      }
      return { pct: cgpa * 9.5, work: 'CGPA ' + cgpa + ' × 9.5' };
    };

    const run = () => {
      const box = $('#pc-out', root);
      if (!box) return;

      if (mode === 'cg') {
        const cgpa = numAt('pc-a');
        if (isNaN(cgpa)) { box.innerHTML = out('Percentage', '—', 'Enter a CGPA'); return; }
        const r = cgCalc(cgpa);
        box.innerHTML = out('Percentage', num(r.pct, 2) + '%', r.work);
        return;
      }

      const a = numAt('pc-a'), b = numAt('pc-b');
      if (isNaN(a) || isNaN(b)) { box.innerHTML = out('Result', '—', 'Fill both boxes'); return; }

      if (mode === 'of') {
        box.innerHTML = out('Result', num(a * b / 100, 2), a + '% of ' + b);
      } else if (mode === 'is') {
        if (b === 0) { box.innerHTML = out('Percentage', '—', 'The whole cannot be zero'); return; }
        box.innerHTML = out('Percentage', num(a / b * 100, 2) + '%', a + ' out of ' + b);
      } else {
        if (a === 0) { box.innerHTML = out('Change', '—', 'The starting value cannot be zero'); return; }
        const d = (b - a) / a * 100;
        box.innerHTML = out(d >= 0 ? 'Increase' : 'Decrease',
          (d > 0 ? '+' : '') + num(d, 2) + '%', a + ' → ' + b);
      }
    };

    const hint = () => {
      if (mode !== 'cg') return '';
      const custom = cgMethod === 'custom'
        ? `<div class="note" style="margin-top:18px"><span class="mono" style="color:var(--signal)">Multiplier</span>
             <span>The multiplier is the constant <b>k</b> in <b>percentage = CGPA × k</b> — the number your university
             multiplies your CGPA by. CBSE uses <b>9.5</b>; universities on the ×10 rule use <b>10</b>.
             Search <b>“your university name + CGPA to percentage formula”</b> to find yours, then type it above.</span></div>`
        : '';
      return custom + `<div class="note" style="margin-top:18px"><span class="mono" style="color:var(--signal)">Note</span>
        <span><b>There is no single national formula.</b> CBSE Class X (CCE grading) is 9.5 × CGPA — Circular 24/28-05-2010,
        and CBSE itself calls it <i>indicative</i> and no longer declares percentages. VTU used (CGPA − 0.75) × 10 for its
        2015–18 schemes and CGPA × 10 from 2021. Anna University R2021 uses CGPA × 10. Mumbai University withdrew its
        formula on 1 January 2026 — the college converts from actual marks. Your own regulation wins; use
        <b>My own multiplier</b> if it differs.</span></div>`;
    };

    const build = (keepValues) => {
      /* switching the conversion method must not wipe the CGPA already typed */
      const keep = keepValues && $('#pc-a', root) ? $('#pc-a', root).value : null;
      $('#pc-fields', root).innerHTML = (mode === 'cg' ? cgFields() : fields[mode]).join('');
      if (mode === 'cg') {
        $('#pc-m', root).value = cgMethod;
        if (keep !== null) $('#pc-a', root).value = keep;
      }
      $('#pc-hint', root).innerHTML = hint();
      ['pc-a', 'pc-b', 'pc-m', 'pc-k'].forEach(id => {
        const el = $('#' + id, root);
        if (!el) return;
        el.addEventListener('input', run);
        el.addEventListener('change', () => {
          if (id === 'pc-m') { cgMethod = el.value; build(true); return; }
          run();
        });
      });
      run();
    };
    $$('#pc-tabs button', root).forEach(b => b.onclick = () => {
      mode = b.dataset.t;
      $$('#pc-tabs button', root).forEach(x => x.classList.toggle('on', x === b));
      build();
    });
    build();
  };

  /* ---------------- Salary Split ---------------- */
  T['salary-split'] = root => {
    root.innerHTML = `<div class="mono" style="color:var(--muted);margin-bottom:10px">Pay structure</div>
      <div class="form-grid">
        ${F.num('ss-ctc', 'Annual CTC (₹)', 1200000)}
        ${F.num('ss-basic', 'Basic as % of CTC', 40)}
        ${F.num('ss-hra', 'HRA as % of basic', 50)}
        ${F.num('ss-grat', 'Gratuity as % of basic', 0)}
        ${F.num('ss-bonus', 'Statutory bonus as % of basic', 0)}
        ${F.num('ss-erpf', 'Employer PF as % of basic', 12)}
      </div>
      <div class="mono" style="color:var(--muted);margin:22px 0 10px">Deductions</div>
      <div class="form-grid">
        ${F.num('ss-eepf', 'Employee PF as % of basic', 12)}
        ${F.num('ss-pt', 'Professional tax (₹ per month)', 200)}
        ${F.num('ss-other', 'Other deductions (₹ per month)', 0)}
        ${F.sel('ss-taxmode', 'Income tax', [['est', 'Estimate it (new regime)'], ['none', 'Ignore it'], ['own', 'I will enter my own']])}
        ${F.num('ss-taxown', 'Income tax you pay (₹ per year)', 0)}
        <div class="f"><span>PF ceiling</span>
          <label class="check"><input type="checkbox" id="ss-cap"> Cap PF at ₹15,000 basic a month</label>
        </div>
      </div>
      <div id="ss-out"></div>
      <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Every box is yours to change — minimum wage, professional tax and PF practice differ by state and by skilled / semi-skilled / unskilled category, so put in the figures that apply to you. Defaults are a common private-sector structure: basic 40% of CTC, HRA 50% of basic, PF 12% on both sides, professional tax ₹200 a month. An estimate, not a payslip.</span></div>`;

    const run = () => {
      const g = id => {
        const el = $('#' + id, root);
        return el ? (parseFloat(el.value) || 0) : 0;
      };
      const ctc = g('ss-ctc');
      const basic = ctc * g('ss-basic') / 100;
      const hra = basic * g('ss-hra') / 100;
      const gratuity = basic * g('ss-grat') / 100;
      const bonus = basic * g('ss-bonus') / 100;

      /* the PF ceiling is on the basic wage, not on the contribution */
      const capped = $('#ss-cap', root) && $('#ss-cap', root).checked;
      const pfBase = capped ? Math.min(basic / 12, 15000) * 12 : basic;
      const erPf = pfBase * g('ss-erpf') / 100;
      const eePf = pfBase * g('ss-eepf') / 100;

      const special = Math.max(0, ctc - basic - hra - gratuity - bonus - erPf);
      const gross = basic + hra + bonus + special;          /* what the employee sees on paper */
      const pt = g('ss-pt') * 12;
      const other = g('ss-other') * 12;

      let tax = 0;
      const mode = ($('#ss-taxmode', root) || {}).value || 'est';
      if (mode === 'own') {
        tax = g('ss-taxown');
      } else if (mode === 'est') {
        const taxable = Math.max(0, ctc - erPf - 75000);
        const NEW = [[400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]];
        let t = 0, prev = 0;
        for (const [cap, rate] of NEW) { if (taxable > prev) t += (Math.min(taxable, cap) - prev) * rate; prev = cap; }
        if (taxable <= 1200000) t = Math.max(0, t - 60000);
        tax = t * 1.04;
      }

      const annualNet = gross - eePf - pt - other - tax;
      const rows = [
        ['Basic (yearly)', inr(basic)],
        ['HRA', inr(hra)]
      ];
      if (gratuity) rows.push(['Gratuity (employer)', inr(gratuity)]);
      if (bonus) rows.push(['Bonus', inr(bonus)]);
      rows.push(['Special allowance', inr(special)]);
      rows.push(['Employer PF', inr(erPf)], ['Employee PF', inr(eePf)]);
      rows.push(['Professional tax', inr(pt)]);
      if (other) rows.push(['Other deductions', inr(other)]);
      if (tax) rows.push(['Income tax', inr(tax)]);

      const own = $('#ss-taxown', root);
      if (own) {
        own.disabled = mode !== 'own';
        own.style.opacity = mode === 'own' ? '1' : '.45';
      }

      $('#ss-out', root).innerHTML = out('Monthly take-home', inr(annualNet / 12),
        inr(annualNet) + ' a year · ' + inr(gross) + ' gross') + kv(rows);
    };

    ['ss-ctc', 'ss-basic', 'ss-hra', 'ss-grat', 'ss-bonus', 'ss-erpf', 'ss-eepf',
     'ss-pt', 'ss-other', 'ss-taxmode', 'ss-taxown', 'ss-cap'].forEach(id => {
      const el = $('#' + id, root);
      if (!el) return;
      el.addEventListener('input', run);
      el.addEventListener('change', run);
    });
    run();
  };

  /* ---------------- Split Bill ---------------- */
  T['split-bill'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('sb-amt', 'Bill amount (₹)', 2400)}
      ${F.num('sb-tip', 'Tip (%)', 10)}
      ${F.num('sb-n', 'People', 4)}
      <div></div>
    </div>
    <div id="sb-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Split evenly, rounded up to the nearest rupee so the total is always covered.</span></div>`;
    const run = () => {
      const a = parseFloat($('#sb-amt', root).value) || 0;
      const tip = (parseFloat($('#sb-tip', root).value) || 0) / 100;
      const n = Math.max(1, parseInt($('#sb-n', root).value, 10) || 1);
      const total = a * (1 + tip);
      const each = Math.ceil(total / n);
      $('#sb-out', root).innerHTML = out('Each person pays', inr(each), n + (n === 1 ? ' person' : ' people')) +
        kv([['Bill', inr(a)], ['Tip', inr(a * tip)], ['Total', inr(total)]]);
    };
    ['sb-amt', 'sb-tip', 'sb-n'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Electricity Bill ---------------- */
  T['electricity-bill'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('eb-units', 'Units consumed (kWh)', 320)}
      ${F.num('eb-r1', 'Rate up to 100 units (₹/unit)', 3.5)}
      ${F.num('eb-r2', 'Rate 101–300 units (₹/unit)', 5.2)}
      ${F.num('eb-r3', 'Rate above 300 units (₹/unit)', 7.1)}
      ${F.num('eb-fixed', 'Fixed charge (₹)', 120)}
      <div></div>
    </div>
    <div id="eb-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Rates differ by state and by distribution company — put your own slab rates in. Electricity duty and meter rent are not included.</span></div>`;
    const run = () => {
      const u = parseFloat($('#eb-units', root).value) || 0;
      const r1 = parseFloat($('#eb-r1', root).value) || 0;
      const r2 = parseFloat($('#eb-r2', root).value) || 0;
      const r3 = parseFloat($('#eb-r3', root).value) || 0;
      const fixed = parseFloat($('#eb-fixed', root).value) || 0;
      const t1 = Math.min(u, 100), t2 = Math.min(Math.max(u - 100, 0), 200), t3 = Math.max(u - 300, 0);
      const total = t1 * r1 + t2 * r2 + t3 * r3 + fixed;
      $('#eb-out', root).innerHTML = out('Bill amount', inr(total), u + ' units at slab rates') +
        kv([['Slab 1 (' + t1 + ' units)', inr(t1 * r1)], ['Slab 2 (' + t2 + ' units)', inr(t2 * r2)],
            ['Slab 3 (' + t3 + ' units)', inr(t3 * r3)], ['Fixed charge', inr(fixed)],
            ['Average per unit', inr(u ? total / u : 0)]]);
    };
    ['eb-units', 'eb-r1', 'eb-r2', 'eb-r3', 'eb-fixed'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Mileage ---------------- */
  T['mileage'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('mi-km', 'Distance (km)', 420)}
      ${F.num('mi-l', 'Fuel used (litres)', 30)}
      ${F.num('mi-price', 'Fuel price (₹/litre)', 104.5)}
      <div></div>
    </div>
    <div id="mi-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>Mileage = distance ÷ fuel used. Cost per km = fuel price ÷ mileage.</span></div>`;
    const run = () => {
      const km = parseFloat($('#mi-km', root).value) || 0;
      const l = parseFloat($('#mi-l', root).value) || 0;
      const p = parseFloat($('#mi-price', root).value) || 0;
      const box = $('#mi-out', root);
      if (!l) { box.innerHTML = out('Mileage', '—'); return; }
      const m = km / l;
      box.innerHTML = out('Mileage', num(m, 2) + ' km/l', inr(p / m) + ' per km') +
        kv([['Fuel cost for the trip', inr(l * p)], ['Litres per 100 km', num(l / km * 100, 2)]]);
    };
    ['mi-km', 'mi-l', 'mi-price'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Loan ---------------- */
  T['loan'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('ln-p', 'Amount borrowed (₹)', 500000)}
      ${F.num('ln-r', 'Rate (% per year)', 11)}
      ${F.sel('ln-unit', 'Tenure in', [['m', 'Months'], ['y', 'Years']])}
      ${F.num('ln-n', 'Tenure', 60)}
    </div>
    <div id="ln-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>Standard reducing-balance loan. Flat-rate loans will cost more than this shows.</span></div>`;
    const run = () => {
      const P = parseFloat($('#ln-p', root).value) || 0;
      const r = (parseFloat($('#ln-r', root).value) || 0) / 1200;
      let n = parseFloat($('#ln-n', root).value) || 0;
      if ($('#ln-unit', root).value === 'y') n *= 12;
      const box = $('#ln-out', root);
      if (!P || !n) { box.innerHTML = out('Monthly payment', '—'); return; }
      const emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      box.innerHTML = out('Monthly payment', inr(emi), Math.round(n) + ' instalments') +
        kv([['Total repaid', inr(emi * n)], ['Interest', inr(emi * n - P)], ['Interest as share', ((emi * n - P) / (emi * n) * 100).toFixed(1) + '%']]);
    };
    ['ln-p', 'ln-r', 'ln-n', 'ln-unit'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Discount ---------------- */
  T['discount'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('dc-mrp', 'Marked price (₹)', 2499)}
      ${F.num('dc-pct', 'Discount (%)', 30)}
      ${F.num('dc-flat', '…or flat off (₹, optional)', '')}
      <div></div>
    </div>
    <div id="dc-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>If you fill the flat amount it is used instead of the percentage.</span></div>`;
    const run = () => {
      const mrp = parseFloat($('#dc-mrp', root).value) || 0;
      const flatRaw = $('#dc-flat', root).value.trim();
      const pct = parseFloat($('#dc-pct', root).value) || 0;
      const off = flatRaw !== '' ? parseFloat(flatRaw) || 0 : mrp * pct / 100;
      const pay = Math.max(0, mrp - off);
      $('#dc-out', root).innerHTML = out('You pay', inr(pay), 'saving ' + inr(off)) +
        kv([['Marked price', inr(mrp)], ['Discount', inr(off)],
            ['Effective discount', (mrp ? (off / mrp * 100).toFixed(1) : 0) + '%']]);
    };
    ['dc-mrp', 'dc-pct', 'dc-flat'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

  /* ---------------- Profit / Loss ---------------- */
  T['profit-loss'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.num('pl-cp', 'Cost price (₹)', 800)}
      ${F.num('pl-sp', 'Selling price (₹)', 1000)}
    </div>
    <div id="pl-out"></div>
    <div class="note"><span class="mono" style="color:var(--signal)">Formula</span><span>Profit % is on cost. Margin % is on the selling price — the two numbers are not the same thing.</span></div>`;
    const run = () => {
      const cp = parseFloat($('#pl-cp', root).value) || 0;
      const sp = parseFloat($('#pl-sp', root).value) || 0;
      const diff = sp - cp;
      const word = diff >= 0 ? 'Profit' : 'Loss';
      $('#pl-out', root).innerHTML = out(word, inr(Math.abs(diff)), diff >= 0 ? 'you made money' : 'you lost money') +
        kv([['Cost price', inr(cp)], ['Selling price', inr(sp)],
            ['On cost', (cp ? (diff / cp * 100).toFixed(2) : 0) + '%'],
            ['Margin on sale', (sp ? (diff / sp * 100).toFixed(2) : 0) + '%']]);
    };
    ['pl-cp', 'pl-sp'].forEach(id => $('#' + id, root).addEventListener('input', run));
    run();
  };

})();
