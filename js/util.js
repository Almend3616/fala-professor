/* Fala, Professor! — utilidades compartilhadas (navegador + Node) */
(function (root) {
  const FP = root.FP = root.FP || {};
  // gerador pseudoaleatório com semente (mulberry32)
  FP.RNG = class {
    constructor(seed) { this.s = (seed >>> 0) || 1; }
    next() { let t = this.s += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    f(a = 1, b) { return b === undefined ? this.next() * a : a + this.next() * (b - a); }
    i(a, b) { return Math.floor(a + this.next() * (b - a + 1)); }
    pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
    chance(p) { return this.next() < p; }
    g(m = 0, sd = 1) { let u = 0, v = 0; while (!u) u = this.next(); while (!v) v = this.next(); return m + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185 * v); }
    w(arr, fn) { let t = 0; const ws = arr.map(a => { const w = Math.max(0, fn(a)); t += w; return w; }); let r = this.next() * t; for (let i = 0; i < arr.length; i++) { r -= ws[i]; if (r <= 0) return arr[i]; } return arr[arr.length - 1]; }
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    poisson(l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= this.next(); } while (p > L); return k - 1; }
  };
  FP.R = new FP.RNG((Date.now() ^ (Math.random() * 1e9)) >>> 0);
  FP.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  FP.lerp = (a, b, t) => a + (b - a) * t;
  FP.sum = (a, f) => a.reduce((s, x) => s + (f ? f(x) : x), 0);
  FP.avg = (a, f) => a.length ? FP.sum(a, f) / a.length : 0;
  FP.by = (f, desc) => (a, b) => { const x = f(a), y = f(b); return (x < y ? -1 : x > y ? 1 : 0) * (desc ? -1 : 1); };
  FP.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  FP.hash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  // dinheiro em reais
  FP.money = v => {
    const n = v < 0 ? '-' : ''; v = Math.abs(v);
    const f = (x, d) => x.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: 0 });
    if (v >= 1e9) return n + 'R$ ' + f(v / 1e9, 2) + ' bi';
    if (v >= 1e6) return n + 'R$ ' + f(v / 1e6, v >= 1e8 ? 0 : 1) + ' mi';
    if (v >= 1e3) return n + 'R$ ' + f(v / 1e3, 0) + ' mil';
    return n + 'R$ ' + f(v, 0);
  };
  FP.num = v => Math.round(v).toLocaleString('pt-BR');
  FP.round2 = v => { if (v <= 0) return 0; const m = Math.pow(10, Math.max(0, Math.floor(Math.log10(v)) - 1)); return Math.round(v / m) * m; };

  // calendário: dias desde 1/1/2027
  const EPOCH = Date.UTC(2027, 0, 1), DAY = 864e5;
  const WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const MO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  FP.date = {
    of: (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - EPOCH) / DAY),
    js: d => new Date(EPOCH + d * DAY),
    y: d => FP.date.js(d).getUTCFullYear(), m: d => FP.date.js(d).getUTCMonth() + 1, d: d => FP.date.js(d).getUTCDate(),
    wd: d => FP.date.js(d).getUTCDay(),
    short: d => FP.date.d(d) + ' ' + MO[FP.date.m(d) - 1],
    full: d => WD[FP.date.wd(d)] + ', ' + FP.date.d(d) + ' ' + MO[FP.date.m(d) - 1] + ' ' + FP.date.y(d),
    wdn: d => WD[FP.date.wd(d)], mon: d => MO[FP.date.m(d) - 1], MO, WD
  };
  // cores
  FP.col = {
    rgb: h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); },
    hex: a => '#' + a.map(v => FP.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join(''),
    mix: (a, b, t) => { const x = FP.col.rgb(a), y = FP.col.rgb(b); return FP.col.hex(x.map((v, i) => v + (y[i] - v) * t)); },
    lum: h => { const c = FP.col.rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; },
    con: (a, b) => { const x = FP.col.lum(a), y = FP.col.lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); },
    dist: (a, b) => { const x = FP.col.rgb(a), y = FP.col.rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); },
    on: h => FP.col.con(h, '#ffffff') >= 3.4 ? '#ffffff' : '#10141c'
  };
  if (typeof module !== 'undefined') module.exports = FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
