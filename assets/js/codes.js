/* ToolDeck — QR (byte mode, ECC level M, versions 1-10) and EAN/UPC barcodes.
   Both are written from the specifications; no library, no network. */

const QR = (function () {
  /* ---- GF(256), primitive polynomial 0x11D ---- */
  function gfMul(a, b) {
    let r = 0;
    for (let i = 0; i < 8; i++) {
      if (b & 1) r ^= a;
      const hi = a & 0x80;
      a = (a << 1) & 0xFF;
      if (hi) a ^= 0x1D;
      b >>= 1;
    }
    return r & 0xFF;
  }
  function rsGenerator(n) {
    let g = [1];
    for (let i = 0; i < n; i++) {
      /* multiply g(x) by (x + a^i) */
      const ng = new Array(g.length + 1).fill(0);
      for (let j = 0; j < g.length; j++) {
        ng[j] ^= g[j];
        ng[j + 1] ^= gfMul(g[j], pow2(i));
      }
      g = ng;
    }
    return g;
  }
  function pow2(e) {
    let r = 1;
    for (let i = 0; i < e; i++) r = gfMul(r, 2);
    return r;
  }
  function rsEcc(data, ecLen) {
    const gen = rsGenerator(ecLen);           /* length ecLen+1, gen[0] = 1 */
    const res = new Array(ecLen).fill(0);
    for (const d of data) {
      const factor = d ^ res[0];
      res.shift(); res.push(0);
      for (let i = 0; i < ecLen; i++) res[i] ^= gfMul(gen[i + 1], factor);
    }
    return res;
  }

  /* ---- version tables for level M ---- */
  /* [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] */
  const M = {
    1: [10, 1, 16, 0, 0], 2: [16, 1, 28, 0, 0], 3: [26, 1, 44, 0, 0],
    4: [18, 2, 32, 0, 0], 5: [24, 2, 43, 0, 0], 6: [16, 4, 27, 0, 0],
    7: [18, 4, 31, 0, 0], 8: [22, 2, 38, 2, 39], 9: [22, 3, 36, 2, 37],
    10: [26, 4, 43, 1, 44]
  };
  const ALIGN = {
    1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
    7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]
  };

  function pickVersion(len) {
    for (let v = 1; v <= 10; v++) {
      const dataCW = M[v][1] * M[v][2] + M[v][3] * M[v][4];
      const countBits = v < 10 ? 8 : 16;
      if (4 + countBits + len * 8 <= dataCW * 8) return v;
    }
    return 0;
  }

  /* ---- bit stream ---- */
  function buildData(bytes, version) {
    const spec = M[version];
    const dataCW = spec[1] * spec[2] + spec[3] * spec[4];
    const bits = [];
    const push = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4);                                    /* byte mode */
    push(bytes.length, version < 10 ? 8 : 16);
    for (const b of bytes) push(b, 8);
    const cap = dataCW * 8;
    for (let i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const cw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0;
      for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
      cw.push(v);
    }
    const pad = [0xEC, 0x11];
    let k = 0;
    while (cw.length < dataCW) cw.push(pad[k++ % 2]);
    return cw;
  }

  function blocks(cw, version) {
    const [ecLen, g1, d1, g2, d2] = M[version];
    const out = [], ecc = [];
    let p = 0;
    for (let i = 0; i < g1; i++) { const d = cw.slice(p, p + d1); p += d1; out.push(d); ecc.push(rsEcc(d, ecLen)); }
    for (let i = 0; i < g2; i++) { const d = cw.slice(p, p + d2); p += d2; out.push(d); ecc.push(rsEcc(d, ecLen)); }
    const maxD = Math.max(d1, d2);
    const inter = [];
    for (let i = 0; i < maxD; i++) for (const b of out) if (i < b.length) inter.push(b[i]);
    for (let i = 0; i < ecLen; i++) for (const b of ecc) inter.push(b[i]);
    return inter;
  }

  /* ---- matrix ---- */
  function versionBits(version) {
    let v = version << 12;
    for (let i = 5; i >= 0; i--) if ((v >>> (i + 12)) & 1) v ^= 0x1F25 << i;
    return (version << 12) | v;
  }

  function makeGrid(version) {
    const size = version * 4 + 17;
    const m = [], fn = [];
    for (let i = 0; i < size; i++) { m.push(new Array(size).fill(0)); fn.push(new Array(size).fill(false)); }
    const set = (x, y, v) => { m[y][x] = v; fn[y][x] = true; };

    const finder = (ox, oy) => {
      for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
        const px = ox + x, py = oy + y;
        if (px < 0 || py < 0 || px >= size || py >= size) continue;
        const on = (x >= 0 && x <= 6 && (y === 0 || y === 6)) ||
                   (y >= 0 && y <= 6 && (x === 0 || x === 6)) ||
                   (x >= 2 && x <= 4 && y >= 2 && y <= 4);
        set(px, py, on ? 1 : 0);
      }
    };
    finder(0, 0); finder(size - 7, 0); finder(0, size - 7);

    const centers = ALIGN[version];
    for (const cy of centers) for (const cx of centers) {
      if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) continue;
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
        const on = Math.max(Math.abs(x), Math.abs(y)) !== 1;
        set(cx + x, cy + y, on ? 1 : 0);
      }
    }
    for (let i = 8; i < size - 8; i++) {
      set(i, 6, i % 2 === 0 ? 1 : 0);
      set(6, i, i % 2 === 0 ? 1 : 0);
    }
    /* reserve format areas */
    for (let i = 0; i < 9; i++) { if (!fn[8][i]) set(i, 8, 0); if (!fn[i][8]) set(8, i, 0); }
    for (let i = 0; i < 8; i++) {
      if (!fn[8][size - 1 - i]) set(size - 1 - i, 8, 0);
      if (!fn[size - 1 - i][8]) set(8, size - 1 - i, 0);
    }
    set(8, size - 8, 1);                       /* dark module */
    if (version >= 7) {                        /* 18-bit version information, twice */
      const vb = versionBits(version);
      for (let i = 0; i < 18; i++) {
        const bit = (vb >>> i) & 1;
        const a = size - 11 + (i % 3), b = Math.floor(i / 3);
        set(a, b, bit);
        set(b, a, bit);
      }
    }
    return { m, fn, size, set };
  }

  function placeData(g, cw) {
    const { m, fn, size } = g;
    const bits = [];
    for (const b of cw) for (let i = 7; i >= 0; i--) bits.push((b >>> i) & 1);
    let bi = 0, up = true;
    for (let right = size - 1; right > 0; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const y = up ? size - 1 - vert : vert;
        for (let k = 0; k < 2; k++) {
          const x = right - k;
          if (fn[y][x]) continue;
          m[y][x] = bi < bits.length ? bits[bi++] : 0;
        }
      }
      up = !up;
    }
  }

  const MASKS = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    (x, y) => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
    (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
    (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
  ];

  function applyMask(g, idx) {
    const { m, fn, size } = g;
    const out = m.map(r => r.slice());
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      if (!fn[y][x] && MASKS[idx](x, y)) out[y][x] ^= 1;
    }
    return out;
  }

  function penalty(mm) {
    const n = mm.length;
    let score = 0;
    const runScore = line => {
      let s = 0, run = 1;
      for (let i = 1; i < line.length; i++) {
        if (line[i] === line[i - 1]) run++;
        else { if (run >= 5) s += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) s += 3 + (run - 5);
      return s;
    };
    for (let i = 0; i < n; i++) {
      score += runScore(mm[i]);
      score += runScore(mm.map(r => r[i]));
    }
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) {
      const v = mm[y][x];
      if (v === mm[y][x + 1] && v === mm[y + 1][x] && v === mm[y + 1][x + 1]) score += 3;
    }
    const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    const pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    const has = (arr, p, i) => p.every((v, k) => arr[i + k] === v);
    for (let i = 0; i < n; i++) {
      const row = mm[i], col = mm.map(r => r[i]);
      for (let j = 0; j <= n - 11; j++) {
        if (has(row, pat1, j) || has(row, pat2, j)) score += 40;
        if (has(col, pat1, j) || has(col, pat2, j)) score += 40;
      }
    }
    let dark = 0;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) dark += mm[y][x];
    const pct = dark * 100 / (n * n);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function formatBits(mask) {
    const data = (0 << 3) | mask;              /* ECC level M = 00 */
    let v = data << 10;
    for (let i = 4; i >= 0; i--) {
      if ((v >>> (i + 10)) & 1) v ^= 0x537 << i;
    }
    return ((data << 10) | v) ^ 0x5412;
  }

  function drawFormat(mm, mask) {
    const n = mm.length, f = formatBits(mask);
    const bit = i => (f >>> (14 - i)) & 1;   /* placement is MSB-first */
    for (let i = 0; i <= 5; i++) mm[8][i] = bit(i);
    mm[8][7] = bit(6);
    mm[8][8] = bit(7);
    mm[7][8] = bit(8);
    for (let i = 9; i <= 14; i++) mm[14 - i][8] = bit(i);
    for (let i = 0; i <= 6; i++) mm[n - 1 - i][8] = bit(i);
    for (let i = 7; i <= 14; i++) mm[8][n - 15 + i] = bit(i);
    mm[n - 8][8] = 1;
    return mm;
  }

  function encode(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const version = pickVersion(bytes.length);
    if (!version) throw new Error('Text is too long for this generator (about 200 characters max).');
    const g = makeGrid(version);
    placeData(g, blocks(buildData(bytes, version), version));
    let best = null, bestScore = Infinity;
    for (let i = 0; i < 8; i++) {
      const cand = applyMask(g, i);
      drawFormat(cand, i);
      const s = penalty(cand);
      if (s < bestScore) { bestScore = s; best = cand; }
    }
    return { size: best.length, modules: best };
  }

  function toCanvas(text, px, dark, light) {
    const q = encode(text);
    const quiet = 4;
    const total = q.size + quiet * 2;
    const scale = Math.max(1, Math.floor(px / total));
    const cv = document.createElement('canvas');
    cv.width = cv.height = total * scale;
    const c = cv.getContext('2d');
    c.fillStyle = light || '#FFFFFF';
    c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = dark || '#000000';
    for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) {
      if (q.modules[y][x]) c.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
    }
    return cv;
  }

  return { encode, toCanvas, capacityOk: t => pickVersion(Array.from(new TextEncoder().encode(t)).length) > 0 };
})();


