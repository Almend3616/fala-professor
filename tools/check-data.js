// Confere a integridade dos dados (siglas únicas, rivalidades, formações x funções)
require('../js/util.js'); require('../js/data.js'); require('../js/reais.js');
const D = FP.D, seen = {}; let bad = 0; const err = (...a) => { bad++; console.log('ERRO', ...a); };
[...D.LEAGUES.flatMap(l => l.clubs), ...D.EXTRA].forEach(c => { if (seen[c.ab]) err('sigla repetida', c.ab); seen[c.ab] = 1; if (!c.cap || !c.rep || !D.PAT.includes(c.pat)) err(c); });
for (const ab in D.REAL) { if (!seen[ab]) err('elenco sem clube', ab); D.REAL[ab].p.forEach(p => { if (!D.POS.includes(p.pos) || !D.NAT[p.nat] || p.alt.some(x => !D.POS.includes(x)) || !(p.o >= 28 && p.o <= 95) || p.pa < p.o || p.b.length !== 3 || p.b.some(isNaN)) err(ab, p); }); }
for (const ab in seen) if (!D.REAL[ab]) err('clube sem elenco', ab);
D.RIVALS.flat().forEach(r => seen[r] || err('rival inexistente', r));
for (const f in D.FORM) { if (D.FORM[f].length !== 11) err(f, 'sem 11'); D.FORM[f].forEach(s => { const z = D.zone(s[0], s[1]); if (!D.rolesFor(z)[s[2]]) err(f, z, s[2]); }); }
console.log(Object.keys(seen).length, 'clubes,', D.LEAGUES.map(l => l.id + ':' + l.clubs.length).join(' '), bad ? bad + ' erros' : 'ok');
