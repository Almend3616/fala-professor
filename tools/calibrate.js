// Mede médias do motor 2D: gols, chutes, posse, passes, faltas; e o peso da diferença de força
['util', 'data', 'reais', 'gen', 'engine'].forEach(f => require('../js/' + f + '.js'));
const D = FP.D, r = new FP.RNG(+process.argv[3] || 7), N = +process.argv[2] || 40; let nid = 1;
const mk = (rep, style, form) => { const c = FP.Gen.club(r, { ...D.LEAGUES[0].clubs[0], rep }, { id: 1, nat: 'BRA', lg: 'x' }); const sq = FP.Gen.squad(r, c, 0, () => nid++); form = form || c.form; const a = FP.autoXI(sq, form), g = i => sq.find(p => p.id === i); return { name: 'T' + rep, ab: 'T', tac: { ...D.STYLES[style || r.pick(Object.keys(D.STYLES))] }, auto: true, xi: a.xi.map((id, i) => FP.mSpec(g(id), { x: a.slots[i].x, y: a.slots[i].y }, a.slots[i].r, 1)), bench: a.bench.map(id => FP.mSpec(g(id), null, null, 1)) }; };
const run = (f, n, lab) => {
  const A = {}; const add = (k, v) => A[k] = (A[k] || 0) + v / n; let w = [0, 0, 0]; const t0 = Date.now(); const res = {};
  for (let i = 0; i < n; i++) { const m = new FP.Match({ ...f(), seed: i + 99 }).runAll(); const s = m.stats(); w[m.score[0] > m.score[1] ? 0 : m.score[0] < m.score[1] ? 2 : 1]++; res[m.score.join('-')] = (res[m.score.join('-')] || 0) + 1; add('gols', m.score[0] + m.score[1]); add('golsH', m.score[0]); add('posH', s[0].pos); for (const k of ['sh', 'so', 'xg', 'co', 'fo', 'of', 'yc', 'rc', 'ps', 'tk', 'sv']) add(k, s[0][k] + s[1][k]); add('pass%', (s[0].pk + s[1].pk) / (s[0].ps + s[1].ps) * 100); add('pen', m.ev.filter(e => e.k === 'pen').length); add('cruz', m.ev.filter(e => e.k === 'cross').length); add('cab', m.ev.filter(e => e.k === 'shot' && e.head).length); const all = m.T[0].on.concat(m.T[1].on); add('en', FP.avg(all.filter(p => p.m0 === 0), p => p.en)); add('rt', FP.avg(all, p => p.rt)); }
  for (const k in A) A[k] = +A[k].toFixed(2); console.log(lab, 'V/E/D', w.join('/'), ((Date.now() - t0) / n | 0) + 'ms', JSON.stringify(A)); if (process.argv[4]) console.log(res);
};
run(() => ({ home: mk(75), away: mk(75) }), N, '75x75');
run(() => ({ home: mk(85), away: mk(70) }), N, '85x70');
run(() => ({ home: mk(45), away: mk(45) }), N, '45x45');
if (process.argv[5]) for (const s in D.STYLES) run(() => ({ home: mk(75, s), away: mk(75) }), N, s);
