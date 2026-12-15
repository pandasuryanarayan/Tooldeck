/* ToolDeck — shared helpers and the tool registry. */

const T = {};                                   /* id -> render(root) */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function debounce(fn, ms = 140) {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/* ---------- clipboard ---------- */
async function copyText(text, btn) {
  const label = btn ? btn.textContent : null;
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) {}
    ta.remove();
  }
  if (btn) {
    btn.textContent = 'Copied';
    setTimeout(() => { btn.textContent = label; }, 1200);
  }
  return true;
}
function wireCopy(root) {
  $$('[data-copy]', root).forEach(b => b.addEventListener('click', () => {
    const sel = b.getAttribute('data-copy');
    const src = sel && sel !== 'self' ? $(sel, root) : null;
    const text = src ? (src.value != null && src.value !== '' ? src.value : src.textContent) : b.dataset.text || '';
    copyText(text, b);
  }));
}

/* ---------- files ---------- */
function readAsDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result); r.onerror = rej;
    r.readAsDataURL(file);
  });
}
function loadImage(src) {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i); i.onerror = rej;
    i.src = src;
  });
}
function download(href, name) {
  const a = document.createElement('a');
  a.href = href; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
}
function downloadText(text, name, mime) {
  const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  download(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function downloadCanvas(cv, name) {
  cv.toBlob(b => {
    const url = URL.createObjectURL(b);
    download(url, name);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/png');
}
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function fmtBytes(n) {
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(2) + ' MB';
}

/* ---------- print ---------- */
function printHTML(html) {
  let sheet = $('#print-sheet');
  if (!sheet) {
    sheet = document.createElement('div');
    sheet.id = 'print-sheet'; sheet.className = 'print-sheet';
    document.body.appendChild(sheet);
  }
  sheet.innerHTML = html;
  setTimeout(() => window.print(), 60);
}

/* ---------- html field builders ---------- */
const F = {
  text: (id, label, ph = '', val = '') =>
    `<label class="f"><span>${label}</span><input class="i" id="${id}" type="text" placeholder="${esc(ph)}" value="${esc(val)}"></label>`,
  num: (id, label, val = '', min = '', max = '', step = 'any') =>
    `<label class="f"><span>${label}</span><input class="i" id="${id}" type="number" value="${val}" min="${min}" max="${max}" step="${step}"></label>`,
  area: (id, label, ph = '', rows = 4, val = '') =>
    `<label class="f"><span>${label}</span><textarea class="i" id="${id}" rows="${rows}" placeholder="${esc(ph)}">${esc(val)}</textarea></label>`,
  sel: (id, label, opts) =>
    `<label class="f"><span>${label}</span><select class="i" id="${id}">${opts.map(o =>
      `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('')}</select></label>`,
  color: (id, label, val) =>
    `<label class="f"><span>${label}</span><input id="${id}" type="color" value="${val}"></label>`,
  range: (id, label, val, min, max, step = 1) =>
    `<label class="f"><span>${label} <b class="tp-val" id="${id}-v">${val}</b></span>
     <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`,
  file: (id, label, accept = 'image/*') =>
    `<label class="f"><span>${label}</span><input id="${id}" type="file" accept="${accept}"></label>`,
  btn: (id, label, cls = 'btn-dark') => `<button class="btn ${cls}" id="${id}" type="button">${label}</button>`
};

function bindRange(id, fn, root = document) {
  const el = $(`#${id}`, root), out = $(`#${id}-v`, root);
  if (!el) return;
  const upd = () => { if (out) out.textContent = el.value; fn && fn(el.value); };
  el.addEventListener('input', upd);
  upd();
}

/* canvas preview into a container */
function preview(container, canvas) {
  const box = document.createElement('div');
  box.className = 'preview';
  box.appendChild(canvas);
  container.innerHTML = '';
  container.appendChild(box);
}

/* random helpers */
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/* cryptographically strong int in [0,n) */
function srnd(n) {
  const max = Math.floor(65536 / n) * n;
  const buf = new Uint16Array(1);
  let v;
  do { crypto.getRandomValues(buf); v = buf[0]; } while (v >= max);
  return v % n;
}

/* number formatting for India */
function inr(n) {
  const v = Math.round(n * 100) / 100;
  return '₹' + v.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}
function num(n, d = 2) {
  if (!isFinite(n)) return '—';
  return n.toLocaleString('en-IN', { maximumFractionDigits: d });
}
