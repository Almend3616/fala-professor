/* Servidor do Fala, Professor!: arquivos estáticos + salas online. Sem dependências: node server.js
   O motor roda aqui (o cliente só envia ordens), então ninguém altera o placar pelo navegador. */
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
['util', 'data', 'gen', 'engine'].forEach(f => require('./js/' + f + '.js')); const FP = globalThis.FP, D = FP.D;
// reaproveita o validador de times do cliente sem carregar a interface
const src = fs.readFileSync(path.join(__dirname, 'js/online.js'), 'utf8'), O = {}; new Function('FP', 'D', 'O', src.match(/^ {2}O\.clean = .*$/m)[0])(FP, D, O);
const PORT = process.env.PORT || 8080, ROOMS = new Map(), RX = ['GOL!', 'Chora!', 'Que sorte...', 'Respeita!', 'Juiz ladrão!', 'Bem jogado'];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };
const OPEN = /^\/(index\.html|css\/[\w.-]+|js\/[\w.-]+|dist\/[\w.-]+)$/;
const code = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let c; do c = Array.from({ length: 5 }, () => A[crypto.randomInt(A.length)]).join(''); while (ROOMS.has(c)); return c; }, rid = () => crypto.randomBytes(16).toString('hex'), txt = (s, n) => String(s || '').replace(/[<>]/g, '').trim().slice(0, n);

const send = (p, k, d) => { if (p.res) p.res.write(`event: ${k}\ndata: ${JSON.stringify(d)}\n\n`); }, all = (R, k, d) => R.pl.forEach(p => send(p, k, d));
const table = R => { const t = {}; R.pl.forEach(p => t[p.id] = { id: p.id, p: 0, j: 0, v: 0, sg: 0, gp: 0 }); (R.fx || []).flat().forEach(m => { if (!m.s) return; [[m.h, 0], [m.a, 1]].forEach(([i, k]) => { const r = t[i]; if (!r) return; const a = m.s[k], b = m.s[1 - k]; r.j++; r.gp += a; r.sg += a - b; if (a > b) { r.v++; r.p += 3; } else if (a === b) r.p++; }); }); return Object.values(t).sort((a, b) => b.p - a.p || b.v - a.v || b.sg - a.sg || b.gp - a.gp); };
const lobby = R => { const s = { room: R.id, host: R.host, ph: R.ph, opt: R.opt, pl: R.pl.map(p => ({ id: p.id, name: p.name, club: p.team.club, on: !!p.res, rd: p.rd })), fx: R.fx ? R.fx.map(r => r.map(m => ({ h: m.h, a: m.a, s: m.s }))) : null, tb: R.fx ? table(R) : null }; all(R, 'lobby', s); };
const fixtures = ids => { const a = ids.slice(); if (a.length % 2) a.push(0); const n = a.length, out = []; for (let i = 0; i < n - 1; i++) { const r = []; for (let j = 0; j < n / 2; j++) { const x = a[j], y = a[n - 1 - j]; if (x && y) r.push(i % 2 ? { h: y, a: x } : { h: x, a: y }); } out.push(r); a.splice(1, 0, a.pop()); } return out; };
// nível "igual": leva a média do onze inicial para 75
const level = t => { const av = FP.avg(t.xi, p => FP.ovrAt(p, D.zone(p.slot.x, p.slot.y))), d = (75 - av) / 5, f = p => ({ ...p, a: Object.fromEntries(Object.entries(p.a).map(([k, v]) => [k, FP.clamp(v + d, 1, 20)])) }); return { ...t, xi: t.xi.map(f), bench: t.bench.map(f) }; };