/* ---------------- Code 39 (letters, digits and a few symbols) ---------------- */
const CODE39 = (function () {
  /* 9 elements per character, alternating bar/space starting with a bar.
     1 = narrow, 3 = wide. Index order: 0-9, A-Z, -, ., space, $, /, +, %, then * */
  const CHARSET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%';
  const P = [
    [1,1,1,3,3,1,3,1,1],[3,1,1,3,1,1,1,1,3],[1,1,3,3,1,1,1,1,3],[3,1,3,3,1,1,1,1,1],
    [1,1,1,3,3,1,1,1,3],[3,1,1,3,3,1,1,1,1],[1,1,3,3,3,1,1,1,1],[1,1,1,3,1,1,3,1,3],
    [3,1,1,3,1,1,3,1,1],[1,1,3,3,1,1,3,1,1],
    [3,1,1,1,1,3,1,1,3],[1,1,3,1,1,3,1,1,3],[3,1,3,1,1,3,1,1,1],[1,1,1,1,3,3,1,1,3],
    [3,1,1,1,3,3,1,1,1],[1,1,3,1,3,3,1,1,1],[1,1,1,1,1,3,3,1,3],[3,1,1,1,1,3,3,1,1],
    [1,1,3,1,1,3,3,1,1],[1,1,1,1,3,3,3,1,1],
    [3,1,1,1,1,1,1,3,3],[1,1,3,1,1,1,1,3,3],[3,1,3,1,1,1,1,3,1],[1,1,1,1,3,1,1,3,3],
    [3,1,1,1,3,1,1,3,1],[1,1,3,1,3,1,1,3,1],[1,1,1,1,1,1,3,3,3],[3,1,1,1,1,1,3,3,1],
    [1,1,3,1,1,1,3,3,1],[1,1,1,1,3,1,3,3,1],
    [3,3,1,1,1,1,1,1,3],[1,3,3,1,1,1,1,1,3],[3,3,3,1,1,1,1,1,1],[1,3,1,1,3,1,1,1,3],
    [3,3,1,1,3,1,1,1,1],[1,3,3,1,3,1,1,1,1],
    [1,3,1,1,1,1,3,1,3],[3,3,1,1,1,1,3,1,1],[1,3,3,1,1,1,3,1,1],[1,3,1,3,1,3,1,1,1],
    [1,3,1,3,1,1,1,3,1],[1,3,1,1,1,3,1,3,1],[1,1,1,3,1,3,1,3,1],
    [1,3,1,1,3,1,3,1,1]                                    /* * start / stop */
  ];
  const START = 43;

  function widths(text) {
    const clean = String(text || '').toUpperCase().split('').filter(c => CHARSET.indexOf(c) >= 0).join('');
    if (!clean) return null;
    const out = [];
    const push = i => P[i].forEach(w => out.push(w));
    push(START); out.push(1);                    /* start, then a narrow gap */
    for (const ch of clean) { push(CHARSET.indexOf(ch)); out.push(1); }
    push(START);
    return { bars: out, text: clean };
  }

  function toCanvas(text, opts) {
    opts = opts || {};
    const enc = widths(text);
    if (!enc) return null;
    const mod = opts.module || 2, h = opts.height || 70, pad = opts.pad || 8;
    const total = enc.bars.reduce((a, b) => a + b, 0) * mod;
    const cv = document.createElement('canvas');
    cv.width = total + pad * 2;
    cv.height = h + pad * 2;
    const c = cv.getContext('2d');
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = '#000000';
    let x = pad;
    enc.bars.forEach((w, i) => {
      const bw = w * mod;
      if (i % 2 === 0) c.fillRect(x, pad, bw, h);      /* even index = bar */
      x += bw;
    });
    return cv;
  }

  return { widths, toCanvas, ok: t => !!widths(t) };
})();


