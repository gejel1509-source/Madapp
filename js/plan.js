/* Madplan, indkøb, spild og arbejdsplan. Rene funktioner uden skærm. */
(() => {
const { byg, erstatninger, rettensSaeson, varesaeson, omregn, og } = MOTOR;
const find = (id) => OPS.find(r => r.id === id) || (window.EGNE || []).find(r => r.id === id);
const SVAMPE = ['champignon', 'skovsvampe', 'portobello', 'østershatte', 'shiitake', 'svampe', 'tørrede svampe', 'kejserhatte'];
/* fravalg kan være en vare eller en gruppe */
const GRUPPER = { svampe: SVAMPE, 'fisk og skaldyr': Object.values(ING).filter(x => x.a === 'fisk').map(x => x.id).concat(['ansjos', 'fiskesauce', 'østerssauce', 'dashi', 'worcestersauce']), koriander: ['koriander'], svinekød: ['hakket svinekød', 'svinekæber', 'flæsk', 'flæsk i ét stykke', 'bacon', 'svinemørbrad', 'nakkefilet', 'svinekam med svær', 'kogt skinke', 'røget pølse', 'medister', 'pancetta', 'tørret skinke', 'leverpostej', 'spareribs', 'svinelever'], nødder: ['mandler', 'hasselnødder', 'valnødder', 'jordnødder', 'peanutbutter', 'pinjekerner', 'cashewnødder', 'marcipan'], mælk: ['mælk', 'fløde', 'cremefraiche', 'smør', 'græsk yoghurt', 'parmesan', 'cheddar', 'gruyère', 'feta', 'mozzarella', 'kærnemælk', 'hytteost', 'mascarpone', 'skyr', 'blåskimmelost', 'flødeost', 'ricotta', 'hvid chokolade'] };
const uoensket = (prof) => new Set((prof.fravalg || []).flatMap(f => GRUPPER[f] || [f]));
/* automatiske bytter ud fra det, man har fravalgt. null = retten bygger på varen */
const tilpas = (r, prof) => {
  const no = uoensket(prof), byt = {}, del = []; if (!no.size) return { byt, del };
  for (const [id, , , g] of r.ing) if (no.has(id)) { const e = erstatninger(r, id).find(s => !no.has(s.i)); if (g === '!' ) return null; if (e) byt[id] = e.i; else del.push(id); }
  return { byt, del };
};
const PROT = { okse: ['hakket oksekød', 'bøf', 'oksebov', 'kalveskank', 'culotte', 'kalveschnitzel'], svin: ['hakket svinekød', 'svinekæber', 'flæsk', 'flæsk i ét stykke', 'svinemørbrad', 'nakkefilet', 'svinekam med svær', 'medister', 'spareribs', 'bacon', 'kogt skinke', 'røget pølse', 'pancetta', 'tørret skinke'], fjerkræ: ['kylling, hel', 'kyllingeoverlår', 'overlår med skind', 'kyllingelår', 'kyllingebryst', 'kyllingeskrog', 'andebryst', 'andelår', 'and, hel', 'hakket kylling'], lam: ['hakket lammekød', 'lammeskank'], fisk: ['laks', 'torsk', 'rødspætte', 'rejer', 'makrel', 'ørred', 'røget laks', 'røget makrel', 'blåmuslinger', 'tun på dåse'], rest: ['stegt kød, rest'] };
const protein = (r) => { const h = r.ing.filter(x => x[3] === '!').concat(r.ing).map(x => x[0]); for (const id of h) for (const k in PROT) if (PROT[k].includes(id)) return k; return 'grønt'; };
const IKKE = ['tilbehør', 'snack', 'dessert', 'grund', 'sauce', 'morgenmad', 'bagværk', 'fond', 'dressing', 'olie', 'krydderi', 'drik'];
const erAften = (r) => !r.ing.some(x => x[0] === 'stegt kød, rest') && !r.c.some(c => IKKE.includes(c)) && (r.c.some(c => ['hverdag', 'weekend', 'gæster', 'fisk', 'klassiker', 'suppe', 'simremad'].includes(c)));
/* egner den sig til at blive varmet i mikroovn eller spist kold på arbejdet dagen efter */
const TÅLER = 'chili bolognese roedkarry butterchicken svinekaeber bourguignon gullasch lasagne moussaka shepherds millionboef bollerikarry moerbradgryde hoensesuppe kartoffelsuppe mapo krapow teriyaki tomkha biryani pulledpork koefte caesar nicoise poke bibimbap shawarma tacos larb jambalaya paella frikadeller lammefrikadeller kyllingaeblemost guleaerter ossobuco bolleriselleri quiche graeskkylling karrykylling kyllingwrap grillspyd kungpao yakiudon stegteris oyakodon biksemad braendende flaeskesteg heltkylling karbonader pho hakkeboef tarteletter medisterkaal'.split(' ');
const madpakkeEgnet = (r) => TÅLER.includes(r.id) || !!r.taaler || r.c.includes('madpakke');
/* v er dagens valg ({tid, niv, loft}) eller bare en hastighed. En løftet ret får sin tid fra niveauet */
const tidAf = (r, v = 'normal') => { if (r.niv && typeof v === 'object') return MOTOR.udgave(r, v).min; const tid = typeof v === 'object' ? v.tid : v; return tid && tid !== 'normal' && r[tid] ? r[tid].min : r.min; };
/* ugens niveau: Restaurant fredag, lørdag og på mærkedage. Ellers Bedre, og God, når Bedre tager for lang tid til en hverdag */
const niveauFor = (r, ug, fest, prof) => !r.niv ? undefined : fest || ug === 5 || ug === 6 ? 2 : tidAf(r, { niv: 1 }) <= (ug === 0 ? prof.weekend || 200 : prof.tid + 20) ? 1 : 0;
/* blid, gentagelig tilfældighed */
const slump = (frø) => { let x = 2166136261; for (const c of String(frø)) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } x ^= x >>> 13; x = Math.imul(x, 1540483477); x ^= x >>> 15; return (x >>> 0) / 4294967296; };
const KØK = { nordisk: ['Dansk', 'Nordisk'], fransk: ['Fransk', 'Italiensk'], asiatisk: ['Asiatisk', 'Indisk'], andre: [] };
const køkken = (r) => Object.keys(KØK).find(k => KØK[k].includes(r.k)) || 'andre';

/* ---------- Mængder i samme enhed ---------- */
/* tsk, spsk og ml lægges sammen som ml; fed, blade, stk og g for sig, med gram pr. stk hvor det kendes */
const TIL_G = { bundt: 30 };
const fæl = (id, m, u) => { const x = ingOf(id), pak = PAK[id]; const ml = omregn(m, u, 'ml'); if (ml !== null) return pak && pak[1] === 'g' ? [ml, 'g'] : [ml, 'ml'];
  if (u === 'stk' && pak && pak[1] === 'g' && x.pc) return [m * x.pc, 'g']; if (u === 'g' && pak && pak[1] === 'stk' && x.pc) return [m / x.pc, 'stk']; if (u === 'g' && pak && pak[1] === 'ml') return [m, 'ml']; return [m, u]; };
const BASISVARER = () => new Set(Object.values(LAGER).flat().filter(i => ['kolonial', 'krydderi'].includes(ingOf(i).a)).concat(['hvidløg', 'majsstivelse', 'bagepulver', 'natron', 'vaniljesukker', 'rapsolie', 'røget paprika', 'cayennepeber', 'kardemomme', 'tørret timian', 'hvidløgspulver', 'rødvinseddike', 'brun farin', 'flormelis', 'vand', 'grøntsagsfond', 'kyllingefond', 'oksefond', 'mayonnaise', 'ketchup']).filter(i => !['kikærter', 'hakkede tomater', 'kokosmælk', 'nudler', 'grønne linser', 'miso', 'tahin', 'spaghetti', 'risottoris', 'linser', 'mandler'].includes(i)));
const dato = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fraDato = (s) => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
const plusDage = (s, n) => { const d = fraDato(s); d.setDate(d.getDate() + n); return dato(d); };
const dageTil = (s, nu = dato(new Date())) => Math.round((fraDato(s) - fraDato(nu)) / 864e5);
const holdbar = (id) => HOLD[id] || HOLD.afd[ingOf(id).a] || 14;
/* ugens første dag: seneste indkøbsdag (0 = søndag) */
const ugeStart = (dag = 0, nu = new Date()) => { const d = new Date(nu); d.setDate(d.getDate() - ((d.getDay() - dag + 7) % 7)); return dato(d); };

/* ---------- Ugens plan ---------- */
const TRÆN = ['smag', 'saucer', 'pandesauce', 'fond', 'bruning', 'stegetid', 'fisk', 'smagstraening', 'umami', 'braisering', 'udenopskrift'];
const træner = (r, ønsker = TRÆN) => MOD.filter(m => m.ops.includes(r.id)).sort((a, b) => (ønsker.indexOf(a.id) + 1 || 99) - (ønsker.indexOf(b.id) + 1 || 99));
const portioner = (prof, r, i, start) => { const d = fraDato(plusDage(start, i)).getDay(), arbejde = d !== 5 && d !== 6; return SKALA.portioner(r, Math.max(prof.p, r.hel ? r.p : 0) + (prof.madpakke && arbejde && madpakkeEgnet(r) ? prof.madpakke : 0)); };
/* rest i åbnede pakker efter en ret: {vare: {m,u}} */
const rester = (valgte, prof, hjemme = {}) => { const brug = {}; const bas = BASISVARER();
  valgte.forEach(({ r, p, byt, del, tid, niv, loft }) => byg(r, { p, byt, del, tid, niv, loft, styrke: prof.styrke }).ing.forEach(v => { const [m, u] = fæl(v.vareId, v.m, v.u), k = v.vareId; if (bas.has(k)) return; brug[k] = brug[k] || { m: 0, u, dage: 0 }; if (brug[k].u === u) brug[k].m += m; brug[k].dage++; }));
  const ud = {}; Object.entries(brug).forEach(([k, b]) => { const P = PAK[k]; if (!P || P[1] !== b.u) return; const har = hjemme[k] && hjemme[k].u === b.u ? hjemme[k].m : 0, mangler = Math.max(0, b.m - har), pk = Math.max(Math.ceil(mangler / P[0] - 0.08), !har && mangler > 0 ? 1 : 0); /* uden noget hjemme skal der altid købes mindst én */ const rest = har + Math.max(0, pk) * P[0] - b.m; ud[k] = { rest: Math.max(0, rest), u: b.u, pk: Math.max(0, pk), brug: b.m, dage: b.dage, andel: rest / P[0] }; }); return ud; };
const frisk = (id) => holdbar(id) <= 16;
/* faste retter på mærkedage: måned-dag */
const HØJTID = { '11-10': ['and', 'Mortensaften'], '12-24': ['flaeskesteg', 'Juleaften'], '12-31': ['nytaarstorsk', 'Nytårsaften'] };
const KUN_HØJTID = { nytaarstorsk: ['12-31', '01-01'] };
const lavUge = ({ prof, start, seed = 0, laast = {}, hjemme = {}, sidst = [], favoritter = [], laert = {}, undgaa = [] }) => {
  const valgt = Array(7).fill(null); Object.entries(laast).forEach(([i, v]) => valgt[i] = v);
  const midt = fraDato(plusDage(start, 3)), sa = MOTOR.saesonNu(midt);
  const kand = OPS.concat(window.EGNE || []).filter(erAften).map(r => ({ r, t: tilpas(r, prof) })).filter(x => x.t && (prof.koedfri || protein(x.r) !== 'grønt'));
  for (let i = 0; i < 7; i++) { const h = HØJTID[plusDage(start, i).slice(5)], k = h && !valgt[i] && !undgaa.includes(h[0]) && !valgt.some(v => v && v.id === h[0]) && kand.find(x => x.r.id === h[0]); if (k) valgt[i] = { r: k.r, id: h[0], p: portioner(prof, k.r, i, start), tid: 'normal', ...k.t, niv: niveauFor(k.r, 0, true, prof), grunde: [h[1]], fest: true }; }
  const rækkefølge = [0, 6, 5, 1, 2, 3, 4].filter(i => !valgt[i]);
  for (const i of rækkefølge) {
    const ug = fraDato(plusDage(start, i)).getDay(), weekend = ug === 0 || ug === 6 || ug === 5, max = ug === 5 ? prof.tid + 20 : weekend ? prof.weekend || 200 : prof.tid + 5;
    const nu = valgt.filter(Boolean), nuR = rester(nu, prof, hjemme);
    let bedst = null;
    /* er der ikke flere hurtige retter, så hellere ti minutter mere end det samme igen, og hellere en længere ret end en tom aften */
    for (const ekstra of [0, 10, 25, 200]) { if (bedst && (ekstra > 10 || !sidst.slice(0, 28).includes(bedst.id))) break; for (const { r, t } of kand) {
      if (valgt.some(v => v && v.id === r.id) || undgaa.includes(r.id) || (KUN_HØJTID[r.id] && !KUN_HØJTID[r.id].includes(plusDage(start, i).slice(5)))) continue;
      let tid = 'normal'; const niv = niveauFor(r, ug, false, prof); if (r.min > max + ekstra) { if (r.fast && r.fast.min <= max + ekstra) tid = 'fast'; else continue; }
      const pr = protein(r), kk = køkken(r), s = rettensSaeson(r), grunde = ekstra ? ['Tager lidt længere, så du ikke får det samme igen'] : []; let x = slump(seed + r.id + i) * 5;
      if (!s.hele && s.liste.includes(sa)) { x += 5; grunde.push('I sæson'); } if (!s.liste.includes(sa)) continue;
      x += { nordisk: 2.5, fransk: 2.5, asiatisk: 2.5, andre: 0 }[kk];
      if (pr === 'fisk' && i > 2) continue; const antalP = nu.filter(v => protein(v.r) === pr).length; x -= antalP * antalP * 2.2 + (antalP ? 1 : 0); x -= nu.filter(v => køkken(v.r) === kk).length * 1.6; if (nu.some(v => v.r.k === r.k)) x -= 1.5;
      [i - 1, i + 1].forEach(j => { const v = valgt[j]; if (v) { if (protein(v.r) === pr) x -= 5; if (v.r.k === r.k) x -= 3; } });
      if (pr === 'fisk') { x += i <= 1 ? 6 : i <= 2 ? 2 : -9; if (i <= 1) grunde.push('Fisk først på ugen, mens den er frisk'); if (antalP >= 1) x -= 9; }
      const hakket = r.ing.some(([id]) => /^hakket/.test(id)); if (hakket) x += i <= 2 ? 2 : -3;
      if (weekend && ug !== 5) { if (r.min >= 60) { x += 5; grunde.push('Weekendprojekt'); } if (r.min >= 150) x += 1; } else if (r.act <= 25) x += 1.5;
      if (r.c.includes('gæster') && weekend) x += 1; if (prof.madpakke && ug !== 5 && ug !== 6 && madpakkeEgnet(r)) { x += 3; }
      const m = træner(r)[0]; if (m && !(laert[m.id] || {}).klar) { x += TRÆN.includes(m.id) ? 2.2 : 0.8; }
      if (favoritter.includes(r.id)) x += 2; const sd = sidst.indexOf(r.id); /* aldrig igen inden for fire uger, og helst først efter en tolv ugers tid */ if (sd >= 0) x -= sd < 28 ? 40 : 18 - (sd - 28) * 0.2; if (r.c.includes('rester') && r.id === 'biksemad') x -= 4;
      /* spild: point for at bruge åbnede pakker, minus for nye friske rester */
      const p = portioner(prof, r, i, start), efter = rester(nu.concat([{ r, p, ...t, tid, niv }]), prof, hjemme); let sp = 0; const deler = [];
      Object.entries(efter).forEach(([k, v]) => { if (!frisk(k)) return; const f = nuR[k]; if (f && f.dage < v.dage) { if (v.rest < f.rest || f.andel > 0.2) { sp += 4 * Math.min(1, f.andel); deler.push(k); } } else if (!f) sp -= 2 * Math.min(1, v.andel); });
      const hj = r.ing.filter(([id]) => hjemme[id] && hjemme[id].til && dageTil(hjemme[id].til, plusDage(start, i)) <= 3); if (hj.length) { sp += hj.length * 3; }
      x += sp; if (deler.length) grunde.push('Bruger resten af ' + og(deler.slice(0, 2).map(k => ingOf(k).n))); if (hj.length) grunde.unshift('Bruger ' + ingOf(hj[0][0]).n + ', før det bliver for gammelt');
      if (m) grunde.push('Træner ' + m.t.toLowerCase());
      if (!bedst || x > bedst.x) bedst = { x, r, id: r.id, p, tid, ...t, niv, grunde };
    } }
    if (bedst) { delete bedst.x; valgt[i] = bedst; }
  }
  /* frisk først: byt hverdagsretter, så det mest sarte ligger tidligst */
  const sart = (v) => Math.min(...v.r.ing.map(([id]) => holdbar(id) * (['kød', 'fisk'].includes(ingOf(id).a) ? .7 : 1)));
  const hv = [1, 2, 3, 4].filter(i => valgt[i] && !laast[i] && !valgt[i].fest); const alle = (a) => a.length < 2 ? [a] : a.flatMap((x, i) => alle([...a.slice(0, i), ...a.slice(i + 1)]).map(y => [x, ...y]));
  /* rækkefølgen må ikke give det samme kød tre dage i træk, heller ikke sammen med søndag og fredag */
  const pris = (s) => { const u = valgt.slice(); hv.forEach((d, n) => { u[d] = s[n]; }); const pr = u.map(v => v && protein(v.r)); let x = 0; for (let d = 2; d < 7; d++) if (pr[d] && pr[d] === pr[d - 1] && pr[d] === pr[d - 2]) x += 100; s.forEach((a, m) => s.slice(m + 1).forEach(b => { if (sart(a) > sart(b)) x += protein(b.r) === 'fisk' ? 5 : 1; })); return x; };
  const sort = alle(hv.map(i => valgt[i])).map(s => [pris(s), s]).sort((a, b) => a[0] - b[0])[0][1]; hv.forEach((i, n) => { valgt[i] = sort[n]; valgt[i].p = portioner(prof, valgt[i].r, i, start); valgt[i].niv = niveauFor(valgt[i].r, fraDato(plusDage(start, i)).getDay(), false, prof); });
  return valgt.map((v, i) => v && { id: v.id, p: v.p, tid: v.tid || 'normal', byt: v.byt || {}, del: v.del || [], ...(find(v.id).niv ? { niv: v.niv ?? 1, loft: v.loft || {} } : {}), grunde: (v.grunde || []).filter(g => !(g.startsWith('Fisk først') && i > 2)), laast: !!v.laast, klar: !!v.klar });
};
/* Små bytter, der sparer en hel pakke: en vare, der kun bruges lidt af, erstattes af en, som alligevel er åbnet */
/* navnet på det niveau, der er valgt */
const titelAf = (r, q) => r.niv && r.niv.t[+q.niv] || r.t;
const spareBytter = (uge, prof, hjemme = {}) => { const akt = uge.map((v, i) => v && !v.klar && find(v.id) && { ...v, i, r: find(v.id) }).filter(Boolean); const R = rester(akt, prof, hjemme), ud = [];
  Object.entries(R).forEach(([k, v]) => { if (!frisk(k) || v.andel < .45 || v.dage > 2 || ['kød', 'fisk'].includes(ingOf(k).a)) return; const ram = akt.filter(q => byg(q.r, q).ing.some(x => x.vareId === k)); const by = ram.map(q => { const U = MOTOR.udgave(q.r, q), x = U.ing.find(y => (q.byt[y[0]] || y[0]) === k); if (!x || x[3] === '!') return null; const e = erstatninger(U, x[0]).find(s => s.i !== k && R[s.i] && !ud.some(z => z.fra === s.i) && (R[s.i].rest > 0 || !frisk(s.i))); return e && { dag: q.i, id: x[0], til: e.i, note: e.w, ret: titelAf(q.r, q) }; }); if (by.length && by.every(Boolean)) ud.push({ fra: k, spar: v.pk, by }); });
  return ud; };
/* forslag til at bytte én dag */
const alternativer = (arg, i, n = 4) => { const ud = [], und = (arg.uge || []).filter(Boolean).map(v => v.id); const laast = {}; (arg.uge || []).forEach((v, j) => { if (v && j !== i) laast[j] = { ...v, r: find(v.id), laast: true }; });
  for (let k = 0; k < n; k++) { const u = lavUge({ ...arg, laast, undgaa: und.concat(ud.map(x => x.id)), seed: (arg.seed || 0) + 'alt' + k }); if (u[i]) ud.push(u[i]); } return ud; };

/* ---------- Indkøbsliste ---------- */
/* poster = [{id,p,tid,byt,del,dag}]  hjemme = {vare:{m,u,til}}  */
const indkoeb = (poster, prof, hjemme = {}, ekstra = []) => {
  const bas = BASISVARER(), sum = {};
  poster.forEach(q => { const r = find(q.id); if (!r) return; byg(r, { ...q, styrke: prof.styrke }).ing.forEach(v => { if (v.vareId === 'vand' || v.vareId === 'is' && r.id !== 'x' && ingOf('is').n === 'isterninger') return; const [m, u] = fæl(v.vareId, v.m, v.u), k = v.vareId; const s = sum[k] = sum[k] || { id: k, navn: v.navn, a: ingOf(k).a, dele: {}, til: [] }; s.dele[u] = (s.dele[u] || 0) + m; const tt = titelAf(r, q); if (!s.til.includes(tt)) s.til.push(tt); if (q.dag !== undefined) s.dag = Math.min(s.dag ?? 99, q.dag), s.sidst = Math.max(s.sidst ?? 0, q.dag); }); });
  ekstra.forEach(e => { const k = e.id || e.navn; const s = sum[k] = sum[k] || { id: k, navn: e.navn, a: e.id ? ingOf(e.id).a : 'andet', dele: {}, til: [], egen: true }; s.egen = true; if (e.m) s.dele[e.u] = (s.dele[e.u] || 0) + e.m; });
  const koeb = [], tjek = [];
  Object.values(sum).forEach(s => {
    const P = PAK[s.id]; const u = P && s.dele[P[1]] ? P[1] : Object.keys(s.dele)[0], har = hjemme[s.id];
    s.m = s.dele[u] || 0; s.u = u; const h = har && har.u === u ? har.m : 0; s.hjemme = h; s.mangler = Math.max(0, s.m - h);
    const andre = Object.entries(s.dele).filter(([x]) => x !== u).map(([x, m]) => MOTOR.maengde(m, x)); s.txt = [s.m ? MOTOR.maengde(s.egen && !s.til.length ? s.m : s.mangler, u) : ''].concat(andre).filter(Boolean).join(' + ');
    if (P && P[1] === u && s.m) { s.pk = Math.max(Math.ceil(s.mangler / P[0] - 0.08), !h && s.mangler > 0 ? 1 : 0); s.pakke = MOTOR.maengde(P[0], P[1]); s.rest = Math.max(0, h + s.pk * P[0] - s.m); s.restTxt = s.rest > P[0] * .12 && holdbar(s.id) < 60 ? MOTOR.maengde(s.rest, u) : ''; }
    if (bas.has(s.id) && !s.egen) tjek.push(s); else if (h && (s.mangler <= s.m * 0.05 || s.pk < 1) && !s.egen) { s.har = true; tjek.push(s); } else koeb.push(s);
  });
  const ord = AFD.map(x => x[0]), nr = (a) => (ord.indexOf(a) + 1 || 50);
  koeb.sort((a, b) => nr(a.a) - nr(b.a) || a.navn.localeCompare(b.navn, 'da')); tjek.sort((a, b) => a.navn.localeCompare(b.navn, 'da'));
  return { koeb, tjek };
};
/* varer, der bør fryses ved hjemkomst, fordi de først bruges senere end de holder */
const frysNu = (liste) => liste.koeb.filter(s => s.dag !== undefined && ['kød', 'fisk'].includes(s.a) && s.dag >= holdbar(s.id)).map(s => ({ ...s, optø: s.dag - 1 }));

/* ---------- Arbejdsplan: rigtig rækkefølge ---------- */
const PASSIV = { ovn: 6, simre: 8, hvil: 5, køl: 5, marinér: 5, kog: 9 };
const erPassiv = (s) => !!s.pas || PASSIV[s.tek] !== undefined && s.min >= PASSIV[s.tek];
const SNITORD = /(i )?((helt |meget )?(små |store |tynde |tykke |fine |grove |smalle |brede |papirtynde )*(\d+(-\d+)? ?cm )?(tern|skiver|strimler|både|stave|stykker|ringe|buketter|bidder))/;
const snitAf = (r, id) => { for (const s of r.steps) for (const sæt of s[4].split('|')) { const m = sæt.match(new RegExp('(finthakket|hakket|hakkede|revet|fintsnittet|fintrevet|skiver af|halverede|grofthakkede|knust|tynde skiver af|tynde strimler af)?\\s*(?:\\[[^\\]]*?)?(?<![\\p{L}])' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])[^\\]]*\\]([^,.|\\[]{0,44})', 'u')); if (m) { if (m[1]) return m[1].replace(/ af$/, ''); const e = (m[2] || '').match(SNITORD); if (e) return 'i ' + e[2].trim(); } } return ''; };
/* ovnens temperatur er det første tal i trinnet. I løftede retter kan det være lavt (65 °C), i egne opskrifter er tal under 80 kødets temperatur */
const ovnGrad = (s) => { const x = (s.s.join(' ').match(/(\d{2,3}) °C/g) || []).map(t => parseInt(t)); return s.del === undefined ? x.find(t => t >= 80) : x[0]; };
const arbejdsplan = (r, b) => {
  const st = b.steps, foer = [], skåle = [], v = Object.fromEntries(b.ing.map(x => [x.id, x]));
  const loeftet = !!b.r.valgt; let t = 0; const i_alt0 = loeftet ? Math.max(...st.map(s => s.fra), 1) : 0, start = st.map(s => { if (loeftet) { t = i_alt0; return i_alt0 - s.fra; } const a = t; t += s.min; return a; }), sum = t;
  const ovnI = st.findIndex(s => s.tek === 'ovn'); if (ovnI >= 0) { const g = ovnGrad(st[ovnI]); foer.push({ ik: 'flamme', t: 'Tænd ovnen på ' + (g || 200) + ' °C' + (window.OVNNAVN && !r.egen ? ', ' + OVNNAVN() : ''), n: start[ovnI] > 20 ? 'Først ved trin ' + ovnI + '. Den skal bruge 12-15 minutter.' : 'Gør det som det allerførste. Den skal bruge 12-15 minutter.', trin: start[ovnI] > 20 ? ovnI : 0 }); }
  const kogI = st.findIndex(s => s.tek === 'kog' && (loeftet ? /kogende vand|l vand i kog/ : /vand|kog /i).test(s.s.join(' '))); if (kogI >= 0) foer.push({ ik: 'gryde', t: 'Sæt en gryde vand over med låg', n: 'Et keramisk komfur er 8-12 minutter om at koge 2-3 liter.', trin: start[kogI] > 20 ? kogI : 0 });
  const mise = b.ing.filter(x => x.vareId !== 'vand').map(x => ({ v: x, snit: ['grønt', 'kød', 'fisk'].includes(x.a) ? snitAf(r, x.id) : '', trin: st.findIndex(s => s.brugt.includes(x.id)) }));
  const vask = mise.filter(m => m.v.a === 'grønt'), kød = mise.filter(m => ['kød', 'fisk'].includes(m.v.a)), tørt = mise.filter(m => !vask.includes(m) && !kød.includes(m));
  vask.sort((a, c) => a.trin - c.trin); kød.sort((a, c) => a.trin - c.trin); tørt.sort((a, c) => a.trin - c.trin);
  /* skåle: småting, der går i samtidig, måles op i samme skål */
  st.forEach((s, i) => { const små = tørt.filter(m => m.trin === i && (['tsk', 'spsk', 'fed'].includes(m.v.u) || m.v.m <= 60) && m.v.a !== 'mejeri').map(m => m.v.navn); if (små.length >= 2) skåle.push({ trin: i, ting: små }); });
  const opv = ['Vask bræt, kniv og skåle op', 'Tør bordet af, og sæt væk', 'Dæk bord, og find drikken', 'Gør madpakkeboksen klar', 'Vask gryder og røreskål'];
  /* i en løftet ret kører flere ting samtidig: en pause er et hul på mindst 6 minutter, hvor hænderne er fri */
  const pauser = []; if (loeftet) { const akt = st.map((s, i) => ({ i, s, a: start[i], b: start[i] + s.min })).filter(x => !erPassiv(x.s)).sort((x, y) => x.a - y.a); let fri = 0; akt.forEach(x => { const m = x.a - fri; if (m >= 6) { const k = st.map((s, i) => i).filter(i => erPassiv(st[i]) && start[i] <= fri + 1 && start[i] + st[i].min > fri + 3).pop(); if (k !== undefined && !pauser.some(p => p.trin === k)) pauser.push({ trin: k, min: m, gør: opv[pauser.length % opv.length] }); } fri = Math.max(fri, x.b); }); }
  else st.forEach((s, i) => { if (erPassiv(s) && s.min >= 8) pauser.push({ trin: i, min: s.min, gør: opv[pauser.length % opv.length] }); });
  const miseMin = loeftet ? b.frem : Math.min(18, Math.round(2 + vask.length * 1.1 + kød.length * 1.2 + tørt.length * 0.35));
  return { foer, vask, tørt, kød, skåle, pauser, miseMin, start, sum, i_alt: sum + miseMin, passiv: st.filter(erPassiv).reduce((a, s) => a + s.min, 0) };
};
/* flere retter, der skal være klar på samme tid. ret = [{r,b}] spis = minutter efter midnat */
const tidsplan = (retter, spis) => {
  const ev = []; retter.forEach(({ r, b }, n) => { let t = spis; [...b.steps].reverse().forEach((s, k) => { t = s.fra !== undefined ? spis - s.fra : t - s.min; ev.push({ t, min: s.min, ret: n, navn: r.t, titel: s.titel, trin: b.steps.length - 1 - k, passiv: erPassiv(s), varme: s.varme }); }); ev.push({ t: t - arbejdsplan(r, b).miseMin, min: arbejdsplan(r, b).miseMin, ret: n, navn: r.t, titel: b.r.valgt ? 'Læg alt frem' : 'Skær og mål op', trin: -1, passiv: false }); });
  ev.sort((a, b) => a.t - b.t || a.ret - b.ret);
  /* to aktive ting oven i hinanden: den ene mise-opgave rykkes tidligere, resten markeres */
  const mise = ev.filter(e => e.trin === -1); if (mise.length > 1) { let t = Math.min(...mise.map(m => m.t)); const tot = mise.reduce((a, m) => a + m.min, 0); t = Math.min(t, Math.min(...ev.filter(e => e.trin >= 0).map(e => e.t)) - tot); mise.forEach(m => { m.t = t; t += m.min; }); ev.sort((a, b) => a.t - b.t || a.ret - b.ret); }
  ev.forEach((e, i) => { if (!e.passiv) e.travl = ev.some((f, j) => j < i && !f.passiv && f.ret !== e.ret && f.t + f.min > e.t + 2 && f.t < e.t + e.min); });
  return { ev, start: ev[0].t };
};
const kl = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); };

