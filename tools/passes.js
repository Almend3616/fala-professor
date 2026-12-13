// Diagnóstico de passes: motivo das perdas por distância e tipo
['util', 'data', 'reais', 'gen', 'engine'].forEach(f => require('../js/' + f + '.js'));
const D = FP.D, r = new FP.RNG(5); let nid = 1; const C = {};
const mk = rep => { const c = FP.Gen.club(r, { ...D.LEAGUES[0].clubs[0], rep }, { id: 1, nat: 'BRA', lg: 'x' }); const sq = FP.Gen.squad(r, c, 0, () => nid++), a = FP.autoXI(sq, '4-3-3'), g = i => sq.find(p => p.id === i); return { name: 'T', ab: 'T', tac: D.defaultTac(), auto: true, xi: a.xi.map((id, i) => FP.mSpec(g(id), { x: a.slots[i].x, y: a.slots[i].y }, a.slots[i].r, 1)), bench: [] }; };
for (let s = 0; s < 10; s++) {
  const m = new FP.Match({ home: mk(75), away: mk(75), seed: s }); let cur = null; const end = w => { if (cur) { const k = cur.ty + ' ' + w; C[k] = (C[k] || 0) + 1; } cur = null; };
  const dp = m.doPass; m.doPass = function (p, o, k) { end('substituído'); const z = (o.ground ? 'rasteiro' : 'alto') + (o.thr ? ' enfiado' : '') + (o.d > 18 ? ' longo' : ' curto'); C['pr ' + z] = (C['pr ' + z] || 0) + o.pr; C['n ' + z] = (C['n ' + z] || 0) + 1; dp.call(this, p, o, k); cur = { ty: z, t: p.t, to: o.q }; };
  const tk = m.take; m.take = function (p) { end(p.t === (cur || {}).t ? (p === cur.to ? 'certo' : 'outro colega') : 'interceptado ' + (m.tick - 0 ? '' : '')); tk.call(this, p); };
  const sd = m.setDead; m.setDead = function (k, ...a) { end('parou ' + k); sd.call(this, k, ...a); }; const hd = m.header; m.header = function (p) { end('cabeça ' + (p.t === (cur || {}).t)); hd.call(this, p); };
  while (!m.done) m.step();
}
for (const k of Object.keys(C).sort()) console.log(k, +C[k].toFixed(0));
