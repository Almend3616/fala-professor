/* Motor da partida 2D: 22 agentes + bola com física, em metros (campo 105 x 68).
   Roda igual no navegador e no servidor. 1 s de simulação = 6 s de relógio. */
(function (root) {
  const FP = root.FP, D = FP.D, clamp = FP.clamp, lerp = FP.lerp, hyp = Math.hypot;
  const L = 105, W = 68, DT = .1, K = 6, GY = 34, GW = 3.66;
  const sig = z => 1 / (1 + Math.exp(-z));
  // perigo de ter a bola em (px,py), em referencial de ataque
  const threat = (x, y) => { const d = hyp(L - x, (y - GY) * 1.15); const p = x / L; return .003 + .024 * p * p * p + .30 * Math.exp(-d / 12.5); };
  const xgAt = (x, y) => { const gx = Math.max(.6, L - x), gy = y - GY, d = hyp(gx, gy); const ang = Math.abs(Math.atan2(7.32 * gx, gx * gx + gy * gy - 13.4)); return sig(-1.34 + 2.1 * ang - .108 * d); };
  FP.xgAt = xgAt;

  /* Rendimento real de um atributo naquele instante. Só entram coisas do próprio jogador e do time:
     adaptação à posição, cansaço (amortecido pela determinação), confiança, ritmo de jogo e entrosamento. */
  const SC = FP.SC = .73, MID = .65, CAT = {}; 'vel ace res for agi imp'.split(' ').forEach(k => CAT[k] = 1); 'vis dec pos ant com sai tra lid det agr'.split(' ').forEach(k => CAT[k] = 2);
  const TIRE = [.56, .78, .52], CONF = { com: .36, dec: .22, ant: .14, vis: .14, pos: .16, fin: .14 }, TEAM = { pas: 1, vis: 1, pos: 1, tra: 1, ant: 1 };
  FP.eff = (p, k, T) => { const c = CAT[k] || 0; let v = p.a[k] * p.fam * (1 - Math.pow(1 - p.en, 1.4) * TIRE[c] * (1.75 - p.a.det * 1.15)) * (1 + (p.mo - MID) * (CONF[k] || (c === 1 ? .05 : .1))); if (c !== 1) v *= .955 + .05 * p.sh; if (TEAM[k]) v *= .895 + .15 * T.ent; return v; };
  FP.raw = v => ((v - MID) / SC + MID) * 20; // volta da escala do motor para 1 a 20

  class Match {
    constructor(o) {
      this.o = o; this.r = new FP.RNG(o.seed || (Math.random() * 1e9) | 0);
      this.clock = 0; this.half = 1; this.score = [0, 0]; this.ev = []; this.shots = []; this.mom = []; this.done = false; this.pens = null; this.tick = 0;
      this.add = [this.r.i(1, 4), this.r.i(3, 7)]; this.dir = [1, -1]; this.wet = o.weather === 'chuva' || o.weather === 'tempestade'; this.wind = o.weather === 'vento' ? this.r.f(-1.6, 1.6) : 0;
      this.ball = { x: 52.5, y: 34, z: 0, vx: 0, vy: 0, vz: 0, own: null, last: null, lastT: 0, pass: null, shot: null, tried: new Set() };
      this.T = [this.mk(o.home, 0), this.mk(o.away, 1)]; this.P = this.T[0].on.concat(this.T[1].on); this.calmDown(6);
      this.thr = [0, 0]; this.poss = [0, 0];
      this.ph = 'dead'; this.kick0 = 0; this.setDead('kick', 0, 52.5, 34, 2); this.place(true);
      this.log('start');
    }
    mk(t, i) {
      const T = { i, name: t.name, ab: t.ab, tac: Object.assign(D.defaultTac(), t.tac), auto: !!t.auto, subs: 0, maxSubs: 5, boost: {}, st: { sh: 0, so: 0, xg: 0, co: 0, fo: 0, of: 0, yc: 0, rc: 0, ps: 0, pk: 0, tk: 0, sv: 0 }, takers: t.takers || {}, crowd: t.crowd || 0, ent: t.ent === undefined ? .7 : t.ent, big: t.big || 0, side: [0, 0, 0], n: 11, sp: Object.assign({ cor: 0, lat: 0 }, t.sp) };
      T.on = t.xi.map(p => this.mp(p, i)); T.bench = (t.bench || []).map(p => this.mp(p, i)); T.all = T.on.concat(T.bench); T.on.forEach(p => p.played = true); T.cap = t.cap;
      return T;
    }
    mp(p, t) {
      const pos = p.slot ? D.zone(p.slot.x, p.slot.y) : p.pos, role = (D.rolesFor(pos)[p.role] || Object.values(D.rolesFor(pos))[0]);
      const a = {}; for (const k of D.AK) a[k] = MID + (p.a[k] / 20 - MID) * SC;
      return { id: p.id, nm: p.nm, n: p.n, t, pos, npos: p.pos, alt: p.alt || [], slot: p.slot, role: p.role, r: role[2], a, mo: p.mo === undefined ? MID : p.mo, mo0: p.mo === undefined ? MID : p.mo, sh: p.sh === undefined ? .8 : p.sh, bt: 0, fam: p.fam === undefined ? 1 : p.fam, en: p.en === undefined ? .97 : p.en, tr: p.tr || [], h: p.h || 180, x: 52, y: 34, vx: 0, vy: 0, tx: 52, ty: 34, hd: 0, stun: 0, think: 0, run: 0, tk: 0, rt: 6.35, yc: 0, rc: 0, off: false, sp: 1, anim: 0, g: 0, as: 0, sht: 0, so: 0, ps: 0, pk: 0, key: 0, tkl: 0, int: 0, dr: 0, fo: 0, sv: 0, km: 0, gc: 0, sx: 0, sy: 0, sn: 0, m0: 0, m1: null, w: this.r.f(0, 6.28) };
    }
    place() { this.think(); for (const p of this.P) if (!p.off) { p.x = p.tx; p.y = p.ty; p.vx = p.vy = 0; } }
    get min() { return Math.floor(this.clock / 60); }
    minTxt() { const b = this.half === 1 ? 45 : 90, m = this.min; return m >= b ? b + '+' + (m - b + 1) : String(m + 1); }
    log(k, x) { const e = Object.assign({ k, m: this.min + 1, mt: this.minTxt(), tk: this.tick, s: this.score.slice() }, x); this.ev.push(e); return e; }
    fx(t, x) { return this.dir[t] > 0 ? x : L - x; }
    fy(t, y) { return this.dir[t] > 0 ? y : W - y; }
    // habilidade efetiva
    s(p, k) { const T = this.T[p.t]; let v = FP.eff(p, k, T); if (this.wet && (k === 'pas' || k === 'dri' || k === 'tec')) v *= .95; if (T.big) { if (p.tr.includes('decisivo')) v *= 1.06; else if (p.tr.includes('pipoqueiro')) v *= .93; } return v; }
    vmax(p) { return (5.1 + 3.5 * p.a.vel) * (1 - Math.pow(1 - p.en, 1.4) * .4 * (1.75 - p.a.det * 1.15)) * (1 + (this.T[p.t].boost.run || 0) * p.a.det) * (this.wet ? .97 : 1) * (p.inj ? .6 : 1); }
    line(t) { // linha de impedimento que o time t ataca (em referencial do time t)
      const xs = this.T[1 - t].on.filter(p => !p.off).map(p => this.fx(t, p.x)).sort((a, b) => b - a); return Math.max(xs[1] || 0, 52.5);
    }
    gk(t) { return this.T[t].on.find(p => !p.off && p.pos === 'GOL') || this.T[t].on.find(p => !p.off); }

    /* ---------- laço principal ---------- */
    step() {
      if (this.done) return; this.tick++;
      const b = this.ball; this.clock += DT * K;
      for (const p of this.P) { if (p.stun > 0) p.stun -= DT; if (p.tk > 0) p.tk -= DT; if (p.run > 0) p.run -= DT; if (p.shield > 0) p.shield -= DT; if (p.drop > 0) p.drop -= DT; if (p.anim > 0 && (p.anim -= DT) <= 0) p.pose = 0; }
      for (const T of this.T) { if (T.boost.t > 0 && (T.boost.t -= DT) <= 0) T.boost = { cd: T.boost.cd }; if (T.boost.cd > 0) T.boost.cd -= DT; }
      if (this.ph === 'pens') return this.penStep();
      if (this.tick % 3 === 0) this.think();
      this.move();
      if (this.ph === 'dead') { this.dead.left -= DT; if (this.dead.left <= 0) this.restart(); }
      else if (this.ph === 'goal') { this.gt -= DT; if (this.gt <= 0) this.afterGoal(); }
      else if (this.ph === 'half') { this.gt -= DT; if (this.gt <= 0) this.second(); }
      else this.play();
      if (this.tick % 10 === 0) { const m = this.min; if (b.own) this.poss[b.own.t]++; if (m > (this.lm || 0)) { this.lm = m; this.calmDown(); for (const T of this.T) T.n = T.on.filter(p => !p.off).length; this.mom.push(+(this.thr[0] - this.thr[1]).toFixed(3)); this.thr = [0, 0]; if (m % 5 === 0) this.coach(); } for (const p of this.P) if (!p.off) { p.sx += this.fx(p.t, p.x); p.sy += this.fy(p.t, p.y); p.sn++; } }
      this.checkTime();
    }
    checkTime() {
      const lim = (this.half === 1 ? 45 + this.add[0] : 90 + this.add[1]) * 60; if (this.clock < lim || this.ph === 'half' || this.ph === 'goal') return;
      const b = this.ball; if (this.ph === 'dead' && this.dead.k === 'pen') return; if (b.shot) return; if (b.own && this.fx(b.own.t, b.x) > 78 && this.clock < lim + 60) return;
      if (this.half === 1) { this.ph = 'half'; this.gt = 1.5; b.own = null; b.vx = b.vy = 0; this.log('half'); this.atHalf = true; }
      else this.finish();
    }
    second() {
      this.half = 2; this.clock = 45 * 60; this.lm = 45; this.dir = [-1, 1]; this.atHalf = false; for (const p of this.P) p.en = Math.min(1, p.en + .05);
      this.setDead('kick', 1, 52.5, 34, 1.5); this.place(true); this.log('second');
    }
    finish() {
      const ag = this.o.agg || [0, 0], tie = this.score[0] + ag[0] === this.score[1] + ag[1];
      this.ball.own = null; this.ball.vx = this.ball.vy = 0;
      if (this.o.ko && tie) { this.ph = 'pens'; this.pens = [[], []]; this.pt = 2; this.pi = 0; this.log('pens'); this.order = this.T.map(T => T.on.filter(p => !p.off).sort((x, y) => (y.a.fin + y.a.com + y.a.bpa * .5) - (x.a.fin + x.a.com + x.a.bpa * .5))); return; }
      this.end();
    }
    end() { this.done = true; this.ph = 'end'; for (const p of this.P) if (p.m1 === null) p.m1 = 90; this.final(); this.log('end'); }
    final() {
      for (const t of [0, 1]) { const gc = this.score[1 - t], df = Math.sign(this.score[t] - gc); for (const p of this.T[t].all) if (p.played) { if (gc === 0 && D.LINE[p.pos] < 2) p.rt += p.pos === 'GOL' ? .6 : .4; p.rt += df * .22; p.rt = clamp(Math.round(p.rt * 10) / 10, 3, 10); } }
      const all = this.T[0].all.concat(this.T[1].all).filter(p => p.played); this.mvp = all.sort((a, b) => b.rt - a.rt || b.g - a.g)[0].id;
    }
    penStep() {
      this.pt -= DT; const b = this.ball, i = this.pi, t = i % 2, kicker = this.order[t][Math.floor(i / 2) % this.order[t].length], gk = this.gk(1 - t);
      this.dir = [1, -1]; const gx = L, sx = L - 11; this.P.forEach((p, j) => { p.vx = p.vy = 0; if (p === kicker) { const u = clamp((2 - this.pt) / 1.2, 0, 1); p.x = lerp(sx - 6, sx - .6, u); p.y = 34; } else if (p === gk) { if (this.pt > .6) { p.x = gx - .4; p.y = 34; } } else { p.x = lerp(p.x, 46 + (p.t ? 8 : 0), .1); p.y = lerp(p.y, 22 + (j % 11) * 2.2, .1); } });
      if (this.pt > .6) { b.x = sx; b.y = 34; b.z = 0; this.pk = null; return; }
      if (!this.pk) {
        this.pk = this.penKick(kicker, gk);
      }
      const u = clamp((.6 - this.pt) / .4, 0, 1); if (u >= 1 && this.pk.ok === undefined) { this.pk.miss = !this.pk.on; this.pk.ok = this.pk.on && !this.penSave(this.pk, gk); } b.x = u < 1 ? lerp(sx, gx - .6, u) : this.pk.ok || this.pk.miss ? gx + .8 : gx - .6; b.y = lerp(34, this.pk.ay, u); b.z = u * this.pk.az; gk.y = lerp(34, 34 + this.pk.gs * 2.3, u); gk.anim = .4;
      if (this.pt <= 0) {
        this.pens[t].push(this.pk.ok ? 1 : 0); this.log('pen1', { t, p: kicker.id, ok: this.pk.ok, miss: this.pk.miss, ps: this.pens.map(a => FP.sum(a)) });
        this.pi++; this.pt = 2; const [a, c] = this.pens, sa = FP.sum(a), sc = FP.sum(c), n = Math.max(5, a.length), la = n - a.length, lc = n - c.length;
        if ((a.length >= 5 && c.length === a.length && sa !== sc) || (a.length <= 5 && (sa > sc + lc || sc > sa + la))) this.end();
      }
    }

    /* ---------- bola parada ---------- */
    setDead(k, t, x, y, wait, who) {
      const b = this.ball; b.own = null; b.vx = b.vy = b.vz = 0; b.z = 0; b.x = x; b.y = y; b.pass = null; b.shot = null; this.ph = 'dead';
      const T = this.T[t], on = T.on.filter(p => !p.off); let tk = who; const best = f => on.filter(p => p.pos !== 'GOL').sort((p, q) => f(q) - f(p))[0], tkr = n => on.find(p => p.id === T.takers[n]);
      if (!tk) {
        if (k === 'gk') tk = this.gk(t); else if (k === 'corner') tk = tkr('cor') || best(p => p.a.cru + p.a.bpa * .6 - (p.a.cab > .65 ? .3 : 0)); else if (k === 'pen') tk = tkr('pen') || best(p => p.a.fin + p.a.com + p.a.bpa * .5);
        else if (k === 'fk') tk = this.fx(t, x) > 68 ? tkr('fal') || best(p => p.a.bpa * 2 + p.a.cru) : on.slice().sort((p, q) => hyp(p.x - x, p.y - y) - hyp(q.x - x, q.y - y))[0];
        else if (k === 'kick') tk = best(p => p.slot.y + (Math.abs(p.slot.x - .5) < .2 ? .2 : 0)); else tk = on.filter(p => p.pos !== 'GOL').sort((p, q) => hyp(p.x - x, p.y - y) - hyp(q.x - x, q.y - y))[0];
      }
      this.dead = { k, t, x, y, t0: wait, left: wait, tk: tk || on[0], w: 0 }; this.plan(this.dead);
    }
    // jogada ensaiada: escolhe a cobrança antes, para o time se posicionar de acordo
    plan(d) {
      const t = d.t, T = this.T[t], r = this.r, px = this.fx(t, d.x), py = this.fy(t, d.y), on = T.on.filter(p => !p.off && p.pos !== 'GOL' && p !== d.tk), wide = px > 70 && Math.abs(py - GY) > 13;
      if (d.k === 'corner' || (d.k === 'fk' && wide)) {
        const pref = d.k === 'corner' && !T.auto ? T.sp.cor : 0; d.rt = pref && r.chance(.8) ? ['mid', 'near', 'far', 'short', 'edge'][pref] : r.w(['mid', 'near', 'far', 'short', 'edge'], k => ({ mid: 4, near: 2.2, far: 2.2, short: d.k === 'corner' ? 1.5 : 0, edge: 1.2 })[k]);
        const mid = on.filter(p => p.slot.y > .3 && p.slot.y < .86); if (d.rt === 'short') d.to = mid.slice().sort((a, b) => (b.a.cru + b.a.pas) - (a.a.cru + a.a.pas))[0]; else if (d.rt === 'edge') d.to = mid.slice().sort((a, b) => (b.a.lon + b.a.fin * .5) - (a.a.lon + a.a.fin * .5))[0]; if ((d.rt === 'short' || d.rt === 'edge') && !d.to) d.rt = 'mid';
      }
      if (d.k === 'throw' && px > 82 && d.tk && (T.sp.lat === 1 || (T.sp.lat !== 2 && d.tk.a.for > .6 && r.chance(.6)))) d.long = true;
      if (d.k === 'fk' && !wide && px > 72 && hyp(L - px, py - GY) < 31) d.wl = this.T[1 - t].on.filter(p => !p.off && p.pos !== 'GOL').sort((a, b) => hyp(a.x - (d.x + this.dir[t] * 9), a.y - d.y) - hyp(b.x - (d.x + this.dir[t] * 9), b.y - d.y)).slice(0, hyp(L - px, py - GY) < 24 ? 4 : 3);
    }
    routine(p, d) {
      const t = p.t, T = this.T[t], k = d.rt || 'mid', q = d.to, b = this.ball;
      if ((k === 'short' || k === 'edge') && q && !q.off) { this.kick(p); const dd = hyp(q.x - b.x, q.y - b.y), v0 = clamp(Math.sqrt(25 + 7.2 * dd) * 1.12, 8, 26), a = Math.atan2(q.y - b.y, q.x - b.x) + this.r.g(0, .03); b.vx = Math.cos(a) * v0; b.vy = Math.sin(a) * v0; this.setPass(p, q, { th: .05 }); if (d.k === 'corner') for (const z of T.on) z.offs = false; q.fst = this.tick; q.fk_ = k; this.log(k === 'short' ? 'curto' : 'ensaiada', { t, p: p.id, p2: q.id }); p.think = .5; return; }
      return this.cross(p, true, { kind: k === 'near' || k === 'far' ? k : 'mid' });
    }
    restart() {
      const d = this.dead, p = d.tk, b = this.ball, t = d.t; if (p.off) { this.setDead(d.k, t, d.x, d.y, .5); return; }
      if (hyp(p.x - d.x, p.y - d.y) > 1.6 && d.w < 35) { d.w++; d.left = DT; return; }
      this.ph = 'play'; p.x = clamp(d.x - this.dir[t] * .3, 0, L); p.y = d.y; b.own = null; b.last = p; b.lastT = t; b.x = d.x; b.y = d.y; b.tried = new Set([p.id]);
      const px = this.fx(t, d.x), py = this.fy(t, d.y);
      if (d.k === 'pen') return this.penalty(p);
      if (d.k === 'corner' || (d.k === 'fk' && px > 70 && Math.abs(py - GY) > 13)) { this.T[t].setp = 4; return this.routine(p, d); }
      if (d.k === 'throw' && px > 82 && d.long) { this.T[t].setp = 3; this.log('lateral', { t, p: p.id }); p.restart = true; this.cross(p, true, { v: 13, z: 1.4, kind: 'mid' }); p.restart = false; return; }
      if (d.k === 'fk' && px > 75 && hyp(L - px, py - GY) < 29) return this.shoot(p, { fk: true });
      b.own = p; p.think = 0; p.restart = true; if (!this.pass(p, d.k === 'throw' ? 'throw' : d.k)) { p.think = .2; } p.restart = false;
    }
    penKick(p, gk) {
      const sk = this.s(p, 'com') * .5 + this.s(p, 'fin') * .3 + this.s(p, 'bpa') * .2, side = this.r.pick([-1, 1]), ay = GY + side * this.r.f(1.7, 3) + this.r.g(0, clamp((1.12 - sk) * 1.15, .15, 1.2)), az = Math.max(.1, this.r.f(.2, 1.5) + this.r.g(0, clamp((1.1 - sk) * .8, .1, .8)));
      const read = this.r.chance(clamp(.46 + (this.s(gk, 'ant') - .62) * .5 + (this.s(gk, 'dec') - .62) * .2, .25, .75)), gs = read ? Math.sign(ay - GY) || side : -side; return { ay, az, gs, pw: .5 + p.a.for * .5, on: Math.abs(ay - GY) < GW && az < 2.44 };
    }
    penSave(k, gk) { const d = Math.abs(k.ay - (GY + k.gs * 2.2)); return this.r.chance(d > 2.2 + this.s(gk, 'ref') ? .02 : clamp(.5 + (this.s(gk, 'ref') - .62) * .9 + (this.s(gk, 'man') - .62) * .25 - d * .16 - (k.pw - .82) * .5 - (k.az > 1.6 ? .12 : 0), .05, .85)); }
    penalty(p) {
      const gk = this.gk(1 - p.t), b = this.ball, xg = .76, k = this.penKick(p, gk); this.stat(p, xg, k.on); const sh = this.shots[this.shots.length - 1], gx = this.fx(p.t, L), sp = 20 + p.a.for * 5, dx = gx - b.x, dy = this.fy(p.t, k.ay) - b.y, tt = hyp(dx, dy) / sp; b.vx = dx / tt; b.vy = dy / tt; b.vz = (k.az + 4.9 * tt * tt) / tt;
      b.shot = { p, xg, sh, pen: true, pk: k, on: k.on, ay: k.ay, az: k.az, t0: tt, as: null }; gk.ty = this.fy(p.t, GY + k.gs * 2.4); gk.tx = gk.x; gk.dive = .7; gk.anim = .7;
    }

    /* ---------- cérebro: posicionamento sem bola ---------- */
    think() {
      const b = this.ball, dead = this.ph === 'dead' ? this.dead : null;
      const pt = b.own ? b.own.t : dead ? dead.t : b.lastT; this.pt_ = pt;
      const ln = [this.line(0), this.line(1)];
      // trajetória: quem chega primeiro na bola solta
      let ch = [null, null];
      if (!b.own && this.ph === 'play') ch = [this.chaser(0), this.chaser(1)];
      for (const t of [0, 1]) {
        const T = this.T[t], tac = T.tac, at = pt === t, bx = this.fx(t, b.x), by = this.fy(t, b.y), men = (tac.men - 2), on = T.on; if (T.setp > 0) T.setp -= .3;
        const defL = at ? clamp(bx * .56 + 9 + (tac.lin - 2) * 1.3 + men * 2.5, 17, 60) : clamp(bx * .52 + 1 + (tac.lin - 2) * 3 * clamp((bx - 22) / 35, 0, 1.4) + men * 1.2, 7, 48);
        const span = at ? 41 + men * 2 : 31 - (tac.lin - 2) * .6, wf = at ? .9 + (tac.wid - 2) * .05 : .66 + (tac.wid - 2) * .03, sh = at ? .1 : .3;
        let pres = null, cov = null; const pre = Math.min(4, tac.pre + (T.boost.press ? 1.5 : 0));
        if (!at && b.own && b.own.pos !== 'GOL') {
          const zone = 98 - pre * 14; // quanto maior a pressão, mais longe do próprio gol ela começa
          const c = on.filter(p => !p.off && p.pos !== 'GOL' && p.stun <= 0).map(p => [hyp(p.x - b.x, p.y - b.y) - (p.r.press || 0) * 3, p]).sort((x, y) => x[0] - y[0]);
          if (c[0] && (bx < 105 - zone + 48 || c[0][0] < 5)) pres = c[0][1]; if (c[1] && pres && (pre >= 3 || bx < 32) && c[1][0] < 7 + pre * 1.2 + this.s(c[1][1], 'tra') * 6) cov = c[1][1];
        }
        const marked = new Set();
        for (const p of on) {
          if (p.off) continue;
          if (p.pos === 'GOL') { this.gkThink(p, t, bx, by, at, ch[t]); continue; }
          if (dead && dead.tk === p) { p.tx = b.x - this.dir[t] * .4; p.ty = b.y; p.sp = 1; continue; }
          if (b.own === p) continue;
          if (ch[t] === p) { p.tx = p.ix; p.ty = p.iy; p.sp = 1.05; continue; }
          const s = p.slot, r = p.r; let px = defL + (s.y - .18) / .7 * span, py = GY + (s.x - .5) * W * wf + (by - GY) * sh, sp = .72;
          if (at) {
            const push = clamp((bx - 35) / 45, 0, 1); px += (r.fwd || 0) * 17 * push; py += (r.wide || 0) * (py > GY ? 1 : -1) * 11 * push;
            if (tac.foc !== 2) py += (tac.foc === 0 ? -5 : tac.foc === 3 ? 5 : (GY - py) * .15) * push;
            // infiltrações
            if (p.drop > 0) { px -= 8.5; sp = .9; } else if (p.run <= 0 && D.LINE[p.pos] === 3 && Math.abs(s.x - .5) < .25 && bx > 30 && bx < 68 && this.r.chance(.01 + (r.hold || 0) * .05)) p.drop = this.r.f(1.5, 2.6);
            if (p.run <= 0 && b.own && (p.pos === 'LD' || p.pos === 'LE') && bx > 45 && bx < 88 && Math.abs(by - GY) > 13 && (s.x > .5) === (by > GY) && D.LINE[b.own.pos] > 1 && this.fx(t, p.x) < bx + 2 && this.r.chance(.09 + (r.fwd || 0) * .08 + (r.wide || 0) * .05 + men * .01)) { p.run = this.r.f(2.4, 3.2); p.rs = false; p.ry = by > GY ? 64.5 : 3.5; p.ovl = this.tick; }
            if (p.run > 0) { px = Math.max(px, Math.min(ln[t] + (p.rs ? 9 : 2), bx + 26)); py = lerp(py, p.ry, .7); sp = 1; }
            else if (D.LINE[p.pos] > 1 && bx > 38 && this.r.chance((.018 + (r.run || 0) * .05 + men * .004) * clamp((L - ln[t]) / 30, .4, 1.7))) { p.run = this.r.f(1.5, 2.8); p.rs = this.r.chance(.3 + p.a.ant * .35); p.ry = GY + (py - GY) * (Math.abs(s.x - .5) > .25 && this.r.chance(.4) ? this.r.f(-.15, .3) : this.r.f(.25, .9)); }
            // enche a área quando a bola está no fundo
            if (bx > 80 && Math.abs(by - GY) > 10 && s.y > .5) { const far = s.x > .5 === by < GY; if (s.y > .75 || far || (r.run || 0) > .3) { px = Math.max(px, L - (s.y > .84 ? 7 : 12)); py = GY + (s.x - .5) * 16 + (far ? (by < GY ? 3 : -3) : 0); sp = .95; } }
            if (T.setp > 0 && s.y < .3 && Math.abs(s.x - .5) < .3) { px = Math.max(px, 94); sp = .9; }
            px = Math.min(px, p.run > 0 && p.rs ? 101 : Math.max(ln[t] - .6, bx - .5), 101.5);
            if (b.own) { const d = hyp(p.x - b.x, p.y - b.y); if (d < 7) { const ax = this.fx(t, p.x) - bx, ay = this.fy(t, p.y) - by; px += ax > 0 ? 3 : -2.5; py += ay > 0 ? 4 : -4; } }
          } else {
            px += (r.fwd || 0) * 2; if (s.y > .8) px = Math.max(px, Math.min(bx - 4, 46) + (tac.men >= 2 ? 6 : 1));
            if (p === pres) { const gx = b.own, vx = b.own.vx * .35, vy = b.own.vy * .35; const dg = hyp(this.fx(t, gx.x), this.fy(t, gx.y) - GY) || 1; px = this.fx(t, b.x + vx) - this.fx(t, gx.x) / dg * .8; py = this.fy(t, b.y + vy) - (this.fy(t, gx.y) - GY) / dg * .8; sp = 1 + (pre - 2) * .05; }
            else if (p === cov) { px = bx - 4; py = by + (by > GY ? -3 : 3); sp = .95; }
            else if (D.LINE[p.pos] < 2 || p.pos === 'VOL' || (r.press || 0) > .3 || (pre > 2 && D.LINE[p.pos] === 2)) {
              // marcação por zona: pega o atacante mais perigoso no setor
              let best = null, bs = 1e9; for (const q of this.T[1 - t].on) { if (q.off || q.pos === 'GOL' || marked.has(q) || q === b.own) continue; const qx = this.fx(t, q.x), qy = this.fy(t, q.y), dd = hyp(qx - px, (qy - py) * 1.1); if (dd < 13 && dd + qx * .25 < bs) { bs = dd + qx * .25; best = q; } }
              if (best) { marked.add(best); const qx = this.fx(t, best.x), qy = this.fy(t, best.y), dg = hyp(qx, qy - GY) || 1, gap = 1.1 + (1 - this.s(p, 'mar')) * 1.8 + (11 - T.n) * .5, w = clamp(1.15 + (pre - 2) * .09 - qx / 75, .35, .95); px = lerp(px, qx - qx / dg * gap, w); py = lerp(py, qy - (qy - GY) / dg * gap, w); sp = qx < 35 ? .98 : .85; }
            }
            if (bx < 22 && s.y < .6) px = Math.min(px, Math.max(bx + 3, 13));
            if (T.boost.press) sp *= 1.04;
          }
          const wob = this.tick * .012 + p.w; let er = at ? clamp(2.8 - this.s(p, 'tra') * 2.8, .3, 2.4) : clamp((1.06 - this.s(p, 'pos') * .55 - this.s(p, 'ant') * .2 - this.s(p, 'tra') * .45 + .13) * 4.2, .2, 3.4); er *= 1 + (11 - T.n) * .45; px += Math.sin(wob) * er; py += Math.cos(wob * 1.3) * er * 1.15;
          if (dead) {
            if (dead.k === 'kick') { px = Math.min(px * .82, 51); if (t !== dead.t && hyp(px - 52.5, py - 34) < 9.5) px = 42.5; sp = .9; }
            else if (dead.k === 'pen') { const pen = t === dead.t ? 87.5 : 17.5; px = t === dead.t ? Math.min(px, pen) : Math.max(px, pen); if (Math.abs(this.fx(dead.t, t === dead.t ? px : L - px) - 87) < 4) py = clamp(py, 14, 54); sp = .9; }
            else if (dead.k === 'corner' || (dead.k === 'fk' && this.fx(dead.t, b.x) > 70)) { sp = 1; if (t === dead.t) { if (s.y > .5 || (s.y < .22 && Math.abs(s.x - .5) < .3)) { px = 92 + (p.w % 1) * 6; py = GY + Math.sin(p.w * 7) * 8.5; } else px = Math.min(px, 66); } else if (s.y < .8) { px = 5 + (p.w % 1) * 7; py = GY + Math.sin(p.w * 5) * 8; } }
            if (t === dead.t && dead.to === p) { if (dead.rt === 'short') { px = Math.min(bx - 6, 97); py = by > GY ? by - 8.5 : by + 8.5; } else { px = 85.5; py = GY + (by > GY ? 3.5 : -3.5); } sp = 1; }
            if (t !== dead.t && dead.k !== 'kick') { const dx = this.fx(t, b.x), dy = this.fy(t, b.y), dd = hyp(px - dx, py - dy), mn = dead.k === 'throw' ? 3 : 9.2; if (dd < mn) { const u = (mn - dd) / (dd || 1); px += (px - dx || -1) * u; py += (py - dy || .3) * u; } const wi = dead.wl ? dead.wl.indexOf(p) : -1; if (wi >= 0) { const g = hyp(dx, dy - GY) || 1, ux = -dx / g, uy = (GY - dy) / g, o = (wi - (dead.wl.length - 1) / 2) * .95; px = dx + ux * 9.3 - uy * o; py = dy + uy * 9.3 + ux * o; sp = 1; } }
          }
          p.tx = this.fx(t, clamp(px, 1, 103.5)); p.ty = this.fy(t, clamp(py, 1.2, 66.8)); p.sp = sp;
        }
      }
    }
    gkThink(p, t, bx, by, at, ch) {
      if (p.dive > 0) { p.dive -= .3; p.sp = 1; return; } if (this.ball.own === p) return;
      if (this.dead && this.ph === 'dead' && this.dead.tk === p) { p.tx = this.ball.x; p.ty = this.ball.y; p.sp = .9; return; }
      const b = this.ball; if (ch === p && this.fx(t, p.ix) < 12.5 + this.s(p, 'sai') * 7 + (p.r.sweep || 0) * 12 && Math.abs(this.fy(t, p.iy) - GY) < 22) { p.tx = p.ix; p.ty = p.iy; p.sp = 1.05; return; }
      let out = clamp(1 + (bx - 20) * .13, .8, p.r.sweep ? 20 : 12); if (at) out += 3;
      if (!at && b.own && bx < 17 && Math.abs(by - GY) < 11) { const cover = this.T[t].on.some(q => q !== p && !q.off && hyp(q.x - b.x, q.y - b.y) < 2.2); out = cover ? 2.2 : clamp(bx * (.25 + this.s(p, 'sai') * .46), 1.5, 7.5); }
      const dx = bx + 1, dy = by - GY, u = out / Math.max(6, hyp(dx, dy)); p.tx = this.fx(t, clamp(dx * u, .5, 24)); p.ty = this.fy(t, GY + clamp(dy * u, -3.2, 3.2)); p.sp = .9;
    }
    chaser(t) {
      const b = this.ball; let best = null, bt = 1e9; const pa = b.pass;
      const traj = []; { let x = b.x, y = b.y, z = b.z, vx = b.vx, vy = b.vy, vz = b.vz; for (let i = 0; i < 14; i++) { for (let j = 0; j < 2; j++) { x += vx * .125; y += vy * .125; z += vz * .125; if (z <= 0) { z = 0; vz = vz < -2 ? -vz * .45 : 0; const v = hyp(vx, vy), f = Math.max(0, 1 - 3.6 * .125 / (v || 1)); vx *= f; vy *= f; } else vz -= 1.225; } traj.push([clamp(x, 0, L), clamp(y, 0, W), z]); } }
      for (const p of this.T[t].on) {
        if (p.off || p.stun > .3) continue; const v = this.vmax(p) * .92; let hit = null;
        for (let i = 0; i < traj.length; i++) { if (traj[i][2] > 2.2) continue; const tt = (i + 1) * .25, d = hyp(traj[i][0] - p.x, traj[i][1] - p.y) - .7; if (d / v <= tt) { hit = [tt, traj[i]]; break; } }
        if (!hit) hit = [3.5 + hyp(traj[13][0] - p.x, traj[13][1] - p.y) / v, traj[13]];
        let c = hit[0]; if (pa && pa.to === p) c -= 1.2; if (p.pos === 'GOL' && this.fx(t, hit[1][0]) > 16) c += p.r.sweep ? 1 : 3; if (pa && pa.t === t && pa.p === p) c += .8;
        if (c < bt) { bt = c; best = p; p.ix = hit[1][0]; p.iy = hit[1][1]; }
      }
      if (best && b.shot && best.pos !== 'GOL') return null; return best;
    }
    move() {
      const b = this.ball;
      for (const p of this.P) {
        if (p.off) continue; let vm = this.vmax(p) * p.sp; if (p.stun > 0) vm *= .15; if (b.own === p) vm *= .84 + p.a.dri * .1;
        let dx = p.tx - p.x, dy = p.ty - p.y; const d = hyp(dx, dy), want = Math.min(vm, d * 2.6), ac = (5.5 + p.a.ace * 6) * DT; if (d > .01) { dx = dx / d * want; dy = dy / d * want; }
        let ax = dx - p.vx, ay = dy - p.vy; const am = hyp(ax, ay); if (am > ac) { ax *= ac / am; ay *= ac / am; } p.vx += ax; p.vy += ay; p.x = clamp(p.x + p.vx * DT, -1.5, L + 1.5); p.y = clamp(p.y + p.vy * DT, -1.5, W + 1.5);
        const v = hyp(p.vx, p.vy); if (v > .6) p.hd = Math.atan2(p.vy, p.vx); else p.hd = Math.atan2(b.y - p.y, b.x - p.x);
        const u = v / 8, T = this.T[p.t]; p.en = Math.max(.2, p.en - DT * (.00014 + .00084 * u * u) * (2.05 - p.a.res * 1.77) * (1 + (11 - T.n) * .3) * (1 + (T.tac.lin - 2) * .03 + (T.tac.pre - 2) * .045 + (T.tac.tem - 2) * .035) * (T.boost.cost || 1));
      }
      // evita jogadores sobrepostos
      for (let i = 0; i < this.P.length; i++) for (let j = i + 1; j < this.P.length; j++) { const p = this.P[i], q = this.P[j]; if (p.off || q.off) continue; const dx = q.x - p.x, dy = q.y - p.y; if (Math.abs(dx) < .9 && Math.abs(dy) < .9) { const d = hyp(dx, dy) || .01; if (d < .9) { const u = (.9 - d) / 2 / d; p.x -= dx * u; p.y -= dy * u; q.x += dx * u; q.y += dy * u; } } }
    }

    /* ---------- bola rolando ---------- */
    play() {
      const b = this.ball, o = b.own;
      if (o) {
        if (o.off) { b.own = null; return; } o.think -= DT; const c = Math.cos(o.hd), s = Math.sin(o.hd); b.x = clamp(o.x + c * .55, .05, L - .05); b.y = clamp(o.y + s * .55, .05, W - .05); b.z = 0; b.vx = o.vx; b.vy = o.vy;
        this.thr[o.t] += threat(this.fx(o.t, b.x), this.fy(o.t, b.y)) * DT * .12; if (this.fx(o.t, b.x) > 68) this.T[o.t].side[this.fy(o.t, b.y) < 22 ? 0 : this.fy(o.t, b.y) > 46 ? 2 : 1] += DT;
        this.tackles(o); if (b.own === o && this.ph === 'play' && o.think <= 0) this.decide(o); return;
      }
      if (this.tick - (b.tt || 0) > 7) { b.tt = this.tick; b.tried.clear(); } const g = 9.8; b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
      if (b.z <= 0) { b.z = 0; if (b.vz < -2) b.vz = -b.vz * .48; else b.vz = 0; const v = hyp(b.vx, b.vy), f = Math.max(0, 1 - (this.wet ? 2.9 : 3.6) * DT / (v || 1)); b.vx *= f; b.vy *= f; } else { b.vz -= g * DT; b.vy += this.wind * DT; }
      if (b.shot) { if (this.shotTick()) return; } if (this.out()) return; if (this.ph === 'play' && !b.own) this.contact();
    }
    out() {
      const b = this.ball; if (b.x >= 0 && b.x <= L && b.y >= 0 && b.y <= W) return false; const lt = b.lastT;
      if (b.shot) this.shotEnd('off');
      if (b.x < 0 || b.x > L) {
        const att = (b.x > L) === (this.dir[0] > 0) ? 0 : 1, gx = b.x > L ? L : 0; // time que ataca esse gol
        if (Math.abs(b.y - GY) < GW && b.z < 2.44 && !b.shot && b.last) { if (lt === att) { this.goal(b.last, null, .1); } else this.goal(b.last, null, .05, true); return true; }
        if (lt === att) this.setDead('gk', 1 - att, gx ? L - 5.5 : 5.5, GY + (b.y > GY ? 6 : -6), 1.8);
        else { this.T[att].st.co++; this.log('corner', { t: att }); this.setDead('corner', att, gx ? L - .3 : .3, b.y > GY ? W - .3 : .3, 2.6); }
      } else this.setDead('throw', 1 - lt, clamp(b.x, 1, L - 1), b.y < 0 ? .2 : W - .2, 1);
      return true;
    }
    contact() {
      const b = this.ball, v = hyp(b.vx, b.vy); let near = [];
      for (const p of this.P) { if (p.off || p.stun > 0 || b.tried.has(p.id) || (b.shot && (p.t === b.shot.p.t || p.pos === 'GOL'))) continue; const d = hyp(p.x - b.x, p.y - b.y), gkIn = p.pos === 'GOL' && this.fx(p.t, p.x) < 16.5; const rch = gkIn ? 1.5 : .95 + (v > 12 ? .2 : 0), top = gkIn ? 2.7 : 1.35 + p.h / 100 * .35 + p.a.imp * .55; if (d < rch && b.z < top) near.push([d, p]); }
      if (!near.length) return;
      if (b.z > 1.05) {
        // disputa aérea
        const gk = near.find(n => n[1].pos === 'GOL' && this.fx(n[1].t, n[1].x) < 16.5); let w;
        if (gk && this.r.chance(.42 + this.s(gk[1], 'aer') * .5)) { this.hold(gk[1]); gk[1].rt += .06; this.log('claim', { t: gk[1].t, p: gk[1].id }); return; }
        if (gk) { b.tried.add(gk[1].id); near = near.filter(n => n !== gk); if (!near.length) return; }
        w = this.r.w(near.map(n => n[1]), p => Math.pow(this.s(p, 'cab') * .45 + this.s(p, 'imp') * .25 + this.s(p, 'for') * .15 + (p.h - 165) / 120 + (p.r.air || 0) * .1, 5)); near.forEach(n => b.tried.add(n[1].id));
        return this.header(w);
      }
      near.sort((x, y) => x[0] - y[0]);
      for (const [, p] of near) {
        const mine = p.t === b.lastT, pa = b.pass; b.tried.add(p.id); let pr;
        if (p.pos === 'GOL' && this.fx(p.t, p.x) < 16.5) pr = v > 18 ? .8 : .97; else if (mine) pr = clamp(.97 - Math.max(0, v - 9) * .022 + (this.s(p, 'tec') - .6) * .25 + (pa ? pa.q * .25 : 0), .5, .99); else pr = clamp((v < 5 ? .85 : .36 - (v - 8) * .025) + (this.s(p, 'ant') - .6) * .7 - (pa ? pa.q * 1.1 : 0), .04, .92);
        if (!this.r.chance(pr)) { if (v > 8 && this.r.chance(.5)) { b.vx *= .45; b.vy = b.vy * .45 + this.r.f(-4, 4); b.last = p; b.lastT = p.t; if (pa && !mine) this.passEnd(false); } continue; }
        if (mine && pa && p.offs) { this.passEnd(false); this.T[p.t].st.of++; this.log('offside', { t: p.t, p: p.id }); return this.setDead('fk', 1 - p.t, clamp(p.x, 3, L - 3), p.y, 1.6); }
        if (mine && pa && b.z > .3 && this.fx(p.t, p.x) > 86 && hyp(L - this.fx(p.t, p.x), this.fy(p.t, p.y) - GY) < 15 && this.r.chance(.25 + this.s(p, 'tec') * .4)) { this.passEnd(true, p); return this.shoot(p, { vol: true }); }
        if (pa) { if (mine) { this.passEnd(true, p); } else { this.passEnd(false); p.int++; p.rt += .05; const ix = this.fx(p.t, p.x); if (v > 7 && (ix < 38 || ix > 60) && this.r.chance(.3)) this.log('intercept', { t: p.t, p: p.id, p2: pa.p.id }); } }
        this.take(p); return this.touch(p, v, mine);
      }
    }
    passEnd(ok, rc) {
      const pa = this.ball.pass; if (!pa) return; const T = this.T[pa.t]; if (ok) { pa.p.pk++; T.st.pk++; pa.p.rt += .009; if (rc) { const o = pa.o || {}, rx = this.fx(pa.t, rc.x), ids = { t: pa.t, p: pa.p.id, p2: rc.id }; if (pa.p.wallFor === rc && this.tick - pa.p.wallT < 70) { pa.p.wallFor = null; if (rx > 48) { this.log('tabela', ids); rc.rt += .03; pa.p.rt += .02; } } else if (rc.ovl && this.tick - rc.ovl < 80 && rx > 55) { rc.ovl = 0; this.log('ultrap', ids); } else if (o.sw && this.r.chance(.7)) this.log('virada', ids); else if (o.thr && rx > 62 && this.r.chance(.6)) this.log('enfiada', ids); else if (o.lay && rx > 50) this.log('pivo', ids); else if (o.ground === false && o.d > 36 && rx > 55 && this.r.chance(.5)) this.log('lancamento', ids); rc.from = pa.p; rc.fromT = this.tick; const g = threat(this.fx(pa.t, rc.x), this.fy(pa.t, rc.y)); if (g - pa.th > .05) pa.p.rt += .04; } } else pa.p.rt -= .016; this.ball.pass = null;
    }
    take(p) { const b = this.ball; if (b.shot && b.shot.sh) { const s = b.shot; s.sh.res = 'block'; if (s.on) { s.p.so--; this.T[s.p.t].st.so--; } } const sw = b.lastT !== p.t; b.own = p; b.last = p; b.lastT = p.t; b.pass = null; b.shot = null; b.vz = 0; b.z = 0; if (sw) { this.turn = this.tick; this.T[p.t].ctr = 25; p.from = null; } p.think = p.pos === 'GOL' ? 1.1 : this.r.f(.15, .5) + (1 - this.s(p, 'tec')) * .35; p.carry = null; }
    hold(p) { this.passEnd(false); this.take(p); p.think = 1.3; }
    // primeiro toque: bate de primeira, mata mal, devolve a tabela ou domina já saindo para o espaço
    touch(p, v, mine) {
      if (p.pos === 'GOL' || this.ball.own !== p) return; const t = p.t, x = this.fx(t, p.x), y = this.fy(t, p.y), [od] = this.opp(p, 5), b = this.ball, r = this.r, ctl = this.s(p, 'tec') * .6 + this.s(p, 'com') * .2 + this.s(p, 'agi') * .2, gd = hyp(L - x, y - GY);
      if (p.fst && this.tick - p.fst < 45) { const k = p.fk_; p.fst = 0; p.fk_ = null; if (k === 'short') { if (x > 78 && Math.abs(y - GY) > 12) return this.cross(p, false, {}); } else if (gd < (k === 'edge' ? 30 : 17) && r.chance(k === 'edge' ? .8 : .4 + this.s(p, 'fin') * .4)) return this.shoot(p, { first: true }); }
      if (r.chance(clamp(.005 + Math.max(0, v - 12) * .007 + (od < 2.5 ? .02 : 0) + (.62 - ctl) * .3 + (this.wet ? .01 : 0), .002, .16))) { const a = p.hd + r.f(-1.1, 1.1), sp = r.f(3, 6.5); b.own = null; b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.last = p; b.lastT = t; b.tried = new Set([p.id]); b.tt = this.tick; p.stun = .2; p.rt -= .02; if (x > 50 && r.chance(.5)) this.log('mau', { t, p: p.id }); return; }
      if (p.wallFor && this.tick - p.wallT < 40) { p.think = Math.min(p.think, .12); return; }
      if (mine && od > 2.2 && ctl > .56 && r.chance(.14 + (ctl - .56) * 1.5)) {
        const ga = Math.atan2(GY - y, L + 2 - x); let ba = ga, bs = -1; for (const da of [0, .7, -.7, 1.3, -1.3]) { const a = ga + da, nx = x + Math.cos(a) * 6, ny = y + Math.sin(a) * 6; if (ny < 2 || ny > 66 || nx > 103) continue; let m = 99; for (const q of this.T[1 - t].on) if (!q.off) { const d = hyp(this.fx(t, q.x) - nx, this.fy(t, q.y) - ny); if (d < m) m = d; } const s = m - Math.abs(da) * 1.5; if (s > bs) { bs = s; ba = a; } }
        if (bs > 3.5) { const d = this.dir[t]; p.tx = this.fx(t, clamp(x + Math.cos(ba) * 8, 1, 104)); p.ty = this.fy(t, clamp(y + Math.sin(ba) * 8, 1, 67)); p.sp = 1; p.shield = .5; p.think = Math.max(p.think, .45); p.vx = d * Math.cos(ba) * 4; p.vy = d * Math.sin(ba) * 4; if (x > 45 && r.chance(.3)) this.log('dominio', { t, p: p.id }); }
      } else if (od < 2 && this.s(p, 'dec') > .62 && r.chance(.35)) p.think = .06;
    }

    /* ---------- decisão de quem tem a bola ---------- */
    opp(p, r) { let n = 0, m = 99; for (const q of this.T[1 - p.t].on) if (!q.off) { const d = hyp(q.x - p.x, q.y - p.y); if (d < m) m = d; if (d < r) n++; } return [m, n]; }
    decide(p) {
      const t = p.t, T = this.T[t], tac = T.tac, r = p.r, x = this.fx(t, p.x), y = this.fy(t, p.y), [od, on] = this.opp(p, 4), men = tac.men - 2, rnd = this.r, dec = this.s(p, 'dec');
      p.think = clamp(rnd.f(.35, .8) - (tac.tem - 2) * .05 + (T.boost.calm ? .1 : 0) + (.65 - dec) * 1.9, .12, 1.5);
      if (p.pos === 'GOL') { this.pass(p, 'gk'); return; }
      const nz = u => u * (1 + rnd.g(0, clamp(.72 - dec * .72, .04, .55) * (od < 3 ? 1.6 - this.s(p, 'com') * .6 : .9))), gd = hyp(L - x, y - GY), here = threat(x, y), opts = [];
      // chute
      if (gd < 32 && x < L - .5) {
        let xg = xgAt(x, y); let bl = 0; for (const q of this.T[1 - t].on) if (!q.off && q.pos !== 'GOL') { const qx = this.fx(t, q.x), qy = this.fy(t, q.y); if (qx > x) { const u = (qx - x) / (L - x), ly = lerp(y, GY, u); if (Math.abs(qy - ly) < .9 + u * 2) bl++; } }
        const skl = gd > 17 ? this.s(p, 'lon') : this.s(p, 'fin'); let u = xg * (.72 + skl * .55) * Math.pow(.78, bl) * (1 + (r.shoot || 0) + men * .06 + (p.tr.includes('fominha') ? .35 : p.tr.includes('garcom') ? -.2 : 0)); if (gd < 13) u *= 1.35; if (gd > 24) u *= .75; opts.push([nz(u), 'shoot']);
      }
      // cruzamento
      if (x > 76 && Math.abs(y - GY) > 15) { let n = 0; for (const q of T.on) if (!q.off && q !== p) { const qx = this.fx(t, q.x), qy = this.fy(t, q.y); if (qx > 89 && Math.abs(qy - GY) < 12) n++; } if (n) opts.push([nz((.07 + n * .035) * (.6 + this.s(p, 'cru') * .7) * (1 + (r.cross || 0) + (tac.dir - 2) * .12)), 'cross']); }
      else if (x > 60 && Math.abs(y - GY) > 18 && od > 2) { let n = 0; for (const q of T.on) if (!q.off && q !== p && this.fx(t, q.x) > 86 && Math.abs(this.fy(t, q.y) - GY) < 12) n++; if (n) opts.push([nz((.022 + n * .012) * (.5 + this.s(p, 'cru') * .7) * (1 + (r.cross || 0) + (tac.dir - 2) * .2)), 'early']); }
      if (x > 91 && Math.abs(y - GY) > 5 && Math.abs(y - GY) < 24) { let bq = null, bs = 0; for (const q of T.on) if (!q.off && q !== p) { const qx = this.fx(t, q.x), qy = this.fy(t, q.y); if (qx > 83 && qx < x - 1.5 && Math.abs(qy - GY) < 10) { const m = this.opp(q, 3)[0], s = m * (1.2 - Math.abs(qy - GY) / 20); if (m > 1.3 && s > bs) { bs = s; bq = q; } } } if (bq) opts.push([nz((.09 + Math.min(bs, 6) * .02) * (.6 + this.s(p, 'pas') * .4 + this.s(p, 'vis') * .3)), 'cutback', bq]); }
      // conduzir / driblar
      { const miss = rnd.g(0, clamp(.5 - dec * .56, .01, .3)), ga = Math.atan2(GY - y, L + 2 - x); let best = null; const base = x > 82 && Math.abs(y - GY) > 18 ? ga : x < 78 ? ga * .35 : ga; for (const da of [0, .5, -.5, 1, -1]) { const a = base + da, nx = x + Math.cos(a) * 7, ny = y + Math.sin(a) * 7; if (ny < 2 || ny > 66 || nx > 104) continue; let sp = 99; for (const q of this.T[1 - t].on) if (!q.off) { const d = hyp(this.fx(t, q.x) - (x + Math.cos(a) * 4), this.fy(t, q.y) - (y + Math.sin(a) * 4)); if (d < sp) sp = d; } const pk = sp > 5 ? .97 : clamp(.42 + sp * .07 + (this.s(p, 'dri') * .6 + this.s(p, 'agi') * .2 + this.s(p, 'ace') * .2 - .55) * .9 + miss, .2, .97); const u = threat(nx, ny) * pk - (1 - pk) * threat(L - x, W - y) * .7 - Math.abs(da) * .0004; if (!best || u > best[0]) best = [u, a]; }
        if (best) opts.push([nz((best[0] > 0 ? best[0] * (1 + (r.drib || 0) + (T.ctr > 0 && this.tick - this.turn < 40 ? .12 : 0)) : best[0]) * (od < 1.6 ? .86 : 1)), 'carry', best[1]]); }
      // passe
      const ps = this.bestPass(p, {}); if (ps) opts.push([ps.u * (od < 2 ? 1.25 : 1) * (1 + (r.pass || 0) * .15), 'pass', ps]);
      if (x < 26 && od < 2.4 && rnd.chance(.25 + (r.clear || 0) + (1 - this.s(p, 'com')) * .4)) opts.push([1, 'clear']);
      if (x < 14 && od < 2 && rnd.chance(.3)) opts.push([1, 'clear']);
      // cera no fim, ganhando
      const lead = this.score[t] - this.score[1 - t]; if (this.clock > 82 * 60 && lead > 0 && x > 80 && tac.men < 2 && rnd.chance(.4)) { p.tx = this.fx(t, 103); p.ty = this.fy(t, y > GY ? 66 : 2); return; }
      opts.sort((a, c) => c[0] - a[0]); const o = opts[0]; if (!o) return;
      if (o[1] === 'shoot') return this.shoot(p, {}); if (o[1] === 'cross') return this.cross(p); if (o[1] === 'early') return this.cross(p, false, { early: true, kind: 'far' }); if (o[1] === 'cutback') return this.cutback(p, o[2]); if (o[1] === 'pass') return this.doPass(p, o[2]); if (o[1] === 'clear') return this.clear(p);
      const a = o[2]; p.tx = this.fx(t, clamp(x + Math.cos(a) * 9, 1, 104)); p.ty = this.fy(t, clamp(y + Math.sin(a) * 9, 1, 67)); p.sp = 1; p.think = Math.min(p.think, .4);
    }
    bestPass(p, o) {
      const t = p.t, T = this.T[t], tac = T.tac, x = this.fx(t, p.x), y = this.fy(t, p.y), men = tac.men - 2, pas = this.s(p, 'pas'), vis = this.s(p, 'vis'), dec = this.s(p, 'dec'), ln = this.line(t), opp = this.T[1 - t].on.filter(q => !q.off), gkk = o.k === 'gk'; let best = null;
      const lossHere = threat(L - x, W - y), [od0] = this.opp(p, 3); let crowd = 0; for (const e of opp) if (hyp(this.fx(t, e.x) - x, this.fy(t, e.y) - y) < 10) crowd++;
      for (const q of T.on) {
        if (q === p || q.off || (q.pos === 'GOL' && (x > 45 || gkk))) continue; const qx = this.fx(t, q.x), qy = this.fy(t, q.y), qvx = this.dir[t] * q.vx, qvy = this.dir[t] * q.vy;
        const offs = !o.thr && qx > ln + .2 && qx > x && qx > 52.5; if (offs && this.r.chance(.75 + vis * .22)) continue;
        const cs = [[qx + qvx * .6, qy + qvy * .6, 0]]; if (q.run > 0 && qx > x - 5) cs.push([Math.min(102, qx + 5 + Math.max(0, 102 - qx) * .27), lerp(qy, GY, .15), 1]);
        for (const [gx, gy, thr] of cs) {
          if (gx > 103.5 || gx < 1 || gy < 1 || gy > 67) continue; const d = hyp(gx - x, gy - y); if (d < 3 || d > (gkk ? 68 : 48) || (o.thr && d > 24)) continue;
          const ground = d < 33 && !(tac.dir === 4 && d > 22 && this.r.chance(.5)); let mg = 9; const v = ground ? 14.5 : 17;
          for (const e of opp) { const ex = this.fx(t, e.x) - x, ey = this.fy(t, e.y) - y, s = clamp((ex * (gx - x) + ey * (gy - y)) / d, 0, d); if (!ground && s < d - 6) continue; if (s < 1.2) continue; const pe = hyp(ex - (gx - x) * s / d, ey - (gy - y) * s / d), m = pe - (s / v) * 4.2 - .5; if (m < mg) mg = m; }
          let pr = sig(mg * .95 + (ground ? 1 : -.1)) * clamp(1.07 - d * (.0155 - pas * .0105), .3, .99); if (thr) pr *= (.5 + vis * .54) * clamp(.8 + (L - ln) / 130, .85, 1.2); if (!ground) pr *= .82 + q.a.tec * .12; pr = clamp(pr + this.r.g(0, clamp(.5 - dec * .56, .01, .3)), .03, .99);
          const th = threat(gx, gy), loss = threat(L - gx, W - gy) * .55 + lossHere * .25; let u = pr * th - (1 - pr) * loss * (1.5 - men * .04) + (gx - x) * .00022 * (.9 + tac.dir * .13 - men * (men < 0 ? .8 : .05)) * pr;
          u += pr * (x < 70 ? .006 : .003); const sw = !ground && Math.abs(gy - y) > 26 && mg > 5 && crowd > 1, lay = !!p.r.hold && od0 < 2.6 && gx < x - 2 && D.LINE[q.pos] === 2 && mg > 4; if (sw) u += .0035 * (1 + (tac.wid - 2) * .3); if (lay) u += .009; if (q.ovl && this.tick - q.ovl < 60) u += Math.abs(u) * .35 + .004;
          if (p.wallFor === q && this.tick - p.wallT < 45 && q.run > 0) u += Math.abs(u) * .45 + .006; else if (p.from === q && this.tick - p.fromT < 30) u *= .8; if (gkk && tac.dir < 2 && d < 25) u += .004; if (q.r.hold && tac.dir > 2) u += .003; if (tac.foc !== 2) u += (tac.foc === 1 ? (14 - Math.abs(gy - GY)) : tac.foc === 0 ? GY - gy : gy - GY) * .00006;
          u = u > 0 ? u * (1 + this.r.g(0, clamp(.62 - vis * .62, .04, .45))) : u; if (!best || u > best.u) best = { u, q, gx, gy, d, ground, pr, offs, thr, sw, lay, th: threat(x, y) };
        }
      }
      return best;
    }
    pass(p, k) {
      const ps = this.bestPass(p, { k, thr: k === 'throw' }); const t = p.t;
      if (k === 'gk' && (!ps || (this.r.chance(.26 + this.T[t].tac.dir * .08)))) { const g = this.T[t].on.filter(q => !q.off && q.slot.y > .5); const q = this.r.pick(g) || this.T[t].on[5]; return this.loft(p, q, this.fx(t, 50 + this.r.f(0, 16)), q.y + this.r.f(-4, 4)); }
      if (!ps) return false; this.doPass(p, ps, k); return true;
    }
    doPass(p, o, k) {
      const t = p.t, pas = this.s(p, o.ground ? 'pas' : 'vis') * .6 + this.s(p, 'tec') * .4, [od] = this.opp(p, 3), sd = .062 * Math.exp((.65 - pas) * 5) * (1 + clamp((3 - od) / 3, 0, 1) * clamp(2.6 - this.s(p, 'com') * 1.7 - this.s(p, 'tec') * 1.2, .1, 1.9)) * (this.wet ? 1.12 : 1) * (k === 'throw' ? .5 : 1) * this.hurry(p) * (1 + (this.T[t].tac.dir - 2) * .07);
      const gx = this.fx(t, o.gx), gy = this.fy(t, o.gy); if (!o.ground) return this.loft(p, o.q, gx, gy, o);
      this.kick(p); const b = this.ball, a = Math.atan2(gy - b.y, gx - b.x) + this.r.g(0, sd), d = hyp(gx - b.x, gy - b.y), v0 = clamp(Math.sqrt(25 + 2 * 3.6 * d) * (1 + this.r.g(0, clamp(.3 - pas * .32, .015, .2))) * (o.thr ? .94 : 1.05), 6, 25);
      b.vx = Math.cos(a) * v0; b.vy = Math.sin(a) * v0; b.vz = k === 'throw' ? 2 : 0; if (k === 'throw') b.z = 1; this.setPass(p, o.q, o);
      if (!k && o.q && o.q.pos !== 'GOL' && o.d < 20 && this.fx(t, p.x) > 34 && this.r.chance(.09 + (p.r.run || 0) * .25 + this.s(p, 'ant') * .12 + (this.T[t].tac.tem - 2) * .02)) { p.run = this.r.f(1.6, 2.4); p.rs = this.r.chance(.5); p.ry = lerp(this.fy(t, p.y), GY, .25); o.q.wallFor = p; o.q.wallT = this.tick; }
    }
    kick(p) { const b = this.ball; b.own = null; b.last = p; b.lastT = p.t; b.tried = new Set([p.id]); b.tt = this.tick; b.shot = null; p.tk = .3; b.z = 0; for (const q of this.P) q.offs = false; this.T[p.t].ctr = 0; }
    setPass(p, q, o) { const t = p.t, ln = this.line(t), bx = this.fx(t, p.x); this.ball.pass = { p, to: q, t, o, th: o ? o.th : 0, q: this.s(p, 'pas') * .7 + this.s(p, 'vis') * .3 - MID }; p.ps++; this.T[t].st.ps++; if (!this.dead || this.dead.k !== 'throw' || this.ph !== 'play' || !p.restart) for (const r of this.T[t].on) { const mg = this.fx(t, r.x) - Math.max(ln, bx), j = this.r.g(.05, .16); r.offs = !r.off && mg > j && this.fx(t, r.x) > 52.5; r.mg = this.fx(t, r.x) > 52.5 ? mg : -9; r.mgT = this.tick; } }
    loft(p, q, gx, gy, o) {
      this.kick(p); const b = this.ball, sk = this.s(p, p.pos === 'GOL' ? 'rep' : 'pas'), d0 = hyp(gx - b.x, gy - b.y), er = d0 * .092 * Math.exp((.65 - sk) * 2.8) * this.hurry(p); gx += this.r.g(0, er); gy += this.r.g(0, er); const d = hyp(gx - b.x, gy - b.y), v = clamp(12 + d * .16, 12, 22), t = d / v; b.vx = (gx - b.x) / t; b.vy = (gy - b.y) / t; b.vz = 4.9 * t; b.z = .1; this.setPass(p, q, o); return true;
    }
    // pressão alta aperta quem está com a bola longe do ataque; time que espera deixa passar com calma
    hurry(p) { const x = this.fx(p.t, p.x); if (x > 72 || p.pos === 'GOL') return 1; const pre = this.T[1 - p.t].tac.pre + (this.T[1 - p.t].boost.press ? 1 : 0) - 2; return 1 + clamp((9 - this.opp(p, 9)[0]) / 6, 0, 1) * pre * .13; }
    clear(p) { this.loft(p, null, p.x + this.dir[p.t] * this.r.f(28, 48), p.y + this.r.f(-22, 22)); this.ball.pass = null; }
    cutback(p, q) { const t = p.t, b = this.ball; this.kick(p); const gx = q.x + q.vx * .3, gy = q.y + q.vy * .3, d = hyp(gx - b.x, gy - b.y), sk = this.s(p, 'pas') * .6 + this.s(p, 'tec') * .4, a = Math.atan2(gy - b.y, gx - b.x) + this.r.g(0, .07 * Math.exp((.65 - sk) * 4)), v0 = clamp(Math.sqrt(25 + 7.2 * d) * 1.15, 8, 24); b.vx = Math.cos(a) * v0; b.vy = Math.sin(a) * v0; this.setPass(p, q, { th: .08 }); q.fst = this.tick; q.fk_ = null; this.log('cutback', { t, p: p.id, p2: q.id }); p.think = .5; }
    cross(p, setp, o) {
      o = o || {}; const t = p.t, T = this.T[t], side = this.fy(t, p.y) > GY ? 1 : -1, kind = o.kind || this.r.w(['mid', 'near', 'far'], k => k === 'mid' ? 5 : k === 'near' ? 2 : 3), spot = kind === 'near' ? [98.3, GY + side * 3.4] : kind === 'far' ? [96.8, GY - side * 4.6] : null, c = T.on.filter(q => !q.off && q !== p && this.fx(t, q.x) > 84 && Math.abs(this.fy(t, q.y) - GY) < 15); const q = c.length ? (spot ? c.slice().sort((a, e) => hyp(this.fx(t, a.x) - spot[0], this.fy(t, a.y) - spot[1]) - hyp(this.fx(t, e.x) - spot[0], this.fy(t, e.y) - spot[1]))[0] : this.r.w(c, q => .3 + q.a.cab + q.a.imp * .5 + (q.r.air || 0))) : T.on.find(q => q.slot.y > .8 && !q.off) || T.on[9];
      let gx = clamp(this.fx(t, q.x) + 1, 90, 99.5), gy = clamp(this.fy(t, q.y), 24, 44); if (spot) { gx = lerp(gx, spot[0], setp ? .75 : .5); gy = lerp(gy, spot[1], setp ? .75 : .5); if (setp) { q.run = 1.2; q.rs = true; q.ry = gy; } } const sk = this.s(p, 'cru') * .75 + this.s(p, 'bpa') * .25; this.kick(p); const b = this.ball, er = 3.2 * Math.exp((.65 - sk) * 2.4); const X = this.fx(t, gx + this.r.g(0, er)), Y = this.fy(t, gy + this.r.g(0, er)), d = hyp(X - b.x, Y - b.y), v = o.v || 17.5, tt = Math.max(.6, d / v), z = o.z || 1.7;
      b.vx = (X - b.x) / tt; b.vy = (Y - b.y) / tt; b.vz = (z + 4.9 * tt * tt) / tt; b.z = .1; this.setPass(p, q, { th: .08 }); if (setp && this.dead.k === 'corner') for (const r of T.on) r.offs = false; b.crs = this.tick; if (!setp) this.log('cross', { t, p: p.id, kd: o.early ? 'early' : kind }); p.think = .5;
    }
    header(p) {
      const b = this.ball, t = p.t, x = this.fx(t, p.x), y = this.fy(t, p.y), gd = hyp(L - x, y - GY), mine = b.lastT === t, from = b.pass && mine ? b.pass.p : null; p.anim = .4;
      if (mine && p.offs) { this.passEnd(false); this.T[t].st.of++; this.log('offside', { t, p: p.id }); return this.setDead('fk', 1 - t, clamp(p.x, 3, L - 3), p.y, 1.6); }
      this.passEnd(mine, mine ? p : null); if (gd < 15 && this.r.chance(.9)) { if (mine && from) { p.from = from; p.fromT = this.tick; } return this.shoot(p, { head: true }); }
      const tr = b.tried; this.kick(p); b.tried = tr; const def = x < 35; let tx, ty; const m = this.T[t].on.filter(q => !q.off && q !== p && hyp(q.x - p.x, q.y - p.y) < 18 && this.fx(t, q.x) > x - 4).sort((a, c) => hyp(a.x - p.x, a.y - p.y) - hyp(c.x - p.x, c.y - p.y))[0];
      if (!def && m && this.r.chance(.4 + this.s(p, 'cab') * .4)) { tx = m.x; ty = m.y; } else { tx = p.x + this.dir[t] * this.r.f(8, 20); ty = p.y + (y > GY ? 1 : -1) * this.dir[t] * this.r.f(0, 16); } if (def && x < 16 && this.r.chance(.42)) { tx = this.fx(t, -4); ty = this.fy(t, y + (y > GY ? 9 : -9)); if (Math.abs(this.fy(t, ty) - GY) < 7) ty = this.fy(t, GY + (y > GY ? 10 : -10)); } const a = Math.atan2(ty - p.y, tx - p.x), v = this.r.f(9, 13); b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = 2.5; b.z = 1.6;
    }
    /* ---------- finalização ---------- */
    stat(p, xg, on) { const T = this.T[p.t]; p.sht++; T.st.sh++; T.st.xg += xg; this.thr[p.t] += xg * 1.1; if (on) { p.so++; T.st.so++; p.rt += .07; } else p.rt -= .02; this.shots.push({ t: p.t, m: this.min + 1, x: +this.fx(p.t, p.x).toFixed(1), y: +this.fy(p.t, p.y).toFixed(1), xg: +xg.toFixed(3), p: p.id, res: on ? 'save' : 'off' }); }
    shoot(p, o) {
      const t = p.t, b = this.ball, x = this.fx(t, p.x), y = this.fy(t, p.y), gd = hyp(L - x, y - GY), [od] = this.opp(p, 3); const from = p.from && this.tick - p.fromT < 110 ? p.from : null; this.passEnd(true, p);
      let sk = o.vol ? this.s(p, 'tec') * .45 + this.s(p, 'fin') * .4 + this.s(p, 'com') * .15 : o.head ? this.s(p, 'cab') * .75 + this.s(p, 'com') * .25 : o.fk ? this.s(p, 'bpa') * .8 + this.s(p, 'tec') * .2 : (gd > 18 ? this.s(p, 'lon') * .7 : this.s(p, 'fin') * .7) + this.s(p, 'com') * .3; 
      const xg = clamp(.72 * xgAt(x, y) * (o.head ? .55 : o.fk ? .9 : o.vol ? .78 : 1) * (od < 1.5 && !o.fk ? .82 : 1), .01, .85), pr = od < 1.5 && !o.fk ? 1.25 : 1;
      let far = this.r.chance(clamp(.6 + (sk - .65) * .9, .3, .9)) ? (y > GY ? -1 : 1) : (y > GY ? 1 : -1), er = (1.2 + gd * .182) * 1.18 * Math.exp((.65 - sk) * 2.6) * pr * (o.head ? .9 : 1), ay = GY + far * this.r.f(1.4, 3.1) + this.r.g(0, er), az = Math.max(.1, this.r.f(.3, 1.7) + this.r.g(0, er * .42));
      const gk0 = this.gk(1 - t), chip = !o.head && !o.fk && !o.vol && gd > 13 && gd < 36 && L - this.fx(t, gk0.x) > 6 && this.r.chance(.25 + this.s(p, 'tec') * .5); if (chip) az = Math.max(.6, this.r.f(1.5, 2.25) + this.r.g(0, er * .3));
      const sp = chip ? this.r.f(14.5, 17.5) : o.head ? this.r.f(11, 15) : this.r.f(19, 25) + p.a.for * 4, tr = b.tried; this.kick(p); b.tried = tr; p.think = .6; const on = Math.abs(ay - GY) < GW && az < 2.44; this.stat(p, xg, on); const sh = this.shots[this.shots.length - 1]; if (from) { from.key++; from.rt += .08; }
      // bloqueio
      if (!chip && (!o.fk || this.r.chance(.4))) for (const q of this.T[1 - t].on) { if (q.off || q.pos === 'GOL') continue; const qx = this.fx(t, q.x), qy = this.fy(t, q.y); if (qx < x + .4 || qx > x + 9) continue; const u = (qx - x) / (L - x), ly = lerp(y, ay, u); if (Math.abs(qy - ly) < 1.15 && this.r.chance(clamp((o.head ? .2 : .56) + (2 - this.T[1 - t].tac.lin) * .09 + (this.s(q, 'ant') + this.s(q, 'pos') - 1.3) * .5, .1, .85))) { b.x = q.x; b.y = q.y; const bh = x > 74 && this.r.chance(.62); b.vx = this.dir[t] * (bh ? 13 : this.r.f(-9, 9)); b.vy = bh ? (p.y > GY ? 1 : -1) * this.r.f(8, 13) : this.r.f(-10, 10); b.vz = this.r.f(0, 5); b.last = q; b.lastT = q.t; b.tried = new Set([q.id]); q.rt += .08; sh.res = 'block'; if (on) { this.T[t].st.so--; p.so--; } this.log('block', { t, p: p.id, p2: q.id }); return; } }
      const gx = this.fx(t, L), gy = this.fy(t, ay), d = hyp(gx - b.x, gy - b.y), tt = Math.max(.12, d / sp); b.z = o.head ? 1.8 : .1; b.vx = (gx - b.x) / tt; b.vy = (gy - b.y) / tt; b.vz = (az - b.z + 4.9 * tt * tt) / tt; const gk = this.gk(1 - t);
      b.shot = { p, xg, sk, as: from, sh, on, ay, az, t0: tt, head: o.head, fk: o.fk, chip, vol: o.vol, first: o.first, post: !on && az < 2.6 && Math.abs(Math.abs(ay - GY) - GW) < .2 || (!on && Math.abs(ay - GY) < GW && az < 2.58) }; gk.tx = gk.x; gk.ty = clamp(gy, GY - 3.6, GY + 3.6); gk.sp = 1.1; gk.dive = tt + .3; gk.anim = tt + .25; gk.pose = 4; this.log('shot', { t, p: p.id, xg: +xg.toFixed(2), head: !!o.head, fk: !!o.fk, chip, vol: !!o.vol, first: !!o.first, d: Math.round(gd) });
    }
    shotTick() {
      const b = this.ball, s = b.shot, t = s.p.t, x = this.fx(t, b.x); if (s.pen ? x < L - .6 : x < L - .9) { if (hyp(b.vx, b.vy) < 4 && !s.pen) this.shotEnd('off'); return false; }
      const gk = this.gk(1 - t); let res; if (s.pen) res = !s.on ? 'miss' : this.penSave(s.pk, gk) ? 'save' : 'goal';
      if (!res) {
        if (s.post) { b.x = this.fx(t, L - .5); b.vx *= -.45; b.vy = b.vy * .4 + this.r.f(-4, 4); b.vz = this.r.f(0, 3); b.tried = new Set(); this.log('post', { t, p: s.p.id }); s.sh.res = 'post'; b.shot = null; return true; }
        if (!s.on) res = 'miss'; else { const dy = Math.abs(this.fy(t, gk.y) - s.ay), rf = this.s(gk, 'ref'), reach = .95 + Math.min(1, s.t0) * (6.2 * rf - .78), far = Math.abs(this.fx(1 - t, gk.x)); let p = dy < reach ? .92 - .42 * Math.pow(dy / reach, 1.8) : .5 * Math.exp((reach - dy) * 2.4); p *= .385 + rf * .84 + this.s(gk, 'pos') * .08; p *= 1 - clamp((s.sk - .65) * .75, -.2, .25); if (s.az > 1.9) p *= .85; if (s.chip) p *= .85; if (s.sh && s.sh.x > 92) p += (this.s(gk, 'sai') - .62) * .3; if (far > 9) p *= .6; if (s.t0 < .35) p *= .82; res = this.r.chance(clamp(p, .03, .95)) ? 'save' : 'goal'; }
      }
      if (res === 'goal') { this.goal(s.p, s.as, s.xg, false, s); return true; }
      if (res === 'miss') { b.shot = null; b.x = this.fx(t, L + .6); b.lastT = t; this.log('miss', { t, p: s.p.id, xg: s.xg, pen: !!s.pen }); if (s.sh) s.sh.res = 'off'; return this.out(); }
      gk.sv++; gk.rt += .18 + s.xg * .5; gk.anim = .6; this.T[1 - t].st.sv++; this.log('save', { t: 1 - t, p: gk.id, p2: s.p.id, xg: s.xg, pen: !!s.pen }); b.shot = null; gk.dive = 0;
      if (this.r.chance(.3 + this.s(gk, 'man') * .42)) { gk.x = this.fx(1 - t, .9); gk.y = clamp(b.y, GY - 3.4, GY + 3.4); this.hold(gk); return true; }
      b.last = gk; b.lastT = gk.t; if (this.r.chance(.7)) { b.x = this.fx(t, L + .5); b.y = this.fy(t, GY + (s.ay > GY ? 1 : -1) * this.r.f(4.2, 7)); return this.out(); }
      b.x = this.fx(t, L - 1.4); b.vx = -this.dir[t] * this.r.f(4, 9); b.vy = this.r.f(-8, 8); b.vz = this.r.f(0, 2); b.z = .3; b.tried = new Set([gk.id]); gk.stun = .5; return true;
    }
    shotEnd(res) { const s = this.ball.shot; if (s && s.sh) s.sh.res = res; this.ball.shot = null; }
    goal(p, as, xg, own, s) {
      const b = this.ball, t = own ? 1 - p.t : p.t; this.ph = 'goal'; this.gt = 4.2; b.shot = null; b.own = null; b.vx *= .12; b.vy *= .12; b.vz = 0;
      const tight = !own && !(s && (s.pen || s.fk)) && p.mg !== undefined && this.tick - p.mgT < 45 && Math.abs(p.mg) < .32; // bandeirinha erra por centímetros; o VAR mede
      if (tight) { this.var = p.mg > 0 ? 'no' : 'ok'; this.gt = 6; this.log('var', { t, p: p.id }); if (this.var === 'no') { this.gk1 = t; if (s && s.sh) s.sh.res = 'var'; this.gFin = () => { this.log('varno', { t, p: p.id }); this.setDead('fk', 1 - t, this.fx(t, 93), 34, 1.5); }; return; } }
      this.score[t]++; this.onGoal(t, p, own); if (!own) { p.g++; p.rt += 1.05; if (as && as !== p) { as.as++; as.rt += .65; } else as = null; if (s && s.sh) s.sh.res = 'goal'; } else { p.rt -= .9; as = null; }
      const gk = this.gk(1 - t); gk.gc++; gk.rt -= .28; for (const q of this.T[1 - t].on) if (D.LINE[q.pos] === 1) q.rt -= .1; for (const q of this.T[t].on) q.rt += .04;
      this.scorer = p; this.log('goal', { t, p: p.id, as: as ? as.id : null, own: !!own, pen: !!(s && s.pen), head: !!(s && s.head), fk: !!(s && s.fk), chip: !!(s && s.chip), vol: !!(s && s.vol), first: !!(s && s.first), d: s && s.sh ? Math.round(hyp(L - s.sh.x, s.sh.y - GY)) : 11 }); this.gFin = () => this.setDead('kick', 1 - t, 52.5, 34, 1.6);
      if (!own) for (const q of this.T[t].on) if (q.pos !== 'GOL' && !q.off) { q.tx = clamp(p.x + this.r.f(-4, 4), 2, 103); q.ty = this.fy(t, this.fy(t, p.y) > GY ? 64 : 4) + this.r.f(-2, 2); }
    }
    afterGoal() { const f = this.gFin; this.gFin = null; if (f) f(); }

    /* ---------- divididas ---------- */
    tackles(o) {
      if (o.pos === 'GOL' && this.fx(o.t, o.x) < 16.5) return; const T = this.T[1 - o.t], tc = T.tac.tac, b = this.ball;
      for (const q of T.on) {
        if (q.off || q.stun > 0 || q.tk > 0) continue; const d = hyp(q.x - b.x, q.y - b.y); if (o.shield > 0) continue; if (d > 1.25) { if (d < 2.5 && hyp(o.vx, o.vy) > 3.5 && this.r.chance(DT * (.07 + tc * .06 + q.a.agr * .25))) return this.slide(q, o); continue; } if (!this.r.chance(DT * (2 + tc * .45 + q.a.agr * .45 + (q.r.press || 0)))) continue; q.tk = .9;
        const df = this.s(q, 'des') * .62 + this.s(q, 'ant') * .12 + this.s(q, 'dec') * .12 + this.s(q, 'for') * .14, at = this.s(o, 'dri') * .5 + this.s(o, 'agi') * .2 + this.s(o, 'for') * .15 + this.s(o, 'tec') * .15 + (o.r.hold || 0) * .06; const pw = clamp(.47 + (df - at) * 1.45 + (q.tr.includes('muralha') ? .06 : 0), .12, .82);
        if (this.r.chance(pw)) { q.tkl++; q.rt += .06; o.rt -= .03; this.T[q.t].st.tk++; if (this.r.chance(.62)) this.take(q); else { b.own = null; b.last = q; b.lastT = q.t; b.tried = new Set(); b.vx = this.r.f(-7, 7); b.vy = this.r.f(-7, 7); if (this.fx(o.t, o.x) > 90 && Math.abs(o.y - GY) > 8) { b.vx = this.dir[o.t] * 11; b.vy *= .6; } else if (Math.abs(o.y - GY) > 24 && this.r.chance(.6)) b.vy = Math.sign(o.y - GY) * 10; b.pass = null; o.stun = .35; } if (this.fx(o.t, o.x) > 78) this.log('tackle', { t: q.t, p: q.id, p2: o.id }); return; }
        if (this.r.chance(.2 + tc * .05 + q.a.agr * .12 - q.a.dec * .05)) return this.foul(q, o);
        q.stun = .75; q.bt++; q.mo = Math.max(.08, q.mo - .012); o.mo = Math.min(1, o.mo + .01); o.dr++; o.rt += .04; if (this.fx(o.t, o.x) > 60 && o.a.dri > .58) this.log('drib', { t: o.t, p: o.id, p2: q.id, mv: this.r.pick(o.a.tec > .68 ? ['caneta', 'chapeu', 'elastico', 'corte', 'pedalada'] : o.a.vel > .68 ? ['vaca', 'corte', 'arranque'] : ['corte', 'ginga', 'pedalada']) }); return;
      }
    }
    slide(q, o) {
      const b = this.ball, r = this.r, T = this.T[q.t], a = Math.atan2(b.y - q.y, b.x - q.x); q.tk = 1.4; q.anim = .8; q.pose = 2; q.vx = Math.cos(a) * 8.5; q.vy = Math.sin(a) * 8.5;
      const df = this.s(q, 'des') * .55 + this.s(q, 'ant') * .15 + this.s(q, 'dec') * .15 + this.s(q, 'agi') * .15, at = this.s(o, 'dri') * .45 + this.s(o, 'agi') * .3 + this.s(o, 'ace') * .25;
      if (r.chance(clamp(.4 + (df - at) * 1.3, .1, .75))) { q.tkl++; q.rt += .08; o.rt -= .03; T.st.tk++; b.own = null; b.last = q; b.lastT = q.t; b.tried = new Set([o.id]); b.tt = this.tick; b.pass = null; b.vx = Math.cos(a) * r.f(5, 10) + r.f(-2, 2); b.vy = Math.sin(a) * r.f(5, 10) + r.f(-2, 2); o.stun = .5; q.stun = .45; this.log('carrinho', { t: q.t, p: q.id, p2: o.id }); return; }
      if (r.chance(clamp(.4 + T.tac.tac * .04 + q.a.agr * .1 - q.a.dec * .08, .15, .7))) return this.foul(q, o, true);
      q.stun = 1.1; q.bt++; o.dr++; o.rt += .04;
    }
    foul(q, o, hard) {
      const t = o.t, x = this.fx(t, o.x), y = this.fy(t, o.y), tc = this.T[q.t].tac.tac; const box = x > 88.5 && Math.abs(y - GY) < 20.1; if (box && this.r.chance(clamp(.45 + this.s(q, 'dec') * .48, .4, .92))) { q.stun = .6; return; } q.fo++; q.rt -= .04; this.T[q.t].st.fo++; o.stun = .5; o.anim = .9; o.pose = 3;
      let k = this.r.next(); const base = .07 + tc * .025 + q.a.agr * .07 + (x > 70 ? .05 : 0) + (q.tr.includes('esquentado') ? .06 : 0) + (hard ? .12 : 0); let card = null; if (k < .002 + (x > 80 && !box ? .003 : 0)) card = 'red'; else if (k < base * (q.yc ? .22 : 1)) card = 'yel';
      this.log('foul', { t: q.t, p: q.id, p2: o.id }); if (card === 'yel') { q.yc++; q.rt -= .2; this.T[q.t].st.yc++; this.log('yellow', { t: q.t, p: q.id }); if (q.yc > 1) card = 'red'; } if (card === 'red') { q.rc = 1; q.rt -= 1.2; q.off = true; this.mood(q.t, z => -.05 * (1.5 - z.a.det)); q.m1 = this.min; this.T[q.t].st.rc++; this.log('red', { t: q.t, p: q.id, two: q.yc > 1 }); if (q.pos === 'GOL') this.fixGk(q.t); }
      if (this.r.chance(.016 * (o.tr.includes('vidro') ? 2.5 : o.tr.includes('ferro') ? .3 : 1) * (1.6 - o.en))) this.injure(o);
      if (box) { this.log('pen', { t, p: o.id, p2: q.id }); this.setDead('pen', t, this.fx(t, 94), GY, 3.4); } else { if (x > 72) this.log('fk', { t, d: Math.round(hyp(L - x, y - GY)) }); this.setDead('fk', t, clamp(o.x, 1, 104), clamp(o.y, 1, 67), x > 70 ? 2.6 : 1.1); }
    }
    injure(p) { p.inj = true; p.rt -= .1; this.log('inj', { t: p.t, p: p.id }); if (this.T[p.t].auto) this.autoSub(p); }
    fixGk(t) { const T = this.T[t], g = T.bench.find(p => p.npos === 'GOL' && !p.played); if (g && T.subs < T.maxSubs) { const out = T.on.filter(p => !p.off && p.pos !== 'GOL').sort((a, b) => b.slot.y - a.slot.y)[0]; if (out) this.sub(t, out.id, g.id, { x: .5, y: .03 }, 'gol'); } else { const p = T.on.filter(p => !p.off).sort((a, b) => a.slot.y - b.slot.y)[0]; if (p) { p.slot = { x: .5, y: .03 }; p.pos = 'GOL'; p.fam = .5; } } }

    /* ---------- comandos do técnico ---------- */
    sub(t, outId, inId, slot, role) {
      const T = this.T[t]; if (T.subs >= T.maxSubs || this.done) return false; const i = T.on.findIndex(p => p.id === outId), q = T.bench.find(p => p.id === inId); if (i < 0 || !q || q.played || T.on[i].off) return false; const o = T.on[i]; T.subs++;
      q.slot = slot || { ...o.slot }; q.pos = D.zone(q.slot.x, q.slot.y); q.role = role || o.role; q.r = (D.rolesFor(q.pos)[q.role] || Object.values(D.rolesFor(q.pos))[0])[2]; q.fam = q.npos === q.pos ? 1 : q.alt.includes(q.pos) ? .97 : D.NEAR[q.npos].includes(q.pos) ? .9 : q.npos === 'GOL' || q.pos === 'GOL' ? .4 : .78; q.x = 52.5; q.y = -1; q.vx = q.vy = 0; q.played = true; q.m0 = this.min; o.m1 = this.min; o.out = true; T.on[i] = q; this.P = this.T[0].on.concat(this.T[1].on);
      if (this.ball.own === o) { this.ball.own = null; this.ball.tried = new Set(); } if (this.dead && this.dead.tk === o) this.dead.tk = q; this.log('sub', { t, p: q.id, p2: o.id }); return true;
    }
    setTac(t, tac) { Object.assign(this.T[t].tac, tac); this.log('tac', { t }); }
    setSlots(t, arr) { for (const s of arr) { const p = this.T[t].on.find(p => p.id === s.id); if (!p || p.off) continue; p.slot = { x: s.x, y: s.y }; p.pos = D.zone(s.x, s.y); p.role = s.r; p.r = (D.rolesFor(p.pos)[s.r] || Object.values(D.rolesFor(p.pos))[0])[2]; p.fam = p.npos === p.pos ? 1 : p.alt.includes(p.pos) ? .97 : D.NEAR[p.npos].includes(p.pos) ? .9 : .78; } }
    // grito: muda o esforço por alguns minutos e mexe com cada jogador conforme a cabeça dele
    shout(t, k) {
      const T = this.T[t]; if (T.boost.cd > 0 || this.done) return false; const B = { bora: { run: .07, cost: 1.5 }, calma: { run: -.04, cost: .7, calm: 1 }, press: { run: .03, cost: 1.45, press: 1 }, bronca: { cost: 1 } }[k]; if (!B) return false;
      const d = this.score[t] - this.score[1 - t], R = this.mood(t, p => k === 'bronca' ? (p.a.det - .6) * .5 + (p.mo - .5) * .12 - (d > 0 ? .05 : 0) : k === 'calma' ? (p.mo0 - p.mo) * .4 + (.66 - p.a.com) * .12 : k === 'bora' ? (p.a.det - .5) * (d <= 0 ? .16 : .05) : (p.a.tra - .6) * .06);
      T.boost = Object.assign({ t: 80, cd: 110 }, B); this.log('shout', { t, sh: k, good: R.up >= R.dn }); return R;
    }
    // aplica uma reação por jogador; devolve quantos subiram e quantos sentiram
    mood(t, f) { const o = { up: 0, dn: 0 }; for (const p of this.T[t].on) { if (p.off) continue; const d = clamp(f(p), -.15, .15); p.mo = clamp(p.mo + d, .08, 1); if (d > .012) o.up++; else if (d < -.012) o.dn++; } return o; }
    leader(t) { const T = this.T[t], c = T.on.find(p => p.id === T.cap && !p.off) || T.on.filter(p => !p.off).sort((a, b) => b.a.lid - a.a.lid)[0]; return c ? c.a.lid : .5; }
    half_(t, k) { const d = this.score[t] - this.score[1 - t]; if (k === 'ajuste') this.T[t].ent = Math.min(1, this.T[t].ent + .06); return this.mood(t, p => k === 'orgulho' ? (d > 0 ? .05 : d === 0 ? .02 : (p.a.det - .72) * .3) : k === 'acredita' ? (d <= 0 ? .02 + (p.a.det - .5) * .22 : .01) : k === 'bronca' ? (d < 0 ? (p.a.det - .62) * .6 : -.05 + (p.a.det - .65) * .2) : (p.mo0 - p.mo) * .5 + .01); }
    // confiança ao longo do jogo: volta aos poucos ao normal, com a torcida e o capitão pesando
    calmDown(n) { for (const T of this.T) { const ld = this.leader(T.i), H = this.T[0].crowd, d = this.score[T.i] - this.score[1 - T.i]; for (const p of T.on) if (!p.off) { const to = p.mo0 + (T.i === 0 ? .2 : -.2 * (1.5 - p.a.com)) * H + d * .012 - (11 - T.n) * .06 + (11 - this.T[1 - T.i].n) * .03; p.mo = clamp(p.mo + (to - p.mo) * (n || 1) * (.035 + ld * .04 + p.a.det * .02), .08, 1); } } }
    onGoal(t, p, own) { const a = this.T[t], b = this.T[1 - t], ld = this.leader(1 - t); if (!own) p.mo = Math.min(1, p.mo + .1); else p.mo = Math.max(.08, p.mo - .15); this.mood(t, () => .045); for (const q of b.on) q.mo = clamp(q.mo - .085 * (1.5 - q.a.det * .75 - ld * .35), .08, 1); return a; }
    autoSub(p) { const T = this.T[p.t]; if (T.subs >= T.maxSubs || p.off) return; const c = T.bench.filter(q => !q.played && (q.npos === 'GOL') === (p.pos === 'GOL')); if (!c.length) return; const val = q => { let s = 0, w = D.W[p.pos], n = 0; for (const k in w) { s += w[k] * q.a[k]; n += w[k]; } return s / n * (q.npos === p.pos ? 1 : q.alt.includes(p.pos) ? .97 : D.NEAR[q.npos].includes(p.pos) ? .9 : .75) * (.7 + .3 * q.en); }; const q = c.sort((x, y) => val(y) - val(x))[0]; this.sub(p.t, p.id, q.id); }
    coach() {
      const m = this.min; for (const t of [0, 1]) { const T = this.T[t]; if (!T.auto) continue; const d = this.score[t] - this.score[1 - t];
        if (m >= 58 && T.subs < T.maxSubs) { const c = T.on.filter(p => !p.off && p.pos !== 'GOL' && !p.out && p.m0 === 0).sort((a, b) => (a.en * 10 + a.rt) - (b.en * 10 + b.rt)); const n = m >= 75 ? 2 : 1; for (let i = 0; i < n; i++) if (c[i] && (c[i].en < .72 || c[i].rt < 6.1 || m > 72) && this.r.chance(.6)) this.autoSub(c[i]); }
        if (m === 60 || m === 75 || m === 85) { const nm = clamp((T.m0 === undefined ? (T.m0 = T.tac.men) : T.m0) + (d < 0 ? (m > 70 ? 2 : 1) : d > 0 && m > 70 ? -1 : 0), 0, 4); if (nm !== T.tac.men) { T.tac.men = nm; if (d < 0 && m > 80) T.tac.dir = 4; this.log('tac', { t }); } }
        if (d < 0 && m > 55 && this.r.chance(.2)) this.shout(t, 'bora'); }
    }
    runAll(auto) { if (auto) this.T.forEach(T => T.auto = true); let g = 0; while (!this.done && g++ < 2e4) this.step(); return this; }
    byId(id) { for (const T of this.T) for (const p of T.all) if (p.id === id) return p; return null; }
    // quadro compacto para o cliente online
    frame() { const b = this.ball, r = v => Math.round(v * 10); return { c: Math.round(this.clock), h: this.half, ph: this.ph, s: this.score, b: [r(b.x), r(b.y), r(b.z)], o: b.own ? b.own.id : 0, p: this.P.map(p => p.off ? 0 : [p.id, r(p.x), r(p.y), Math.round(p.en * 100), Math.round(p.rt * 10), p.anim > 0 ? (p.pose || 1) : 0]), po: this.poss, ps: this.pens, d: this.dead && this.ph === 'dead' ? this.dead.k : 0 }; }
    stats() { const tp = (this.poss[0] + this.poss[1]) || 1; return this.T.map((T, t) => Object.assign({ pos: Math.round(this.poss[t] / tp * 100) }, T.st)); }
  }
  FP.Match = Match; FP.MK = K; FP.MDT = DT;

  // monta a ficha de um jogador para o motor
  FP.mSpec = (p, slot, role, mo) => ({ id: p.id, nm: FP.sn(p), n: p.n, a: p.a, pos: p.pos, alt: p.alt, tr: p.tr, h: p.h, rl: p.rl, en: p.con / 100, mo: clamp((p.mor === undefined ? 65 : p.mor) / 100 + (mo || 0), .08, 1), sh: p.sh === undefined ? .8 : p.sh / 100, slot, role, fam: slot ? FP.fam(p, D.zone(slot.x, slot.y)) : 1 });
  if (typeof module !== 'undefined') module.exports = FP;
})(typeof globalThis !== 'undefined' ? globalThis : this);
