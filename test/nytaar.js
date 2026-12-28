/* Kør: node test/nytaar.js  - nytårsmenuen: kan én kok nå det, er der plads på komfur og i ovn, og dækker indkøbslisten det, trinene bruger? */
global.window = global; const fs = require('fs'), path = require('path'), J = path.join(__dirname, '../js/'); require(J + 'nytaar.js'); require(J + 'foto.js'); require(J + 'tallerken.js');
const N = NYTAAR, F = [], nej = (ok, t) => { if (!ok) F.push(t); }, kl = (m) => Math.floor(m / 60) + '.' + String(m % 60).padStart(2, '0'), alle = N.dage.flatMap(d => d.trin), RET = N.retter.map(r => r.id);
/* form */
nej(new Set(alle.map(s => s.id)).size === alle.length, 'to trin har samme id');
alle.forEach(s => { ['id', 't', 'min', 'g', 'se', 'hv', 'galt', 'ord', 'krav'].forEach(f => nej(s[f] && s[f].length !== 0, s.id + ' mangler ' + f)); nej(!s.ret || RET.includes(s.ret), s.id + ' ukendt ret'); nej(!s.anret || RET.includes(s.anret), s.id + ' ukendt anretning'); nej(/\?$/.test(s.krav) || s.maal, s.id + ' kravet er ikke et spørgsmål'); if (s.ovn) nej(s.pas, s.id + ' ovntrin skal passe sig selv'); (s.ur || []).forEach(u => nej(s.g.concat(s.t).join(' ').includes(u + ' ') , s.id + ' uret på ' + u + ' står ikke i teksten')); });
N.dage.forEach((d, i) => { nej(d.dato === `2026-12-${28 + i}`, 'dato'); nej(d.tale && d.dom, 'tale og dom'); });
N.retter.forEach(r => { nej(FOTOS[r.foto], r.id + ' foto'); r.pl.forEach(q => nej(TALLERKEN.FORM.includes(q[0]), r.id + ' ukendt form ' + q[0])); const s = alle.find(x => x.server && x.ret === r.id); nej(s && s.kl === r.kl, r.id + ' serveres på et andet tidspunkt end menuen siger'); });
/* nytårsaften: to hænder, én ovn, fire zoner */
const D = N.dage[3].trin, akt = D.filter(s => !s.pas);
D.forEach((s, i) => { nej(s.kl, s.id + ' mangler klokkeslæt'); if (i) nej(s.kl >= D[i - 1].kl, s.id + ' står i forkert rækkefølge'); });
akt.forEach((s, i) => { const n = akt[i + 1]; if (n) nej(s.kl + s.min <= n.kl, `${s.id} slutter ${kl(s.kl + s.min)}, men ${n.id} begynder ${kl(n.kl)}`); });
for (let m = 540; m < 1300; m++) { const z = D.filter(s => s.kl <= m && s.kl + s.min > m).reduce((a, s) => a + (s.zone || 0), 0) + (m >= 1205 && m < 1233 ? 1 : 0); nej(z <= 4, 'for mange zoner ' + kl(m)); }
const fid = (id) => D.find(s => s.id === id), ov = fid('annaovn'), sv = fid('boefovn');
nej(ov.kl + ov.min <= fid('annaud').kl, 'kartoflerne er ikke færdige, når de skal vendes'); nej(ov.ur.reduce((a, b) => a + b) === ov.min, 'ovntiden er ikke summen af urene');
/* bøfferne: ovnen skal være ledig, 48 grader ud, 55 grader på panden, og intet vandbad */
nej(sv.kl + sv.min === fid('ovnop').kl && fid('maalovn').kl === sv.kl + sv.ur[0] + 2 && sv.ovn === 100, 'bøffernes tid i ovnen'); nej(fid('lunblinis').kl + 8 < sv.kl, 'blinis skal ud, før ovnen er 100 grader'); nej(fid('ovnop').maal[0] === 48 && fid('brun').maal[0] === 55, 'måling'); nej(fid('hvil').kl - fid('ovnop').kl >= 20, 'kartoflerne skal blive sprøde'); alle.filter(s => s.maal).forEach(s => nej(s.svar && s.svar.length === 3, s.id + ' svar')); nej(!/sous|\bstaven|vakuum|i vandet til/i.test(JSON.stringify(N)), 'sous vide i menuen');
nej(fid('anna').g.some(t => /15\.50: Tænd ovnen på 200/.test(t)) && ov.kl - 950 >= 25, 'ovnen skal forvarmes'); nej(D.filter(s => s.kl < sv.kl && s.g.some(t => /på en rist/.test(t))).length === 0, 'ovnens rist er optaget af bøfferne'); nej(/køkkenvægt/.test(N.dage[0].trin.find(s => s.id === 'grej').g.join()), 'vægt');
nej(!alle.some(s => s.link && s.link[0].startsWith('#/opskrift')), 'link til en opskrift med andre mængder'); nej(!/vasken/.test(fid('ovnop').g[3].split('.')[0]), 'vasken skal være fri'); ['laksop', 'skaertatar', 'tor', 'hvil'].concat('saltboef').forEach(i => nej(/[Vv]ask hænder/.test(alle.find(s => s.id === i).g.join()), i + ' håndvask'));
const ov2 = D.filter(s => s.ovn); ov2.forEach((s, i) => { const n = ov2[i + 1]; if (n) nej(s.kl + s.min <= n.kl, 'to temperaturer i ovnen'); });
/* laksen: frosset før sidste dato, et døgn i salt */
nej(N.dage[2].trin[0].id === 'grav' && N.dage[1].trin.some(s => /laks op af/.test(s.t)) && N.dage[0].trin.some(s => s.id === 'laksfrys'), 'laks: frys mandag, op tirsdag, salt onsdag'); nej(!/to døgn|tør op i nat|oghvede[^m]/.test(JSON.stringify(N)), 'gammel plan for laks eller mel');
/* indkøb mod brug */
const br = (id, v) => (alle.find(s => s.id === id).brug.find(b => b[0] === v) || [])[1];
const K = Object.fromEntries(N.koeb.flatMap(([, xs]) => xs).map(x => [x[0], x])), SUM = {}, HAR = {}, FAST = { ribeye: 6, striploin: 350 }, EJ = { korn: 1, kviste: 1 };
alle.forEach(s => (s.brug || []).forEach(([v, m, u]) => { nej(K[v] || FAST[v] || N.har[v], `${s.id}: ${v} står ikke på indkøbslisten`); nej(m > 0, s.id + ' ' + v + ' uden mængde'); if (!EJ[u] && K[v] && K[v][2]) { nej(K[v][3] === u || ['spsk', 'tsk'].includes(u), `${v}: ${u} mod ${K[v][3]}`); if (K[v][3] === u) SUM[v] = (SUM[v] || 0) + m; } if (N.har[v]) HAR[v] = (HAR[v] || 0) + m; if (FAST[v]) nej(FAST[v] === m, v + ' mængde'); }));
/* det ene bundt dild og purløget købes onsdag og må først bruges torsdag */
nej(N.dage.slice(0, 3).flatMap(d => d.trin).every(s => !(s.brug || []).some(b => b[0] === 'purløg')), 'purløg før onsdag'); nej(br('grav', 'dild') <= K.dild[2] && SUM.dild - br('grav', 'dild') <= K.dild2[2], 'dild'); K.dild[2] += K.dild2[2]; delete K.dild2;
Object.entries(SUM).forEach(([v, m]) => { nej(m <= K[v][2], `${v}: bruger ${m} ${K[v][3]}, men listen har ${K[v][2]}`); }); nej(HAR['pasteuriserede æggeblommer'] === 180 && HAR['pasteuriserede æggehvider'] === 35, 'æg ' + JSON.stringify(HAR)); nej(!/friske? æg|del seks æg|'æg'/i.test(JSON.stringify(N)), 'hele æg i menuen'); nej(SUM['smør'] === 720, 'smør ' + SUM['smør']);
Object.keys(K).forEach(v => { if (!['is', 'film', 'bearnaise', 'poser', 'rulle', 'papir', 'æblemost', 'danskvand', 'grøn te', 'rødbedesaft', 'druesaft', 'sort te'].includes(v)) nej(alle.some(s => (s.brug || []).some(b => b[0] === v)), v + ' købes, men bruges ikke'); });
/* salt: laks 5 %, bøf 1 %, kartofler omkring 1 % */
nej(Math.abs(br('grav', 'fint salt') / K.laks[2] - .05) < .002 && br('grav', 'sukker') === 30, 'laksens salt'); nej(br('saltboef', 'fint salt') / 2100 === .01, 'bøffernes salt');
/* sprog: korte sætninger, ingen fremmede tegn, ingen fravalgte varer nævnt */
nej(alle.filter(s => /isvand/.test(s.g.join())).length === 2 && K.is, 'isvand uden is på listen'); nej(!/film/i.test(JSON.stringify(N.dage)) || K.film, 'film mangler på listen'); Object.entries(N.har).forEach(([v, m]) => nej(HAR[v] * 2 <= m, v + ' reserve')); nej(N.udsolgt.length >= 8, 'erstatninger');
const tekst = [...alle.flatMap(s => s.fra || []), ...N.hjemme.flatMap(x => x.slice(1)), ...N.udsolgt.flat(), N.led, N.hent, N.sikker, ...N.dage.flatMap(d => [d.tale, d.dom, d.t, d.u]), ...N.retter.flatMap(r => [r.t, r.s, r.hv, ...r.an]), ...alle.flatMap(s => [s.t, ...s.g, s.se, s.hv, s.galt, s.ord, s.krav])]; let saet = 0;
tekst.forEach(t => { nej(!/[—–;!]|\.\.|  | ,|\( /.test(t), 'tegn: ' + t.slice(0, 80)); nej(!/gordon|ramsay|gasbrænder|blåskimmel|gedeost/i.test(t), 'ord: ' + t.slice(0, 80)); t.split(/(?<=[.?:]) /).forEach(q => { saet++; nej(q.split(' ').length <= 23, 'lang sætning: ' + q); }); });
console.log(`${alle.length} trin, ${saet} sætninger, ${Object.keys(SUM).length} varer regnet efter`); if (F.length) { console.log('FEJL ' + F.length); F.forEach(x => console.log(x)); process.exit(1); } console.log('Alt i orden');
