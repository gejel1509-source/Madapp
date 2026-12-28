/* Løftede retter, hold 12: saucer, syltetøj til mad og krydderier. Formatet står i niveau.js, de fælles trin i byggesten.js */
(() => {
const B = BYGGESTEN;

loeft('tomatsauce', {
  t: ['Tomatsauce på få ting', 'Tomatsauce med langsomt hvidløg og ristet tomatpuré', 'Tomatsauce af både mørkt kogte og friske tomater'],
  s: ['Ren, sød tomat rundet af smør', 'Dybere, med mild sødme fra hvidløg', 'Mørk som ragù og frisk som sommer i samme ske'],
  faar: ['En sauce, der er bedre end de fleste, og som passer sig selv.', 'Mere krop uden mere arbejde.', 'To smage af tomat, der løfter hinanden.'],
  oever: ['At lade få råvarer tale.', 'At bygge en bund i olie.', 'At lægge noget friskt i en lang kogt sauce.'],
  koster: ['En gryde.', 'Et par ekstra hvidløg.', 'Ovnen til de friske tomater.'],
  foer: 'Holder sig tre dage på køl og tre måneder i fryseren.',
  st: [['Sur', 'Lidt smør og et nip sukker.'], ['Flad', 'Salt i to omgange.'], ['Tynd', 'Kog den ti minutter uden låg.']],
  dele: [
  ['Tomat', [
    { h: 'Dåsetomat, smør og et helt løg', t: [GIV('sauce', P(['Simr med smør og løg', 'simre', 3, 40, 'Skær [løg@150g] i to, og læg det i en gryde med [hakkede tomater@800g+smør@60g+salt@1tsk]. Lad det simre i 40 minutter, og rør en gang imellem.', 'Smørret ligger som små gyldne dråber, og saucen dækker en ske.', 'Smør runder syren, og løget giver sødme uden at fylde. Køb de bedste dåsetomater, du kan. De er hele retten.', 'Hænger den på, så skru ned, og rør 2 spsk vand i.']))] },
    { h: 'Med hvidløg og ristet tomatpuré', t: [['Steg hvidløget langsomt gyldent', 'gryde', 3, 9, 'Læg [hvidløg@4fed], i tynde skiver, i [olivenolie@3spsk], og varm langsomt op i 6 minutter. Rist [tomatpuré@2spsk] med i 2 minutter.', 'Hvidløget er lysegyldent, og olien er rød.', 'Fra kold olie bliver hvidløget sødt. Puréen skal steges, til den dufter af mørk karamel.', 'Er hvidløget brunt, så begynd igen. Det bliver bittert.'], GIV('sauce', P(['Simr med smør og løg', 'simre', 3, 40, 'Skær [løg@150g] i to, og læg det i gryden med [hakkede tomater@800g+smør@40g+salt@1tsk+basilikum@4g:basilikumstilke]. Lad det simre i 40 minutter, og rør en gang imellem.', 'Fedtet ligger som røde dråber, og saucen dækker en ske.', 'Stilkene har også meget smag, og de tåler at koge. Tag dem op sammen med løget.', 'Hænger den på, så skru ned, og rør 2 spsk vand i.']))] }, 1]],
  ['Finish', [
    { h: 'Frisk basilikum', t: [TAG('sauce', ['Fjern løget, og rør', 'rør', 0, 2, 'Tag løget op. Riv [basilikum@8g] i stykker med fingrene, og rør det i.', 'Bladene falder lige sammen.', 'Kogt basilikum smager af hø. Varmen fra saucen er nok. Løget er i øvrigt lækkert på ristet brød.', 'Er basilikummen sort, så er saucen for varm. Vent et øjeblik.'])] },
    { h: 'Basilikum og god olie', t: [TAG('sauce', ['Fjern løget, og blank den', 'rør', 0, 3, 'Tag løg og stilke op. Rør [basilikum@8g:basilikumblade], revet, og [olivenolie@1spsk] i.', 'Saucen er blank og hænger på skeen.', 'Kogt olie giver krop, og rå olie giver duft. Den samme flaske gør to forskellige ting.', 'Skiller olien ud, så rør 2 spsk pastavand i.'])] },
    { h: 'Bagte cherrytomater vendt i', t: [P(['Bag cherrytomaterne', 'ovn', 7, 27, 'Vend [cherrytomat@300g] med [olivenolie@1spsk+salt@0.25tsk], og bag dem ved 200 °C i 25 minutter.', 'Skindet er sprunget, og de er mørke i pletter.', 'De får kun halv tid. De skal være søde og stadig smage af frisk tomat.', 'Er de hele, så giv dem 5 minutter mere.']), TAG('sauce', ['Vend de friske i til sidst', 'rør', 0, 3, 'Tag løg og stilke op. Vend cherrytomater og [basilikum@8g:basilikumblade], revet, i, og rør kun to gange.', 'Hele tomater i en mørk sauce.', 'Når tomaten springer i munden, smager den lange sauce ny igen. Det er hele tricket.', 'Falder tomaterne ud, så er det stadig en god sauce.'])] }]]],
  an: [['Smag på saltet igen', 'smag', 0, 1, 'Smag til med [salt@0.13tsk]. Vend den med pasta i gryden, eller hæld den på glas.', 'Den er sød først og syrlig til sidst.', 'Salt gør tomat sødere. Smag, salt lidt, og smag igen.', 'Er den for syrlig, så rør 10 g smør mere i.'],
    ['Smag på saltet igen', 'smag', 0, 1, 'Smag til med [salt@0.13tsk]. Vend den med pasta og lidt pastavand i 1 minut.', 'Saucen klæber til pastaen, og der er ingen pøl i bunden.', 'Pastavand har stivelse og salt. Det er limen mellem sauce og pasta.', 'Er den for tyk, så kom mere pastavand i.'],
    ['Anret', 'anret', 0, 3, 'Følg tegningen. Læg saucen i en dyb tallerken, og læg pasta eller bagt fisk ovenpå. Læg tre cherrytomater øverst, og drys med [flagesalt@0.25tsk].', 'Mørk sauce under og blanke tomater øverst.', 'Saucen nederst. Så ser man, hvad den er til, og alle får den med.', 'Er den stiv, så rør 2 spsk varmt vand i.']],
  pl: [[['pasta', 98, 96, 0, 1.2, 'Pasta', 'Tang', 'Snoet.'], ['soe', 98, 98, 0, .5, 'Tomatsauce', 'Ske', 'Vendt i.'], ['blade', 98, 88, 0, .8, 'Basilikum', 'Fingre', 'Til sidst.']],
    [['pasta', 98, 96, 0, 1.2, 'Pasta', 'Tang', 'Snoet.'], ['soe', 98, 98, 0, .5, 'Tomatsauce', 'Ske', 'Vendt i.'], ['blade', 98, 88, 0, .8, 'Basilikum', 'Fingre', 'Til sidst.']],
    [['soe', 98, 104, 0, .95, 'Mørk tomatsauce', 'Bagsiden af en ske', 'Nederst.'], ['pasta', 98, 96, 0, 1, 'Pasta', 'Tang', 'Snoet højt.'], ['aerter', 104, 86, 0, .6, 'Bagte tomater', 'Ske', 'Øverst.'], ['blade', 90, 84, 0, .6, 'Basilikum', 'Pincet', 'Til sidst.']]]
});

{ const lage = (v, x, h) => TAG('loeg', P(['Hæld varm lage på', 'gryde', 7, 37, `Kog ${v} op${x}, og hæld det over løgene. Lad det stå i 30 minutter, før du bruger det.`, 'Løgene er dækket og skifter langsomt til knaldrødt.', h, 'Flyder løgene op, så læg et lille låg eller en ske ovenpå.']));
loeft('syltedeloeg', {
  t: ['Syltede rødløg', 'Syltede rødløg med laurbær, nelliker og appelsin', 'Syltede løgskaller i rødbedelage'],
  s: ['Sursøde, sprøde og knaldrøde', 'Krydret, rund og let frugtig', 'Små skåle af løg, mørkerøde og blanke'],
  faar: ['Et glas, der løfter alt fra leverpostej til tacos.', 'En lage, der smager af mere end sukker og eddike.', 'Pynt, der også smager. Du kan fylde dem.'],
  oever: ['At skære papirtyndt.', 'At krydre en lage.', 'At skære rent og bruge farve.'],
  koster: ['En lille gryde.', 'Tre krydderier.', 'En kniv og lidt ro.'],
  foer: 'Holder sig tre uger på køl i et rent glas.',
  st: [['For sure', 'Lidt mere sukker i lagen.'], ['Bløde', 'Lagen var for varm, eller løgene for tynde.'], ['Flade', 'Salt i lagen.']],
  dele: [
  ['Løg', [
    { h: 'I papirtynde ringe', t: [GIV('loeg', ['Skær løgene papirtyndt', 'skær', 0, 6, 'Skær [rødløg@300g] i 1 mm tynde ringe, og kom dem i et rent glas, der er skoldet med kogende vand.', 'Ringene er næsten gennemsigtige.', 'Tynde ringe suger lagen på en halv time. Tykke skal have et døgn.', 'Glider løget, så skær en flad side på det først.'])] }, 0,
    { h: 'Halve løg skilt i skaller', t: [GIV('loeg', ['Skil løgene i skaller', 'skær', 0, 11, 'Halvér [skalotteløg@350g], pil dem, og skil lagene ad til små skåle. Kom dem i et rent glas, der er skoldet med kogende vand.', 'Skallerne er hele og kan ligge på en tallerken.', 'De yderste er store, og de inderste er små. Tre størrelser ser naturligt ud.', 'Sidder lagene fast, så læg dem i varmt vand i 2 minutter.'])] }]],
  ['Lage', [
    { h: 'Eddike, vand og sukker', t: [lage('[æblecidereddike@150ml+vand@100ml+sukker@50g+salt@1.5tsk]', '', 'Syren vender løgets farve fra lilla til rød og tager det skarpe. Varmen gør det på minutter i stedet for dage.')] },
    { h: 'Med appelsin og krydderier', t: [lage('[æblecidereddike@150ml+vand@80ml+sukker@50g+salt@1.5tsk+laurbær@2stk+nelliker@3stk+appelsin@0.25stk:en strimmel appelsinskal]', ', lad den trække i 3 minutter', 'Nelliker og laurbær hører til kød og fisk. Appelsinskal gør det friskt i stedet for juleagtigt.')] },
    { h: 'Farvet med rødbede', t: [lage('[æblecidereddike@150ml+vand@100ml+sukker@50g+salt@1.5tsk+rødbede@60g:revet rødbede+peber@0.5tsk]', ', lad den trække i 4 minutter, og si den', 'Rødbeden giver en farve, som løget aldrig selv kan få, og en smule jord, der passer til fisk.')] }]]],
  an: [['Brug dem', 'anret', 0, 1, 'Løft løgene op med en gaffel, og lad dem dryppe af. Resten på køl under lage.', 'De er knaldrøde og knaser stadig.', 'Bedst næste dag. Gem lagen, og brug den i en dressing.', 'Er de blevet bløde, så brug dem i en salat.'],
    ['Brug dem', 'anret', 0, 1, 'Løft løgene op med en gaffel, og lad dem dryppe af. Resten på køl under lage.', 'De er mørkerøde og dufter af krydderi.', 'Lagen er en færdig vinaigrette. Pisk tre dele olie i.', 'Er de blevet bløde, så brug dem i en salat.'],
    ['Læg dem som skåle', 'anret', 0, 2, 'Følg tegningen. Dup skallerne tørre, og læg dem med hulningen opad. Fyld dem med en dråbe urteolie, creme eller sky.', 'Små, mørkerøde skåle, der står selv.', 'De holder på saucen, så gæsten får syre og sauce i samme bid.', 'Vælter de, så skær en tynd flade under dem.']],
  pl: [[['broed', 98, 100, -8, .95, 'Rugbrød', 'Kniv', 'I midten.'], ['ringe', 98, 96, 0, .9, 'Syltede rødløg', 'Gaffel', 'Afdryppet.']],
    [['skiver', 94, 98, 0, 1.1, 'Koldt kød', 'Tang', 'I midten.'], ['ringe', 104, 90, 0, .9, 'Krydrede rødløg', 'Gaffel', 'Ovenpå.']],
    [['fisk', 96, 100, 0, 1.1, 'Fisk', 'Palet', 'I midten.'], ['skaale', 100, 90, 0, 1, 'Løgskaller', 'Pincet', 'Hulningen opad.'], ['olie', 100, 126, 0, .7, 'Urteolie', 'Teske', 'I skallerne.']]]
}); }

loeft('remoulade', {
  t: ['Hjemmerørt remoulade', 'Remoulade med syltet blomkål, æble og ristet karry', 'Remoulade i lag: karrycreme, syltet grønt og sprøde kapers'],
  s: ['Sprød, syrlig og mild af karry', 'Mere bid, mere frugt og en varm krydring', 'Glat, sprødt og surt i samme mundfuld'],
  faar: ['Den bedste grund til at spise fiskefilet.', 'En remoulade, der smager af mere end karry.', 'Den mest danske sauce, som du aldrig har set den.'],
  oever: ['At skære meget små tern.', 'At hurtigsylte grønt og riste karry.', 'At skille en sauce ad og samle den på tallerkenen.'],
  koster: ['En skarp kniv og lidt tålmodighed.', 'En lille gryde.', 'En stegepande og en sprøjteflaske.'],
  foer: 'Bedst efter en time. Holder sig tre dage på køl.',
  st: [['Sød', 'Mere eddike og sennep.'], ['Flad', 'Mere karry, ristet først.'], ['Tynd', 'Klem grøntsagerne tørre.']],
  dele: [
  ['Grønt', [
    { h: 'Råt grønt i små tern', t: [GIV('groent', ['Skær små, ens tern', 'skær', 0, 11, 'Skær [gulerod@40g+blomkål@50g+cornichoner@50g] i tern på 2-3 mm, og hak [kapers@1spsk].', 'Ternene er på størrelse med et riskorn og ens.', 'De skal kunne mærkes uden at fylde. Det er et godt sted at øve det, franskmænd kalder brunoise.', 'Er de store, så hak dem over en gang til.'])] },
    { h: 'Hurtigsyltet grønt og æble', t: [P(['Hurtigsylt grøntsagerne', 'gryde', 7, 24, 'Skær [gulerod@40g+blomkål@60g] i tern på 2-3 mm. Kog [æblecidereddike@60ml+vand@40ml+sukker@1.5spsk+salt@0.5tsk] op, hæld det over, og lad det trække i 15 minutter.', 'De er syrlige og knaser stadig.', 'Syltet grønt giver syren indefra. Så skal der mindre eddike i cremen, og den bliver tykkere.', 'Er de for sure, så skyl dem kort.']), GIV('groent', ['Skær æble og agurk', 'skær', 0, 7, 'Skær [æble@40g+cornichoner@40g] i tern på 2-3 mm, hak [kapers@1spsk], og klem alt det syltede tørt.', 'Alt er småt, tørt og ens.', 'Æble giver frisk sødme i stedet for sukker. Tørt grønt holder cremen tyk.', 'Er det vådt, så klem det i et klæde.'])] }, 1]],
  ['Creme', [
    { h: 'Mayonnaise og cremefraiche', t: [GIV('creme', ['Rist karryen, og rør', 'rør', 3, 5, 'Rist [karry@1tsk] på en tør pande i 20 sekunder. Rør den med [mayonnaise@100g+cremefraiche@75g+sennep@1tsk+sukker@1tsk+hvidvinseddike@2tsk+salt@0.25tsk].', 'Cremen er lysegul og glat.', 'Rå karry smager støvet. Tyve sekunder på panden vækker den. Længere brænder den.', 'Er den gullig-brun og bitter, så begynd igen.'])] },
    { h: 'Med karry ristet i olie', t: [GIV('creme', ['Rist karry i olie', 'pande', 3, 7, 'Varm [karry@1.5tsk+gurkemeje@0.25tsk] i [rapsolie@1spsk] i 1 minut, og køl det. Rør det med [mayonnaise@90g+cremefraiche@75g+sennep@1.5tsk+hvidvinseddike@1tsk+salt@0.25tsk].', 'Cremen er varm gul uden prikker.', 'Farve og smag i karry opløses i fedt. Olien trækker mere ud end en tør pande.', 'Er den fedtet, så rør 1 spsk cremefraiche mere i.'])] },
    { h: 'Glat karrycreme og sprøde kapers', t: [['Steg kapers sprøde', 'pande', 6, 6, 'Dup [kapers@2spsk] helt tørre, og steg dem i [rapsolie@3spsk] i 3 minutter. Løft dem op på papir, og gem olien.', 'De har åbnet sig som små blomster og er sprøde.', 'Den salte olie bruges i cremen, så intet går til spilde.', 'Sprøjter de, så var de våde. Læg låg på med det samme.'], GIV('creme', ['Rør en glat karrycreme', 'pande', 3, 7, 'Varm [karry@1.5tsk+gurkemeje@0.25tsk] i 1 spsk af olien i 1 minut, og køl det. Rør det med [mayonnaise@100g+cremefraiche@50g+sennep@1.5tsk+citron@0.25stk:citronsaft].', 'Cremen er helt glat og tyk nok til at sprøjte.', 'Når grøntsagerne ligger for sig, skal cremen være helt glat. Kontrasten er pointen.', 'Er den tynd, så stil den på køl i 15 minutter.'])] }]]],
  an: [TAG('groent creme', ['Rør den sammen', 'rør', 0, 2, 'Vend grøntsagerne i cremen, og lad den gerne trække på køl, mens du laver resten.', 'Den er tyk, gul og fuld af små stykker.', 'Efter en time har grøntsagerne givet syre til cremen, og cremen har givet krydderi til dem.', 'Er den blevet tynd, så rør 1 spsk mayonnaise i.']),
    TAG('groent creme', ['Rør den sammen', 'rør', 0, 2, 'Vend grøntsagerne i cremen, og smag til med [salt@0.13tsk].', 'Den er tyk, varm gul og fuld af små stykker.', 'Den behøver ikke at trække. Det syltede har allerede smag.', 'Er den blevet tynd, så rør 1 spsk mayonnaise i.']),
    TAG('groent creme', ['Læg den i lag', 'anret', 0, 4, 'Følg tegningen. Læg fisken på tallerkenen, sæt prikker af karrycreme ved siden af, og læg det syltede grønt på toppen. Drys med sprøde kapers og [dild@4g].', 'Gult, grønt og sprødt, og alle dele kan ses.', 'Alt er remoulade, men du smager hver ting for sig. Sådan arbejder moderne køkkener med gamle retter.', 'Løber cremen ud, så er den for tynd. Rør mayonnaise i.'])],
  pl: [[['fisk', 88, 96, 0, 1.1, 'Stegt fisk', 'Palet', 'Lidt til venstre.'], ['klat', 132, 114, 0, 1, 'Remoulade', 'Ske', 'Ved siden af.']],
    [['fisk', 88, 96, 0, 1.1, 'Stegt fisk', 'Palet', 'Lidt til venstre.'], ['klat', 132, 114, 0, 1, 'Remoulade', 'Ske', 'Ved siden af.'], ['tern', 132, 110, 0, .5, 'Syltet grønt', 'Ske', 'På toppen.']],
    [['fisk', 90, 98, 0, 1.1, 'Stegt fisk', 'Palet', 'Lidt til venstre.'], ['prikker', 126, 124, 0, 1.1, 'Karrycreme', 'Sprøjteflaske', 'I tre størrelser.'], ['tern', 92, 90, 0, .6, 'Syltet grønt', 'Ske', 'På fisken.'], ['krummer', 116, 88, 0, .7, 'Sprøde kapers', 'Fingre', 'Til sidst.'], ['kvist', 88, 80, 0, .6, 'Dild', 'Pincet', 'Til sidst.']]]
});

{ const WARN = 'Blommerne bliver kun 65-70 °C varme. Brug pasteuriserede æggeblommer til gravide, små børn, ældre og svækkede.';
loeft('hollandaise', {
  warn: WARN,
  t: ['Hollandaise', 'Hollandaise med reduktion af skalotteløg og peber', 'Hollandaise på brunet smør med hasselnød og æble'],
  s: ['Varmt smør med frisk citron', 'Mere syre og smag af skalotteløg', 'Nøddeagtig, let og med æblets syre'],
  faar: ['Den mest frygtede sauce, lavet uden frygt.', 'Dybden fra det klassiske franske køkken.', 'En sauce, som gæsterne husker.'],
  oever: ['At piske blommer til den rigtige varme.', 'At koge en reduktion og bruge den.', 'At bytte smør ud med brunet smør uden at skille.'],
  koster: ['En skål over en gryde.', 'En lille gryde mere.', 'En reduktion af æble.'],
  foer: 'Den skal spises frisk. Den kan holdes lun i en termokande i en time.',
  st: [['Tung', 'Mere citron og en teske vand.'], ['Tynd', 'Blommerne blev ikke varme nok.'], ['Grynet', 'De blev for varme. Blend med koldt vand.']],
  dele: [
  ['Syre', [
    { h: 'Vand og citron', t: [GIV('syre', ['Pres citronen', 'skær', 0, 2, 'Pres saften af [citron@0.5stk], og si den. Bland den med [vand@2spsk].', 'Der er ingen kerner i.', 'Vandet giver blommerne plads til smørret og bliver til damp, der løfter saucen.', 'Er citronen tør, så brug en hel.'])] },
    { h: 'Reduktion af eddike og løg', t: [GIV('syre', ['Kog en reduktion', 'gryde', 5, 9, 'Kog [hvidvinseddike@3spsk+vand@4spsk+skalotteløg@20g], hakket, med [peber@0.5tsk:knust peber+laurbær@1stk] ind til 3 spsk i 7 minutter. Si den.', 'Der er kun et par skefulde tilbage, og det lugter skarpt.', 'Løg, peber og laurbær giver smag til syren. Sådan begynder de store franske smørsaucer.', 'Er der under 2 spsk tilbage, så kom lidt vand i.'])] },
    { h: 'Reduktion af æble og eddike', t: [GIV('syre', ['Kog æble og eddike ind', 'gryde', 6, 11, 'Kog [æblejuice@120ml+æblecidereddike@2spsk+skalotteløg@20g], hakket, ind til 3 spsk i 9 minutter, og si den.', 'Den er blank og smager både sødt og surt.', 'Brunet smør smager af nød, og nød og æble hører sammen. Sødmen er lille, men den kan mærkes.', 'Er den blevet til sirup, så rør 1 spsk vand i.'])] }]],
  ['Smør', [
    { h: 'Smeltet smør', t: [GIV('smoer', ['Smelt smørret', 'gryde', 2, 6, 'Smelt [smør@200g] ved lav varme i 3-4 minutter, og hold det håndvarmt, omkring 50 °C.', 'Det er klart øverst og hvidt i bunden.', 'Er smørret for varmt, koger det blommerne. Er det for koldt, stivner saucen. En finger skal kunne holde det ud.', 'Er det blevet for varmt, så stil gryden i koldt vand et øjeblik.'])] }, 0,
    { h: 'Brunet smør', t: [GIV('smoer', P(['Brun og køl smørret', 'gryde', 5, 17, 'Brun [smør@200g] i 6-7 minutter, til det dufter af nødder. Hæld det i en kande med kornene, og køl det til ca. 50 °C i 8 minutter.', 'Det er gyldenbrunt og kun håndvarmt.', 'Kornene er smagen og skal med. Brunet smør har mindre vand, så reduktionen er vigtig.', 'Er kornene sorte, så begynd igen.']))] }]],
  ['Pisket sauce', [
    { h: 'Blommer pisket over vandbad', t: [TAG('syre smoer', ['Pisk blommerne tykke', 'pisk', 2, 6, 'Pisk [æg@3stk:æggeblommer] med syren i en skål over simrende vand, til de er 65-70 °C.', 'Du kan se bunden af skålen, når du trækker piskeriset.', 'Blommerne skal være tykke, før smørret kommer i. Det er her, saucen bliver luftig og sikker mod at skille.', 'Begynder den at gryne, så løft skålen væk, og pisk en isterning i.']), ['Pisk smørret i dråber', 'pisk', 1, 6, 'Tag skålen af. Pisk smørret i, først dråbevis og så i en tynd stråle. Smag til med [salt@0.5tsk+cayennepeber@0.13tsk].', 'Den er tyk, blank og falder i et bånd.', 'Cayenne kan ikke smages, men saucen er flad uden. Den vækker fedtet.', 'Skiller den, så pisk den langsomt i en ny blomme med 1 tsk vand.']] }, 0, 0]]],
  an: [['Server den lun', 'anret', 0, 1, 'Hæld den over med det samme, eller hold den lun i en termokande, skyllet med varmt vand.', 'Den dækker maden som et tæppe.', 'Under 45 grader stivner den, og over 70 skiller den. Lunt er det eneste rigtige.', 'Er den for tyk, så pisk 1 tsk varmt vand i.'],
    ['Server den lun', 'anret', 0, 1, 'Hæld den over med det samme, og drys med [persille@4g], hakket.', 'Den dækker maden og står blankt.', 'Med estragon i stedet for persille hedder den bearnaise. Nu kan du begge dele.', 'Er den for tyk, så pisk 1 tsk varmt vand i.'],
    ['Anret', 'anret', 0, 3, 'Følg tegningen. Læg en stor skefuld sauce, læg det varme grønt over, og riv [hasselnødder@15g] fint ud over det hele.', 'Gylden sauce med små brune prikker.', 'Hasselnød fortæller gæsten, hvad det er, de smager i smørret.', 'Er den stivnet, så pisk den over vandbadet i 30 sekunder.']],
  pl: [[['staenger', 98, 98, 0, 1.2, 'Asparges', 'Tang', 'På række.'], ['soe', 98, 98, 0, .5, 'Hollandaise', 'Ske', 'Hen over.']],
    [['staenger', 98, 98, 0, 1.2, 'Asparges', 'Tang', 'På række.'], ['soe', 98, 98, 0, .5, 'Hollandaise', 'Ske', 'Hen over.'], ['krummer', 98, 94, 0, .6, 'Persille', 'Fingre', 'Til sidst.']],
    [['soe', 98, 104, 0, .85, 'Brun hollandaise', 'Bagsiden af en ske', 'Nederst.'], ['staenger', 98, 98, 0, 1.1, 'Asparges', 'Tang', 'Halvt i saucen.'], ['krummer', 98, 92, 0, 1, 'Hasselnød', 'Rivejern', 'Til sidst.']]]
}); }

loeft('salsaverde', {
  t: ['Salsa verde', 'Salsa verde med syrede skalotteløg og ristet rasp', 'Salsa verde med grøn olie, citronfilet og sprøde kapers'],
  s: ['Skarp, salt og dybt grøn', 'Mere bid og små, syrlige løg', 'Tre slags syre og en knaldgrøn olie'],
  faar: ['En skefuld, der kan redde næsten enhver tung ret.', 'Knas i en sauce, der plejer at være blød.', 'En sauce, der er flot nok til at stå alene.'],
  oever: ['At bruge ansjos som krydderi.', 'At bygge syre og knas i en urtesauce.', 'At filere citron og lægge lag af smag.'],
  koster: ['Et bræt og en kniv.', 'En pande mere.', 'Lidt fingerfærdighed med citronen.'],
  foer: 'Bedst samme dag. Holder sig to dage på køl.',
  st: [['For salt', 'Mere persille og citron.'], ['Skarp', 'Mere olie.'], ['Flad', 'En ansjos mere.']],
  dele: [
  ['Urter', [
    { h: 'Hakket persille og mynte', t: [GIV('urt', ['Hak urterne rent', 'skær', 0, 8, 'Tør [persille@40g+mynte@8g] helt, saml dem til en fast bunke, og hak dem fint med en skarp kniv.', 'Stykkerne er små og tørre, og brættet er ikke grønt.', 'Er brættet grønt, er smagen blevet på brættet. En skarp kniv skærer, og en sløv maser.', 'Er urterne våde, så dup dem i et klæde.'])] }, 0,
    { h: 'Halvt hakket og halvt i en grøn olie', t: [GIV('urt', ['Hak halvdelen', 'skær', 0, 6, 'Hak [persille@25g+mynte@6g] fint med en skarp kniv.', 'Stykkerne er små og tørre.', 'Den hakkede halvdel giver bid og frisk smag. Resten bliver til farve.', 'Er urterne våde, så dup dem i et klæde.']), ['Blend en hurtig grøn olie', 'blend', 0, 7, 'Hæld kogende vand over [persille@25g] i en si, skyl koldt, og klem helt tørt. Blend med [olivenolie@100ml] i 2 minutter, og si den.', 'Olien er knaldgrøn og klar.', 'Det kogende vand låser farven. Så er saucen stadig grøn, når gæsterne tager to gange.', 'Er den uklar, så lad den stå, og hæld det klare fra.']] }]],
  ['Salt og syre', [
    { h: 'Kapers, ansjos og citron', t: [GIV('salt', ['Hak en salt pasta', 'skær', 0, 5, 'Hak [kapers@1.5spsk+ansjos@4stk+hvidløg@1fed] sammen til en pasta. Rør med [sennep@1tsk+citron@0.5stk:citronsaft og revet skal+olivenolie@100ml].', 'Ansjosen er smeltet helt væk.', 'Ansjos smager ikke af fisk her. Den er salt og dybde, og ingen kan gætte, at den er i.', 'Er pastaen grov, så træk den ud med siden af kniven.'])] },
    { h: 'Med syrede løg og ristet rasp', t: [P(['Syr løgene i citron', 'hvil', 0, 17, 'Hak [skalotteløg@30g] fint, og lad det trække i [citron@0.75stk:citronsaft og revet skal] i 15 minutter.', 'Løget er blødt, blankt og lyserødt.', 'Syren tager det skarpe i løget, og løget bærer syren rundt i saucen.', 'Smager det råt, så giv det 10 minutter mere.']), ['Rist raspen', 'pande', 5, 6, 'Rist [rasp@20g] i [olivenolie@1spsk] i 4 minutter.', 'Den er gylden og tør.', 'Rasp giver knas og suger lidt af olien, så saucen bliver liggende på maden.', 'Er den mørk, så begynd igen.'], GIV('salt', ['Hak en salt pasta', 'skær', 0, 5, 'Hak [kapers@1.5spsk+ansjos@4stk+hvidløg@1fed] sammen til en pasta. Rør med løgene, [sennep@1tsk+olivenolie@90ml].', 'Ansjosen er smeltet helt væk.', 'Ansjos smager ikke af fisk her. Den er salt og dybde, og ingen kan gætte, at den er i.', 'Er pastaen grov, så træk den ud med siden af kniven.'])] },
    { h: 'Med citronfilet og sprøde kapers', t: [['Steg kapers sprøde', 'pande', 6, 6, 'Dup [kapers@2spsk] helt tørre, og steg dem i [olivenolie@3spsk] i 3 minutter. Løft dem op på papir.', 'De har åbnet sig som små blomster og er sprøde.', 'Sprøde kapers er salt og knas på samme tid.', 'Sprøjter de, så var de våde. Læg låg på med det samme.'], ['Filér citronen', 'skær', 0, 7, 'Skær skal og alt det hvide af [citron@1stk], og skær de rene bidder ud mellem hinderne. Skær dem i små tern.', 'Der er intet hvidt tilbage på bidderne.', 'Små lommer af ren syre. De springer i munden i stedet for at gøre det hele surt.', 'Falder bidderne fra hinanden, så brug saften.'], GIV('salt', ['Hak en salt pasta', 'skær', 0, 4, 'Hak [ansjos@4stk+hvidløg@1fed] til en pasta, og rør den med [sennep@1tsk].', 'Ansjosen er smeltet helt væk.', 'Ansjos smager ikke af fisk her. Den er salt og dybde, og ingen kan gætte, at den er i.', 'Er pastaen grov, så træk den ud med siden af kniven.'])] }]]],
  an: [TAG('urt salt', ['Saml, og smag først', 'rør', 0, 2, 'Rør urterne i, og smag, før du salter. Lad den stå, mens kødet hviler.', 'Den er løs nok til at løbe af skeen.', 'Kapers og ansjos er allerede salte. Det er let at komme til at salte for tidligt.', 'Er den for tyk, så rør 1 spsk olie i.']),
    TAG('urt salt', ['Saml, og vend knas i', 'rør', 0, 2, 'Rør urterne i, og vend raspen i lige før servering.', 'Den er grøn med gyldne prikker.', 'Raspen til sidst, ellers er den blød, når maden når bordet.', 'Er den for tyk, så rør 1 spsk olie i.']),
    TAG('urt salt', ['Byg den på tallerkenen', 'anret', 0, 4, 'Følg tegningen. Rør de hakkede urter i ansjospastaen med lidt af den grønne olie. Læg den ved kødet, dryp resten af olien rundt om, og læg citron og kapers på.', 'Grøn sauce, gule tern og sprøde blomster.', 'Hver skefuld bliver lidt anderledes. Det holder folk vågne hele vejen gennem retten.', 'Er den tør, så rør mere af olien i.'])],
  pl: [[['skiver', 94, 98, 0, 1.1, 'Kød i skiver', 'Tang', 'I midten.'], ['baand', 98, 112, 0, .9, 'Salsa verde', 'Ske', 'Hen over.']],
    [['skiver', 94, 98, 0, 1.1, 'Kød i skiver', 'Tang', 'I midten.'], ['baand', 98, 112, 0, .9, 'Salsa verde', 'Ske', 'Hen over.'], ['krummer', 98, 104, 0, .9, 'Ristet rasp', 'Fingre', 'Til sidst.']],
    [['skiver', 92, 96, 0, 1.1, 'Kød i skiver', 'Tang', 'Lidt til venstre.'], ['klat', 126, 112, 0, .9, 'Salsa verde', 'Ske', 'Ved siden af.'], ['olie', 98, 136, 0, 1, 'Grøn olie', 'Teske', 'Rundt om.'], ['tern', 124, 104, 0, .5, 'Citronfilet', 'Pincet', 'På saucen.'], ['krummer', 96, 86, 0, .8, 'Sprøde kapers', 'Fingre', 'Til sidst.']]]
});

loeft('tzatziki', {
  t: ['Tzatziki', 'Tzatziki med bagt hvidløg og ristede mandler', 'Labneh med syltet agurk og grøn dildolie'],
  s: ['Kold agurk, hvidløg og dild', 'Hvidløg uden det skarpe, og noget at tygge i', 'Tyk som friskost, syrlig og grøn'],
  faar: ['Så tyk, at en ske kan stå i den.', 'Den, som du kan spise til frokost og tale med folk bagefter.', 'Klassikeren skilt ad og samlet som en forret.'],
  oever: ['At få vand ud af agurk.', 'At vælge hvidløgets styrke.', 'At dræne, sylte og lave olie.'],
  koster: ['Et rent viskestykke.', 'Ovnen til hvidløget.', 'Yoghurten drænes dagen før.'],
  foer: 'Bedst efter en time på køl. Holder sig to dage.',
  st: [['Tynd', 'Agurken blev ikke klemt nok.'], ['Skarp', 'Mere yoghurt og lidt olie.'], ['Flad', 'Citron og salt.']],
  dele: [
  ['Agurk', [
    { h: 'Revet, saltet og klemt', t: [GIV('agurk', P(['Salt og klem agurken', 'hvil', 0, 16, 'Riv [agurk@300g] groft, vend den med [salt@0.75tsk], og lad den stå i 10 minutter. Klem den helt tør i et viskestykke.', 'Der er kommet næsten en deciliter vand ud.', 'Agurk er 95 procent vand. Får du det ud nu, kommer det ikke ud i yoghurten senere.', 'Er den stadig våd, så klem en gang til.']))] }, 0,
    { h: 'Syltet i tynde bånd', t: [GIV('agurk', P(['Sylt agurken i bånd', 'hvil', 0, 27, 'Skær [agurk@300g] i lange, tynde bånd med en skræller. Vend dem med [salt@0.5tsk+hvidvinseddike@3spsk+sukker@1.5spsk], og lad dem trække i 20 minutter.', 'Båndene er bløde, blanke og kan foldes.', 'Salt trækker vandet ud, og lagen går ind i stedet. Agurken bliver sprød og smager af noget.', 'Er de for sure, så skyl dem kort.']))] }]],
  ['Yoghurt', [
    { h: 'Med råt hvidløg og dild', t: [GIV('creme', ['Rør yoghurten', 'rør', 0, 4, 'Riv [hvidløg@1fed], og rør det med [græsk yoghurt@300g+olivenolie@1.5spsk+citron@0.25stk:citronsaft] og [dild@8g], hakket.', 'Den er blank og tyk.', 'Hvidløg vokser i styrke de første timer. Begynd med et lille fed.', 'Er den for skarp, så rør 2 spsk yoghurt i.'])] },
    { h: 'Med bagt hvidløg og mandler', t: [P(['Bag hvidløg blødt', 'ovn', 7, 32, 'Pak [hvidløg@6fed], med skal, og [olivenolie@1spsk] i folie, og bag dem ved 190 °C i 30 minutter.', 'De er bløde som smør og gyldne.', 'Bagt er hvidløg sødt og rundt. Du kan bruge seks fed uden at fortryde.', 'Er de hårde, så giv dem 8 minutter mere.']), ['Rist mandlerne', 'pande', 5, 7, 'Rist [mandler@30g] på en tør pande i 5 minutter, og hak dem groft.', 'De er gyldne indeni.', 'Blødt mod blødt bliver kedeligt. Mandlen giver bid og en smag af nød.', 'Er de blege, så giv dem 2 minutter mere.'], GIV('creme', ['Rør yoghurten', 'rør', 0, 4, 'Mos hvidløget, og rør det med [græsk yoghurt@300g+olivenolie@1spsk+citron@0.5stk:citronsaft] og [dild@8g+mynte@3g], hakket.', 'Den er blank, tyk og let gylden.', 'Mos hvidløget, mens det er lunt. Så fordeler det sig helt.', 'Er der klumper, så tryk dem ud mod kanten.'])] },
    { h: 'Drænet natten over med dildolie', t: [F(['Dræn yoghurten', 'si', 0, 4, 'Rør [græsk yoghurt@450g+salt@0.75tsk+hvidløg@1fed], revet, sammen. Hæld det i en si med et rent klæde, og stil den på køl over en skål natten over.', 'Om morgenen er der over en deciliter klar væske i skålen.', 'Salt trækker vallen ud. Tilbage er labneh, der kan formes med en ske.', 'Er den stadig blød, så klem klædet let.']), GIV('creme', ['Blend en hurtig dildolie', 'blend', 0, 7, 'Hæld kogende vand over [dild@15g+persille@10g] i en si, skyl koldt, og klem helt tørt. Blend med [rapsolie@60ml] i 2 minutter, og si den.', 'Olien er knaldgrøn og klar.', 'Det kogende vand låser den grønne farve. Uden det er olien brun i morgen.', 'Er den uklar, så lad den stå, og hæld det klare fra.'])] }]]],
  an: [TAG('agurk creme', ['Vend agurken i', 'rør', 0, 2, 'Vend agurken i yoghurten, og smag til med [salt@0.13tsk]. Server den kold.', 'En ske kan stå i den.', 'Vend den i til sidst. Så er agurken stadig sprød.', 'Er den tynd, så klem agurken en gang til.']),
    TAG('agurk creme', ['Vend agurken i', 'rør', 0, 2, 'Vend agurken i yoghurten, smag til med [salt@0.13tsk], og drys mandlerne på.', 'Hvid, tyk og med gyldne stykker på toppen.', 'Mandlerne ovenpå og ikke i. Så knaser de også om en time.', 'Er den tynd, så klem agurken en gang til.']),
    TAG('agurk creme', ['Anret', 'anret', 0, 4, 'Følg tegningen. Smør labneh ud i en dyb tallerken, så der er en fordybning. Fold agurkebåndene ned i den, og hæld dildolien i.|Drys med [flagesalt@0.25tsk], og server med varmt brød.', 'Hvidt, grønt og foldet som stof.', 'Fold båndene op i højden. Flade agurker ser ud som en tirsdag.', 'Er båndene våde, så dup dem i papir først.'])],
  pl: [[['klat', 98, 100, 0, 1.4, 'Tzatziki', 'Ske', 'I en skål.'], ['kvist', 100, 92, 0, .8, 'Dild', 'Fingre', 'Til sidst.']],
    [['klat', 98, 100, 0, 1.4, 'Tzatziki', 'Ske', 'I en skål.'], ['krummer', 98, 94, 0, .9, 'Mandler', 'Fingre', 'Til sidst.'], ['kvist', 108, 88, 0, .7, 'Dild', 'Fingre', 'Til sidst.']],
    [['pure', 90, 104, 0, 1.4, 'Labneh', 'Bagsiden af en ske', 'Ét træk.'], ['strimler', 100, 98, 0, 1, 'Syltet agurk', 'Fingre', 'Foldet højt.'], ['olie', 108, 122, 0, 1, 'Dildolie', 'Teske', 'I fordybningen.'], ['kvist', 100, 82, 0, .6, 'Dild', 'Pincet', 'Til sidst.']]]
});

{ const bloed = GIV('chili', P(['Blødgør chilierne', 'hvil', 0, 18, 'Klip [tørrede chilier@20g] over, ryst alle kerner ud, og læg dem i varmt vand i 15 minutter. Klem dem tørre.', 'De er bløde som læder og mørkerøde.', 'Store, milde chilier giver farve og frugt uden at brænde. Kernerne er bitre og skal ud.', 'Er de stadig stive, så giv dem 5 minutter mere.']));
const stoed = (x, h, t) => TAG('chili', ['Stød fra tørt til vådt', 'rør', 0, t, x, 'Pastaen er glat, mørkerød og hænger sammen.', h, 'Bliver du træt, så blend den med 1 spsk olie.']);
loeft('karrypasta', {
  t: ['Rød karrypasta fra bunden', 'Rød karrypasta med nyristede hele krydderier', 'Rød karrypasta med ristet løg, hvidløg og limeblade'],
  s: ['Duftende citrongræs og tør chilivarme', 'Dobbelt så meget duft og samme mildhed', 'Sød, røget og dyb som fra en thailandsk markedsgryde'],
  faar: ['Nok til otte portioner og langt friskere end fra glas.', 'Krydderierne er ristet lige før, så de dufter mest.', 'En pasta, der kan bære en hel ret alene.'],
  oever: ['At støde i rigtig rækkefølge.', 'At riste og male egne krydderier.', 'At brænde grønt for at gøre det sødt.'],
  koster: ['En morter eller en stavblender.', 'En pande mere.', 'En meget varm pande.'],
  foer: 'Holder sig fire dage på køl og tre måneder i fryseren i isterningbakke.',
  st: [['Stærk', 'Kom mere kokosmælk i retten.'], ['Flad', 'Fiskesauce og limeskal.'], ['Bitter', 'Kernerne kom med.']],
  dele: [
  ['Chili og krydderi', [
    { h: 'Stødte krydderier', t: [bloed, GIV('kryd', ['Bland krydderierne', 'rør', 0, 1, 'Bland [salt@1tsk+stødt koriander@2tsk+spidskommen@1tsk+peber@0.5tsk] i morteren.', 'Saltet er groft og fordelt.', 'Saltet er slibemidlet. Det river fibrene i stykker, når du støder.', 'Er krydderierne gamle, så brug lidt mere.'])] },
    { h: 'Hele krydderier, ristet og malet', t: [bloed, GIV('kryd', ['Rist, og mal krydderierne', 'pande', 4, 7, 'Rist [korianderfrø@1spsk+spidskommen@1tsk] på en tør pande i 2 minutter, og stød det til pulver med [flagesalt@1.5tsk+peber@0.5tsk].', 'De er et par nuancer mørkere og dufter kraftigt.', 'Stødt krydderi mister det meste af duften på et halvt år. Hele frø gemmer den, til du rister dem.', 'Ryger de, så begynd igen.'])] }, 1]],
  ['Grønt', [
    { h: 'Citrongræs, ingefær, hvidløg og løg', t: [TAG('kryd', stoed('Stød chilierne med krydderierne til en pasta. Stød [citrongræs@40g+ingefær@20g], fint skåret, i, og så [hvidløg@6fed+skalotteløg@60g] og revet skal af [lime@0.5stk]. Rør [fiskesauce@1spsk] i.', 'Det hårde og tørre først, det bløde og våde sidst. Morteren knuser cellerne, og derfor dufter det mere end fra en blender.', 20))] }, 0,
    { h: 'Ristet mørkt på en tør pande', t: [P(['Rist løg og hvidløg mørkt', 'pande', 8, 15, 'Læg [skalotteløg@80g+hvidløg@8fed], begge med skal, på en meget varm, tør pande i 13 minutter, og vend dem. Pil dem bagefter.', 'Skallen er sort, og de er bløde indeni.', 'Sødmen kommer frem, og det rå forsvinder. Det er forskellen på karry fra en dåse og fra et marked.', 'Er de hårde, så giv dem 4 minutter mere.']), TAG('kryd', stoed('Stød chilierne med krydderierne til en pasta. Stød [citrongræs@40g+ingefær@25g+limeblade@4stk], alt fint skåret, i, og så løg og hvidløg. Rør [fiskesauce@1spsk] og [ansjos@2stk] i.', 'Ansjos står i stedet for gæret rejepasta. Den giver den salte dybde, som thailandsk karry ellers mangler herhjemme.', 22))] }]]],
  an: [['Pak den i portioner', 'anret', 0, 2, 'Del pastaen i portioner på 2 spsk, og frys dem, du ikke bruger inden for fire dage.', 'Den er fast og mørkerød.', 'Steg den altid i fedt, før væsken kommer i. Den skal dufte, før du går videre.', 'Er den tør, så rør 1 tsk olie i.'],
    ['Pak den i portioner', 'anret', 0, 2, 'Del pastaen i portioner på 2 spsk, og frys dem, du ikke bruger inden for fire dage.', 'Den er fast, og duften fylder rummet.', 'Steg den altid i det tykke fra kokosmælken, til olien skiller ud. Så er den klar.', 'Er den tør, så rør 1 tsk olie i.'],
    ['Steg den, og brug den', 'anret', 3, 5, 'Følg tegningen. Steg 2 spsk pasta i det tykke fra [kokosmælk@100ml] i 4 minutter, til rød olie skiller ud. Pak resten i portioner.', 'Der ligger klare, røde dråber på overfladen.', 'Når olien skiller, er vandet væk, og krydderierne steger. Det er det øjeblik, al smagen kommer fra.', 'Brænder den på, så kom 1 spsk kokosmælk mere i.']],
  pl: [[['suppe', 98, 100, 0, .9, 'Rød karry', 'Øse', 'I dyb skål.'], ['blade', 98, 96, 0, .9, 'Basilikum', 'Fingre', 'Til sidst.']],
    [['suppe', 98, 100, 0, .9, 'Rød karry', 'Øse', 'I dyb skål.'], ['blade', 98, 96, 0, .9, 'Basilikum', 'Fingre', 'Til sidst.']],
    [['soe', 98, 104, 0, .95, 'Karry kogt ind', 'Ske', 'Nederst.'], ['laar', 98, 96, 0, 1, 'Kylling', 'Tang', 'I midten.'], ['olie', 98, 134, 0, 1.1, 'Rød olie', 'Teske', 'Skilt ud.'], ['strimler', 104, 84, 0, .6, 'Limeblade', 'Pincet', 'I tynde strimler.']]]
}); }

loeft('bbq', {
  t: ['BBQ-sauce', 'BBQ-sauce med brændte løg og ristet chili', 'BBQ-sauce på karamel, blommer og kaffe'],
  s: ['Røget, sursød og mørk af kaffe', 'Mere røg uden at tænde op', 'Frugt, karamel og kaffe'],
  faar: ['Et glas, der slår alle flasker.', 'Grillsmag fra en pande.', 'En sauce, der hører til på en restaurant og ikke kun på en rist.'],
  oever: ['At balancere sødt, surt, salt og røget.', 'At brænde løg med vilje.', 'At starte en sauce med karamel og syre.'],
  koster: ['En gryde.', 'En meget varm pande.', 'En karamel og lidt frugt.'],
  foer: 'Holder sig to uger på køl. Bedre efter et døgn.',
  st: [['For sød', 'Mere eddike og kaffe.'], ['For skarp', 'Et par minutter mere i gryden.'], ['Flad', 'Soja og røget paprika.']],
  dele: [
  ['Bund', [
    { h: 'Svitset løg og røget paprika', t: [GIV('bund', ['Svits løget blødt', 'gryde', 4, 10, 'Svits [løg@100g+hvidløg@2fed], hakket, i [smør@20g] i 8 minutter. Rist [røget paprika@1spsk] med i 30 sekunder.', 'Løget er blødt og gyldent, og det dufter af røg.', 'Røget paprika er tørret over bål. Det er røgen i en sauce, der aldrig har set en grill.', 'Hænger paprikaen på, så kom straks en skefuld vand i.'])] },
    { h: 'Brændte løg og ristet chili', t: [P(['Brænd løgene', 'pande', 8, 14, 'Skær [løg@180g] i tykke skiver, og læg dem på en tør, meget varm pande i 12 minutter. Vend én gang.', 'De er sorte i kanten og bløde i midten.', 'Det sorte på et løg er røg og bitterhed i små mængder. Det gør saucen voksen.', 'Ryger det voldsomt, så skru ned til 7.']), GIV('bund', ['Rist krydderierne', 'gryde', 4, 5, 'Smelt [smør@20g], og rist [røget paprika@1spsk+chiliflager@0.5tsk+hvidløg@2fed], hakket, i 1 minut. Kom løgene i.', 'Smørret er rødt og dufter af røg.', 'Fedtet tager farve og smag fra paprikaen og bærer dem ud i hele saucen.', 'Hænger det på, så kom straks en skefuld vand i.'])] },
    { h: 'Mørk karamel og blommer', t: [['Lav en syrlig karamel', 'gryde', 6, 12, 'Smelt [sukker@60g] i en tør gryde i 5-6 minutter, til det er mørkt ravgult. Rør [æblecidereddike@50ml] i, og lad det koge i 1-2 minutter, til karamellen er opløst. Stå på afstand, for den damper.', 'Den er tynd, brun og skarp i næsen.', 'Karamel og eddike hedder gastrique og er grunden under mange restaurantsaucer. Sødt og surt i samme skefuld.', 'Klumper den, så lad den koge videre. Den opløses.'], GIV('bund', P(['Kog blommerne ud', 'simre', 4, 14, 'Kom [blommer@250g], uden sten, [løg@100g], hakket, og [røget paprika@1spsk+stjerneanis@0.5stk] i, og kog i 12 minutter under låg.', 'Blommerne er faldet ud til en tyk, rød masse.', 'Blommer giver syre, sødme og fylde. De erstatter det meste af ketchuppen.', 'Er den tør, så rør 2 spsk vand i.']))] }]],
  ['Sauce', [
    { h: 'Ketchup, eddike og kaffe', t: [TAG('bund', P(['Kog saucen tyk', 'simre', 3, 20, 'Rør [ketchup@250g+æblecidereddike@75ml+brun farin@50g+sojasauce@2spsk+kaffe, stærk og kold@50ml+sennep@1spsk] i, og lad det simre i 18 minutter.', 'Den er mørk, blank og bobler som lava.', 'Kaffe giver bitterhed, soja giver dybde, og eddike giver syre. Sødt alene er bare ketchup.', 'Brænder den på, så hæld den over i en ny gryde uden at skrabe.'])), ['Blend den glat', 'blend', 0, 3, 'Blend saucen i 1 minut, hvis den skal være glat.', 'Den er blank og løber langsomt af skeen.', 'Blendet hænger den bedre på kød. Grov er den bedre som dip.', 'Er den tynd, så kog den 5 minutter mere.']] }, 0,
    { h: 'Mindre ketchup, mere frugt', t: [TAG('bund', P(['Kog saucen tyk', 'simre', 3, 20, 'Tag anisen op. Rør [ketchup@100g+tomatpuré@2spsk+sojasauce@2.5spsk+kaffe, stærk og kold@75ml+sennep@1spsk] i, og lad det simre i 18 minutter.', 'Den er næsten sort og meget blank.', 'Når frugten bærer det søde, kan kaffe og soja få mere plads. Det er en sauce og ikke en dip.', 'Brænder den på, så hæld den over i en ny gryde uden at skrabe.'])), ['Blend, og si den', 'blend', 0, 5, 'Blend saucen i 2 minutter, og pres den gennem en si.', 'Den er spejlblank og helt uden stykker.', 'Sien er forskellen på hjemme og ude. Det tager to minutter.', 'Er den tynd, så kog den 5 minutter mere.']] }]]],
  an: [['Smag den kold', 'smag', 0, 1, 'Køl en skefuld, og smag til med [salt@0.13tsk] eller eddike.', 'Sødt, surt, salt og røget på samme tid.', 'Varm smager den sødere, end den er. Den bliver spist lunken, så smag den sådan.', 'Er den for stærk, så rør 1 spsk ketchup i.'],
    ['Smag den kold', 'smag', 0, 1, 'Køl en skefuld, og smag til med [salt@0.13tsk] eller eddike.', 'Røgen kommer sidst og bliver hængende.', 'Pensl den på kød de sidste fem minutter. Før det brænder sukkeret.', 'Er den for stærk, så rør 1 spsk ketchup i.'],
    ['Pensl i to lag', 'anret', 0, 3, 'Følg tegningen. Pensl kødet to gange med lidt tid imellem, og sæt tre prikker af saucen ved siden af.', 'Kødet er blankt som lak.', 'Det første lag klæber, og det andet lag skinner. Et tykt lag løber bare af.', 'Er den stiv, så rør 1 spsk varmt vand i.']],
  pl: [[['laar', 90, 96, 0, 1.1, 'Grillet kylling', 'Tang', 'I midten.'], ['dyppe', 138, 116, 0, .9, 'BBQ-sauce', 'Lille skål', 'Ved siden af.']],
    [['laar', 90, 96, 0, 1.1, 'Grillet kylling', 'Tang', 'I midten.'], ['dyppe', 138, 116, 0, .9, 'Røget BBQ-sauce', 'Lille skål', 'Ved siden af.']],
    [['skiver', 90, 96, 0, 1.1, 'Lakeret kød', 'Pensel', 'Penslet to gange.'], ['prikker', 124, 122, 0, 1.1, 'BBQ på blommer', 'Teske', 'Tre prikker.'], ['ringe', 96, 84, 0, .6, 'Syltet løg', 'Pincet', 'Til sidst.']]]
});

loeft('dukkah', {
  t: ['Dukkah', 'Dukkah med hele krydderier og citronskal', 'Dukkah med karamelliserede nødder, citron og flagesalt'],
  s: ['Ristede nødder, sesam og spidskommen', 'Friskere, grovere og med mere duft', 'Sødt og salt knas i store stykker'],
  faar: ['Et glas knas, der gør en kogt gulerod til en ret.', 'Duften af et krydderimarked.', 'Så godt, at det ikke når ned i glasset.'],
  oever: ['At riste hver ting for sig.', 'At male egne krydderier.', 'At karamellisere nødder tørt.'],
  koster: ['En pande og en morter.', 'Lidt mere tid ved panden.', 'En bageplade og lidt sukker.'],
  foer: 'Holder sig tre uger i et lukket glas.',
  st: [['Fladt', 'Mere salt.'], ['Fedtet', 'Nødderne blev stødt for længe.'], ['Bittert', 'Noget blev brændt.']],
  dele: [
  ['Nødder', [
    { h: 'Ristede hasselnødder', t: [GIV('noed', ['Rist nødderne', 'pande', 4, 9, 'Rist [hasselnødder@80g] på en tør pande ved lav til middel varme i 7 minutter, og gnub skallen af i et klæde.', 'De er gyldne indeni.', 'Langsomt, så varmen når ind i midten. Hurtigt giver sort skal og rå kerne.', 'Sidder lidt skal fast, så gør det ikke noget.'])] },
    { h: 'Hasselnødder og mandler', t: [GIV('noed', ['Rist to slags nødder', 'pande', 4, 10, 'Rist [hasselnødder@50g+mandler@40g] på en tør pande ved lav til middel varme i 8 minutter, og gnub skallen af i et klæde.', 'De er gyldne indeni.', 'Hasselnød er fed og sød, mandel er fast og tør. De knaser forskelligt.', 'Sidder lidt skal fast, så gør det ikke noget.'])] },
    { h: 'Karamelliserede nødder', t: [GIV('noed', P(['Karamellisér nødderne', 'pande', 5, 24, 'Kog [hasselnødder@50g+mandler@40g+sukker@30g+vand@2spsk+salt@0.25tsk] på en pande under omrøring i 9 minutter, til sukkeret er blankt og brunt. Bred dem ud på bagepapir, og lad dem køle i 12 minutter.', 'De er mørke, blanke og helt hårde.', 'Sukkeret bliver først hvidt og sandet og så karamel. Bliv ved, selv om det ser forkert ud.', 'Klistrer de, så giv dem 5 minutter ved 160 °C.']))] }]],
  ['Krydderi', [
    { h: 'Sesam og stødte krydderier', t: [GIV('kryd', ['Rist sesam og krydderi', 'pande', 4, 5, 'Rist [sesamfrø@3spsk] i 3 minutter. Kom [spidskommen@1spsk+stødt koriander@1.5spsk+peber@0.5tsk] på i 20 sekunder, og hæld det straks i en kold skål.', 'Frøene er gyldne og popper.', 'Hver for sig. Stødt krydderi brænder hurtigt, og sesam skal have tre minutter.', 'Ryger det, så begynd igen.'])] },
    { h: 'Hele frø og citronskal', t: [GIV('kryd', ['Rist hele krydderier', 'pande', 4, 8, 'Rist [korianderfrø@1.5spsk+spidskommen@1spsk] i 2 minutter, og knus dem groft. Rist [sesamfrø@3spsk] i 3 minutter, og rør det hele med [peber@0.5tsk] og revet skal af [citron@0.5stk].', 'Frøene er knust groft.', 'Groft knust giver små eksplosioner i munden. Pulver giver kun én jævn smag.', 'Er skallen fugtig, så lad blandingen ligge åbent lidt.'])] }, 1]]],
  an: [TAG('noed kryd', ['Knus det groft', 'rør', 0, 4, 'Knus nødderne groft i morter, og vend krydderiet i med [salt@1.25tsk].', 'Der er stykker i flere størrelser og intet smør.', 'Stop i tide. Støder du for længe, slipper olien, og så er det nøddesmør.', 'Er det fedtet, så vend 1 spsk sesamfrø mere i.']),
    TAG('noed kryd', ['Knus det groft', 'rør', 0, 4, 'Knus nødderne groft i morter, og vend krydderiet i med [flagesalt@2tsk].', 'Der er stykker i flere størrelser, og det dufter af citron.', 'Flagesalt kan mærkes som små knæk. Fint salt gør bare det hele salt.', 'Er det fedtet, så vend 1 spsk sesamfrø mere i.']),
    TAG('noed kryd', ['Hak, og drys højt', 'anret', 0, 4, 'Følg tegningen. Hak nødderne groft med en kniv, og vend krydderiet i med [flagesalt@2tsk]. Drys fra høj højde over noget cremet.', 'Store, blanke stykker mellem de små frø.', 'Drys fra 30 centimeter. Så falder det jævnt, og ingen får det hele i én mundfuld.', 'Klistrer det, så er luften fugtig. Kom det i et tæt glas.'])],
  pl: [[['gulerod', 98, 98, 0, 1.2, 'Bagte gulerødder', 'Tang', 'I midten.'], ['krummer', 98, 94, 0, 1.1, 'Dukkah', 'Fingre', 'Drysset.']],
    [['gulerod', 98, 98, 0, 1.2, 'Bagte gulerødder', 'Tang', 'I midten.'], ['krummer', 98, 94, 0, 1.1, 'Dukkah med citron', 'Fingre', 'Drysset.']],
    [['pure', 90, 104, 0, 1.3, 'Drænet yoghurt', 'Bagsiden af en ske', 'Ét træk.'], ['gulerod', 104, 98, 10, 1.1, 'Bagte gulerødder', 'Tang', 'På cremen.'], ['krummer', 104, 92, 0, 1.3, 'Karamelliseret dukkah', 'Fingre', 'Fra høj højde.']]]
});

loeft('bechamel', {
  t: ['Bechamel, den opbagte grundsauce', 'Bechamel trukket med løg, laurbær og nellike', 'Let ostesauce på brunet smør og lagret ost'],
  s: ['Mild, glat og rund af muskat', 'Samme sauce, men med mere smag', 'Let og luftig, med smag af ost og nødder'],
  faar: ['Grunden under lasagne, gratin og halvdelen af de danske saucer.', 'Mælken smager af noget, før du begynder.', 'En sauce, der dækker tallerkenen uden at lægge sig i maven.'],
  oever: ['At bage op uden klumper.', 'At trække smag ud i mælk.', 'At smelte ost, uden at den bliver sej.'],
  koster: ['En gryde og et piskeris.', 'Et løg og lidt ventetid.', 'Et stykke god ost.'],
  foer: 'Holder sig tre dage på køl med film direkte på.',
  st: [['Melet', 'Den kogte ikke længe nok.'], ['Flad', 'Salt og muskat.'], ['Klumpet', 'Blend den.']],
  dele: [
  ['Mælk', [
    { h: 'Lunet mælk', t: [GIV('maelk', ['Lun mælken', 'gryde', 3, 5, 'Varm [mælk@600ml] langsomt i 3-4 minutter, til den er håndvarm, og hold den lun.', 'Den damper let i kanten.', 'Lun mælk giver færre klumper, og saucen koger hurtigere. Kold går også, hvis du pisker godt.', 'Er den kogt over, så si hinden fra.'])] },
    { h: 'Trukket med løg og krydderier', t: [GIV('maelk', P(['Giv mælken smag', 'gryde', 2, 24, 'Stik [nelliker@3stk+laurbær@1stk] fast i [løg@80g:et halvt løg], og varm det langsomt op i [mælk@620ml]. Tag gryden af, lad den trække i 15 minutter, og si den.', 'Mælken dufter sødt og varmt.', 'Franskmændene kalder løget oignon piqué. Mælken får smag, uden at der er noget i saucen.', 'Smager den for meget af nellike, så bland lidt frisk mælk i.']))] }, 1]],
  ['Sauce', [
    { h: 'Bagt op med smør og mel', t: [TAG('maelk', ['Rør smør og mel sammen', 'gryde', 4, 4, 'Smelt [smør@40g], og rør [mel@5spsk] i. Rør i 2 minutter uden farve.', 'Den er lys, bobler og dufter af kiks.', 'Melet skal koge i fedtet, så hvert korn er pakket ind. Så kan det ikke klumpe i mælken.', 'Bruner den, så skru ned. Den skal være hvid.']), ['Pisk mælken i ad fem gange', 'gryde', 4, 11, 'Pisk mælken i ad fem gange, og lad saucen koge ved svag varme i 6 minutter. Smag til med [salt@0.75tsk+muskatnød@0.13tsk].', 'Den dækker en ske, og en streg med fingeren bliver stående.', 'Det første glas mælk gør den stiv som dej. Det er rigtigt. Rør den glat, før du hælder mere i.', 'Er der klumper, så giv den et minut med stavblenderen.']] }, 0,
    { h: 'Med brunet smør og ost', t: [TAG('maelk', ['Rør mel i brunet smør', 'gryde', 5, 7, 'Brun [smør@45g] i 3-4 minutter, til det dufter af nødder. Rør [mel@3.5spsk] i, og rør i 1 minut.', 'Den er lysebrun og bobler.', 'Mindre mel end i den klassiske, for osten hjælper med at gøre den tyk.', 'Er smørret sort, så begynd igen.']), ['Pisk mælken i ad fem gange', 'gryde', 4, 10, 'Pisk mælken i ad fem gange, og lad saucen koge ved svag varme i 6 minutter med [muskatnød@0.13tsk+salt@0.5tsk].', 'Den dækker en ske, men er tynd nok til at løbe.', 'Kog den færdig, før osten kommer i. Ost må ikke koge.', 'Er der klumper, så giv den et minut med stavblenderen.'], ['Smelt osten uden varme', 'blend', 0, 4, 'Tag gryden af. Rør [gruyère@80g], revet fint, og [sennep@1tsk+citron@0.13stk:lidt citronsaft] i, og blend i 30 sekunder.', 'Den er helt glat med små bobler.', 'Koger osten, klumper proteinet sammen til tråde. Syren holder den glat, og blenderen giver luft.', 'Bliver den sej, så blend 2 spsk varm mælk i.']] }]]],
  an: [['Brug den straks', 'anret', 0, 1, 'Brug den varm, eller læg film direkte på overfladen, så der ikke kommer skind.', 'Den er blank og løber jævnt.', 'Den tykner, når den køler. Pisk lidt varm mælk i, når du varmer den igen.', 'Er der skind på, så si den.'],
    ['Brug den straks', 'anret', 0, 1, 'Brug den varm, eller læg film direkte på overfladen, så der ikke kommer skind.', 'Den er blank og dufter svagt af nellike.', 'Prøv den til kogt torsk med hakket æg. Så forstår du, hvad mælken har fået.', 'Er der skind på, så si den.'],
    ['Læg den over', 'anret', 0, 2, 'Følg tegningen. Hæld saucen over dampet grønt, så halvdelen er dækket, og drys med [hasselnødder@15g], ristet og hakket.', 'Blank sauce, der løber langsomt ned ad siden.', 'Lad noget af det grønne stikke op. Dækker du det hele, ser man kun sauce.', 'Er den tyk, så blend 2 spsk varm mælk i.']],
  pl: [[['buketter', 88, 92, 0, 1.2, 'Dampet grønt', 'Hulske', 'I midten.'], ['soe', 120, 116, 0, .42, 'Bechamel', 'Ske', 'Over den ene side.']],
    [['fisk', 92, 92, 0, 1.1, 'Kogt torsk', 'Palet', 'I midten.'], ['soe', 122, 112, 0, .42, 'Bechamel', 'Ske', 'Over den ene side.']],
    [['buketter', 88, 92, 0, 1.2, 'Dampet grønt', 'Hulske', 'I midten.'], ['soe', 120, 116, 0, .42, 'Let ostesauce', 'Ske', 'Over den ene side.'], ['krummer', 120, 112, 0, .7, 'Hasselnødder', 'Fingre', 'Til sidst.']]]
});

{ const salt = (x) => F(P(['Salt agurkerne', 'hvil', 0, 12, `${x} Vend dem med [salt@2.5spsk], og stil dem på køl natten over.`, 'Næste dag ligger de i deres egen væske og er bøjelige.', 'Saltet trækker vandet ud. Så er der plads til lagen, og agurken bliver ved med at være sprød.', 'Er de stadig stive, så giv dem et par timer mere.']));
const lage = (v, x, h) => P(['Kog lagen, og hæld på', 'gryde', 8, 22, `Skyl agurkerne, dup dem tørre, og læg dem i skoldede glas med ${x}. Kog ${v} op, køl i 5 minutter, og hæld den over.`, 'Agurkerne er helt dækket, og glasset er varmt.', h, 'Mangler der lage, så kog lidt mere i samme forhold.']);
const vent = ['Stil glassene på køl', 'køl', 0, 122, 'Luk glassene, lad dem køle, og stil dem på køl i mindst 2 timer.', 'Glasset er koldt, og lagen er klar.', 'De kan spises nu, men de er rigtigt gode efter et døgn og bedst efter en uge.', 'Er lagen uklar, så var glasset ikke rent. Spis dem først.'];
loeft('syltedeagurker', {
  nat: true,
  t: ['Sprøde syltede agurker', 'Syltede agurker med peberrod, dild og korianderfrø', 'Syltede agurker i æblelage med citron og dildolie'],
  s: ['Kolde, sprøde og fulde af dild', 'Et varmt stik af peberrod', 'Mild frugtsyre og en grøn, blank kant'],
  faar: ['Agurker, der stadig knaser om en måned.', 'Krydderi, som passer til fisk, æg og steg.', 'Syltede agurker, der er en ret og ikke kun tilbehør.'],
  oever: ['At salte grønt og koge en lage.', 'At krydre efter, hvad de skal bruges til.', 'At bygge en mild lage på frugt.'],
  koster: ['En nat i køleskabet.', 'Et stykke peberrod.', 'En olie mere.'],
  foer: 'Holder sig fire uger på køl under lage. Brug altid en ren gaffel.',
  st: [['Bløde', 'Saltningen blev sprunget over.'], ['For sure', 'Mere sukker i lagen.'], ['Salte', 'Skyl dem bedre efter natten.']],
  dele: [
  ['Agurk', [
    { h: 'I tykke skiver', t: [salt('Skær [agurk@1000g] i ½ cm tykke skiver.')] }, 0,
    { h: 'I lange både uden kerner', t: [salt('Halvér [agurk@1000g] på langs, skrab kernerne ud med en ske, og skær dem i 8 cm lange både.')] }]],
  ['Lage', [
    { h: 'Klassisk eddikelage', t: [lage('[æblecidereddike@350ml+vand@200ml+sukker@150g]', '[dild@20g+hvidløg@4fed+peber@2tsk:peberkorn]', 'Lagen må ikke være kogende, for så koger agurken. Fem minutter er nok.'), vent] },
    { h: 'Med peberrod og korianderfrø', t: [lage('[æblecidereddike@350ml+vand@200ml+sukker@140g+korianderfrø@1spsk+laurbær@2stk]', '[dild@20g+hvidløg@4fed+peber@2tsk:peberkorn+peberrod@30g:peberrod i skiver]', 'Peberrod er varm i næsen og mild i munden, når den er syltet. Det passer til fisk og steg.'), vent] },
    { h: 'På æblejuice og citron', t: [lage('[æblecidereddike@300ml+æblejuice@250ml+sukker@70g+citron@0.5stk:strimler af citronskal]', '[dild@15g+peber@1tsk:peberkorn+korianderfrø@2tsk]', 'Æblejuice giver sødme med smag i stedet for ren sukker. Lagen er mild nok til at drikke.'), vent, ['Blend en hurtig dildolie', 'blend', 0, 7, 'Hæld kogende vand over [dild@15g+persille@10g] i en si, skyl koldt, og klem helt tørt. Blend med [rapsolie@80ml] i 2 minutter, og si den.', 'Olien er knaldgrøn og klar.', 'Det kogende vand låser den grønne farve. Uden det er olien brun i morgen.', 'Er den uklar, så lad den stå, og hæld det klare fra.']] }]]],
  an: [['Server dem kolde', 'anret', 0, 1, 'Løft agurkerne op med en ren gaffel, og lad dem dryppe af.', 'De er blanke, faste og knaser.', 'Ren gaffel hver gang. Én beskidt gør hele glasset dårligt.', 'Er de blevet bløde, så hak dem i en remoulade.'],
    ['Server dem kolde', 'anret', 0, 1, 'Løft agurkerne op med en ren gaffel, og lad dem dryppe af. Riv [peberrod@5g] over.', 'De er blanke, faste og dufter skarpt.', 'Frisk peberrod på toppen er varm i næsen, hvor den syltede er mild i munden.', 'Er de blevet bløde, så hak dem i en remoulade.'],
    ['Anret som en ret', 'anret', 0, 3, 'Følg tegningen. Stabl bådene på en lille, kold tallerken. Hæld to skefulde lage i bunden, dryp dildolie i, og slut med dildtoppe og [flagesalt@0.25tsk].', 'Klar lage med grønne dråber.', 'Lage og olie bliver til en sauce uden arbejde. Server den til kold, røget fisk.', 'Skiller det for meget, så rør én gang med en ske.']],
  pl: [[['rundskiver', 98, 98, 0, 1.2, 'Syltede agurker', 'Gaffel', 'Afdryppet.'], ['kvist', 104, 90, 0, .8, 'Dild', 'Fingre', 'Til sidst.']],
    [['rundskiver', 98, 98, 0, 1.2, 'Syltede agurker', 'Gaffel', 'Afdryppet.'], ['strimler', 98, 90, 0, .7, 'Peberrod', 'Rivejern', 'Til sidst.']],
    [['soe', 98, 104, 0, .75, 'Æblelage', 'Ske', 'To skefulde.'], ['baade', 98, 98, 0, 1.2, 'Syltede agurker', 'Pincet', 'Stablet.'], ['olie', 98, 128, 0, 1, 'Dildolie', 'Teske', 'I lagen.'], ['kvist', 104, 84, 0, .7, 'Dildtoppe', 'Pincet', 'Til sidst.']]]
}); }

loeft('ramsloegspesto', {
  t: ['Ramsløgspesto', 'Ramsløgspesto med mandler og citronskal', 'Ramsløgscreme med brunet smør og ristet rasp'],
  s: ['Mildt hvidløg og grønne blade', 'Rundere, friskere og med mere bid', 'Glat, varm og nøddeagtig med knas på toppen'],
  faar: ['Forår på glas for næsten ingenting.', 'En pesto med mere krop.', 'En sauce til de første asparges og de første nye kartofler.'],
  oever: ['At blende kort og koldt.', 'At balancere fedt, salt og syre.', 'At bruge en urt som varm sauce.'],
  koster: ['En pande og en blender.', 'En citron mere.', 'En lille gryde mere.'],
  foer: 'Holder sig fire dage på køl med olie over og seks måneder i fryseren.',
  st: [['Skarp', 'Mere ost eller nødder.'], ['Bitter', 'Den blev blendet for længe.'], ['Flad', 'Citron og salt.']],
  dele: [
  ['Knas og ost', [
    { h: 'Solsikkekerner og parmesan', t: [GIV('knas', ['Rist solsikkekernerne', 'pande', 4, 6, 'Rist [solsikkekerner@50g] på en tør pande i 4 minutter, og køl dem. Riv [parmesan@45g] fint.', 'De er gyldne og popper.', 'Ristningen giver nøddesmag til en kerne, der ellers ikke smager af meget.', 'Er de brændt, så begynd igen. De bliver bitre.'])] },
    { h: 'Mandler og parmesan', t: [GIV('knas', ['Rist mandlerne', 'pande', 4, 8, 'Rist [mandler@55g] på en tør pande i 6 minutter, og køl dem. Riv [parmesan@45g] fint.', 'De er gyldne indeni.', 'Mandler gør pestoen cremet og lidt sød. Det klæder ramsløgets skarphed.', 'Er de blege indeni, så giv dem 2 minutter mere.'])] },
    { h: 'Rasp i brunet smør', t: [GIV('knas', ['Brun smør, og rist rasp', 'pande', 5, 11, 'Brun [smør@80g] i 4-5 minutter, til det dufter af nødder. Hæld to tredjedele fra i en kande, og rist [rasp@35g+salt@0.13tsk] i resten i 3 minutter.', 'Raspen er gylden og tør, og smørret er brunt.', 'Smørret bruges to gange: i cremen og i knaset. Så hænger smagene sammen.', 'Er raspen mørk, så hæld den straks på en kold tallerken.'])] }]],
  ['Ramsløg', [
    { h: 'Blendet kort med olie', t: [TAG('knas', ['Blend i korte stød', 'blend', 0, 5, 'Skyl [ramsløg@80g], tør dem helt, og blend dem med kerner, ost, [citron@0.5stk:citronsaft+salt@0.75tsk] i korte stød. Rør [olivenolie@130ml] i med en ske.', 'Den er grøn, grov og blank.', 'Lang blending river olivenolien i stykker og gør den bitter. Derfor røres den i til sidst.', 'Er den for tyk, så rør 1 spsk olie mere i.'])] },
    { h: 'Med skal og mere syre', t: [TAG('knas', ['Blend i korte stød', 'blend', 0, 6, 'Skyl [ramsløg@80g+persille@20g], tør dem helt, og blend dem med mandler, ost, [citron@0.75stk:citronsaft og revet skal+salt@0.75tsk] i korte stød. Rør [olivenolie@130ml] i med en ske.', 'Den er grøn, grov og dufter af citron.', 'Lidt persille gør farven dybere og smagen mildere. Så kan du bruge mere af den.', 'Er den for tyk, så rør 1 spsk olie mere i.'])] },
    { h: 'Blancheret og blendet varm', t: [['Blanchér bladene', 'gryde', 9, 7, 'Dyp [ramsløg@100g] i 1 liter kogende vand i 10 sekunder, læg dem i isvand, og klem dem helt tørre.', 'De er knaldgrønne og bløde.', 'Ti sekunder tager det skarpe og låser farven. Så kan saucen være varm uden at blive grå.', 'Er de stadig våde, så klem dem i et klæde.'], TAG('knas', ['Blend en varm creme', 'blend', 2, 7, 'Varm [grøntsagsfond@120ml+fløde@50ml] i 3 minutter, og blend det med ramsløg, [citron@0.25stk:citronsaft+salt@0.5tsk]. Hæld det brune smør i, mens du blender.', 'Den er helt glat, lysegrøn og blank.', 'Fløden er limen mellem fond og smør. Blenderen gør den luftig.', 'Skiller den, så blend 1 spsk kold fløde i.'])] }]]],
  an: [['Fyld på glas', 'anret', 0, 2, 'Kom pestoen i et rent glas, dæk den med [olivenolie@1spsk], og stil den på køl.', 'Der er et tyndt lag olie over det grønne.', 'Olien holder luften ude, så den ikke bliver brun. Stryg toppen glat efter brug.', 'Er toppen blevet brun, så skrab den af.'],
    ['Fyld på glas', 'anret', 0, 2, 'Kom pestoen i et rent glas, dæk den med [olivenolie@1spsk], og stil den på køl.', 'Der er et tyndt lag olie over det grønne.', 'Bedst dagen efter, når skallen har givet duft til olien.', 'Er toppen blevet brun, så skrab den af.'],
    ['Anret', 'anret', 0, 3, 'Følg tegningen. Læg en stor skefuld varm creme på tallerkenen, læg kartofler eller asparges i, og drys med den sprøde rasp.', 'Lysegrøn sauce med gyldent knas.', 'Knaset skal kun ligge på det halve. Så er der altid noget sprødt og noget rent.', 'Er cremen blevet kold, så varm den blidt uden at koge.']],
  pl: [[['kartofler', 98, 96, 0, 1.2, 'Nye kartofler', 'Ske', 'I midten.'], ['klat', 98, 104, 0, .8, 'Ramsløgspesto', 'Ske', 'Vendt i.']],
    [['kartofler', 98, 96, 0, 1.2, 'Nye kartofler', 'Ske', 'I midten.'], ['klat', 98, 104, 0, .8, 'Ramsløgspesto', 'Ske', 'Vendt i.'], ['krummer', 98, 88, 0, .8, 'Mandler', 'Fingre', 'Til sidst.']],
    [['soe', 98, 104, 0, .9, 'Ramsløgscreme', 'Bagsiden af en ske', 'Nederst.'], ['staenger', 98, 96, 0, 1.1, 'Asparges', 'Tang', 'I cremen.'], ['krummer', 88, 90, 0, 1.1, 'Ristet rasp', 'Fingre', 'Kun på det halve.']]]
});
})();
