/* Nye retter 67: profiteroles, rødgrød, vafler og clafoutis */
(() => { const B = BYGGESTEN;
/* ---------- Profiteroles ---------- */
{ const dej = ['Kog en vandbakkelsesdej', 'gryde', 5, 16, 'Kog [vand@200ml+smør@90g+salt@0.25tsk+sukker@1tsk] op. Hæld [mel@120g] i på én gang, og rør kraftigt ved middel varme i 2 minutter. Lad dejen køle i 5 minutter, og rør [æg@3stk], pisket, i lidt ad gangen.', 'Dejen er blank og falder tungt fra skeen i en spids.', 'Det er vandet i dejen, der bliver til damp og puster bollen op. Der er ingen hævelse i.', 'Er dejen tynd, så stop, før alt ægget er i. Æg er ikke lige store.'],
  bag = (x) => P(['Bag dem helt tørre', 'ovn', 7, 42, `Sæt 20 små toppe på bagepapir med to skeer eller en sprøjtepose.${x} Bag dem ved 190 °C i 30 minutter uden at åbne ovnen. Prik et hul i hver, og lad dem køle på en rist.`, 'De er høje, gyldne og føles lette som luft.', 'Åbner du ovnen for tidligt, falder de sammen. Hullet lader den sidste damp slippe ud.', 'Er de bløde, så giv dem 5 minutter mere i ovnen.']),
  creme = P(['Kog og køl en vaniljecreme', 'gryde', 4, 43, 'Pisk [æg@3stk:3 æggeblommer+sukker@60g+majsstivelse@25g+vaniljesukker@2tsk] sammen i en gryde. Pisk [mælk@300ml] i lidt ad gangen. Varm op under omrøring, til det tykner, og lad det boble i 1 minut. Læg film direkte på, og køl cremen i 30 minutter.', 'Cremen er tyk, blank og helt kold.', 'Stivelsen beskytter ægget, så cremen gerne må koge.', 'Er der klumper, så pres den gennem en si.']);
nyret({ id: 'profiteroles', k: 'Fransk', c: ['dessert', 'bagværk', 'gæster'], l: 2, p: 6, tr: ['sød', 'cremet', 'bitter'], smag: 'Sprøde vandbakkelser, kold fløde og varm chokolade', til: 'is', hoved: ['æg', 'chokolade'],
  why: 'Dejen bliver kogt, før den bages. Dampen blæser den op som en ballon, og skallen tørrer sprød.', keep: 'Tomme boller 1 dag, eller 2 måneder på frost', use: 'Frisk skallerne op i ovnen, og fyld dem på ny' }, {
  t: ['Profiteroles med flødeskum og chokoladesauce', 'Profiteroles med vaniljecreme og mørk chokolade', 'Profiteroles med sprødt låg, creme og havsalt'],
  s: ['Varm sauce over kolde, sprøde boller', 'Fyldt med rigtig vaniljecreme', 'Knasende top og blank sauce'],
  faar: ['En fransk klassiker af helt almindelige varer.', 'Mere vanilje og et blødere fyld.', 'Boller, der er runde, ens og sprøde.'],
  oever: ['At koge en vandbakkelsesdej.', 'At lave en creme, der holder formen.', 'At bage med et tyndt låg af kagedej.'],
  koster: ['En gryde og en stærk arm.', 'En gryde mere og plads på køl.', 'Et låg mere at rulle ud.'],
  foer: 'Bag skallerne dagen før, og frisk dem op i ovnen i 4 minutter.',
  st: [['Faldt sammen', 'Ovnen blev åbnet, eller de fik for lidt.'], ['Flade', 'For meget æg i dejen.'], ['Bløde', 'Fyldt for tidligt.']],
  dele: [
  ['Vandbakkelser', [
    { h: 'Klassiske', t: [dej, bag('')] }, 0,
    { h: 'Med sprødt låg', t: [GIV('laag', P(['Lav tynde kagelåg', 'dej', 0, 24, 'Rør [smør@40g], blødt, med [brun farin@45g+mel@45g]. Rul det 2 mm tyndt mellem to stykker bagepapir, og frys det i 15 minutter. Stik 20 små cirkler ud.', 'Cirklerne er tynde, hårde og hele.', 'Låget smelter ned over bollen og tvinger den til at hæve rundt og jævnt.', 'Bliver de bløde, så frys dem igen, før du løfter dem.'])), dej, TAG('laag', bag(' Læg et koldt låg på hver.'))] }]],
  ['Fyld', [
    { h: 'Flødeskum', t: [['Pisk flødeskum med vanilje', 'pisk', 0, 4, 'Pisk [fløde@250ml+flormelis@1spsk+vaniljesukker@1tsk] til bløde toppe i en kold skål.', 'Den holder lige formen på piskeriset.', 'Kun lidt sødt. Den mørke sauce har resten af sødmen med.', 'Er den for stiv, så rør 1 spsk flydende fløde i.']] },
    { h: 'Vaniljecreme med fløde', t: [GIV('vc', creme), TAG('vc', ['Gør cremen let', 'pisk', 0, 5, 'Pisk [fløde@150ml] til bløde toppe. Pisk vaniljecremen glat, og vend fløden i.', 'Cremen er luftig, men kan stå selv.', 'Alene er vaniljecreme tung. Fløden gør den let at spise mange af.', 'Er den for blød, så køl den i 10 minutter.'])] }, 1]],
  ['Sauce', [
    { h: 'Chokoladesauce', t: [['Kog chokoladesaucen', 'gryde', 3, 6, 'Varm [fløde@120ml+sirup, mørk@1spsk], til det damper. Hæld det over [chokolade@100g], hakket, vent 1 minut, og rør glat.', 'Saucen er blank og løber tykt fra skeen.', 'Siruppen gør saucen blank og holder den flydende, når den møder det kolde.', 'Skiller den, så rør 1 spsk varm fløde i.']] }, 0,
    { h: 'Chokoladesauce med salt', t: [['Kog en salt chokoladesauce', 'gryde', 3, 7, 'Varm [fløde@130ml+sirup, mørk@1spsk+salt@0.25tsk], til det damper. Hæld det over [chokolade@110g], hakket, vent 1 minut, og rør glat med [smør@15g].', 'Saucen er spejlblank.', 'Smør til sidst giver glans, og salt gør chokoladen dybere.', 'Skiller den, så rør 1 spsk varm fløde i.']] }]]],
  an: [['Fyld og server', 'anret', 0, 6, 'Skær bollerne over, fyld dem med flødeskum, og læg låget på. Hæld varm sauce over, og server med det samme.', 'Saucen løber ned ad siderne, og skallen er stadig sprød.', 'Fyld dem først nu. Efter en halv time er skallen blød.', 'Er skallerne blevet bløde, så giv de tomme 4 minutter i ovnen.'],
    ['Fyld og server', 'anret', 0, 7, 'Sprøjt eller skeen cremen ind i bollerne. Læg dem på tallerkener, hæld varm sauce over, og server med det samme.', 'Hver bolle føles tung af creme.', 'Fyld dem først nu. Efter en halv time er skallen blød.', 'Er skallerne blevet bløde, så giv de tomme 4 minutter i ovnen.'],
    ['Fyld og anret', 'anret', 0, 8, 'Følg tegningen. Sprøjt creme ind i bollerne gennem hullet i bunden. Sæt dem tæt sammen på hver tallerken, og hæld sauce rundt om ved bordet. Drys med [flagesalt@0.25tsk].', 'Lågene er krakelerede og tørre.', 'Saucen rundt om og ikke ovenpå. Så bliver låget ved med at knase.', 'Er saucen blevet tyk, så varm den et øjeblik.']],
  pl: [[['boller', 98, 98, 0, 1.2, 'Profiteroles', 'Fingre', 'I en bunke.'], ['sauce', 98, 98, 0, .9, 'Chokoladesauce', 'Ske', 'Over bollerne.']],
    [['boller', 98, 98, 0, 1.2, 'Profiteroles', 'Fingre', 'I en bunke.'], ['sauce', 98, 98, 0, .9, 'Chokoladesauce', 'Ske', 'Over bollerne.']],
    [['soe', 98, 104, 0, .95, 'Chokoladesauce', 'Kande', 'Rundt om, ved bordet.'], ['boller', 98, 94, 0, 1.1, 'Profiteroles', 'Fingre', 'I midten.'], ['krummer', 98, 76, 0, .6, 'Flagesalt', 'Fingre', 'Til sidst.']]]
}); }

/* ---------- Rødgrød ---------- */
{ const groed = (v, s, x, y) => GIV('groed', ['Kog og jævn grøden', 'gryde', 5, 14, `Kog [${v}+vand@150ml+sukker@${s}g] i 7 minutter.${x} Rør [majsstivelse@2spsk+vand@3spsk] sammen, hæld det i under omrøring, og kog i 1 minut.`, 'Grøden er blank og trækker et langsomt spor efter skeen.', y, 'Er den for tynd, så rør lidt mere stivelse ud i koldt vand, og kog igen.']),
  koel = (min) => TAG('groed', P(['Køl grøden', 'køl', 0, min + 2, `Hæld grøden i en skål, drys [sukker@1tsk] på overfladen, og stil den på køl i ${min} minutter.`, 'Den er kold og sat, men dirrer stadig.', 'Sukkeret på toppen gør, at der ikke kommer skind på.', 'Er der skind, så rør det ud. Det forsvinder.']));
nyret({ id: 'roedgroed', k: 'Dansk', c: ['dessert', 'klassiker'], sa: 'sommer', l: 1, p: 4, tr: ['syrlig', 'sød', 'cremet'], smag: 'Syrlige sommerbær med kold fløde', til: 'is', hoved: ['bær', 'fløde'],
  why: 'Bærrene koges kun kort. Så smager grøden af bær og ikke af marmelade.', keep: '3 dage på køl', use: 'Kom resten på yoghurt til morgenmad' }, {
  t: ['Rødgrød med fløde', 'Rødgrød med rabarber og ristede mandler', 'Rødgrød med friske bær, vaniljefløde og mandelknas'],
  s: ['Sommerens nemmeste dessert', 'Mere syre og lidt knas', 'Glat grød, hele bær og kold fløde'],
  faar: ['En gryde og fire glade ansigter.', 'En grød med mere kant.', 'Den danske sommer i en dyb tallerken.'],
  oever: ['At jævne med stivelse.', 'At balancere sødt og surt.', 'At arbejde med samme bær på to måder.'],
  koster: ['En gryde.', 'Rabarber at snitte og en pande.', 'En si og lidt pynt.'],
  foer: 'Er kun bedre dagen efter. Lav den gerne i forvejen.',
  st: [['For tynd', 'Lidt mere stivelse rørt ud i koldt vand.'], ['For sur', 'Mere sukker, mens den er varm.'], ['Klumper', 'Pres den gennem en si.']],
  dele: [
  ['Grød', [
    { h: 'Bær fra frost eller have', t: [groed('bær@500g', 70, '', 'Majsstivelse giver en klar, blank grød. Mel ville gøre den mat.'), koel(60)] },
    { h: 'Bær og rabarber', t: [groed('bær@350g+rabarber@200g', 95, '', 'Rabarber giver en renere syre end citron og koger helt ud i grøden.'), koel(60)] },
    { h: 'Sigtet og glat', t: [groed('bær@550g', 80, ' Pres bærrene gennem en si, og kom saften tilbage i gryden.', 'Uden kerner bliver grøden silkeglat. De friske bær giver biddet tilbage.'), koel(60)] }]],
  ['Til', [
    { h: 'Kold fløde', t: [['Stil fløden på køl', 'køl', 0, 2, 'Hæld [fløde@200ml] i en lille kande, og stil den på køl, til I skal spise.', 'Kanden er kold og dugger.', 'Fløden skal ikke piskes. Den skal løbe ned i grøden i striber.', 'Er fløden lun, så giv den 5 minutter i fryseren.']] },
    { h: 'Fløde og mandler', t: [['Rist mandlerne', 'pande', 5, 6, 'Hak [mandler@40g], og rist dem på en tør pande i 4 minutter. Stil [fløde@200ml] på køl i en lille kande.', 'Mandlerne er gyldne og dufter.', 'Grød og fløde er blødt og blødt. Mandlerne giver noget at tygge på.', 'Bliver de mørke, så hæld dem på en tallerken med det samme.']] },
    { h: 'Vaniljefløde, friske bær og knas', t: [['Karamellisér mandlerne', 'pande', 5, 8, 'Smelt [sukker@30g] på en pande i 3-4 minutter, til det er gyldent. Vend [mandler@40g+salt@0.13tsk] i, hæld det på bagepapir, og hak det groft.', 'Nødderne er dækket af hård, blank karamel.', 'Karamel er sød, og bær er syrlige. Saltet holder det fra at blive slik.', 'Bliver sukkeret mørkt, så tag panden væk med det samme.'], ['Gør fløde og bær klar', 'skær', 0, 5, 'Rør [fløde@200ml] med [vaniljesukker@1tsk], og stil den på køl. Skær [jordbær@150g], friske, i kvarte.', 'Bærrene er blanke, og snitfladen er tør.', 'Kogte bær har dybde. Friske har duft. Sammen smager det af mere bær.', 'Er bærrene lidt sure, så drys dem med et nip sukker.']] }]]],
  an: [['Server', 'anret', 0, 1, 'Hæld grøden i dybe tallerkener, og hæld fløde over ved bordet.', 'Fløden løber ud i hvide striber.', 'Rør ikke rundt. Det er forskellen på surt og fedt i hver mundfuld, der er sjov.', 'Er grøden blevet for fast, så pisk den kort op.'],
    ['Server', 'anret', 0, 1, 'Hæld grøden i dybe tallerkener, drys med mandler, og hæld fløde over ved bordet.', 'Mandlerne ligger øverst og er sprøde.', 'Mandlerne kommer på til sidst. De bliver hurtigt bløde i grøden.', 'Er grøden blevet for fast, så pisk den kort op.'],
    ['Anret', 'anret', 0, 4, 'Følg tegningen. Hæld grøden i dybe tallerkener, og bank bunden let mod en klud, så overfladen bliver plan. Læg friske bær og mandelknas i den ene side, og hæld vaniljefløde ved bordet.', 'Overfladen er blank som et spejl med en lille have i siden.', 'Pynt i den ene side og ro i den anden. Der er plads til fløden.', 'Er grøden blevet ujævn, så ryst tallerkenen let.']],
  pl: [[['groed', 100, 100, 0, 1.1, 'Rødgrød', 'Øse', 'I dyb tallerken.'], ['bue', 100, 106, 0, .9, 'Fløde', 'Kande', 'Ved bordet.']],
    [['groed', 100, 100, 0, 1.1, 'Rødgrød', 'Øse', 'I dyb tallerken.'], ['bue', 100, 110, 0, .9, 'Fløde', 'Kande', 'Ved bordet.'], ['krummer', 100, 88, 0, .9, 'Ristede mandler', 'Fingre', 'På toppen.']],
    [['groed', 100, 100, 0, 1.1, 'Rødgrød', 'Øse', 'I dyb tallerken.'], ['baade', 78, 92, 20, .8, 'Friske jordbær', 'Pincet', 'I den ene side.'], ['krummer', 82, 116, 0, .8, 'Mandelknas', 'Fingre', 'Ved bærrene.'], ['prikker', 126, 104, 0, 1, 'Vaniljefløde', 'Kande', 'Ved bordet.']]]
}); }

/* ---------- Vafler ---------- */
{ const bag = (x) => TAG('dej', ['Bag vaflerne sprøde', 'pande', 0, 22, `Varm vaffeljernet helt op, og pensl det med [smør@20g], smeltet. Bag en vaffel ad gangen i 3-4 minutter, og læg dem på en rist.${x}`, 'Dampen fra jernet er næsten væk, og vaflen er gylden.', 'Når det holder op med at dampe, er vandet væk. Først da bliver vaflen sprød.', 'Sidder den fast, så giv den 1 minut mere, før du åbner.']);
nyret({ id: 'vafler', k: 'Dessert', c: ['dessert', 'weekend', 'klassiker'], l: 1, p: 4, tr: ['sød', 'fed', 'syrlig'], smag: 'Varme, sprøde vafler med kold fløde og syrlige bær', til: 'is', hoved: ['mel', 'æg'],
  why: 'Smeltet smør i dejen gør kanten sprød. Piskede hvider gør midten let.', keep: '1 dag eller 2 måneder på frost', use: 'Rist dem i brødristeren fra frost' }, {
  t: ['Sprøde vafler med flødeskum og bær', 'Vafler med kærnemælk, citron og bærkompot', 'Vafler med brunet smør, bær og karamel'],
  s: ['Fra skål til jern på et øjeblik', 'Lettere, syrligere og sprøde i kanten', 'Nøddesmør i dejen og salt karamel til'],
  faar: ['En søndag, alle husker.', 'Vafler så lette, at du spiser en mere.', 'Vafler som dessert til gæster.'],
  oever: ['At bage ved den rigtige varme.', 'At vende piskede hvider i en dej.', 'At koge en karamel.'],
  koster: ['Et vaffeljern og en skål.', 'En skål mere og en håndmikser.', 'En lille gryde mere at passe.'],
  foer: 'Uden vaffeljern steger du dejen som tykke pandekager på en pande.',
  st: [['Bløde', 'Taget ud for tidligt, eller lagt i en stak.'], ['Sidder fast', 'Jernet var ikke varmt nok.'], ['Tunge', 'Rørt for længe.']],
  dele: [
  ['Vafler', [
    { h: 'Klassiske', t: [GIV('dej', ['Rør vaffeldejen', 'rør', 0, 7, 'Bland [mel@250g+bagepulver@2tsk+sukker@2spsk+salt@0.25tsk]. Pisk [mælk@350ml+æg@2stk+smør@100g], smeltet, sammen, og rør det i melet, kun til det er vådt.', 'Dejen er tyk og må gerne have små klumper.', 'Rør kort. Rører du længe, bliver vaflerne seje i stedet for sprøde.', 'Er dejen meget tyk, så rør 2 spsk mælk i.']), bag('')] },
    { h: 'Med kærnemælk og piskede hvider', t: [GIV('dej', ['Rør en luftig vaffeldej', 'pisk', 0, 11, 'Del [æg@3stk], og pisk hviderne til bløde toppe. Bland [mel@240g+bagepulver@1tsk+natron@0.5tsk+sukker@2spsk+salt@0.25tsk]. Rør [kærnemælk@380ml+smør@100g], smeltet, og æggeblommerne i melet med [citron@0.5stk:revet citronskal], og vend hviderne i.', 'Dejen er let og fuld af bobler.', 'Hviderne giver luft, og syren i kærnemælken vækker natronen. Vaflen hæver af begge dele.', 'Falder dejen sammen, så bag med det samme. De smager stadig godt.']), bag('')] },
    { h: 'Med brunet smør', t: [GIV('smoer', P(['Brun smørret', 'gryde', 5, 17, 'Brun [smør@115g] i 4-5 minutter, til det dufter af nødder, og lad det køle i 10 minutter.', 'Det er lysebrunt med mørke korn.', 'Kornene i bunden er smagen. Skrab dem alle sammen med.', 'Bliver det sort, så begynd forfra.'])), TAG('smoer', GIV('dej', ['Rør en luftig vaffeldej', 'pisk', 0, 11, 'Del [æg@3stk], og pisk hviderne til bløde toppe. Bland [mel@240g+bagepulver@1tsk+natron@0.5tsk+sukker@2spsk+salt@0.5tsk]. Rør [kærnemælk@380ml], det brune smør og æggeblommerne i melet, og vend hviderne i.', 'Dejen er let og prikket af brunet smør.', 'Brunet smør giver vaflen smag af nød, uden at der er nødder i.', 'Falder dejen sammen, så bag med det samme. De smager stadig godt.'])), bag(' Hold dem varme på risten i ovnen ved 100 °C.')] }]],
  ['Til', [
    { h: 'Flødeskum og bær', t: [['Kog bær, og pisk fløde', 'gryde', 5, 10, 'Kog [bær@200g+sukker@30g] i 4 minutter. Pisk [fløde@200ml] til bløde toppe i en kold skål.', 'Bærrene er bløde i en blank saft.', 'Varm vaffel, kold fløde og sure bær. Det er temperaturen, der gør det godt.', 'Er bærrene for sure, så rør 1 tsk sukker i.']] }, 0,
    { h: 'Karamel, bær og syrlig creme', t: [['Kog en salt karamel', 'gryde', 5, 9, 'Smelt [sukker@80g] i 5-6 minutter, til det er gyldent. Hæld [fløde@80ml], varm, forsigtigt i, og rør [smør@20g+salt@0.25tsk] i.', 'Karamellen er blank og løber tykt.', 'Fløden skal være varm. Kold fløde i varmt sukker sprutter voldsomt.', 'Klumper sukkeret, så rør videre ved lav varme.'], ['Kog bær, og rør en creme', 'gryde', 5, 8, 'Kog [bær@150g+sukker@15g] i 4 minutter. Rør [cremefraiche@150g] glat i en skål.', 'Bærrene er bløde i en blank saft.', 'Usødet cremefraiche og syrlige bær holder den søde karamel i balance.', 'Er bærrene for sure, så rør 1 tsk sukker i.']] }]]],
  an: [['Server varme', 'anret', 0, 2, 'Læg vaflerne på tallerkener med flødeskum og bær, og spis dem med det samme.', 'Vaflen knaser, når du skærer i den.', 'Server dem, efterhånden som de er færdige. En stak gør dem bløde.', 'Er de blevet bløde, så giv dem 1 minut mere i jernet.'],
    ['Server varme', 'anret', 0, 2, 'Læg vaflerne på tallerkener med flødeskum og bær, og spis dem med det samme.', 'Kanten er sprød, og midten er helt blød.', 'Server dem, efterhånden som de er færdige. En stak gør dem bløde.', 'Er de blevet bløde, så giv dem 1 minut mere i jernet.'],
    ['Anret', 'anret', 0, 4, 'Følg tegningen. Læg to stykker vaffel skråt op ad hinanden. Sæt en skefuld creme ved, læg bær på, og træk karamel hen over fra en ske.', 'Karamellen ligger i tynde tråde og samler sig i hullerne.', 'Hullerne er små skåle. Lad noget løbe derned.', 'Er karamellen stivnet, så varm den et øjeblik.']],
  pl: [[['vaffel', 94, 100, 0, 1.1, 'Vaffel', 'Tang', 'I midten.'], ['klat', 134, 122, 0, .8, 'Flødeskum', 'Ske', 'Ved siden af.'], ['prikker', 104, 134, 0, .8, 'Bær', 'Ske', 'Foran.']],
    [['vaffel', 94, 100, 0, 1.1, 'Vaffel', 'Tang', 'I midten.'], ['klat', 134, 122, 0, .8, 'Flødeskum', 'Ske', 'Ved siden af.'], ['prikker', 104, 134, 0, .8, 'Bær', 'Ske', 'Foran.']],
    [['vaffel', 90, 98, -10, 1, 'Vaffel', 'Tang', 'Lidt på skrå.'], ['quenelle', 134, 118, -20, .7, 'Syrlig creme', 'Ske', 'Ved siden af.'], ['prikker', 108, 132, 0, .7, 'Bær', 'Ske', 'Foran.'], ['strimler', 90, 92, 0, .8, 'Karamel', 'Ske', 'Hen over.']]]
}); }

/* ---------- Clafoutis ---------- */
{ const kage = (x, m, navn) => [GIV('dej', P(['Rør dejen, og lad den hvile', 'hvil', 0, 25, `Pisk [æg@3stk+sukker@80g+vaniljesukker@1tsk+salt@0.13tsk] sammen. Pisk [mel@${m}g${x}] i, og derefter [mælk@200ml+fløde@100ml]. Lad dejen hvile i 20 minutter.`, 'Dejen er tynd og glat som pandekagedej.', 'Hvilen lader melet suge væde. Så bliver kagen blød og ikke sej.', 'Er der klumper, så pres dejen gennem en si.'])), TAG('dej baer', P(['Bag den gylden', 'ovn', 7, 37, `Fordel ${navn} i fadet, hæld dejen over, og bag ved 180 °C i 35 minutter.`, 'Kanten er høj og gylden, og midten dirrer let.', 'Den falder lidt sammen, når den kommer ud. Sådan skal den være.', 'Er midten flydende, så giv den 5 minutter mere.']))];
nyret({ id: 'clafoutis', k: 'Fransk', c: ['dessert', 'bagværk', 'billig'], sa: 'sommer efterår', l: 1, p: 6, tr: ['sød', 'syrlig', 'cremet'], smag: 'Lun fransk bagt creme med kirsebær', til: 'is', hoved: ['kirsebær', 'æg'],
  why: 'En pandekagedej bagt i fad. Kanten hæver sprød, og midten bliver som budding.', keep: '1 dag på køl', use: 'Spis den kold til morgenmad med skyr' }, {
  t: ['Clafoutis med kirsebær', 'Clafoutis med mandel og stegte kirsebær', 'Små clafoutis med brunet smør og syrlig creme'],
  s: ['En skål, et fad og kirsebær', 'Mere mandel og mere kirsebær', 'Hver sin lille form, lige fra ovnen'],
  faar: ['Fransk dessert, der passer sig selv.', 'En kage med smag af marcipan og bær.', 'En lun dessert med en kold ske creme.'],
  oever: ['At bage en creme uden vandbad.', 'At koge væde ud af frugt.', 'At bage i små forme.'],
  koster: ['En skål og et fad.', 'En pande mere.', 'En lille gryde mere og seks forme.'],
  foer: 'Dejen kan røres om morgenen og stå på køl.',
  st: [['Våd', 'Frugten gav for meget saft. Lad den dryppe af.'], ['Sej', 'For meget mel, eller rørt for længe.'], ['For sød', 'Server syrlig creme til.']],
  dele: [
  ['Kirsebær', [
    { h: 'Drysset med sukker', t: [GIV('baer', ['Gør fad og kirsebær klar', 'skær', 0, 8, 'Smør et fad på 24 cm med [smør@15g], og drys det med [sukker@1spsk]. Tø [kirsebær@350g], uden sten, og lad dem dryppe helt af i en si.', 'Bærrene er tørre udenpå, og saften er samlet i en skål.', 'Saften ville gøre kagen våd. Drik den, eller kog den til sirup.', 'Er de stadig frosne i midten, så hæld kort varmt vand over.'])] },
    { h: 'Stegt i smør', t: [GIV('baer', ['Steg kirsebærrene blanke', 'pande', 7, 11, 'Smør et fad på 24 cm med [smør@10g]. Steg [kirsebær@400g], uden sten og optøede, i [smør@15g+sukker@2spsk+citron@0.25stk:citronsaft] i 6 minutter, til saften er kogt ind.', 'De er blanke, og panden er næsten tør.', 'Når vandet er væk, er smagen langt tydeligere, og kagen bliver ikke våd.', 'Løber der stadig saft, så skru op i 2 minutter.'])] }, 1]],
  ['Kage', [
    { h: 'Klassisk', t: kage('', 70, 'kirsebærrene') },
    { h: 'Med mandel', t: kage('+mandler@40g:mandler, malet fint i blenderen,', 45, 'kirsebærrene') },
    { h: 'Små, med brunet smør', t: [GIV('smoer', ['Brun smørret', 'gryde', 5, 7, 'Brun [smør@40g] i 2-3 minutter, til det dufter af nødder, og tag det af varmen.', 'Det er lysebrunt med mørke korn.', 'En smule brunet smør gør den enkle dej dyb og nøddeagtig.', 'Bliver det sort, så begynd forfra.']), TAG('smoer', GIV('dej', P(['Rør dejen, og lad den hvile', 'hvil', 0, 25, 'Pisk [æg@3stk+sukker@80g+vaniljesukker@1tsk+salt@0.25tsk] sammen. Pisk [mel@45g+mandler@40g], malet fint, i, og derefter [mælk@180ml+fløde@100ml] og det brune smør. Lad dejen hvile i 20 minutter.', 'Dejen er tynd, glat og prikket.', 'Hvilen lader melet suge væde. Så bliver kagen blød og ikke sej.', 'Er der klumper, så rør dem ud mod kanten af skålen.']))), TAG('dej baer', P(['Bag i små forme', 'ovn', 7, 22, 'Fordel kirsebærrene i seks små, smurte forme, hæld dejen over, og bag ved 180 °C i 20 minutter.', 'Kanten er høj og gylden, og midten dirrer let.', 'Små forme giver mere sprød kant til hver.', 'Er midten flydende, så giv dem 3 minutter mere.']))] }]],
  ['Til', [
    { h: 'Flormelis', t: [['Find flormelis frem', 'rør', 0, 1, 'Kom [flormelis@1spsk] i en lille, tør si, så den er klar til at drysse med.', 'Melissen er fin og uden klumper.', 'Drys først ved bordet. På en varm kage smelter det væk.', 'Er der klumper, så pres dem gennem sien med en ske.']] },
    { h: 'Flødeskum', t: [['Pisk fløden', 'pisk', 0, 4, 'Pisk [fløde@200ml] til bløde toppe i en kold skål.', 'Den falder i en blød top fra piskeriset.', 'Flødeskummet er koldt og usødet mod den lune, søde kage.', 'Er den for stiv, så rør 1 spsk flydende fløde i.']] },
    { h: 'Syrlig creme', t: [['Rør en syrlig creme', 'rør', 0, 3, 'Rør [cremefraiche@180g] med [flormelis@1tsk] og [citron@0.25stk:revet citronskal].', 'Den er blank og holder en blød top.', 'Kagen er blød og sød. Kold syre vækker den.', 'Er den tynd, så pisk den kort.']] }]]],
  an: [P(['Lad den falde til ro', 'anret', 0, 12, 'Lad den stå i 10 minutter. Drys med flormelis, og server den lun fra fadet.', 'Den er sunket lidt og kan skæres i stykker.', 'Lunken er smagen tydeligst. Brandvarm smager den kun af varme.', 'Er den blevet kold, så lun den 5 minutter i ovnen.']),
    P(['Lad den falde til ro', 'anret', 0, 12, 'Lad den stå i 10 minutter, og server den lun fra fadet med flødeskum.', 'Den er sunket lidt og kan skæres i stykker.', 'Lunken er smagen tydeligst. Brandvarm smager den kun af varme.', 'Er den blevet kold, så lun den 5 minutter i ovnen.']),
    ['Anret i formene', 'anret', 0, 4, 'Følg tegningen. Stil hver form på en tallerken med en foldet serviet under. Drys med [flormelis@1tsk], og læg en skefuld kold creme på, lige før du serverer.', 'Cremen begynder lige at smelte i kanten.', 'Server dem med det samme, mens de stadig er pustet op.', 'Er de faldet sammen, så skjul det med cremen.']],
  pl: [[['form', 98, 100, 0, 1.5, 'Clafoutis', 'Fad', 'I midten.'], ['prikker', 102, 100, 0, .85, 'Kirsebær', 'Fingre', 'Bagt i.'], ['krummer', 98, 96, 0, .7, 'Flormelis', 'Si', 'Til sidst.']],
    [['form', 98, 100, 0, 1.5, 'Clafoutis', 'Fad', 'I midten.'], ['prikker', 102, 100, 0, .85, 'Kirsebær', 'Fingre', 'Bagt i.'], ['klat', 146, 134, 0, .7, 'Flødeskum', 'Ske', 'Ved siden af.']],
    [['form', 98, 100, 0, 1.2, 'Lille clafoutis', 'Form', 'I midten.'], ['prikker', 100, 106, 0, .65, 'Kirsebær', 'Fingre', 'Bagt i.'], ['quenelle', 98, 92, -20, .6, 'Syrlig creme', 'Ske', 'På toppen.']]]
}); }
})();
