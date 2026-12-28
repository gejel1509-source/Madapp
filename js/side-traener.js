/* Træneren: forløbet, dommen og råbene i kokketilstand */
(() => {
const ALLE = BLOKKE.flatMap(([bn, bt, ps], b) => ps.map((p, i) => ({ nr: b * 4 + i + 1, blok: b, bn, proeve: i === 3, t: p[0], ret: p[1], niv: p[2], mod: p[3], ordre: p[4], krav: p[5], ros: p[6] }))), SIDST = ALLE.length;
const T = () => S.traener, idag = () => PLAN.dato(new Date()), pas = (n) => ALLE[Math.min(SIDST, Math.max(1, +n || 1)) - 1];
const naeste = () => ALLE.find(p => !T().klar[p.nr]) || null, antal = () => Object.keys(T().klar).length;
/* skal være på dette pas nu, hvis man tager ét om ugen */
const plan = () => T().start ? Math.min(SIDST, Math.floor(PLAN.dageTil(idag(), T().start) / 7) + 1) : 0;
const uger = (n) => n === 1 ? 'En uge' : n + ' uger';
const tempo = () => { const d = antal() + 1 - plan(); return d >= 1 ? `${uger(d)} foran. Godt. Bliv der.` : d === 0 ? 'Lige på planen.' : d === -1 ? 'En uge bagud. Vælg en aften, og få det gjort.' : `${uger(-d)} bagud. Ikke flere undskyldninger. Tag to pas i denne uge.`; };
/* det første, træneren siger: ud fra det, du har lavet, og ikke har lavet */
const hilsen = () => { const l = S.log[0], d = l ? PLAN.dageTil(idag(), l.dato) : null, r = l && R(l.id), navn = r ? stort(r.t.split(' med ')[0]) : 'Retten';
  if (!T().start) return 'Et år. 48 pas. Ét om ugen. Jeg siger, hvad du skal lave, og hvad der skal være i orden. Du laver det og bedømmer dig selv ærligt. Snyder du, snyder du kun din egen aftensmad.';
  if (!naeste()) return 'Du har bestået det hele. Nu holder du niveauet, eller du løfter det. Du laver ikke noget halvt igen.';
  if (d !== null && d > 9) return `Du har ikke lavet mad med mig i ${d} dage. Hænder glemmer. Ind i køkkenet.`;
  if (l && d <= 9) { const hv = l.kons === 'For tørt' ? 'blev for tørt' : l.kons === 'For blødt' ? 'blev for blødt' : l.smag === 'Manglede noget' ? 'manglede noget' : '', v = COACH.vane();
    if (hv && v) return { tør: `Tør mad ${COACH.gange(v[1])} på det sidste. Det er ikke uheld, det er en vane. Termometeret ligger fremme, før du tænder, og du måler to minutter før tiden.`, blød: `For blødt ${COACH.gange(v[1])} på det sidste. Du bruger for lidt varme og fylder for meget på panden. To hold. Hver gang.`, flad: `Maden har manglet noget ${COACH.gange(v[1])} på det sidste. Du smager for lidt. Fem gange under hver ret, og den sidste gang lige før du anretter.` }[v[0]];
    if (hv && r) return `${navn} ${hv}. ${COACH.sidst(r)}`;
    if (l.smag === 'Fantastisk') return `${navn} var fantastisk. Godt. Kan du gøre det igen? Én gang er held. To gange er håndværk.`; }
  return Object.keys(T().klar).length ? 'Godt, du er her. Vi går videre.' : 'Første pas venter. Forklædet på.'; };
/* det modul, der oftest har kostet et krav */
const svag = () => { const x = Object.entries(T().fejl).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1])[0]; return x && [MOD.find(m => m.id === x[0]), x[1]]; };
const menu = () => [[PROEVEMENU[SA()] || PROEVEMENU.vinter, 1], ['and', 2], [PROEVEMENU.dessert, 2]];
const retterI = (p) => p.nr === SIDST ? menu() : p.ret ? [[p.ret, p.niv]] : [];
const status = (p) => T().klar[p.nr] ? 'Bestået' : p === naeste() && T().start ? 'Nu' : T().forsoeg[p.nr] ? 'Om igen' : '';
const sek = (t, h, x = '') => `<section class="sek"><header><h2>${t}</h2>${x}</header>${h}</section>`;