function play(R) {
  const rd = R.fx[R.rd]; R.ph = 'live'; R.pl.forEach(p => p.rd = false); R.live = rd.map(m => {
    const P = [m.h, m.a].map(i => R.pl.find(p => p.id === i)); if (P.some(p => !p)) { m.s = P[0] ? [3, 0] : P[1] ? [0, 3] : [0, 0]; return null; } let n = 1; const T = P.map(p => { const t = JSON.parse(JSON.stringify(R.opt.lvl === 'igual' ? level(p.team) : p.team)); t.xi.concat(t.bench).forEach(q => q.id = n++); return t; });
    const weather = ['limpo', 'limpo', 'nublado', 'chuva', 'vento'][crypto.randomInt(5)], e = new FP.Match({ home: { name: T[0].club.name, ab: T[0].club.ab, tac: T[0].tac, xi: T[0].xi, bench: T[0].bench, crowd: .25 }, away: { name: T[1].club.name, ab: T[1].club.ab, tac: T[1].tac, xi: T[1].xi, bench: T[1].bench }, weather, seed: crypto.randomInt(2 ** 31) }); const K = { e, m, ev: 0, ids: P.map(p => p.id), acc: 0, kick: { T: T.map((t, i) => ({ ...t, who: P[i].name })), weather } }; P.forEach((p, i) => send(p, 'kick', { ...K.kick, me: i })); return K;
  }).filter(Boolean); lobby(R); const rate = 960 / (R.opt.dur * 60); let n = 0; clearInterval(R.iv);
  R.iv = setInterval(() => { n++; let left = 0; for (const K of R.live) { const { e } = K, W = R.pl.filter(p => K.ids.includes(p.id)); if (e.done) { if (!K.fin) { K.fin = true; K.m.s = e.score.slice(); } continue; } left++; e.T.forEach((T, i) => { const p = R.pl.find(q => q.id === K.ids[i]); T.auto = !p || !p.res; }); K.acc += .1 * (e.ph === 'goal' ? Math.min(rate, 1.6) : rate); while (K.acc >= FP.MDT && !e.done) { e.step(); K.acc -= FP.MDT; } const f = e.frame(); W.forEach(p => send(p, 'f', f)); if (n % 8 === 0 || e.done) { const i = { st: e.stats(), mom: e.mom, T: e.T.map(T => ({ subs: T.subs, cd: T.boost.cd || 0, tac: T.tac, on: T.on.map(p => [p.id, p.pos, p.g, p.yc, p.off ? 1 : 0, p.inj ? 1 : 0]) })) }; W.forEach(p => send(p, 'info', i)); } if (e.ev.length > K.ev) { const v = e.ev.slice(K.ev); K.ev = e.ev.length; W.forEach(p => send(p, 'ev', v)); } }
    if (!left) { clearInterval(R.iv); R.live.forEach(K => K.m.s = K.e.score.slice()); R.live = null; R.rd++; R.ph = R.rd >= R.fx.length ? 'end' : 'wait'; lobby(R); } }, 100);
}
const drop = (R, p) => { R.pl = R.pl.filter(q => q !== p); if (p.res) p.res.end(); if (!R.pl.length) { clearInterval(R.iv); ROOMS.delete(R.id); return; } if (R.host === p.id) R.host = R.pl[0].id; lobby(R); };
const CMD = {
  ready: (R, p) => { p.rd = !p.rd; lobby(R); }, leave: (R, p) => drop(R, p), bye: () => { },
  opt: (R, p, d) => { if (R.host !== p.id || R.ph !== 'lobby' || !d) return; if (['igual', 'real'].includes(d.lvl)) R.opt.lvl = d.lvl; if ([3, 5, 8].includes(+d.dur)) R.opt.dur = +d.dur; lobby(R); },
  start: (R, p) => { if (R.host !== p.id || R.ph === 'live' || R.pl.length < 2) return; if (R.ph !== 'wait') { R.fx = fixtures(R.pl.map(q => q.id)); R.rd = 0; } play(R); },
  chat: (R, p, d) => { const t = txt(d, 120), n = Date.now(); if (!t || n - (p.lc || 0) < 500) return; p.lc = n; all(R, 'chat', { n: p.name, t }); }, react: (R, p, d) => { const n = Date.now(); if (!RX[d] || n - (p.lc || 0) < 1500) return; p.lc = n; all(R, 'chat', { n: p.name, t: RX[d], x: 1 }); }
};
const inGame = (R, p) => { const K = (R.live || []).find(k => k.ids.includes(p.id)); return K && !K.e.done ? [K.e, K.ids.indexOf(p.id)] : null; };
Object.assign(CMD, {
  sub: (R, p, d) => { const g = inGame(R, p); if (g && d) g[0].sub(g[1], +d.o, +d.i); }, shout: (R, p, d) => { const g = inGame(R, p); if (g && ['bora', 'calma', 'press', 'bronca'].includes(d)) g[0].shout(g[1], d); },
  tac: (R, p, d) => { const g = inGame(R, p); if (!g || !d) return; const t = {}; for (const k in D.TAC) if (Number.isInteger(d[k]) && d[k] >= 0 && d[k] < D.TAC[k][1].length) t[k] = d[k]; g[0].setTac(g[1], t); },
  slots: (R, p, d) => { const g = inGame(R, p); if (!g || !Array.isArray(d)) return; g[0].setSlots(g[1], d.slice(0, 11).filter(s => s && Number.isFinite(s.x) && Number.isFinite(s.y)).map(s => ({ id: +s.id, x: FP.clamp(s.x, .03, .97), y: FP.clamp(s.y, .02, .95), r: String(s.r) }))); }
});

