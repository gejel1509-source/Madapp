/* Fælles for alle sider: opslag, rækker med retter, mængder, valg pr. ret, årstid */
(() => {
/* egne opskrifter er tekst fra brugeren: tegn, der kan blive til kode, fjernes */
const TEKNIK = new Set(['skær', 'pande', 'gryde', 'ovn', 'simre', 'rør', 'pisk', 'hvil', 'smag', 'anret', 'kog', 'marinér', 'dej', 'blend', 'si', 'køl']);
const ren = (s) => String(s ?? '').replace(/[<>\[\]{}|]/g, '');
window.renEgne = () => { S.egne = (S.egne || []).filter(r => r && r.t && Array.isArray(r.ing) && Array.isArray(r.steps)); S.egne.forEach(r => { r.t = ren(r.t); r.id = String(r.id).replace(/[^a-z0-9_-]/gi, ''); r.why = ren(r.why); r.ing = r.ing.map(i => [ren(i[0]), +i[1] || 1, ren(i[2]) || 'stk', i[3] === '!' ? '!' : undefined]); r.steps = r.steps.map(s => [ren(s[0]), TEKNIK.has(s[1]) ? s[1] : 'rør', +s[2] || 0, +s[3] || 5, String(s[4]).replace(/[<>{}]/g, ''), ren(s[5])]); r.c = (r.c || ['hverdag']).map(ren); r.tr = (r.tr || ['umami']).map(ren); r.k = ren(r.k || 'Egen'); r.egen = true; r.min = +r.min || 30; r.act = +r.act || r.min; r.p = +r.p || 2; r.l = +r.l || 1; delete r._ord; delete r._sa; }); window.EGNE = S.egne; };
renEgne();
window.R = (id) => PLAN.find(id);
window.alle = () => OPS.concat(S.egne);
/* fjern en fravalgt vare fra titlen, når den er byttet ud */
window.navnAf = (r, b) => { const no = b && [b.byt || {}, ...(b.del || [])]; if (!no) return r.t; const v = (id) => (b.byt && b.byt[id]) || (b.del || []).includes(id); return v('champignon') || v('skovsvampe') ? stort(r.t.replace(/ med svampe og /i, ' med ').replace(/ med svampe$/i, '').replace(/^svampe/i, 'Perlebyg')) : r.t; };
/* gram -> rummål og omvendt */
const TÆT = { mel: 60, rugmel: 55, sukker: 85, 'brun farin': 75, flormelis: 60, havregryn: 38, ris: 85, basmatiris: 85, risottoris: 85, grødris: 85, paellaris: 85, bulgur: 75, couscous: 75, perlebyg: 85, linser: 80, 'grønne linser': 85, 'gule ærter': 85, smør: 95, 'græsk yoghurt': 100, cremefraiche: 100, hytteost: 100, mayonnaise: 95, honning: 140, majsstivelse: 55, rasp: 50, panko: 25, parmesan: 40, gruyère: 40, cheddar: 40, mandler: 60, hasselnødder: 60, valnødder: 45, jordnødder: 60, solsikkekerner: 60, græskarkerner: 60, pinjekerner: 60, kakao: 45, ærter: 60, bær: 55, 'hakkede tomater': 100, tahin: 100, peanutbutter: 105, ketchup: 110, 'syltede rødbeder': 100, spinat: 20, sesamfrø: 60, salt: 115, tomatpuré: 105, sennep: 100, miso: 115, æblejuice: 100, kapers: 60, rosiner: 65 };
window.TÆT = TÆT;
const rum = (dl) => dl >= 0.95 ? MOTOR.maengde(Math.round(dl * 2) / 2 * 100, 'ml').replace(/ ml$/, ' ml') : MOTOR.maengde(Math.max(.25, Math.round(dl * 100 / 15 * 2) / 2), 'spsk');
window.begge = (v) => { const t = TÆT[v.vareId]; let to = ''; if (v.u === 'g' && t) to = 'ca. ' + rum(v.m / t); else if (v.u === 'ml' && v.m >= 100 && v.m < 1000) to = Math.round(v.m / 5) * 5 + ' ml'; else if (v.u === 'spsk' || v.u === 'tsk') { const ml = v.m * (v.u === 'spsk' ? 15 : 5); if (t && ml >= 5) to = 'ca. ' + Math.max(1, Math.round(ml * t / 100)) + ' g'; else if (ml >= 45) to = Math.round(ml) + ' ml'; } return [v.txt, [to, v.stk].filter(Boolean).join(' · ')]; };
/* valgene for en ret: ugens dag, hvis man kommer derfra, ellers mine egne */
window.valgFor = (r, dag) => { if (dag !== undefined && dag !== '' && S.uge && S.uge.dage[dag] && S.uge.dage[dag].id === r.id) return S.uge.dage[dag]; const t = PLAN.tilpas(r, S.prof) || { byt: {}, del: [] }; return S.valg[r.id] || { p: Math.max(1, r.c.some(c => ['bagværk', 'grund', 'fond', 'sauce', 'dressing', 'olie', 'drik', 'dessert'].includes(c)) || r.p > 4 ? r.p : S.prof.p), tid: 'normal', byt: { ...t.byt }, del: [...t.del], ny: true }; };
window.saetValg = (r, dag, o) => { const v = valgFor(r, dag); Object.assign(v, o); if (v.ny) { delete v.ny; S.valg[r.id] = v; } gem(); return v; };
const b = (n) => `<b>${e(n)}</b>`;
window.bygR = (r, v, ren) => MOTOR.byg(r, { p: v.p, tid: v.tid, byt: v.byt, del: v.del, styrke: v.styrke || S.prof.styrke }, ren ? undefined : b);
/* en ret som på et menukort: navn, én linje om smagen, tid */
window.smagslinje = (r) => SMAG[r.id] || String(r.why || '').split(/(?<=[.!?]) /)[0].replace(/\.$/, '');
const retInd = (r, x) => `<span class="n">${e(navnAf(r, x.v || PLAN.tilpas(r, S.prof)))}</span><span class="t">${MOTOR.tidstekst(x.v ? PLAN.tidAf(r, x.v.tid) : r.min)}</span><span class="s">${e(smagslinje(r))}</span>${x.mk ? `<span class="s mk">${e(x.mk)}</span>` : ''}`;
window.ret = (r, x = {}) => x.g ? `<button class="ret" data-g="${x.g}" data-a="${e(x.a)}">${retInd(r, x)}</button>` : `<a class="ret" href="${x.h || '#/opskrift/' + r.id}">${retInd(r, x)}</a>`;
window.retter = (rs, x = {}) => `<div>${rs.map(r => ret(r, typeof x === 'function' ? x(r) : x)).join('')}</div>`;
/* rækker, der fører et sted hen. "!navn|a" kalder en handling */
window.raekke = (h, t, u = '', r = '') => { const ind = `<span class="g"><b>${e(t)}</b>${u ? `<span class="sub">${e(u)}</span>` : ''}</span>${r ? `<span class="r">${e(r)}</span>` : ''}`; if (!h) return `<div class="rae">${ind}</div>`; if (h[0] === '!') { const [g, a = ''] = h.slice(1).split('|'); return `<button class="rae" data-g="${g}" data-a="${e(a)}">${ind}</button>`; } return `<a class="rae" href="${e(h)}"${h.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${ind}</a>`; };
/* ord og forklaring i to spalter */
window.ord2 = (xs) => { const l = xs.filter(x => x && x[1]); return l.length ? `<dl>${l.map(([a, b]) => `<div class="f"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''; };
/* valg i kolonner: [værdi, navn, lille tekst] */
window.niv = (g, xs, valgt, navn, kl = '') => `<div class="niv ${kl}" role="group" aria-label="${navn}">${xs.map(([v, n, u]) => `<button data-g="${g}" data-a="${e(v)}" aria-pressed="${!!valgt(v)}">${n}${u ? `<small>${u}</small>` : ''}</button>`).join('')}</div>`;
window.ordvalg = (g, xs, valgt, navn) => `<div class="sa" role="group" aria-label="${navn}">${xs.map(([v, n]) => `<button data-g="${g}" data-a="${e(v)}" aria-pressed="${String(v) === String(valgt)}">${n}</button>`).join('')}</div>`;
window.video = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.varmeord = (n) => ['', 'Laveste varme', 'Lav varme', 'Lav til middel', 'Middel varme', 'Middel varme', 'God middel varme', 'Høj varme', 'Meget høj varme', 'Fuld varme'][n] || '';
/* komfuret i trin 1-9, ovnen i grader */
window.varmeH = (s) => { if (s.tek === 'ovn') { const g = s.s.join(' ').match(/(\d{2,3}) °C/); return g && +g[1] >= 80 ? `Ovn ${g[1]} °C` : ''; } return s.varme ? s.varme + ' af 9' : ''; };
/* drikke: smag mod smag, og lidt ekstra til årstiden */
window.drikTil = (r, n = 3) => { const sa = SA(), kold = /is|lime|agurk|hibiscus|bobler/i; return DRI.map(d => { let x = r.tr.reduce((a, t, i) => a + (d[3][t] || 0) * (i === 0 ? 1.4 : 1), 0); if (sa === 'vinter' && kold.test(d[0])) x -= .6; if (sa === 'sommer' && /varm|kakao|sort te/i.test(d[0])) x -= .8; if (d[0].toLowerCase().includes('rabarber') && sa !== 'forår') x -= 1.5; return { d, x }; }).sort((a, b) => b.x - a.x).slice(0, n).map(x => x.d); };
/* varer i sæson en bestemt måned */
window.iMaaned = (m) => Object.keys(SAESON).filter(id => SAESON[id].includes(m) && !['skalotteløg'].includes(id));
window.MDN = ['', 'januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
window.UGED = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'];
/* årstidens ord og foto. Fotos er CC BY 2.0, beskåret og tonet */
window.AAR = {
  vinter: { l: 'Kulde gør rødder og kål søde.', om: 'om vinteren', dens: 'Vinterens', foto: 'vinter', y: 34, af: 'Richy', u: 'https://www.flickr.com/photos/61435711@N00/2044036838' },
  forår: { l: 'Alt spirer. Rør det så lidt som muligt.', om: 'om foråret', dens: 'Forårets', foto: 'foraar', y: 62, af: 'Anathea Utley', u: 'https://www.flickr.com/photos/anathea/562889487' },
  sommer: { l: 'Solen har gjort arbejdet for dig.', om: 'om sommeren', dens: 'Sommerens', foto: 'sommer', y: 30, af: 'woodleywonderworks', u: 'https://www.flickr.com/photos/wwworks/2878220728' },
  efterår: { l: 'Høst, jord og langsom varme.', om: 'om efteråret', dens: 'Efterårets', foto: 'efteraar', y: 78, af: 'S B', u: 'https://www.flickr.com/photos/sarahbaker/272685229' }
};
window.CC = 'https://creativecommons.org/licenses/by/2.0/';
window.fotokredit = (s) => `<a href="${AAR[s].u}" target="_blank" rel="noopener noreferrer">${e(AAR[s].af)}</a>, <a href="${CC}" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, beskåret og tonet`;
/* de råvarer, der hører mest til måneden: først de udvalgte, så dem med kortest sæson. Det fravalgte er ikke med */
const FORREST = { 1: ['grønkål', 'rosenkål', 'jordskok', 'pastinak'], 2: ['grønkål', 'jordskok', 'knoldselleri', 'appelsin'], 3: ['ramsløg', 'grønkål', 'porre', 'pastinak'], 4: ['ramsløg', 'rabarber', 'asparges', 'radise'], 5: ['asparges', 'rabarber', 'ramsløg', 'radise'], 6: ['jordbær', 'asparges', 'spidskål', 'tomat'], 7: ['tomat', 'jordbær', 'grønne bønner', 'squash'], 8: ['tomat', 'majskolber', 'blommer', 'squash'], 9: ['blommer', 'majskolber', 'tomat', 'æble'], 10: ['græskar', 'æble', 'pære', 'rosenkål'], 11: ['græskar', 'grønkål', 'rosenkål', 'pære'], 12: ['grønkål', 'rosenkål', 'rødkål', 'jordskok'] };
window.bedstNu = (m, n) => { const no = new Set((S.prof.fravalg || []).flatMap(x => PLAN.GRUPPER[x] || [x])), F = FORREST[m], p = (i) => F.includes(i) ? F.indexOf(i) - 9 : SAESON[i].length; return iMaaned(m).filter(i => !no.has(i)).sort((a, b) => p(a) - p(b) || PLAN.slump(a + m) - PLAN.slump(b + m)).slice(0, n); };
window.kortNavn = (id) => ingOf(id).n.replace(/^friske? /, '');
/* ord i løbende tekst, man kan trykke på. Kommaet følger ordet */
window.remse = (xs, sidst = '.') => `<p class="ordene">${xs.map((x, i) => `<span>${x}${i < xs.length - 1 ? ',' : sidst}</span>`).join(' ')}</p>`;
window.ordene = (ids, sidst = '.') => remse(ids.map(id => `<button data-g="raavare" data-a="${e(id)}">${e(kortNavn(id))}</button>`), sidst);
window.saesonvalg = () => { const nu = MOTOR.saesonNu(); return `<div class="sa" role="group" aria-label="Årstid">${MOTOR.SAES.map(s => `<button data-g="saeson" data-a="${s}" aria-pressed="${SA() === s}">${AARSTID[s].navn}${s === nu && SA() !== nu ? '<small>nu</small>' : ''}</button>`).join('')}</div>`; };
G.saeson = (s) => { S.nuSaeson = s === MOTOR.saesonNu() ? null : s; if (document.startViewTransition) document.startViewTransition(opdater); else opdater(); };
/* øverste linje er tekst. Den store overskrift står i siden, den lille kommer frem, når man ruller */
window.hoved = (t, x = '') => `<header class="bar"><span class="navn">${e(t)}</span>${x}<button data-g="søg">Søg</button></header><div class="sek"><h1>${e(t)}</h1></div>`;
window.under = (t, x = '', o = {}) => `<header class="bar"><button data-g="tilbage">Tilbage</button><span class="navn">${e(t)}</span>${x}</header>${o.uden ? '' : `<div class="sek"><h1 class="under">${e(t)}</h1>${o.led ? `<p class="led">${e(o.led)}</p>` : ''}</div>`}`;
G.fav = (id, el) => { const i = S.fav.indexOf(id); i < 0 ? S.fav.unshift(id) : S.fav.splice(i, 1); gem(); $$(`[data-g=fav][data-a="${id}"]`).forEach(x => { x.setAttribute('aria-pressed', i < 0); x.textContent = i < 0 ? 'Gemt' : 'Gem'; }); besked(i < 0 ? 'Gemt som favorit' : 'Fjernet fra favoritter'); };
})();