/* ---------------- EAN-13 / EAN-8 / UPC-A ---------------- */
const EAN = (function () {
  const L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
  const R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
  const G = R.map(s => s.split('').reverse().join(''));
  const PARITY = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];

  function checksum(digits) {
    /* digits without the check digit */
    let sum = 0;
    const rev = digits.slice().reverse();
    for (let i = 0; i < rev.length; i++) sum += rev[i] * (i % 2 === 0 ? 3 : 1);
    return (10 - (sum % 10)) % 10;
  }
  function withCheck(digits) {
    const d = digits.split('').map(Number);
    return digits + checksum(d);
  }
  function bits(code) {
    const d = code.split('').map(Number);
    if (code.length === 13) {
      let s = '101';
      const p = PARITY[d[0]];
      for (let i = 1; i <= 6; i++) s += (p[i - 1] === 'L' ? L : G)[d[i]];
      s += '01010';
      for (let i = 7; i <= 12; i++) s += R[d[i]];
      return s + '101';
    }
    if (code.length === 8) {
      let s = '101';
      for (let i = 0; i <= 3; i++) s += L[d[i]];
      s += '01010';
      for (let i = 4; i <= 7; i++) s += R[d[i]];
      return s + '101';
    }
    /* UPC-A (12) */
    let s = '101';
    for (let i = 0; i <= 5; i++) s += L[d[i]];
    s += '01010';
    for (let i = 6; i <= 11; i++) s += R[d[i]];
    return s + '101';
  }
  function toCanvas(code, opts) {
    opts = opts || {};
    const b = bits(code);
    const mod = opts.module || 4, h = opts.height || 140, pad = opts.pad || 28;
    const textH = opts.text === false ? 0 : 34;
    const cv = document.createElement('canvas');
    cv.width = b.length * mod + pad * 2;
    cv.height = h + pad * 2 + textH;
    const c = cv.getContext('2d');
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = '#000000';
    for (let i = 0; i < b.length; i++) if (b[i] === '1') c.fillRect(pad + i * mod, pad, mod, h);
    if (textH) {
      c.font = '600 ' + Math.round(textH * 0.72) + 'px "JetBrains Mono", monospace';
      c.textAlign = 'center'; c.textBaseline = 'top';
      c.fillText(code, cv.width / 2, pad + h + 8);
    }
    return cv;
  }
  return { checksum, withCheck, bits, toCanvas, valid: c => /^\d+$/.test(c) };
})();