/* dagens øvelse: fem minutter, valgt efter dit svageste område */
const oevH = () => { const o = COACH.oevelse(), x = OEVELSER[o.i], k = COACH.stime(), kn = (v, t) => `<button data-g="trOev" data-a="${o.i},${v}" aria-pressed="${o.svar === v}">${t}</button>`;
  return `<section class="sek" id="oevelse"><header><h2>I dag, fem minutter</h2>${k > 1 ? `<p class="sub">${k} dage i træk</p>` : ''}</header><div class="felt"><p class="sub">${o.igen ? 'Om igen. Du nåede den ikke sidst' : e(EMNER.find(q => q[0] === x[0])[1])}</p><h3>${e(x[1])}</h3><p>${e(x[2])}</p><p class="mt"><b>Kravet</b><br>${e(x[3])}</p><div class="stem to mt">${kn(1, 'Klaret')}${kn(0, 'Ikke endnu')}</div>${o.svar === 1 ? '<p class="sub mt">Godt. Ny øvelse i morgen.</p>' : o.svar === 0 ? '<p class="sub mt">Ærligt. Så tager vi den igen i morgen.</p>' : ''}</div></section>`; };
/* form: en streg for hvert område */
const formH = () => { const x = COACH.form(), lav = x.slice().sort((a, b) => a.v - b.v)[0]; return `<section class="sek"><header><h2>Din form</h2></header>${x.map(q => `<a class="form" href="#/emne/${q.id}"><span>${e(q.navn)}</span><span class="sub">${q.ord}</span><span class="gang"><i style="width:${q.v}%"></i></span></a>`).join('')}<p class="sub mt">Tallene kommer fra beståede pas, øvelser og det, du trykker efter maden. Svagest lige nu: ${e(lav.navn.toLowerCase())}.</p></section>`; };
const ugeH = () => { const u = COACH.ugen(); return `<section class="sek"><header><h2>Ugens dom</h2></header><p class="led" style="margin:0">${e(u.t)}</p>${u.m ? `<p class="mt">${e(u.m)}</p>` : ''}<div class="tip"><b>Målet for næste uge</b>${e(u.maal)}</div></section>`; };
/* ekstra træning: retter, der øver det, der har kostet flest krav */
const ekstraH = (sv) => { const m = sv && sv[0]; if (!m) return ''; const nyl = new Set(S.log.slice(0, 8).map(l => l.id)), sa = SA(), rs = m.ops.map(R).filter(r => r && r.niv && !nyl.has(r.id) && PLAN.tilpas(r, S.prof) && MOTOR.rettensSaeson(r).liste.includes(sa)).sort((a, b) => a.l - b.l).slice(0, 3); return rs.length ? sek('Ekstra træning', `<p class="sub">Dit svage punkt er ${e(m.t.toLowerCase())}. Lav én af dem i denne uge.</p>${rs.map(r => ret(r)).join('')}`) : ''; };
const kontrolH = () => { const p = COACH.kontrol(); return p ? `<section class="sek"><div class="felt dyb"><p class="sub">Kontrol. Det er mindst to måneder siden</p><h3>${e(p.t)}. Kan du det stadig?</h3><p>Kravet var: ${e(p.krav[0][0])}</p><div class="stem to mt"><button data-g="trKontrol" data-a="${p.nr},1">Ja</button><button data-g="trKontrol" data-a="${p.nr},0">Nej</button></div></div></section>` : ''; };
V.traener = () => { const p = naeste(), n = antal(), sv = svag(), st = T().start;
  return { fane: 'laer', titel: 'Træneren', dyb: true, h: under('Træneren', '', { foto: 'kniv', led: hilsen() })
  + (!st ? `<div class="sek mt2">${knap('trBegynd', '', '<span>Begynd</span><span>Pas 1 af 48</span>', 'kn a')}</div>` : '')
  + (st && p ? `<section class="sek"><p class="sub" style="margin-bottom:8px">Pas ${p.nr} af ${SIDST}${p.proeve ? ', prøve' : ''}</p><h2 class="mel"><a href="#/pas/${p.nr}">${e(p.t)}</a></h2><p class="led">${e(p.ordre)}</p><a class="kn a mt2" href="#/pas/${p.nr}"><span>${T().lavet[p.nr] ? 'Hent dommen' : 'I gang'}</span><span>${T().forsoeg[p.nr] ? `${T().forsoeg[p.nr] + 1}. forsøg` : ''}</span></a></section>` : '')
  + (st ? kontrolH() : '') + oevH() + (st || S.log.length ? ugeH() : '') + (st ? formH() : '')
  + (st ? `<section class="sek">${ord2([['Bestået', `${n} af ${SIDST}`], ['Tempo', p ? tempo() : 'I mål'], ['Svagt punkt', sv && sv[0] ? `<a href="#/modul/${sv[0].id}">${e(sv[0].t)}</a>. Det har kostet dig ${sv[1]} krav.` : '']])}<div class="ln"></div></section>` : '')
  + (st ? ekstraH(sv) : '')
  + `<section class="sek"><header style="margin-bottom:0"><h2>Hele forløbet</h2><p class="sub">Består du prøven, er blokken din</p></header>${BLOKKE.map(([bn, bt], b) => { const ps = ALLE.filter(q => q.blok === b), k = ps.filter(q => T().klar[q.nr]).length; return `<details ${p && p.blok === b ? 'open' : ''}><summary>${b + 1}. ${e(bn)}<span class="sub" style="display:block;font-weight:400;letter-spacing:0;margin-top:3px">${e(bt)}${k ? ` ${k} af 4 bestået.` : ''}</span></summary><div>${ps.map(q => raekke('#/pas/' + q.nr, q.t, '', status(q))).join('')}</div></details>`; }).join('')}<div class="ln"></div></section>`
  + sek('Træneren i køkkenet', `${niv('trStemme', [['1', 'Til'], ['0', 'Fra']], v => (v === '1') === !T().stille, 'Træneren i køkkenet')}<p class="sub mt">Et kort råb ved hvert trin, når du laver mad.</p>${st ? `<div class="rk mt2">${knap('trForfra', '', 'Begynd forløbet forfra', 'lk sub')}</div>` : ''}`) }; };