const server = http.createServer((q, s) => {
  let u; try { u = new URL(q.url, 'http://x'); } catch (e) { s.writeHead(400); return s.end(); } s.setHeader('Access-Control-Allow-Origin', '*'); s.setHeader('Access-Control-Allow-Headers', 'Content-Type'); s.setHeader('X-Content-Type-Options', 'nosniff'); const js = (c, o) => { s.writeHead(c, { 'Content-Type': 'application/json' }); s.end(JSON.stringify(o)); };
  if (q.method === 'OPTIONS') { s.writeHead(204); return s.end(); }
  if (u.pathname === '/api/stream') { const R = ROOMS.get(u.searchParams.get('room')), p = R && R.pl.find(x => x.tk === u.searchParams.get('token')); if (!p) return js(404, { error: 'Sala não encontrada' }); if (p.res) p.res.end(); s.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' }); p.res = s; clearTimeout(p.to); const K = (R.live || []).find(k => k.ids.includes(p.id) && !k.e.done); lobby(R); if (K) { send(p, 'kick', { ...K.kick, me: K.ids.indexOf(p.id) }); send(p, 'ev', K.e.ev.slice(0, K.ev)); } q.on('close', () => { if (p.res !== s) return; p.res = null; if (ROOMS.has(R.id)) { lobby(R); p.to = setTimeout(() => { if (!p.res && R.pl.includes(p)) drop(R, p); }, 90000); } }); return; }
  if (u.pathname.startsWith('/api/') && q.method === 'POST') {
    let b = '', big = false; q.on('data', c => { b += c; if (b.length > 90000) { big = true; q.destroy(); } }); q.on('end', () => {
      if (big) return; try {
        const d = JSON.parse(b); if (u.pathname === '/api/create' || u.pathname === '/api/join') { const team = O.clean(d.team), name = txt(d.name, 18) || 'Técnico', p = { id: rid().slice(0, 8), tk: rid(), name, team, rd: false, res: null }; let R; if (u.pathname === '/api/create') { if (ROOMS.size > 400) return js(503, { error: 'Servidor cheio, tente mais tarde' }); R = { id: code(), host: p.id, ph: 'lobby', opt: { lvl: 'igual', dur: 5 }, pl: [], born: Date.now() }; ROOMS.set(R.id, R); } else { R = ROOMS.get(String(d.room || '').toUpperCase()); if (!R) return js(404, { error: 'Não existe sala com esse código' }); if (R.ph !== 'lobby' && R.ph !== 'end') return js(409, { error: 'A competição dessa sala já começou' }); if (R.pl.length >= 8) return js(409, { error: 'Sala cheia' }); } R.pl.push(p); p.to = setTimeout(() => { if (!p.res && R.pl.includes(p)) drop(R, p); }, 30000); lobby(R); return js(200, { room: R.id, token: p.tk, id: p.id }); }
        if (u.pathname === '/api/cmd') { const R = ROOMS.get(d.room), p = R && R.pl.find(x => x.tk === d.token); if (!p) return js(404, { error: 'Você não está mais nessa sala' }); if (Object.hasOwn(CMD, d.k)) CMD[d.k](R, p, d.d); return js(200, { ok: 1 }); } js(404, { error: 'Rota desconhecida' });
      } catch (e) { js(400, { error: 'Pedido inválido' }); } }); return;
  }
  const f = u.pathname === '/' ? '/index.html' : u.pathname; if (!OPEN.test(f)) { s.writeHead(404); return s.end('Não encontrado'); } fs.readFile(path.join(__dirname, f), (e, d) => { if (e) { s.writeHead(404); return s.end('Não encontrado'); } s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); s.end(d); });
});
process.on('uncaughtException', e => console.error('Erro:', e.message));
setInterval(() => ROOMS.forEach(R => R.pl.forEach(p => p.res && p.res.write(': oi\n\n'))), 20000).unref();
server.listen(PORT, () => { console.log(`\n  Fala, Professor! está no ar\n\n  Neste computador:  http://localhost:${PORT}`); for (const a of Object.values(require('os').networkInterfaces()).flat()) if (a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254')) console.log(`  Na mesma rede:     http://${a.address}:${PORT}`); console.log('\n  Feche esta janela para desligar.\n'); });
