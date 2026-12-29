/* Løftede retter, hold 12: dressinger, olier og fonder. Formatet står i niveau.js, de fælles trin i byggesten.js */
(() => {
const RAAT = 'Indeholder rå æggeblomme. Brug pasteuriseret æggeblomme til gravide, små børn, ældre og svækkede.';
const KOLD = 'Hvidløg i olie må aldrig stå ved stuetemperatur. Uden ilt kan bakterien bag botulisme vokse, og det hverken lugtes eller smages.';

loeft('vinaigrette', {
  t: ['Klassisk vinaigrette', 'Vinaigrette med syrede skalotteløg og to slags sennep', 'Vinaigrette på brunet smør og indkogt æble'],
  s: ['Skarp og blank, med syre og olie i balance', 'Små lyserøde løg i hver bid', 'Lun, nøddeagtig og sød af æble'],
  faar: ['Aldrig mere købt dressing.', 'En dressing med bid, der også passer til fisk og kød.', 'En dressing, der er blevet til en sauce.'],
  oever: ['Forholdet 3 til 1.', 'At syre løg og bygge smag i eddiken.', 'At koge ind og holde en lun emulsion samlet.'],
  koster: ['Et syltetøjsglas.', 'Et skalotteløg og lidt ventetid.', 'To små gryder.'],
  foer: 'Holder sig en uge på køl. Ryst den, før du bruger den.',
  st: [['Skarp', 'Lidt mere olie eller honning.'], ['Flad', 'Et nip salt, før du gør andet.'], ['Fedtet', 'En teske eddike mere.']],
  dele: [
  ['Syre', [
    { h: 'Eddike, salt og sennep', t: [['Opløs saltet i eddiken', 'rør', 0, 2, 'Rør [hvidvinseddike@2spsk+salt@0.5tsk] sammen i et minut, og rør så [sennep@1tsk+honning@1tsk] i.', 'Der er ingen korn, når du rører i bunden.', 'Salt kan ikke opløses i olie. Kommer det i til sidst, ligger det som sand i dressingen.', 'Er der stadig korn, så lad det stå i 2 minutter, og rør igen.']] },
    { h: 'Skalotteløg trukket i eddike', t: [P(['Syr løgene i eddike', 'hvil', 0, 17, 'Hak [skalotteløg@30g] meget fint. Rør det med [hvidvinseddike@2spsk+salt@0.5tsk], og lad det trække i 15 minutter.', 'Løgene er bløde, blanke og let lyserøde.', 'Syren tager det skarpe i løget, og løget giver sødme til eddiken. Begge dele bliver bedre.', 'Smager løget stadig råt, så giv det 10 minutter mere.']), ['Rør to slags sennep i', 'rør', 0, 2, 'Rør [sennep@1.5tsk+honning@1tsk+peber@0.13tsk] i eddiken med løgene.', 'Den er ensartet og lidt tyk.', 'Sennep er både smag og lim. Den holder olie og eddike sammen, så dressingen hænger på bladet.', 'Klumper sennepen, så tryk den ud mod kanten af skålen.']] },
    { h: 'Indkogt æble og æblecidereddike', t: [P(['Kog æblejuice ind', 'gryde', 6, 14, 'Kog [æblejuice@200ml] ind til ca. 2 spsk ved høj varme i 12 minutter.', 'Den er brun, blank og bobler tykt.', 'Vandet er væk, og kun sødme og syre er tilbage. Det smager af et helt æble på en teske.', 'Er den blevet til karamel, så rør 1 spsk vand i, mens den er varm.']), ['Gør siruppen syrlig', 'rør', 0, 2, 'Rør siruppen med [æblecidereddike@2spsk+sennep@1tsk+salt@0.5tsk].', 'Den er blank og smager næsten for surt.', 'Smørret kommer til at dæmpe syren. Derfor skal den være for skarp nu.', 'Er den for tyk, så rør 1 tsk varmt vand i.']] }]],
  ['Fedt', [
    { h: 'Olivenolie pisket i', t: [GIV('olie', ['Mål olien af', 'rør', 0, 1, 'Mål [olivenolie@6spsk] af i en lille kande med tud.', 'Kanden kan hælde i en tynd stråle.', 'Tre dele olie til én del syre er udgangspunktet. Sure salater kan bære mindre olie, og bitre kan bære mere.', 'Er olien bitter, så brug halvt rapsolie.'])] },
    { h: 'Olivenolie og lidt rapsolie', t: [GIV('olie', ['Bland to olier', 'rør', 0, 1, 'Bland [olivenolie@4spsk+rapsolie@2spsk] i en lille kande med tud.', 'Kanden kan hælde i en tynd stråle.', 'Rapsolien er mild og lader løgene komme frem. Ren olivenolie kan let blive bitter.', 'Har du kun én slags, så brug den.'])] },
    { h: 'Lunt, brunet smør', t: [GIV('olie', ['Brun smørret', 'gryde', 5, 8, 'Brun [smør@60g] i 3-4 minutter, til det dufter af nødder, og rør [rapsolie@2spsk] i.', 'Der er mørke korn i bunden, og skummet er faldet.', 'Olien holder smørret flydende, også når dressingen rammer et koldt blad.', 'Er kornene sorte, så begynd igen.'])] }]]],
  an: [TAG('olie', ['Pisk olien i, og smag til', 'pisk', 0, 3, 'Pisk olien i syren i en tynd stråle. Dyp et salatblad i, og smag til med [salt@0.13tsk].', 'Dressingen er tyk og skiller ikke, når den står et minut.', 'Smag på et blad og aldrig på en ske. På skeen er den altid for skarp, og på bladet er den lige rigtig.', 'Skiller den, så ryst den hårdt i et glas med låg.']),
    TAG('olie', ['Pisk olien i, og smag til', 'pisk', 0, 3, 'Pisk olien i syren i en tynd stråle. Dyp et salatblad i, og smag til med [salt@0.13tsk].', 'Løgene er fordelt og synker ikke til bunds.', 'Rør altid i den lige før brug. Løgene er tungere end olien.', 'Skiller den, så ryst den hårdt i et glas med låg.']),
    TAG('olie', ['Pisk smørret i, og brug den', 'pisk', 0, 3, 'Følg tegningen. Pisk det varme smør i siruppen i en tynd stråle, og smag til med [salt@0.13tsk]. Brug den lun.', 'Den er blank, brun og dækker en ske.', 'Lun stivner den ikke. Prøv den på bagt kål, sprøde rødder eller en kold pocheret fisk.', 'Skiller den, så pisk 1 tsk varmt vand i.'])],
  pl: [[['salatblad', 98, 100, 0, 1.2, 'Salatblade', 'Fingre', 'Tørre blade.'], ['prikker', 98, 122, 0, .8, 'Vinaigrette', 'Ske', 'Vendt i lige før.']],
    [['salatblad', 98, 100, 0, 1.2, 'Salatblade', 'Fingre', 'Tørre blade.'], ['ringe', 100, 100, 0, .7, 'Syrede løg', 'Teske', 'Fordelt.'], ['prikker', 98, 126, 0, .8, 'Vinaigrette', 'Ske', 'Vendt i lige før.']],
    [['baade', 90, 94, 0, 1.2, 'Bagt kål', 'Tang', 'I midten.'], ['soe', 122, 122, 0, .4, 'Lun vinaigrette', 'Ske', 'Over og rundt om.']]]
});

loeft('misodressing', {
  t: ['Miso- og ingefærdressing', 'Misodressing med ristet sesam og lime', 'Dressing på bagt miso, æble og ingefærsaft'],
  s: ['Salt, sød og fuld af ingefær', 'Nød og frisk syre oveni', 'Misoen er bagt mørk og smager af karamel'],
  faar: ['Fem minutter til en dressing, der kan løfte kål, ris og kylling.', 'Mere at tygge i og en friskere slutning.', 'En dyb smag, som gæsterne ikke kan gætte.'],
  oever: ['At balancere salt, sødt og surt.', 'At riste frø på det rigtige tidspunkt.', 'At bage en smagspasta for at gøre den dybere.'],
  koster: ['En skål.', 'En pande mere.', 'En bageplade mere.'],
  foer: 'Holder sig en uge på køl.',
  st: [['For salt', 'Mere syre og lidt vand.'], ['Tung', 'Lime eller riseddike.'], ['Tynd', 'En teske miso mere.']],
  dele: [
  ['Miso', [
    { h: 'Rørt glat med eddike', t: [['Rør misoen glat', 'pisk', 0, 4, 'Rør [miso@2spsk+riseddike@2spsk+honning@2tsk] helt glat, og riv [ingefær@8g] i.', 'Der er ingen klumper af miso tilbage.', 'Miso er sojabønner, der har gæret i måneder. Den giver salt, dybde og binding på én gang.', 'Er der klumper, så tryk dem ud med bagsiden af en ske.']] },
    { h: 'Med lime og ingefær', t: [['Rør misoen glat', 'pisk', 0, 5, 'Rør [miso@2spsk+riseddike@1spsk+lime@0.5stk:limesaft og revet skal+honning@2tsk] helt glat, og riv [ingefær@10g] i.', 'Der er ingen klumper, og den dufter af lime.', 'Lime er skarpere og mere levende end eddike. Skallen giver duften, og saften giver syren.', 'Er der klumper, så tryk dem ud med bagsiden af en ske.']] },
    { h: 'Bagt miso med æble', t: [P(['Bag misoen mørk', 'ovn', 6, 14, 'Smør [miso@2.5spsk] ud i et 2 mm tyndt lag på bagepapir, og bag den ved 180 °C i 11 minutter.', 'Den er mørkebrun, tør i kanten og dufter af karamel.', 'Sukker og protein i misoen bruner som en stegeskorpe. Det giver dybde uden mere salt.', 'Er den sort i kanten, så skær kanten fra. Den er bitter.']), ['Blend med æble', 'blend', 0, 5, 'Blend misoen med [æble@60g+riseddike@2spsk+vand@2spsk+ingefær@12g] og [honning@1tsk], og pres det gennem en si.', 'Den er helt glat og lysebrun.', 'Æblet giver sødme og syre på én gang og gør dressingen luftig.', 'Er den tyk, så rør 1 spsk vand i.']] }]],
  ['Olie', [
    { h: 'Sesamolie og rapsolie', t: [GIV('olie', ['Bland olierne', 'rør', 0, 1, 'Bland [sesamolie@2tsk+rapsolie@4spsk] i en lille kande.', 'Kanden kan hælde i en tynd stråle.', 'Ristet sesamolie er et krydderi og ikke en olie. Mere end dette overdøver misoen.', 'Dufter olien harsk, så drop den helt.'])] },
    { h: 'Med ristede sesamfrø', t: [GIV('olie', ['Rist sesamfrøene', 'pande', 4, 5, 'Rist [sesamfrø@1.5spsk] på en tør pande i 3 minutter, og knus halvdelen. Bland dem med [sesamolie@2tsk+rapsolie@4spsk].', 'De er gyldne, og de første popper.', 'Knuste frø giver smag, og hele frø giver bid. Du skal bruge begge dele.', 'Er de brune, så begynd igen. De bliver bitre på få sekunder.'])] }, 1]]],
  an: [TAG('olie', ['Pisk olien i', 'pisk', 0, 2, 'Pisk olien i misoen i en tynd stråle. Er den for tyk, så rør [vand@1spsk] i.', 'Den er blank og dækker en ske.', 'Salt mad skal smages til på det, den skal på. Kål kan bære mere end agurk.', 'Skiller den, så pisk 1 tsk varmt vand i.']),
    TAG('olie', ['Pisk olien i', 'pisk', 0, 2, 'Pisk olien i misoen i en tynd stråle, og rør [vand@1spsk] i.', 'Den er blank med små lyse prikker.', 'Vend den i salaten ti minutter før, hvis du bruger kål. Kål bliver bedre af at vente.', 'Skiller den, så pisk 1 tsk varmt vand i.']),
    TAG('olie', ['Pisk olien i', 'pisk', 0, 3, 'Følg tegningen. Pisk olien i misocremen i en tynd stråle, til den er tyk som cremefraiche.', 'Den er tyk nok til at blive stående på en tallerken.', 'Så tyk kan den ligge under maden i stedet for ovenpå. Det sprøde forbliver sprødt.', 'Er den tynd, så pisk 1 spsk olie mere i.'])],
  pl: [[['strimler', 98, 98, 0, 1.4, 'Kål i strimler', 'Tang', 'I en høj bunke.'], ['prikker', 98, 130, 0, .8, 'Misodressing', 'Ske', 'Vendt i.']],
    [['strimler', 98, 98, 0, 1.4, 'Kål i strimler', 'Tang', 'I en høj bunke.'], ['krummer', 98, 92, 0, .9, 'Sesamfrø', 'Fingre', 'Til sidst.'], ['prikker', 98, 130, 0, .8, 'Misodressing', 'Ske', 'Vendt i.']],
    [['pure', 90, 104, 0, 1.2, 'Creme af bagt miso', 'Bagsiden af en ske', 'Ét træk.'], ['buketter', 104, 96, 0, 1, 'Stegt broccoli', 'Tang', 'På cremen.'], ['krummer', 104, 88, 0, .8, 'Sesamfrø', 'Fingre', 'Til sidst.']]]
});

loeft('yoghurtdressing', {
  t: ['Yoghurtdressing med urter', 'Yoghurtdressing med bagt hvidløg og ristet spidskommen', 'Drænet yoghurt med grøn olie og citronskal'],
  s: ['Kølig og syrlig med mynte', 'Kold og rund, med varme fra spidskommen', 'Tyk som creme og grøn i kanten'],
  faar: ['Køling til alt, der er stærkt eller stegt.', 'Hvidløg uden det skarpe, som bliver siddende.', 'En creme, der kan bære en hel ret.'],
  oever: ['At salte og syrne yoghurt.', 'At bage hvidløg og riste krydderier.', 'At dræne yoghurt og lave grøn olie.'],
  koster: ['En skål.', 'Ovnen, gerne mens noget andet bager.', 'Yoghurten drænes dagen før.'],
  foer: 'Holder sig tre dage på køl. Rør urterne i samme dag.',
  st: [['Flad', 'Salt først, så citron.'], ['Skarp', 'Lidt honning eller mere yoghurt.'], ['Tynd', 'Lad yoghurten dryppe af.']],
  dele: [
  ['Yoghurt', [
    { h: 'Rørt med hvidløg og citron', t: [P(['Rør, og lad den hvile', 'hvil', 0, 14, 'Riv [hvidløg@1fed], og rør det med [græsk yoghurt@200g+citron@0.5stk:citronsaft og revet skal+salt@0.5tsk+olivenolie@1spsk]. Lad den hvile i 10 minutter.', 'Den er glat, blank og smager tydeligt af salt.', 'Hvidløg bliver stærkere, mens det står. Begynd forsigtigt, og smag igen efter hvilen.', 'Er den blevet for stærk, så rør mere yoghurt i.'])] },
    { h: 'Med bagt hvidløg', t: [P(['Bag hvidløg blødt', 'ovn', 7, 32, 'Pak [hvidløg@6fed], med skal, og [olivenolie@1spsk] i folie, og bag dem ved 190 °C i 30 minutter.', 'De er bløde som smør og gyldne.', 'Bagt er hvidløg sødt og rundt. Du kan bruge seks fed uden at fortryde.', 'Er de hårde, så giv dem 8 minutter mere.']), ['Rør hvidløget i', 'rør', 0, 4, 'Mos hvidløget, og rør det med [græsk yoghurt@200g+citron@0.5stk:citronsaft og revet skal+salt@0.5tsk].', 'Den er glat uden synlige stykker.', 'Varmt hvidløg blander sig lettere end koldt. Gør det, mens det er lunt.', 'Er der klumper, så pres dem gennem en si.']] },
    { h: 'Drænet natten over', t: [F(['Dræn yoghurten', 'si', 0, 4, 'Rør [græsk yoghurt@350g+salt@0.5tsk] sammen, hæld det i en si med et rent klæde, og stil den på køl over en skål natten over.', 'Om morgenen er der en deciliter klar væske i skålen.', 'Salt trækker vallen ud. Tilbage er en creme, der hedder labneh og kan stå selv.', 'Er den stadig blød, så klem klædet let.']), ['Pisk yoghurten blank', 'pisk', 0, 3, 'Pisk den drænede yoghurt med [citron@0.25stk:citronsaft og revet skal+olivenolie@1spsk].', 'Den er blank og holder toppe.', 'Lidt olie gør den silkeblød, og piskningen giver luft.', 'Er den for stiv, så rør lidt af væsken i igen.']] }]],
  ['Urter', [
    { h: 'Frisk mynte', t: [['Hak mynten til sidst', 'skær', 0, 2, 'Hak [mynte@8g] med en skarp kniv, og rør den i.', 'Bladene er grønne og ikke sorte i kanten.', 'En sløv kniv maser mynten, og så bliver den sort og bitter.', 'Er den blevet sort, så brug persille i stedet.']] },
    { h: 'Mynte og ristet spidskommen', t: [['Rist spidskommen', 'pande', 4, 5, 'Rist [spidskommen@0.5tsk] i 30 sekunder på en tør pande. Hak [mynte@6g+persille@6g], og rør det hele i.', 'Den dufter varmt og nøddeagtigt.', 'Varme vækker olierne i krydderiet. Meget af duften kommer først frem, når du rister det.', 'Ryger den, så begynd igen. Brændt spidskommen er bitter.']] },
    { h: 'Hurtig grøn olie', t: [['Blend en hurtig grøn olie', 'blend', 0, 7, 'Hæld kogende vand over [mynte@10g+persille@15g] i en si, skyl koldt, og klem helt tørt. Blend med [rapsolie@60ml+salt@0.13tsk] i 2 minutter, og si den.', 'Olien er knaldgrøn og klar.', 'Det kogende vand låser den grønne farve. Uden det er olien brun i morgen.', 'Er den uklar, så lad den stå, og hæld det klare fra.']] }]]],
  an: [['Smag til og server', 'smag', 0, 1, 'Smag til med [salt@0.13tsk] eller citron, og server den kold.', 'Den er kold, og smagen bliver hængende.', 'Kold mad smager svagere end lun. Smag derfor til, når den er kold.', 'Er den for syrlig, så rør 1 tsk olie i.'],
    ['Smag til og server', 'smag', 0, 1, 'Smag til med [salt@0.13tsk], og server den kold.', 'Den er kold, og krydderiet kommer til sidst.', 'Den passer til lam, falafel og bagte rødder. Det varme krydderi binder dem sammen.', 'Er den for tyk, så rør 1 spsk vand i.'],
    ['Smør yoghurten ud', 'anret', 0, 2, 'Følg tegningen. Smør yoghurten ud med bagsiden af en ske, så der er en fordybning. Hæld den grønne olie i, og drys med [flagesalt@0.25tsk].', 'Hvid creme med en blank, grøn sø.', 'Fordybningen holder på olien. Læg det varme ovenpå, så saften løber ned i cremen.', 'Løber olien ud, så lav kanten højere.']],
  pl: [[['klat', 98, 100, 0, 1.3, 'Yoghurtdressing', 'Ske', 'I en klat.'], ['blade', 98, 96, 0, .9, 'Mynte', 'Fingre', 'Til sidst.']],
    [['klat', 98, 100, 0, 1.3, 'Yoghurtdressing', 'Ske', 'I en klat.'], ['krummer', 98, 96, 0, .8, 'Spidskommen', 'Fingre', 'Et nip.'], ['blade', 104, 92, 0, .7, 'Urter', 'Fingre', 'Til sidst.']],
    [['pure', 90, 104, 0, 1.4, 'Drænet yoghurt', 'Bagsiden af en ske', 'Ét træk.'], ['olie', 98, 104, 0, 1, 'Grøn olie', 'Teske', 'I fordybningen.'], ['gulerod', 108, 92, 10, 1, 'Bagte rødder', 'Tang', 'Ovenpå.']]]
});

loeft('tahindressing', {
  t: ['Tahindressing', 'Tahindressing med honning og ristet spidskommen', 'Luftig tahinsauce med brændt citron og chiliolie'],
  s: ['Nøddeagtig og blød, med citron', 'Et varmt krydderi og en sød kant', 'Hvid som sne og let som skum'],
  faar: ['En cremet dressing helt uden mælk.', 'Mere dybde til bagt grønt og lam.', 'Den sauce, som gør en bagt blomkål til hovedret.'],
  oever: ['At piske forbi klumperne.', 'At krydre uden at skjule nødden.', 'At lave luft med isvand og brænde citron.'],
  koster: ['En skål.', 'En pande mere.', 'En stavblender og isterninger.'],
  foer: 'Holder sig fire dage på køl. Pisk lidt vand i igen.',
  st: [['Bitter', 'Mere salt og lidt honning.'], ['Tyk', 'Iskoldt vand, en skefuld ad gangen.'], ['Flad', 'Mere citron.']],
  dele: [
  ['Tahin', [
    { h: 'Pisket med koldt vand', t: [TAG('syre', ['Pisk forbi klumperne', 'pisk', 0, 5, 'Pisk [tahin@5spsk+salt@0.5tsk] med citron og hvidløg, til det stivner. Pisk [vand@5spsk:iskoldt vand] i, en spiseskefuld ad gangen.', 'Den bliver først grynet og så pludselig glat og lys.', 'Tahin er tørre frø i olie. Det første vand gør den til cement, og det næste gør den til creme. Bliv ved.', 'Er den stadig klumpet, så er der for lidt vand i.'])] }, 0,
    { h: 'Blendet luftig med isvand', t: [TAG('syre', ['Blend saucen hvid med is', 'blend', 0, 6, 'Blend [tahin@6spsk+salt@0.75tsk] med citron og hvidløg. Blend [vand@100ml:isvand] i lidt ad gangen, og fortsæt i 2 minutter.', 'Den er næsten hvid og falder i bløde bånd.', 'Kulden holder fedtet fast, mens luften piskes ind. Farven viser, hvor meget luft der er i.', 'Er den grå, så blend et minut mere.'])] }]],
  ['Syre og krydderi', [
    { h: 'Citron og hvidløg', t: [GIV('syre', ['Riv hvidløg i citron', 'rør', 0, 3, 'Riv [hvidløg@1fed] ned i saften af [citron@1stk], og lad det stå et øjeblik.', 'Hvidløget bliver mildt og lidt lyst.', 'Syren stopper det enzym, der gør revet hvidløg skarpt. Et øjeblik er nok.', 'Er det stadig skarpt, så si hvidløget fra.'])] },
    { h: 'Med honning og spidskommen', t: [GIV('syre', ['Rist, og rør krydderiet', 'pande', 4, 6, 'Rist [spidskommen@0.5tsk+røget paprika@0.25tsk] på en tør pande i 30 sekunder. Rør det med [citron@1stk:citronsaft+honning@2tsk+hvidløg@1fed], revet.', 'Den dufter varmt og er let orange.', 'Tahin er lidt bitter. Honning tager det bitre, uden at dressingen bliver sød.', 'Ryger krydderiet, så begynd igen.'])] },
    { h: 'Brændt citron og hurtig chiliolie', t: [GIV('syre', ['Brænd citronen', 'pande', 8, 6, 'Halvér [citron@1.25stk], og læg dem med snitfladen ned på en meget varm, tør pande i 4 minutter. Pres saften, og riv [hvidløg@1fed] i.', 'Snitfladen er sort i pletter, og saften er gylden.', 'Varmen giver citronen karamel og tager toppen af syren. Saften smager næsten af appelsin.', 'Sidder den fast, så vent et minut. Den slipper selv.']), ['Lun en rød olie', 'gryde', 2, 4, 'Varm [olivenolie@3spsk+paprika@0.5tsk+chiliflager@0.5tsk] i 2 minutter, og si den.', 'Olien er rød og dufter uden at syde.', 'Paprika brænder ved høj varme. Lun olie trækker farven ud uden at gøre den bitter.', 'Er den brun, så begynd igen.']] }]]],
  an: [['Smag til', 'smag', 0, 1, 'Smag til med [salt@0.13tsk], og rør i den lige før servering.', 'Den løber langsomt af skeen som creme.', 'Den tykner, når den står. Hav altid lidt koldt vand ved siden af.', 'Er den for tyk, så pisk 1 spsk vand i.'],
    ['Smag til', 'smag', 0, 1, 'Smag til med [salt@0.13tsk], og drys med [persille@4g].', 'Den løber langsomt af skeen som creme.', 'Honningen gør, at den bruner under grillen. Prøv den på halve auberginer.', 'Er den for tyk, så pisk 1 spsk vand i.'],
    ['Hæld saucen midt på tallerkenen', 'anret', 0, 2, 'Følg tegningen. Læg en stor skefuld sauce på tallerkenen, tryk den ud med skeen, og dryp den røde olie i.', 'Snehvid sauce med røde perler.', 'Rødt på hvidt ses fra den anden ende af bordet. Det smager også af mere.', 'Falder den sammen, så pisk den igen med en isterning.']],
  pl: [[['buketter', 98, 96, 0, 1.2, 'Bagt blomkål', 'Tang', 'I midten.'], ['baand', 98, 104, 0, .9, 'Tahindressing', 'Ske', 'På tværs.']],
    [['buketter', 98, 96, 0, 1.2, 'Bagt blomkål', 'Tang', 'I midten.'], ['baand', 98, 104, 0, .9, 'Tahindressing', 'Ske', 'På tværs.'], ['blade', 98, 88, 0, .8, 'Persille', 'Fingre', 'Til sidst.']],
    [['soe', 98, 104, 0, .95, 'Luftig tahinsauce', 'Bagsiden af en ske', 'Nederst.'], ['buketter', 98, 94, 0, 1.1, 'Bagt blomkål', 'Tang', 'I midten.'], ['prikker', 98, 138, 0, .9, 'Rød olie', 'Teske', 'I saucen.']]]
});

{ const start = (x, y) => GIV('blomme', ['Rør blommen med syre', 'pisk', 0, 3, `Pisk [æg@1stk:æggeblomme+sennep@1tsk+${x}+salt@0.5tsk] i en skål, der står på et fugtigt klæde.`, 'Blommen er lys og lidt tykkere.', y, 'Er ægget koldt, så lad det stå i 10 minutter først.']);
const pisk = (hvad, x) => TAG('blomme', ['Dråbe for dråbe', 'pisk', 0, 9, `Pisk ${hvad} i, først dråbevis i et par minutter og så i en tynd stråle.${x}`, 'Den er tyk, blank og sidder fast på piskeriset.', 'Blommen kan holde små dråber af olie svævende i vand. Kommer olien for hurtigt, løber dråberne sammen, og så skiller den.', 'Skiller den, så begynd med en ny blomme, og pisk den skilte i lidt ad gangen.']);
loeft('mayo', {
  warn: RAAT,
  t: ['Mayonnaise', 'Mayonnaise med brunet smør og citron', 'Grøn mayonnaise på purløgsolie'],
  s: ['Tyk, blank og mild, med et stik af sennep', 'Nøddeagtig og rund med frisk skal', 'Knaldgrøn, med smag af purløg'],
  faar: ['Din egen, på ti minutter.', 'En mayonnaise, folk spiser med ske.', 'En farve, der får resten af tallerkenen til at lyse.'],
  oever: ['At bygge en emulsion.', 'At bytte olie ud med et fedt, der smager.', 'At lave en grøn olie og bruge den som sauce.'],
  koster: ['Et piskeris og en rolig arm.', 'En gryde mere.', 'Olien laves dagen før.'],
  foer: 'Holder sig tre dage på køl.',
  st: [['Tung', 'Citron og 1 tsk vand.'], ['Flad', 'Salt, og derefter sennep.'], ['Tynd', 'Mere olie. Det er olien, der gør den tyk.']],
  dele: [
  ['Bund', [
    { h: 'Blomme, sennep og eddike', t: [start('hvidvinseddike@1spsk', 'Sennep og blomme er begge lim. Klædet holder skålen, så du har en hånd fri til olien.')] },
    { h: 'Blomme, sennep og citron', t: [start('citron@0.5stk:citronsaft og revet skal', 'Citron er friskere end eddike og passer til det nøddeagtige smør.')] },
    { h: 'Blomme, sennep og kapers', t: [start('hvidvinseddike@1spsk+kapers@1tsk:finthakkede kapers', 'Kapers giver salt og syre på samme tid, så den grønne olie ikke bliver flad.')] }]],
  ['Fedt', [
    { h: 'Rapsolie', t: [pisk('[rapsolie@200ml]', '')] },
    { h: 'Rapsolie og brunet smør', t: [P(['Brun og køl smørret', 'køl', 5, 21, 'Brun [smør@80g] i 4-5 minutter, til det dufter af nødder, og køl det til stuetemperatur i 14 minutter.', 'Det er flydende, men ikke varmt.', 'Varmt smør koger blommen. Koldt smør stivner. Lunkent er det rigtige.', 'Er det stivnet, så lun det ganske let.']), pisk('først [rapsolie@120ml] og så smørret', '')] },
    { h: 'Purløgsolie', t: [BYGGESTEN.purloegsolie(100), pisk('først [rapsolie@80ml] og så den grønne olie', '')] }]]],
  an: [['Smag til', 'smag', 0, 1, 'Smag til med [salt@0.13tsk] og syre, og rør 1 tsk vand i, hvis den er for tyk.', 'Den er blank og falder i bløde klatter.', 'Vand gør den lettere og hvidere. Det lyder forkert, men det virker.', 'Er den blevet tynd, så pisk 1 spsk olie i.'],
    ['Smag til', 'smag', 0, 1, 'Smag til med [flagesalt@0.25tsk], og server den kølig, men ikke kold.', 'Den er lysebrun med små mørke prikker.', 'I køleskabet bliver smørret hårdt. Tag den ud i god tid.', 'Er den stiv, så rør 1 tsk lunkent vand i.'],
    ['Sæt prikker', 'anret', 0, 3, 'Følg tegningen. Fyld mayonnaisen på en sprøjteflaske, og sæt prikker i tre størrelser. Smag til med [citron@0.25stk:citronsaft] først.', 'Prikkerne står runde og løber ikke ud.', 'Tre størrelser ser levende ud. Ens prikker ser ud, som om en maskine har gjort det.', 'Løber de ud, så pisk mere olie i.']],
  pl: [[['kartofler', 90, 96, 0, 1.1, 'Nye kartofler', 'Ske', 'I midten.'], ['klat', 132, 118, 0, .9, 'Mayonnaise', 'Ske', 'Ved siden af.']],
    [['aeg', 90, 98, 0, 1.1, 'Halve æg', 'Fingre', 'I midten.'], ['klat', 130, 112, 0, .9, 'Mayonnaise med brunet smør', 'Ske', 'Ved siden af.']],
    [['fisk', 92, 96, 0, 1, 'Stegt fisk', 'Paletkniv', 'Lidt til venstre.'], ['prikker', 122, 126, 0, 1.1, 'Grøn mayonnaise', 'Sprøjteflaske', 'I tre størrelser.'], ['krummer', 96, 84, 0, .7, 'Kapers', 'Pincet', 'Til sidst.']]]
}); }

loeft('pesto', {
  t: ['Basilikumpesto', 'Pesto stødt i hånden med to slags ost', 'Lysegrøn pesto, der holder farven, med ristet hvidløg'],
  s: ['Grøn, nøddeagtig og salt', 'Grovere, mere salt og cremet uden blender', 'Glat som fløjl og grøn i flere dage'],
  faar: ['Bedre end alt på glas.', 'Den måde, de gør det på i Genova.', 'En pesto, der stadig er grøn, når gæsterne kommer.'],
  oever: ['At blende koldt og kort.', 'At bruge en morter i den rigtige rækkefølge.', 'At blanchere bladene, så farven låses.'],
  koster: ['En blender.', 'En morter og lidt armkraft.', 'En gryde vand og isvand.'],
  foer: 'Holder sig fire dage på køl med olie over. Frys den i isterningbakke.',
  st: [['Bitter', 'Mere ost og lidt citron.'], ['Tør', 'Mere olie.'], ['Skarp', 'Mindre hvidløg, eller rist det først.']],
  dele: [
  ['Blade', [
    { h: 'Blendet i korte stød', t: [TAG('knas', ['Blend i korte stød', 'blend', 0, 5, 'Blend [hvidløg@1fed+salt@0.5tsk+basilikum@50g] og kernerne i korte stød med [olivenolie@100ml], iskold.', 'Den er grøn og stadig lidt grov.', 'Kniven bliver varm, og varme gør basilikum brun og bitter. Korte stød og kold olie holder den grøn.', 'Er den blevet brun, så blend en håndfuld persille i.'])] },
    { h: 'Stødt i morter', t: [TAG('knas', ['Stød fra hårdt til blødt', 'rør', 0, 14, 'Stød [hvidløg@1fed+flagesalt@0.75tsk] til creme, så kernerne, og så [basilikum@50g] lidt ad gangen med rolige, drejende tag. Rør [olivenolie@80ml] i.', 'Den er cremet med små, synlige stykker blad.', 'Morteren knuser cellerne i stedet for at skære dem. Det giver mere smag og en sauce, der binder sig selv.', 'Bliver det for tungt, så blend halvdelen.'])] },
    { h: 'Blancheret og blendet glat', t: [['Blanchér bladene', 'gryde', 9, 7, 'Dyp [basilikum@50g+persille@15g] i 1 liter kogende vand i 10 sekunder, læg dem i isvand, og klem dem helt tørre.', 'De er mørkegrønne og bløde.', 'De 10 sekunder dræber enzymet, der gør basilikum brun. Vand er fjenden, så klem hårdt.', 'Er de stadig våde, så klem dem i et klæde.'], TAG('knas', ['Blend helt glat', 'blend', 0, 5, 'Blend bladene med kernerne, [olivenolie@110ml], iskold, og [salt@0.5tsk] i 1 minut.', 'Den er helt glat og lysegrøn.', 'Nu må den gerne blendes længe. Bladene er blancheret og kan ikke blive brune.', 'Er den tyk, så kom 1 spsk koldt vand i.'])] }]],
  ['Kerner og ost', [
    { h: 'Pinjekerner og parmesan', t: [GIV('knas', ['Rist kernerne', 'pande', 4, 6, 'Rist [pinjekerner@30g] på en tør pande i 4 minutter, og køl dem helt. Riv [parmesan@40g] fint.', 'De er gyldne og dufter sødt.', 'Bliv stående. Pinjekerner går fra gyldne til sorte, mens du henter en ske.', 'Er de brændt, så begynd igen. Det bitre går i det hele.'])] },
    { h: 'Pinjekerner, parmesan og pecorino', t: [GIV('knas', ['Rist kernerne', 'pande', 4, 7, 'Rist [pinjekerner@35g] på en tør pande i 4 minutter, og køl dem helt. Riv [parmesan@30g+pecorino@20g] fint.', 'De er gyldne, og osten er let som sne.', 'Parmesan er sød og nøddeagtig. Pecorino er skarp og salt. Sammen skal de ikke have hjælp.', 'Er de brændt, så begynd igen. Det bitre går i det hele.'])] },
    { h: 'Mandler, ristet hvidløg og parmesan', t: [GIV('knas', ['Rist mandler og hvidløg', 'pande', 4, 12, 'Rist [mandler@35g+hvidløg@3fed], med skal, på en tør pande i 9 minutter. Pil hvidløget, og riv [parmesan@40g] fint.', 'Mandlerne er gyldne indeni, og hvidløget er blødt.', 'Tørristet hvidløg bliver mildt og sødt. Mandler giver en lysere, blødere creme end pinjekerner.', 'Er hvidløget hårdt, så giv det 3 minutter mere.'])] }]]],
  an: [['Rør osten i', 'rør', 0, 2, 'Rør osten i med en ske, og smag til med [citron@0.25stk:citronsaft].', 'Den er tyk, men falder af skeen.', 'Osten til sidst og i hånden. I blenderen bliver den sej.', 'Er den tør, så rør 1 spsk olie i.'],
    ['Rør osten i', 'rør', 0, 2, 'Rør begge oste i med en ske, og smag til med [citron@0.25stk:citronsaft].', 'Den er cremet og hænger på skeen.', 'Skal den på pasta, så løsn den med to skefulde pastavand. Varm den aldrig op.', 'Er den tør, så rør 1 spsk olie i.'],
    ['Træk en streg', 'anret', 0, 3, 'Følg tegningen. Rør osten i, smag til med [citron@0.25stk:citronsaft], og læg pestoen ud i ét strøg med en palet.', 'Strøget er lysegrønt med en ren kant.', 'Under maden og ikke ovenpå. Så ser man både pestoen og det, den hører til.', 'Løber den ud, så rør 1 spsk ost mere i.']],
  pl: [[['pasta', 98, 98, 0, 1.2, 'Pasta', 'Tang', 'Snoet.'], ['klat', 98, 94, 0, .8, 'Pesto', 'Ske', 'Vendt i.']],
    [['pasta', 98, 98, 0, 1.2, 'Pasta', 'Tang', 'Snoet.'], ['klat', 98, 94, 0, .8, 'Pesto', 'Ske', 'Vendt i.'], ['krummer', 98, 84, 0, .8, 'Pecorino', 'Rivejern', 'Til sidst.']],
    [['pure', 90, 104, 0, 1.2, 'Lysegrøn pesto', 'Paletkniv', 'Ét strøg.'], ['fisk', 104, 96, 0, .95, 'Bagt fisk', 'Paletkniv', 'På strøget.'], ['krummer', 104, 86, 0, .7, 'Ristede mandler', 'Fingre', 'Til sidst.']]]
});

loeft('chimichurri', {
  t: ['Chimichurri', 'Chimichurri med saltlage, skalotteløg og frisk chili', 'Rød og grøn chimichurri med brændt peberfrugt'],
  s: ['Skarp persille, eddike og hvidløg', 'Saftigere og med mere bid', 'Røget sødme mod grøn syre'],
  faar: ['Den bedste ven, en bøf kan få.', 'Saltlagen er et trick fra grillen i Argentina.', 'To saucer af én opskrift, side om side.'],
  oever: ['At hakke urter rent.', 'At bruge saltlage til at trække smag ud.', 'At brænde grønt og bygge to farver.'],
  koster: ['En skarp kniv.', 'Lidt ventetid.', 'En glohed ovn eller pande.'],
  foer: 'Bedst efter et døgn. Holder sig tre dage på køl.',
  st: [['Skarp', 'Mere olie.'], ['Fedtet', 'Mere eddike.'], ['Flad', 'Salt, og lad den trække.']],
  dele: [
  ['Urter', [
    { h: 'Hakket persille', t: [GIV('urt', ['Hak persillen rent', 'skær', 0, 8, 'Tør [persille@40g] helt, saml den til en fast bunke, og hak den fint med en skarp kniv. Hak [hvidløg@2fed].', 'Stykkerne er små og tørre, og brættet er ikke grønt.', 'Er brættet grønt, er saften på brættet og ikke i saucen. En blender giver grød af samme grund.', 'Er persillen våd, så dup den i et klæde.'])] },
    { h: 'Persille, skalotteløg og chili', t: [GIV('urt', ['Hak urter, løg og chili', 'skær', 0, 11, 'Hak [persille@40g] fint med en skarp kniv. Hak [skalotteløg@30g+hvidløg@2fed] og [chili@0.5stk], uden kerner, meget fint.', 'Alt er på størrelse med et riskorn.', 'Løget giver sødme, og frisk chili giver frugt. Uden kerner er den mild.', 'Er løget groft, så hak det igen. Det mærkes.'])] }, 1]],
  ['Lage og farve', [
    { h: 'Eddike og tørret oregano', t: [['Rør lage og olie', 'rør', 0, 3, 'Rør [rødvinseddike@2spsk+oregano@1tsk+chiliflager@0.5tsk+salt@0.5tsk], til saltet er opløst, og rør [olivenolie@100ml] i.', 'Der er ingen saltkorn i bunden.', 'Salt opløses kun i det våde. Kommer olien først, får du knasende salt og flad sauce.', 'Er den for skarp, så rør 1 spsk olie mere i.']] },
    { h: 'Varm saltlage', t: [P(['Rør en varm saltlage', 'hvil', 3, 14, 'Opløs [salt@1tsk+oregano@1.5tsk+chiliflager@0.5tsk] i [vand@50ml:varmt vand], og lad det køle i 10 minutter. Rør [rødvinseddike@3spsk+olivenolie@90ml] i.', 'Lagen dufter kraftigt af oregano.', 'Lagen hedder salmuera. Varmt vand vækker de tørrede urter, og væden gør, at saucen trænger ind i kødet.', 'Er den for salt, så hak lidt mere persille.'])] },
    { h: 'Halvdelen blendet med brændt peberfrugt', t: [P(['Brænd peberfrugten sort', 'ovn', 9, 33, 'Halvér [rød peberfrugt@1stk], læg den med skindet op, og bag den øverst ved 250 °C i 18 minutter. Dæk den i 10 minutter, og træk skindet af.', 'Skindet er sort og slipper i flager.', 'Sort skind er meningen. Kødet under det er blevet sødt og røget.', 'Sidder skindet fast, så dæk den lidt længere.']), P(['Rør en varm saltlage', 'hvil', 3, 14, 'Opløs [salt@1tsk+oregano@1.5tsk+chiliflager@0.5tsk] i [vand@50ml:varmt vand], og lad det køle i 10 minutter. Rør [rødvinseddike@3spsk+olivenolie@90ml] i.', 'Lagen dufter kraftigt af oregano.', 'Lagen hedder salmuera. Varmt vand vækker de tørrede urter, og væden gør, at saucen trænger ind i kødet.', 'Er den for salt, så hak lidt mere persille.']), ['Blend en rød halvdel', 'blend', 0, 4, 'Blend peberfrugten med en tredjedel af lagen og [røget paprika@0.5tsk+tomatpuré@1tsk].', 'Den er tyk, blank og mørkerød.', 'Samme lage i begge saucer. Derfor passer de sammen, selv om de smager forskelligt.', 'Er den tynd, så blend 1 spsk olie i.']] }]]],
  an: [TAG('urt', P(['Saml, og lad chimichurrien trække', 'hvil', 0, 12, 'Rør urterne i lagen, og lad den trække i 10 minutter. Smag til med [salt@0.13tsk].', 'Urterne synker let ned i olien.', 'Ti minutter er forskellen på hakkede urter i olie og en sauce.', 'Er den tør, så rør 1 spsk olie i.'])),
    TAG('urt', P(['Saml, og lad chimichurrien trække', 'hvil', 0, 12, 'Rør urter, løg og chili i lagen, og lad den trække i 10 minutter.', 'Løget er blevet blankt, og saucen er løs.', 'Den er løsere end den klassiske. Den skal løbe ned i snittene på kødet.', 'Er den tør, så rør 1 spsk varmt vand i.'])),
    TAG('urt', ['Læg de to side om side', 'anret', 0, 3, 'Følg tegningen. Rør urterne i resten af lagen. Læg den røde sauce ud først, og læg den grønne ved siden af. Læg kødet hen over begge.', 'Rødt og grønt mødes uden at blande sig.', 'Gæsten vælger selv for hver mundfuld. Det gør en bøf til en samtale.', 'Løber de sammen, så er den røde for tynd.'])],
  pl: [[['skiver', 94, 96, 0, 1.1, 'Bøf i skiver', 'Tang', 'I midten.'], ['baand', 98, 112, 0, .9, 'Chimichurri', 'Ske', 'Hen over.']],
    [['skiver', 94, 96, 0, 1.1, 'Bøf i skiver', 'Tang', 'I midten.'], ['baand', 98, 112, 0, .9, 'Chimichurri', 'Ske', 'Hen over.'], ['ringe', 106, 104, 0, .5, 'Chili og løg', 'Ske', 'I saucen.']],
    [['soe', 82, 108, 0, .6, 'Rød sauce', 'Bagsiden af en ske', 'Først.'], ['pure', 118, 112, 160, .8, 'Grøn chimichurri', 'Ske', 'Ved siden af.'], ['skiver', 98, 94, 0, 1, 'Bøf i skiver', 'Tang', 'Hen over begge.']]]
});

{ const conf = (x, h) => GIV('fed', P(['Confitér hvidløget', 'gryde', 1, 47, `Læg [hvidløg@20fed], pillet, i en lille gryde med ${x}. Hold olien på 90-100 °C i 45 minutter.`, 'Små perler af bobler ved hvert fed, og farven er lysegylden.', h, 'Bruner de, så tag gryden af, og kom 2 spsk kold olie i.']));
loeft('hvidloegsolie', {
  warn: KOLD,
  t: ['Hvidløgsolie og confiteret hvidløg', 'Hvidløgsolie med rosmarin, citronskal og chili', 'Hvidløg i smør og olie, blendet til en gylden lak'],
  s: ['Sødt, blødt hvidløg uden det skarpe', 'Olie med duft af rosmarin og citron', 'Smør, hvidløg og soja, tykt som karamel'],
  faar: ['Et køkken, hvor alt smager bedre i fire dage.', 'En olie, du kan servere, som den er.', 'En lak til kød, fisk og bagte rødder.'],
  oever: ['At styre meget lav varme.', 'At krydre en olie i lag.', 'At lave en lak af tre ting.'],
  koster: ['Tid, men intet arbejde.', 'En citron og en chili.', 'En stavblender.'],
  foer: 'Holder sig fire dage på køl og tre måneder i fryseren i isterningbakke.',
  st: [['Bitter', 'Olien blev for varm.'], ['Flad', 'Et nip salt i hvidløget.'], ['Hård', 'Længere tid ved lavere varme.']],
  dele: [
  ['Hvidløg', [
    { h: 'I olivenolie med timian', t: [conf('[olivenolie@250ml+timian@3g]', 'Under 100 grader bliver hvidløg sødt og blødt. Over 120 steger det og bliver bittert.')] },
    { h: 'I olivenolie med rosmarin og chili', t: [conf('[olivenolie@250ml+rosmarin@4g+chili@0.5stk]', 'Rosmarin og chili giver smag til olien, mens hvidløget bliver sødt. Alt sker i samme gryde.')] },
    { h: 'I olie og smør', t: [conf('[olivenolie@120ml+smør@130g]', 'Smørret giver hvidløget en rund, blød smag. Olien holder lakken smidig, når den er kold.')] }]],
  ['Færdiggørelse', [
    { h: 'Siet og kølet', t: [TAG('fed', P(['Si, og køl straks', 'køl', 0, 17, 'Løft hvidløget op, si olien, og stil begge dele i en skål med isvand i 15 minutter. Sæt dem på køl, og skriv dato på.', 'Olien er kold og klar.', 'Hurtigt ned i temperatur er ikke pedanteri her. Det er en del af det, der gør olien sikker.', 'Har den stået på bordet i flere timer, så smid den ud.']))] },
    { h: 'Med citronskal til sidst', t: [TAG('fed', P(['Krydr, si og køl', 'køl', 0, 19, 'Tag gryden af, rør revet skal af [citron@1stk] i, og vent 3 minutter. Si olien, og stil den i isvand i 15 minutter. Sæt den på køl, og skriv dato på.', 'Olien er klar og dufter af citron.', 'Skallen må ikke koge. I varm olie uden blus giver den duft uden bitterhed.', 'Har den stået på bordet i flere timer, så smid den ud.']))] },
    { h: 'Blendet med soja til en lak', t: [TAG('fed', ['Blend en lak', 'blend', 0, 6, 'Si fedtet fra, og gem det. Blend hvidløget med [sojasauce@1spsk+honning@1tsk+citron@0.5stk:citronsaft] og 3 spsk af fedtet.', 'Den er glat, blank og gylden.', 'Soja giver salt, citron giver syre, og honning får den til at brune på maden.', 'Skiller den, så blend 1 tsk varmt vand i.']), P(['Køl resten straks', 'køl', 0, 17, 'Stil resten af fedtet i en skål med isvand i 15 minutter. Sæt det på køl, og skriv dato på.', 'Det er koldt og begynder at stivne.', 'Hurtigt ned i temperatur er ikke pedanteri her. Det er en del af det, der gør det sikkert.', 'Har det stået på bordet i flere timer, så smid det ud.'])] }]]],
  an: [['Brug olie og hvidløg på brød', 'anret', 0, 2, 'Mas et par fed ud på ristet brød, dryp olie over, og drys med [flagesalt@0.25tsk]. Resten tilbage på køl med det samme.', 'Hvidløget kan smøres som smør.', 'Tag kun det ud, du skal bruge. Hver gang glasset står fremme, mister det holdbarhed.', 'Er hvidløget fast, så mos det med en gaffel.'],
    ['Brug olien som sauce', 'anret', 0, 2, 'Dryp olien over bagt fisk eller pasta, læg et par fed ved, og drys med [flagesalt@0.25tsk]. Resten tilbage på køl med det samme.', 'Olien er gylden med en rød kant.', 'Olien kommer på til sidst og ikke på panden. Varmen fra maden er nok.', 'Er den stivnet på køl, så lun den kort i en skål varmt vand.'],
    ['Pensl med lakken', 'anret', 0, 3, 'Følg tegningen. Pensl et tykt lag på stegt kød eller bagte rødder i de sidste minutter, og drys med [flagesalt@0.25tsk].', 'Overfladen er blank og klistrer let.', 'Pensl til sidst. Honning og hvidløg brænder, hvis de får for lang tid.', 'Bliver den mørk, så tag maden af varmen med det samme.']],
  pl: [[['broed', 98, 100, -8, .95, 'Ristet brød', 'Kniv', 'I midten.'], ['klat', 98, 96, 0, .8, 'Confiteret hvidløg', 'Kniv', 'Mast ud.'], ['olie', 108, 112, 0, .8, 'Hvidløgsolie', 'Teske', 'Dryppet.']],
    [['fisk', 98, 98, 0, 1.1, 'Bagt fisk', 'Paletkniv', 'I midten.'], ['olie', 98, 122, 0, 1, 'Citronolie', 'Teske', 'Rundt om.'], ['prikker', 116, 88, 0, .6, 'Hvidløgsfed', 'Pincet', 'Hele.']],
    [['skiver', 92, 96, 0, 1.1, 'Kød med lak', 'Pensel', 'Penslet.'], ['gulerod', 130, 100, 10, .9, 'Bagte rødder', 'Tang', 'Ved siden af.'], ['krummer', 92, 90, 0, .7, 'Flagesalt', 'Fingre', 'Til sidst.']]]
}); }

{ const blan = (v) => ['Blanchér, og klem tørt', 'gryde', 9, 8, `Dyp ${v} i 1 liter kogende vand i 15 sekunder, og læg det i isvand. Klem det helt tørt i et klæde.`, 'Klumpen er mørkegrøn, og der kommer ikke mere vand.', 'Kogende vand låser den grønne farve, og isvand stopper det. Vand i olien gør den uklar og kortlivet.', 'Er det stadig vådt, så klem en gang til. Det betaler sig.'];
const blend = (ml) => ['Blend, til olien er lun', 'blend', 0, 5, `Blend urterne med [rapsolie@${ml}ml+salt@0.13tsk] i 3 minutter på fuld kraft.`, 'Siden af kanden er lun, og olien er mørkegrøn.', 'Farve og smag sidder i fedt. Lidt varme fra blenderen får dem til at slippe bladet.', 'Er den bleg, så blend 2 minutter mere.'];
loeft('urteolie', {
  t: ['Grøn urteolie', 'Purløgsolie med persille og citronskal', 'Klar, smaragdgrøn olie og urtesalt af resterne'],
  s: ['Klar, grøn smag af persille og purløg', 'Et tydeligt stik af løg og en frisk top', 'Så klar, at du kan læse igennem den'],
  faar: ['Restaurantens hemmelige grønne prikker.', 'En olie, der også smager og ikke kun er pæn.', 'Intet går til spilde. Du får både olie og urtesalt.'],
  oever: ['At blanchere og sie.', 'At vælge urter efter smag.', 'At være tålmodig og bruge alt.'],
  koster: ['Et kaffefilter.', 'Et kaffefilter og en citron.', 'En nat på køl.'],
  foer: 'Holder sig højst fire dage på køl og tre måneder i fryseren.',
  st: [['Brun', 'Blancheret for længe eller kølet for langsomt.'], ['Uklar', 'Vand i urterne.'], ['Bitter', 'Skift lidt af persillen ud.']],
  dele: [
  ['Olie', [
    { h: 'Persille og purløg', t: [blan('[persille@60g+purløg@30g]'), blend(200), GIV('rest', P(['Si koldt uden at presse', 'si', 0, 22, 'Hæld olien gennem et kaffefilter ned i en skål på is, og lad den dryppe i 20 minutter.', 'Dråberne er klare og grønne som glas.', 'Presser du, kommer der vand og fibre med. Så er den uklar og holder kun to dage.', 'Går det for langsomt, så skift filteret.']))] },
    { h: 'Mest purløg', t: [blan('[persille@30g+purløg@60g]'), blend(200), GIV('rest', P(['Si koldt over citronskal', 'si', 0, 22, 'Læg en strimmel skal af [citron@0.5stk] i en skål på is. Hæld olien gennem et kaffefilter ned over, og lad den dryppe i 20 minutter.', 'Dråberne er klare og dufter af citron.', 'Skallen giver duft, uden at syren kommer med. Syre ville gøre olien brun.', 'Går det for langsomt, så skift filteret.']))] },
    { h: 'Siet natten over', t: [F(blan('[persille@60g+purløg@40g]')), F(blend(220)), F(GIV('rest', P(['Si olien natten over', 'si', 0, 6, 'Hæld olien i et kaffefilter over et glas, dæk det, og stil det på køl natten over.', 'Næste dag er der en klar, grøn olie og en tør klump i filteret.', 'Tyngdekraften arbejder renere end dine hænder. Rør det ikke.', 'Er der en mørk dråbe vand i bunden, så hæld olien fra den.'])))] }]],
  ['Resterne', [
    { h: 'Rør dem i en dressing', t: [TAG('rest', ['Gem det grønne', 'rør', 0, 1, 'Skrab urterne ud af filteret, og kom dem i en lille beholder på køl.', 'De er tykke som en grøn pasta.', 'Der er masser af smag tilbage. Rør dem i mayonnaise, kartofler eller smør i morgen.', 'Er de meget olierede, så lad dem dryppe lidt længere.'])] }, 0,
    { h: 'Tørret til urtesalt', t: [P(['Tør et urtesalt', 'ovn', 2, 47, 'Gnid resterne med [flagesalt@3spsk], bred det tyndt ud på bagepapir, og tør det ved 70 °C i 45 minutter.', 'Det er tørt og knaser mellem fingrene.', 'Saltet trækker det sidste ud af urterne, og ovnen tørrer det. Brug det på æg og kartofler.', 'Er det fugtigt, så giv det 15 minutter mere.'])] }]]],
  an: [['Sæt grønne dråber', 'anret', 0, 1, 'Dryp olien på suppe, fisk eller en hvid sauce med en teske, lige før du serverer.', 'Små, skarpe dråber, der ikke flyder ud.', 'Olie og vand skiller sig. Derfor bliver dråberne liggende, og derfor ser det dyrt ud.', 'Flyder den ud, så er den for varm. Brug den kold.'],
    ['Sæt grønne dråber', 'anret', 0, 1, 'Dryp olien på suppe, fisk eller en hvid sauce med en teske, lige før du serverer.', 'Små, skarpe dråber, der dufter af løg.', 'Purløg smager af løg uden at være rå. Den er bedst på noget cremet.', 'Flyder den ud, så er den for varm. Brug den kold.'],
    ['Dryp olie i saucen', 'anret', 0, 2, 'Følg tegningen. Hæld en teske olie i en varm, hvid sauce, og rør kun én gang. Drys urtesalt på det, der ligger i midten.', 'Der ligger klare, grønne dråber i saucen.', 'Det hedder en brækket sauce. Den må ikke røres sammen, for det er kontrasten, man vil se.', 'Bliver den ensfarvet, så dryp lidt mere ovenpå.']],
  pl: [[['suppe', 98, 100, 0, .9, 'Suppe', 'Øse', 'I varm skål.'], ['olie', 98, 98, 0, 1.2, 'Urteolie', 'Teske', 'Små dråber.']],
    [['soe', 98, 106, 0, .9, 'Hvid sauce', 'Ske', 'Nederst.'], ['fisk', 98, 94, 0, 1, 'Bagt fisk', 'Paletkniv', 'I midten.'], ['olie', 98, 132, 0, 1, 'Purløgsolie', 'Teske', 'I saucen.']],
    [['soe', 98, 106, 0, .95, 'Hvid sauce', 'Ske', 'Nederst.'], ['kartofler', 98, 96, 0, .9, 'Nye kartofler', 'Ske', 'I midten.'], ['olie', 98, 134, 0, 1.2, 'Klar urteolie', 'Teske', 'Rørt én gang.'], ['krummer', 98, 90, 0, .6, 'Urtesalt', 'Fingre', 'Til sidst.']]]
}); }

{ const over = (v, x, h) => TAG('knas', ['Hæld olien over', 'rør', 0, 11, `Bland ${v} i en varmefast skål. Lad olien køle til ca. 125 °C, og hæld den over i tre omgange.${x}`, 'Den syder roligt, og flagerne er mørkerøde.', h, 'Bliver flagerne sorte, var olien for varm. Begynd igen med nye flager.']);
loeft('chiliolie', {
  t: ['Sprød chiliolie', 'Chiliolie med stjerneanis, kanel og sesam', 'Chiliolie med sprødt hvidløg, jordnødder og bønnepasta'],
  s: ['Sprøde løg, varme og dyb soja', 'Duften af et kinesisk køkken', 'Mere knas end olie, salt og stærk'],
  faar: ['Et glas, der redder enhver kedelig ret.', 'Tre krydderier, som gør varmen interessant.', 'Den, som folk spiser direkte fra glasset.'],
  oever: ['At stege løg fra kold olie.', 'At trække smag ud af hele krydderier.', 'At styre fire slags knas i samme olie.'],
  koster: ['Et termometer.', 'Tre hele krydderier.', 'Mere at stege og mere at holde øje med.'],
  foer: 'Højst fire dage på køl eller tre måneder i fryseren, fordi der er løg i. Brug en ren ske.',
  st: [['For stærk', 'Mere knas og mere olie.'], ['Bitter', 'Olien var for varm.'], ['Flad', 'Sukker og soja.']],
  warn: 'Løg og hvidløg i olie skal altid på køl og bruges inden for fire dage. Ellers kan bakterien bag botulisme vokse.',
  dele: [
  ['Knas', [
    { h: 'Skalotteløg stegt fra kold olie', t: [GIV('knas', ['Steg løg fra kold olie', 'pande', 4, 16, 'Kom [skalotteløg@80g], i tynde ringe, i [rapsolie@250ml], og varm op. Rør, til de er lysegyldne efter 12 minutter, og løft dem op på papir.', 'De er gyldne som halm og holder op med at boble.', 'Fra kold olie når vandet at dampe væk, før løget bruner. De bliver først sprøde, når de er kolde.', 'Er de bløde kolde, så steg dem et minut mere.'])] }, 0,
    { h: 'Løg, hvidløg og jordnødder', t: [GIV('knas', ['Steg løg, og så hvidløg', 'pande', 4, 21, 'Steg [skalotteløg@100g], i tynde ringe, fra kold i [rapsolie@280ml] i 11 minutter. Tag dem op. Steg [hvidløg@6fed], i tynde skiver, i 3 minutter, og derefter [jordnødder@50g] i 2 minutter.', 'Alt er lysegyldent og ligger hver for sig på papir.', 'Tre ting, tre tider. I samme gryde på samme tid ville hvidløget være sort og løget råt.', 'Er hvidløget brunt, så smid det ud. Det gør hele glasset bittert.'])] }]],
  ['Olie og krydderi', [
    { h: 'Chiliflager og paprika', t: [over('[chiliflager@4spsk+paprika@1spsk+salt@1tsk]', '', 'Ved 125 grader trækker olien farve og smag ud. Er den meget varmere, brænder chilien og bliver bitter.'), ['Rør smagen i', 'rør', 0, 3, 'Rør [sojasauce@1spsk+sukker@1tsk] og de sprøde løg i, når olien er lunken.', 'Løgene ligger i lag og er stadig sprøde.', 'Soja i varm olie sprøjter. Vent, til den er lunken.', 'Er løgene bløde, så steg nogle nye.']] },
    { h: 'Trukket med hele krydderier', t: [TAG('knas', P(['Giv olien smag af krydderier', 'gryde', 2, 19, 'Læg [stjerneanis@2stk+kanelstang@1stk+laurbær@2stk] i den varme olie, og hold den på ca. 110 °C i 15 minutter. Si krydderierne fra.', 'Små bobler ved krydderierne, og køkkenet dufter.', 'Lav varme og tid. Krydderierne giver duften til olien, og olien giver den videre til alt andet.', 'Bliver de sorte, så er olien for varm.'])), over('[chiliflager@4spsk+paprika@1spsk+salt@1tsk+sesamfrø@2spsk]', '', 'Sesamfrøene rister i den varme olie og fortæller dig, om den er varm nok: De skal syde stille.'), ['Rør smagen i', 'rør', 0, 3, 'Rør [sojasauce@1spsk+sukker@1.5tsk+riseddike@1tsk] og de sprøde løg i, når olien er lunken.', 'Løgene ligger i lag og er stadig sprøde.', 'En teske eddike løfter alt det tunge. Du kan ikke smage den, men du kan smage, når den mangler.', 'Er løgene bløde, så steg nogle nye.']] },
    { h: 'Med gæret bønnepasta og szechuanpeber', t: [TAG('knas', P(['Giv olien smag af krydderier', 'gryde', 2, 19, 'Læg [stjerneanis@2stk+kanelstang@1stk+laurbær@2stk] i den varme olie, og hold den på ca. 110 °C i 15 minutter. Si krydderierne fra.', 'Små bobler ved krydderierne, og køkkenet dufter.', 'Lav varme og tid. Krydderierne giver duften til olien, og olien giver den videre til alt andet.', 'Bliver de sorte, så er olien for varm.'])), ['Rist bønnepastaen', 'pande', 4, 5, 'Steg [doubanjiang@1.5spsk] i 2 spsk af olien i 3 minutter.', 'Olien omkring pastaen er blevet rød.', 'Pastaen er gæret i måneder. Varmen gør den dyb og tager det rå.', 'Sprøjter den, så skru ned til 3.'], over('[chiliflager@4spsk+paprika@1spsk+szechuanpeber@1tsk:knust szechuanpeber+salt@0.5tsk]', ' Rør bønnepastaen i.', 'Szechuanpeber giver en let prikken på læberne. Den gør varmen sjovere og ikke stærkere.'), ['Vend alt knaset i', 'rør', 0, 4, 'Rør [sojasauce@1spsk+sukker@2tsk+riseddike@1tsk] i, når olien er lunken. Hak nødderne, og vend alt det sprøde i.', 'Der er næsten mere knas end olie.', 'Knaset skal være koldt og tørt, når det kommer i. Ellers er det blødt i morgen.', 'Er det blødt, så rist det 4 minutter i ovnen ved 150 °C.']] }]]],
  an: [['Fyld olien på glas', 'anret', 0, 2, 'Hæld olien i et rent glas med låg, stil den på køl, og skriv dato på.', 'Olien står en fingerbredde over knaset.', 'Olien er låget. Det, der stikker op, bliver blødt og dårligt først.', 'Er der for lidt olie, så varm lidt mere, og hæld den på.'],
    ['Fyld olien på glas', 'anret', 0, 2, 'Hæld olien i et rent glas med låg, stil den på køl, og skriv dato på.', 'Olien er rød og klar med lyse frø.', 'Bedst dagen efter. Smagen flytter sig fra bunden og op i olien.', 'Er der for lidt olie, så varm lidt mere, og hæld den på.'],
    ['Dryp olien til sidst', 'anret', 0, 2, 'Følg tegningen. Læg en skefuld med mest knas på toppen af retten og lidt ren olie rundt om. Resten på køl i et rent glas.', 'Mørkerødt knas i midten og røde perler udenom.', 'Knas ovenpå og olie rundt om. Så er det gæsten, der bestemmer, hvor stærkt det bliver.', 'Er den for stærk, så server lidt creme til.']],
  pl: [[['pasta', 98, 98, 0, 1.2, 'Nudler', 'Tang', 'Snoet.'], ['krummer', 98, 92, 0, 1, 'Sprød chiliolie', 'Ske', 'Ovenpå.'], ['prikker', 98, 134, 0, .9, 'Rød olie', 'Teske', 'Rundt om.']],
    [['pasta', 98, 98, 0, 1.2, 'Nudler', 'Tang', 'Snoet.'], ['krummer', 98, 92, 0, 1, 'Chiliolie med sesam', 'Ske', 'Ovenpå.'], ['prikker', 98, 134, 0, .9, 'Rød olie', 'Teske', 'Rundt om.']],
    [['spejlaeg', 98, 98, 0, 1.3, 'Spejlæg', 'Paletkniv', 'I midten.'], ['krummer', 104, 88, 0, 1.1, 'Knas', 'Ske', 'På hviden.'], ['prikker', 98, 136, 0, 1, 'Rød olie', 'Teske', 'Rundt om.']]]
}); }

loeft('brunsmoer', {
  t: ['Brunet smør', 'Brunet smør med kapers, citron og persille', 'Skummende smørsauce på brunet smør og fond'],
  s: ['Dufter af ristede hasselnødder', 'Nød, salt og syre på samme ske', 'Let som skum og fuld af smag'],
  faar: ['Én råvare, otte minutter og en helt ny smag.', 'Den klassiske sauce til stegt fisk.', 'Restaurantens lette udgave af det tungeste i køkkenet.'],
  oever: ['At bruge ører og næse i stedet for ur.', 'At stoppe varmen med syre.', 'At emulgere smør til en sauce.'],
  koster: ['En lys gryde.', 'Et glas kapers.', 'En stavblender og lidt fond.'],
  foer: 'Rent brunet smør holder sig to uger på køl. Med kapers eller fond skal det spises straks.',
  st: [['Bittert', 'Det er brændt. Begynd igen.'], ['Tungt', 'Mere citron.'], ['Fladt', 'Skrab kornene fra bunden med.']],
  dele: [
  ['Smør', [
    { h: 'Brunet efter lyden', t: [GIV('smoer', ['Lyt, til smørret bliver stille', 'gryde', 5, 8, 'Smelt [smør@150g] i en lys gryde, og rør i 6-7 minutter, til skummet falder, og det dufter af nødder.', 'Det er gyldenbrunt med mørke korn i bunden.', 'Først spruder det, fordi vandet koger væk. Når det bliver stille, rister mælken. Så har du et minut.', 'Går det for hurtigt, så løft gryden af. Eftervarmen klarer resten.'])] }, 0,
    { h: 'Brunet helt mørkt', t: [GIV('smoer', ['Brun smørret helt mørkt', 'gryde', 5, 9, 'Smelt [smør@120g] i en lys gryde, og rør konstant i 7-8 minutter, til kornene er mørkebrune som kastanjer.', 'Det dufter af karamel og ristet brød.', 'Saucen bliver fortyndet med fond. Derfor skal smørret være mørkere, end du ville bruge det alene.', 'Er det sort og lugter skarpt, så begynd igen.'])] }]],
  ['Smag', [
    { h: 'Stoppet med citron', t: [TAG('smoer', ['Stop varmen', 'rør', 0, 1, 'Hæld straks smørret i en kold skål med alle kornene, og rør [citron@0.5stk:citronsaft] i.', 'Det syder kort og bliver så roligt.', 'Gryden er varmere end smørret og bager videre. Skålen redder dig de sidste ti sekunder.', 'Er kornene blevet sorte, så si dem fra.'])] },
    { h: 'Kapers, citron og persille', t: [TAG('smoer', ['Steg kapers i smørret', 'pande', 5, 4, 'Kom [kapers@2spsk], duppet tørre, i det varme smør i 1 minut. Rør [citron@0.75stk:citronsaft+persille@10g], hakket, i.', 'Kapers åbner sig som små blomster.', 'Tørre kapers bliver sprøde. Våde sprøjter og bliver kogt. Citronen stopper varmen.', 'Sprøjter det, så tag gryden af først.'])] },
    { h: 'Blendet med fond og citron', t: [['Kog fonden ind', 'gryde', 6, 9, 'Kog [kyllingefond@200ml+skalotteløg@20g], hakket, ind til 1 dl i 7 minutter, og si den.', 'Fonden er mørk og smager salt og kraftigt.', 'Fonden giver saucen krop, så du kan bruge mindre smør.', 'Er den for salt, så rør lidt vand i.'], TAG('smoer', ['Blend til skum', 'blend', 2, 5, 'Blend den varme fond med [fløde@2spsk+citron@0.5stk:citronsaft], og hæld det brune smør i, mens du blender. Hold blenderen skråt til sidst.', 'Der er lyst skum på toppen.', 'Fløden er limen. Blenderen skråt i overfladen suger luft ned og laver skum.', 'Skiller den, så blend 1 spsk kold fløde i.'])] }]]],
  an: [['Smag til', 'smag', 0, 1, 'Smag til med [salt@0.13tsk], og hæld det over maden, mens det er varmt.', 'Det er blankt, og kornene ligger på maden.', 'Ryst eller rør, lige før du hælder. Smagen ligger på bunden.', 'Er det stivnet, så lun det ved lav varme.'],
    ['Hæld smørret over fisken', 'anret', 0, 1, 'Hæld smørret over maden, mens det skummer, så alle får kapers.', 'Det syder let, når det rammer tallerkenen.', 'Citron og persille mister friskheden efter fem minutter. Gør det i sidste øjeblik.', 'Er det for syrligt, så rør en klat smør i.'],
    ['Læg skummet på', 'anret', 0, 2, 'Følg tegningen. Hæld lidt sauce i bunden, læg fisken på, og løft skummet på toppen med en ske.', 'Skummet står i et minut og falder så langsomt.', 'Skummet er mest luft, så du kan bruge meget uden at det bliver tungt.', 'Falder det sammen, så blend saucen igen lige før.']],
  pl: [[['fisk', 98, 96, 0, 1.1, 'Stegt fisk', 'Paletkniv', 'I midten.'], ['soe', 98, 118, 0, .5, 'Brunet smør', 'Ske', 'Over og rundt om.']],
    [['fisk', 98, 96, 0, 1.1, 'Stegt fisk', 'Paletkniv', 'I midten.'], ['soe', 98, 118, 0, .5, 'Kaperssmør', 'Ske', 'Over og rundt om.'], ['krummer', 98, 92, 0, .8, 'Kapers', 'Ske', 'På fisken.']],
    [['soe', 98, 104, 0, .95, 'Smørsauce', 'Lille kande', 'Nederst.'], ['fisk', 98, 98, 0, 1, 'Bagt fisk', 'Paletkniv', 'I midten.'], ['klat', 98, 90, 0, .7, 'Skum', 'Ske', 'På toppen.']]]
});

{ const si = (x) => P(['Si, og køl hurtigt', 'si', 0, 37, `Si fonden uden at presse, stil gryden i koldt vand i 30 minutter, og sæt den på køl.${x}`, 'Næste dag er den fast som gelé under et låg af fedt.', 'Presser du, bliver den grumset. Et koldt vandbad køler langt hurtigere end køleskabet, og det er både sikrere og bedre.', 'Bliver den ikke til gelé, så er den stadig god. Kog den lidt ind.']);
const lys = [P(['Rist skrogene brune', 'ovn', 7, 37, 'Bred [kyllingeskrog@1500g] ud på en plade, og rist dem ved 200 °C i 35 minutter.', 'De er gyldne, og pladen har brune pletter.', 'Farven på benene bliver farven på fonden. Vil du have en lys fond, så spring over.', 'Er de blege, så giv dem 8 minutter mere.']), P(['Start koldt, og skum', 'simre', 2, 32, 'Dæk skrogene med [vand@3000ml:koldt vand], og varm langsomt op i 30 minutter. Skum det grå af toppen.', 'Overfladen er klar, og der er kun små bobler.', 'Koldt vand lader proteinet stige op samlet, så du kan fjerne det. Koger det hårdt, bliver det pisket rundt, og så er fonden uklar.', 'Koger det hårdt, så skru ned, og kom et glas koldt vand i.']), P(['Simr med grønt', 'simre', 1, 122, 'Kom [løg@200g+gulerod@150g+selleri@100g], i store stykker, og [timian@4g+laurbær@2stk+peber@1tsk] i, og lad det simre i 2 timer.', 'Der kommer en boble i ny og næ.', 'Grønt giver alt på to timer. Kommer det i fra begyndelsen, bliver fonden sød og træt. Ingen salt, for den skal kunne koges ind.', 'Er der fedt på toppen, så lad det være. Det er nemt at tage af koldt.'])];
const moerk = [P(['Rist skrogene to gange', 'ovn', 8, 57, 'Bred [kyllingeskrog@1500g] ud på en plade, og rist dem ved 210 °C i 40 minutter. Pensl dem med [tomatpuré@2spsk], og rist dem i 13 minutter mere.', 'De er mørkebrune, og tomaten er næsten sort i kanten.', 'Tomat har sukker og umami. Den anden gang i ovnen gør fonden mørk uden mel eller farve.', 'Er noget brændt, så skær det fra. Det bitre koger ud i det hele.']), P(['Start koldt, og skum', 'simre', 2, 34, 'Hæld 2 dl kogende vand på pladen, og skrab alt det brune løs. Dæk skrogene med det og [vand@3000ml:koldt vand], og varm langsomt op i 30 minutter. Skum toppen.', 'Overfladen er klar, og farven er allerede gylden.', 'Det brune på pladen er det bedste af det hele. Det må aldrig ende i vasken.', 'Koger det hårdt, så skru ned, og kom et glas koldt vand i.']), ['Brun grøntsagerne', 'gryde', 7, 12, 'Brun [løg@250g+gulerod@150g+selleri@100g], i store stykker, i [rapsolie@1spsk] på en pande i 10 minutter, til kanterne er mørke.', 'Snitfladerne er brune og blanke.', 'Rå grøntsager i en mørk fond smager af suppe. Brunede smager af stegeskorpe.', 'Er panden tør, så kom 1 spsk vand i, og skrab.'], P(['Simr med grønt', 'simre', 1, 152, 'Kom grønt, [timian@4g+laurbær@2stk+peber@1tsk] i fonden, og lad det simre i 2½ time.', 'Der kommer en boble i ny og næ.', 'Rolig varme trækker gelatine ud af brusk. Det er gelatinen, der gør saucen blank og klistrende på læberne.', 'Falder væsken under benene, så fyld op med vand.'])];
loeft('kyllingefondop', {
  t: ['Hjemmelavet kyllingefond', 'Mørk kyllingefond ristet to gange', 'Kyllingeglace, kogt ind til en blank lak'],
  s: ['Klar, rund og fuld af krop', 'Brun, dyb og klar til sauce', 'En hel gryde fond på ti teskefulde'],
  faar: ['Grunden under hver eneste gode sauce.', 'En fond, der allerede smager af sauce.', 'Små terninger i fryseren, der gør hver sauce bedre.'],
  oever: ['At simre roligt og skumme.', 'At riste ben og grønt i lag.', 'At koge ind uden at brænde på.'],
  koster: ['Næsten intet arbejde.', 'En bageplade mere.', 'En lang indkogning.'],
  foer: 'Holder sig tre dage på køl og seks måneder i fryseren.',
  st: [['Tynd', 'Kog den ind.'], ['Uklar', 'Den kogte for hårdt.'], ['Flad', 'Salt først, når du bruger den.']],
  dele: [
  ['Fond', [
    { h: 'Ristede skrog og grønt', t: [...lys, GIV('fond', si(''))] },
    { h: 'Skrog ristet to gange, og brunet grønt', t: [...moerk, GIV('fond', si(''))] },
    { h: 'Mørk fond, kogt dagen før', t: [...moerk.map(F), F(GIV('fond', si(' Lad den stå natten over.')))] }]],
  ['Styrke', [
    { h: 'Som den er', t: [] },
    { h: 'Kogt ind med en tredjedel', t: [TAG('fond', P(['Kog fonden ind', 'gryde', 6, 22, 'Løft fedtet af, og kog fonden ved god varme i 20 minutter uden låg.', 'Der er to tredjedele tilbage, og farven er mørkere.', 'Vandet damper væk, og smag og gelatine bliver tilbage. Derfor må der ikke være salt i endnu.', 'Blev den for stærk, så spæd med vand.']))] },
    { h: 'Kogt ind til glace', t: [TAG('fond', P(['Kog ind til glace', 'gryde', 6, 77, 'Løft fedtet af, og kog fonden ind i 75 minutter. Skift til en mindre gryde undervejs, og skru ned, når den tykner.', 'Boblerne er store og langsomme, og skeen får en brun hinde.', 'Næsten alt vandet er væk. En teske rækker langt.', 'Lugter den brændt, så hæld den straks over i en ny gryde uden at skrabe.']))] }]]],
  an: [['Del fonden i portioner', 'anret', 0, 3, 'Løft fedtet af, og hæld fonden i små beholdere på 2-3 dl. Skriv dato på, og frys dem, du ikke bruger inden for tre dage.', 'Fonden er klar og dirrer som gelé.', 'Små portioner tør hurtigt. En stor klump tør du aldrig op på en tirsdag.', 'Er den blød, så kog den ind med en tredjedel.'],
    ['Del fonden i portioner', 'anret', 0, 3, 'Hæld fonden i små beholdere på 2-3 dl. Skriv dato på, og frys dem, du ikke bruger inden for tre dage.', 'Fonden er brun og fast som gelé.', 'Gem fedtet i et glas. Det er godt til at stege kartofler i.', 'Er den blød, så kog den lidt mere ind.'],
    ['Pensl glacen på', 'anret', 0, 3, 'Følg tegningen. Hæld glacen i en isterningbakke, og gem en skefuld. Pensl den på stegt kød, eller rør en teske i en sauce, lige før du serverer.', 'Kold er den fast, og varm er den blank som lak.', 'Frys resten i terninger. Den er kogt meget ind og kan være kraftig, så smag, før du salter.', 'Er den for stiv, så varm den med lidt vand.']],
  pl: [[['klarsuppe', 98, 100, 0, .9, 'Klar fond', 'Øse', 'I varm skål.'], ['skiver', 98, 98, 0, .5, 'Gulerod fra fonden', 'Teske', 'Et par stykker.']],
    [['soe', 98, 106, 0, .8, 'Sauce på mørk fond', 'Ske', 'Under kødet.'], ['filet', 98, 96, 0, 1, 'Stegt kylling', 'Tang', 'I midten.']],
    [['filet', 98, 96, 0, 1.1, 'Stegt kylling', 'Tang', 'I midten.'], ['baand', 98, 98, 0, .8, 'Kyllingeglace', 'Pensel', 'Penslet på.'], ['prikker', 98, 134, 0, .8, 'Kyllingeglace', 'Teske', 'Rundt om.']]]
}); }

loeft('groentfond', {
  t: ['Grøntsagsfond af rester', 'Grøntsagsfond på ovnbagt grønt og tomat', 'Mørk løgbouillon med soja og æblecidereddike'],
  s: ['Let, sød og jordet', 'Brunere, rundere og med mere krop', 'Klar som te og dyb som en kødfond'],
  faar: ['Gratis fond af det, du ellers smider ud.', 'En fond, der kan bære en risotto alene.', 'En bouillon, som ingen tror er uden kød.'],
  oever: ['At brune og koge kort.', 'At bruge ovnen til smag.', 'At bygge umami uden kød.'],
  koster: ['En pose skræller fra fryseren.', 'En bageplade.', 'Tålmodighed med løgene.'],
  foer: 'Holder sig tre dage på køl og seks måneder i fryseren.',
  st: [['Bitter', 'Den kogte for længe.'], ['Flad', 'En skefuld soja.'], ['For sød', 'Lidt eddike.']],
  dele: [
  ['Bund', [
    { h: 'Grønt brunet i gryden', t: [GIV('bund', ['Brun grøntsagerne', 'gryde', 7, 13, 'Brun [løg@250g+gulerod@200g+selleri@150g+porre@100g], i små stykker, i [rapsolie@1spsk] i 10 minutter. Rist [tomatpuré@1spsk] med i 1 minut.', 'Bunden af gryden er brun, og det dufter sødt.', 'Små stykker giver smagen hurtigt fra sig. Det brune i bunden giver fonden farve og dybde.', 'Er bunden ved at blive sort, så kom straks 1 dl vand i, og skrab.'])] },
    { h: 'Grønt og tomat bagt i ovnen', t: [GIV('bund', P(['Bag grøntsagerne mørke', 'ovn', 8, 47, 'Vend [løg@300g+gulerod@200g+selleri@150g+tomat@200g], i grove stykker, med [rapsolie@2spsk+tomatpuré@1spsk], og bag dem ved 220 °C i 45 minutter.', 'Kanterne er mørkebrune, og tomaten er skrumpet.', 'Ovnen bruner alle sider på én gang, og vandet fra grøntsagerne damper væk. Det smager af sauce.', 'Er de blege, så giv dem 10 minutter mere.']))] },
    { h: 'Løg stegt næsten sorte', t: [GIV('bund', P(['Brænd løgene', 'pande', 8, 16, 'Halvér [løg@400g], med skal, og læg dem med snitfladen ned på en tør, meget varm pande i 14 minutter.', 'Snitfladen er sort som kul, og resten er blødt.', 'Det lyder forkert, men det sorte giver farve og en let røget smag. Vietnamesere og franskmænd gør det samme.', 'Ryger det voldsomt, så skru ned til 7.'])), GIV('bund', ['Brun gulerod og selleri', 'gryde', 7, 11, 'Brun [gulerod@200g+knoldselleri@150g], i tern, i [rapsolie@1spsk] i 9 minutter.', 'Ternene er brune på mindst to sider.', 'Løgene giver det mørke, og rødderne giver det søde. De har brug for hver sin varme.', 'Er panden tør, så kom 1 tsk olie i.'])] }]],
  ['Fond', [
    { h: 'Kogt i 45 minutter', t: [TAG('bund', P(['Simr kort', 'simre', 3, 47, 'Dæk grøntsagerne med [vand@2000ml:koldt vand], tilsæt [persille@10g+laurbær@2stk], og lad det simre i 45 minutter.', 'Vandet er gyldent og dufter af suppe.', 'Grøntsager har givet det meste efter 45 minutter. Derefter kan fonden blive bitter. Undgå kål og broccoli.', 'Er den bleg, så rør 1 tsk soja i.'])), ['Si fonden', 'si', 0, 4, 'Hæld fonden gennem en si, og tryk let på grøntsagerne med en ske.', 'Grøntsagerne er bløde og smager af ingenting.', 'Her må du godt trykke. Der er intet protein, som kan gøre den grumset.', 'Er den tynd, så kog den ind i 10 minutter.']] }, 0,
    { h: 'Med soja, laurbær og eddike', t: [TAG('bund', P(['Simr kort', 'simre', 3, 47, 'Dæk det hele med [vand@2000ml:koldt vand], tilsæt [persille@10g+laurbær@2stk+peber@0.5tsk+stjerneanis@0.5stk], og lad det simre i 45 minutter.', 'Vandet er brunt og klart som te.', 'Stjerneanis og brunede løg gør en suppe mere kødfuld. Bruger du mere, smager det af lakrids.', 'Smager den af lakrids, så tag anisen op med det samme.'])), ['Si, og giv bouillonen dybde', 'si', 0, 6, 'Si bouillonen gennem et klæde uden at trykke. Rør [sojasauce@2spsk+æblecidereddike@1tsk+salt@0.5tsk] i.', 'Den er klar, mørk og blank.', 'Soja giver umami, og eddike løfter det tunge. Uden syre smager den kun af løg.', 'Er den for salt, så rør ½ dl vand i.']] }]]],
  an: [['Køl og gem', 'anret', 0, 2, 'Køl fonden hurtigt i et koldt vandbad, og fyld den i små beholdere med dato.', 'Den er gylden og klar i glasset.', 'Salt den først, når du bruger den. Så kan den koges ind uden at blive for salt.', 'Er den uklar, så er den stadig god til supper.'],
    ['Køl og gem', 'anret', 0, 2, 'Køl fonden hurtigt i et koldt vandbad, og fyld den i små beholdere med dato.', 'Den er brun og let sød.', 'Brug den, hvor du ellers ville bruge kødfond. Tomaten gør den stærk nok.', 'Er den uklar, så er den stadig god til supper.'],
    ['Server bouillonen som te', 'anret', 0, 3, 'Følg tegningen. Hæld den rygende varme bouillon i små, varme skåle over [forårsløg@20g], i fine ringe.', 'Den damper og er klar helt til bunden.', 'En lille skål som første servering vækker appetitten. Hæld den op ved bordet.', 'Er den kølet af, så varm den igen. Lunken bouillon er trist.']],
  pl: [[['klarsuppe', 98, 100, 0, .9, 'Grøntsagsfond', 'Øse', 'I varm skål.'], ['tern', 98, 98, 0, .7, 'Grønt', 'Ske', 'I midten.']],
    [['klarsuppe', 98, 100, 0, .9, 'Fond på bagt grønt', 'Øse', 'I varm skål.'], ['tern', 98, 98, 0, .7, 'Bagt grønt', 'Ske', 'I midten.']],
    [['klarsuppe', 98, 100, 0, .9, 'Mørk løgbouillon', 'Kande', 'Hældt ved bordet.'], ['ringe', 98, 98, 0, .8, 'Forårsløg', 'Fingre', 'I skålen først.']]]
});
})();