/* krav med et tal: skriv, hvad termometeret viste, så dømmer træneren */
const maalH = (p, k, i, laast) => { const x = T().maal[p.nr + ',' + i], s = (T().svar[p.nr] || [])[i]; if (x === undefined && laast) return s === undefined || s === null ? '' : `<p class="sub mt">${s ? 'Opfyldt' : 'Ikke opfyldt'}</p>`; const d = x !== undefined && COACH.maalDom(k, x); return `<label class="fld mt" style="margin-bottom:0">Hvad viste termometeret? (°C)<input type="number" inputmode="decimal" min="0" max="120" step="0.5" value="${x !== undefined ? x : ''}" data-c="trMaal" data-a="${p.nr},${i}" ${laast ? 'disabled' : ''}></label>${d ? `<div class="tip"><b>${d.ok ? 'Opfyldt' : 'Ikke opfyldt'}</b>${e(d.t)}</div>` : `<button class="lk sub" data-g="trIkkeMaalt" data-a="${p.nr},${i}">Jeg målte ikke</button>${s === 0 ? '<div class="tip"><b>Ikke opfyldt</b>Så ved du det ikke. Det, der ikke er målt, er ikke bestået.</div>' : ''}`}`; };
V.pas = (n) => { const p = pas(n), t = T(), rs = retterI(p), svar = t.svar[p.nr] || [], klar = t.klar[p.nr], dom = t.dom[p.nr], m = MOD.find(x => x.id === p.mod), alle = svar.filter(x => x === 0 || x === 1).length === 3, mgl = p.krav.filter((_, i) => svar[i] === 0), v = pas(p.nr + 1);
  const igaar = rs.some(([id, nv]) => UDGAVE(R(id), { niv: nv }).steps.some(s => s.foer)); const fravalgt = rs.some(([id]) => !PLAN.tilpas(R(id), S.prof));
  const krav = `<ol class="trin">${p.krav.map(([k, ret], i) => `<li class="tr"><span class="nr">${i + 1}</span><div><p style="margin:0">${e(k)}</p>${COACH.maal(k) && (t.lavet[p.nr] || klar) ? maalH(p, k, i, dom || klar) : t.lavet[p.nr] || klar ? `<div class="stem to mt">${[['1', 'Ja'], ['0', 'Nej']].map(([x, u]) => `<button data-g="trSvar" data-a="${p.nr},${i},${x}" aria-pressed="${svar[i] === +x}" ${dom || klar ? 'disabled' : ''} aria-label="${u} til krav ${i + 1}">${u}</button>`).join('')}</div>` : ''}${dom === 'om' && svar[i] === 0 ? `<div class="tip"><b>Ret det sådan</b>${e(ret)}</div>` : ''}</div></li>`).join('')}</ol><div class="ln"></div>`;
  const nej = ['', 'Næsten er ikke bestået.', 'To af tre krav gik tabt. Det er ikke uheld, det er sjusk.', 'Nej. Alle tre krav gik tabt. Godt, du er ærlig. Læs passet igen, før du tænder for noget.'][mgl.length], f = t.forsoeg[p.nr] || 0;
  const slut = klar ? `<section class="sek"><div class="felt dyb"><p class="sub">Bestået ${klar.f > 1 ? `i ${klar.f}. forsøg` : klar.f ? 'i første forsøg' : 'med prøven'}</p><h3>${e(p.ros)}</h3></div>${p.nr < SIDST ? `<a class="kn a mt2" href="#/pas/${v.nr}"><span>Næste pas</span><span>${e(v.t)}</span></a>` : ''}${knap('trOm', p.nr, 'Tag passet igen', 'lk sub')}</section>`
    : dom === 'om' ? `<section class="sek"><div class="felt dyb"><p class="sub">Ikke bestået, ${f}. forsøg</p><h3>${nej}</h3><p>${f > 1 ? 'Du kom tilbage. Det gør de fleste ikke. Ret det, der står, og kun det.' : 'Ret det, der står ovenfor. Lav retten igen, mens du kan huske, hvad der gik galt.'}</p></div>${knap('trOm', p.nr, '<span>Prøv igen</span>', 'kn a mt2')}${m ? raekke('#/modul/' + m.id, 'Læs op på ' + m.t.toLowerCase(), 'Ti minutter nu sparer en middag') : ''}</section>`
    : t.lavet[p.nr] ? `<section class="sek">${knap('trDom', p.nr, '<span>Giv mig dommen</span>', 'kn a', alle ? '' : 'disabled')}<p class="sub mt">${alle ? 'Ærligt?' : 'Svar på alle tre. Ærligt.'}</p></section>`
    : `<section class="sek">${knap('trLavet', p.nr, 'Jeg har lavet det. Bedøm mig.', 'kn bred')}<p class="sub mt">Lav maden først. Så taler vi.</p></section>`;
  return { fane: 'laer', titel: p.t, dyb: true, h: under(p.t, '', { led: p.ordre }) + `<div class="sek" style="margin-top:14px"><p class="sub">Pas ${p.nr} af ${SIDST}. ${e(p.bn)}.${p.proeve ? ' Prøve.' : ''}</p></div>`
  + sek(p.nr === SIDST ? 'Menuen' : 'Opgaven', (rs.length ? rs.map(([id, nv]) => raekke(`!trLav|${id},${nv}`, R(id).niv.t[nv], NIVEAU[nv] + ' · ' + nivTid(R(id), nv))).join('') + `<div class="ln"></div>${igaar ? '<div class="tip"><b>Begynd dagen før</b>Der er arbejde, som skal være gjort i går. Læs opskriften, to dage før du vil lave den.</div>' : ''}${fravalgt ? '<p class="sub mt">Retten bygger på noget, du har fravalgt. Vælg en ret, der ligner, og brug de samme krav.</p>' : ''}<div class="stak mt2">${rs.length === 1 ? knap('trUge', rs[0].join(','), 'Læg den i ugen', 'kn bred') : ''}</div>` : `${raekke('#/byg', 'Byg en ret', 'Kun hvis du går helt i stå')}<div class="ln"></div>`))
  + (m ? sek('Læs først', modR(m) + '<div class="ln"></div>') : '') + sek('Kravene', krav, '<p class="sub">Alle tre skal være i orden</p>') + slut }; };

