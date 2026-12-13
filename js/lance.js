/* Motor das partidas que você não assiste: jogada a jogada, sem placar combinado.
   Cada posse é uma sequência de duelos entre jogadores sorteados pela função deles em campo, com os
   mesmos atributos, cansaço, confiança, entrosamento, tática e trocas do motor 2D (engine.js). */
(function (root) {
  const FP = root.FP, D = FP.D, clamp = FP.clamp, M = FP.Match.prototype, sig = z => 1 / (1 + Math.exp(-z));
  const BUILD = { GOL: .1, ZAG: .8, LD: .9, LE: .9, VOL: 1.3, MC: 1.6, MEI: 1.2, PD: .5, PE: .5, ATA: .2 }, PRESS = { GOL: 0, ZAG: .3, LD: .6, LE: .6, VOL: 1.5, MC: 1.4, MEI: .9, PD: .8, PE: .8, ATA: .8 };
  const WING = { GOL: 0, ZAG: .03, LD: 1.1, LE: 1.1, VOL: .15, MC: .4, MEI: .7, PD: 2.6, PE: 2.6, ATA: .35 }, WDEF = { GOL: 0, ZAG: .5, LD: 2.4, LE: 2.4, VOL: .5, MC: .3, MEI: .1, PD: .35, PE: .35, ATA: 0 };
  const CREA = { GOL: 0, ZAG: .08, LD: .25, LE: .25, VOL: .6, MC: 1.6, MEI: 2.6, PD: 1, PE: 1, ATA: .8 }, CDEF = { GOL: 0, ZAG: 2.2, LD: .6, LE: .6, VOL: 1.7, MC: .7, MEI: .15, PD: .1, PE: .1, ATA: 0 };
  const FIN = { GOL: 0, ZAG: .06, LD: .16, LE: .16, VOL: .25, MC: .95, MEI: 1.5, PD: 1.5, PE: 1.5, ATA: 1.75 }, HEAD = { GOL: 0, ZAG: .8, LD: .15, LE: .15, VOL: .35, MC: .5, MEI: .7, PD: .9, PE: .9, ATA: 1.6 }, SETP = { GOL: 0, ZAG: 2.6, LD: .3, LE: .3, VOL: 1, MC: .7, MEI: .5, PD: .5, PE: .5, ATA: 1.3 };
  // calibragem: chance de pênalti em falta na área, facilidade de chegar ao ataque e qualidade média da chance
  const LP = FP.LP = { pen: .07, ent: -.85, xg: .6 };
  class Lance {
    constructor(o) {
      this.o = o; this.r = new FP.RNG(o.seed); this.clock = 0; this.half = 1; this.score = [0, 0]; this.ev = []; this.shots = []; this.mom = []; this.done = false; this.pens = null; this.tick = 0; this.thr = [0, 0]; this.poss = [0, 0]; this.lm = 0; this.ctr = false;
      this.add = [this.r.i(1, 4), this.r.i(3, 7)]; this.wet = o.weather === 'chuva' || o.weather === 'tempestade'; this.ball = { own: null }; this.T = [this.mk(o.home, 0), this.mk(o.away, 1)]; this.T.forEach(T => T.auto = true); this.P = this.T[0].on.concat(this.T[1].on); this.t = this.r.i(0, 1); this.calmDown(6);
    }
    get min() { return Math.floor(this.clock / 60); }
    pick(T, w, not) { return this.r.w(T.on, p => p.off || p === not ? 0 : w[p.pos] + .001); }
    n(T, w) { let s = 0; for (const p of T.on) if (!p.off) s += w[p.pos]; return s; }
    sk(p, k) { let s = 0, n = 0; for (const a in k) { s += this.s(p, a) * k[a]; n += k[a]; } return s / n; }
    lose(p, t) { this.t = t; this.ctr = p; }
    // uma posse de bola inteira
    step() {
      if (this.done) return; this.tick++; const r = this.r, t = this.t, A = this.T[t], B = this.T[1 - t], a = A.tac, d = B.tac, dt = r.f(24, 56) * (1 - (a.tem - 2) * .06), ctr = this.ctr; this.ctr = false; this.clock += dt; this.poss[t] += dt;
      for (const T of this.T) { T.n = T.on.filter(p => !p.off).length; const load = dt / 60 * (.0045 + (T.tac.pre - 2) * .00028 + (T.tac.tem - 2) * .00012) * (T.boost.cost || 1) * (1 + (11 - T.n) * .3); for (const p of T.on) if (!p.off && p.pos !== 'GOL') p.en = Math.max(.2, p.en - load * (2.05 - p.a.res * 1.77)); if (T.boost.t > 0 && (T.boost.t -= dt / 6) <= 0) T.boost = { cd: T.boost.cd }; if (T.boost.cd > 0) T.boost.cd -= dt / 6; }
      this.attack(t, A, B, a, d, ctr);
      while (this.lm < this.min) { this.lm++; this.calmDown(); if (this.lm % 5 === 0) this.coach(); }
      if (this.clock > ((this.half === 1 ? 45 + this.add[0] : 90 + this.add[1]) * 60)) { if (this.half === 1) { this.half = 2; this.clock = 2700; this.lm = 45; this.P.forEach(p => p.en = Math.min(1, p.en + .05)); this.t = 1; } else this.finish(); }
    }
    attack(t, A, B, a, d, ctr) {
      const r = this.r, u = 1 - t, men = a.men - 2, K = 3.6;
      // saída e construção
      const p1 = this.pick(A, BUILD), p2 = this.pick(A, BUILD, p1), q1 = this.pick(B, PRESS), q2 = this.pick(B, PRESS, q1), P = { pas: 4, tec: 2, dec: 2, vis: 1, tra: 1 }, Q = { ant: 3, pos: 2, tra: 2, des: 3 };
      const e1 = (this.sk(p1, P) + this.sk(p2, P) - this.sk(q1, Q) - this.sk(q2, Q)) / 2 + (this.n(A, BUILD) - this.n(B, PRESS)) * .018 + (A.n - B.n) * .03 + (ctr ? .07 : 0) - (Math.min(4, d.pre + (B.boost.press ? 1.5 : 0)) - 2) * .022; p1.ps += 4; p2.ps += 4; A.st.ps += 9;
      if (!r.chance(sig(.3 + e1 * K))) { q1.int++; A.st.pk += 6; p1.rt -= .02; q1.rt += .04; if (this.hit(q1, p1, .04)) return this.foul(q1, p1, .35); return this.lose(d.pre > 2 || r.chance(.2), u); }
      A.st.pk += 8; p1.pk += 3; p2.pk += 4;
      // chegada ao ataque: lado, meio ou bola longa
      const w = r.w([0, 1, 2], i => i === 0 ? this.n(A, WING) * (1 + (a.wid - 2) * .15 + (a.foc === 0 || a.foc === 3 ? .3 : 0)) : i === 1 ? this.n(A, CREA) * 1.05 * (1 + (a.foc === 1 ? .4 : 0)) : 1.1 + a.dir * .55); let c, q, e2, xg, head = false, kind = w;
      if (w === 0) { c = this.pick(A, WING); q = this.pick(B, WDEF); e2 = this.sk(c, { dri: 3, vel: 2, ace: 2, cru: 2, agi: 1 }) - this.sk(q, { des: 3, mar: 2, vel: 2, pos: 2, ant: 1 }) + (this.n(A, WING) / 8.5 - this.n(B, WDEF) / 7.5) * .12; A.side[c.slot && c.slot.x < .5 ? 0 : 2]++; }
      else if (w === 1) { c = this.pick(A, CREA); q = this.pick(B, CDEF); e2 = this.sk(c, { vis: 3, pas: 3, tec: 2, dri: 1, dec: 1 }) - this.sk(q, { pos: 4, ant: 2, mar: 2, des: 2 }) + (this.n(A, CREA) / 7.5 - this.n(B, CDEF) / 8.5) * .12; A.side[1]++; }
      else { c = this.pick(A, HEAD); q = this.pick(B, CDEF); e2 = this.sk(c, { cab: 2, for: 2, imp: 1, vel: 2, ant: 1 }) - this.sk(q, { cab: 2, for: 2, imp: 1, vel: 1, pos: 2 }) - .02; A.side[1]++; }
      e2 += (A.n - B.n) * .045 + (d.men - 2) * .018 + men * .022 + (ctr ? .045 + (d.lin - 2) * .02 : 0) + (d.lin - 2) * .008 * (this.s(c, 'vel') > this.s(q, 'vel') ? 1 : -1) - (d.wid !== undefined && w === 0 ? 0 : 0);
      if (!r.chance(sig(LP.ent + e2 * K))) {
        if (this.hit(q, c, .13)) return this.foul(q, c, w === 1 ? .8 : .7); q.tkl++; q.rt += .05; this.T[u].st.tk++;
        if (r.chance(.1)) { A.st.co++; return this.setPiece(t, A, B); }
        const z = this.pick(A, FIN); if (r.chance(.1 + this.s(z, 'lon') * .12 * (1 + (z.r.shoot || 0)))) return this.shot(t, z, c === z ? p2 : c, r.f(.015, .05), 'lon');
        return this.lose(r.chance(.3 + men * .06), u);
      }
      c.dr++; c.rt += .04; q.bt++; q.rt -= .03; q.mo = Math.max(.08, q.mo - .01); if (this.hit(q, c, .1)) return this.foul(q, c, .93);
      // último passe e finalização
      const z = w === 0 && r.chance(.5) ? (head = true, this.pick(A, HEAD, c)) : this.pick(A, FIN, w === 1 ? null : c), m = this.pick(B, CDEF); const lead = w === 0 ? this.s(c, 'cru') : this.s(c, 'vis') * .5 + this.s(c, 'pas') * .5;
      const gap = this.sk(z, head ? { cab: 3, imp: 2, ant: 1 } : { ant: 2, ace: 2, tec: 1 }) - this.sk(m, head ? { cab: 3, imp: 2, pos: 2 } : { pos: 3, mar: 2, ant: 1 }) + (lead - .65) * .6; if (!r.chance(sig(.35 + gap * 3.5))) { m.rt += .04; if (r.chance(.2)) { A.st.co++; return this.setPiece(t, A, B); } return this.lose(r.chance(.35), u); }
      xg = clamp(Math.exp(LP.xg + r.g(head ? -2.8 : -2.5, .62) + gap * 1.1 + (ctr ? .2 : 0)), .02, .7); this.shot(t, z, c === z ? p2 : c, xg, head ? 'head' : 'fin');
    }
    hit(q, o, b) { return this.r.chance(clamp(b + this.T[q.t].tac.tac * .014 + (q.a.agr - .6) * .12 - (this.s(q, 'dec') - .62) * .12, .01, .4)); }
    setPiece(t, A, B) { const r = this.r, k = A.on.find(p => p.id === A.takers.cor && !p.off) || this.best(A, p => p.a.cru + p.a.bpa * .6), z = this.pick(A, SETP, k), m = this.pick(B, SETP), gk = this.gk(1 - t), g = this.sk(z, { cab: 3, imp: 2, for: 1 }) - this.sk(m, { cab: 3, imp: 2, pos: 1 }) + (this.s(k, 'cru') * .6 + this.s(k, 'bpa') * .4 - .65) * .7 - (this.s(gk, 'aer') - .62) * .4; if (r.chance(sig(-1.3 + g * 4))) return this.shot(t, z, k, clamp(Math.exp(r.g(-2.95, .5)), .02, .4), 'head'); this.lose(r.chance(.3), 1 - t); }
    best(T, f) { return T.on.filter(p => !p.off && p.pos !== 'GOL').sort((x, y) => f(y) - f(x))[0]; }
    shot(t, p, as, xg, k) {
      const T = this.T[t], r = this.r, gk = this.gk(1 - t), sk = k === 'head' ? this.sk(p, { cab: 3, com: 1 }) : k === 'lon' ? this.sk(p, { lon: 7, com: 3 }) : k === 'fk' ? this.sk(p, { bpa: 4, tec: 1 }) : this.sk(p, { fin: 7, com: 3 }); const on = r.chance(clamp(.36 + (sk - .65) * 1.1 + (xg - .12) * .5, .08, .9));
      p.sht++; T.st.sh++; T.st.xg += xg * .85; this.thr[t] += xg; if (as && as !== p) { as.key++; as.rt += .06; }
      if (on) { p.so++; T.st.so++; p.rt += .07; const sv = this.sk(gk, { ref: 5, pos: 2, man: 1, sai: xg > .15 ? 2 : .5 }); if (r.chance(clamp(xg * 2.95 * Math.exp((sk - .65) * 1.7 - (sv - .65) * 3.1), .01, .96))) return this.gol(t, p, as, k); gk.sv++; gk.rt += .16 + xg * .4; this.T[1 - t].st.sv++; if (r.chance(.3)) { T.st.co++; return this.setPiece(t, T, this.T[1 - t]); } }
      else p.mo = Math.max(.08, p.mo - xg * .08); this.lose(false, 1 - t);
    }
    gol(t, p, as, k) { this.score[t]++; p.g++; p.rt += 1.05; if (as && as !== p && k !== 'pen' && k !== 'fk' && this.r.chance(.88)) { as.as++; as.rt += .65; } else as = null; const gk = this.gk(1 - t); gk.rt -= .28; for (const q of this.T[1 - t].on) if (D.LINE[q.pos] === 1) q.rt -= .1; for (const q of this.T[t].on) q.rt += .04; this.onGoal(t, p); this.log('goal', { t, p: p.id, as: as ? as.id : null, pen: k === 'pen', head: k === 'head', fk: k === 'fk' }); this.lose(false, 1 - t); }
    foul(q, o, deep) {
      const r = this.r, t = o.t, T = this.T[q.t], A = this.T[t]; q.fo++; T.st.fo++; q.rt -= .04; const v = r.next(), y = .11 + T.tac.tac * .03 + q.a.agr * .09 + (q.tr.includes('esquentado') ? .06 : 0); let red = v < .0035; if (!red && v < y * (q.yc ? .25 : 1)) { q.yc++; q.rt -= .2; T.st.yc++; this.log('yellow', { t: q.t, p: q.id }); red = q.yc > 1; }
      if (red) { q.rc = 1; q.rt -= 1.2; q.off = true; q.m1 = this.min; T.st.rc++; this.log('red', { t: q.t, p: q.id }); this.mood(q.t, z => -.05 * (1.5 - z.a.det)); if (q.pos === 'GOL') this.fixGk(q.t); }
      if (r.chance(.016 * (o.tr.includes('vidro') ? 2.5 : o.tr.includes('ferro') ? .3 : 1) * (1.6 - o.en))) this.injure(o);
      if (deep > .9 && r.chance(LP.pen)) { const k = A.on.find(p => p.id === A.takers.pen && !p.off) || this.best(A, p => p.a.fin + p.a.com + p.a.bpa * .5), gk = this.gk(1 - t), s = this.penKick(k, gk); k.sht++; A.st.sh++; A.st.xg += .76; this.log('pen', { t, p: o.id, p2: q.id }); if (s.on && !this.penSave(s, gk)) return this.gol(t, k, null, 'pen'); if (s.on) { gk.sv++; gk.rt += .6; A.st.so++; } k.rt -= .3; k.mo = Math.max(.08, k.mo - .08); return this.lose(false, 1 - t); }
      if (deep > .65 && r.chance(.28)) { const k = A.on.find(p => p.id === A.takers.fal && !p.off) || this.best(A, p => p.a.bpa * 2 + p.a.cru); return r.chance(.35) ? this.shot(t, k, null, r.f(.03, .09), 'fk') : this.setPiece(t, A, T); } this.t = t;
    }
    finish() {
      const g = this.o.agg || [0, 0]; if (this.o.ko && this.score[0] + g[0] === this.score[1] + g[1]) { // pênaltis, um a um
        const or = this.T.map(T => T.on.filter(p => !p.off).sort((x, y) => (y.a.fin + y.a.com) - (x.a.fin + x.a.com))), P = this.pens = [[], []]; for (let i = 0; i < 60; i++) { const t = i % 2, k = or[t][(i >> 1) % or[t].length], gk = this.gk(1 - t), s = this.penKick(k, gk); P[t].push(s.on && !this.penSave(s, gk) ? 1 : 0); const [a, c] = P, sa = FP.sum(a), sc = FP.sum(c), n = Math.max(5, a.length); if ((a.length >= 5 && a.length === c.length && sa !== sc) || (a.length <= 5 && (sa > sc + n - c.length || sc > sa + n - a.length))) break; } if (FP.sum(P[0]) === FP.sum(P[1])) P[this.r.i(0, 1)].push(1);
      } this.end();
    }
    until(min) { while (!this.done && this.clock < min * 60) this.step(); }
    runAll() { let g = 0; while (!this.done && g++ < 2000) this.step(); return this; }
    stats() { const s = M.stats.call(this); return s; }
  }
  for (const k of ['mk', 'mp', 's', 'log', 'minTxt', 'leader', 'mood', 'calmDown', 'onGoal', 'coach', 'shout', 'autoSub', 'sub', 'injure', 'fixGk', 'penKick', 'penSave', 'end', 'final', 'byId']) Lance.prototype[k] = M[k];
  Lance.prototype.gk = function (t) { const T = this.T[t]; return T.on.find(p => !p.off && p.pos === 'GOL') || T.on.find(p => !p.off); };
  FP.Lance = Lance; if (typeof module !== 'undefined') module.exports = FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
