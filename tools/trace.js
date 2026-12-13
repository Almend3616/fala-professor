// Diagnóstico: tempo por fase e escolhas do portador da bola
['util', 'data', 'reais', 'gen', 'engine'].forEach(f => require('../js/' + f + '.js'));
const D = FP.D, r = new FP.RNG(5); let nid = 1;
const mk = rep => { const c = FP.Gen.club(r, { ...D.LEAGUES[0].clubs[0], rep }, { id: 1, nat: 'BRA', lg: 'x' }); const sq = FP.Gen.squad(r, c, 0, () => nid++), a = FP.autoXI(sq, '4-3-3'), g = i => sq.find(p => p.id === i); return { name: 'T', ab: 'T', tac: D.defaultTac(), auto: true, xi: a.xi.map((id, i) => FP.mSpec(g(id), { x: a.slots[i].x, y: a.slots[i].y }, a.slots[i].r, 1)), bench: [] }; };
const m = new FP.Match({ home: mk(75), away: mk(75), seed: 3 }); const ph = {}, zone = {}, dk = {}; let free = 0, own = 0, act = {};
for (const f of ['shoot', 'cross', 'doPass', 'clear', 'decide', 'take', 'header', 'loft']) { const o = m[f]; m[f] = function (...a) { act[f] = (act[f] || 0) + 1; return o.apply(this, a); }; }
while (!m.done) { m.step(); ph[m.ph] = (ph[m.ph] || 0) + .1; if (m.ph === 'dead') dk[m.dead.k] = (dk[m.dead.k] || 0) + .1; if (m.ph === 'play') { if (m.ball.own) { own += .1; const z = m.ball.own.pos; zone[z] = (zone[z] || 0) + .1; } else free += .1; } }
const R = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v)])); console.log(R(ph), 'bola parada', R(dk), 'com dono', own | 0, 'solta', free | 0); console.log('posse por posição', R(zone), act);
