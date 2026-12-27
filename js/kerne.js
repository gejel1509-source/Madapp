/* Kernen: gemte data, navigation, ark, beskeder og backup */
(() => {
const NØGLE = 'madapp', STD = () => ({ v: 1, prof: { p: 2, madpakke: 1, tid: 40, weekend: 200, dag: 0, spise: '18.00', styrke: 'mild', fravalg: ['svampe'], butikker: ['REMA 1000', 'Netto', 'Lidl', 'føtex', 'Bilka', 'MENY'], maxb: 2, komfur: 'keramisk', tema: 'auto' },
  uge: null, kurv: { egne: [], tjek: {}, vaek: {}, start: '' }, hjemme: {}, fav: [], log: [], laert: {}, egne: [], noter: [], valg: {}, ure: [], sidst: [], kok: null, set: {} });
let hukommelse = null;
const laes = () => { try { return localStorage.getItem(NØGLE); } catch { return hukommelse; } };
const ind = (o) => { const s = STD(); if (!o || typeof o !== 'object') return s; Object.keys(s).forEach(k => { if (o[k] !== undefined && o[k] !== null && (Array.isArray(s[k]) === Array.isArray(o[k]))) s[k] = s[k] && typeof s[k] === 'object' && !Array.isArray(s[k]) ? { ...s[k], ...o[k] } : o[k]; }); return s; };
let S; try { S = ind(JSON.parse(laes())); } catch { S = STD(); }
let tim, fuld = false;
const gem = (nu) => { clearTimeout(tim); const f = () => { const t = JSON.stringify(S); hukommelse = t; try { localStorage.setItem(NØGLE, t); fuld = false; } catch { if (!fuld) { fuld = true; window.besked && besked('Telefonen kunne ikke gemme. Lav en backup nu.'); } } }; nu ? f() : tim = setTimeout(f, 120); };
addEventListener('pagehide', () => gem(true)); document.addEventListener('visibilitychange', () => document.hidden && gem(true));
window.S = S; window.EGNE = S.egne; window.gem = gem;
window.erstatAlt = (o) => { const n = ind(o); Object.keys(S).forEach(k => delete S[k]); Object.assign(S, n); window.EGNE = S.egne; gem(true); };
/* ---------- Fotos i telefonens egen database ---------- */
const db = () => new Promise((ok, nej) => { const q = indexedDB.open('madapp-foto', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => ok(q.result); q.onerror = () => nej(q.error); });
const tx = async (m, f) => { const d = await db(); return new Promise((ok, nej) => { const t = d.transaction('f', m), r = f(t.objectStore('f')); t.oncomplete = () => { ok(r && r.result); d.close(); }; t.onerror = () => nej(t.error); }); };
window.FOTO = { gem: (id, d) => tx('readwrite', s => s.put(d, id)), hent: (id) => tx('readonly', s => s.get(id)), slet: (id) => tx('readwrite', s => s.delete(id)), alle: async () => { const k = await tx('readonly', s => s.getAllKeys()), v = await tx('readonly', s => s.getAll()); return Object.fromEntries(k.map((x, i) => [x, v[i]])); }, ryd: () => tx('readwrite', s => s.clear()),
  fraFil: (fil) => new Promise((ok, nej) => { const u = URL.createObjectURL(fil), im = new Image(); im.onload = () => { const m = 1100, q = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * q; c.height = im.height * q; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .8)); }; im.onerror = nej; im.src = u; }) };
/* ---------- Småting ---------- */
window.e = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
window.$ = (q, r = document) => r.querySelector(q); window.$$ = (q, r = document) => [...r.querySelectorAll(q)];
window.ik = TEGN.ikon; window.stort = (s) => s ? s[0].toUpperCase() + s.slice(1) : '';
window.knap = (g, a, ind, kl = 'kn', x = '') => `<button class="${kl}" data-g="${g}" data-a="${e(a)}" ${x}>${ind}</button>`;
window.SA = () => S.nuSaeson || MOTOR.saesonNu();
/* ---------- Beskeder ---------- */
let bt; window.besked = (t, fortryd) => { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.innerHTML = `<span>${e(t)}</span>${fortryd ? '<button>Fortryd</button>' : '<i style="width:8px"></i>'}`; if (fortryd) $('button', d).onclick = () => { fortryd(); d.remove(); }; const åben = $$('dialog[open]').pop(); (åben || document.body).append(d); clearTimeout(bt); bt = setTimeout(() => d.remove(), fortryd ? 6000 : 2800); };
/* ---------- Ark nedefra ---------- */
window.ark = (titel, indhold, o = {}) => { const d = document.createElement('dialog'); d.className = 'ark' + (o.fuld ? ' fuld' : ''); d.tabIndex = -1; d.setAttribute('autofocus', ''); d.setAttribute('aria-label', titel || o.navn || ''); d.innerHTML = `<div class="greb"></div>${titel ? `<header><h2>${e(titel)}</h2><button class="rund" data-g="lukArk" aria-label="Luk">${ik('luk')}</button></header>` : ''}<div class="ind">${indhold}</div>`;
  d.addEventListener('click', ev => { if (ev.target === d) { const b = d.getBoundingClientRect(); if (ev.clientY < b.top || ev.clientY > b.bottom || ev.clientX < b.left || ev.clientX > b.right) d.close(); } }); d.addEventListener('close', () => { d.remove(); o.luk && o.luk(); });
  let y0 = null, dy = 0; d.addEventListener('touchstart', ev => { y0 = d.scrollTop <= 0 && !ev.target.closest('input,textarea,select,.chips,.vandret') ? ev.touches[0].clientY : null; dy = 0; }, { passive: true }); d.addEventListener('touchmove', ev => { if (y0 === null) return; dy = ev.touches[0].clientY - y0; if (dy > 0 && d.scrollTop <= 0) { d.style.transform = `translateY(${dy}px)`; d.style.animation = 'none'; } }, { passive: true }); d.addEventListener('touchend', () => { if (y0 === null) return; if (dy > 110) d.close(); else { d.style.transition = 'transform .25s'; d.style.transform = ''; } y0 = null; });
  document.body.append(d); d.showModal(); return d; };
window.arkInd = (h) => { const d = $$('dialog.ark').pop(); if (d) { const t = d.scrollTop; $('.ind', d).innerHTML = h; d.scrollTop = t; } };
window.lukAlle = () => $$('dialog.ark').forEach(d => d.close());
window.spørg = (titel, tekst, ja, gør, farlig) => { const d = ark(titel, `<p class="stor" style="margin-bottom:20px">${e(tekst)}</p><div class="stak"><button class="kn ${farlig ? 'fare' : 'a'} bred" id="ja">${e(ja)}</button><button class="kn bred" data-g="lukArk">Fortryd</button></div>`); $('#ja', d).onclick = () => { d.close(); gør(); }; };
/* ---------- Navigation ---------- */
/* V[navn] = (args) => {h: html, fane, titel, efter(), uden, over} */
window.V = {}; window.G = { lukArk: () => { const d = $$('dialog[open]').pop(); d && d.close(); }, tilbage: () => history.state && history.state.n > 0 ? history.back() : (location.hash = '#/uge') };
let nr = (history.state && history.state.n) || 0, rul = {}, nuv = null;
const FANER = [['uge', 'Uge', 'uge'], ['opskrifter', 'Opskrifter', 'bog'], ['koeb', 'Køb', 'kurv'], ['laer', 'Lær', 'stjerne'], ['koekken', 'Køkken', 'gryde']];
window.sti = () => (location.hash.replace(/^#\/?/, '') || 'uge').split('/').map(decodeURIComponent);
const mal = () => { const [navn, ...a] = sti(), f = V[navn] || V.uge; let v; try { v = f(...a); } catch (x) { console.error(x); v = { h: `<div class="bar"><h1>Noget gik galt</h1></div><div class="sek"><p>Siden kunne ikke vises. Dine data er gemt.</p><br><a class="kn a" href="#/uge">Til ugen</a></div>`, fane: 'uge' }; }
  document.documentElement.dataset.sa = v.sa || SA(); if (S.prof.tema === 'auto') delete document.documentElement.dataset.tema; else document.documentElement.dataset.tema = S.prof.tema;
  $('#app').innerHTML = v.h; document.body.classList.toggle('uden', !!v.uden); document.title = (v.titel ? v.titel + ' · ' : '') + 'Madapp';
  const fi = FANER.findIndex(x => x[0] === v.fane), kurv = window.antalKøb ? antalKøb() : 0; $('.faner').innerHTML = `<i style="--nr:${Math.max(0, fi)}"></i>` + FANER.map((x, i) => `<a href="#/${x[0]}" ${i === fi ? 'aria-current="page"' : ''}>${ik(x[2], 25)}${x[1]}${x[0] === 'koeb' && kurv ? `<span class="prik">${kurv}</span>` : ''}</a>`).join('');
  const m = $('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue(v.over ? '--s1' : '--bg'); v.efter && v.efter(); nuv = v; tjekRul(); };
window.opdater = () => { const y = scrollY; const vr = $$('.chips,.vandret,.raav').map(x => x.scrollLeft); mal(); $$('.chips,.vandret,.raav').forEach((x, i) => x.scrollLeft = vr[i] || 0); scrollTo(0, y); };
const tjekRul = () => document.body.classList.toggle('rul', scrollY > 24); addEventListener('scroll', tjekRul, { passive: true });
let sidste = location.hash;
const naviger = () => { lukAlle(); rul[sidste] = scrollY; const til = location.hash, st = history.state; let frem = true; if (st && st.n !== undefined) { frem = st.n > nr; nr = st.n; } else { nr++; history.replaceState({ n: nr }, ''); } sidste = til;
  const gør = () => { mal(); scrollTo(0, frem ? 0 : rul[til] || 0); }; const dyb = sti().length > 1 || nuv && nuv.dyb; const rolig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (document.startViewTransition && !rolig) { document.documentElement.classList.remove('frem', 'tilbage'); if (dyb) document.documentElement.classList.add(frem ? 'frem' : 'tilbage'); const t = document.startViewTransition(gør); t.finished.finally(() => document.documentElement.classList.remove('frem', 'tilbage')).catch(() => {}); t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {}); } else gør(); };
window.gaa = (h) => { if (location.hash === h) opdater(); else location.hash = h; };
addEventListener('hashchange', naviger);
/* ét sted til alle tryk */
document.addEventListener('click', ev => { const k = ev.target.closest('[data-g]'); if (!k || k.disabled) return; const f = G[k.dataset.g]; if (f) { ev.preventDefault(); f(k.dataset.a, k, ev); } });
document.addEventListener('change', ev => { const k = ev.target.closest('[data-c]'); if (k && G[k.dataset.c]) G[k.dataset.c](k.value, k, ev); });
document.addEventListener('input', ev => { const k = ev.target.closest('[data-i]'); if (k && G[k.dataset.i]) G[k.dataset.i](k.value, k, ev); });
window.start = () => { if (!history.state) history.replaceState({ n: 0 }, ''); mal(); };
/* ---------- Backup ---------- */
const filnavn = () => 'madapp-backup-' + PLAN.dato(new Date()) + '.json';
window.backupTekst = async () => { let f = {}; try { f = await FOTO.alle(); } catch {} return JSON.stringify({ app: 'madapp', v: 1, dato: new Date().toISOString(), data: S, fotos: f }); };
window.gemFil = async (tekst, navn, type = 'application/json') => { const b = new Blob([tekst], { type }), fil = new File([b], navn, { type }); if (navigator.canShare && navigator.canShare({ files: [fil] })) { try { await navigator.share({ files: [fil], title: navn }); return 'delt'; } catch (x) { if (x.name === 'AbortError') return ''; } } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = navn; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return 'hentet'; };
G.backup = async () => { const r = await gemFil(await backupTekst(), filnavn()); if (r) { S.set.backup = PLAN.dato(new Date()); gem(); besked('Backup gemt'); opdater(); } };
window.gendan = async (tekst) => { let o; try { o = JSON.parse(tekst); } catch { besked('Filen kan ikke læses. Vælg en fil, der hedder madapp-backup.'); return false; } if (!o || o.app !== 'madapp' || !o.data) { besked('Det er ikke en backup fra appen.'); return false; } erstatAlt(o.data); if (o.fotos) { try { await FOTO.ryd(); for (const [k, v] of Object.entries(o.fotos)) if (typeof v === 'string' && v.startsWith('data:image/')) await FOTO.gem(k, v); } catch { besked('Alt undtagen fotos er hentet ind.'); } } return true; };
})();
