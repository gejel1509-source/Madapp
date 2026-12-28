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
window.navnAf = (r, b) => { if (r.niv) return r.valgt ? r.t : b && b.niv !== undefined && b.niv !== null ? r.niv.t[+b.niv] : r.t; const no = b && [b.byt || {}, ...(b.del || [])]; if (!no) return r.t; const v = (id) => (b.byt && b.byt[id]) || (b.del || []).includes(id); return v('champignon') || v('skovsvampe') ? stort(r.t.replace(/ med svampe og /i, ' med ').replace(/ med svampe$/i, '').replace(/^svampe/i, 'Perlebyg')) : r.t; };
/* gram -> rummål og omvendt. TÆT står i niveau.js. Friske urter vejes sjældent, så de vises også i kviste og håndfulde */
const KVIST = { timian: 1, rosmarin: 2, salvie: 1 }, URT = ['persille', 'dild', 'koriander', 'kørvel', 'purløg', 'basilikum', 'mynte'];
const urtTxt = (v) => v.u !== 'g' ? '' : KVIST[v.vareId] ? 'ca. ' + Math.max(1, Math.round(v.m / KVIST[v.vareId])) + (v.vareId === 'salvie' ? ' blade' : ' kviste') : URT.includes(v.vareId) ? (v.m < 7 ? 'en lille håndfuld' : v.m < 16 ? 'en håndfuld' : v.m < 32 ? 'ca. et bundt' : 'ca. ' + Math.round(v.m / 25) + ' bundter') : '';
const rum = (dl) => dl >= 0.95 ? MOTOR.maengde(Math.round(dl * 2) / 2 * 100, 'ml').replace(/ ml$/, ' ml') : MOTOR.maengde(Math.max(.25, Math.round(dl * 100 / 15 * 2) / 2), 'spsk');
window.begge = (v) => { const t = TÆT[v.vareId]; let to = ''; if (v.u === 'g' && t) to = 'ca. ' + rum(v.m / t); else if (v.u === 'ml' && v.m >= 100 && v.m < 1000) to = Math.round(v.m / 5) * 5 + ' ml'; else if (v.u === 'spsk' || v.u === 'tsk') { const ml = v.m * (v.u === 'spsk' ? 15 : 5); if (t && ml >= 5) to = 'ca. ' + Math.max(1, Math.round(ml * t / 100)) + ' g'; else if (ml >= 45) to = Math.round(ml) + ' ml'; } return [v.txt, [to, v.stk, urtTxt(v)].filter(Boolean).join(' · ')]; };
/* valgene for en ret: ugens dag, hvis man kommer derfra, ellers mine egne */
window.valgFor = (r, dag) => { if (dag !== undefined && dag !== '' && S.uge && S.uge.dage[dag] && S.uge.dage[dag].id === r.id) return S.uge.dage[dag]; const t = PLAN.tilpas(UDGAVE(r), S.prof) || { byt: {}, del: [] }; if (r.niv && S.valg[r.id] && S.valg[r.id].niv === undefined) Object.assign(S.valg[r.id], { niv: 1, loft: {}, tid: 'normal' }); return S.valg[r.id] || { p: Math.max(1, r.c.some(c => ['bagværk', 'grund', 'fond', 'sauce', 'dressing', 'olie', 'drik', 'dessert'].includes(c)) || r.p > 4 || r.hel ? Math.max(r.p, r.hel ? S.prof.p : 0) : SKALA.portioner(r, S.prof.p)), tid: 'normal', byt: { ...t.byt }, del: [...t.del], ...(r.niv ? { niv: 1, loft: {} } : {}), ny: true }; };
window.saetValg = (r, dag, o) => { const v = valgFor(r, dag); Object.assign(v, o); if (v.ny) { delete v.ny; S.valg[r.id] = v; } gem(); return v; };
const b = (n) => `<b>${e(n)}</b>`;
/* ovnen: opskrifterne er skrevet til over- og undervarme. Med varmluft vises alle ovntemperaturer 20 °C lavere. Olie, karamel og kød i midten røres ikke */
const LUFT = () => S.prof.ovn === 'luft'; window.OVNNAVN = () => LUFT() ? 'varmluft' : 'over- og undervarme';
window.OVNT = (t, iOvn) => !t || !LUFT() ? t : String(t).split(/(?<=[.!?|])/).map(q => iOvn || /ovn|\bbag(e|er|es|t)?\b/i.test(q) || /minutter ved|\blun/i.test(q) && !/olie/i.test(q) ? q.replace(/(\d{3})(?:-(\d{3}))?(?= °C)/g, (m, a, b) => (a - 20) + (b ? '-' + (b - 20) : '')) : q).join('');
const ovnTrin = (s) => { const o = s.tek === 'ovn', f = (t) => OVNT(t, o); return { ...s, s: s.s.map(f), se: f(s.se), hv: f(s.hv), galt: f(s.galt), tip: f(s.tip), noter: s.noter.map(f) }; };
const medOvn = (r, b) => { if (LUFT() && !r.egen) { b.steps = b.steps.map(ovnTrin); if (b.foer) b.foer = b.foer.map(ovnTrin); } return b; };
window.bygR = (r, v, ren) => medOvn(r, MOTOR.byg(r, { p: v.p, tid: v.tid, niv: v.niv, loft: v.loft, byt: v.byt, del: v.del, styrke: v.styrke || S.prof.styrke }, ren ? undefined : b));
/* en ret som på et menukort: navn, én linje om smagen, tid */
window.smagslinje = (r, v) => r.niv && v && v.niv !== undefined && v.niv !== null ? r.niv.s[+v.niv] : SMAG[r.id] || String(r.why || '').split(/(?<=[.!?]) /)[0].replace(/\.$/, '');
const retInd = (r, x) => `<span class="n">${e(navnAf(r, x.v || PLAN.tilpas(r, S.prof)))}</span><span class="t">${r.niv && !x.v ? 'fra ' : ''}${MOTOR.tidstekst(x.v ? PLAN.tidAf(r, x.v) : r.min)}</span>${x.mk ? `<span class="s mk">${e(x.mk)}</span>` : ''}`;
const mini = (r) => `<span class="kb">${billede(retfoto(r))}</span>`;
window.ret = (r, x = {}) => x.g ? `<button class="ret th" data-g="${x.g}" data-a="${e(x.a)}">${mini(r) + retInd(r, x)}</button>` : `<a class="ret th" href="${x.h || '#/opskrift/' + r.id}">${mini(r) + retInd(r, x)}</a>`;
/* fotokort. Fotoet viser en råvare fra retten, ikke retten selv */
const kortInd = (f, t, u, mk) => `<span class="kb">${billede(f)}${mk ? `<i>${e(mk)}</i>` : ''}</span><b>${delbar(t)}</b>${u ? `<small>${e(u)}</small>` : ''}`;
window.kort = (h, f, t, u = '', mk = '') => h[0] === '!' ? (([g, a = '']) => `<button class="kort" data-g="${g}" data-a="${e(a)}">${kortInd(f, t, u, mk)}</button>`)(h.slice(1).split('|')) : `<a class="kort" href="${e(h)}">${kortInd(f, t, u, mk)}</a>`;
window.retkort = (r, x = {}) => kort(x.h || '#/opskrift/' + r.id, retfoto(r), navnAf(r, x.v || PLAN.tilpas(r, S.prof)), (r.niv && !x.v ? 'fra ' : '') + MOTOR.tidstekst(x.v ? PLAN.tidAf(r, x.v) : r.min), x.mk || '');
/* naboer i et gitter får ikke samme foto, hvis rækkefølgen kan undgå det */
const spred = (rs) => { const ud = [], ko = rs.slice(); while (ko.length) { const nær = ud.slice(-3).map(retfoto), i = ko.findIndex(r => !nær.includes(retfoto(r))); ud.push(ko.splice(i < 0 ? 0 : i, 1)[0]); } return ud; };
window.retter = (rs, x = {}) => `<div class="gitter">${spred(rs).map(r => retkort(r, typeof x === 'function' ? x(r) : x)).join('')}</div>`;
window.retspor = (rs) => `<div class="spor">${spred(rs).map(r => retkort(r)).join('')}</div>`;
window.retrk = (rs) => `<div>${rs.map(r => ret(r)).join('')}</div>`;
window.flise = (h, f, t, u = '', kl = '') => `<a class="flise ${kl}" href="${e(h)}">${f ? billede(f) : ''}<b>${e(t)}</b>${u ? `<small>${e(u)}</small>` : ''}</a>`;
window.vej = (h, t, u = '') => `<a class="vej" href="${e(h)}"><b>${e(t)}</b>${u ? `<small>${e(u)}</small>` : ''}</a>`;
window.fakta = (xs) => { const l = xs.filter(x => x && x[1]); return `<div class="fakta ${l.length === 2 ? 'to' : ''}">${l.map(([a, b]) => `<div><span>${a}</span><b>${e(b)}</b></div>`).join('')}</div>`; };
window.top1 = (f) => f ? `<div class="top">${billede(f).replace('loading="lazy" ', '')}</div>` : '';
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
window.varmeH = (s) => { if (s.tek === 'ovn') { const g = PLAN.ovnGrad(s); return g ? `Ovn ${g} °C` : ''; } return s.varme ? s.varme + ' af 9' : ''; };
/* ---------- tre niveauer ---------- */
/* fagord i en tekst bliver til noget, man kan trykke på. Kun første gang hvert ord nævnes på siden */
const FORMER = FAGORD.flatMap(([n, f], i) => f.split('|').map(x => [x, i])).sort((a, b) => b[0].length - a[0].length), FRE = new RegExp('(?<![\\p{L}])(' + FORMER.map(x => x[0]).join('|') + ')(?![\\p{L}])', 'giu'), FNR = Object.fromEntries(FORMER);
window.fagord = (h, set = new Set()) => { let i = 0; return h.split(/(<[^>]+>)/).map(d => { if (d[0] === '<') { if (/^<(a|button)\b/.test(d)) i++; else if (/^<\/(a|button)>/.test(d)) i--; return d; } return i ? d : d.replace(FRE, (o) => { const k = FNR[o.toLowerCase()]; if (k === undefined || set.has(k)) return o; set.add(k); return `<button class="ord fg" data-g="fagord" data-a="${k}">${o}</button>`; }); }).join(''); };
G.fagord = (k) => { const f = FAGORD[k]; ark(f[0], `<p class="led" style="margin:0 0 8px">${e(f[2])}</p>${raekke(video(f[0] + ' madlavning teknik'), 'Se det på video', 'Åbner en søgning på YouTube')}<div class="ln"></div>`); };
/* tiden står under hvert niveau */
window.nivTid = (r, n) => MOTOR.tidstekst(PLAN.tidAf(r, { niv: n })) + (UDGAVE(r, { niv: n }).steps.some(s => s.foer) ? ' og dagen før' : '');
/* kun det, der skal bruges i dag, eller kun det, der hører til dagen før */
const kunTrin = (b, st) => ({ ...b, ing: b.ing.filter(v => st.some(s => s.brugt.includes(v.id))).map(v => { const m = st.flatMap(s => (s.maal || []).filter(x => x[0] === v.id).map(x => x[1].replace(/ stk$/, '').replace(/ /g, '\u00a0'))); return m.length ? { ...v, txt: m.join(' + ') } : v; }) });
window.kunTrin = kunTrin;
window.iDag = (b) => b.foer && b.foer.length ? kunTrin(b, b.steps) : b;
window.iGaar = (b) => { const t = Math.max(...b.foer.map(s => s.fra)); return { ...kunTrin(b, b.foer), steps: b.foer, foer: [], frem: 5, min: t + 5, act: b.foer.filter(s => !PLAN.erPassiv(s)).reduce((a, s) => a + s.min, 5) }; };
window.nivvalg = (g, r, v, pre = '') => { const eget = Object.values(v.loft || {}).some(x => x !== +v.niv); return niv(g, NIVEAU.map((n, i) => [pre + i, n, nivTid(r, i)]), k => +String(k).split(',').pop() === +v.niv, 'Niveau') + (eget ? `<p class="sub mt">Dit eget mix: ${e(MOTOR.og(Object.entries(v.loft).filter(([, x]) => x !== +v.niv).map(([i, x]) => r.niv.dele[i][0].toLowerCase() + ' på ' + NIVEAU[x])))}.</p>` : ''); };
/* skift niveau, og sig, hvad det gør ved indkøbslisten, hvis retten er på ugens plan */
window.skiftNiv = (v, o, iUgen) => { const r = R(v.id), hjemme = (x) => S.hjemme[x.vareId] || PLAN.BASISVARER().has(x.vareId) || x.vareId === 'vand', før = new Set(bygR(r, v, true).ing.map(x => x.vareId)); Object.assign(v, o); gem(); const nye = bygR(r, v, true).ing.filter(x => !før.has(x.vareId) && !hjemme(x)); opdater(); if (iUgen && nye.length) besked(`På listen: ${MOTOR.og(nye.slice(0, 3).map(x => x.navn))}${nye.length > 3 ? ' og ' + (nye.length - 3) + ' til' : ''}`); };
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
window.raaspor = (ids) => { const x = ids.filter(raafoto); return `<div class="spor smal">${x.map(i => kort('#/raavare/' + encodeURIComponent(i), raafoto(i), stort(kortNavn(i)))).join('')}</div>`; };
/* ét stykke viden om dagen, det samme hele dagen */
window.dagensViden = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5) % INDSIGT.length; };
window.saesonvalg = () => { const nu = MOTOR.saesonNu(); return `<div class="sa" role="group" aria-label="Årstid">${MOTOR.SAES.map(s => `<button data-g="saeson" data-a="${s}" aria-pressed="${SA() === s}">${AARSTID[s].navn}${s === nu && SA() !== nu ? '<small>nu</small>' : ''}</button>`).join('')}</div>`; };
G.saeson = (s) => { S.nuSaeson = s === MOTOR.saesonNu() ? null : s; if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) { const t = document.startViewTransition(opdater); [t.finished, t.ready, t.updateCallbackDone].forEach(l => l.catch(() => {})); } else opdater(); };
/* øverste linje er tekst. Den store overskrift står i siden, den lille kommer frem, når man ruller */
window.hoved = (t, x = '') => `<header class="bar"><span class="navn">${e(t)}</span>${x}<button data-g="søg">Søg</button></header><div class="sek"><h1>${e(t)}</h1></div>`;
/* lange sammensatte ord må kun deles, hvor delene mødes */
window.delbar = (t) => e(t).replace(/(chokolade|hytteost|rabarber|jordbær|granatæble|hokkaido|hasselnødde|hvidløgs|peberrods|smørdampede|blomkåls|jordskokke|kartoffel|lamme|fiske|estragon|reje)(mousse|mayonnaise|creme|chips|cookies|pandekager|lemonade|kerner|græskar|olie|mayo|suppe|salat|puré|frikadeller)/gi, '$1\u00ad$2');
/* "45 min, heraf 20 min med hænderne", men ikke når det er det samme */
window.tidMed = (min, act, ved = 'med hænderne') => act >= min - 2 ? `${MOTOR.tidstekst(min)}, og du er i gang hele tiden` : `${MOTOR.tidstekst(min)}, heraf ${MOTOR.tidstekst(act)} ${ved}`;
window.under = (t, x = '', o = {}) => `<header class="bar"><button data-g="tilbage">Tilbage</button><span class="navn">${e(t)}</span>${x}</header>${top1(o.foto)}${o.uden ? '' : `<div class="sek"><h1 class="under">${delbar(t)}</h1>${o.led ? `<p class="led">${e(o.led)}</p>` : ''}</div>`}`;
G.fav = (id, el) => { const i = S.fav.indexOf(id); i < 0 ? S.fav.unshift(id) : S.fav.splice(i, 1); gem(); $$(`[data-g=fav][data-a="${id}"]`).forEach(x => { x.setAttribute('aria-pressed', i < 0); x.textContent = i < 0 ? 'Gemt' : 'Gem'; }); besked(i < 0 ? 'Gemt som favorit' : 'Fjernet fra favoritter'); };
})();
