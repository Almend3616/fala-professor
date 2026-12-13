// Joga N temporadas completas sem interface para validar calendário, finanças e mercado
['util', 'data', 'reais', 'gen', 'engine','lance', 'game', 'story'].forEach(f => require('../js/' + f + '.js'));
const X = FP.X, D = FP.D, N = +process.argv[2] || 2, start = process.argv[3] || 'CAP';
const id = X.worldClubs().find(w => w.c.ab === start).o.id; let t0 = Date.now();
const g = X.newGame({ coach: 'Teste', club: id, seed: 12345 }); console.log('mundo em', Date.now() - t0, 'ms;', Object.keys(g.P).length, 'jogadores; json', (JSON.stringify(g).length / 1e6).toFixed(2), 'MB');
let eng = 0, gl = [0, 0, 0], stops = {};
for (let s = 0; s < N; s++) {
  t0 = Date.now(); const y = g.y; let guard = 0, c0 = X.me().cash;
  while (g.y === y && guard++ < 500) {
    if (g.spons === null && g.sponsOpt) { g.spons = g.sponsOpt[0]; g.sponsOpt = null; }
    if (g.ev) FP.Story.answer(0); const m = X.myMatch(); if (m) { X.pickBest(m.c); const u = X.startMatch(); X.simOthers(m); u.e.runAll(true); X.endMatch(m, u.e); gl[0]++; gl[1] += u.e.score[0] + u.e.score[1]; }
    const r = X.advance(); stops[r] = (stops[r] || 0) + 1; if (g.out) { console.log('demitido dia', FP.date.full(g.day)); X.takeClub(g.jobs[0]); console.log(' -> novo clube', X.me().name); }
    for (const o of g.offers.slice()) if (Math.random() < .1 && !o.loan) { const p = g.P[o.p]; if (p && X.me().sq.length > 22) X.move(p, o.c, o.fee); }
  }
  const rev = g.rev; console.log(`\n== ${y} em ${((Date.now() - t0) / 1000).toFixed(1)}s | ${X.me().name} terminou em ${rev.pos}º na ${rev.lg} | caixa ${FP.money(c0)} -> ${FP.money(X.me().cash)} | elenco ${X.me().sq.length} | moral ${FP.avg(X.sq(g.me), p => p.mor) | 0} | fans ${X.me().fans | 0} board ${X.me().board | 0}`);
  console.log(rev.champs.map(h => `${h.n}: ${X.C(h.w).name}${h.sc ? ` (${h.sc[2]} ${h.sc[1]})` : ''}`).join(' | ')); console.log('rebaixados', rev.dn.map(i => X.C(i).ab).join(), 'subiram', rev.up.map(i => X.C(i).ab).join()); console.log('objetivos', rev.obj.map(o => (o.ok ? '✔ ' : '✘ ') + o.t).join('; '));
  const f = {}; for (const k in g.fin) if (k.startsWith(y)) for (const c in g.fin[k]) f[c] = (f[c] || 0) + g.fin[k][c]; console.log(Object.entries(f).map(([k, v]) => k + ' ' + FP.money(v)).join(' | ')); const bad = Object.values(g.clubs).filter(c => c.sq.length < 18 || c.sq.length > 34 || c.sq.some(i => !g.P[i] || g.P[i].c !== c.id)); if (bad.length) console.log('ELENCO INCONSISTENTE', bad.map(c => c.ab + c.sq.length)); console.log('média geral por liga', D.LEAGUES.map(l => l.id + ' ' + FP.avg(Object.values(g.P).filter(p => X.C(p.c) && X.C(p.c).lg === l.id), p => p.ovr).toFixed(1)).join(' ')); console.log('json', (JSON.stringify(g).length / 1e6).toFixed(2), 'MB', stops);
}
console.log('gols por jogo meu', (gl[1] / gl[0]).toFixed(2));
