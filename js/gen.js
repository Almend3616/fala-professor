/* Geração de jogadores, clubes e elencos */
(function (root) {
  const FP = root.FP, D = FP.D, clamp = FP.clamp;
  const Gen = FP.Gen = {};
  const WS = {}; for (const p of D.POS) WS[p] = FP.sum(Object.values(D.W[p]));

  // nota geral (1-99) de um jogador numa posição, só por atributos
  FP.ovrAt = (p, pos) => { const w = D.W[pos]; let s = 0; for (const k in w) s += w[k] * p.a[k]; return s / WS[pos] * 5; };
  FP.fam = (p, pos) => p.pos === pos ? 1 : p.alt.includes(pos) ? .97 : (pos === 'GOL' || p.pos === 'GOL') ? .35 : D.NEAR[p.pos].includes(pos) ? .9 : .78;
  FP.effAt = (p, pos) => FP.ovrAt(p, pos) * FP.fam(p, pos);
  FP.reOvr = p => p.ovr = Math.round(FP.ovrAt(p, p.pos));
  FP.age = (p, day) => Math.floor((day - p.b) / 365.25);
  FP.value = (p, day) => {
    const age = FP.age(p, day); let v = .5e6 * Math.exp((p.ovr - 50) * .163);
    const gap = Math.max(0, p.pa - p.ovr);
    if (age <= 23) v *= 1 + gap * .075 * (24 - age) / 6; else if (age >= 30) v *= Math.pow(.8, age - 29);
    if (p.pos === 'GOL') v *= age >= 30 ? .95 : .75;
    const yrs = p.end - FP.date.y(day); if (yrs <= 0) v *= .55; else if (yrs === 1) v *= .8;
    return FP.round2(Math.max(2e4, v * (.9 + (p.f || 60) / 600)));
  };
  FP.wageFor = (ovr, r) => FP.round2(9500 * Math.exp((ovr - 50) * .134) * (r ? r.f(.85, 1.2) : 1));

  const ORIG = {
    BRA: { BRA: 90, ARG: 4, URU: 2, COL: 2, PAR: 2 }, ARG: { ARG: 88, URU: 5, PAR: 4, COL: 3 }, ING: { ING: 45, FRA: 9, BRA: 8, ESP: 6, POR: 5, HOL: 7, NIG: 6, SEN: 5, ARG: 5, ALE: 4 },
    ESP: { ESP: 62, ARG: 8, BRA: 7, FRA: 7, POR: 4, URU: 4, SEN: 3, NIG: 3, COL: 2 }, ITA: { ITA: 55, ARG: 9, FRA: 7, BRA: 6, ESP: 4, SEN: 4, NIG: 4, HOL: 4, ALE: 3, URU: 4 },
    ALE: { ALE: 58, FRA: 9, HOL: 7, JAP: 6, BRA: 4, SEN: 4, NIG: 4, ESP: 4, POR: 4 }, POR: { POR: 55, BRA: 24, ARG: 4, ESP: 4, NIG: 3, SEN: 4, FRA: 4, COL: 2 }
  };
  const pickNat = (r, nat) => { const o = ORIG[nat] || { [nat]: 92, ARG: 4, BRA: 4 }; return r.w(Object.keys(o), k => o[k]); };

  Gen.name = (r, nat) => {
    const N = D.NAMES[nat] || D.NAMES.BRA; const f = r.pick(N[0]), l = r.pick(N[1]);
    if (nat === 'BRA') {
      const t = r.next();
      if (t < .13) { const k = r.pick(D.NICK); return { full: f + ' ' + l, nm: k }; }
      if (t < .4) { const l2 = r.pick(N[1]); return { full: f + ' ' + l + ' ' + l2, nm: f + ' ' + l2 }; }
      if (t < .52) { const f2 = r.pick(N[0]); if (f2 !== f) return { full: f + ' ' + f2 + ' ' + l, nm: f + ' ' + f2 }; }
    }
    return { full: f + ' ' + l, nm: f + ' ' + l };
  };
  FP.sn = p => { const a = p.nm.split(' '); return a.length < 2 ? p.nm : p.nat === 'BRA' ? (a[0].length + a[1].length < 13 ? p.nm : a[0][0] + '. ' + a.slice(1).join(' ')) : a.slice(1).join(' '); };

  const HGT = { GOL: 189, ZAG: 187, LD: 176, LE: 176, VOL: 181, MC: 178, MEI: 175, PD: 174, PE: 174, ATA: 182 };
  const GOOD = ['decisivo', 'profissional', 'garcom', 'lider', 'raiz', 'cobrador', 'foguete', 'muralha', 'ferro']; // a pessoas reais só atribuímos características positivas
  Gen.player = (r, o) => {
    // o: {id, pos, ovr, age, nat, day, pa}
    const n = Gen.name(r, o.nat), pos = o.pos, w = D.W[pos], T = o.ovr / 5, a = {};
    const gk = pos === 'GOL';
    for (const k of D.AK) {
      let v; const isG = D.GROUPS.Goleiro.includes(k);
      if (isG) v = gk ? T + r.g(0, 1.4) : r.f(1, 3);
      else if (gk && !w[k]) v = D.GROUPS['Mental'].includes(k) || D.GROUPS['Físico'].includes(k) ? T * .7 + r.g(0, 2) : T * .25 + r.f(1, 4);
      else if (w[k]) v = T + r.g((w[k] - 2) * .35, 1.7);
      else v = T * .68 + r.g(0, 2.2);
      a[k] = clamp(v, 1, 20);
    }
    if (o.age < 20) { a.for -= 1.2; a.com -= 1; } if (o.age > 31 && !gk) { a.vel -= 1.6; a.ace -= 1.6; a.com += 1; a.pos += 1; a.lid += 2; }
    const tr = []; const TK = o.real ? GOOD : Object.keys(D.TRAITS); if (r.chance(.5)) tr.push(r.pick(TK)); if (r.chance(.14)) { const t = r.pick(TK); if (!tr.includes(t)) tr.push(t); }
    if (tr.includes('foguete')) { a.vel += 2.5; a.ace += 2.5; } if (tr.includes('cobrador')) a.bpa += 5; if (tr.includes('lider')) a.lid += 5; if (tr.includes('muralha')) a.for += 2; if (tr.includes('esquentado')) a.agr += 4;
    for (const k of D.AK) a[k] = clamp(a[k], 1, 20);
    const p = { id: o.id, nm: n.nm, full: n.full, nat: o.nat, pos, alt: [], a, b: o.day - Math.floor((o.age + r.f(0, .99)) * 365.25) };
    // corrige para bater a nota alvo
    for (let i = 0; i < 4; i++) { const d = (o.ovr - FP.ovrAt(p, pos)) / 5; if (Math.abs(d) < .05) break; for (const k in w) a[k] = clamp(a[k] + d, 1, 20); }
    for (const k of D.AK) a[k] = Math.round(a[k] * 10) / 10;
    for (const q of D.NEAR[pos]) if (r.chance(pos === 'PD' || pos === 'PE' ? .5 : .24) && p.alt.length < 2) p.alt.push(q);
    p.foot = pos === 'LE' ? (r.chance(.9) ? 'E' : 'D') : pos === 'PE' ? (r.chance(.4) ? 'E' : 'D') : r.chance(.2) ? 'E' : 'D';
    p.h = Math.round(clamp(r.g(HGT[pos], 5), 162, 203));
    FP.reOvr(p);
    p.pa = clamp(Math.round(o.pa || (o.age < 24 ? p.ovr + Math.abs(r.g(0, 1)) * (25 - o.age) * 1.7 : p.ovr + r.f(0, 2))), p.ovr, 96);
    p.tr = tr; p.mor = r.i(58, 82); p.con = r.i(90, 100); p.sh = r.i(50, 75); p.f = 60;
    p.w = FP.round2(FP.wageFor(p.ovr, r) * (tr.includes('mercenario') ? 1.25 : 1)); p.end = FP.date.y(o.day) + r.w([0, 1, 2, 3], x => [2, 4, 4, 2][x]);
    p.s = {}; p.car = [];
    return p;
  };

  Gen.COMP = ['GOL', 'GOL', 'ZAG', 'ZAG', 'ZAG', 'ZAG', 'LD', 'LD', 'LE', 'LE', 'VOL', 'VOL', 'VOL', 'MC', 'MC', 'MC', 'MEI', 'MEI', 'PD', 'PD', 'PE', 'PE', 'ATA', 'ATA', 'ATA'];
  FP.repOvr = rep => rep * .86 + 6;
  Gen.age = (r, i) => i % 5 === 4 ? r.i(17, 20) : clamp(Math.round(r.g(26, 4)), 19, 37);

  Gen.club = (r, c, o) => {
    const W = FP.wageFor(FP.repOvr(c.rep) - 3) * 25;
    const st = () => clamp(Math.round(c.rep / 10.5 + r.g(-.6, .8)), 1, 10);
    const styles = Object.keys(D.STYLES);
    return {
      id: o.id, name: c.name, ab: c.ab, city: c.city, c1: c.c1, c2: c.c2, pat: c.pat, rep: c.rep, rep0: c.rep, stad: c.stad, cap: c.cap, mas: c.mas, nat: o.nat, lg: o.lg,
      cash: FP.round2(W * r.f(2.5, 5)), tkt: Math.round((18 + Math.pow(Math.max(0, c.rep - 40), 1.25) * .75) / 5) * 5,
      fac: { tra: st(), aca: st(), med: st(), gra: st(), loj: st() }, staff: {}, fans: 60, board: 60,
      coach: (D.REAL && D.REAL[c.ab] && D.REAL[c.ab].coach) || r.pick(D.COACHF) + ' ' + r.pick(D.NAMES.BRA[1]), form: r.w(Object.keys(D.FORM), f => ({ '4-3-3': 5, '4-2-3-1': 5, '4-4-2': 4, '3-5-2': 2, '4-1-4-1': 2, '4-2-4': .4 }[f] || 1)),
      style: r.pick(styles), tac: null, xi: null, bench: null, riv: [], tro: [], blt: { in: 0, out: 0 }, sq: []
    };
  };
  /* jogador real: os dados vêm de js/reais.js e os atributos são estimados a partir da força */
  Gen.real = (q, ab, day, id) => {
    const r = new FP.RNG(FP.hash(ab + q.nm + q.b.join('')) || 1), b = FP.date.of(q.b[0], q.b[1], q.b[2]);
    const p = Gen.player(r, { id, pos: q.pos, ovr: q.o, pa: Math.max(q.pa, q.o), age: FP.age({ b }, day), nat: q.nat, day, real: 1 });
    p.nm = q.nm; p.full = q.full; p.b = b; p.rl = 1; p.alt = q.alt.concat(p.alt.filter(x => !q.alt.includes(x))).slice(0, 2); if (q.h) p.h = q.h; if (q.foot) p.foot = q.foot; if (q.n) p.n = q.n;
    if (q.end) p.end = q.end; return p;
  };
  const fill = (out, T, r, club, day, nid) => {
    const cnt = ps => out.filter(p => ps.includes(p.pos) || p.alt.some(x => ps.includes(x))).length, add = pos => out.push(Gen.player(r, { id: nid(), pos, ovr: clamp(T + r.g(-4, 2), 28, 80), age: Gen.age(r, out.length), nat: r.chance(.95) ? club.nat : pickNat(r, club.nat), day }));
    [[['GOL'], 2], [['ZAG'], 3], [['LD'], 1], [['LE'], 1], [['VOL', 'MC'], 4], [['VOL', 'MC', 'MEI'], 6], [['ATA'], 1], [['PD', 'PE', 'ATA'], 4]].forEach(([ps, n]) => { while (cnt(ps) < n) add(r.pick(ps)); });
    const X = ['ZAG', 'LE', 'LD', 'MC', 'ATA', 'VOL', 'PD', 'PE']; let i = 0; while (out.length < 21) add(X[i++ % X.length]);
  };
  Gen.squad = (r, club, day, nid, rep) => {
    const real = !rep && D.REAL && D.REAL[club.ab];
    if (real && real.p.length) { const l = real.p.map(q => Gen.real(q, club.ab, day, nid())); fill(l, FP.repOvr(club.rep), r, club, day, nid); Gen.numbers(l); return l; }
    const T = FP.repOvr(rep || club.rep), seen = {}, out = [];
    Gen.COMP.forEach((pos, i) => {
      const k = seen[pos] = (seen[pos] || 0) + 1, first = k <= ({ ZAG: 2, ATA: 1, VOL: 1, MC: 2, MEI: 1 }[pos] || 1);
      const age = first ? clamp(Math.round(r.g(27, 3.4)), 19, 36) : Gen.age(r, i);
      const ov = clamp(T + r.g(first ? 1.5 : -4, 2.6) - (age < 20 ? 6 : 0), 28, 93);
      out.push(Gen.player(r, { id: nid(), pos, ovr: ov, age, nat: pickNat(r, club.nat), day }));
    });
    Gen.numbers(out);
    return out;
  };
  Gen.pickNat = pickNat;
  const PREF = { GOL: [1, 12, 22], ZAG: [3, 4, 13, 14, 33], LD: [2, 23], LE: [6, 16], VOL: [5, 15, 25], MC: [8, 18, 28], MEI: [10, 20, 30], PD: [7, 17, 27], PE: [11, 21, 31], ATA: [9, 19, 29, 99] };
  Gen.numbers = list => {
    const used = new Set(list.map(p => p.n).filter(Boolean));
    list.slice().sort(FP.by(p => p.ovr, 1)).forEach(p => { if (p.n) return; let n = PREF[p.pos].find(x => !used.has(x)); if (!n) { n = 34; while (used.has(n)) n++; } p.n = n; used.add(n); });
  };

  /* ---------- escalação automática ---------- */
  // avalia quem rende mais agora: nota na posição x condição x moral
  FP.ready = (p, pos) => FP.effAt(p, pos) * (.72 + .28 * Math.min(1, p.con / 92)) * (.95 + p.mor / 2000) * (.97 + p.sh / 3300);
  FP.autoXI = (players, form, ok, lim) => {
    const slots = D.FORM[form].map(s => ({ x: s[0], y: s[1], r: s[2], pos: D.zone(s[0], s[1]) }));
    const av = players.filter(p => !ok || ok(p)); const used = new Set(), xi = Array(11).fill(null);
    // gulosa por escassez: pega sempre o melhor par vaga-jogador
    const pairs = []; slots.forEach((s, i) => av.forEach(p => pairs.push([i, p, FP.ready(p, s.pos) + (s.pos === 'GOL' ? 100 : 0)])));
    pairs.sort((a, b) => b[2] - a[2]);
    let nf = 0; const cabe = p => !lim || !lim.f(p) || nf < lim.n; // lim: estrangeiros na súmula
    for (const [i, p] of pairs) if (!xi[i] && !used.has(p.id) && cabe(p)) { xi[i] = p.id; used.add(p.id); if (lim && lim.f(p)) nf++; }
    return { xi, slots, bench: FP.autoBench(av, used, lim) };
  };
  FP.autoBench = (av, used, lim) => {
    let nf = lim ? av.filter(p => used.has(p.id) && lim.f(p)).length : 0;
    const rest = av.filter(p => !used.has(p.id)).sort((a, b) => FP.ready(b, b.pos) - FP.ready(a, a.pos)); const b = [];
    const take = f => { const p = rest.find(q => !b.includes(q) && f(q) && (!lim || !lim.f(q) || nf < lim.n)); if (p) { b.push(p); if (lim && lim.f(p)) nf++; } };
    take(p => p.pos === 'GOL'); take(p => p.pos === 'ZAG'); take(p => D.LINE[p.pos] === 1); take(p => D.LINE[p.pos] === 2); take(p => D.LINE[p.pos] === 2); take(p => D.LINE[p.pos] === 3); take(p => p.pos === 'ATA');
    while (b.length < 12) { const n = b.length; take(p => p.pos !== 'GOL'); if (b.length === n) break; }
    return b.slice(0, 12).map(p => p.id);
  };

  /* ---------- uniformes: evita conflito de cores ---------- */
  FP.kits = (h, a) => {
    const K = (c, c2, pat) => ({ c, c2, pat, n: FP.col.on(pat === 'liso' || pat === 'mangas' || pat === 'ombro' || pat === 'faixa' || pat === 'banda' ? c : FP.col.mix(c, c2, .5)) });
    const main = t => { const m = t.pat === 'listras' || t.pat === 'faixas' || t.pat === 'xadrez' || t.pat === 'metade'; return m ? FP.col.mix(t.c1, t.c2, .4) : t.c1; };
    const hk = K(h.c1, h.c2, h.pat); let opts = [K(a.c1, a.c2, a.pat), K(a.c2, a.c1, 'liso'), K('#ffffff', a.c1, 'ombro'), K('#1b1f2a', a.c1 === '#111111' ? a.c2 : a.c1, 'ombro'), K('#f2d21b', a.c1, 'ombro')];
    const d = k => Math.min(FP.col.dist(main(h), k.c), FP.col.dist(h.c1, k.c)); const good = opts.find(k => d(k) > 150) || opts.sort((x, y) => d(y) - d(x))[0];
    return [hk, good];
  };
  if (typeof module !== 'undefined') module.exports = FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