G.trBegynd = () => { T().start = idag(); gem(true); gaa('#/pas/1'); };
G.trForfra = () => ark('Begynd forfra?', `<p class="led" style="margin:0 0 24px">Alle beståede pas bliver slettet. Logbogen bliver stående.</p>${knap('trForfraJa', '', '<span>Ja, slet og begynd forfra</span>', 'kn a')}`);
G.trForfraJa = () => { const g = JSON.parse(JSON.stringify(S.traener)); Object.assign(S.traener, { start: '', klar: {}, svar: {}, dom: {}, forsoeg: {}, fejl: {}, lavet: {}, maal: {}, oev: {}, kontrol: {} }); gem(true); lukAlle(); opdater(); besked('Forløbet er nulstillet', () => { S.traener = g; gem(true); opdater(); }); };
G.trStemme = (v) => { T().stille = v === '0'; gem(); opdater(); };
/* åbn retten på det niveau, passet kræver */
const saet = (id, n) => { const r = R(id), v = { ...valgFor(r) }; S.valg[id] = { ...v, niv: +n, loft: {} }; gem(); };
G.trLav = (a) => { const [id, n] = a.split(','); if (!T().start) T().start = idag(); saet(id, n); gaa('#/opskrift/' + id); };
G.trUge = (a) => { const [id, n] = a.split(','); if (!T().start) T().start = idag(); saet(id, n); G.iUge(id); };
G.trLavet = (n) => { if (!T().start) T().start = idag(); T().lavet[n] = idag(); gem(); opdater(); };
G.trSvar = (a) => { const [n, i, x] = a.split(',').map(Number), s = T().svar[n] = T().svar[n] || [null, null, null]; s[i] = x; gem(); opdater(); };
G.trMaal = (v, k) => { const [n, i] = k.dataset.a.split(',').map(Number), x = parseFloat(String(v).replace(',', '.')), t = T(), s = t.svar[n] = t.svar[n] || [null, null, null]; if (!(x > 0 && x <= 120)) { delete t.maal[n + ',' + i]; s[i] = null; } else { t.maal[n + ',' + i] = x; s[i] = COACH.maalDom(pas(n).krav[i][0], x).ok; } gem(); opdater(); };
G.trIkkeMaalt = (a) => { delete T().maal[a]; G.trSvar(a + ',0'); };
G.trOev = (a) => { const [i, ok] = a.split(',').map(Number), d = idag(), g = T().oev[d]; if (g && g[1] === ok) delete T().oev[d]; else T().oev[d] = [i, ok]; const x = Object.keys(T().oev).sort(); while (x.length > 400) delete T().oev[x.shift()]; gem(); opdater(); };
G.trKontrol = (a) => { const [n, ok] = a.split(',').map(Number), t = T(), p = pas(n); t.kontrol[n] = idag(); if (!ok) { G.trOm(n); besked('Så tager vi den igen'); } else { gem(); opdater(); besked('Godt. Jeg spørger igen'); } };
G.trDom = (n) => { const p = pas(n), t = T(), s = t.svar[n] || []; if (s.filter(x => x === 0 || x === 1).length < 3) return; t.forsoeg[n] = (t.forsoeg[n] || 0) + 1; const tabt = s.filter(x => x === 0).length;
  if (tabt) { t.dom[n] = 'om'; t.fejl[p.mod] = (t.fejl[p.mod] || 0) + tabt; }
  else { t.klar[n] = { d: idag(), f: t.forsoeg[n] }; delete t.dom[n]; if (p.proeve) ALLE.filter(q => q.blok === p.blok && !t.klar[q.nr]).forEach(q => { t.klar[q.nr] = { d: idag(), f: 0 }; }); delete t.fejl[p.mod]; }
  gem(true); opdater(); besked(tabt ? 'Ikke bestået' : p.proeve ? 'Prøven er bestået' : 'Bestået'); };
