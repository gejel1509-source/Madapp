/* Én tidsplan for flere retter til gæster.
   Der er to hænder, én ovn med én temperatur ad gangen og fire kogezoner. Planen regnes baglæns fra det tidspunkt, hver ret skal stå på bordet.
   Tiden regnes i minutter før gæsterne sætter sig. Tal under nul er efter.
   en ret i en menu: { id, n: [niveau ved God, Bedre, Restaurant], del: hvor stor en portion hver får, ved: minutter efter gæsterne sætter sig, klar: minutter før det, den må stå færdig,
     kold: 1 hvis retten serveres kold (alt laves færdigt, før gæsterne kommer), tidlig: true eller [trin], der skal være gjort, før gæsterne sætter sig,
     dag: [trin, der først laves på dagen] for hvert niveau (resten laves dagen før), uden: trin, der falder væk, mere: { trin: [ekstra minutter, besked] },
     varm: [[titel, teknik, varme, minutter, tekst, passer sig selv, se efter, hvorfor, hvis det går galt, trin, der venter på det]] for hvert niveau } */
(() => {
/* det, der gerne må stå: ristet og sprødt, og det, der skal være koldt */
const TOER = /^(Rist|Bag tyndt|Bag tortilla|Bag rug|Smut|Karamellisér val|Steg jordskokkechips|Steg skalotteløg|Steg salvie|Brun smør|Lun en|Hak|Knus|Lav en nødde|Steg tern|Steg hvidløg spr|Steg bacon|Bag skinken|Tør |Steg kirsebær|Steg æblerne|Karamellisér æblerne|Forkog )/, KOLDT = /creme|sylt|olie|dressing|salsa|kompot|klatkage|fromage/i;
/* disse trin skal følges af det næste med det samme, også når der er flere retter i gang */
const SAMMEN = /^(Kog rejerne|Brun rullerne|Bag laksen)/;
const LUFT = 10, ZONER = 4;
const grad = (s) => s.tek === 'ovn' ? PLAN.ovnGrad(s) || 0 : 0;
const zone = (s) => s.varme > 0 && s.tek !== 'ovn';
const bruger = (tag, g) => !!tag && !!g && tag.split(' ').includes(g);
/* mere mad tager længere tid at skære, stege og anrette, men ikke længere tid i ovn og gryde */
const VOKS = { 'skær': .4, pande: .4, anret: .3, dej: .3, gryde: .2, 'rør': .1, blend: .1, pisk: .1 };
const tidFor = (s, q) => { if (PLAN.erPassiv(s) || q <= 1) return s.min; return Math.round(s.min * Math.min(2, 1 + (VOKS[s.tek] || 0) * (q - 1))); };
/* spor = [{ ret, t: trin i rækkefølge, frist }]. fast = [{ret, s, frist}] er anretninger, der lægges først */
const laeg = (fast, spor, optaget) => {
  const ud = [], ovn = [], zoner = [];
  const skub = (kaede, frist, x) => { let slut = frist, flyt = true, vagt = 0; while (flyt && vagt++ < 4000) { flyt = false; let a0 = slut; for (const s of kaede) { let m = a0; const b0 = a0 + s.min, g = grad(s);
      if (s.giv) ud.forEach(u => { if (u.ret === x.ret && u.s.del !== s.del && bruger(u.s.tag, s.giv)) m = Math.max(m, u.fra); });
      if (!PLAN.erPassiv(s)) for (const [a, b] of optaget) if (a0 < b && b0 > a) m = Math.max(m, b);
      if (g) { const sam = []; for (const [a, b, h] of ovn) { if (h !== g && a0 < b + LUFT && b0 > a - LUFT) m = Math.max(m, b + LUFT); if (h === g && a0 < b && b0 > a) sam.push(b); } if (sam.length >= 2) m = Math.max(m, Math.min(...sam)); }
      if (zone(s)) { const sam = zoner.filter(([a, b]) => a0 < b && b0 > a).map(z => z[1]); if (sam.length >= ZONER) m = Math.max(m, Math.min(...sam)); }
      if (m > a0) { slut += m - a0; flyt = true; break; } a0 = b0; } } return slut; };
  const saet = (kaede, slut, x) => { for (const s of kaede) { const fra = slut + s.min; if (!PLAN.erPassiv(s)) optaget.push([slut, fra]); if (grad(s)) ovn.push([slut, fra, grad(s)]); if (zone(s)) zoner.push([slut, fra]); ud.push({ s, ret: x.ret, slut, fra }); slut = fra; } return slut; };
  const anret = {}; fast.slice().sort((a, b) => a.frist - b.frist).forEach(x => { const sl = skub([x.s], x.frist, x); anret[x.ret] = saet([x.s], sl, x); });
  spor.forEach(x => { x.n = x.t.length; x.frist = (anret[x.ret] ?? x.frist) + (x.t[0].k || 0); });
  while (spor.some(x => x.n)) {
    const mangler = (y) => { for (let k = y.n - 1; k >= 0 && (k === y.n - 1 || y.t[k].straks); k--) { const g = y.t[k].giv; if (g && spor.some(z => z !== y && z.ret === y.ret && z.t.slice(0, z.n).some(q => bruger(q.tag, g)))) return true; } return false; };
    const kand = spor.filter(y => y.n), fri = kand.filter(y => !mangler(y)), nøgle = (y) => { const s = y.t[y.n - 1]; return Math.max(y.frist, s.tidl || -1e9) - (s.varme > 0 && !TOER.test(s.titel) && !KOLDT.test(s.titel) ? 4 : 0); }, x = (fri.length ? fri : kand).sort((a, b) => nøgle(a) - nøgle(b) || a.ret - b.ret)[0];
    const kaede = [x.t[--x.n]]; while (x.n && x.t[x.n - 1].straks) kaede.push(x.t[--x.n]);
    x.frist = saet(kaede, skub(kaede, Math.max(x.frist, ...kaede.map(s => s.tidl || -1e9)), x), x);
  }
  return ud;
};
const ANTAL = /(?<![\p{L}])(to|tre|fire|fem|seks|syv|otte|ni|ti)( [\p{L}]+)? (glas|skåle|forme|stykker|skiver|tallerkener|kugler|frikadeller|boller|små)(?![\p{L}])/u;
const varmTrin = (v) => ({ titel: v[0], tek: v[1], varme: v[2], min: v[3], s: v[4].split('|').map(x => x), se: v[6] || '', hv: v[7] || '', galt: v[8] || '', tip: '', noter: [], brugt: [], maal: [], del: 98, k: 0, giv: v[9] ? 'varmt' : undefined, pas: !!v[5], ny: false, varm: true });
/* en rets trin delt i dagen før og på dagen, med tider, der passer til antallet */
const del = (q, b) => { const f = b.r.p ? b.p / b.r.p : 1, n = +q.niv, dag = q.dag && q.dag[n], an = b.steps.filter(s => s.del === -1), ret = (s) => { const mere = Object.entries(q.mere || {}).find(([t]) => s.titel.startsWith(t)), min = tidFor(s, f) + (mere ? mere[1][0] : 0), antal = f !== 1 && ANTAL.test(s.s.join(' ')) ? [`Tallene i teksten er til ${b.r.p}. Du laver til ${b.p}.`] : [], hold = f >= 1.9 && s.tek === 'pande' && !PLAN.erPassiv(s) && b.ing.some(v => s.brugt.includes(v.id) && ['kød', 'fisk'].includes(v.a)); const tl = q.tidlig || q.kold, tidl = tl && s.del !== -1 && (tl === true || tl === 1 || tl.some(t => s.titel.startsWith(t))) ? 10 : undefined; const efter = (q.varm && q.varm[n] || []).some(v => v[9] && s.titel.startsWith(v[9])); return { ...s, ...(efter ? { tag: [s.tag, 'varmt'].filter(Boolean).join(' ') } : {}), min, tidl, straks: s.straks || SAMMEN.test(s.titel), noter: s.noter.concat(hold ? 'I er mange. Steg i flere hold, så stykkerne ikke rører hinanden.' : [], antal, mere ? mere[1][1] : []) }; };
  const ikke = q.uden && q.uden[n] || [], alle = b.steps.filter(s => s.del !== -1 && !ikke.some(t => s.titel.startsWith(t))), paa = dag ? alle.filter(s => dag.some(t => s.titel.startsWith(t))) : alle, foer = b.foer.concat(dag ? alle.filter(s => !paa.includes(s)) : []);
  return { f, foer: foer.map(ret), paa: paa.map(ret).concat((q.varm && q.varm[n] || []).map(varmTrin)), an: an.map(ret) }; };
const spor = (ret, steps, frist) => { const g = {}; steps.forEach(s => (g[s.del] = g[s.del] || []).push(s)); return Object.values(g).map(t => ({ ret, t, frist })); };
/* rs = [{ q (retten i menuen), r (udgaven), b (bygget) }]. spis = minutter efter midnat. Svarer med to planer */
const plan = (rs, spis, o = {}) => {
  const SID = o.sid ?? 15, KLAR = o.klar || 0, spisFoer = o.foer || 1230;
  const D = rs.map(x => del(x.q, x.b)), ud = {};
  const saml = (foer) => { const optaget = [], valgt = rs.map((x, i) => ({ i, x, st: foer ? D[i].foer : D[i].paa.concat(D[i].an) })).filter(y => y.st.length); if (!valgt.length) return null;
    /* værten sidder med ved bordet, når retten er kommet ind */
    if (!foer) [...new Set(rs.map(x => x.q.ved || 0))].forEach(v => optaget.push([-v - SID, -v]));
    const fast = foer ? [] : valgt.map(y => ({ ret: y.i, s: D[y.i].an[0], frist: -(y.x.q.ved || 0) + (y.x.q.klar || (!(y.x.q.ved > 0) && y.x.q.kold ? KLAR : 0)) })), sp = valgt.flatMap(y => spor(y.i, foer ? D[y.i].foer : D[y.i].paa, 0));
    const L = laeg(fast, sp, optaget);
    /* læg frem lige før hver ret begynder, men aldrig mens hænderne er optaget */
    valgt.filter(y => foer || D[y.i].paa.length).sort((a, b) => Math.max(...L.filter(u => u.ret === a.i).map(u => u.fra)) - Math.max(...L.filter(u => u.ret === b.i).map(u => u.fra))).forEach(y => { const f = D[y.i].f, min = Math.max(2, Math.round((y.x.b.frem ? Math.min(6, y.x.b.frem) : 4) * Math.min(1.6, 1 + .2 * Math.max(0, f - 1)) * (foer || D[y.i].paa.some(s => !s.varm) ? 1 : .5))); let a = Math.max(...L.filter(u => u.ret === y.i).map(u => u.fra)), flyt = true; while (flyt) { flyt = false; for (const [p, q] of optaget) if (a < q && a + min > p) { a = q; flyt = true; } } optaget.push([a, a + min]); L.push({ mise: true, ret: y.i, slut: a, fra: a + min, s: { min } }); });
    /* noget varmt, der står og venter, skal varmes igen. Den, der læser trinnet, skal vide det */
    if (!foer) valgt.forEach(y => { const an = L.find(u => u.ret === y.i && !u.mise && u.s.del === -1), g = {}; if (!an || y.x.q.kold) return; L.filter(u => u.ret === y.i && !u.mise && u.s.del !== -1).forEach(u => { if (!g[u.s.del] || u.slut < g[u.s.del].slut) g[u.s.del] = u; }); Object.values(g).forEach(u => { u.vent = Math.max(0, u.slut - an.fra - (u.s.k || 0)); if (u.vent > 12 && u.s.varme > 0 && !u.s.varm && !TOER.test(u.s.titel) && !KOLDT.test(u.s.titel)) u.s = { ...u.s, vent: u.vent, noter: u.s.noter.concat(`Det her er klar ca. ${RUND(Math.max(15, u.vent))} minutter, før det skal bruges. ${/brød|naan/i.test(u.s.titel) ? 'Pak brødet i et rent viskestykke, så det holder sig blødt.' : /flæsk|sprød|anden gang|spyddene/i.test(u.s.titel) ? 'Læg det på en rist uden låg, så det ikke bliver blødt. Giv det et par minutter i en varm ovn eller på panden lige før.' : 'Læg låg eller folie på, og varm det igennem lige før anretningen.'}`) }; }); });
    const S0 = foer ? spisFoer : spis, R2 = rs.map((x, i) => { const st = L.filter(u => u.ret === i && !u.mise).sort((a, b) => b.fra - a.fra || b.slut - a.slut).map(u => ({ ...u.s, fra: u.fra, slut: u.slut })), g = st.filter(s => !s.varm), alt = g.length && foer === false && !D[i].foer.length; return { r: x.r, q: x.q, b: { ...(st.length ? (alt ? { ...x.b, steps: st, foer: [] } : { ...kunTrin(x.b, g), steps: st, foer: [] }) : { ...x.b, ing: [], steps: [], foer: [] }), frem: 5, afGaar: foer ? [] : D[i].foer.map(s => s.titel) } }; });
    const ev = L.map(u => ({ t: S0 - u.fra, min: u.s.min, ret: u.ret, navn: rs[u.ret].r.t, titel: u.mise ? 'Læg frem' : u.s.titel, trin: u.mise ? -1 : R2[u.ret].b.steps.findIndex(s => s.titel === u.s.titel && s.fra === u.fra && s.del === u.s.del), passiv: !u.mise && PLAN.erPassiv(u.s), varme: u.mise ? 0 : u.s.varme })).sort((a, b) => a.t - b.t || a.passiv - b.passiv || a.ret - b.ret);
    /* ovnen skal varme op, før det, der skal ind, er klar */
    const o = L.filter(u => !u.mise && grad(u.s)).map(u => ({ t: S0 - u.fra, slut: S0 - u.slut, g: grad(u.s) })).sort((a, b) => a.t - b.t); let nu = 0, fri = -1e9; const ovn = []; o.forEach(x => { if (x.g !== nu) { const t = Math.max(x.t - 15, fri); ovn.push({ t, g: x.g, foerste: !nu }); nu = x.g; } fri = Math.max(fri, x.slut); });
    ovn.forEach(x => { const h = ev.filter(y => y.t <= x.t).pop() || ev[0]; h.ovn = `${x.foerste ? 'Tænd ovnen på' : 'Skru ovnen til'} ${x.g} °C`; h.ovnT = x.t; });
    const akt = ev.filter(x => !x.passiv).reduce((a, x) => a + x.min, 0);
    return { rs: R2, ev, start: ev[0].t, slut: Math.max(...ev.map(x => x.t + x.min)), akt, ovn }; };
  ud.foer = saml(true); ud.dag = saml(false);
  /* hvor længe er værten væk fra bordet, efter at gæsterne har sat sig */
  ud.vaek = ud.dag.ev.filter(x => !x.passiv && x.t >= spis).reduce((a, x) => a + x.min, 0);
  return ud;
};
/* fra menu til retter, der er klar til plan, indkøb og kokketilstand. m = { id, g: gæster i alt, niv, valg: { nr: { id, niv } } } */
const M1 = (id) => MENUER.find(m => m.id === id), TY = (id) => MENUTYPER.find(t => t.id === id);
/* valg: { nr: { fra: menu, nr: plads, niv } }. En byttet ret tager sine egne regler med fra den menu, den står i */
const ret1 = (M, m, i, prof) => { const w = m.valg && m.valg[i] || {}, E = w.fra && M1(w.fra) ? M1(w.fra).ret[w.nr] : M.ret[i], ved = M.ret[i][3], del = M.ret[i][2], [id, nv, , , x = {}] = E, r0 = PLAN.find(id), n = Math.min(+m.niv, nv.length - 1), niv = w.niv ?? nv[n], k = nv.indexOf(niv), egen = k >= 0, R = UDGAVE(r0, { niv }), t = PLAN.tilpas(R, prof) || { byt: {}, del: [] };
  const p = x.hel ? Math.max(R.p, r0.hel ? m.g : 0) : Math.max(1, Math.round(m.g * del)), at = (v) => egen && Array.isArray(v) ? v[nv[n] === niv ? n : k] : undefined;
  return { i, id, r0, r: R, v: { p, niv, loft: {}, tid: 'normal', byt: { ...t.byt }, del: [...t.del] }, q: { id, niv: 0, ved: Array.isArray(ved) ? ved[Math.min(n, ved.length - 1)] : ved, kold: x.kold, tidlig: x.tidlig, uden: [at(x.uden)], mere: x.mere, dag: [at(x.dag)], varm: [at(x.varm)] }, skiftet: !!w.fra }; };
/* det, der kan stå på samme plads: samme slags menu, samme rolle, kold for kold og varm for varm */
const alternativer = (m, i, sa) => { const M = M1(m.id), tre = ['tre', 'foer'].includes(M.type), kold = !!(M.ret[i][4] || {}).kold, brugt = new Set(M.ret.map((_, j) => j === i ? '' : ret1(M, m, j, { fravalg: [] }).id)), nu = ret1(M, m, i, { fravalg: [] }).id, ud = [];
  MENUER.filter(q => q.type === M.type).sort((a, b) => b.sa.includes(sa) - a.sa.includes(sa)).forEach(q => q.ret.forEach((r, j) => { const s = MOTOR.rettensSaeson(PLAN.find(r[0])); if (r[0] === nu || brugt.has(r[0]) || ud.some(u => u.id === r[0]) || (tre ? j !== i : !!(r[4] || {}).kold !== kold || (M.type === 'fem' ? j !== i && !(j % 2 === 0 && i % 2 === 0 && j < 4 && i < 4) : !(M.fam && M.fam === q.fam) || [r[0], M.ret[i][0]].includes('risalamande'))) || !(s.hele || s.liste.includes(sa))) return; ud.push({ id: r[0], fra: q.id, nr: j, sa: q.sa.includes(sa) }); })); return ud; };
const retter = (m, prof) => { const M = M1(m.id); return M.ret.map((_, i) => ret1(M, m, i, prof)); };
const regn = (m, prof, spis, bygger, foer) => { const M = M1(m.id), rs = retter(m, prof).map(x => ({ ...x, b: bygger(x.r, x.v) })); return { M, rs, ...plan(rs, spis, { sid: TY(M.type).sid, klar: TY(M.type).klar, foer }) }; };
const poster = (m, prof, dag) => retter(m, prof).map(x => ({ id: x.id, ...x.v, dag }));
/* den ret, der er aftenens største */
const hovedI = (m) => { const M = M1(m.id); return ['tre', 'foer'].includes(M.type) ? 1 : M.type === 'fem' ? 3 : Math.max(0, M.ret.findIndex((_, i) => PLAN.erAften(ret1(M, m, i, { fravalg: [] }).r0))); };
window.MENUPLAN = { hovedI, plan, tidFor, retter, regn, poster, alternativer, menu: M1, type: TY };
})();
