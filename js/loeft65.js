/* Nye retter 65: ciabatta, tebirkes, gulerodskage, lavakage, cheesecake og citronfromage */
(() => { const B = BYGGESTEN;
/* ---------- Ciabatta ---------- */
{ const roer = (vand, mel, gaer, x) => ['Rør en våd dej', 'dej', 0, 6, `Rør [${mel}+salt@2tsk+tørgær@${gaer}tsk+vand@${vand}ml+olivenolie@1spsk] sammen med en grydeske i 2 minutter, til alt melet er vådt.${x || ''}`, 'Dejen er klistret og næsten flydende.', 'Vand giver store huller. En dej, der er nem at ælte, giver små.', 'Den skal være våd. Giv den ikke mere mel.'],
  fold = GIV('dej', P(['Fold, og lad dejen hæve', 'hvil', 0, 125, 'Lad dejen stå tildækket i 2 timer. De første tre gange, der er gået 30 minutter, tager du fat i kanten med våde hænder og folder den ind over sig selv hele vejen rundt.', 'Dejen er glat, spændstig og fuld af store bobler.', 'Foldningen gør æltningens arbejde uden at slå luften ud.', 'Er den stadig flad, så giv den en halv time mere.'])),
  form = TAG('dej', GIV('broed', P(['Del dejen, og lad den hvile', 'hvil', 0, 32, 'Vend dejen ud på et bord med [mel@3spsk]. Del den i 4 med en dejskraber, og løft dem over på bagepapir. Lad dem hvile i 25 minutter.', 'De er skæve, bløde og ligner små puder.', 'Tryk ikke på dem. Hver boble, du redder, bliver et hul i brødet.', 'Flyder de sammen, så skub dem fra hinanden med dejskraberen.']))),
  bag = (x) => TAG('broed', P(['Bag ved høj varme', 'ovn', 9, 27, `Varm en tom bageplade med op i ovnen. Træk bagepapiret over på den varme plade, og bag brødene ved 240 °C i 20 minutter.${x || ''}`, 'De er gyldne og lyder hule, når du banker under dem.', 'Den varme plade giver brødet et skub nedefra, før skorpen sætter sig.', 'Er de bløde i bunden, så giv dem 4 minutter direkte på risten.']));
nyret({ id: 'ciabatta', k: 'Italiensk', c: ['bagværk', 'tilbehør', 'frys'], l: 2, p: 8, tr: ['neutral', 'salt'], smag: 'Sprød skorpe og store huller med olivenolie', til: 'pesto', hoved: ['mel', 'olivenolie'],
  why: 'Meget vand, lidt gær og god tid. Du folder dejen og ælter den ikke, så luften bliver derinde.', keep: '1 dag eller 2 måneder på frost', use: 'Skær resten i skiver, og rist dem med olie og hvidløg' }, {
  t: ['Ciabatta uden æltning', 'Ciabatta med oliven og rosmarin', 'Ciabatta på nathævet dej med sprød skorpe'],
  s: ['Rustikt brød med store huller', 'Salt, urter og grøn olie', 'Mere smag og en skorpe, der knaser'],
  faar: ['Brød til suppe, salat og sandwich.', 'Et brød, der kan stå alene med lidt olie.', 'Brød, som man ellers går til bageren efter.'],
  oever: ['At arbejde med en våd dej.', 'At folde fyld ind i en dej.', 'At styre gær med kulde og damp.'],
  koster: ['En skål, en dejskraber og tålmodighed.', 'Lidt at hakke.', 'Dejen røres dagen før.'],
  foer: 'Bagt brød kan fryses. Giv det få øjeblikke i en varm ovn, så er skorpen tilbage.',
  st: [['Små huller', 'For lidt vand, eller du trykkede på dejen.'], ['Bleg', 'Ovnen var ikke varm nok.'], ['Blød skorpe', 'Køl det på en rist og ikke på bordet.']],
  dele: [
  ['Dej', [
    { h: 'Hævet samme dag', t: [roer(400, 'mel@500g', 1), fold] },
    { h: 'Med oliven og rosmarin', t: [roer(400, 'mel@450g+fuldkornsmel@50g', 1, ' Vend [sorte oliven@80g], i halve, og [rosmarin@5g], hakket, i.'), fold] },
    { h: 'Hævet natten over', t: [F(roer(410, 'mel@450g+fuldkornsmel@50g', 0.5)), F(P(['Fold, og stil på køl', 'hvil', 0, 32, 'Lad dejen stå i 30 minutter, og fold den én gang med våde hænder. Stil den tildækket på køl natten over.', 'Dejen er blevet glattere og hænger bedre sammen.', 'Én foldning er nok. Natten på køl gør resten af arbejdet.', 'Er den stadig ru, så fold den én gang til.'])), GIV('dej', P(['Tag dejen ud', 'hvil', 0, 60, 'Tag dejen ud, fold den én gang med våde hænder, og lad den stå et lunt sted i 55 minutter.', 'Den er blød igen, og der er bobler under overfladen.', 'En lang, kold hævning giver mere smag og en skorpe, der bliver mørkere.', 'Er den stadig kold og stram, så giv den 20 minutter mere.']))] }]],
  ['Bagning', [
    { h: 'På varm bageplade', t: [form, bag()] }, 0,
    { h: 'Med damp', t: [form, bag(' Stil et lille, ildfast fad i bunden af ovnen, og hæld forsigtigt [vand@100ml:100 ml kogende vand] i, når brødene er inde.')] }]]],
  an: [P(['Køl på en rist', 'anret', 0, 22, 'Lad brødene køle på en rist i 20 minutter, før du skærer dem.', 'Skorpen knitrer svagt, mens den køler.', 'Brødet koger færdigt af sin egen varme. Skærer du nu, bliver krummen klæg.', 'Er skorpen blevet blød, så giv den 3 minutter i ovnen.']),
    P(['Køl på en rist', 'anret', 0, 22, 'Lad brødene køle på en rist i 20 minutter, og pensl dem med [olivenolie@1spsk].', 'Skorpen er blank og dufter af rosmarin.', 'Olie på varmt brød trækker ind og bliver til smag og ikke til fedt.', 'Er skorpen blevet blød, så giv den 3 minutter i ovnen.']),
    P(['Køl, skær og server', 'anret', 0, 23, 'Lad brødene køle på en rist i 20 minutter. Følg tegningen. Skær dem i skrå skiver, og server dem med en lille skål [olivenolie@3spsk] og [flagesalt@0.5tsk].', 'Du kan se store, ujævne huller i snittet.', 'Godt brød har ikke brug for andet end olie og salt.', 'Er skorpen blevet blød, så giv den 3 minutter i ovnen.'])],
  pl: [[['broed', 98, 100, -20, 1.2, 'Ciabatta', 'Fingre', 'I midten.'], ['krummer', 98, 138, 0, .5, 'Mel', 'Si', 'Følger med.']],
    [['broed', 98, 100, -20, 1.2, 'Ciabatta', 'Fingre', 'I midten.'], ['kvist', 128, 134, 20, .6, 'Rosmarin', 'Fingre', 'Ved siden af.']],
    [['skiver', 92, 96, 0, 1, 'Ciabatta', 'Kniv', 'Skrå skiver.'], ['dyppe', 138, 128, 0, .7, 'Olie og salt', 'Lille skål', 'Ved siden af.']]]
}); }

/* ---------- Tebirkes ---------- */
{ const fyld = GIV('fyld', ['Rør en marcipanremonce', 'rør', 0, 5, 'Rør [marcipan@75g], revet, med [smør@75g], blødt, og [sukker@75g], til det er glat.', 'Fyldet er lyst og helt uden klumper.', 'Lige dele af de tre. Marcipanen holder på smørret, så det ikke løber ud.', 'Er der klumper, så mas dem ud med bagsiden af en ske.']),
  saml = (x) => TAG('dej fyld', GIV('birkes', ['Fold og drys med birkes', 'dej', 0, 12, `${x} Smør fyldet ned ad midten, og fold siderne ind over, så de lige når hinanden. Vend stykket om. Pensl med [æg@1stk], pisket, drys tæt med [birkes@3spsk], og skær 8 stykker.`, 'Birkes dækker hele toppen, og samlingen ligger nedad.', 'Med samlingen nedad holder vægten fyldet inde.', 'Er dejen blevet blød, så stil den på køl i 10 minutter, før du skærer.'])),
  deg = (tid, y) => ['Rør en kold gærdej', 'dej', 0, tid, `Rør [tørgær@1.5tsk] ud i [mælk@120ml], kold. Kom [æg@1stk+sukker@1spsk+mel@280g+salt@0.5tsk] i, og saml det hurtigt til en glat dej.${y}`, 'Dejen er glat, fast og kold.', 'Alt skal være koldt. Ellers smelter smørret ind i dejen, og lagene forsvinder.', 'Er den klistret, så giv den 1 spsk mel mere.'],
  rul = (n, k, tid, y) => P(['Rul smør ind i lag', 'dej', 0, tid, `Rul dejen ud til 20 × 40 cm. Læg [smør@150g], koldt og i tynde skiver, på den ene halvdel, og fold den anden over. Rul ud igen, og fold i tre. Gentag ${n}, og stil dejen på køl i ${k} minutter imellem.${y}`, 'Du kan se tynde striber af smør i kanten.', 'Smørret damper i ovnen og skiller lagene ad. Det er det sprøde.', 'Kommer smørret igennem, så drys mel på, og stil dejen på køl.']);
const haev = (min) => TAG('birkes', GIV('haevet', P(['Efterhæv tebirkes', 'hvil', 0, min + 2, `Læg tebirkes på bagepapir, og lad dem hæve tildækket ved stuetemperatur i ${min} minutter.`, 'De er pustet let op og dirrer, når du rører pladen.', 'Ikke for lunt. Bliver der over 28 grader, smelter smørret ud af lagene.', 'Er de stadig flade, så giv dem 15 minutter mere.']))),
  bagt = TAG('haevet', P(['Bag tebirkes gyldne', 'ovn', 8, 20, 'Bag tebirkes midt i ovnen ved 210 °C i 16-18 minutter.', 'De er høje, sprøde og gyldne også i bunden.', 'En lys bund betyder rå dej i midten. Løft en op, og kig efter.', 'Er bunden lys, så giv dem 3 minutter nederst i ovnen.']));
nyret({ id: 'tebirkes', k: 'Bagning', c: ['bagværk', 'morgenmad', 'weekend', 'frys'], l: 3, p: 8, tr: ['sød', 'fed'], smag: 'Sprøde lag, smør, marcipan og ristede birkes', til: 'roeraeg', hoved: ['birkes', 'smør'],
  why: 'Tynde lag af dej og smør skilles ad af damp i ovnen. Fyldet i midten holder dem saftige.', keep: '1 dag eller 2 måneder på frost', use: 'Lun dem i ovnen, og læg en skive ost i' }, {
  t: ['Tebirkes på butterdej', 'Tebirkes på hjemmerullet wienerdej', 'Tebirkes på wienerdej med ekstra lag'],
  s: ['Bagerens smag på en almindelig søndag', 'Dej, smør og lag fra bunden', 'Rullet ad to dage og meget sprøde'],
  faar: ['Nybagte tebirkes uden at rulle dej.', 'Første gang du laver rigtig wienerdej.', 'Tydelige, lette lag hele vejen igennem.'],
  oever: ['At folde og fylde pænt.', 'At rulle smør ind i dej.', 'At give en dej ro mellem foldningerne.'],
  koster: ['En pakke butterdej fra frost.', 'En formiddag og en kagerulle.', 'Dejen rulles dagen før.'],
  foer: 'Skårne tebirkes kan fryses rå. Tø dem på køl natten over, før de bages.',
  st: [['Smørret løb ud', 'Dejen var for varm. Køl den før bagning.'], ['Flade', 'For varm dej eller for kort hævning.'], ['Bløde', 'Giv dem lidt længere, og køl dem på en rist.']],
  dele: [
  ['Tebirkes', [
    { h: 'Butterdej fra frost', t: [GIV('dej', P(['Tø butterdejen', 'hvil', 0, 18, 'Læg [butterdej@375g] på bordet i 15 minutter, til den lige kan rulles ud.', 'Den er bøjelig, men stadig kold.', 'Lun butterdej klistrer, og smørret løber. Den skal være kold hele vejen.', 'Er den blevet blød, så stil den på køl igen.'])), fyld, saml('Rul dejen ud til 30 × 40 cm.'), TAG('birkes', P(['Bag tebirkes gyldne', 'ovn', 8, 22, 'Læg tebirkes på bagepapir, og bag dem ved 210 °C i 18-20 minutter.', 'De er høje, sprøde og gyldne også i bunden.', 'En lys bund betyder rå dej i midten. Løft en op, og kig efter.', 'Er bunden lys, så giv dem 3 minutter nederst i ovnen.']))] },
    { h: 'Hjemmerullet wienerdej', t: [GIV('deg', P(deg(28, ' Stil den på køl i 20 minutter.'))), TAG('deg', GIV('dej', rul('to gange', 20, 70, ' Lad den ligge koldt i 20 minutter til sidst.'))), fyld, saml('Rul dejen ud til 30 × 40 cm.'), haev(45), bagt] },
    { h: 'Wienerdej ad to dage', t: [F(deg(8, ' Stil den på køl, mens du gør smørret klar.')), F(rul('tre gange', 25, 95, ' Pak den ind, og stil den på køl natten over.')), fyld, GIV('birkes', ['Fold og drys med birkes', 'dej', 0, 14, 'Rul den kolde dej ud til 30 × 40 cm. Smør fyldet ned ad midten, og fold siderne ind over, så de lige når hinanden. Vend stykket om. Pensl med [æg@1stk], pisket, drys tæt med [birkes@3spsk], og skær 8 stykker.', 'Birkes dækker hele toppen, og lagene er tydelige i snittet.', 'Efter en nat på køl er dejen afslappet og trækker sig ikke sammen.', 'Er dejen blevet blød, så stil den på køl i 10 minutter, før du skærer.']), haev(60), bagt] }]],
  ['Til', [
    { h: 'Uden noget til', t: [] }, 0,
    { h: 'Pisket smør med salt', t: [['Pisk smørret luftigt', 'pisk', 0, 5, 'Pisk [smør@60g], blødt, med [flagesalt@0.25tsk] i 3 minutter, til det er næsten hvidt.', 'Det er let som skum og smelter på tungen.', 'Luft gør smørret lettere at smøre. Du bruger også mindre.', 'Er smørret for hårdt, så giv det 10 minutter på bordet.']] }]]],
  an: [P(['Køl på en rist', 'anret', 0, 12, 'Lad dem køle på en rist i 10 minutter, og spis dem lune.', 'Lagene knaser, når du trykker let.', 'På en rist kan dampen slippe væk. På en tallerken bliver bunden blød.', 'Er de blevet bløde, så giv dem 3 minutter i ovnen.']),
    P(['Køl på en rist', 'anret', 0, 12, 'Lad dem køle på en rist i 10 minutter, og spis dem lune.', 'Lagene knaser, når du trykker let.', 'På en rist kan dampen slippe væk. På en tallerken bliver bunden blød.', 'Er de blevet bløde, så giv dem 3 minutter i ovnen.']),
    P(['Anret', 'anret', 0, 13, 'Lad tebirkes køle på en rist i 10 minutter. Følg tegningen. Læg en tebirkes på hver tallerken, og sæt en skefuld pisket smør ved.', 'Du kan tælle lagene i siden.', 'Saltet smør til en sød remonce. Det er de små ting, der gør det.', 'Er de blevet bløde, så giv dem 3 minutter i ovnen.'])],
  pl: [[['firkant', 98, 100, -10, 1.1, 'Tebirkes', 'Fingre', 'I midten.'], ['krummer', 98, 98, -10, 1, 'Birkes', 'Ske', 'På toppen.']],
    [['firkant', 98, 100, -10, 1.1, 'Tebirkes', 'Fingre', 'I midten.'], ['krummer', 98, 98, -10, 1, 'Birkes', 'Ske', 'På toppen.']],
    [['firkant', 90, 98, -10, 1, 'Tebirkes', 'Fingre', 'Lidt til venstre.'], ['krummer', 90, 96, -10, .9, 'Birkes', 'Ske', 'På toppen.'], ['quenelle', 136, 122, -20, .6, 'Pisket smør', 'Ske', 'Ved siden af.']]]
}); }

/* ---------- Gulerodskage ---------- */
{ const dej = (x, y, z) => GIV('dej', ['Rør dejen', 'rør', 0, 10, `Pisk [æg@3stk+brun farin@200g] i 3 minutter, og pisk [${x}] i. Vend [mel@250g+bagepulver@2tsk+natron@0.5tsk+kanel@2tsk${y}+salt@0.5tsk] i, og til sidst [gulerod@300g], groft revet${z}.`, 'Dejen er tyk og orange, og der er intet tørt mel.', 'Gulerødder afgiver vand i ovnen. Det er dem, der gør kagen saftig i flere dage.', 'Er dejen meget våd, så klem gulerødderne let næste gang.']),
  bag = TAG('dej', P(['Bag og køl kagen', 'ovn', 6, 82, 'Hæld dejen i en form på 20 × 30 cm med bagepapir. Bag den ved 175 °C i 35 minutter, og lad den køle i 45 minutter.', 'En pind i midten kommer op med fugtige krummer.', 'Fugtige krummer er rigtigt. Er pinden helt tør, har kagen fået for meget.', 'Er der våd dej på pinden, så giv den 5 minutter mere.']));
nyret({ id: 'gulerodskage', k: 'Bagning', c: ['bagværk', 'dessert', 'gæster', 'frys'], l: 1, p: 12, tr: ['sød', 'syrlig'], smag: 'Saftig krydderkage med syrlig creme af flødeost', til: 'is', hoved: ['gulerod', 'flødeost'],
  why: 'Olie og revne gulerødder holder kagen saftig. Cremen er syrlig, så det hele ikke bliver for sødt.', keep: '3 dage på køl eller 2 måneder på frost uden creme', use: 'Bliver mere saftig dagen efter' }, {
  t: ['Gulerodskage med flødeostcreme', 'Gulerodskage med brunet smør og valnødder', 'Gulerodskage med citroncreme og sprøde valnødder'],
  s: ['En skål, en form og en creme', 'Dybere smag og knas i hver bid', 'Rene stykker og karamelliserede nødder'],
  faar: ['En kage, der næsten ikke kan blive tør.', 'Samme kage med bagerens smag.', 'En gammel kending klædt på til gæster.'],
  oever: ['At røre en dej uden at slå den sej.', 'At bruge brunet smør i en kage.', 'At karamellisere nødder.'],
  koster: ['Et rivejern og en skål.', 'En lille gryde mere.', 'En pande mere og lidt pynt.'],
  foer: 'Kagen kan bages dagen før. Læg cremen på samme dag.',
  st: [['Tung', 'Rørt for længe, efter melet kom i.'], ['Tynd creme', 'Flødeosten var for varm. Stil den på køl.'], ['For sød', 'Mere citron i cremen.']],
  dele: [
  ['Kage', [
    { h: 'Klassisk', t: [dej('rapsolie@175ml', '', ''), bag] },
    { h: 'Brunet smør og valnødder', t: [GIV('smør', ['Brun smørret', 'gryde', 5, 8, 'Brun [smør@100g] i en lille gryde i 4-5 minutter, til det dufter af nødder, og hæld det i en skål.', 'Det er lysebrunt med mørke korn.', 'Kornene i bunden er smagen. Skrab dem alle sammen med.', 'Bliver det sort, så begynd forfra.']), TAG('smør', dej('rapsolie@75ml', '+kardemomme@1tsk', ' og [valnødder@80g], groft hakket. Rør det brune smør i')), bag] }, 1]],
  ['Creme', [
    { h: 'Flødeost og citron', t: [['Rør en syrlig creme', 'rør', 0, 5, 'Rør [smør@60g], blødt, med [flormelis@80g], til det er luftigt. Rør [flødeost@250g], kold, og [citron@0.5stk:revet citronskal] i.', 'Cremen er glat, tyk og holder formen.', 'Smør og melis først, osten til sidst. Rører du osten for længe, bliver den tynd.', 'Er den tynd, så stil den på køl i 20 minutter.']] }, 0,
    { h: 'Lettere creme med fløde', t: [['Pisk en let creme', 'pisk', 0, 6, 'Rør [flødeost@250g], kold, med [flormelis@60g] og [citron@1stk:saft og skal af citronen]. Pisk [fløde@100ml] til bløde toppe, og vend den i.', 'Cremen er luftig og falder i en blød top.', 'Fløde i stedet for smør gør cremen lettere og mere frisk.', 'Er den tynd, så stil den på køl i 20 minutter.']] }]],
  ['Pynt', [
    { h: 'Uden pynt', t: [] },
    { h: 'Ristede valnødder', t: [['Rist valnødderne', 'pande', 5, 5, 'Hak [valnødder@30g] groft, og rist dem på en tør pande i 3 minutter.', 'De dufter og er en tone mørkere.', 'Ristede nødder er sprøde og mindre bitre end rå.', 'Bliver de mørke, så hæld dem på en tallerken med det samme.']] },
    { h: 'Karamelliserede valnødder', t: [['Karamellisér valnødderne', 'pande', 5, 8, 'Smelt [sukker@50g] på en pande i 4-5 minutter, til det er gyldent. Vend [valnødder@60g+salt@0.13tsk] i, og hæld det på bagepapir. Hak det groft, når det er koldt.', 'Nødderne er dækket af blank, hård karamel.', 'Salt karamel på en syrlig creme giver både knas og modspil.', 'Bliver sukkeret mørkt, så tag panden væk med det samme.']] }]]],
  an: [['Smør cremen på', 'anret', 0, 4, 'Smør cremen på den helt kolde kage med bagsiden af en ske, og skær den i 12 stykker.', 'Cremen ligger i bløde bølger.', 'På en lun kage smelter cremen. Mærk på bunden af formen først.', 'Glider cremen, så stil kagen på køl i 20 minutter.'],
    ['Smør cremen på', 'anret', 0, 4, 'Smør cremen på den helt kolde kage med bagsiden af en ske. Drys med valnødder, og skær den i 12 stykker.', 'Cremen ligger i bløde bølger med nødder i.', 'På en lun kage smelter cremen. Mærk på bunden af formen først.', 'Glider cremen, så stil kagen på køl i 20 minutter.'],
    ['Skær og anret', 'anret', 0, 7, 'Følg tegningen. Skær kanterne af den kolde kage, og del den i aflange stykker. Læg creme på med en våd ske, og slut med karamelliserede nødder og [citron@0.25stk:revet citronskal].', 'Siderne er skarpe, og cremen ligger som en blød sky.', 'Cremen kommer på hvert stykke for sig. Så bliver snittet rent.', 'Smuldrer kagen, så skær den med en varm, tør kniv.']],
  pl: [[['firkant', 98, 102, -5, 1.1, 'Gulerodskage', 'Paletkniv', 'I midten.'], ['klat', 98, 94, 0, 1, 'Flødeostcreme', 'Ske', 'På toppen.']],
    [['firkant', 98, 102, -5, 1.1, 'Gulerodskage', 'Paletkniv', 'I midten.'], ['klat', 98, 94, 0, 1, 'Flødeostcreme', 'Ske', 'På toppen.'], ['krummer', 98, 92, 0, .7, 'Valnødder', 'Fingre', 'Til sidst.']],
    [['firkant', 94, 102, -20, .9, 'Gulerodskage', 'Paletkniv', 'Lidt på skrå.'], ['quenelle', 94, 94, -20, .9, 'Citroncreme', 'Våd ske', 'På toppen.'], ['krummer', 120, 122, 0, .7, 'Karamelliserede nødder', 'Fingre', 'Ved siden af.']]]
}); }

/* ---------- Lavakage ---------- */
{ const dej = (x, y, m, u) => GIV('dej', ['Rør chokoladedejen', 'gryde', 2, 12, `Smelt [chokolade@120g], hakket, og [smør@${m}g] sammen ved lav varme. Pisk [æg@3stk+sukker@70g${x}] i 2 minutter, og vend chokoladen i. Vend [mel@45g+salt@0.25tsk] i. Fordel dejen i fire smurte forme${y}.`, 'Dejen er tyk og blank og falder i et bredt bånd.', u, 'Er chokoladen klumpet, så rør 1 tsk varmt vand i.']);
nyret({ id: 'lavakage', k: 'Dessert', c: ['dessert', 'gæster', 'bagværk'], l: 2, p: 4, tr: ['sød', 'bitter', 'fed'], smag: 'Mørk chokoladekage med flydende midte', til: 'is', hoved: ['chokolade', 'smør'],
  why: 'Høj varme og kort tid bager kanten færdig, mens midten stadig er flydende.', keep: 'Spises med det samme', use: 'Bag dem i nogle få minutter mere dagen efter, så bliver de til brownie' }, {
  t: ['Lavakage med mørk chokolade', 'Lavakage med kaffe og bær', 'Lavakage med saltkaramel i midten'],
  s: ['Varm kage med flydende midte', 'Dybere chokolade og syrlige bær', 'En skjult, salt karamel'],
  faar: ['En dessert, som får folk til at tie stille.', 'Smagen af kakao bliver tydeligere.', 'Restaurantens dessert, lavet klar i forvejen.'],
  oever: ['At bage på minuttet.', 'At løfte chokolade med kaffe.', 'At skjule en fyldning i en kage.'],
  koster: ['Fire små forme og et ur.', 'En lille gryde mere.', 'Karamellen laves dagen før.'],
  foer: 'Fyldte forme kan stå på køl fra morgenen. Giv dem så 1 minut mere i ovnen.',
  warn: 'Midten er ikke gennembagt. Brug pasteuriserede æg, eller bag kagen helt igennem til gravide, små børn, ældre og svækkede.',
  st: [['Ingen lava', 'Et minut for længe. Skriv din ovns tid ned.'], ['Falder sammen', 'Et minut for kort.'], ['Sidder fast', 'Mere smør og kakao i formen.']],
  dele: [
  ['Kage', [
    { h: 'Mørk chokolade', t: [dej('', '', 100, 'Lidt mel holder kanten. Resten er chokolade, smør og æg, og det bliver flydende i midten.')] },
    { h: 'Med kaffe', t: [dej('+kaffe, stærk og kold@1spsk', '', 100, 'Kaffe smager ikke igennem. Den får bare chokoladen til at smage mere af chokolade.')] },
    { h: 'Med karamel i midten', t: [F(['Kog og frys karamellen', 'gryde', 5, 10, 'Smelt [sukker@60g] i 4-5 minutter, til det er gyldent. Rør [fløde@50ml+smør@15g+salt@0.5tsk] i, og kog i 1 minut. Hæld det i fire små klatter på bagepapir, og frys dem natten over.', 'Karamellen er blank og løber langsomt.', 'Frossen karamel kan pakkes ind i dejen og smelter først i ovnen.', 'Klumper sukkeret, så rør videre ved lav varme.']), dej('+kaffe, stærk og kold@1spsk', ', og tryk en klat frossen karamel ned i midten af hver', 90, 'Karamellen sikrer, at midten er flydende, også hvis ovnen er lidt for ivrig.')] }]],
  ['Bagning', [
    { h: 'Bagt på minuttet', t: [TAG('dej', STRAKS(['Bag på minuttet', 'ovn', 8, 14, 'Stil formene på en varm bageplade. Bag dem ved 220 °C i 10-11 minutter.', 'Kanten er fast, og midten bevæger sig svagt, når du skubber til formen.', 'Ét minut gør hele forskellen. Bag en prøvekage alene, første gang du bruger din ovn.', 'Er midten helt våd, så giv dem 1 minut mere.']))] }, 0, 0]],
  ['Til', [
    { h: 'Flødeskum', t: [['Pisk fløden', 'pisk', 0, 4, 'Pisk [fløde@200ml] til bløde toppe i en kold skål.', 'Den falder i en blød top fra piskeriset.', 'Usødet og kold mod den varme, søde kage.', 'Er den for stiv, så rør 1 spsk flydende fløde i.']] },
    { h: 'Varme, syrlige bær', t: [['Kog bærrene', 'gryde', 5, 8, 'Kog [bær@200g+sukker@25g] i 5 minutter, og hold dem varme.', 'Bærrene er bløde i en blank saft.', 'Syre skærer igennem fedt og sukker. Uden den er tre skefulde nok.', 'Er de for sure, så rør 1 tsk sukker i.'], ['Pisk fløden', 'pisk', 0, 4, 'Pisk [fløde@150ml] til bløde toppe i en kold skål.', 'Den falder i en blød top fra piskeriset.', 'Usødet og kold mod den varme, søde kage.', 'Er den for stiv, så rør 1 spsk flydende fløde i.']] },
    { h: 'Syrlig creme og kakaoknas', t: [['Rist et kakaoknas', 'pande', 4, 6, 'Rist [hasselnødder@30g], hakket, på en tør pande i 3 minutter. Vend dem med [kakao@1tsk+flagesalt@0.25tsk].', 'Nødderne er gyldne og let støvede af kakao.', 'Noget sprødt giver hvile fra alt det bløde.', 'Bliver nødderne mørke, så hæld dem væk fra varmen.'], ['Rør en syrlig creme', 'rør', 0, 2, 'Rør [cremefraiche@150g] glat i en kold skål, og stil den på køl, til kagen er bagt.', 'Den er blank og holder en blød top.', 'Cremefraiche er federe end yoghurt og syrligere end fløde. Den passer til karamel.', 'Er den tynd, så pisk den kort.']] }]]],
  an: [['Vend ud og server', 'anret', 0, 3, 'Vent 1 minut. Løsn kanten med en kniv, læg en tallerken over, og vend formen. Server med flødeskum med det samme.', 'Kagen slipper let og står selv.', 'Et minut får kanten til at slippe. Venter du længere, bager midten videre.', 'Vil den ikke slippe, så spis den af formen. Det smager lige så godt.'],
    ['Vend ud og server', 'anret', 0, 3, 'Vent 1 minut. Løsn kanten med en kniv, læg en tallerken over, og vend formen. Læg bær og flødeskum ved, og server med det samme.', 'Kagen slipper let og står selv.', 'Et minut får kanten til at slippe. Venter du længere, bager midten videre.', 'Vil den ikke slippe, så spis den af formen. Det smager lige så godt.'],
    ['Vend ud og anret', 'anret', 0, 4, 'Vent 1 minut. Følg tegningen. Vend kagerne ud på tallerkener, læg knas ved siden af og en skefuld creme på knaset, så den ikke glider.', 'Kagen er hel, og karamellen er stadig skjult.', 'Skær den først op ved bordet. Det er dér, det sker.', 'Vil den ikke slippe, så server den i formen med creme på toppen.']],
  pl: [[['pandekager', 90, 100, 0, .75, 'Lavakage', 'Paletkniv', 'I midten.'], ['quenelle', 136, 120, -20, .8, 'Flødeskum', 'Ske', 'Ved siden af.']],
    [['pandekager', 90, 100, 0, .75, 'Lavakage', 'Paletkniv', 'I midten.'], ['quenelle', 136, 92, 20, .7, 'Flødeskum', 'Ske', 'Ved siden af.'], ['prikker', 116, 134, 0, .9, 'Varme bær', 'Ske', 'Foran.']],
    [['pandekager', 86, 98, 0, .75, 'Lavakage', 'Paletkniv', 'Lidt til venstre.'], ['krummer', 136, 122, 0, .9, 'Kakaoknas', 'Teske', 'Ved siden af.'], ['quenelle', 136, 118, -20, .7, 'Syrlig creme', 'Ske', 'På knaset.']]]
}); }
})();
