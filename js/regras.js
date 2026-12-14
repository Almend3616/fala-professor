/* Regulamentos: janelas, inscrição em cada campeonato, visto de trabalho e perfil de contratação dos clubes.
   Carrega depois de game.js. Cada regulamento diz de onde veio a regra em "f":
   of = texto oficial lido; im = imprensa; ad = adaptação deste jogo. */
(function (root) {
  const FP = root.FP, D = FP.D, X = FP.X, clamp = FP.clamp, dt = FP.date, set = s => new Set(s.split(' '));
  const G = () => FP.G, C = id => X.C(id), P = id => X.P(id), INF = 999, born = p => dt.y(p.b), at = (a, y) => a[clamp(y - 2027, 0, a.length - 1)];

  /* ================= países e passaportes ================= */
  const UE = set('ESP POR BEL DIN CRO ITA HOL FRA SUE SUI ALE AUT POL HUN GRE IRL NOR ISL SVN BUL TCH SVK FIN ROM LTU LUX CHP LET ETN GLP MTQ');
  const ACP = set('SEN NIG CMF GAN CAM MLI GUI GNB ANG CPV RDC GAM BFA TOG MOC HAI MTN ZAM JAM DOM GAB QUE GEQ BNI SLE CAF CGO COM SUR'); // na Espanha entram como comunitários
  const UK = set('ING ESC GAL IRN'), SUL = set('BRA ARG URU PAR CHI COL EQU PER BOL VEN'), IBERO = set('BRA ARG URU PAR CHI COL EQU PER BOL VEN MEX CRC PAN HON DOM POR FIL GEQ'), LUSO = set('POR ANG CPV GNB MOC');
  const EUR = set('ING ESP ITA ALE POR'), nats = p => p.nz ? [p.nat, ...p.nz] : [p.nat], has = (p, n) => p.nat === n || !!p.nz && p.nz.includes(n);
  X.isEU = p => nats(p).some(n => n === 'UE' || UE.has(n)); X.isFor = (p, nat) => !has(p, nat);
  // ocupa vaga de estrangeiro no contrato? Cada país conta de um jeito
  const extra = (p, nat) => nat === 'ESP' ? !X.isEU(p) && !nats(p).some(n => ACP.has(n)) : X.isFor(p, nat);
  // formado no país: sem esse dado na base, vale a nacionalidade, a base do clube ou o ajuste inicial (fc)
  X.local = (p, nat) => p.fc === nat || has(p, nat) || (nat === 'ING' && p.nat === 'GAL') || !!(p.base && C(p.base) && C(p.base).nat === nat);

  /* ================= janelas: [mês, dia, mês, dia] ================= */
  const eu = [[1, 1, 2, 1], [7, 1, 8, 31]];
  D.WIN = { BRA: [[1, 4, 3, 2], [7, 19, 9, 10]], ARG: [[1, 1, 1, 27], [5, 26, 7, 21]], ING: [[1, 1, 2, 1], [6, 15, 8, 31]], ESP: eu, ITA: eu, ALE: eu, POR: eu };
  const md = (m, d) => m * 100 + d, today = d => md(dt.m(d), dt.d(d)), myNat = () => X.me().nat;
  X.window = (d, nat) => { const t = today(d === undefined ? G().day : d); return (D.WIN[nat || myNat()] || D.WIN.BRA).some(w => t >= md(w[0], w[1]) && t <= md(w[2], w[3])); };
  const dm = (m, d) => d + ' de ' + ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][m - 1];
  X.winTxt = nat => D.WIN[nat || myNat()].map(w => `${dm(w[0], w[1])} a ${dm(w[2], w[3])}`).join(' e '); X.winNext = nat => { const t = today(G().day), w = D.WIN[nat || myNat()], n = w.find(x => md(x[0], x[1]) > t) || w[0]; return dm(n[0], n[1]); };
  X.winEnd = nat => { const t = today(G().day), w = D.WIN[nat || myNat()].find(x => t >= md(x[0], x[1]) && t <= md(x[2], x[3])); return w ? dm(w[2], w[3]) : ''; };

  /* ================= regulamento de cada campeonato =================
     max: vagas na lista principal; livre: nascido há até N anos não ocupa vaga; fmax: teto da lista de jovens
     nl: máximo na lista de não formados no país; ext: teto de estrangeiros (contrato); sum: estrangeiros por súmula
     clubs: clubes por edição; de: [vindos de rivais da mesma competição, do mesmo rival]; prazo: quando a inscrição está aberta */
  const A30 = [30, 29, 27, 25], B20 = [20, 21, 23, 25], SUM = [8, 7, 6, 5], bra = (n, c) => ({ max: y => at(A30, y), livre: 23, fmax: y => at(B20, y), sum: y => at(SUM, y), clubs: 2, de: [5, 3], prazo: 'set', f: c, n });
  D.REG = {
    BRA1: bra(y => [`Lista A com ${at(A30, y)} vagas livres e Lista B com ${at(B20, y)} só para sub-23`, `Até ${at(SUM, y)} estrangeiros na súmula; o número cai a cada ano até chegar a 5 em 2030`, 'Pode trocar de clube em qualquer rodada, mas só defende dois clubes na mesma edição', 'Até 5 reforços que já jogaram a Série A do ano por outro clube, no máximo 3 do mesmo', 'Novos inscritos até o fim da segunda janela, 10 de setembro'], 'im'),
    BRA2: bra(y => [`Lista A com ${at(A30, y)} vagas e Lista B com ${at(B20, y)} para sub-23, como na Série A`, `Até ${at(SUM, y)} estrangeiros na súmula`, 'Só defende dois clubes na mesma edição', 'Novos inscritos até 10 de setembro'], 'im'),
    BRA3: bra(y => [`Lista A com ${at(A30, y)} vagas e Lista B com ${at(B20, y)} para sub-23 (o jogo estende a regra da Série A)`, `Até ${at(SUM, y)} estrangeiros na súmula`, 'Só defende dois clubes na mesma edição', 'Novos inscritos até 10 de setembro'], 'ad'),
    CBR: { sum: y => at(SUM, y), clubs: 2, de: [3, 3], prazo: 'qua', f: 'im', n: y => ['Basta ter contrato registrado: não há lista fechada', `Até ${at(SUM, y)} estrangeiros na súmula`, 'Quem já jogou por outro clube só pode atuar se trocou antes das oitavas', 'Até 3 reforços nessa situação por clube', 'Novos inscritos até a véspera das quartas'] },
    ING1: { max: 25, livre: 21, nl: 17, visto: 1, prazo: 'jan', f: 'im', n: () => ['Lista de 25 jogadores acima de 21 anos, com no máximo 17 formados fora do país', 'Sub-21 não ocupa vaga', 'Estrangeiro vindo de fora precisa somar 15 pontos para o visto (GBE)', 'Até 4 vagas especiais (ESC) por clube para jovens promessas', 'Ninguém com menos de 18 anos chega do exterior'] },
    CIN: { clubs: 2, prazo: '', f: 'im', n: () => ['Quem ficou fora da lista da liga pode jogar', 'O jogador defende no máximo dois clubes na mesma edição'] },
    ESP1: { max: 25, livre: 22, ext: 3, prazo: 'jan', f: 'im', n: () => ['Elenco de 25 fichas; jovens da base entram com número acima de 25', 'Máximo de 3 extracomunitários', 'Africanos de países com acordo contam como comunitários', 'Sul-americano pode pedir a cidadania depois de 2 anos morando no país'] },
    CES: { as: 'ESP1', f: 'ad', n: () => ['Vale a mesma lista de 25 fichas e 3 extracomunitários da liga'] },
    ITA1: { max: 25, livre: 22, nl: 17, prazo: 'jan', f: 'im', n: () => ['Lista de 25, com no máximo 17 formados fora da Itália', 'Sub-22 não ocupa vaga', 'Por ano, só 2 extracomunitários comprados do exterior, ou 3 se o clube não tiver nenhum', 'Um britânico por ano entra fora dessa conta'] },
    CIT: { prazo: '', f: 'im', n: () => ['O teto de 25 vale só para a liga: todo o elenco pode jogar'] },
    ALE1: { ext: 18, prazo: 'jan', f: 'im', n: () => ['Sem limite de extracomunitários', 'Pelo menos 12 alemães sob contrato: no jogo, isso deixa 18 vagas para estrangeiros', 'Pelo menos 8 formados no país, 4 deles no clube'] },
    CAL: { prazo: '', f: 'ad', n: () => ['Vale quem tem contrato e registro no clube'] },
    POR1: { max: 30, livre: 23, nl: 22, prazo: 'jan', f: 'of', n: () => ['Até 30 seniores; sub-23 entram em lista à parte', 'Pelo menos 8 formados localmente, ou seja, até 22 de fora', 'Sem limite de estrangeiros', 'Até 6 emprestados para clubes da mesma divisão, e 1 por clube'] },
    CPO: { as: 'POR1', f: 'ad', n: () => ['Vale o mesmo plantel inscrito na liga'] },
    ARG1: { ext: 6, sum: 5, prazo: 'jan', f: 'im', n: () => ['Até 6 estrangeiros sob contrato e 5 na súmula', 'O jogador pode defender outro clube da liga no mesmo ano', 'Fora da janela não entra ninguém na lista de boa-fé'] },
    CAR: { prazo: '', f: 'im', n: () => ['O regulamento da copa não limita estrangeiros na súmula', 'Vale quem tem contrato e registro no clube'] },
    LIB: { max: 50, livre: 0, clubs: 2, fase: [5, 3, 0], prazo: 'fase', f: 'im', n: () => ['Lista de boa-fé com até 50 nomes, sem limite de estrangeiros', 'Até 5 trocas antes do mata-mata e 3 antes da semifinal; nenhuma na final', 'Quem jogou a fase de grupos por outro clube só pode ser inscrito no mata-mata', 'No máximo dois clubes por edição'] },
    UCL: { max: 25, livre: 21, nl: 17, fase: [3, 0, 0], prazo: 'fase', f: 'im', n: () => ['Lista A com 25 nomes, no máximo 17 formados fora do país', 'Lista B para jovens de até 21 anos formados no país', 'Depois da fase de grupos, só 3 novos inscritos'] },
    MUN: { max: 26, livre: 0, prazo: 'mun', f: 'ad', n: () => ['Lista de 26 jogadores, com 3 goleiros'] }
  };
  D.REGF = { of: 'Texto oficial', im: 'Noticiado pela imprensa', ad: 'Adaptação do jogo' };
  const val = (v, y) => typeof v === 'function' ? v(y) : v; const base = cid => { const r = D.REG[cid]; return r && r.as ? D.REG[r.as] : r; };
  X.rule = cid => { const r = base(cid); if (!r) return null; const y = G().y; return { ...r, max: val(r.max, y) || 0, fmax: val(r.fmax, y) || INF, sum: val(r.sum, y) || 0 }; };
  X.regTxt = cid => D.REG[cid].n(G().y);

  /* ================= listas: G.ins[campeonato][clube] = quem está fora ================= */
  const mine = id => id === G().me, outOf = (cid, id) => { const a = G().ins[cid] = G().ins[cid] || {}; return a[id] = a[id] || []; };
  const merit = p => p.ovr + (p.pa - p.ovr) * .1 - (p.inj && p.inj.d > G().day + 90 ? 8 : 0);
  const young = (p, r, nat, cid) => r.livre > 0 && G().y - born(p) <= r.livre && (cid !== 'UCL' || X.local(p, nat));
  const ultimo = (p, cid, id) => { const a = (p.tm.c[cid] || []).filter(x => x[0] !== id); return a.length ? a[a.length - 1] : null; };
  // o que impede este grupo de jogadores de caber na lista
  X.listErr = (ids, cid, id) => {
    const r = X.rule(cid), nat = C(id).nat, ps = ids.map(P); if (!r) return ''; const se = [], fr = []; ps.forEach(p => (r.max && young(p, r, nat, cid) ? fr : se).push(p)); const sobra = Math.max(0, fr.length - r.fmax), n = se.length + sobra;
    if (r.max && n > r.max) return `A lista tem ${r.max} vagas e já está cheia`; if (r.nl && se.filter(p => !X.local(p, nat)).length > r.nl) return `No máximo ${r.nl} inscritos formados fora do país`; if (r.ext && ps.filter(p => extra(p, nat)).length > extCap(id, r)) return nat === 'ESP' ? `No máximo ${r.ext} extracomunitários` : `No máximo ${extCap(id, r)} estrangeiros`;
    if (r.de) { const v = ps.filter(p => p.tm && ultimo(p, cid, id)); if (v.length > r.de[0]) return `No máximo ${r.de[0]} reforços que já jogaram este campeonato por outro clube`; const q = {}; for (const p of v) { const k = ultimo(p, cid, id)[0]; if ((q[k] = (q[k] || 0) + 1) > r.de[1]) return `No máximo ${r.de[1]} reforços vindos do ${C(k).name}`; } } return '';
  };
  const extCap = (id, r) => Math.max(r.ext, C(id).nb || 0); X.extMax = extCap; X.extN = id => X.sq(id).filter(p => extra(p, C(id).nat)).length;
  // melhor lista possível com estes candidatos: goleiros primeiro, depois os mais fortes
  const best = (cands, cid, id) => {
    const r = X.rule(cid), nat = C(id).nat, s = cands.slice().sort((a, b) => merit(b) - merit(a) || a.id - b.id); if (!r || !X.listErr(s.map(p => p.id), cid, id)) return s.map(p => p.id);
    const gk = s.filter(p => p.pos === 'GOL').slice(0, 3), ord = [...gk, ...s.filter(p => !gk.includes(p))], ok = []; for (const p of ord) { ok.push(p.id); if (X.listErr(ok, cid, id)) ok.pop(); } return ok;
  };
  const myComps = id => G().comps.filter(co => D.REG[co.id] && co.teams.includes(id)), koN = co => co.rounds ? co.rounds.length : 0, played = ids => ids.some(i => X.M(i) && X.M(i).s);
  // etapa da inscrição: 0 fechada; senão, quantas trocas cabem agora
  X.insOpen = (cid, id) => {
    const g = G(), co = X.comp(cid), r = base(cid); if (!co || !r) return INF; const k = r.prazo, nat = C(id).nat; if (!k) return INF; if (co.done) return 0; if (k === 'jan') return X.window(g.day, nat) || g.day < g.w0 - 1 ? INF : 0; if (k === 'set') return today(g.day) <= 910 ? INF : 0;
    if (k === 'qua') { const q = co.days[co.days.length - 3]; return g.day < q ? INF : 0; } if (k === 'mun') return INF;
    if (!koN(co)) return g.day < co.days[0] ? INF : 0; const rd = co.rounds[koN(co) - 1]; if (played(rd.ties.flatMap(t => t.m)) || !rd.ties.some(t => t.m.some(i => [X.M(i).h, X.M(i).a].includes(id)))) return 0; const u = (g.insU[cid] = g.insU[cid] || {})[id] || [0, 0], n = r.fase[koN(co) - 1] || 0; return Math.max(0, n - (u[0] === koN(co) ? u[1] : 0));
  };
  const used = (cid, id, n) => { const co = X.comp(cid); if (base(cid).prazo !== 'fase' || !koN(co)) return; const a = G().insU[cid] = G().insU[cid] || {}, u = a[id] && a[id][0] === koN(co) ? a[id] : [koN(co), 0]; u[1] += n; a[id] = u; };
  // refaz a lista do clube respeitando o prazo e o número de trocas; "add" só acrescenta quem couber
  X.relist = (id, cid, add) => {
    const n = X.insOpen(cid, id), all = X.sq(id), out = outOf(cid, id).filter(i => C(id).sq.includes(i)); G().ins[cid][id] = out; if (!n) return; const inn = all.filter(p => !out.includes(p.id)); let ids;
    if (add) { ids = best(inn, cid, id); out.map(P).sort((a, b) => merit(b) - merit(a)).forEach(p => { if (ids.length - inn.length < n && !X.listErr([...ids, p.id], cid, id) && !blocked(p, cid)) ids.push(p.id); }); }
    else { const novos = out.map(P).filter(p => !blocked(p, cid)).sort((a, b) => merit(b) - merit(a)).slice(0, n); ids = best([...inn, ...novos], cid, id); }
    const s = new Set(ids); if (n < INF) used(cid, id, ids.filter(i => out.includes(i)).length); G().ins[cid][id] = all.filter(p => !s.has(p.id)).map(p => p.id);
  };
  X.insSeason = () => { const g = G(); g.ins = {}; g.insU = {}; g.insS = {}; Object.values(g.clubs).forEach(c => { c.xc = c.nat === 'ITA' ? [0, 0, X.sq(c.id).some(p => !X.isEU(p)) ? 2 : 3] : null; }); g.comps.forEach(co => { if (D.REG[co.id]) { co.teams.forEach(t => X.relist(t, co.id)); g.insS[co.id] = stage(co); } }); };
  const stage = co => koN(co) && base(co.id).prazo === 'fase' ? 'k' + koN(co) : X.insOpen(co.id, co.teams[0]) ? 'a' : 'f';
  // todo dia: quando a inscrição reabre, os rivais refazem a lista e o técnico é avisado
  X.insTick = () => {
    const g = G(); for (const co of g.comps) { if (!D.REG[co.id] || co.done) continue; const s = stage(co), o = g.insS[co.id]; if (s === o) continue; g.insS[co.id] = s; if (s === 'f') continue; co.teams.forEach(t => X.relist(t, co.id, mine(t))); if (o === undefined || !co.teams.includes(g.me)) continue; const f = outOf(co.id, g.me).map(P).filter(p => !blocked(p, co.id)), n = X.insOpen(co.id, g.me); if (f.length && n) FP.Story.mail('Inscrição reaberta: ' + co.name, `${n < INF ? `Cabem mais ${n} ${n > 1 ? 'trocas' : 'troca'}. ` : ''}Ainda fora da lista: ${f.map(p => p.nm).join(', ')}.`, 'Executivo de futebol', { go: 'insc' }); }
  };

  /* ================= quem pode jogar ================= */
  // impedimento que nenhuma lista resolve: clubes demais no ano ou no campeonato
  const blocked = (p, cid) => {
    if (!p.tm) return ''; const r = base(cid); if (!r) return ''; const o = new Set(Object.values(p.tm.c).flat().map(x => x[0])); o.delete(p.c); if (o.size > 1) return 'Já jogou por dois clubes neste ano'; const u = ultimo(p, cid, p.c); if (!u) return ''; const q = new Set(p.tm.c[cid].map(x => x[0])); q.delete(p.c); if (r.clubs && q.size >= r.clubs) return 'Já defendeu dois clubes neste campeonato';
    const co = X.comp(cid); if (cid === 'CBR' && co && u[1] >= co.days[co.days.length - 4]) return 'Trocou de clube depois das oitavas da Copa do Brasil'; if (cid === 'LIB' && co && !koN(co)) return 'Jogou a fase de grupos por outro clube'; return '';
  }; X.blocked = blocked;
  X.eleg = (p, cid) => { const a = G().ins && G().ins[cid], o = a && a[p.c]; return o && o.includes(p.id) ? blocked(p, cid) || 'Fora da lista de inscritos' : p.tm ? blocked(p, cid) : ''; };
  // limite de estrangeiros na súmula: { n, f }
  X.sheet = (cid, id) => { const r = base(cid), n = r && val(r.sum, G().y); if (!n) return null; const nat = C(id).nat; return { n, f: p => X.isFor(p, nat) }; };
  // inscreve ou tira um jogador da minha lista; devolve o motivo quando não dá
  X.insc = (pid, cid) => {
    const g = G(), p = P(pid), o = outOf(cid, g.me), n = X.insOpen(cid, g.me); if (!p || p.c !== g.me) return 'Jogador fora do elenco'; if (!o.includes(pid)) { if (X.sq(g.me).length - o.length <= 14) return 'Deixe pelo menos 14 inscritos'; if (!n) return 'Inscrição fechada'; o.push(pid); return ''; }
    if (!n) return 'Inscrição fechada'; const b = blocked(p, cid); if (b) return b; const e = X.listErr([...X.me().sq.filter(i => !o.includes(i)), pid], cid, g.me); if (e) return e; g.ins[cid][g.me] = o.filter(i => i !== pid); used(cid, g.me, 1); return '';
  };
  // chamado antes e depois de toda mudança de clube
  X.leave = p => { const id = p.c, t = p.tm || { c: {}, n: {}, k: 0 }; let ch = 0; for (const cid in p.s) { if (!D.REG[cid]) continue; const j = p.s[cid][0]; if (j > (t.n[cid] || 0) && id) { (t.c[cid] = t.c[cid] || []).push([id, G().day]); ch = 1; } t.n[cid] = j; } if (id) t.k++; if (ch || p.tm || id) p.tm = t; for (const cid in G().ins || {}) { const o = G().ins[cid][id]; if (o && o.includes(p.id)) G().ins[cid][id] = o.filter(i => i !== p.id); } };
  X.joined = (p, from) => {
    const g = G(), id = p.c, c = C(id); if (!c || !g.ins) return; const f = C(from); if (!f || f.nat !== c.nat) p.pc = [c.nat, g.y]; if (c.nat === 'ITA' && (!f || f.nat !== 'ITA') && !X.isEU(p)) { c.xc = c.xc || [0, 0, 2]; c.xc[UK.has(p.nat) && !c.xc[1] ? 1 : 0]++; } if (c.nat === 'ING' && (!f || f.nat !== 'ING') && !ukOk(p) && X.gbe(p).pts < 15) (c.esc = c.esc || []).push(p.id);
    const fora = []; for (const co of myComps(id)) { const cid = co.id, o = outOf(cid, id); if (!o.includes(p.id)) o.push(p.id); if (blocked(p, cid)) { fora.push(co); continue; } X.relist(id, cid, mine(id)); if (G().ins[cid][id].includes(p.id)) fora.push(co); } if (mine(id) && fora.length) FP.Story.mail(`${p.nm} ainda não pode jogar ${fora.length > 1 ? 'tudo' : 'um torneio'}`, fora.map(co => `${co.name}: ${blocked(p, co.id) || (X.insOpen(co.id, id) ? X.listErr([...c.sq.filter(i => !outOf(co.id, id).includes(i)), p.id], co.id, id) : 'inscrição fechada')}`).join('. ') + '.', 'Executivo de futebol', { go: 'insc' });
  };

  /* ================= visto de trabalho na Inglaterra (GBE 2026/27) ================= */
  const BAND = { ING1: 1, ESP1: 1, ITA1: 1, ALE1: 1, POR1: 2, BRA1: 2, ARG1: 3 }, BN = { COL: 4, CHI: 5, URU: 5 }, TOP = set('BRA ARG FRA ESP POR HOL BEL ITA ALE CRO MAR COL URU EUA MEX SUI JAP SEN DIN AUT EQU COR SUE TUR NIG POL NOR UCR AGL CMF EGI PAR CHI SER GRE TCH HUN AUS TUN VEN PER ESC GAL CAM ROM SVK RUS PAN CRC'); // seleções entre as 50 primeiras, aproximado
  const ukOk = p => nats(p).some(n => UK.has(n) || n === 'IRL'); X.band = c => c ? BAND[c.lg] || (c.lg ? 6 : BN[c.nat] || 6) : 6;
  // parte dos minutos que ele jogou: temporada atual, a anterior ou, sem dados, a posição na fila do elenco
  X.share = p => { const c = C(p.c), co = c && c.lg && X.comp(c.lg), n = co ? co.tb[c.id][0] : 0; if (n >= 10 && p.s[c.lg]) return Math.min(1, p.s[c.lg][0] / n); const l = p.car.filter(x => x.length === 6); if (l.length) return Math.min(1, l[l.length - 1][2] / 42); if (!c) return .3; const k = X.keyP(p), t = { ZAG: 2, MC: 2, VOL: 2, ATA: 2 }[p.pos] || 1; return k < t ? .85 : k < t * 2 ? .35 : .08; };
  X.gbe = p => {
    const c = C(p.c), b = X.band(c), s = X.share(p), parts = []; const add = (t, n) => { if (n > 0) parts.push([t, n]); }; if (p.ovr >= 82 && TOP.has(p.nat)) return { pts: 15, auto: 1, parts: [['Nível de seleção', 15]] };
    const T2 = [[12, 10, 8, 6, 4, 2], [11, 9, 7, 5, 3, 1], [10, 8, 6, 4, 2, 0], [9, 7, 5, 3, 1, 0], [8, 6, 4, 2, 0, 0], [7, 5, 3, 1, 0, 0], [6, 4, 2, 0, 0, 0]]; const i = 9 - Math.floor(Math.min(.99, s) * 10); let m = i < 7 ? T2[i][b - 1] : 0; if (dt.y(G().day) - born(p) <= 21 && s > 0 && s < .3) m = Math.max(m, [6, 5, 4, 3, 2, 1][b - 1]); add('Minutos na liga', m); if (s > 0) add('Nível da liga', [12, 10, 8, 6, 4, 2][b - 1]);
    if (c) { const ct = X.comp('LIB'), ch = X.comp('UCL'), k = [ct, ch].find(x => x && x.teams.includes(c.id)); if (k && s >= .3) add('Torneio continental', Math.min(10, Math.round(s * 10)) + 5); const q = G().qual && G().qual[c.lg], pos = q ? q.indexOf(c.id) : -1; if (pos === 0) add('Campeão da liga', 7 - b); else if (pos > 0 && pos < 4) add('Entre os 4 primeiros', Math.max(0, 5 - b)); }
    return { pts: FP.sum(parts, x => x[1]), parts };
  };
  const escOk = (p, c) => G().y - born(p) <= 23 && p.pa >= 80 && X.band(C(p.c)) < 6 && (c.esc || []).filter(i => P(i) && P(i).c === c.id).length < 4;

  const DE = { BRA: 'do Brasil', ARG: 'da Argentina', ING: 'da Inglaterra', ESP: 'da Espanha', ITA: 'da Itália', ALE: 'da Alemanha', POR: 'de Portugal' };
  /* ================= pode contratar? Devolve o motivo ou '' ================= */
  X.canSign = (p, to, o) => {
    const g = G(), c = C(to), f = C(p.c), nat = c.nat, fora = f ? f.nat !== nat : false, age = FP.age(p, g.day), n = c.sq.map(P); if (p.c && !X.window(g.day, nat)) return `A janela de transferências ${DE[nat] || ''} está fechada`;
    if (!p.c && !X.insOpen(c.lg, to) && !mine(to)) return 'Prazo de inscrição encerrado';
    if (fora && age < 18 && !(age >= 16 && nat !== 'ING' && EUR.has(nat) && EUR.has(f.nat) && f.nat !== 'ING' && X.isEU(p))) return 'A FIFA não permite transferência internacional de menor de 18 anos'; if (p.tm && p.tm.k + (p.c ? 1 : 0) >= 3) return 'Ele já foi registrado por três clubes neste ano, o máximo da FIFA';
    const r = base(c.lg); if (r && r.ext && extra(p, nat) && n.filter(q => extra(q, nat)).length >= extCap(to, r)) return nat === 'ESP' ? 'As 3 vagas de extracomunitário estão ocupadas' : nat === 'ALE' ? 'O clube precisa manter 12 alemães sob contrato e não cabe outro estrangeiro' : `As ${r.ext} vagas de estrangeiro sob contrato estão ocupadas`;
    if (nat === 'ITA' && (!f || fora) && !X.isEU(p)) { const x = c.xc || [0, 0, 2]; if (x[0] >= x[2] && !(UK.has(p.nat) && !x[1])) return 'O clube já usou as vagas do ano para extracomunitários vindos do exterior'; }
    if (nat === 'ING' && (!f || fora) && !ukOk(p)) { const v = X.gbe(p); if (v.pts < 15 && !escOk(p, c)) return `Visto negado: ${v.pts} de 15 pontos. Liga fraca ou poucos minutos em campo não bastam para a Inglaterra`; }
    if (o && o.loan && fora && G().y - born(p) > 21 && n.filter(q => q.loan && (C(q.loan.from) || {}).nat !== nat).length >= 6) return 'Limite de 6 empréstimos internacionais atingido'; if (o && o.loan && f && n.filter(q => q.loan && q.loan.from === p.c).length >= 3) return `O limite é de 3 emprestados do ${f.name}`; if (o && o.loan && nat === 'POR' && f && f.lg === c.lg && n.some(q => q.loan && q.loan.from === p.c)) return 'Em Portugal só cabe 1 emprestado por clube da mesma divisão'; return '';
  };
  // não impede a compra, mas o técnico precisa saber
  X.signWarn = (p, to) => { const c = C(to), w = [], k = { ...p, tm: undefined }; X.leaveSim(p, k); k.c = to; for (const co of myComps(to)) { const b = blocked(k, co.id), n = X.insOpen(co.id, to); if (co.done) continue; if (b) w.push(`${co.name}: ${b.toLowerCase()}`); else if (!n) w.push(`${co.name}: inscrição fechada`); else { const o = outOf(co.id, to); if (X.rule(co.id).max && G().y - born(p) > X.rule(co.id).livre && X.listErr([...c.sq.filter(i => !o.includes(i)), p.id], co.id, to)) w.push(`${co.name}: a lista está cheia, alguém precisa sair`); } } const s = X.sheet(c.lg, to); if (s && s.f(p)) { const n = X.sq(to).filter(s.f).length; if (n >= s.n) w.push(`Você já tem ${n} estrangeiros e só ${s.n} cabem na súmula`); } return w; };
  X.leaveSim = (p, k) => { const t = { c: {}, n: {}, k: p.tm ? p.tm.k : 0 }; if (p.tm) for (const q in p.tm.c) t.c[q] = p.tm.c[q].slice(); for (const cid in p.s) if (D.REG[cid] && p.c && p.s[cid][0] > ((p.tm && p.tm.n[cid]) || 0)) (t.c[cid] = t.c[cid] || []).push([p.c, G().day]); k.tm = t; };

  /* ================= padrão de contratação =================
     De onde cada liga costuma comprar (pesos), até que idade investe e quanto aposta em promessa. Estimativas do jogo. */
  D.MKT = {
    ING1: { ING1: 34, ESP1: 13, ITA1: 12, ALE1: 14, POR1: 9, BRA1: 5, ARG1: 2, EXT: 1, LIV: 4 }, ESP1: { ESP1: 42, ING1: 9, ITA1: 9, ALE1: 6, POR1: 8, ARG1: 7, BRA1: 4, BRA2: .3, EXT: 2, LIV: 8 },
    ITA1: { ITA1: 42, ING1: 8, ESP1: 9, ALE1: 8, POR1: 6, ARG1: 6, BRA1: 4, BRA2: .3, EXT: 2, LIV: 8 }, ALE1: { ALE1: 46, ING1: 8, ESP1: 6, ITA1: 7, POR1: 6, ARG1: 3, BRA1: 3, BRA2: .2, EXT: 1, LIV: 7 },
    POR1: { POR1: 38, BRA1: 13, BRA2: 5, BRA3: .8, ESP1: 8, ITA1: 4, ALE1: 4, ING1: 4, ARG1: 6, EXT: 7, LIV: 9 }, ARG1: { ARG1: 56, EXT: 18, BRA1: 3, BRA2: 3, ESP1: 2, ITA1: 2, POR1: 2, LIV: 14 },
    BRA1: { BRA1: 32, BRA2: 14, BRA3: 2, ARG1: 11, EXT: 11, POR1: 8, ESP1: 3, ITA1: 3, ALE1: 2, ING1: 2, LIV: 10 }, BRA2: { BRA2: 34, BRA1: 22, BRA3: 18, POR1: 4, ARG1: 3, EXT: 4, LIV: 15 }, BRA3: { BRA3: 48, BRA2: 28, BRA1: 5, LIV: 19 }
  };
  // id: idade em que ainda investe cheio; mx: teto; jov: peso da aposta em promessa; min: quanto abaixo do nível do clube aceita um titular
  X.prof = c => c.nat === 'BRA' ? (c.lg === 'BRA1' ? (c.rep >= 79 ? { n: 'Elenco pronto para títulos', id: 29, mx: 34, jov: .8, min: -1 } : { n: 'Reforço que joga já', id: 29, mx: 34, jov: .5, min: -2 }) : c.lg === 'BRA2' ? { n: 'Experiência para o acesso', id: 31, mx: 35, jov: .35, min: -2 } : { n: 'Mercado regional e jogador rodado', id: 32, mx: 36, jov: .3, min: -3 }) : c.nat === 'ARG' ? { n: 'Liga local e vizinhos', id: 30, mx: 35, jov: .6, min: -2 } : c.nat === 'POR' ? (c.rep >= 78 ? { n: 'Compra jovem para revender', id: 24, mx: 30, jov: 1.6, min: -1 } : { n: 'Vitrine de apostas', id: 26, mx: 31, jov: 1.1, min: -2 }) : c.rep >= 86 ? { n: 'Elite: estrela ou joia', id: 26, mx: 31, jov: 1.4, min: 0 } : { n: 'Titular em ascensão', id: 26, mx: 31, jov: 1, min: -1 };
  // quanto o clube quer o jogador (0 = não quer). "li": está à venda, então serve para compor elenco
  X.wants = (c, p, li) => {
    const f = C(p.c), T = FP.repOvr(c.rep), age = FP.age(p, G().day), pr = X.prof(c); if (!c.lg || c.id === p.c || p.loan || p.ovr > T + 10) return 0; const rk = X.sq(c.id).filter(q => q.pos === p.pos).map(q => q.ovr).sort((a, b) => b - a), t2 = { ZAG: 1, MC: 1, VOL: 1 }[p.pos] || 0, tit = rk[t2] === undefined ? T - 5 : rk[t2], res = rk[t2 + 1] === undefined ? T - 8 : rk[t2 + 1];
    const eur = EUR.has(c.nat), vem = f && EUR.has(f.nat), joia = age <= 22 && p.pa >= T + 2 && p.ovr >= T - 10; let k = 0; if (p.ovr >= T + pr.min && p.ovr > res) k = p.ovr > tit ? 1 + Math.min(6, p.ovr - tit) * .2 : .45; if (joia) k += pr.jov * (.3 + (p.pa - T) * .12); else if (!k && li && p.ovr >= T - 5 && rk.filter(x => x >= p.ovr).length < 4) k = .3; if (!k) return 0;
    k *= age <= pr.id ? 1 : age <= pr.mx ? (age <= pr.id + 3 ? .5 : .2) : 0; if (!k) return 0;
    if (eur && !vem && f) { if (age > (c.nat === 'POR' ? 27 : 26) && p.ovr < 82) return 0; if ((f.lg === 'BRA2' || f.lg === 'BRA3') && !(joia && p.pa >= T + 4 || age <= 25 && p.ovr >= T + 2 && p.ovr > tit)) return 0; } // da América do Sul só vai jovem, e da Série B só quem sobra
    if (!eur && vem) { const casa = SUL.has(p.nat), nao = X.keyP(p) >= 2; if (!(casa && (age >= 28 || nao) || age >= 31)) return 0; if (c.nat === 'ARG' && p.nat !== 'ARG') return 0; } // volta da Europa: veterano ou sem espaço
    if (f) { const desce = f.rep - c.rep - (eur && !vem ? 10 : 0), folga = 4 + (X.keyP(p) >= 2 ? 7 : 0) + (age >= 31 ? 8 : 0) + (li ? 4 : 0); if (desce > folga) return 0; }
    if (!mine(c.id)) { const s = X.sheet(c.lg, c.id); if (s && s.f(p) && X.sq(c.id).filter(s.f).length >= s.n) return 0; const r = X.rule(c.lg); if (r.nl && G().y - born(p) > r.livre && !X.local(p, c.nat) && X.sq(c.id).filter(q => G().y - born(q) > r.livre && !X.local(q, c.nat)).length >= r.nl) return 0; } return k;
  };
  const orig = p => p.c ? C(p.c).lg || 'EXT' : 'LIV';
  X.buyerFor = (p, li) => { const v = FP.value(p, G().day), l = []; for (const c of Object.values(G().clubs)) { if (!c.lg || mine(c.id) || c.cash <= v * .6 || c.sq.length >= 30) continue; const m = D.MKT[c.lg][orig(p)]; if (!m) continue; const k = X.wants(c, p, li || p.listed); if (k && !X.canSign(p, c.id)) l.push([c, k * m]); } return l.length ? FP.R.w(l, x => x[1])[0] : null; };
  X.aiMarket = () => {
    const g = G(), r = FP.R, all = Object.values(g.clubs).filter(c => c.lg && !mine(c.id)), op = all.filter(c => X.window(g.day, c.nat)), n = op.length ? Math.max(2, Math.round(op.length / 14)) : 1;
    for (let i = 0; i < n; i++) {
      const b = r.pick(op.length ? op : all), ab = op.length > 0; if (b.cash < 3e5 || b.sq.length > 28) continue; const sq = X.sq(b.id), T = FP.repOvr(b.rep), pos = r.w(D.POS, q => { const s = sq.filter(p => p.pos === q); return s.length < 2 ? 12 : Math.max(.2, T + 2 - Math.max(...s.map(p => p.ovr))); }), m = D.MKT[b.lg];
      for (let t = 0; t < 3; t++) {
        const o = ab ? r.w(Object.keys(m), k => m[k]) : 'LIV', ps = o === 'LIV' ? g.free.map(P) : Object.values(g.clubs).filter(c => c !== b && !mine(c.id) && (c.lg || 'EXT') === o && c.sq.length > 21).flatMap(c => X.sq(c.id)); const pool = []; for (const p of ps) { if (p.pos !== pos || p.loan || (p.tm && p.tm.k > 1) || p.car.some(x => x.length === 5 && x[0] === g.y)) continue; if (FP.value(p, g.day) >= b.cash * .8) continue; const k = X.wants(b, p, o === 'LIV'); if (k) pool.push([p, k]); }
        let p = null; while (pool.length && !p) { const x = r.w(pool, y => y[1]); if (X.canSign(x[0], b.id)) pool.splice(pool.indexOf(x), 1); else p = x[0]; } if (!p) continue; const f = C(p.c), fee = f ? FP.round2(FP.value(p, g.day) * r.f(.9, 1.35)) : 0; X.move(p, b.id, fee); if (f && (p.ovr > 78 || f.lg === X.me().lg || b.lg === X.me().lg)) FP.Story.news(`${p.nm} troca ${f.name} por ${b.name}`, `Negócio de ${FP.money(fee)}. ${D.POSN[p.pos]}, ${FP.age(p, g.day)} anos.`, 'mercado', { p: p.id, c: b.id }); break;
      }
    }
  };

  /* ================= início da carreira, cidadania e garotos ================= */
  // Os elencos reais não trazem segundo passaporte nem clube formador. Quem passa da cota no dia 1 é tratado como regular.
  X.regSetup = () => {
    const g = G(); if (g.regV) return; g.regV = 1; for (const c of Object.values(g.clubs)) { if (!c.lg) continue; const r = base(c.lg), s = X.sq(c.id); if (c.nat === 'ESP' || c.nat === 'ARG') { const e = s.filter(p => extra(p, c.nat)).sort((a, b) => (IBERO.has(b.nat) - IBERO.has(a.nat)) || a.b - b.b); e.slice(0, Math.max(0, e.length - r.ext)).forEach(p => (p.nz = p.nz || []).push(c.nat === 'ESP' ? 'UE' : 'ARG')); } if (c.nat === 'ALE') c.nb = s.filter(p => extra(p, 'ALE')).length; if (r.nl) { const e = s.filter(p => g.y - born(p) > r.livre && !X.local(p, c.nat)).sort((a, b) => b.b - a.b); e.slice(0, Math.max(0, e.length - r.nl)).forEach(p => p.fc = c.nat); } }
    if (g.comps.length) X.insSeason();
  };
  // cidadania por tempo de residência: libera vaga de estrangeiro
  X.citizen = () => { const g = G(), r = FP.R; for (const c of Object.values(g.clubs)) { if (!c.lg || !['BRA', 'ARG', 'ESP'].includes(c.nat)) continue; for (const p of X.sq(c.id)) { if (!extra(p, c.nat)) continue; p.pc = p.pc && p.pc[0] === c.nat ? p.pc : [c.nat, 2026]; const a = g.y - p.pc[1], need = c.nat === 'ESP' ? (IBERO.has(p.nat) ? 2 : 10) : c.nat === 'ARG' ? 2 : LUSO.has(p.nat) ? 1 : 4; if (a >= need && r.chance(.45)) { (p.nz = p.nz || []).push(c.nat); if (mine(c.id)) FP.Story.mail(p.nm + ' agora tem cidadania', `O processo saiu e ele deixa de ocupar vaga de estrangeiro.`, 'Executivo de futebol', { p: p.id }); } } } };
  X.natFor = (nat, k) => { const r = base(k.lg), f = { nat }; return r && r.ext && extra(f, k.nat) && X.sq(k.id).filter(p => extra(p, k.nat)).length >= r.ext ? k.nat : nat; };
  // conferência usada nos testes: clubes com lista ou cota estourada
  X.audit = () => { const bad = []; for (const co of G().comps) { if (!D.REG[co.id] || co.done) continue; for (const t of co.teams) { const o = (G().ins[co.id] || {})[t] || [], e = X.listErr(C(t).sq.filter(i => !o.includes(i)), co.id, t); if (e) bad.push(`${co.id} ${C(t).ab}: ${e}`); } } return bad; };
  if (typeof module !== 'undefined') module.exports = FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