/* ---------- Hvad har jeg hjemme ---------- */
const kanLaves = (har, prof, hjemme = {}, sa = MOTOR.saesonNu()) => { const bas = BASISVARER(), H = new Set(har); return OPS.concat(window.EGNE || []).map(r => { const t = tilpas(r, prof); if (!t) return null; let vægt = 0, ramt = 0; const mgl = [], brugt = []; r.ing.forEach(([id, , , g]) => { const y = t.byt[id] || id; if (bas.has(y) || y === 'vand') return; const v = g === '!' ? 4 : ['kød', 'fisk'].includes(ingOf(y).a) ? 3 : 1; vægt += v; const e = H.has(y) ? y : (erstatninger(r, id).find(s => H.has(s.i) && !/ved siden af/.test(s.w || '')) || {}).i; if (e) { ramt += v * (e === y ? 1 : .8); brugt.push([id, e]); } else mgl.push(y); }); if (!vægt || !brugt.length) return null; const haster = brugt.filter(([, e]) => hjemme[e] && hjemme[e].til && dageTil(hjemme[e].til) <= 2).length; return { r, pct: ramt / vægt, mgl, brugt, haster, x: ramt / vægt * 10 + haster * 3 + brugt.length * .5 + (rettensSaeson(r).liste.includes(sa) ? .5 : -1), byt: Object.assign({}, t.byt, Object.fromEntries(brugt.filter(([a, e]) => a !== e && t.byt[a] !== e))), del: t.del }; }).filter(Boolean).sort((a, b) => b.x - a.x); };

window.PLAN = { ovnGrad, niveauFor, HØJTID, spareBytter, find, tilpas, protein, erAften, madpakkeEgnet, tidAf, lavUge, alternativer, indkoeb, frysNu, arbejdsplan, tidsplan, kl, kanLaves, dato, fraDato, plusDage, dageTil, holdbar, ugeStart, portioner, rester, fæl, BASISVARER, GRUPPER, køkken, træner, slump, erPassiv, snitAf, TRÆN };
})();