G.trOm = (n) => { const t = T(); [0, 1, 2].forEach(i => delete t.maal[n + ',' + i]); delete t.dom[n]; delete t.svar[n]; delete t.lavet[n]; if (t.klar[n]) { delete t.klar[n]; delete t.forsoeg[n]; } gem(); opdater(); };

window.TRAENER = { ALLE, naeste, retterI,
  /* råb til et trin: fast for hvert trin, så det ikke skifter, mens man læser */
  raab: (s, ctx) => { if (T().stille) return ''; const od = COACH.ordre(s, ctx); if (od) return od; const tx = s.s ? s.s.join(' ') : '', g = s.tek === 'pande' ? /kold(,| og)?[^.]{0,8} pande|kold, tør pande/i.test(tx) ? 'kold' : s.varme >= 8 ? 'hed' : 'pande' : s.tek, l = RAAB[g]; return l ? l[Math.floor(PLAN.slump(s.titel + g) * l.length) % l.length] : ''; },
  /* ret er lavet færdig i kokketilstand: var det ugens pas? */
  faerdig: (ids) => { const p = T().start && naeste(); if (!p || !retterI(p).some(([id]) => ids.includes(id)) || (p.nr === SIDST && !ids.includes('and'))) return 0; T().lavet[p.nr] = idag(); return p.nr; },
  /* linje til forsiden: dagens øvelse, når der ikke er et pas at tage fat på */
  oevelse: () => { if (!T().start || T().oev[idag()]) return null; const o = OEVELSER[COACH.oevelse().i]; return ['Dagens øvelse: ' + o[1].toLowerCase(), 'Fem minutter hos træneren', '#/traener']; },
  /* linje til forsiden, når ugens pas ikke er bestået */
  uge: () => { const p = T().start && naeste(); if (!p) return null; const sidst = Object.values(T().klar).map(k => k.d).sort().pop(); if (sidst && PLAN.dageTil(idag(), sidst) < 4 && !T().lavet[p.nr]) return null; return T().lavet[p.nr] ? ['Hent dommen: ' + p.t, 'Tre krav. Svar ærligt.', '#/pas/' + p.nr] : [`Træneren: ${p.t}`, `Pas ${p.nr} af ${SIDST}. ${retterI(p).length ? R(retterI(p)[0][0]).niv.t[retterI(p)[0][1]] : 'Uden opskrift'}`, '#/pas/' + p.nr]; } };
})();
