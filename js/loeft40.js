/* Løftede retter, hold 14: tilbehør, første del. Formatet står i niveau.js, de fælles trin i byggesten.js */
(() => {
const B = BYGGESTEN;
const groenOlie = (urt, g, ord = urt) => ['Blend en hurtig grøn olie', 'blend', 0, 7, `Dyp [${urt}@${g}g] i 1 liter kogende vand i 10 sekunder, køl i koldt vand, og klem det tørt. Blend med [rapsolie@60ml] i 2 minutter, og hæld olien gennem en si.`, 'Olien er klar og stærkt grøn.', 'Det korte dyp låser den grønne farve. Alt vandet skal ud, ellers bliver olien grumset.', 'Er den grumset, så lad den stå i et glas, og brug kun toppen.'];

/* ---------- Ovnkartofler ---------- */
const smagsolie = (ml) => GIV('olie', ['Giv olien smag', 'pande', 3, 7, `Varm [olivenolie@${ml}ml] langsomt med [hvidløg@3fed], hakket, og [rosmarin@4g] i 5 minutter. Si olien, og gem det sprøde.`, 'Hvidløget er lysebrunt og sprødt.', 'Hvidløg kan ikke tåle en time i ovnen. Sådan får du smagen uden det bitre.', 'Er hvidløget mørkebrunt, så begynd igen.']);
const koegNat = (g) => GIV('kart', P(['Kog kartoflerne i natronvand', 'kog', 8, 17, `Skær [kartoffel@${g}g] i stykker på 4 cm. Kog dem i 1 liter vand med [natron@0.25tsk+salt@2tsk] i 12 minutter, og lad dem dampe tørre i gryden i 2 minutter.`, 'Kanten er blød og lidt laset, men midten holder.', 'Natron gør overfladen til en tynd mos. Det er den mos, der bliver til skorpen.', 'Falder de helt ud, så lad dem køle, før du rører dem.']));
loeft('ovnkartofler', {
  t: ['Ekstra sprøde ovnkartofler', 'Ovnkartofler vendt i stivelse med citronsalt og hvidløgscreme', 'Kartofler i tynde lag, presset og stegt sprøde'],
  s: ['Skorpe som glas, midte som luft', 'Endnu mere skorpe og en frisk, salt afslutning', 'Mange tynde lag med en sprød kant'],
  faar: ['De kartofler, alle tager to gange af.', 'Knas, der holder hele måltidet.', 'Kartofler, som man får dem på en god restaurant.'],
  oever: ['At bygge en skorpe, før ovnen får dem.', 'At tørre og pudre overfladen.', 'At skære tyndt, presse og stege skarpt.'],
  koster: ['En gryde og en bageplade.', 'En skål mere.', 'De bages og presses dagen før.'],
  foer: 'Kog og ryst dem om morgenen. Bag dem, lige før I skal spise.',
  st: [['Bløde', 'De lå for tæt på pladen.'], ['Flade', 'Flagesalt, når de kommer ud.'], ['Tørre', 'De mangler olie.']],
  dele: [
  ['Kartofler', [
    { h: 'Kogt i natronvand, rystet og bagt', t: [koegNat(900), smagsolie(75), TAG('kart olie', GIV('ryst', ['Ryst kartoflerne ru', 'rør', 0, 3, 'Hæld olien over kartoflerne, læg låg på, og ryst gryden hårdt 10 gange.', 'De er dækket af et lag mos og ser forkerte ud.', 'Jo mere ru de er, jo mere skorpe får de. Det skal se forkert ud nu for at blive rigtigt bagefter.', 'Er de glatte, så ryst hårdere.'])), TAG('ryst', P(['Bag kartoflerne længe', 'ovn', 8, 50, 'Bred kartoflerne ud med luft imellem, og bag dem ved 230 °C i 45 minutter. Vend dem, når de slipper pladen, efter cirka 20.', 'De er mørkegyldne og klirrer, når du ryster pladen.', 'De slipper selv, når skorpen er dannet. Vender du før, bliver skorpen på pladen.', 'Er de blege, så giv dem 8 minutter mere.']))] },
    { h: 'Pudret med majsstivelse', t: [koegNat(900), smagsolie(90), TAG('kart olie', GIV('ryst', ['Ryst kartoflerne med stivelse', 'rør', 0, 4, 'Drys [majsstivelse@1.5spsk] over kartoflerne, hæld olien på, og ryst gryden hårdt 10 gange.', 'De er dækket af en tyk, mat hinde.', 'Stivelsen suger det sidste vand fra overfladen og bliver til en ekstra skal.', 'Er der tørt mel tilbage, så ryst med 1 spsk olie mere.'])), TAG('ryst', P(['Bag kartoflerne på varm plade', 'ovn', 8, 50, 'Hæld kartoflerne på en plade, der har været med i ovnen, og bag dem ved 230 °C i 45 minutter. Vend dem efter cirka 20.', 'De er mørkegyldne og klirrer, når du ryster pladen.', 'Den varme plade begynder at stege bunden med det samme. Så hænger de heller ikke fast.', 'Er de blege, så giv dem 8 minutter mere.']))] },
    { h: 'Lagt i lag, presset natten over og stegt', t: [F(P(['Læg kartoflerne i lag, og bag dem', 'ovn', 5, 110, 'Høvl [kartoffel@900g] i 2 mm skiver, og vend dem med [fløde@150ml+smør@50g], smeltet, og [salt@1.5tsk]. Læg dem tæt i en lille form med bagepapir. Dæk med folie, og bag ved 170 °C i 90 minutter.', 'En kniv går igennem uden modstand.', 'Skiverne må ikke skylles. Stivelsen er den lim, der holder lagene sammen.', 'Er de stadig faste, så giv dem 15 minutter mere.'])), F(['Pres kartoflerne natten over', 'køl', 0, 4, 'Læg bagepapir på toppen, sæt en form med noget tungt i ovenpå, og stil det hele på køl natten over.', 'Næste dag er den fast og kan løftes ud i ét stykke.', 'Vægten presser luften ud mellem lagene, så de hænger sammen, når du skærer.', 'Falder den fra hinanden, så var der for lidt vægt. Steg den som røsti.']), GIV('olie kart', STRAKS(['Steg stykkerne på alle sider', 'pande', 7, 14, 'Skær blokken i seks aflange stykker. Steg dem i [rapsolie@3spsk+rosmarin@3g+hvidløg@2fed] i 3 minutter på hver side. Tag hvidløget op, når det er gyldent.', 'Man kan se hvert lag, og kanten er sprød.', 'Kold og fast kartoffel holder formen på panden. Varmen gør kanten sprød og midten blød som mos.', 'Falder de fra hinanden, så var panden ikke varm nok.']))] }]],
  ['Salt', [
    { h: 'Peber og det sprøde hvidløg', t: [['Mål salt og peber op', 'rør', 0, 1, 'Bland [salt@0.5tsk+peber@0.25tsk] i en lille skål.', 'Det er klar, når kartoflerne kommer ud.', 'Salt hænger kun fast, mens de er varme og blanke af olie.', 'Er de blevet kolde, så dryp lidt olie på først.']] },
    { h: 'Salt gnedet med citronskal', t: [['Gnid et citronsalt', 'rør', 0, 3, 'Gnid [flagesalt@1tsk] med revet skal af [citron@0.5stk] og [peber@0.25tsk] mellem fingrene.', 'Saltet er gult, og det dufter i hele køkkenet.', 'Olien i skallen sætter sig på saltet. Så får du duft af citron uden vand, og skorpen forbliver sprød.', 'Klumper det, så lad det tørre på en tallerken.']] }, 1]],
  ['Dip', [
    { h: 'Uden dip', t: [] },
    { h: 'Hvidløgscreme', t: [['Rør en hvidløgscreme', 'rør', 0, 4, 'Rør [mayonnaise@60g+græsk yoghurt@60g+hvidløg@0.5fed], revet, med [citron@0.25stk:citronsaft] og [salt@0.13tsk].', 'Den er glat og bliver stående på skeen.', 'Yoghurt gør mayonnaisen lettere og friskere.', 'Er hvidløget skarpt, så lad den stå i 10 minutter.']] },
    { h: 'Cremefraiche med purløg og kapers', t: [['Rør en kold creme', 'rør', 0, 5, 'Rør [cremefraiche@120g] med [purløg@8g+kapers@1spsk], hakket, og [citron@0.25stk:citronsaft].', 'Den er tyk og prikket af grønt.', 'Kartoflerne er fede og sprøde. Cremen skal være kold, sur og salt.', 'Er den for salt, så rør 1 spsk cremefraiche mere i.']] }]]],
  an: [TAG('olie', ['Vend, og server straks', 'anret', 0, 2, 'Vend de varme kartofler med salt, peber og det sprøde hvidløg.', 'De er blanke og knaser, når de falder i skålen.', 'Dæk dem aldrig til. Så damper de og bliver bløde.', 'Er de blevet bløde, så giv dem 5 minutter i ovnen.']),
    ['Drys, og server med creme', 'anret', 0, 2, 'Drys citronsaltet over de varme kartofler, og server cremen ved siden af.', 'Saltet ligger som flager på skorpen.', 'Citronsalt til sidst giver duft med det samme, når fadet kommer på bordet.', 'Er de blevet bløde, så giv dem 5 minutter i ovnen.'],
    ['Stil stykkerne med lagene opad', 'anret', 0, 3, 'Følg tegningen. Stil stykkerne på højkant, så man ser lagene, og sæt en lille klat creme ved siden af.', 'Lagene er synlige, og kanten er blank.', 'Lagene er det, du brugte tid på. På højkant kan alle se dem.', 'Vælter de, så skær bunden lige.']],
  pl: [[['kartofler', 98, 100, 0, 1.1, 'Ovnkartofler', 'Ske', 'I en løs bunke.'], ['kvist', 112, 88, 0, .7, 'Sprødt hvidløg og rosmarin', 'Fingre', 'Til sidst.']],
    [['kartofler', 90, 98, 0, 1.1, 'Ovnkartofler', 'Ske', 'I en løs bunke.'], ['dyppe', 142, 114, 0, .8, 'Hvidløgscreme', 'Ske', 'Ved siden af.'], ['krummer', 90, 92, 0, .7, 'Citronsalt', 'Fingre', 'Til sidst.']],
    [['firkant', 80, 100, 0, .7, 'Kartofler i lag', 'Paletkniv', 'På højkant.'], ['firkant', 112, 96, 0, .7, 'Kartofler i lag', 'Paletkniv', 'På højkant.'], ['klat', 134, 128, 0, .7, 'Kold creme', 'Teske', 'Ved siden af.'], ['krummer', 98, 88, 0, .6, 'Citronsalt', 'Fingre', 'Til sidst.']]]
});

/* ---------- Kartoffelmos ---------- */
loeft('mos', {
  t: ['Kartoffelmos med smør og varm mælk', 'Kartoffelmos med brunet smør og sprøde løg', 'Silkepuré med kartoffelskind og purløgsolie'],
  s: ['Blød, smørret og ren i smagen', 'Nøddeagtig og luftig med knas', 'Helt glat, blank og næsten flydende'],
  faar: ['En mos, der smager af kartoffel og smør.', 'Samme arbejde, men en langt dybere smag.', 'Den puré, der får folk til at spørge til opskriften.'],
  oever: ['At dampe kartofler tørre.', 'At brune smør og presse kartofler.', 'At sigte en puré og styre konsistensen.'],
  koster: ['En gryde og en kartoffelmoser.', 'En kartoffelpresser og en lille gryde.', 'En finmasket si og stærke arme.'],
  foer: 'Kan stå varm i en skål over vandbad i en time med bagepapir på overfladen.',
  st: [['Sej', 'Den blev rørt for meget. Vend smør i, og rør ikke mere.'], ['Tung', 'Mere varm mælk.'], ['Flad', 'Salt, før du kommer mere smør i.']],
  dele: [
  ['Mos', B.MOS(800)],
  ['Top', [
    { h: 'Purløg', t: [['Klip purløget', 'skær', 0, 2, 'Klip [purløg@6g] i små ringe med en saks, og læg det klar.', 'Ringene er tørre og hele.', 'En skarp saks klipper rent. En sløv kniv maser purløget, så det bliver vådt og bittert.', 'Er det vådt, så dup det med køkkenrulle.']] },
    { h: 'Sprøde skalotteløg', t: [B.sproedSkalot(80)] },
    { h: 'Sprødt kartoffelskind og purløgsolie', t: [P(['Bag skrællerne sprøde', 'ovn', 7, 17, 'Skyl en håndfuld kartoffelskræller, tør dem helt, og vend dem med [rapsolie@1spsk+salt@0.25tsk]. Bag dem ved 200 °C i 14 minutter.', 'De er mørkegyldne og stive.', 'Skrællen smager mere af kartoffel end midten. Brug kun pæne skræller uden grønne pletter.', 'Er de seje, så giv dem 3 minutter mere.']), groenOlie('purløg', 20)] }]]],
  an: [['Server mosen blød', 'anret', 0, 1, 'Kom mosen i en varm skål, lav en fordybning med en ske, læg [smør@10g] i, og drys purløg over.', 'Smørret smelter og bliver til en lille sø.', 'Mos bliver tungere, jo koldere den er. Varm skålen med kogende vand først.', 'Er den blevet stiv, så rør 2 spsk varm mælk i.'],
    ['Løg på toppen', 'anret', 0, 1, 'Kom mosen i en varm skål, og læg de sprøde løg på lige før servering.', 'Løgene ligger tørre på toppen.', 'Damp gør løgene bløde på få minutter. Vent til alle sidder ned.', 'Er mosen blevet stiv, så rør 2 spsk varm mælk i.'],
    ['Fordel puréen på tallerkenen', 'anret', 0, 2, 'Følg tegningen. Læg en stor ske puré på en varm tallerken, tryk en fordybning, hæld olie i, og stik kartoffelskind ned i kanten.', 'Puréen flyder en lille smule ud og er blank.', 'Den skal være så blød, at den lige netop bliver liggende. Det er tegnet på en god puré.', 'Er den for stiv, så rør varm mælk i, en skefuld ad gangen.']],
  pl: [[['mos', 98, 100, 0, 1.3, 'Kartoffelmos', 'Ske', 'Med en fordybning.'], ['kod', 98, 98, 0, .3, 'Smør', 'Kniv', 'I fordybningen.'], ['krummer', 98, 92, 0, .7, 'Purløg', 'Fingre', 'Til sidst.']],
    [['mos', 98, 100, 0, 1.3, 'Mos med brunet smør', 'Ske', 'Med en fordybning.'], ['ringe', 98, 92, 0, 1, 'Sprøde løg', 'Fingre', 'Til sidst.']],
    [['pure', 98, 102, 0, 1.4, 'Silkepuré', 'Bagsiden af en ske', 'Bredt ud.'], ['soe', 98, 100, 0, .3, 'Purløgsolie', 'Teske', 'I fordybningen.'], ['flager', 112, 82, 0, .9, 'Sprødt kartoffelskind', 'Fingre', 'Stukket ned i kanten.']]]
});

/* ---------- Glaserede gulerødder ---------- */
loeft('glaserede', {
  t: ['Smørglaserede gulerødder', 'Glaserede gulerødder med hasselnød og kold yoghurt', 'Hele gulerødder glaseret i æblejuice med gulerodscreme'],
  s: ['Blanke og søde, friske af citron', 'Varmt, sødt og blankt mod koldt og syrligt', 'Dyb sødme, blank glasur og grøn olie'],
  faar: ['En klassisk fransk teknik på én pande.', 'Et tilbehør, der er en ret i sig selv.', 'Gulerod på to måder på samme tallerken.'],
  oever: ['At koge væske ind til glasur.', 'At sætte varmt mod koldt.', 'At koge ind og blende samme råvare.'],
  koster: ['En bred pande.', 'En skål og en håndfuld nødder.', 'En gryde mere og en stavblender.'],
  foer: 'Skræl og skær dem om formiddagen, og læg dem i koldt vand. Glasér dem til sidst.',
  st: [['For sød', 'Citron og salt.'], ['Fedtet', 'Glasuren skilte. En skefuld vand og ryst.'], ['Hårde', 'Lidt mere vand og låg på.']],
  dele: [
  ['Gulerødder', [
    { h: 'Skrå stykker glaseret i smør', t: [['Kog gulerødderne i smør og vand', 'pande', 6, 10, 'Læg [gulerod@400g], i skrå stykker på 1 cm, i en bred pande med [smør@25g+honning@2tsk+salt@0.5tsk+vand@150ml+timian@2g]. Kog dem under låg i 8 minutter.', 'De er næsten møre, og der er lidt væske tilbage.', 'De skal ligge i ét lag. Ligger de oven på hinanden, bliver de uens.', 'Er vandet kogt væk for tidligt, så kom 3 spsk mere i.'], ['Glasér gulerødderne', 'pande', 7, 5, 'Tag låget af, og kog resten af væsken væk i 4 minutter. Ryst panden, og smag til med [citron@0.25stk:citronsaft].', 'De er blanke hele vejen rundt, og panden syder.', 'Vandet er væk, og smør, honning og gulerodssaft er blevet til en glasur.', 'Skiller smørret, så kom 1 spsk vand i, og ryst.']] },
    { h: 'Brunet først og så glaseret', t: [['Brun snitfladen', 'pande', 7, 6, 'Halvér [gulerod@400g] på langs, og steg dem med snitfladen ned i [smør@15g+rapsolie@1tsk] i 5 minutter uden at røre dem.', 'Snitfladen er mørkebrun.', 'Farven giver en smag af karamel, som vand alene ikke kan give.', 'Bliver smørret mørkt, så skru ned og fortsæt.'], ['Kog, og glasér', 'pande', 6, 13, 'Kom [smør@15g+honning@2tsk+salt@0.5tsk+vand@150ml+spidskommen@0.25tsk] ved, læg låg på i 7 minutter, og kog væsken væk uden låg i 4 minutter. Rør [citron@0.25stk:citronsaft] i.', 'De er blanke og møre med lidt bid.', 'Først farve, så vand. Omvendt når de aldrig at blive brune.', 'Skiller smørret, så kom 1 spsk vand i, og ryst.']] },
    { h: 'Hele, glaseret i æblejuice', t: [['Kog gulerødderne i æblejuice', 'pande', 6, 22, 'Læg [gulerod@350g], tynde og hele, i en bred pande med [æblejuice@250ml+smør@25g+salt@0.5tsk+timian@3g+stjerneanis@1stk]. Kog dem under låg i 10 minutter og uden låg i 9 minutter. Øs væsken over til sidst.', 'Væsken er blevet til en mørk sirup, og de er helt blanke.', 'Æblejuicen har både sødme og syre. Kogt ind bliver den til en glasur, der ikke er kvalm.', 'Er de møre før glasuren er klar, så tag dem op, og kog den færdig alene.']] }]],
  ['Til', [
    { h: 'Som de er', t: [] },
    { h: 'Kold yoghurt og ristede hasselnødder', t: [B.noedder('hasselnødder', 25), ['Rør yoghurten', 'rør', 0, 2, 'Rør [græsk yoghurt@120g] med [citron@0.25stk:citronsaft+salt@0.13tsk].', 'Den er glat og syrlig.', 'Kold yoghurt under varme, søde rødder. Det er kontrasten, der gør det til en ret.', 'Er den løs, så hæld væden fra først.']] },
    { h: 'Gulerodscreme og grøn olie', t: [['Kog og blend en gulerodscreme', 'gryde', 5, 21, 'Kog [gulerod@200g] i tynde skiver med [smør@25g+vand@150ml+salt@0.25tsk] under låg i 15 minutter. Blend i 3 minutter med [citron@0.25stk:citronsaft].', 'Cremen er helt glat og holder en streg.', 'Tynde skiver bliver møre hurtigt, og så beholder de den friske smag.', 'Er den for tyk, så blend 1 spsk vand i.'], groenOlie('dild', 20)] }]]],
  an: [['Server gulerødderne blanke', 'anret', 0, 1, 'Læg gulerødderne på et varmt fad med al glasuren over.', 'De skinner under lampen.', 'Glasuren stivner, når den bliver kold. Et varmt fad hjælper.', 'Er de blevet matte, så varm dem med 1 spsk vand.'],
    ['Yoghurt nederst', 'anret', 0, 2, 'Smør yoghurten ud, læg gulerødderne på, og drys nødder over.', 'Glasuren løber ud i yoghurten.', 'Koldt og varmt i samme mundfuld. Læg yoghurten nederst, så nødderne holder sig sprøde.', 'Er glasuren stiv, så varm den med 1 spsk vand.'],
    ['Læg gulerødderne side om side', 'anret', 0, 3, 'Følg tegningen. Træk en bue af gulerodscreme, læg de hele gulerødder på langs, og dryp med grøn olie.', 'Alle spidser peger samme vej.', 'Når alt vender ens, ser det roligt ud. Det koster ingenting.', 'Ruller de, så skær en flad side på undersiden.']],
  pl: [[['skiver', 98, 100, 0, 1.1, 'Glaserede gulerødder', 'Ske', 'I en bunke.'], ['kvist', 112, 88, 0, .7, 'Timian', 'Fingre', 'Til sidst.']],
    [['pure', 96, 102, 0, 1.3, 'Kold yoghurt', 'Bagsiden af en ske', 'Nederst.'], ['gulerod', 98, 98, 0, 1.1, 'Glaserede gulerødder', 'Tang', 'På yoghurten.'], ['krummer', 104, 94, 0, .9, 'Hasselnødder', 'Fingre', 'Til sidst.']],
    [['pure', 90, 102, 0, 1.4, 'Gulerodscreme', 'Bagsiden af en ske', 'I en bue.'], ['gulerod', 104, 98, 0, 1.1, 'Hele gulerødder', 'Tang', 'Side om side.'], ['prikker', 98, 136, 0, .8, 'Dildolie', 'Teske', 'I dråber.']]]
});

/* ---------- Ristet blomkål ---------- */
loeft('blomkaal', {
  t: ['Mørkristet blomkål med tahin', 'Blomkål i tykke skiver med brændt citron og mandler', 'Helt blomkålshoved lakeret med brunet smør og miso'],
  s: ['Næsten brændt, med cremet tahin', 'Mørk skorpe, blød midte og sød syre', 'Saftigt indeni, mørkt og blankt udenpå'],
  faar: ['En kål, der smager af nødder.', 'Mere skorpe på hver bid.', 'En grøntsag, der kan være aftenens hovedret.'],
  oever: ['At turde give den nok varme.', 'At skære og vende store skiver.', 'At dampe, bage og lakere i ét stræk.'],
  koster: ['En bageplade.', 'En pande til mandler og citron.', 'Næsten ingen arbejde, men lang tid i ovnen.'],
  foer: 'Saucen holder sig tre dage på køl. Pisk lidt koldt vand i, før du bruger den.',
  st: [['Bitter', 'Mere citron og et nip sukker.'], ['Blød', 'Der var for meget på pladen.'], ['Tør', 'Mere sauce.']],
  dele: [
  ['Blomkål', [
    { h: 'Buketter ristet på varm plade', t: [P(['Rist buketterne hårdt', 'ovn', 9, 31, 'Stil en bageplade i ovnen, mens den varmer. Vend [blomkål@700g] i store buketter med [olivenolie@4spsk+salt@1tsk+spidskommen@1tsk]. Rist dem nederst i ovnen ved 230 °C i 30 minutter med snitfladen ned.', 'Snitfladen er mørkebrun, og kanten er næsten sort.', 'Blomkål skal længere, end du tror. De mørke kanter smager af nødder.', 'Er de blege, så giv dem 5 minutter mere.'])] },
    { h: 'Tykke skiver ristet på begge sider', t: [P(['Rist tykke skiver', 'ovn', 9, 34, 'Stil en bageplade i ovnen, mens den varmer. Skær [blomkål@800g] i skiver på 2 cm gennem stokken, og pensl dem med [olivenolie@5spsk+salt@1tsk+røget paprika@0.5tsk]. Rist dem ved 230 °C i 30 minutter, og vend dem efter 18.', 'Begge sider er mørkebrune, og stokken er mør.', 'Flade snit giver kontakt med pladen over det hele. Det er kontakten, der giver smag.', 'Falder de fra hinanden, så rist stykkerne alligevel. De er lige så gode.'])] },
    { h: 'Helt hoved, dampet og lakeret', t: [P(['Bag hovedet dækket', 'ovn', 7, 42, 'Stil [blomkål@800g], hel og med de små blade, i et fad med [vand@100ml+salt@1tsk]. Dæk helt med folie, og bag ved 200 °C i 40 minutter.', 'En kniv går ind i stokken med lidt modstand.', 'Dampen under folien gør den mør hele vejen ind, før den får farve.', 'Er stokken hård, så giv den 10 minutter mere.']), GIV('lak', ['Rør en lak', 'gryde', 5, 8, 'Brun [smør@40g] i 5 minutter, tag gryden af, og rør [miso@1spsk+honning@1tsk+æblecidereddike@1tsk] i.', 'Den er mørk, blank og let klumpet.', 'Miso og brunet smør giver salt og dybde. Honningen får den til at brune.', 'Skiller den, så gør det ikke noget. Rør, før du pensler.']), TAG('lak', P(['Lakér, og brun blomkålen', 'ovn', 7, 27, 'Tag folien af, pensl hovedet med det meste af lakken, og bag det ved 200 °C i 25 minutter. Pensl én gang undervejs.', 'Den er mørkebrun og blank på toppen.', 'Nu er overfladen tør nok til at brune. Lakken sætter sig i alle hulrum.', 'Bliver den for mørk, så læg folie løst over.']))] }]],
  ['Sauce', [
    { h: 'Tahin og citron', t: [['Pisk tahinsaucen', 'pisk', 0, 5, 'Pisk [tahin@3spsk+citron@0.75stk:citronsaft+salt@0.25tsk]. Den bliver tyk først. Pisk så [vand@60ml:iskoldt vand] i lidt efter lidt.', 'Den er lys og løber langsomt fra skeen.', 'Tahin stivner, når den møder lidt væske, og løsner sig igen, når den får mere. Bliv ved.', 'Er den tynd, så pisk 1 tsk tahin mere i.']] },
    { h: 'Tahin og brændt citron', t: [['Brænd citronen', 'pande', 8, 6, 'Halvér [citron@1stk], og læg den med snitfladen ned på en tør, varm pande i 4 minutter.', 'Snitfladen er næsten sort.', 'Varmen gør saften sødere og giver den en smag af karamel.', 'Klistrer den, så lad den sidde. Den slipper selv.'], ['Pisk tahinsaucen', 'pisk', 0, 5, 'Pisk [tahin@3spsk+salt@0.25tsk+hvidløg@0.5fed], revet, med saften fra den ene halve citron. Pisk så [vand@60ml:iskoldt vand] i lidt efter lidt.', 'Den er lys og løber langsomt fra skeen.', 'Tahin stivner, når den møder lidt væske, og løsner sig igen, når den får mere. Bliv ved.', 'Er den tynd, så pisk 1 tsk tahin mere i.']] },
    { h: 'Varm blomkålscreme', t: [['Kog og blend en creme', 'gryde', 5, 20, 'Kog [blomkål@200g] i tynde skiver med [fløde@100ml+vand@100ml+salt@0.5tsk] under låg i 14 minutter. Blend i 3 minutter.', 'Cremen er helt glat og blank.', 'Når du blender længe, bliver fibrene så små, at tungen ikke kan mærke dem.', 'Er den tynd, så kog den ind i 2 minutter.']] }]],
  ['Top', [
    { h: 'Granatæble og persille', t: [['Gør toppen klar', 'skær', 0, 3, 'Hak [persille@10g] groft, og bland den med [granatæblekerner@50g].', 'Rødt og grønt i lige store dele.', 'Syre og friskhed holder igen på det mørke og fede.', 'Er persillen våd, så tør den først.']] },
    { h: 'Mandler stegt i olie med chili', t: [['Steg mandlerne', 'pande', 5, 6, 'Steg [mandler@30g], groft hakkede, i [olivenolie@2spsk] i 4 minutter. Tag panden af, og rør [chiliflager@0.25tsk+persille@8g] i.', 'De er gyldne og duftende.', 'Olien fra panden er en sauce i sig selv. Den skal med over kålen.', 'Er de mørke, så begynd igen. De bliver bitre.']] },
    { h: 'Rå blomkål høvlet i eddike', t: [['Høvl rå blomkål', 'skær', 0, 5, 'Høvl [blomkål@80g] papirtyndt, og vend det med [æblecidereddike@1tsk+olivenolie@1tsk+salt@0.13tsk+purløg@5g].', 'Flagerne er gennemsigtige og sprøde.', 'Rå blomkål smager af radise og nød. Det er den friske modvægt til den mørke.', 'Smuldrer den, så brug det hele som drys.']] }]]],
  an: [['Hæld saucen over', 'anret', 0, 2, 'Læg kålen på et fad, hæld halvdelen af saucen over, og drys med toppen.', 'Man kan stadig se de mørke kanter.', 'Dæk ikke det hele. De sprøde kanter skal ikke drukne.', 'Er saucen blevet tyk, så rør 1 spsk vand i.'],
    ['Sauce nederst', 'anret', 0, 2, 'Smør saucen ud, læg skiverne på, hæld mandler og olie over, og læg den anden halve citron ved siden af.', 'Skorpen vender opad og er tør.', 'Med saucen nederst bliver skorpen ved med at være sprød.', 'Er saucen blevet tyk, så rør 1 spsk vand i.'],
    ['Skær blomkålen ved bordet', 'anret', 0, 4, 'Følg tegningen. Læg creme i bunden, stil hovedet på, og hæld resten af lakken over. Skær det i både ved bordet, og læg de rå flager på.', 'Den er mørk udenpå og hvid indeni.', 'Et helt hoved på bordet gør mere indtryk end buketter i et fad.', 'Vælter det, så skær bunden lige.']],
  pl: [[['buketter', 98, 100, 0, 1.3, 'Ristet blomkål', 'Tang', 'I en bunke.'], ['sauce', 98, 112, 0, .8, 'Tahinsauce', 'Ske', 'Over halvdelen.'], ['krummer', 98, 92, 0, 1, 'Granatæble og persille', 'Fingre', 'Til sidst.']],
    [['pure', 96, 102, 0, 1.4, 'Tahin med brændt citron', 'Bagsiden af en ske', 'Nederst.'], ['boef', 98, 98, 0, 1.1, 'Blomkål i skive', 'Paletkniv', 'På saucen.'], ['krummer', 98, 92, 0, 1, 'Mandler og persille', 'Ske', 'Over.']],
    [['soe', 98, 104, 0, .7, 'Blomkålscreme', 'Ske', 'Nederst.'], ['buketter', 98, 98, 0, 1.2, 'Helt, lakeret hoved', 'To paletter', 'I midten.'], ['flager', 112, 82, 0, .8, 'Rå blomkål', 'Fingre', 'Til sidst.']]]
});

/* ---------- Grønne bønner ---------- */
const blanch = (g) => P(['Kog bønnerne grønne', 'kog', 9, 9, `Kog [grønne bønner@${g}g] i 2 liter vand med [salt@2tsk] i 3½ minut. Læg dem straks i iskoldt vand, og tør dem.`, 'De er klart grønne og knækker med et smæld.', 'Meget vand kommer hurtigt i kog igen. Kort tid og kulde bagefter holder farven.', 'Er de grå, så fik de for længe. De smager stadig godt.']);
loeft('boenner', {
  t: ['Grønne bønner med brunet smør og mandler', 'Stegte bønner med ansjossmør og sprøde krummer', 'Bønner i smørsauce med mandelcreme og syltet løg'],
  s: ['Sprøde og grønne med ristet nød', 'Brændte pletter, salt og knas', 'Blank sauce, silkecreme og frisk syre'],
  faar: ['Den klassiske franske måde.', 'Bønner med langt mere kraft.', 'Bønner som en lille ret for sig.'],
  oever: ['At koge grønt, så det forbliver grønt.', 'At stege grønt hårdt og kort.', 'At samle smør og fond til en sauce.'],
  koster: ['En gryde og en pande.', 'En ekstra håndfuld krummer.', 'En stavblender og lidt mere timing.'],
  foer: 'Kog og køl bønnerne om morgenen. Varm dem i smørret, lige før I skal spise.',
  st: [['Flad', 'Citron og flagesalt.'], ['Grå', 'De kogte for længe.'], ['Fedtet', 'Et par dråber citron mere.']],
  dele: [
  ['Bønner', [
    { h: 'Blancheret og kølet', t: [blanch(300)] },
    { h: 'Blancheret og stegt på glohed pande', t: [blanch(300), ['Steg bønnerne i pletter', 'pande', 9, 4, 'Steg bønnerne i [rapsolie@1spsk] på en meget varm pande i 3 minutter, og ryst kun to gange.', 'De har mørke pletter og er stadig faste.', 'De er allerede kogt. Nu handler det kun om at give dem en smag af grill.', 'Damper det, så var de våde. Tør dem, og prøv igen.']] }, 0]],
  ['Smør', [
    { h: 'Brunet smør med mandler', t: [GIV('smoer', ['Brun smør og mandler', 'pande', 5, 8, 'Brun [smør@35g+mandler@30g], i flager eller hakkede, i 5 minutter. Kom [skalotteløg@30g], fint hakket, i det sidste minut, og tag panden af.', 'Smør og mandler er lige gyldne og dufter ens.', 'Mandler og smør bruner ved næsten samme varme. Så er de færdige på samme tid.', 'Bliver det for mørkt, så hæld det straks i en kold skål.'])] },
    { h: 'Smør med ansjos og hvidløg', t: [GIV('smoer', ['Smelt ansjoserne', 'pande', 4, 6, 'Smelt [smør@35g] med [ansjos@4stk+hvidløg@1fed], i tynde skiver, og [chiliflager@0.13tsk] i 4 minutter, og rør, til fisken er væk.', 'Ansjoserne er smeltet, og hvidløget er lyst.', 'Ansjos smager af salt og umami og ikke af fisk, når den er smeltet i smør.', 'Er hvidløget brunt, så begynd igen.'])] },
    { h: 'Blank sauce af fond og smør', t: [GIV('smoer', ['Rør en smørsauce', 'gryde', 5, 10, 'Kog [grøntsagsfond@150ml+skalotteløg@30g], fint hakket, ind i 7 minutter, til der er 3 spsk tilbage. Tag gryden af, og pisk [smør@40g:koldt smør] i, et stykke ad gangen.', 'Saucen er blank og cremet.', 'Koldt smør i tern bliver bundet i væsken. Smelter det for hurtigt, skiller saucen.', 'Skiller den, så pisk 1 spsk koldt vand i.'])] }]],
  ['Top', [
    { h: 'Citron', t: [] },
    { h: 'Sprøde brødkrummer', t: [B.krummer(30)] },
    { h: 'Mandelcreme og syltet skalotteløg', t: [['Sylt løgringe', 'hvil', 0, 17, 'Skær [skalotteløg@40g] i tynde ringe, og vend dem med [rødvinseddike@1.5spsk+sukker@1tsk+salt@0.13tsk]. Lad dem trække i 15 minutter.', 'Ringene er lyserøde og bløde.', 'Det syrlige løg erstatter citronen og giver mere bid.', 'Er de skarpe, så giv dem 10 minutter mere.'], ['Blend en mandelcreme', 'blend', 0, 6, 'Blend [mandler@60g], uden skind, med [vand@90ml+olivenolie@1spsk+citron@0.25stk:citronsaft+salt@0.25tsk] i 4 minutter.', 'Den er hvid og næsten glat.', 'Mandler blendet med vand bliver til en creme helt uden fløde.', 'Er den grynet, så blend 1 spsk vand mere i.']] }]]],
  an: [TAG('smoer', ['Vend bønnerne varme', 'pande', 6, 3, 'Vend bønnerne i smørret i 2 minutter, og smag til med [citron@0.33stk:citronsaft] og et nip salt.', 'Bønnerne er gennemvarme og blanke.', 'Citronen skal i til allersidst. Syre gør det grønne gråt på få minutter.', 'Er de tørre, så kom 1 spsk vand i, og ryst.']),
    TAG('smoer', ['Vend bønnerne, og drys', 'pande', 6, 3, 'Vend bønnerne i smørret i 1 minut, smag til med [citron@0.33stk:citronsaft], og drys krummerne over på fadet.', 'Krummerne ligger tørre på toppen.', 'Salt, syre og knas på noget grønt. Det virker også til broccoli.', 'Er krummerne bløde, så kom de for tidligt på.']),
    TAG('smoer', ['Creme, bønner, løg', 'anret', 0, 4, 'Følg tegningen. Varm bønnerne i saucen, læg dem samlet på mandelcremen, og læg løgringe på toppen.', 'Bønnerne ligger samme vej, og saucen er blank.', 'Læg dem ens, som strå i et bundt. Så ser et enkelt tilbehør ud, som om det er tænkt.', 'Skiller saucen, så rør 1 spsk koldt vand i.'])],
  pl: [[['staenger', 98, 100, 0, 1.1, 'Grønne bønner', 'Tang', 'I et bundt.'], ['krummer', 98, 94, 0, 1, 'Mandler og brunet smør', 'Ske', 'Over.']],
    [['staenger', 98, 100, 0, 1.1, 'Stegte bønner', 'Tang', 'I et bundt.'], ['krummer', 98, 92, 0, 1.2, 'Sprøde krummer', 'Fingre', 'Til sidst.']],
    [['pure', 92, 102, 0, 1.3, 'Mandelcreme', 'Bagsiden af en ske', 'Nederst.'], ['staenger', 102, 98, 0, 1, 'Bønner i smørsauce', 'Tang', 'Samme vej.'], ['ringe', 106, 90, 0, .8, 'Syltet skalotteløg', 'Fingre', 'Øverst.']]]
});
})();
