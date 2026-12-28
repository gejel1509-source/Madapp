/* Kør: node test/niveau.js  - prøver de løftede retter: tre niveauer, alle blandinger af dele, rækkefølge, blus, ovn, tekster og tallerkener */
const fs = require('fs'), path = require('path'); global.window = global;
for (const f of ['ingredienser', 'ingredienser2', 'saeson', 'opskrifter', 'opskrifter2', 'opskrifter3', 'opskrifter4', 'opskrifter5', 'fagord', 'niveau', 'byggesten', ...fs.readdirSync(path.join(__dirname, '../js')).filter(x => /^loeft\d+\.js$/.test(x)).map(x => x.slice(0, -3)).sort((a, b) => a.slice(5) - b.slice(5)), 'laer', 'motor', 'ekstra', 'plan', 'tallerken']) (0, eval)(fs.readFileSync(path.join(__dirname, '../js/' + f + '.js'), 'utf8'));
const F = new Set(), O = new Set(), nej = (b, t) => b || F.add(t), obs = (b, t) => b || O.add(t);
const BLUS = new Set(['pande', 'gryde', 'simre', 'kog', 'rør', 'pisk', 'blend', 'skær']); let blandinger = 0; const [DEL, AF] = (process.env.DEL || '0/1').split('/').map(Number), KUN = process.env.KUN && process.env.KUN.split(','), retter = OPS.filter(r => r.niv && (!KUN || KUN.includes(r.id))).filter((_, i) => i % AF === DEL); /* DEL=0/2 kører halvdelen, så delene kan køre samtidig */
const KLAMME = /\[[^\]]*\]/g; const FORBUDT = /—|–|\bchampignon|svampe|blåskimmel|gedeost|\bcirka cirka\b|\s{2}|\.\.|undefined/i;
const tekst = (id, t, hvad) => { nej(typeof t === 'string' && t.trim().length > 1, id + ' tom ' + hvad); nej(!FORBUDT.test(t || ''), id + ' ' + hvad + ': ' + (t || '').slice(0, 90)); };
for (const r of retter) {
  const N = r.niv, id = r.id;
  ['t', 's', 'faar', 'oever', 'koster', 'an', 'pl'].forEach(k => nej(N[k] && N[k].length === 3, id + ' mangler ' + k));
  ['t', 's', 'faar', 'oever', 'koster'].forEach(k => N[k].forEach(x => tekst(id, x, k))); nej(new Set(N.t).size === 3, id + ' samme navn');
  N.t.concat(N.faar, N.oever, N.koster, N.s).forEach(x => nej(x.length <= 130, id + ' for lang: ' + x)); N.koster.forEach(x => nej(!/minut|kvarter|\btime/i.test(x), id + ' tiden regnes ud og må ikke stå i Det koster: ' + x)); N.t.forEach(x => nej(x.length <= 66 && x.split(/[ -]/).every(o => o.length <= 16), id + ' langt navn eller ord ' + x)); N.s.forEach(x => nej(!/\.$/.test(x) && x.length <= 75, id + ' smag ' + x));
  nej(N.st && N.st.length >= 3 && N.st.every(x => x.length === 2), id + ' smag til'); tekst(id, N.foer, 'foer');
  nej(N.dele.length >= 2 && N.dele.length <= 5, id + ' antal dele');
  N.dele.forEach(d => { nej(d[1].length === 3, id + ' ' + d[0] + ' har ikke tre udgaver'); d[1].forEach(x => { if (typeof x === 'number') return; tekst(id, x.h, 'h'); nej(x.h.length <= 72, id + ' lang h ' + x.h); }); });
  const alle = new Set(N.an.concat(N.dele.flatMap(d => [0, 1, 2].flatMap(n => NIVPLAN.delAf(d, n).t))));
  alle.forEach(s => { const hv = id + ' "' + s[0] + '" '; nej(s.length === 8, hv + 'har ' + s.length + ' felter'); s.slice(4).forEach((x, i) => tekst(id, x, s[0] + ' felt ' + (i + 4))); nej(s[4].length >= 40, hv + 'kort tekst'); nej(s[5].length >= 20, hv + 'kort se efter'); nej(s[6].length >= 40, hv + 'kort hvorfor'); nej(s[7].length >= 20, hv + 'kort redning'); nej(s[0].length <= 34, hv + 'lang titel');
    nej(s[4].split('|').every(x => /[.!?]['"]?$/.test(x.trim())), hv + 'sætning uden punktum'); if (['pande', 'gryde', 'simre', 'kog'].includes(s[1])) nej(s[2] > 0 || /vaffeljern/i.test(s[4]), hv + 'mangler varme'); if (s[1] === 'ovn') nej(/\d{2,3} °C/.test(s[4]), hv + 'mangler ovntemperatur');
    [...s[4].matchAll(/\[([^\]]+)\]/g)].forEach(m => { m[1].split('+').forEach(x => { const v = x.split(/[@:]/)[0]; nej(ING[v], hv + 'ukendt vare ' + v); nej(x.includes('@') && NIVPLAN.varerI('[' + x + ']').length === 1, hv + 'mængde kan ikke læses: ' + x); }); }); });
  /* fjerkræ og hakket kød (andebryst må være rosa og har en advarsel) skal blive gennemstegt, uanset hvordan delene blandes: enten i samme del, eller i ALLE udgaver af en anden del, der tager imod det */
  { const D = N.dele.map(d => [0, 1, 2].map(n => NIVPLAN.delAf(d, n).t)), RAA = /^(kylling|hel kylling|hakket |frikadellefars|and$|and, hel|andelår|kalkun|medister|svine|sparerib|flæsk|mørbrad)/, KLAR = /(6[3-9]|[789]\d) °C|gennemstegt|gennemkogt|mørt|møre|falder fra/, varm = t => t.some(s => KLAR.test(s.slice(4, 8).join(' ')) || (['simre', 'ovn', 'kog'].includes(s[1]) && s[3] >= 30) || /sprød/.test(s[0]) && /flæsk|sideben/.test(s[4]));
    D.forEach((d, i) => d.forEach((t, a) => { const raa = t.filter(s => NIVPLAN.varerI(s[4]).some(v => RAA.test(v[0]) && !/fond|bouillon/.test(v[0]))); if (!raa.length || varm(t)) return;
      const giv = t.map(s => s.giv).filter(Boolean); nej(D.some((e, j) => j !== i && e.every(u => u.some(s => s.tag && s.tag.split(' ').some(g => giv.includes(g))) && varm(u))), id + ' ' + N.dele[i][0] + ' ' + a + ': kødet bliver ikke gennemstegt i alle blandinger'); })); }
  /* tallerkenen */
  N.pl.forEach((pl, n) => { nej(pl.length >= 2 && pl.length <= 7, id + ' tallerken ' + n + ' antal'); pl.forEach(q => { nej(TALLERKEN.FORM.includes(q[0]), id + ' ukendt form ' + q[0]); nej(q.length === 8, id + ' tallerken felter ' + q[5]); [5, 6, 7].forEach(i => tekst(id, q[i], 'tallerken')); nej(Math.hypot(q[1] - 100, q[2] - 100) < 72, id + ' uden for tallerkenen ' + q[5]); }); });
  [0, 1, 2].forEach(n => ['faerdig', 'raekke'].forEach(k => { const h = TALLERKEN[k](N.pl[n], TALLERKEN.skaal(UDGAVE(r, { niv: n }))); nej(!/undefined|NaN/.test(h), id + ' tegning ' + k + n); }));
  /* alle blandinger af dele */
  const k = N.dele.length, ialt = 3 ** k;
  for (let q = 0; q < ialt * 3; q++) { const niv = Math.floor(q / ialt), loft = {}; let x = q % ialt; for (let i = 0; i < k; i++) { loft[i] = x % 3; x = Math.floor(x / 3); } blandinger++;
    const ren = Object.values(loft).every(v => v === niv), navn = id + ' ' + niv + '/' + Object.values(loft).join(''), u = UDGAVE(r, { niv, loft }), st = u.steps.filter(s => !s.foer); r._u = undefined;
    nej(u.ing.every(i => i[1] > 0 && isFinite(i[1]) && i[2]), navn + ' mængder ' + JSON.stringify(u.ing.filter(i => !(i[1] > 0))));
    const akt = st.filter(s => !NIVPLAN.passer(s)).sort((a, b) => a.slut - b.slut); akt.forEach((s, i) => i && nej(s.slut >= akt[i - 1].fra, navn + ' to ting på én gang: ' + s[0] + ' / ' + akt[i - 1][0]));
    N.dele.forEach((_, i) => { const d = st.filter(s => s.del === i); d.forEach((s, j) => j && nej(d[j - 1].slut >= s.fra, navn + ' rækkefølge ' + s[0])); });
    st.forEach(s => { if (s.tag) st.forEach(z => { if (z.giv && s.tag.split(' ').includes(z.giv) && z.del !== s.del) nej(z.slut >= s.fra, navn + ' "' + s[0] + '" før "' + z[0] + '"'); }); });
    nej(u.act <= u.min && u.min % 5 === 0, navn + ' tid ' + u.min + '/' + u.act);
    const max = Math.max(...st.map(s => s.fra)); for (let t = 0; t < max; t++) { const pl = st.filter(s => BLUS.has(s[1]) && s[2] > 0 && s.slut <= t && s.fra > t).length; (ren ? nej : obs)(pl <= 4, navn + ' ' + pl + ' blus på én gang'); const ovn = new Set(st.filter(s => s[1] === 'ovn' && s.slut <= t && s.fra > t).map(s => s[4].match(/(\d{2,3}) °C/)[1])); (ren ? nej : obs)(ovn.size <= 1, navn + ' ovnen skal have to temperaturer: ' + [...ovn]); }
    if (ren) { /* kartofler, der lægges i saltet vand i en gryde, skal også koges. Og nudelvand findes først, når nudlerne er kogt */
      st.forEach((s, i) => { if (/Læg dem i en gryde, dæk dem med koldt vand/.test(s[4])) nej(st.some(z => z.del === s.del && z.slut < s.slut && /Bring vandet i kog|[Kk]og (dem|kartoflerne)/.test(z[4])), navn + ' "' + s[0] + '" men de bliver ikke kogt');
        if (/spsk varmt nudelvand/.test(s[4])) nej(st.some(z => z.slut >= s.fra && /[Kk]og [^.]*nudler/.test(z[4])), navn + ' "' + s[0] + '" bruger nudelvand, før der er kogt'); });
    }
    if (ren) { /* tiden i teksten skal passe med trinnets tid. Undtaget: lange ventetider aftenen før, alternativer med sous vide og "ti minutter før" */
      u.steps.forEach(s => { const t = s[4].replace(KLAMME, '').split(/(?<=[.!?|])/).filter(x => !/sous vide|minutter før\b|time før\b/.test(x)).join(' '); let m = 0; for (const q of t.matchAll(/(\d+)(?:-\d+)?½? (minutter|minut|timer|time)\b/g)) m = Math.max(m, +q[1] * (/^t/.test(q[2]) ? 60 : 1)); if (/\ben time\b/.test(t)) m = Math.max(m, 60); if (/\ben halv time\b/.test(t)) m = Math.max(m, 30); if (/\bet kvarter\b/.test(t)) m = Math.max(m, 15); nej(m <= s[3] + 1 || s.foer && m > 120, navn + ' "' + s[0] + '" har ' + s[3] + ' min, men teksten siger ' + m); });
      /* noget varmt må ikke stå og vente længe */
      N.dele.forEach((_, i) => { const d = st.filter(s => s.del === i); d.forEach((s, j) => { const g = s.slut - (d[j + 1] ? d[j + 1].fra : N.an[niv][3]); if (g > 7 && s[2] > 3) O.add(navn + ' venter ' + g + ' min efter "' + s[0] + '"'); }); });
      const b = MOTOR.byg(r, { niv, loft }), a = PLAN.arbejdsplan(r, b); nej(a.miseMin === u.frem, navn + ' frem'); b.steps.concat(b.foer).forEach(s => s.s.forEach(t => nej(!/[@\[\]{}|]|undefined|NaN/.test(t), navn + ' -> ' + t)));
      const t = PLAN.tidsplan([{ r, b }], 1080); nej(1080 - t.start === u.min, navn + ' tidsplan ' + (1080 - t.start) + ' mod ' + u.min); if (niv) nej(st.concat(u.steps).some(s => s.ny), navn + ' intet nyt'); if (!niv) nej(!u.steps.some(s => s.ny || s.foer && !r.niv.nat), navn + ' God har nyt eller dagen før'); if (niv === 1) nej(r.niv.nat || !u.steps.some(s => s.foer), navn + ' Bedre har dagen før'); } }
  const tid = [0, 1, 2].map(n => UDGAVE(r, { niv: n })); console.log(id.padEnd(14) + tid.map(u => (u.min + ' min').padStart(8) + ' (' + u.act + ')').join('') + '  varer ' + tid.map(u => u.ing.length).join('/'));
}
/* rettens egne erstatninger skal gælde på alle tre niveauer */
OPS.filter(r => r.niv && r.sub).forEach(r => [0, 1, 2].forEach(n => Object.keys(r.sub).forEach(k => nej((UDGAVE(r, { niv: n }).sub || {})[k] === r.sub[k], r.id + ' ' + n + ' mangler egen erstatning for ' + k))));
console.log(retter.length + ' løftede retter, ' + blandinger + ' blandinger'); if (O.size) console.log('Bemærk ' + O.size + '\n' + [...O].slice(0, 30).join('\n'));
console.log(F.size ? 'FEJL ' + F.size + '\n' + [...F].slice(0, 60).join('\n') : 'Alt i orden'); process.exit(F.size ? 1 : 0);
