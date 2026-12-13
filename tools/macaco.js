// Clicador aleatório: cole no console do navegador com o jogo aberto e chame macaco(30)
window.macaco = async (seg, o) => {
  o = o || {}; const w = ms => new Promise(r => setTimeout(r, ms)), L = window.__mk = window.__mk || { err: [], txt: {}, n: 0, acts: {}, last: [] };
  if (!L.on) { L.on = 1; addEventListener('error', e => L.err.push(e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno + ' após ' + L.last.slice(-4).join(' > '))); addEventListener('unhandledrejection', e => L.err.push('promessa: ' + (e.reason && e.reason.message) + ' após ' + L.last.slice(-4).join(' > '))); }
  const NO = new Set(['title', 'export', 'ccopy', 'cpaste', 'delslot', 'ocreate', 'ojoin', 'ocopy', 'home0', 'lpause', ...(o.no || [])]), R = a => a[Math.random() * a.length | 0], t0 = performance.now();
  const vis = e => !e.disabled && e.offsetParent !== null, bad = /undefined|NaN|\[object|Infinity|null/;
  while (performance.now() - t0 < seg * 1000) {
    const box = document.querySelector('.ov_') || document; let cs = [...box.querySelectorAll('[data-a]')].filter(e => vis(e) && !NO.has(e.dataset.a.split(':')[0]));
    const ins = [...box.querySelectorAll('select[data-c],input[data-c],.ov_ input')].filter(e => vis(e) && e.type !== 'file');
    if (ins.length && Math.random() < .25) { const i = R(ins); if (i.tagName === 'SELECT') i.selectedIndex = Math.random() * i.options.length | 0; else if (i.type === 'checkbox') i.checked = !i.checked; else if (i.type === 'range') i.value = +i.min + Math.random() * (i.max - i.min); else if (i.type !== 'color') { i.value = R(['', '0', '1', '999999999999', '50000', 'zé', '-5']); i.dispatchEvent(new Event('input', { bubbles: true })); } L.last.push('campo ' + (i.dataset.c || i.id)); i.dispatchEvent(new Event('change', { bubbles: true })); }
    else { if (!cs.length) { L.err.push('SEM SAÍDA: ' + (box.innerText || '').slice(0, 120)); break; } const go = cs.find(e => e.dataset.a === 'next'); const c = go && Math.random() < .12 ? go : R(cs); L.last.push(c.dataset.a); const k = c.dataset.a.split(':')[0]; L.acts[k] = (L.acts[k] || 0) + 1; c.click(); }
    L.n++; if (L.last.length > 30) L.last.shift(); await w(FP.live ? 60 : 12);
    const tx = document.querySelector('#app').innerText + ' ' + ((document.querySelector('.ov_') || {}).innerText || ''), b = tx.match(bad); if (b) { const i = b.index; L.txt[tx.slice(Math.max(0, i - 50), i + 30).replace(/\s+/g, ' ')] = L.last.slice(-3).join(' > '); }
    const g = FP.G; if (g) { const s = FP.X.me().sq; if (s.length > 36 || s.length < 14) L.txt['elenco ' + s.length] = L.last.slice(-3).join(' > '); if (new Set(s).size !== s.length || s.some(i => !g.P[i] || g.P[i].c !== g.me)) L.txt['elenco corrompido'] = L.last.slice(-3).join(' > '); if (!Number.isFinite(FP.X.me().cash) || !Number.isFinite(g.bud)) L.txt['dinheiro inválido'] = L.last.slice(-3).join(' > '); if (new Set(g.tac.xi).size !== 11) L.txt['titular repetido'] = L.last.slice(-3).join(' > '); }
  }
  return { cliques: L.n, dia: FP.G && FP.date.full(FP.G.day), clube: FP.G && FP.X.me().name, err: [...new Set(L.err)].slice(0, 12), txt: L.txt, acts: Object.keys(L.acts).length };
};
