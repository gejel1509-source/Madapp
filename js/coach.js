/* Trænerens hoved: måltal, ordrer til hvert trin, briefing, dom efter maden, form, øvelser og kontrol.
   Intet her tegner noget. Siderne er i side-traener.js og side-kok.js */
(() => {
const T = () => S.traener, idag = () => PLAN.dato(new Date()), ren = (s) => (s && s.s ? s.s.join(' ') : '').replace(/<[^>]+>/g, ''), gr = (n) => n === 1 ? '1 grad' : String(Math.round(n * 10) / 10).replace('.', ',') + ' grader', tal = (n) => String(n).replace('.', ',');
const MAD = /kød|kylling|bøf|fisk|laks|torsk|ørred|anden|andebryst|steg|midten|frikadelle|lår|bryst|filet|fars|mørbrad|skank/i;

/* ---------- Måltal: krav, der skal svares på med termometeret ---------- */
/* læst ud af kravets egen tekst, så tallet kun står ét sted. [mindst, højst] */
const maal = (krav) => { const m = krav.match(/(\d{2})(?:-(\d{2}))? °C/); if (!m) return null; const a = +m[1]; return m[2] ? [a, +m[2]] : a >= 70 ? [a, 0] : [a - 1, a + 1]; };
const maalDom = (krav, x) => { const [a, b] = maal(krav), foer = /før den hvilede/.test(krav);
  if (x < a) return { ok: 0, t: a >= 70 ? `${tal(x)} °C. Der mangler ${gr(a - x)}. Den er ikke klar, og den bliver ikke serveret. Tilbage på varmen, og mål igen.` : `${tal(x)} °C. ${stort(gr(a - x))} for lidt. Giv den længere tid, og mål hvert minut til sidst.` };
  if (b && x > b) return { ok: 0, t: `${tal(x)} °C. ${stort(gr(x - b))} for meget. Det kan ikke laves om. ${foer ? `Begynd at måle ved ${a - 5} °C.` : `Næste gang tager du den af ${gr(Math.max(1, Math.round(x - (a + b) / 2)))} tidligere.`}` };
  return { ok: 1, t: !b && x > a + 8 ? `${tal(x)} °C. Den er sikker, og kravet er opfyldt. Men ${gr(x - a)} over er spild af saft. Stop ved ${a} °C.` : `${tal(x)} °C. Præcis.` }; };

/* ---------- Temperaturen i et trin ---------- */
const kerne = (s) => { let t = ren(s).split(/(?<=\.) /).filter(x => !/sous vide|for længst/i.test(x)).join(' ').replace(/, eller til \d+ °C, hvis[^.]*/, ''); const u = t.split(/(?<=\.) /).filter(x => !/stiger til/.test(x)).join(' '); if (/(4[5-9]|[5-9]\d) °C/.test(u)) t = u; if (!MAD.test(t)) return 0; const x = [...t.matchAll(/(\d{2,3})(?:-(\d{2,3}))? °C/g)].map(m => [+m[1], +(m[2] || m[1])]).filter(m => m[0] >= 45 && m[0] <= 96); return x.length ? x[x.length - 1] : 0; };
const olie = (s) => { const m = /olie|frit/i.test(ren(s)) && s.tek !== 'ovn' && ren(s).match(/(1[3-9]\d|200) °C/); return m ? +m[1] : 0; };
const spor = (k) => k[0] === k[1] ? `${k[0]} °C` : `${k[0]}-${k[1]} °C`;

/* ---------- Hvad du plejer at gøre galt ---------- */
const bedoemt = () => S.log.filter(l => l.smag || l.kons);
const FEJL = [['kons', 'For tørt', 'tør'], ['kons', 'For blødt', 'blød'], ['smag', 'Manglede noget', 'flad']];
const vane = () => { const l = bedoemt().slice(0, 6), x = FEJL.map(([f, v, k]) => [k, l.filter(q => q[f] === v).length]).sort((a, b) => b[1] - a[1])[0]; return x[1] >= 2 ? x : null; };
const sidstLog = (id) => S.log.find(l => l.id === id && (l.smag || l.kons || l.maalt)), fejlI = (l) => l ? FEJL.filter(([f, v]) => l[f] === v).map(x => x[2]) : [];

/* ---------- Ordrer: den første, der passer på det, der står i trinnet ---------- */
/* [mønster, ordre, hvilke teknikker det gælder] */
const ORDRE = [
  [/sukker[^.]*uden at røre|karamel|brun(ede?)? smør|(^|[ .])brun \d+ g smør|dufter af nødder/i, 'Bliv stående. Den går fra gylden til brændt, mens du kigger væk. Næsen siger til først.', ['pande', 'gryde', 'rør']],
  [/uden at (røre|flytte)|lad (den|dem|bøffen|fisken) (ligge|være) (stille|i fred)/i, 'Hænderne på ryggen. Den slipper selv, når den er klar. Flytter du den nu, river du skorpen af.', ['pande']],
  [/i to hold|ad to omgange|i to omgange/i, 'To hold betyder to hold. Er der for meget på panden, damper det, og så bliver det gråt.', ['pande', 'gryde']],
  [/klem[^.]*tør/i, 'Klem én gang til. Der er altid mere vand. Det ender ellers i maden.'],
  [/(^|[ .])dup [^.]*tør/i, 'Tør den én gang til. Du tror, den er tør. Det er den ikke.'],
  [/dråbe|tynd stråle|lidt ad gangen/i, 'Langsommere. Det, du hælder i, skal være væk, før du hælder mere i.', ['pisk', 'blend', 'rør']],
  [/(^|[ .])skum [^.]*(fedt|overflad|af)/i, 'Skum, til overfladen er ren. Det, du ikke fjerner nu, kan du smage bagefter.'],
  [/skrab [^.]{0,14}bund/i, 'Alt det brune op. Det er smagen, og du har allerede betalt for den.', ['pande', 'gryde', 'simre']],
  [/kog [^.]{0,34} ind( |,|\.)/i, 'Kog den så langt ind, som der står. Du stopper altid for tidligt, fordi du er sulten.', ['pande', 'gryde', 'simre', 'kog', 'pisk', 'rør']],
  [/hele tiden/i, 'Hele tiden betyder hele tiden. Telefonen fra dig.'],
  [/hæve(r|t)?( |,|\.)/i, 'Se på dejen, ikke på uret. Tryk med en finger. Springer den langsomt tilbage, er den klar.', ['dej', 'hvil']],
  [/(^|[ .])ælt(?! ikke)[ ,.]/i, 'Bliv ved. Når du er træt af det, mangler der to minutter.', ['dej', 'rør']],
  [/(skær|snit|høvl|hak) [^.]* i ([a-zæøå½\d]+ ){0,3}(tern|skiver|strimler|stave|ringe)[ ,.]/i, 'Mål det første stykke. Resten skal ligne det. Forskellige stykker bliver aldrig færdige samtidig.', ['skær']],
  [/pres [^.]{0,40}(sien|en (fin |finmasket )?si)[ ,.]/i, 'Gennem sien. Ja, også i dag. Det er forskellen på hjemmelavet og ordentligt lavet.'],
  [/(vend|fold) [^.]{0,40}(flødeskum|piskede fløde|æggehvide|hviderne)|forsigtigt i ad/i, 'Store, rolige tag fra bunden. Rører du løs, slår du luften ud.'],
  [/gem [^.]{0,30}(kogevand|pastavand)/i, 'Gem en kop af vandet, før du hælder fra. Har du glemt det, har du mistet din sauce.'],
  [/smag til|smag på|og smag[ ,.]/i, (s, soed) => soed ? 'Smag nu. Et nip salt gør det sødere, og et par dråber citron gør det friskere. Lidt ad gangen.' : 'Smag nu. Salt først. Smag. Så syre. Smag igen. Du er ikke færdig, før du kan sige, hvad den mangler.']
];
const SOED = (r) => !!r && /dessert|bagværk|drik|morgenmad/.test(r.c.join()) && !/smørrebrød|salt/.test(r.k), PAAKOED = /(^|[ .])(kødet|bøffen|bøfferne|stegen|kyllingen|mørbraden|anden|brystet|brysterne|bryststykkerne|koteletterne|flanksteaken|lammet|steaken)[ ,.]/i;
/* én ordre til ét trin. ctx: { id } gør den personlig */
const ordre = (s, ctx) => { const t = ren(s), k = kerne(s), o = olie(s), l = ctx && sidstLog(ctx.id), f = fejlI(l), v = vane(), soed = ctx && SOED(R(ctx.id));
  if (k && s.tek !== 'anret') { if (f.includes('tør') || v && v[0] === 'tør') return `${f.includes('tør') ? 'Sidst blev den tør.' : `Tør mad ${COACH.gange(v[1])} på det sidste.`} I dag måler du to minutter før tiden, og du stopper ved ${spor(k)}.`;
    return k[0] >= 74 ? `Mål midt i det tykkeste stykke. ${spor(k)}. Under det bliver den på varmen. Du kan ikke se det udefra.` : `Termometeret frem nu, ikke om lidt. ${spor(k)} i midten. Uret er et gæt. Termometeret er svaret.`; }
  if (o) return `Mål olien. ${o} °C, før noget kommer i. For kold olie giver fedtet mad, og for varm giver brændt mad.`;
  const m = s.tek === 'pisk' && t.match(/(?:massen|blomme|æg)[^.]*? (\d{2}(?:-\d{2})?) °C/i); if (m && parseInt(m[1], 10) >= 60) return `${m[1]} °C og ikke mere. Bliver den for varm, har du lavet røræg.`;
  if (f.includes('blød') && s.varme >= 6 && s.tek === 'pande') return 'Sidst blev det blødt. Mere varme, mere plads og færre ting ad gangen.';
  if (f.includes('flad') && /smag til|smag på|og smag[ ,.]/i.test(t)) return soed ? 'Sidst manglede den noget. Stop, og smag. Et nip salt eller et par dråber citron. Først derefter er den færdig.' : 'Sidst manglede den noget. Stop, og smag. Salt, så syre. Først derefter går den på bordet.';
  if (s.tek === 'ovn' && s.min < 60) { const g = t.match(/(\d{3}) °C/); if (g) return `Ovnen skal være ${g[1]} °C, før noget kommer ind. Er den ikke det, venter du.`; }
  if (s.tek === 'hvil' && s.min >= 4 && s.min < 60 && PAAKOED.test(t) && /hvile/i.test(t)) return `${s.min} minutter. Skærer du nu, ligger saften på brættet og ikke i kødet.`;
  if (s.tek !== 'anret') for (const [re, x, tek] of ORDRE) if ((!tek || tek.includes(s.tek)) && re.test(t)) return typeof x === 'string' ? x : x(s, soed);
  return ''; };

/* ---------- Briefing: de tre steder, hvor retten afgøres ---------- */
const FARLIG = /skill|brænd|sej|tør\b|rå\b|gummi|røræg|klump|falder fra hinanden/i;
const briefing = (b) => { const x = b.steps.map((s, i) => { const t = ren(s); return { s, i, p: !s.se || s.tek === 'anret' ? 0 : (kerne(s) ? 6 : 0) + (olie(s) ? 4 : 0) + (/skill|røræg/i.test(s.galt || '') ? 4 : 0) + (s.varme >= 8 && s.tek === 'pande' ? 3 : 0) + (FARLIG.test(s.galt || '') ? 2 : 0) + (/karamel|brunt? smør|brun \d+ g smør/i.test(t) ? 2 : 0) + (s.tek === 'dej' || s.tek === 'ovn' ? 1 : 0) }; });
  return x.filter(q => q.p >= 2).sort((a, c) => c.p - a.p || a.i - c.i).slice(0, 3).sort((a, c) => a.i - c.i).map(({ s }) => ({ t: s.titel, se: s.se, i: s.nr })); };

/* ---------- Dommen, når maden er lavet ---------- */
const kerneI = (b) => { const x = b.steps.map(kerne).filter(Boolean); return x[x.length - 1] || 0; };
const smagsraad = (r) => ((r.niv && r.niv.st) || []).slice(0, 2).map(([a, u]) => `${a}? ${u}`).join(' ');
const dom = (r, b, l, niv) => { const f = fejlI(l), k = kerneI(b), g = k && +l.maalt || 0, ud = [];
  /* er der målt, er tallet svaret, også når retten smagte godt */
  if (g && g < k[0] && k[0] >= 70) return { god: 0, t: 'Stop. Den er ikke færdig.', x: `Du målte ${tal(g)} °C. Den skal være ${spor(k)}. Tilbage på varmen, før nogen spiser af den.` };
  if (g && g > k[1] + 3 && k[0] < 90 && !f.includes('tør')) ud.push(`Du målte ${tal(g)} °C. Målet var ${spor(k)}. ${stort(gr(g - k[1]))} for meget, og det er saft, du har mistet. Begynd at måle ved ${k[0] - 5} °C.`);
  if (g && g > k[1] && f.includes('tør')) ud.push(`Den endte på ${tal(g)} °C. Målet var ${spor(k)}. Der har du forklaringen. Begynd at måle ved ${k[0] - 5} °C.`); else
  if (f.includes('tør')) ud.push(k ? k[0] >= 74 ? `Den fik for meget. Målet er ${spor(k)} og ikke mere. Begynd at måle to minutter før tiden.` : `Den fik for meget. Begynd at måle ved ${k[0] - 5} °C, og tag den af i samme øjeblik, den rammer ${spor(k)}.` : /bagværk|dessert/.test(r.c.join()) ? 'Den fik for lang tid i ovnen. Kig til den fem minutter før næste gang, og skriv tiden ned.' : 'Der manglede væske eller fedt. Gem en kop af kogevandet, og rør lidt i, lige før du serverer.');
  if (f.includes('blød')) ud.push(/bagværk|dessert/.test(r.c.join()) ? 'Den skulle have haft længere tid. Fem minutter mere næste gang, og tjek midten med en pind.' : 'For lidt varme eller for meget på panden. Næste gang: vent på panden, tag to hold, og smag to minutter før tiden.');
  if (f.includes('flad')) ud.push('Du serverede den uden at smage den færdig. ' + (smagsraad(r) || (SOED(r) ? 'Et nip salt, og så et par dråber citron.' : 'Salt først, så syre, så noget dybt som soja eller parmesan.')));
  if (!ud.length && l.kons === 'Perfekt' && l.smag === 'Fantastisk') { const foer = S.log.filter(q => q.id === r.id && q.kons === 'Perfekt' && q.smag === 'Fantastisk').length;
    return foer ? { god: 1, t: 'Igen. Nu er det ikke held.', x: r.niv && niv < 2 ? `Du kan den her på ${NIVEAU[niv]}. Næste gang laver du ${NIVEAU[niv + 1]}. Det er en ordre.` : 'Lav den for nogen, der er svære at imponere.' } : { god: 1, t: 'Det var i orden.', x: 'Skriv ned, hvad du gjorde, mens du kan huske det. Gør det igen inden for to uger. Én gang kan være held.' }; }
  if (!ud.length && l.smag === 'God') return { god: 1, t: 'God er ikke målet.', x: smagsraad(r) ? `Den var tæt på. Her er resten: ${smagsraad(r)}` : 'Hvad skulle der til, før den var fantastisk? Skriv én ting ned, og gør den næste gang.' };
  if (!ud.length && l.smag === 'Fantastisk') return { god: 1, t: 'Smagen sidder.', x: 'Nu skal konsistensen med. Hvordan føltes den i munden? Svar ovenfor.' };
  if (!ud.length && l.kons === 'Perfekt') return { god: 1, t: 'Tilberedningen sidder.', x: 'Og smagen? Svar ærligt.' };
  return ud.length ? { god: 0, t: ud.length > 1 ? 'To ting skal rettes.' : 'Én ting skal rettes.', x: ud.join(' ') } : null; };
/* det, du skal huske, næste gang du åbner retten */
const sidst = (r) => { const l = sidstLog(r.id), f = fejlI(l); if (!l) return ''; const u = UDGAVE(r, l.niv === undefined ? valgFor(r) : { ...valgFor(r), niv: l.niv, loft: {} }), v = l.niv === undefined ? valgFor(r) : { ...valgFor(r), niv: l.niv, loft: {} }, d = f.length || l.maalt ? dom(u, bygR(u, v), l, 0) : null; return d && !d.god && !/^Stop/.test(d.t) ? d.x : ''; };

/* ---------- Form: hvor god er du til hvad ---------- */
const emne = (id) => (EMNER.find(x => x[4].includes(id)) || [])[0];
const form = () => EMNER.filter(x => x[0] !== 'selv').map(([id, navn]) => { const ps = TRAENER.ALLE.filter(p => emne(p.mod) === id), k = ps.filter(p => T().klar[p.nr]), l = bedoemt().slice(0, 8), oe = Object.values(T().oev).filter(([i, ok]) => ok && OEVELSER[i][0] === id).length;
  let v = ps.length ? k.reduce((a, p) => a + (T().klar[p.nr].f > 1 ? .8 : 1), 0) / ps.length * 85 : 0; v += Math.min(15, oe * 3);
  if (id === 'varme') v -= l.filter(q => q.kons === 'For tørt' || q.kons === 'For blødt').length * 4; if (id === 'smag') v -= l.filter(q => q.smag === 'Manglede noget').length * 4;
  v = Math.max(0, Math.min(100, Math.round(v))); const omigen = ps.some(p => T().dom[p.nr] === 'om'); return { id, navn, v, ord: omigen ? 'Skal rettes' : !v ? 'Ikke prøvet' : v < 25 ? 'Begyndt' : v < 55 ? 'På vej' : v < 85 ? 'Sikker' : 'Stærk' }; });

/* ---------- Dagens øvelse: fem minutter, altid i det svageste ---------- */
window.OEVELSER = [
['kniv', 'Klogrebet', 'Tomt bræt. Fingerspidserne ind, knoerne frem. Lad bladet glide op og ned ad knoerne 30 gange uden at skære noget.', 'Bladet slap aldrig knoerne, og tommelfingeren stak ikke ud.'],
['kniv', 'Ti ens tern', 'Skær en halv gulerod i plader, så stave, så tern på 1 cm. Læg ti på række. Spis dem bagefter.', 'Du kan ikke se forskel på den første og den tiende.'],
['kniv', 'Papirprøven', 'Hold et stykke papir i luften, og skær ned igennem det med din kokkekniv. Hakker den, skal den slibes i dag.', 'Kniven skar rent hele vejen uden at rive.'],
['kniv', 'Et løg på tid', 'Ét løg i fine tern med uret i gang. Ens først, hurtig bagefter. Brug det i aftensmaden.', 'Ens tern på under tre minutter og ti hele fingre.'],
['varme', 'Test termometeret', 'Fyld et glas med isterninger, og hæld koldt vand i. Rør i et minut, og mål midt i. Viser det forkert, har det vist forkert hver gang.', 'Det viste mellem -1 og 1 °C.'],
['varme', 'Gæt temperaturen', 'Fyld tre glas med vand fra hanen: koldt, lunkent og varmt. Gæt temperaturen, og mål så.', 'Du ramte inden for 5 grader to gange ud af tre.'],
['varme', 'Trække, simre, koge', 'Varm en gryde vand med termometer i. Se på boblerne ved 80, 90 og 100 °C. Det er de tre ord, alle opskrifter bruger.', 'Du kan sige, hvad du ser ved hvert tal, uden at kigge på termometeret.'],
['varme', 'Kend dit komfur', 'Kog en halv liter vand på trin 9, og tag tid. Skru så ned til det trin, hvor det lige netop simrer. Skriv begge tal ned.', 'Du ved, hvilket trin der simrer på dit eget komfur.'],
['sauce', 'Dressing uden opskrift', '1 spsk eddike, 1 tsk sennep, et nip salt. Pisk 3 spsk olie i, lidt ad gangen. Stil den på bordet i fem minutter.', 'Den er stadig samlet efter fem minutter.'],
['sauce', 'Red en dressing', 'Ryst olie og eddike sammen uden sennep, og se den skille. Pisk så ½ tsk sennep i en ren skål, og hæld dressingen i som en tynd stråle.', 'Den skilte dressing blev samlet igen.'],
['sauce', 'Kog ind, og smag', 'Kog 2 dl fond ind til ½ dl. Smag, når du har 2 dl, 1 dl og ½ dl tilbage. Kom ikke salt i.', 'Du kunne smage, hvor den blev for salt, eller hvornår den var bedst.'],
['sauce', 'Koldt smør i', 'Varm 3 spsk fond, tag gryden af varmen, og ryst 1 spsk koldt smør i. Prøv igen, mens det koger, og se forskellen.', 'Den første blev blank, og du kan sige hvorfor.'],
['smag', 'Tre glas', 'Tre glas vand med et nip salt, et nip sukker og et par dråber citron. Luk øjnene, byt rundt, og smag.', 'Du havde alle tre rigtige.'],
['smag', 'Salttrappen', 'Tre skiver tomat, agurk eller kogt kartoffel. Ingen salt, lidt salt og lidt mere. Smag i den rækkefølge.', 'Du kan sige, hvornår den smagte af mest, og hvornår den blev salt.'],
['smag', 'Næsen alene', 'Vælg tre glas krydderi. Luk øjnene, byt rundt på dem, og duft til ét ad gangen.', 'Du kunne navnet på alle tre.'],
['smag', 'En dråbe syre', 'Tag to skefulde af en rest eller lidt yoghurt. Et par dråber citron på den ene. Smag dem efter hinanden.', 'Du kan forklare forskellen højt uden at bruge ordet sur.'],
['smag', 'Fem ord om maden', 'Sæt fem ord på det, du spiser i dag. God, dårlig og lækker tæller ikke med.', 'Ét ord om smag, ét om duft, ét om konsistens og to, du selv valgte.'],
['basis', 'Æg på sekundet', 'Kog et æg i 6½ minut fra køleskab til kogende vand. I koldt vand, og skær det over.', 'Hviden er fast, og blommen er cremet og ikke hård.'],
['basis', 'Hvad vejer en deciliter?', 'Gæt, hvad 1 dl mel vejer. Mål det op tre gange, og vej hver gang. Hæld det tilbage i posen.', 'Du ved nu, hvor langt dine tre mål ligger fra hinanden.'],
['basis', 'Skil et æg', 'Skil et æg i hænderne og lad hviden løbe mellem fingrene. Brug begge dele i morgenmaden.', 'Der er ikke én prik blomme i hviden.'],
['basis', 'Smag på pastavandet', 'Kom 10 g salt i 1 liter vand, og smag. Det er sådan, det skal smage næste gang, du koger pasta.', 'Du kan huske smagen, og du har set, hvor meget 10 g er.'],
['egen', 'Skriv planen', 'Tag retten til i morgen. Skriv fem klokkeslæt baglæns fra spisetid. Sammenlign med opskriftens egen plan.', 'Din plan holdt inden for ti minutter.'],
['egen', 'Ét æble, én tallerken', 'Skær et æble, og anret det, så du ville betale for det. Ulige antal, luft på tallerkenen og en ren kant.', 'Kanten er ren, og mindst halvdelen af tallerkenen er tom.'],
['egen', 'Fire ting fra køleskabet', 'Åbn køleskabet i ét minut. Luk det. Skriv en ret ned med noget salt, noget surt, noget fedt og noget sprødt.', 'Du kunne pege på alle fire uden at købe noget.'],
['egen', 'Ryd bænken', 'Sæt uret på fem minutter. Alt væk fra bordet, bræt og kniv vasket, rent klæde klar. Sådan ser det ud, før du begynder.', 'Der står kun det, du skal bruge næste gang.']
];
const oevelse = () => { const d = idag(), g = T().oev[d]; if (g) return { i: g[0], svar: g[1] }; const x = Object.entries(T().oev).sort((a, b) => b[0].localeCompare(a[0])); if (x[0] && x[0][1][1] === 0) return { i: x[0][1][0], igen: true };
  const nyl = new Set(x.slice(0, 12).map(q => q[1][0])), fo = form(), v = (id) => (fo.find(q => q.id === id) || { v: 50 }).v, dag = new Date().getDay();
  /* det svageste område, men ikke det samme to dage i træk */
  const sidste = x[0] && OEVELSER[x[0][1][0]][0], k = OEVELSER.map((o, i) => ({ o, i })).filter(q => !nyl.has(q.i) && q.o[0] !== sidste).sort((a, b) => v(a.o[0]) - v(b.o[0]) || PLAN.slump(a.i + d.slice(0, 7)) - PLAN.slump(b.i + d.slice(0, 7))); return { i: (k[0] || { i: dag }).i }; };
/* dage i træk med en klaret øvelse */
const stime = () => { let n = 0, d = idag(); if (!T().oev[d]) d = PLAN.plusDage(d, -1); while (T().oev[d] && T().oev[d][1]) { n++; d = PLAN.plusDage(d, -1); } return n; };

/* ---------- Kontrol: kan du det stadig? ---------- */
const kontrol = () => { const d = idag(), sid = Object.values(T().kontrol).sort().pop(); if (sid && PLAN.dageTil(d, sid) < 14) return null; const x = Object.entries(T().klar).filter(([n, k]) => k.d && PLAN.dageTil(d, k.d) >= 56 && (!T().kontrol[n] || PLAN.dageTil(d, T().kontrol[n]) >= 56)).sort((a, b) => (T().kontrol[a[0]] || a[1].d).localeCompare(T().kontrol[b[0]] || b[1].d))[0]; return x ? TRAENER.ALLE[x[0] - 1] : null; };

/* ---------- Ugens dom ---------- */
const ANTAL = ['Ingen', 'Én', 'To', 'Tre', 'Fire', 'Fem', 'Seks', 'Syv'];
const ugen = () => { const l = S.log.filter(x => { const d = PLAN.dageTil(idag(), x.dato); return d >= 0 && d < 7; }), b = l.filter(x => x.smag || x.kons), top = l.filter(x => x.smag === 'Fantastisk'), n = l.length, u = Object.entries(T().oev).filter(([d, o]) => o[1] && PLAN.dageTil(idag(), d) < 7).length, v = FEJL.map(([f, w, k]) => [k, b.filter(q => q[f] === w).length]).sort((a, c) => c[1] - a[1])[0];
  const t = !n ? 'Du har ikke lavet noget i syv dage. Så er der heller ikke noget at tale om.' : `${ANTAL[n] || n} ${n === 1 ? 'ret' : 'retter'}. ${n >= 5 ? 'Det er sådan, man bliver god.' : n >= 3 ? 'Godkendt. Én mere næste uge.' : 'For lidt. Hænder lærer kun af at gøre det.'}`;
  const m = b.length < n ? `${n - b.length === 1 ? 'Én ret er' : n - b.length + ' retter er'} ikke bedømt. Uden dom lærer du ingenting af dem.` : top.length ? `${ANTAL[top.length] || top.length} var fantastisk${top.length > 1 ? 'e' : ''}. Ved du hvorfor? Skriv det ned.` : n ? 'Ingen var fantastisk. Vælg én, og lav den igen.' : '';
  const maal = v[1] ? { tør: 'Ingen tør mad. Termometeret ligger fremme, før du tænder.', blød: 'Sprødt, der er sprødt. To hold på panden, og tør maden af først.', flad: 'Smag fem gange under hver ret, og slut altid med syre.' }[v[0]] : n < 3 ? 'Tre aftener ved komfuret.' : top.length < 2 ? 'Én ret, der er fantastisk. Smag den færdig, før du anretter.' : 'Løft én ret til næste niveau.';
  return { n, t, m, maal, oev: u }; };

/* tallet og °C bliver på samme linje */
const nb = (t) => t.replace(/(\d) °C/g, '$1\u00a0°C').replace(/(\d)-(\d)/g, '$1\u2060-\u2060$2'), G2 = ['', 'én gang', 'to gange', 'tre gange', 'fire gange', 'fem gange', 'seks gange'];
window.COACH = { maal, maalDom: (k, x) => { const d = maalDom(k, x); return { ok: d.ok, t: nb(d.t) }; }, kerne, kerneI, olie, ordre: (s, c) => nb(ordre(s, c)), briefing, dom: (...a) => { const d = dom(...a); return d && { ...d, x: nb(d.x) }; }, sidst: (r) => nb(sidst(r)), gange: (n) => G2[n] || n + ' gange', form, oevelse, stime, kontrol, ugen, vane };
})();
