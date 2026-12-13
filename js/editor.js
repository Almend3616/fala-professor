/* Editor de jogadores: muda atributos, posição e potencial dentro da carreira de quem edita.
   O original fica em p.ed. Edições de jogadores reais podem valer também nas próximas carreiras (guardadas por conta). */
(function (root) {
  const FP = root.FP, U = FP.UI, X = FP.X, D = FP.D, $ = U.$, esc = FP.esc, act = U.act, ls = U.ls;
  const KEEP = ['nm', 'full', 'pos', 'alt', 'pa', 'h', 'foot', 'tr'], snap = p => JSON.parse(JSON.stringify({ ...Object.fromEntries(KEEP.map(k => [k, p[k]])), a: p.a }));
  const key = p => ((p.ed && p.ed.full) || p.full) + '|' + p.b, sk = () => 'fp-ed' + (U.me ? ':' + U.me.id : '');
  const db = () => { try { return JSON.parse(ls.g(sk()) || '{}') || {}; } catch (e) { return {}; } }, put = d => ls.s(sk(), JSON.stringify(d));
  const N = Object.assign(X.ED = {}, { key, db, count: () => Object.keys(db()).length });
  const set = (p, d) => { p.ed = p.ed || snap(p); for (const k of KEEP) if (d[k] !== undefined) p[k] = JSON.parse(JSON.stringify(d[k])); p.a = { ...p.a, ...d.a }; FP.reOvr(p); p.pa = FP.clamp(Math.round(p.pa), p.ovr, 99); };
  N.set = set; N.orig = p => p.ed ? { ...p, ...p.ed } : p; // o time do online joga sempre com os números originais
  N.undo = p => { if (!p.ed) return; const o = p.ed; delete p.ed; Object.assign(p, JSON.parse(JSON.stringify(o))); FP.reOvr(p); };
  // carreira nova: aplica o que a pessoa guardou
  N.apply = g => { const d = db(); let n = 0; if (!Object.keys(d).length) return 0; for (const id in g.P) { const p = g.P[id]; if (p.rl && d[key(p)]) { set(p, d[key(p)]); n++; } } if (n) X.pickBest(); return n; };

  let E = null; const gs = p => p.pos === 'GOL' ? ['Goleiro', 'Mental', 'Físico', 'Técnica'] : ['Técnica', 'Mental', 'Físico'];
  const tmp = () => { const a = { ...E.d.a }; return { ...E.d, a }; };
  const ovr = () => Math.round(FP.ovrAt(tmp(), E.d.pos));
  const show = () => { const o = ovr(); $('#edo').value = o; $('#edov').textContent = o; const pa = $('#edpa'); if (E.d.pa < o) E.d.pa = o; pa.value = Math.round(E.d.pa); $('#edpav').textContent = Math.round(E.d.pa); };
  const rows = () => gs(E.d).map(q => `<fieldset class="s4 edg"><legend>${q}</legend>${D.GROUPS[q].map(k => `<label class="ed_"><span>${D.ATTR[k]}${D.W[E.d.pos][k] ? ' <i title="Conta para a força nesta posição">•</i>' : ''}</span><input type="range" min="1" max="20" step="1" value="${Math.round(E.d.a[k])}" data-ed="${k}"><b>${Math.round(E.d.a[k])}</b></label>`).join('')}</fieldset>`).join('');
  const alts = () => D.POS.filter(q => q !== 'GOL' && q !== E.d.pos).map(q => `<label class="row" style="gap:6px"><input type="checkbox" data-edalt="${q}" ${E.d.alt.includes(q) ? 'checked' : ''}>${q}</label>`).join('');
  act.edit = id => {
    const p = FP.G && FP.G.P[+id]; if (!p || FP.live) return; E = { id: p.id, d: snap(p) }; const gk = p.pos === 'GOL', keep = !!db()[key(p)];
    U.modal(`<h2 style="margin:0 44px 4px 0">Editar ${esc(p.nm)}</h2><p class="mut sm" style="margin-bottom:14px">Vale só nesta carreira. No jogo online ele entra com os números originais.${X.know(p) < 90 ? ' Aqui você vê os números exatos, mesmo sem olheiro.' : ''}</p>
      <div class="grid" style="gap:12px 20px"><label class="s6 col" style="gap:4px"><b>Nome na camisa</b><input id="ednm" maxlength="24" autocomplete="off" value="${esc(p.nm)}"></label>
      <label class="s3 col" style="gap:4px"><b>Posição</b><select id="edpos" ${gk ? 'disabled' : ''}>${D.POS.filter(q => gk ? q === 'GOL' : q !== 'GOL').map(q => `<option value="${q}" ${q === p.pos ? 'selected' : ''}>${D.POSN[q]}</option>`).join('')}</select></label>
      <label class="s3 col" style="gap:4px"><b>Pé</b><select id="edft"><option value="D" ${p.foot === 'D' ? 'selected' : ''}>Direito</option><option value="E" ${p.foot !== 'D' ? 'selected' : ''}>Esquerdo</option></select></label>
      ${gk ? '' : `<div class="s12 col" style="gap:4px"><b>Também joga de <span class="mut sm" style="font-weight:500">até duas</span></b><div class="row wrap" id="edalts" style="gap:6px 16px">${alts()}</div></div>`}
      <label class="s6 ed_ big"><span><b>Força</b></span><input type="range" id="edo" min="20" max="99" step="1"><b id="edov"></b></label><label class="s6 ed_ big"><span><b>Potencial</b></span><input type="range" id="edpa" min="20" max="99" step="1"><b id="edpav"></b></label></div>
      <p class="mut sm" style="margin:8px 0 12px">Mexer na força sobe ou desce os atributos da posição juntos. Os marcados com • são os que contam para ela.</p>
      <div class="grid" id="edrows" style="gap:14px 24px">${rows()}</div>
      ${p.rl ? `<label class="row" style="gap:10px;margin-top:16px"><input type="checkbox" id="edkeep" ${keep ? 'checked' : ''}><span>Usar também nas minhas próximas carreiras</span></label>` : ''}
      <div class="row wrap" style="margin-top:18px"><button class="btn pri" data-a="edsave">Salvar</button>${p.ed ? '<button class="btn" data-a="edundo">Voltar ao original</button>' : ''}<button class="btn ghost" data-a="player:${p.id}">Cancelar</button></div>`); show();
  };
  document.addEventListener('input', e => {
    const t = e.target; if (!E || !t.closest || !t.closest('.mod')) return;
    if (t.dataset.ed) { E.d.a[t.dataset.ed] = +t.value; t.nextElementSibling.textContent = t.value; show(); }
    else if (t.id === 'edpa') { E.d.pa = Math.max(+t.value, ovr()); t.value = E.d.pa; $('#edpav').textContent = E.d.pa; }
    else if (t.id === 'edo') {
      const w = D.W[E.d.pos], q = tmp(); for (let i = 0; i < 12; i++) { const d = (+t.value - FP.ovrAt(q, q.pos)) / 5; if (Math.abs(d) < .02) break; for (const k in w) q.a[k] = FP.clamp(q.a[k] + d, 1, 20); }
      E.d.a = q.a; document.querySelectorAll('#edrows [data-ed]').forEach(i => { const v = Math.round(E.d.a[i.dataset.ed]); i.value = v; i.nextElementSibling.textContent = v; }); const v = t.value; show(); if (ovr() === +v) t.value = v;
    }
  });
  document.addEventListener('change', e => {
    const t = e.target; if (!E || !t.closest || !t.closest('.mod')) return;
    if (t.dataset.edalt) { const q = t.dataset.edalt, i = E.d.alt.indexOf(q); if (i >= 0) E.d.alt.splice(i, 1); else if (E.d.alt.length < 2) E.d.alt.push(q); else { t.checked = false; U.toast('No máximo duas posições extras'); } }
    else if (t.id === 'edpos') { E.d.pos = t.value; E.d.alt = E.d.alt.filter(q => q !== t.value); $('#edalts').innerHTML = alts(); $('#edrows').innerHTML = rows(); show(); }
    else if (t.id === 'edft') E.d.foot = t.value;
  });
  act.edsave = () => {
    const p = FP.G && E && FP.G.P[E.id]; if (!p) return; const nm = $('#ednm').value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim(); if (!/\p{L}/u.test(nm)) { U.toast('O nome precisa ter pelo menos uma letra'); return $('#ednm').focus(); }
    const k = key(p), kp = $('#edkeep'), d = db(), had = d[k]; E.d.nm = nm; const sv = E.d; set(p, sv); if (kp) { if (kp.checked) { d[k] = snap(p); for (const a in d[k].a) d[k].a[a] = Math.round(d[k].a[a] * 10) / 10; } else delete d[k]; if (kp.checked || had) put(d); }
    E = null; U.draw(); act.player(p.id); U.toast('Alterações salvas'); U.save();
  };
  act.edundo = () => { const p = FP.G && E && FP.G.P[E.id]; if (!p) return; const d = db(), k = key(p); if (d[k]) { delete d[k]; put(d); } N.undo(p); E = null; U.draw(); act.player(p.id); U.toast('Jogador de volta ao original'); U.save(); };
  act.edclear = () => U.ask('Apagar as edições guardadas?', 'As próximas carreiras começam com os jogadores originais. A carreira atual não muda.', 'Apagar', () => { put({}); U.draw(); U.toast('Edições apagadas'); });
})(typeof globalThis !== 'undefined' ? globalThis : this);
