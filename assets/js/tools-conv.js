/* ToolDeck — 02 Converters */
(function () {

  /* shared: pick an image and hand back {img, file} */
  function imageSource(root, inputId, onChange) {
    const input = $('#' + inputId, root);
    input.addEventListener('change', async e => {
      const f = e.target.files[0];
      if (!f) return;
      const img = await loadImage(await readAsDataURL(f));
      onChange(img, f);
    });
  }
  function coverDraw(c, img, W, H, zoom, fx, fy) {
    zoom = zoom || 1; fx = fx == null ? 0.5 : fx; fy = fy == null ? 0.5 : fy;
    const scale = Math.max(W / img.width, H / img.height) * zoom;
    const w = img.width * scale, h = img.height * scale;
    const x = (W - w) * fx, y = (H - h) * fy;
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    c.drawImage(img, x, y, w, h);
  }

  /* ---------------- Image Resizer ---------------- */
  T['image-resizer'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.file('ir-file', 'Image')}
      ${F.num('ir-w', 'Width (px)', 800, 1, 8000, 1)}
      ${F.num('ir-h', 'Height (px)', 600, 1, 8000, 1)}
      <label class="check"><input type="checkbox" id="ir-lock" checked> Keep aspect ratio</label>
    </div>
    <div class="actions">${F.btn('ir-go', 'Download')}</div>
    <div class="tiny" id="ir-info" style="color:var(--muted);margin-top:12px"></div>
    <div id="ir-out"><div class="drop">Choose an image to resize.</div></div>`;
    let img = null, ratio = 1;
    imageSource(root, 'ir-file', (im, f) => {
      img = im; ratio = im.width / im.height;
      $('#ir-w', root).value = im.width; $('#ir-h', root).value = im.height;
      $('#ir-info', root).textContent = 'Original ' + im.width + ' × ' + im.height + ' · ' + fmtBytes(f.size);
      refresh();
    });
    const refresh = () => {
      if (!img) return;
      const W = Math.max(1, +$('#ir-w', root).value || 1), H = Math.max(1, +$('#ir-h', root).value || 1);
      const cv = makeCanvas(W, H);
      cv.getContext('2d').drawImage(img, 0, 0, W, H);
      preview($('#ir-out', root), cv);
    };
    $('#ir-w', root).addEventListener('input', () => {
      if (img && $('#ir-lock', root).checked) $('#ir-h', root).value = Math.round((+$('#ir-w', root).value || 1) / ratio);
      refresh();
    });
    $('#ir-h', root).addEventListener('input', () => {
      if (img && $('#ir-lock', root).checked) $('#ir-w', root).value = Math.round((+$('#ir-h', root).value || 1) * ratio);
      refresh();
    });
    $('#ir-go', root).onclick = () => {
      if (!img) return;
      const W = Math.max(1, +$('#ir-w', root).value || 1), H = Math.max(1, +$('#ir-h', root).value || 1);
      const cv = makeCanvas(W, H);
      cv.getContext('2d').drawImage(img, 0, 0, W, H);
      downloadCanvas(cv, 'resized-' + W + 'x' + H + '.png');
    };
  };

  /* ---------------- Image Compressor ---------------- */
  T['image-compressor'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.file('ic-file', 'Image')}
      ${F.range('ic-q', 'Quality', 70, 10, 100, 5)}
    </div>
    <div class="actions">${F.btn('ic-go', 'Download JPG')}</div>
    <table class="kv" id="ic-kv" style="display:none">
      <tr><th>Original</th><td id="ic-a">—</td></tr>
      <tr><th>Compressed</th><td id="ic-b">—</td></tr>
      <tr><th>Saved</th><td id="ic-c">—</td></tr>
    </table>
    <div id="ic-out"><div class="drop">Choose an image to compress.</div></div>`;
    let img = null, name = 'compressed';
    imageSource(root, 'ic-file', (im, f) => {
      img = im; name = f.name.replace(/\.[^.]+$/, '');
      $('#ic-kv', root).style.display = '';
      $('#ic-a', root).textContent = fmtBytes(f.size);
      refresh(f.size);
    });
    const encode = () => img ? img : null;
    const refresh = origSize => {
      if (!img) return;
      const q = +$('#ic-q', root).value / 100;
      const cv = makeCanvas(img.width, img.height);
      cv.getContext('2d').drawImage(img, 0, 0);
      cv.toBlob(b => {
        $('#ic-b', root).textContent = fmtBytes(b.size);
        const saved = origSize ? Math.max(0, Math.round((1 - b.size / origSize) * 100)) : 0;
        $('#ic-c', root).textContent = saved + '% smaller';
        const url = URL.createObjectURL(b);
        const shown = new Image();
        shown.onload = () => { preview($('#ic-out', root), shown); URL.revokeObjectURL(url); };
        shown.src = url;
      }, 'image/jpeg', q);
    };
    bindRange('ic-q', () => refresh(), root);
    $('#ic-go', root).onclick = () => {
      if (!img) return;
      const q = +$('#ic-q', root).value / 100;
      const cv = makeCanvas(img.width, img.height);
      cv.getContext('2d').drawImage(img, 0, 0);
      cv.toBlob(b => {
        const url = URL.createObjectURL(b);
        download(url, name + '-compressed.jpg');
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      }, 'image/jpeg', q);
    };
  };

  /* ---------------- Image Cropper ---------------- */
  T['image-cropper'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.file('cr-file', 'Image')}
      ${F.sel('cr-ratio', 'Aspect ratio', [['free', 'Free'], ['1', '1:1'], ['1.333', '4:3'], ['1.777', '16:9'], ['0.75', '3:4'], ['0.5625', '9:16']])}
      ${F.range('cr-zoom', 'Zoom', 100, 100, 220, 1)}
      ${F.range('cr-fx', 'Focus across', 50, 0, 100, 1)}
      ${F.range('cr-fy', 'Focus down', 50, 0, 100, 1)}
    </div>
    <div class="actions">${F.btn('cr-go', 'Download')}</div>
    <div id="cr-out"><div class="drop">Choose an image to crop.</div></div>`;
    let img = null;
    const crop = () => {
      const ratio = $('#cr-ratio', root).value;
      let W = img.width, H = img.height;
      if (ratio !== 'free') {
        const r = parseFloat(ratio);
        if (W / H > r) W = Math.round(H * r); else H = Math.round(W / r);
      }
      const zoom = +$('#cr-zoom', root).value / 100;
      W = Math.max(1, Math.round(W / zoom)); H = Math.max(1, Math.round(H / zoom));
      const cv = makeCanvas(W, H);
      coverDraw(cv.getContext('2d'), img, W, H, zoom, +$('#cr-fx', root).value / 100, +$('#cr-fy', root).value / 100);
      return cv;
    };
    const refresh = () => { if (img) preview($('#cr-out', root), crop()); };
    imageSource(root, 'cr-file', im => { img = im; refresh(); });
    ['cr-ratio', 'cr-zoom', 'cr-fx', 'cr-fy'].forEach(id => {
      const el = $('#' + id, root);
      el.addEventListener('input', () => { if (id !== 'cr-ratio') $('#' + id + '-v', root).textContent = el.value; refresh(); });
      el.addEventListener('change', refresh);
    });
    $('#cr-go', root).onclick = () => { if (img) downloadCanvas(crop(), 'cropped.png'); };
  };

  /* ---------------- Image to PDF ---------------- */
  T['image-to-pdf'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.file('ip-file', 'Images — pick one or several')}
    </div>
    <div class="tiny" id="ip-list" style="color:var(--muted);margin-top:12px"></div>
    <div class="actions">${F.btn('ip-go', 'Download PDF')}${F.btn('ip-clear', 'Clear', 'btn-line')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>Each image becomes one A4 page, scaled to fit with a small margin. The PDF is written byte by byte in the page — no library.</span></div>`;
    let files = [];
    $('#ip-file', root).addEventListener('change', e => {
      files = Array.from(e.target.files || []);
      $('#ip-list', root).textContent = files.length
        ? files.map((f, i) => (i + 1) + '. ' + f.name).join('   ·   ')
        : '';
    });
    $('#ip-clear', root).onclick = () => { files = []; $('#ip-list', root).textContent = ''; $('#ip-file', root).value = ''; };

    const buildPDF = async (jpegs) => {
      const enc = new TextEncoder();
      const chunks = [], offsets = [];
      let len = 0;
      const push = data => {
        const b = typeof data === 'string' ? enc.encode(data) : data;
        chunks.push(b); len += b.length;
      };
      const obj = (body) => { offsets.push(len); push(body); };
      push('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');
      const n = jpegs.length;
      const kids = jpegs.map((_, i) => (4 + i * 3) + ' 0 R').join(' ');
      obj('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
      obj('2 0 obj\n<< /Type /Pages /Kids [' + kids + '] /Count ' + n + ' >>\nendobj\n');
      obj('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
      jpegs.forEach((jp, i) => {
        const pageId = 4 + i * 3, imgId = pageId + 1, contentId = pageId + 2;
        const PW = 595.28, PH = 841.89, M = 24;
        const scale = Math.min((PW - M * 2) / jp.w, (PH - M * 2) / jp.h);
        const w = jp.w * scale, h = jp.h * scale;
        const x = (PW - w) / 2, y = (PH - h) / 2;
        obj(pageId + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH +
          '] /Resources << /XObject << /Im0 ' + imgId + ' 0 R >> >> /Contents ' + contentId + ' 0 R >>\nendobj\n');
        offsets.push(len);
        push(imgId + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + jp.w + ' /Height ' + jp.h +
          ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jp.bytes.length + ' >>\nstream\n');
        push(jp.bytes);
        push('\nendstream\nendobj\n');
        const content = 'q\n' + w.toFixed(2) + ' 0 0 ' + h.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' cm\n/Im0 Do\nQ\n';
        obj(contentId + ' 0 obj\n<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream\nendobj\n');
      });
      const xrefAt = len;
      let xref = 'xref\n0 ' + (offsets.length + 1) + '\n0000000000 65535 f \n';
      offsets.forEach(o => { xref += String(o).padStart(10, '0') + ' 00000 n \n'; });
      push(xref);
      push('trailer\n<< /Size ' + (offsets.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF\n');
      return new Blob(chunks, { type: 'application/pdf' });
    };

    $('#ip-go', root).onclick = async e => {
      if (!files.length) { alert('Choose at least one image first.'); return; }
      const btn = e.currentTarget, label = btn.textContent;
      btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Building';
      try {
        const jpegs = [];
        for (const f of files) {
          const img = await loadImage(await readAsDataURL(f));
          const max = 1600;
          const s = Math.min(1, max / Math.max(img.width, img.height));
          const cv = makeCanvas(Math.round(img.width * s), Math.round(img.height * s));
          const c = cv.getContext('2d');
          c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
          c.drawImage(img, 0, 0, cv.width, cv.height);
          const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.86));
          jpegs.push({ w: cv.width, h: cv.height, bytes: new Uint8Array(await blob.arrayBuffer()) });
        }
        const pdf = await buildPDF(jpegs);
        const url = URL.createObjectURL(pdf);
        download(url, 'images.pdf');
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      } catch (err) {
        alert('Could not build the PDF: ' + err.message);
      }
      btn.disabled = false; btn.textContent = label;
    };
  };

  /* ---------------- Image Filter Editor ---------------- */
  T['image-filters'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.file('if-file', 'Image')}
      ${F.range('if-b', 'Brightness', 100, 0, 200, 1)}
      ${F.range('if-c', 'Contrast', 100, 0, 200, 1)}
      ${F.range('if-s', 'Saturation', 100, 0, 200, 1)}
      ${F.range('if-g', 'Grayscale', 0, 0, 100, 1)}
    </div>
    <div class="actions">${F.btn('if-go', 'Download')}${F.btn('if-reset', 'Reset', 'btn-line')}</div>
    <div id="if-out"><div class="drop">Choose an image to edit.</div></div>`;
    let img = null;
    const draw = () => {
      const cv = makeCanvas(img.width, img.height), c = cv.getContext('2d');
      c.filter = `brightness(${$('#if-b', root).value}%) contrast(${$('#if-c', root).value}%) saturate(${$('#if-s', root).value}%) grayscale(${$('#if-g', root).value}%)`;
      c.drawImage(img, 0, 0);
      return cv;
    };
    const refresh = () => { if (img) preview($('#if-out', root), draw()); };
    imageSource(root, 'if-file', im => { img = im; refresh(); });
    ['if-b', 'if-c', 'if-s', 'if-g'].forEach(id => bindRange(id, refresh, root));
    $('#if-reset', root).onclick = () => {
      ['if-b', 'if-c', 'if-s'].forEach(id => { $('#' + id, root).value = 100; $('#' + id + '-v', root).textContent = 100; });
      $('#if-g', root).value = 0; $('#if-g-v', root).textContent = 0;
      refresh();
    };
    $('#if-go', root).onclick = () => { if (img) downloadCanvas(draw(), 'filtered.png'); };
  };

  /* ---------------- Passport Photo Maker ---------------- */
  T['passport-photo'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.file('pp-file', 'Photo')}
      ${F.sel('pp-size', 'Size', [['35x45', '35 × 45 mm (India, EU)'], ['2x2', '2 × 2 in (US)'], ['1x1', '1:1 square']])}
      ${F.range('pp-zoom', 'Zoom', 100, 100, 200, 1)}
      ${F.range('pp-fy', 'Vertical position', 45, 0, 100, 1)}
    </div>
    <div class="actions">${F.btn('pp-go', 'Download')}</div>
    <div class="tiny" id="pp-info" style="color:var(--muted);margin-top:12px"></div>
    <div id="pp-out"><div class="drop">Choose a photo.</div></div>`;
    let img = null;
    const dims = () => ({
      '35x45': [413, 531], '2x2': [600, 600], '1x1': [800, 800]
    }[$('#pp-size', root).value]);
    const draw = () => {
      const [W, H] = dims();
      const cv = makeCanvas(W, H);
      coverDraw(cv.getContext('2d'), img, W, H, +$('#pp-zoom', root).value / 100, 0.5, +$('#pp-fy', root).value / 100);
      return cv;
    };
    const refresh = () => {
      if (!img) return;
      const [W, H] = dims();
      $('#pp-info', root).textContent = W + ' × ' + H + ' px at 300 dpi';
      preview($('#pp-out', root), draw());
    };
    imageSource(root, 'pp-file', im => { img = im; refresh(); });
    ['pp-size', 'pp-zoom', 'pp-fy'].forEach(id => {
      const el = $('#' + id, root);
      el.addEventListener('input', () => {
        const v = $('#' + id + '-v', root); if (v) v.textContent = el.value;
        refresh();
      });
      el.addEventListener('change', refresh);
    });
    $('#pp-go', root).onclick = () => { if (img) downloadCanvas(draw(), 'passport-photo.png'); };
  };

  /* ---------------- Watermark Adder ---------------- */
  T['watermark'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.file('wm-file', 'Image')}
      ${F.text('wm-text', 'Watermark text', '© tooldeck.in')}
      ${F.sel('wm-pos', 'Position', [['diag', 'Diagonal across'], ['br', 'Bottom right'], ['bc', 'Bottom centre'], ['tl', 'Top left']])}
      ${F.range('wm-op', 'Opacity', 35, 5, 100, 1)}
      ${F.range('wm-size', 'Size', 5, 2, 20, 0.5)}
      ${F.color('wm-color', 'Colour', '#FFFFFF')}
    </div>
    <div class="actions">${F.btn('wm-go', 'Download')}</div>
    <div id="wm-out"><div class="drop">Choose an image.</div></div>`;
    let img = null;
    const draw = () => {
      const cv = makeCanvas(img.width, img.height), c = cv.getContext('2d');
      c.drawImage(img, 0, 0);
      const pos = $('#wm-pos', root).value;
      const size = Math.round(img.width * (+$('#wm-size', root).value / 100));
      c.font = '700 ' + size + 'px Inter, Arial, sans-serif';
      c.fillStyle = $('#wm-color', root).value;
      c.globalAlpha = +$('#wm-op', root).value / 100;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      const txt = $('#wm-text', root).value || 'watermark';
      if (pos === 'diag') {
        c.save(); c.translate(img.width / 2, img.height / 2);
        c.rotate(-Math.atan2(img.height, img.width));
        c.fillText(txt, 0, 0); c.restore();
      } else if (pos === 'br') {
        c.textAlign = 'right'; c.textBaseline = 'bottom';
        c.fillText(txt, img.width - size * 0.5, img.height - size * 0.4);
      } else if (pos === 'bc') {
        c.textBaseline = 'bottom';
        c.fillText(txt, img.width / 2, img.height - size * 0.4);
      } else {
        c.textAlign = 'left'; c.textBaseline = 'top';
        c.fillText(txt, size * 0.5, size * 0.4);
      }
      return cv;
    };
    const refresh = () => { if (img) preview($('#wm-out', root), draw()); };
    imageSource(root, 'wm-file', im => { img = im; refresh(); });
    ['wm-text', 'wm-pos', 'wm-color'].forEach(id => $('#' + id, root).addEventListener('input', refresh));
    ['wm-op', 'wm-size'].forEach(id => bindRange(id, refresh, root));
    $('#wm-go', root).onclick = () => { if (img) downloadCanvas(draw(), 'watermarked.png'); };
  };

  /* ---------------- Text Case ---------------- */
  T['text-case'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('tc-in', 'Your text', 'Paste or type here…', 7)}
    </div>
    <div class="chips" style="padding:18px 0 0">
      <button class="chip" data-c="upper">UPPER</button>
      <button class="chip" data-c="lower">lower</button>
      <button class="chip" data-c="title">Title Case</button>
      <button class="chip" data-c="sentence">Sentence case</button>
      <button class="chip" data-c="camel">camelCase</button>
      <button class="chip" data-c="snake">snake_case</button>
      <button class="chip" data-c="kebab">kebab-case</button>
    </div>
    <div class="out-light"><div class="ol-head"><span>Output</span>
      <button class="mini-btn" data-copy="#tc-out">Copy</button></div><pre id="tc-out">—</pre></div>`;
    const conv = (t, mode) => {
      switch (mode) {
        case 'upper': return t.toUpperCase();
        case 'lower': return t.toLowerCase();
        case 'title': return t.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase());
        case 'sentence': return t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
        case 'camel': return t.trim().split(/[\s_\-]+/).map((w, i) => i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()).join('');
        case 'snake': return t.trim().toLowerCase().split(/[\s\-]+/).join('_');
        case 'kebab': return t.trim().toLowerCase().split(/[\s_]+/).join('-');
        default: return t;
      }
    };
    let mode = 'upper';
    const run = () => { $('#tc-out', root).textContent = conv($('#tc-in', root).value, mode); };
    $$('[data-c]', root).forEach(b => b.onclick = () => {
      mode = b.dataset.c;
      $$('[data-c]', root).forEach(x => x.classList.toggle('on', x === b));
      run();
    });
    $('#tc-in', root).addEventListener('input', run);
    $$('[data-c]', root)[0].classList.add('on');
    wireCopy(root);
    run();
  };

  /* ---------------- Base64 ---------------- */
  T['base64'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('b64-in', 'Input', 'Type or paste text…', 6)}
      ${F.file('b64-file', '…or pick a file to encode')}
    </div>
    <div class="actions">${F.btn('b64-enc', 'Encode')}${F.btn('b64-dec', 'Decode', 'btn-line')}</div>
    <div class="err" id="b64-err"></div>
    <div class="out-light"><div class="ol-head"><span>Output</span>
      <button class="mini-btn" data-copy="#b64-out">Copy</button></div><pre id="b64-out">—</pre></div>`;
    const out = $('#b64-out', root), err = $('#b64-err', root);
    const enc = s => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
    const dec = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s+/g, '')), c => c.charCodeAt(0)));
    $('#b64-enc', root).onclick = () => { err.textContent = ''; try { out.textContent = enc($('#b64-in', root).value); } catch (e) { err.textContent = e.message; } };
    $('#b64-dec', root).onclick = () => {
      err.textContent = '';
      try { out.textContent = dec($('#b64-in', root).value); }
      catch (e) { err.textContent = 'That is not valid Base64.'; }
    };
    $('#b64-file', root).addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      const url = await readAsDataURL(f);
      out.textContent = url.split(',')[1];
      $('#b64-in', root).value = '';
      err.textContent = 'Encoded ' + f.name + ' (' + fmtBytes(f.size) + ') as data — use Copy.';
    });
    wireCopy(root);
    out.textContent = enc('ToolDeck');
  };

  /* ---------------- JSON Formatter ---------------- */
  T['json-formatter'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('jf-in', 'JSON', '{"name":"ToolDeck","tools":75}', 8)}
    </div>
    <div class="actions">${F.btn('jf-beauty', 'Beautify')}${F.btn('jf-min', 'Minify', 'btn-line')}${F.btn('jf-4', '4 spaces', 'btn-line')}</div>
    <div class="err" id="jf-err"></div>
    <div class="out-light"><div class="ol-head"><span>Output</span>
      <button class="mini-btn" data-copy="#jf-out">Copy</button></div><pre id="jf-out">—</pre></div>`;
    const run = (spaces) => {
      const err = $('#jf-err', root), out = $('#jf-out', root);
      try {
        const v = JSON.parse($('#jf-in', root).value);
        out.textContent = spaces ? JSON.stringify(v, null, spaces) : JSON.stringify(v);
        err.textContent = '';
      } catch (e) {
        err.textContent = e.message;
        out.textContent = '—';
      }
    };
    $('#jf-beauty', root).onclick = () => run(2);
    $('#jf-4', root).onclick = () => run(4);
    $('#jf-min', root).onclick = () => run(0);
    wireCopy(root);
    run(2);
  };

  /* ---------------- Markdown to HTML ---------------- */
  T['markdown-html'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('md-in', 'Markdown', '# Hello\n\nSome **bold** and *italic* text with a [link](https://tooldeck.in).\n\n- one\n- two\n\n\`code\`', 10)}
    </div>
    <div class="actions">${F.btn('md-go', 'Convert')}</div>
    <div class="out-light"><div class="ol-head"><span>HTML</span>
      <button class="mini-btn" data-copy="#md-out">Copy</button></div><pre id="md-out">—</pre></div>`;
    const md = s => {
      const lines = s.replace(/\r/g, '').split('\n');
      let html = '', inList = false, inCode = false;
      const inline = t => esc(t)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
      for (const line of lines) {
        if (/^```/.test(line)) { inCode = !inCode; html += inCode ? '<pre><code>' : '</code></pre>'; continue; }
        if (inCode) { html += esc(line) + '\n'; continue; }
        const h = line.match(/^(#{1,6})\s+(.*)$/);
        if (h) { html += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; continue; }
        const li = line.match(/^\s*[-*+]\s+(.*)$/);
        if (li) { if (!inList) { html += '<ul>'; inList = true; } html += `<li>${inline(li[1])}</li>`; continue; }
        if (inList) { html += '</ul>'; inList = false; }
        if (/^\s*$/.test(line)) { html += ''; continue; }
        html += `<p>${inline(line)}</p>`;
      }
      if (inList) html += '</ul>';
      return html;
    };
    const run = () => { $('#md-out', root).textContent = md($('#md-in', root).value); };
    $('#md-go', root).onclick = run;
    $('#md-in', root).addEventListener('input', debounce(run, 250));
    wireCopy(root);
    run();
  };

  /* ---------------- HTML to JSX ---------------- */
  T['html-jsx'] = root => {
    root.innerHTML = `<div class="form-grid one">
      ${F.area('jx-in', 'HTML', '<div class="card" style="padding: 16px">\n  <img src="a.png">\n  <label for="x">Name</label>\n</div>', 8)}
    </div>
    <div class="actions">${F.btn('jx-go', 'Convert')}</div>
    <div class="out-light"><div class="ol-head"><span>JSX</span>
      <button class="mini-btn" data-copy="#jx-out">Copy</button></div><pre id="jx-out">—</pre></div>`;
    const VOID = ['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'];
    const jsx = s => {
      let out = s
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\bclass=/g, 'className=')
        .replace(/\bfor=/g, 'htmlFor=')
        .replace(/\btabindex=/g, 'tabIndex=')
        .replace(/\bautocomplete=/g, 'autoComplete=')
        .replace(/\bcolspan=/g, 'colSpan=')
        .replace(/\browspan=/g, 'rowSpan=');
      out = out.replace(/style="([^"]*)"/g, (m, css) => {
        const obj = css.split(';').map(p => p.trim()).filter(Boolean).map(p => {
          const i = p.indexOf(':');
          const k = p.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          return k + ": '" + p.slice(i + 1).trim().replace(/'/g, "\\'") + "'";
        }).join(', ');
        return 'style={{ ' + obj + ' }}';
      });
      VOID.forEach(t => {
        out = out.replace(new RegExp('<' + t + '([^>]*?)(?<!/)>', 'gi'), '<' + t + '$1 />');
      });
      return out;
    };
    const run = () => { $('#jx-out', root).textContent = jsx($('#jx-in', root).value); };
    $('#jx-go', root).onclick = run;
    $('#jx-in', root).addEventListener('input', debounce(run, 250));
    wireCopy(root);
    run();
  };

  /* ---------------- Number Base ---------------- */
  T['number-base'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.text('nb-dec', 'Decimal', '255')}
      ${F.text('nb-bin', 'Binary', '11111111')}
      ${F.text('nb-hex', 'Hex', 'FF')}
      ${F.text('nb-oct', 'Octal', '377')}
    </div>
    <div class="err" id="nb-err"></div>
    <div class="actions">${F.btn('nb-copy', 'Copy all', 'btn-line')}</div>`;
    const ids = { dec: 10, bin: 2, hex: 16, oct: 8 };
    const set = (from, val) => {
      const err = $('#nb-err', root);
      const clean = val.trim().replace(/^0[xbo]/i, '').replace(/[\s,]/g, '');
      if (!clean) { err.textContent = ''; Object.keys(ids).forEach(k => { if (k !== from) $('#nb-' + k, root).value = ''; }); return; }
      const n = parseInt(clean, ids[from]);
      if (isNaN(n) || n < 0) { err.textContent = 'Not a valid base ' + ids[from] + ' number.'; return; }
      err.textContent = '';
      Object.keys(ids).forEach(k => {
        if (k === from) return;
        $('#nb-' + k, root).value = n.toString(ids[k]).toUpperCase();
      });
    };
    Object.keys(ids).forEach(k =>
      $('#nb-' + k, root).addEventListener('input', e => set(k, e.target.value)));
    $('#nb-copy', root).onclick = e => copyText(
      ['dec', 'bin', 'hex', 'oct'].map(k => k.toUpperCase() + ': ' + $('#nb-' + k, root).value).join('\n'),
      e.currentTarget);
    set('dec', '255');
  };

  /* ---------------- Unit Converter ---------------- */
  T['unit-converter'] = root => {
    const G = {
      length: { base: 'm', units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, inch: 0.0254, ft: 0.3048, yard: 0.9144, mile: 1609.344 } },
      weight: { base: 'kg', units: { mg: 1e-6, g: 0.001, kg: 1, tonne: 1000, ounce: 0.0283495, pound: 0.453592 } },
      area: { base: 'm²', units: { 'cm²': 0.0001, 'm²': 1, 'km²': 1e6, 'ft²': 0.092903, acre: 4046.86, hectare: 10000 } },
      volume: { base: 'L', units: { ml: 0.001, L: 1, 'm³': 1000, 'gallon (US)': 3.78541, 'pint (US)': 0.473176, 'ft³': 28.3168 } },
      time: { base: 's', units: { ms: 0.001, s: 1, min: 60, hour: 3600, day: 86400, week: 604800,
        'month (30.44 d)': 2629800, 'year (365.25 d)': 31557600 } },
      speed: { base: 'm/s', units: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 0.514444 } },
      pressure: { base: 'Pa', units: { Pa: 1, kPa: 1000, bar: 100000, psi: 6894.757293168, atm: 101325,
        mmHg: 101325 / 760 } },
      energy: { base: 'J', units: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, kWh: 3600000, BTU: 1055.06 } },
      power: { base: 'W', units: { W: 1, kW: 1000, hp: 745.7, 'BTU/h': 0.293071, 'ton AC': 3516.85 } },
      data: { base: 'MB', units: { byte: 1 / 1048576, KB: 1 / 1024, MB: 1, GB: 1024, TB: 1048576 } },
      datarate: { base: 'Mbps', units: { bps: 1e-6, Kbps: 0.001, Mbps: 1, Gbps: 1000, 'KB/s': 0.008, 'MB/s': 8, 'GB/s': 8000 } },
      paper: { base: 'm²', units: { A0: 1, A1: 0.5, A2: 0.25, A3: 0.125, A4: 0.0625, A5: 0.03125, A6: 0.015625,
        Letter: 0.0605, Legal: 0.0704 } }
    };
    const opts = g => Object.keys(G[g].units).map(u => [u, u]);
    root.innerHTML = `<div class="form-grid">
      ${F.sel('u-cat', 'What are you converting', [
        ['length', 'Length'], ['weight', 'Weight'], ['area', 'Area'], ['volume', 'Volume'],
        ['time', 'Time'], ['speed', 'Speed'], ['temp', 'Temperature'], ['pressure', 'Pressure'],
        ['energy', 'Energy'], ['power', 'Power'], ['data', 'Data size'], ['datarate', 'Data rate'],
        ['paper', 'Paper size']])}
      <div></div>
      ${F.num('u-val', 'Value', 12)}
      ${F.sel('u-from', 'From', opts('length'))}
      ${F.sel('u-to', 'To', opts('length'))}
      <div></div>
    </div>
    <div class="result"><span class="result-label">Result</span><div class="result-val" id="u-out">—</div></div>
    <div class="actions">${F.btn('u-copy', 'Copy result', 'btn-line')}${F.btn('u-swap', 'Swap units', 'btn-line')}</div>
    <div class="note"><span class="mono" style="color:var(--signal)">Note</span><span>A month is 30.44 days and a year 365.25 days. Gallons and pints are US. <b>hp</b> is mechanical horsepower (745.7 W), and <b>ton AC</b> is the refrigeration ton (3.52 kW). Data rate uses decimal Mbps, the way broadband is sold; data size uses binary 1024s. Paper sizes are compared by area.</span></div>`;
    const cat = () => $('#u-cat', root).value;
    const fill = () => {
      const g = cat();
      if (g === 'temp') {
        const t = [['C', 'Celsius'], ['F', 'Fahrenheit'], ['K', 'Kelvin']];
        $('#u-from', root).innerHTML = t.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('');
        $('#u-to', root).innerHTML = t.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('');
        $('#u-to', root).value = 'F';
      } else {
        const o = opts(g).map(x => `<option value="${x[0]}">${x[1]}</option>`).join('');
        $('#u-from', root).innerHTML = o; $('#u-to', root).innerHTML = o;
        const keys = Object.keys(G[g].units);
        $('#u-to', root).value = keys[1] || keys[0];
      }
      run();
    };
    const toC = (v, u) => u === 'C' ? v : u === 'F' ? (v - 32) * 5 / 9 : v - 273.15;
    const fromC = (v, u) => u === 'C' ? v : u === 'F' ? v * 9 / 5 + 32 : v + 273.15;
    const run = () => {
      const v = parseFloat($('#u-val', root).value);
      const out = $('#u-out', root);
      if (isNaN(v)) { out.textContent = '—'; return; }
      if (cat() === 'temp') {
        const r = fromC(toC(v, $('#u-from', root).value), $('#u-to', root).value);
        out.textContent = num(r, 2) + ' °' + $('#u-to', root).value;
      } else {
        const g = G[cat()];
        const r = v * g.units[$('#u-from', root).value] / g.units[$('#u-to', root).value];
        out.textContent = num(r, 4) + ' ' + $('#u-to', root).value;
      }
    };
    $('#u-cat', root).addEventListener('change', fill);
    ['u-val', 'u-from', 'u-to'].forEach(id => $('#' + id, root).addEventListener('input', run));
    $('#u-swap', root).onclick = () => {
      const a = $('#u-from', root), b = $('#u-to', root);
      const t = a.value; a.value = b.value; b.value = t; run();
    };
    $('#u-copy', root).onclick = e => copyText($('#u-out', root).textContent, e.currentTarget);
    fill();
  };

  /* ---------------- Color Picker ---------------- */
  T['color-picker'] = root => {
    root.innerHTML = `<div class="form-grid">
      ${F.color('cp-color', 'Pick a colour', '#1447E6')}
      ${F.text('cp-hex', 'HEX', '#1447E6')}
      ${F.text('cp-rgb', 'RGB', 'rgb(20, 71, 230)')}
      ${F.text('cp-hsl', 'HSL', 'hsl(224, 84%, 49%)')}
    </div>
    <div id="cp-scale" style="display:flex;gap:0;margin-top:20px;border-radius:10px;overflow:hidden;height:64px"></div>
    <div class="actions">${F.btn('cp-copy', 'Copy HEX', 'btn-line')}${F.btn('cp-copyall', 'Copy all', 'btn-line')}</div>`;
    const hex2rgb = h => {
      h = h.replace('#', '');
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    };
    const rgb2hsl = (r, g, b) => {
      r /= 255; g /= 255; b /= 255;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      let h = 0, s = 0; const l = (mx + mn) / 2;
      if (mx !== mn) {
        const d = mx - mn;
        s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
      }
      return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
    };
    const shade = (hex, amt) => {
      const [r, g, b] = hex2rgb(hex).map(v => Math.max(0, Math.min(255, Math.round(v + amt))));
      return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    };
    const run = (from) => {
      let hex = $('#cp-color', root).value;
      if (from === 'hex') {
        const v = $('#cp-hex', root).value.trim();
        if (/^#?[0-9a-f]{6}$/i.test(v) || /^#?[0-9a-f]{3}$/i.test(v)) hex = '#' + v.replace('#', '');
        else return;
        $('#cp-color', root).value = hex.length === 4 ? '#' + hex.slice(1).split('').map(c => c + c).join('') : hex;
      }
      const [r, g, b] = hex2rgb(hex);
      const [h, s, l] = rgb2hsl(r, g, b);
      if (from !== 'hex') $('#cp-hex', root).value = hex.toUpperCase();
      $('#cp-rgb', root).value = `rgb(${r}, ${g}, ${b})`;
      $('#cp-hsl', root).value = `hsl(${h}, ${s}%, ${l}%)`;
      const scale = $('#cp-scale', root);
      scale.innerHTML = '';
      [-60, -40, -20, 0, 20, 40, 60].forEach(a => {
        const d = document.createElement('div');
        d.style.cssText = 'flex:1;background:' + shade(hex, a);
        scale.appendChild(d);
      });
    };
    $('#cp-color', root).addEventListener('input', () => run());
    $('#cp-hex', root).addEventListener('input', debounce(() => run('hex'), 250));
    $('#cp-copy', root).onclick = e => copyText($('#cp-hex', root).value, e.currentTarget);
    $('#cp-copyall', root).onclick = e => copyText(
      'HEX ' + $('#cp-hex', root).value + '\nRGB ' + $('#cp-rgb', root).value + '\nHSL ' + $('#cp-hsl', root).value,
      e.currentTarget);
    run();
  };

})();
