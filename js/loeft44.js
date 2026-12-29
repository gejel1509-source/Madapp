/* Løftede retter, hold 15: grønkål, appelsin og drikke uden alkohol. Formatet står i niveau.js, de fælles trin i byggesten.js */
(() => {
const B = BYGGESTEN;

/* ---------- Grønkålssalat ---------- */
const masser = (g) => GIV('kaal', ['Massér kålen mørk', 'rør', 0, 7, `Riv [grønkål@${g}g] fra stokken i mundrette stykker. Massér den med [citron@0.5stk:citronsaft+salt@0.5tsk] i 2 minutter.`, 'Den er mørk, blank og fylder kun det halve.', 'Salt, syre og hænder bryder cellerne i kålen. Så bliver den mør uden at blive kogt.', 'Er den stadig sej, så massér et minut mere.']);
loeft('groenkaalssalat', {
  t: ['Masseret grønkålssalat med æble og hasselnød', 'Grønkålssalat med ristede hasselnødder og syltet løg', 'Grønkål rå og sprød med æblecreme og brunet smør'],
  s: ['Mørkt grønt, sprødt æble og ristet nød', 'Mere syre, mere knas og en rund dressing', 'Tre slags sprødt på en syrlig creme'],
  faar: ['Rå kål, der er blød nok til at spise.', 'En salat, der kan stå på et julebord.', 'Grønkål som en vinterforret.'],
  oever: ['At massere kål.', 'At bygge knas og syre ind.', 'At bruge én råvare rå, blød og sprød.'],
  koster: ['En skål og to hænder.', 'En ovn til nødderne.', 'En ovn, en gryde og en stavblender.'],
  foer: 'Kålen kan stå en dag på køl med dressing på. Kom nødder og æble på til sidst.',
  st: [['Sej', 'Massér den lidt mere.'], ['Flad', 'Citron og salt.'], ['Tør', 'Lidt mere olie.']],
  dele: [
  ['Grønkål', [
    { h: 'Masseret med citron og salt', t: [masser(150)] }, 0,
    { h: 'Halvt masseret og halvt bagt sprødt', t: [P(['Bag kålchips', 'ovn', 5, 18, 'Riv [grønkål@60g] i store stykker, vask og tør den helt. Vend den med [rapsolie@2tsk+salt@0.13tsk], og bag den i ét lag ved 150 °C i 14 minutter.', 'Bladene er sprøde og stadig grønne.', 'Lav varme tørrer bladene, før de bliver brune. Brune blade er bitre.', 'Er nogle bløde, så giv dem 3 minutter mere.']), masser(120)] }]],
  ['Dressing', [
    { h: 'Olie, sennep og honning', t: [GIV('dres', ['Pisk en sennepsdressing', 'pisk', 0, 3, 'Pisk [olivenolie@2.5spsk+sennep@1tsk+honning@1tsk] sammen.', 'Den er tyk og blank.', 'Citronen er allerede i kålen. Derfor skal der kun fedt og lidt sødme i dressingen.', 'Skiller den, så pisk 1 tsk vand i.'])] },
    { h: 'Med syltet rødløg', t: [GIV('dres', P(['Sylt løg, og pisk dressing', 'hvil', 0, 21, 'Skær [rødløg@40g] i tynde ringe, og lad dem trække i [æblecidereddike@1.5spsk+sukker@1tsk] i 15 minutter. Pisk [olivenolie@2.5spsk+sennep@1tsk+honning@1tsk] sammen med lagen.', 'Løgene er lyserøde, og dressingen er tyk.', 'Lagen fra løgene er syren i dressingen. Så går intet til spilde.', 'Skiller den, så pisk 1 tsk vand i.']))] },
    { h: 'Lunt brunet smør med eddike', t: [GIV('dres', ['Brun smør til dressing', 'gryde', 5, 7, 'Brun [smør@35g] i 5 minutter. Tag gryden af, og pisk [æblecidereddike@2tsk+sennep@1tsk+salt@0.13tsk] i.', 'Den er brun, blank og let tyk.', 'Lunt fedt på rå kål gør den blødere og fjerner det rå. Brug den med det samme.', 'Stivner den, så varm den et øjeblik.'])] }]],
  ['Til', [
    { h: 'Æble, hasselnød og parmesan', t: [['Gør æble og nødder klar', 'skær', 0, 6, 'Skær [æble@150g] i tynde skiver, hak [hasselnødder@40g], og høvl [parmesan@25g].', 'Skiverne er tynde nok til at bøje.', 'Sødt, fedt og salt er det, bitter kål mangler.', 'Bliver æblet brunt, så vend det i lidt citron.']] },
    { h: 'Ovnristede nødder, æble og parmesan', t: [B.noedder('hasselnødder', 40), ['Skær æblet i stave', 'skær', 0, 4, 'Skær [æble@150g] i tynde stave, og høvl [parmesan@30g].', 'Stavene er sprøde og lige store.', 'Stave giver mere bid end skiver og blander sig bedre i kålen.', 'Bliver æblet brunt, så vend det i lidt citron.']] },
    { h: 'Æblecreme og ristede nødder', t: [B.noedder('hasselnødder', 30), ['Kog og blend æblecreme', 'gryde', 4, 18, 'Kog [æble@250g] i tern med [smør@15g+vand@50ml+salt@0.25tsk] under låg i 13 minutter. Blend i 2 minutter med [æblecidereddike@1tsk].', 'Cremen er blank og bliver liggende på en ske.', 'Æblets sødme og syre dæmper det bitre i kålen.', 'Er den tynd, så kog den i 3 minutter uden låg.']] }]]],
  an: [TAG('kaal dres', ['Vend salaten sammen', 'rør', 0, 2, 'Vend kålen i dressingen, og derefter æblet. Drys med nødder og parmesan.', 'Hvert blad er blankt.', 'Den holder sig sprød til næste dag, fordi kål ikke falder sammen som salat.', 'Er den for sur, så rør 1 tsk honning i.']),
    TAG('kaal dres', ['Vend, og byg i højden', 'anret', 0, 3, 'Vend kålen i dressingen, og læg den højt på et fad. Fordel æble, syltet løg, nødder og parmesan over.', 'Man kan se mørkegrønt, lyserødt og hvidt.', 'Læg toppen på til sidst. Så synker den ikke til bunds.', 'Er den for sur, så rør 1 tsk honning i.']),
    TAG('kaal dres', ['Creme, kål, chips', 'anret', 0, 4, 'Følg tegningen. Smør æblecremen ud, vend den bløde kål i det lune smør, og læg den på. Stik kålchips ned, og drys med nødder.', 'Chipsene står op og er tørre.', 'De sprøde blade må ikke røre dressingen. De bliver bløde på et øjeblik.', 'Er de blevet bløde, så giv dem 2 minutter i ovnen.'])],
  pl: [[['tot', 98, 100, 0, 1.4, 'Masseret grønkål', 'Tang', 'I en bunke.'], ['ringe', 106, 96, 0, .9, 'Æble', 'Fingre', 'Imellem.'], ['krummer', 98, 90, 0, 1, 'Hasselnødder og parmesan', 'Fingre', 'Til sidst.']],
    [['tot', 98, 100, 0, 1.4, 'Masseret grønkål', 'Tang', 'Højt.'], ['strimler', 104, 92, 0, .9, 'Æble i stave', 'Fingre', 'På toppen.'], ['ringe', 90, 96, 0, .7, 'Syltet rødløg', 'Fingre', 'På toppen.'], ['krummer', 98, 88, 0, 1, 'Nødder og parmesan', 'Fingre', 'Til sidst.']],
    [['pure', 92, 102, 0, 1.4, 'Æblecreme', 'Bagsiden af en ske', 'Nederst.'], ['tot', 102, 98, 0, 1, 'Blød grønkål', 'Tang', 'På cremen.'], ['blade', 102, 82, 0, 1.4, 'Kålchips', 'Fingre', 'Stukket ned.'], ['krummer', 98, 110, 0, .9, 'Hasselnødder', 'Fingre', 'Til sidst.']]]
});

/* ---------- Grønlangkål ---------- */
const kogVrid = (g) => GIV('kaal', P(['Kog kålen, og vrid den', 'kog', 7, 18, `Kog [grønkål@${g}g], uden stokke, i 3 liter letsaltet vand i 9 minutter. Køl den i koldt vand, vrid den hårdt, og hak den fint.`, 'Den er en tør, mørkegrøn klump, før du hakker.', 'Vand er grunden til, at grønlangkål bliver tynd. Vrid én gang mere, end du tror.', 'Drypper den stadig, så vrid i et viskestykke.']));
const sovs = (smor, x, y) => GIV('sovs', ['Kog en flødesauce', 'gryde', 4, 12, `Smelt [smør@${smor}g]${x}, og rør [mel@2.5spsk] i. Pisk [mælk@300ml+fløde@100ml] i lidt ad gangen, og kog i 4 minutter.`, 'Saucen er tyk og helt glat.', y, 'Er der klumper, så pisk hårdt, eller pres den gennem en si.']);
loeft('groenlangkaal', {
  t: ['Grønlangkål', 'Grønlangkål med brunet smør, løg og peberrod', 'Cremet grønkål med sprøde blade og syltede løgringe'],
  s: ['Cremet grønkål med muskat', 'Dybere og skarpere, med et stik af peberrod', 'Glat, sprødt og surt i samme ret'],
  faar: ['Julens grønne klassiker, som ikke er vandet.', 'Samme ret, men med mere kant.', 'Grønlangkål, du kan servere for hvem som helst.'],
  oever: ['At koge og vride kål.', 'At brune smør til en sauce.', 'At blende grønt, uden at det bliver gråt.'],
  koster: ['To gryder.', 'Lidt mere at hakke.', 'En ovn og en stavblender.'],
  foer: 'Holder sig tre dage på køl. Varm den langsomt med lidt mælk.',
  st: [['Tynd', 'Kog den ind i nogle minutter.'], ['Bitter', 'Et nip sukker.'], ['Tung', 'Lidt eddike.']],
  dele: [
  ['Grønkål', [
    { h: 'Kogt, vredet og hakket i flødesauce', t: [kogVrid(400), sovs(35, '', 'Melet skal koge, ellers smager det af mel. Fløden gør kålen blød i smagen.'), TAG('kaal sovs', GIV('ret', ['Saml kålen, og smag til', 'simre', 3, 9, 'Vend kålen i saucen, og lad den simre i 5 minutter. Smag til med [salt@1tsk+sukker@1tsk+muskatnød@0.25tsk+æblecidereddike@1tsk].', 'Den er cremet og falder tungt af skeen.', 'Sukker er til kålens bitterhed, og eddike er til fløden. Du skal ikke kunne smage nogen af dem.', 'Er den tynd, så kog den ind i 3 minutter mere.']))] },
    { h: 'På brunet smør og løg med peberrod', t: [kogVrid(400), ['Svits løget blødt', 'gryde', 4, 10, 'Svits [løg@100g], fint hakket, i [smør@15g] i 8 minutter uden farve, og tag det op.', 'Løget er blankt og blødt.', 'Løg giver sødme, så du kan bruge mindre sukker.', 'Tager det farve, så skru ned og kom 1 spsk vand i.'], sovs(45, ', lad det brune i 3 minutter, til det dufter af nødder', 'Brunet smør og kål smager begge af nød. De løfter hinanden.'), TAG('kaal sovs', GIV('ret', ['Saml kålen, og smag til', 'simre', 3, 9, 'Vend kål og løg i saucen, og lad den simre i 5 minutter. Rør [peberrod@15g], fintrevet, i, og smag til med [salt@1tsk+muskatnød@0.25tsk+æblecidereddike@2tsk].', 'Den er cremet og falder tungt af skeen.', 'Peberrod skal i til sidst. Varmen tager styrken på få minutter.', 'Er den tynd, så kog den ind i 3 minutter mere.']))] },
    { h: 'Blendet glat og grøn', t: [GIV('kaal', P(['Kog kålen kort, og vrid den', 'kog', 9, 14, 'Kog [grønkål@400g], uden stokke, i 3 liter saltet vand i 5 minutter. Læg den straks i iskoldt vand, og vrid den helt tør.', 'Den er stærkt grøn og tør.', 'Kort tid og kulde holder farven. Den skal blendes, så den behøver ikke være helt mør.', 'Er den stadig våd, så vrid i et viskestykke.'])), sovs(35, '', 'Her er saucen kun det, der holder cremen sammen. Kålen er hovedsagen.'), TAG('kaal sovs', GIV('ret', ['Blend kålen glat', 'blend', 2, 8, 'Blend kålen i den varme sauce i 4 minutter. Smag til med [salt@1tsk+muskatnød@0.25tsk+æblecidereddike@2tsk], og varm den kun lige igennem.', 'Den er mørkegrøn, tyk og næsten glat.', 'Varm den kort. Lang varme gør det grønne gråt.', 'Er den for tyk, så blend 2 spsk mælk i.']))] }]],
  ['Til', [
    { h: 'Som den er', t: [] },
    { h: 'Sprøde brødkrummer', t: [B.krummer(40)] },
    { h: 'Kålchips og syltede løgringe', t: [['Sylt løgringene', 'hvil', 0, 22, 'Skær [rødløg@60g] i ringe, og vend dem med [æblecidereddike@2spsk+sukker@1spsk+salt@0.13tsk]. Lad dem trække i 20 minutter.', 'Ringene er lyserøde og bløde.', 'Fed og mild kål skal have noget surt at stå imod.', 'Er de skarpe, så giv dem 10 minutter mere.'], P(['Bag kålchips', 'ovn', 5, 18, 'Riv [grønkål@50g] i store stykker, vask og tør den helt. Vend den med [rapsolie@2tsk+salt@0.13tsk], og bag den i ét lag ved 150 °C i 14 minutter.', 'Bladene er sprøde og stadig grønne.', 'Lav varme tørrer bladene, før de bliver brune. Brune blade er bitre.', 'Er nogle bløde, så giv dem 3 minutter mere.'])] }]]],
  an: [TAG('ret', ['Server kålen varm', 'anret', 0, 1, 'Kom kålen i en varm skål, og riv lidt muskatnød over.', 'Den er grøn, cremet og uden vand i kanten.', 'Klassisk til hamburgerryg, medister og brunede kartofler.', 'Er der vand i kanten, så kog den ind i et par minutter.']),
    TAG('ret', ['Drys krummer på', 'anret', 0, 1, 'Kom kålen i en varm skål, og drys krummerne over lige før servering.', 'Krummerne ligger tørre på toppen.', 'Krummerne giver knas til en ret, hvor alt andet er blødt.', 'Er krummerne bløde, så rist dem et minut igen.']),
    TAG('ret', ['Creme, ringe, chips', 'anret', 0, 3, 'Følg tegningen. Smør cremen ud, læg løgringene på, og stik kålchips ned.', 'Mørkegrøn creme med lyserøde ringe.', 'Den sure ring og det sprøde blad skal med på hver gaffel.', 'Løber cremen, så kog den ind i 2 minutter.'])],
  pl: [[['pure', 98, 102, 0, 1.5, 'Grønlangkål', 'Ske', 'I en varm skål.'], ['krummer', 98, 96, 0, .6, 'Muskatnød', 'Rivejern', 'Til sidst.']],
    [['pure', 98, 102, 0, 1.5, 'Grønlangkål', 'Ske', 'I en varm skål.'], ['krummer', 98, 94, 0, 1.2, 'Sprøde krummer', 'Fingre', 'Til sidst.']],
    [['pure', 98, 102, 0, 1.5, 'Grønkålscreme', 'Bagsiden af en ske', 'Bredt ud.'], ['ringe', 98, 100, 0, 1, 'Syltet rødløg', 'Fingre', 'På cremen.'], ['blade', 104, 84, 0, 1.4, 'Kålchips', 'Fingre', 'Stukket ned.']]]
});

/* ---------- Appelsinsalat ---------- */
loeft('appelsinsalat', {
  t: ['Appelsinsalat med rødløg og oliven', 'Appelsin og fennikel med ristede mandler', 'Appelsin på tre måder med burrata og olivenknas'],
  s: ['Kold, sød og salt på samme tid', 'Sprødere, grønnere og med mere bid', 'Rå, brændt og kogt ind ved siden af kold ost'],
  faar: ['Siciliansk vintersalat af tre ting.', 'En rigtig forret i januar.', 'Citrus, som den bliver serveret på en god restaurant.'],
  oever: ['At skære citrus rent.', 'At skære fennikel tyndt og sprødt.', 'At styre sødt, surt og bittert.'],
  koster: ['En skarp kniv.', 'En pande til mandlerne.', 'En ovn, en pande og en lille gryde.'],
  foer: 'Skær appelsinerne samme dag. Saml først salaten, når I skal spise.',
  st: [['For sød', 'Mere eddike og salt.'], ['Vandet', 'Hæld saften fra, og drik den.'], ['Flad', 'Flagesalt.']],
  dele: [
  ['Appelsin', [
    { h: 'I tynde skiver uden hvidt', t: [GIV('app', ['Skær appelsinerne', 'skær', 0, 7, 'Skær skræl og alt det hvide af [appelsin@3stk] med en skarp kniv, og skær dem i tynde skiver. Gem saften fra brættet.', 'Skiverne er klare og uden hvide kanter.', 'Det hvide er bittert og sejt. Følg buen med kniven, fra top til bund.', 'Er der hvidt tilbage, så skær det fra i små stykker.'])] }, 0,
    { h: 'Rå fileter, brændte skiver og sirup', t: [GIV('app', ['Filér to appelsiner', 'skær', 0, 11, 'Skær skræl og alt det hvide af [appelsin@2stk], og skær fileterne ud mellem hinderne. Pres saften af resterne ned i en gryde.', 'Fileterne er hele, blanke og uden hinde.', 'Uden hinde smelter fileten på tungen. Saften fra resterne bliver til sauce.', 'Går de i stykker, så brug dem alligevel.']), TAG('app', ['Kog saften til sirup', 'gryde', 6, 8, 'Kog saften med [rødvinseddike@1tsk+sukker@1tsk+stjerneanis@1stk] i 6 minutter, til den er tyk.', 'Den dækker bagsiden af skeen.', 'Kogt ind bliver saften både sødere og surere. Få dråber er nok.', 'Er den for tyk, så rør 1 tsk vand i.']), ['Brænd en appelsin', 'pande', 9, 5, 'Skær [appelsin@1stk] med skræl i tykke skiver, og brænd dem på en tør, glohed pande i 3 minutter på den ene side.', 'Den ene side er mørk i pletter.', 'Det brændte giver bitterhed og røg til al den sødme.', 'Klistrer de, så vent. De slipper selv.']] }]],
  ['Grønt', [
    { h: 'Rødløg i koldt vand', t: [P(['Læg løget i koldt vand', 'hvil', 0, 8, 'Skær [rødløg@40g] i papirtynde ringe, og læg dem i koldt vand i 5 minutter. Tør dem.', 'Ringene er sprøde og næsten gennemsigtige.', 'Vandet tager det skarpeste, så løget ikke overdøver frugten.', 'Er de stadig skarpe, så skift vandet.'])] },
    { h: 'Fennikel og rødløg', t: [P(['Gør fenniklen sprød', 'køl', 0, 16, 'Høvl [fennikel@150g+rødløg@30g] så tyndt, du kan, og læg det i isvand i 10 minutter. Tør det helt.', 'Skiverne krøller og er helt sprøde.', 'Fennikel og appelsin er et klassisk par på Sicilien. Den smager let af anis.', 'Er skiverne bløde, så var de for tykke. Giv dem 5 minutter mere.'])] }, 1]],
  ['Til', [
    { h: 'Sorte oliven, chili og mynte', t: [['Gør toppen klar', 'skær', 0, 3, 'Halvér [sorte oliven@50g], og pluk [mynte@5g].', 'Olivenerne er uden sten.', 'Sorte oliven er salte og let bitre. De gør appelsinen til mad i stedet for dessert.', 'Er olivenerne meget salte, så skyl dem.']] },
    { h: 'Oliven, mynte og ristede mandler', t: [['Rist mandlerne', 'pande', 5, 6, 'Rist [mandler@30g], groft hakkede, i [olivenolie@1tsk] i 4 minutter, og drys med [salt@0.13tsk]. Halvér [sorte oliven@50g], og pluk [mynte@5g].', 'De er gyldne og dufter varmt.', 'Knas og salt på noget blødt og sødt gør salaten mere spændende.', 'Er de mørke, så begynd igen. De bliver bitre.']] },
    { h: 'Burrata og tørrede oliven', t: [P(['Tør olivenerne', 'ovn', 4, 47, 'Dup [sorte oliven@60g] tørre, hak dem groft, og tør dem i ovnen ved 130 °C i 45 minutter.', 'De er skrumpet og smuldrer mellem fingrene, når de er kolde.', 'Uden vand bliver oliven til et sort, salt drys, der knaser.', 'Er de stadig bløde, så giv dem 10 minutter mere.']), P(['Tag burrataen ud af køleskabet', 'hvil', 0, 12, 'Hæld væden fra [burrata@125g], og lad den ligge på bordet i 10 minutter.', 'Den er blød at røre ved.', 'Iskold ost smager af næsten ingenting. Den skal være kølig, ikke kold.', 'Har du travlt, så læg den i lunkent vand i posen.'])] }]]],
  an: [TAG('app', ['Læg skiverne ud', 'anret', 0, 2, 'Læg skiverne fladt på et fad med løg, oliven og mynte. Dryp med [olivenolie@2spsk+rødvinseddike@1tsk], og drys med [flagesalt@0.25tsk+chiliflager@0.25tsk].', 'Alt ligger i ét lag og skinner.', 'Et fladt fad giver lidt af alt på hver gaffel. En dyb skål gør det modsatte.', 'Er der meget saft, så hæld noget af den fra.']),
    TAG('app', ['Byg salaten luftigt', 'anret', 0, 3, 'Læg appelsin på fadet, fennikel og løg løst ovenpå, og til sidst oliven, mandler og mynte. Dryp med [olivenolie@2spsk+rødvinseddike@1.5tsk], og drys med [flagesalt@0.25tsk+chiliflager@0.25tsk].', 'Fenniklen står i krøller.', 'Tungt nederst og let øverst. Så ser den frisk ud længere.', 'Er fenniklen våd, så tør den en gang til.']),
    TAG('app', ['Ost i midten, frugt rundt om', 'anret', 0, 4, 'Følg tegningen. Riv burrataen ud i midten, læg fileter og brændte skiver rundt om, og fennikel på toppen. Dryp med sirup og [olivenolie@1.5spsk], og drys med oliven og [flagesalt@0.25tsk].', 'Hvidt, orange og sort ved siden af hinanden.', 'Den fede, kolde ost samler det sure, det søde og det bitre.', 'Er osten meget våd, så dup den let.'])],
  pl: [[['ringe', 92, 100, 0, 1.6, 'Appelsin i skiver', 'Fingre', 'Fladt på fadet.'], ['ringe', 112, 96, 0, .7, 'Rødløg', 'Fingre', 'Hist og her.'], ['krummer', 98, 100, 0, 1.2, 'Sorte oliven', 'Fingre', 'Imellem.'], ['blade', 98, 86, 0, .9, 'Mynte', 'Fingre', 'Til sidst.']],
    [['ringe', 92, 104, 0, 1.6, 'Appelsin i skiver', 'Fingre', 'Nederst.'], ['strimler', 102, 94, 0, 1.1, 'Fennikel', 'Fingre', 'Løst ovenpå.'], ['krummer', 98, 98, 0, 1.2, 'Mandler og oliven', 'Fingre', 'Til sidst.'], ['blade', 104, 84, 0, .9, 'Mynte', 'Fingre', 'Til sidst.']],
    [['klat', 98, 102, 0, 1.3, 'Burrata', 'Fingre', 'Revet ud.'], ['baade', 78, 108, 0, .8, 'Appelsinfileter', 'Fingre', 'Rundt om.'], ['ringe', 126, 96, 0, .9, 'Brændt appelsin', 'Tang', 'Rundt om.'], ['strimler', 102, 86, 0, .8, 'Fennikel', 'Fingre', 'Øverst.'], ['krummer', 98, 100, 0, .9, 'Tørrede oliven', 'Fingre', 'Til sidst.'], ['prikker', 98, 138, 0, .8, 'Appelsinsirup', 'Teske', 'Rundt om.']]]
});

/* ---------- Rabarberlemonade ---------- */
loeft('rabarberlemonade', {
  t: ['Rabarberlemonade', 'Rabarberlemonade med ingefær og citronskal', 'Klar rabarberdrik med jordbær og is af samme saft'],
  s: ['Lyserød, skarp og iskold', 'Mere duft og lidt varme i halsen', 'Krystalklar, syrlig og ren'],
  faar: ['Forår på flaske.', 'En lemonade til voksne.', 'Et glas, der kan stå i stedet for vin.'],
  oever: ['At trække saft uden at koge.', 'At bygge duft med skal og rod.', 'At gøre en saft helt klar.'],
  koster: ['En gryde og en si.', 'Lidt skrælning.', 'Saften skal dryppe, og isen skal fryse.'],
  foer: 'Siruppen holder sig fem dage på køl og seks måneder i fryseren.',
  st: [['For sur', 'Lidt mere sukker, rørt ud.'], ['For sød', 'Citron.'], ['Mat', 'Et lille nip salt.']],
  dele: [
  ['Saft', [
    { h: 'Trukket under kogepunktet', t: [GIV('saft', P(['Træk saften ud', 'simre', 2, 27, 'Kom [rabarber@500g], i tynde skiver, i en gryde med [vand@700ml]. Varm til lige under kogepunktet, og hold den der i 20 minutter.', 'Vandet er lyserødt, og rabarberne er blege.', 'Koger den, smager den af grød. Rolig varme giver farve, syre og friskhed.', 'Koger den op, så tag gryden af, og lad den trække uden varme.'])), TAG('saft', GIV('klar', P(['Si, sød og køl', 'si', 0, 39, 'Hæld saft og rabarber gennem en si uden at presse. Rør [sukker@150g+citron@1stk:citronsaft] i, mens saften er varm, og stil den på køl i 30 minutter.', 'Saften er klar og smager for stærkt.', 'Presser du, bliver den uklar. Den skal være for stærk nu, fordi der kommer vand i.', 'Er sukkeret ikke smeltet, så varm den en smule.'])))] },
    { h: 'Trukket med ingefær og citronskal', t: [GIV('saft', P(['Træk saften ud', 'simre', 2, 27, 'Kom [rabarber@500g+ingefær@20g], i tynde skiver, i en gryde med [vand@700ml] og skrællen af [citron@1stk]. Varm til lige under kogepunktet, og hold den der i 20 minutter.', 'Vandet er lyserødt og dufter af citron.', 'Skallen giver duft uden syre. Skræl tyndt, for det hvide er bittert.', 'Koger den op, så tag gryden af, og lad den trække uden varme.'])), TAG('saft', GIV('klar', P(['Si, sød og køl', 'si', 0, 39, 'Hæld saft og rabarber gennem en si uden at presse. Rør [sukker@140g+salt@0.13tsk] og saften af citronen i, mens det er varmt, og stil det på køl i 30 minutter.', 'Saften er klar og smager for stærkt.', 'Et nip salt får frugten frem, uden at det smager af salt.', 'Er sukkeret ikke smeltet, så varm den en smule.'])))] },
    { h: 'Trukket med jordbær og filtreret klar', t: [GIV('saft', P(['Træk saften ud', 'simre', 2, 27, 'Kom [rabarber@500g], i tynde skiver, og [jordbær@150g], i kvarte, i en gryde med [vand@600ml+sukker@130g+salt@0.13tsk]. Varm til lige under kogepunktet, og hold den der i 20 minutter.', 'Vandet er dybt lyserødt, og frugten er bleg.', 'Jordbær giver sødme og duft til rabarberens syre. I juni kan du få begge dele fra dansk jord.', 'Koger den op, så tag gryden af, og lad den trække uden varme.'])), TAG('saft', GIV('klar', P(['Filtrér saften klar', 'si', 0, 98, 'Hæld saften i et kaffefilter i en si, og lad den dryppe på køl i 90 minutter uden at røre. Smag til med [citron@0.75stk:citronsaft].', 'Den er så klar, at du kan læse gennem glasset.', 'Filteret tager alt det, der gør saften mat. Tålmodighed er det eneste, det kræver.', 'Løber det for langsomt, så skift filter.'])))] }]],
  ['Is og glas', [
    { h: 'Isterninger', t: [] },
    { h: 'Isterninger og citronskal', t: [['Skær citronskal', 'skær', 0, 2, 'Skræl 6 tynde strimler af [citron@0.5stk], og vrid dem over glassene.', 'Der ligger en fin tåge af olie på glasset.', 'Olien i skallen er det første, næsen møder.', 'Er strimlen tyk og hvid, så skrab det hvide af.']] },
    { h: 'Is af rabarbersaft', t: [TAG('klar', P(['Frys lidt af saften', 'køl', 0, 185, 'Hæld 2 dl af saften i en isterningbakke, og frys den i 3 timer.', 'Terningerne er helt faste.', 'Almindelig is gør drikken tyndere. Denne is gør den stærkere, mens den smelter.', 'Er de ikke faste, så brug almindelig is, og server mindre vand.']))] }]]],
  an: [TAG('klar', ['Bland med danskvand', 'anret', 0, 2, 'Fyld seks glas med is, hæld saften i, og fyld op med [danskvand@1200ml], iskold.', 'Den bruser og er lyserød hele vejen ned.', 'Danskvand til allersidst holder på boblerne.', 'Er den for stærk, så kom mere danskvand i.']),
    TAG('klar', ['Bland, og vrid citronskal', 'anret', 0, 2, 'Fyld seks glas med is, hæld saften i, og fyld op med [danskvand@1100ml], iskold. Læg citronskallen i.', 'Den bruser og dufter af citron.', 'Du smager med næsen først. Derfor skal skallen øverst.', 'Er den for stærk, så kom mere danskvand i.']),
    TAG('klar', ['Hæld saften over lyserød is', 'anret', 0, 3, 'Følg tegningen. Læg to lyserøde isterninger i små, kolde glas, hæld saften over, og fyld halvt op med [danskvand@600ml], iskold.', 'Drikken er klar, og isen er den eneste farveprik.', 'Mindre vand og bedre is. Server den i små glas til maden.', 'Er den for syrlig, så rør 1 tsk sukker ud i lidt varmt vand, og kom det i.'])],
  skaal: true,
  pl: [[['klarsuppe', 98, 100, 0, .9, 'Rabarberlemonade', 'Kande', 'I et højt glas.'], ['firkant', 98, 98, 12, .5, 'Is', 'Tang', 'Først i glasset.']],
    [['klarsuppe', 98, 100, 0, .9, 'Rabarberlemonade', 'Kande', 'I et højt glas.'], ['firkant', 92, 104, 12, .5, 'Is', 'Tang', 'Først i glasset.'], ['bue', 112, 88, 0, .6, 'Citronskal', 'Fingre', 'Øverst.']],
    [['klarsuppe', 98, 100, 0, .9, 'Klar rabarbersaft', 'Kande', 'I et lille glas.'], ['firkant', 88, 100, 10, .45, 'Is af rabarber', 'Tang', 'Først i glasset.'], ['firkant', 112, 96, -14, .45, 'Is af rabarber', 'Tang', 'Først i glasset.']]]
});

/* ---------- Jordbærlemonade ---------- */
loeft('jordbaerlemonade', {
  t: ['Jordbærlemonade med basilikum', 'Jordbærlemonade med eddike og sort peber', 'Klart jordbærvand med basilikum og en dråbe olie'],
  s: ['Søde bær med et grønt strejf', 'Skarpere, dybere og mindre sød', 'Ren jordbærduft i et lille, koldt glas'],
  faar: ['Sommer på et øjeblik.', 'En lemonade med kant.', 'Jordbær uden frugtkød, kun smag.'],
  oever: ['At trække saft med sukker.', 'At bruge eddike i en drik.', 'At trække klar saft over damp.'],
  koster: ['En skål og en si.', 'Bærrene skal trække lidt længere.', 'Et vandbad og god tid.'],
  foer: 'Saften holder sig to dage på køl. Danskvand skal i til sidst.',
  st: [['For sød', 'Citron.'], ['For tynd', 'Mindre danskvand.'], ['Flad', 'Et lille nip salt.']],
  dele: [
  ['Saft', [
    { h: 'Mast med sukker og citron', t: [GIV('saft', P(['Træk og si saften', 'hvil', 0, 18, 'Mos [jordbær@300g] med [sukker@50g+citron@1.5stk:citronsaft], og lad dem trække i 10 minutter. Pres dem gennem en si med en ske.', 'Saften er rød, tyk og uden kerner.', 'Sukker og syre trækker saften ud helt uden varme. Derfor smager den friskt.', 'Går det trægt, så rør 2 spsk vand i, mens du presser.']))] },
    { h: 'Trukket med eddike og peber', t: [GIV('saft', P(['Træk med eddike og peber', 'hvil', 0, 38, 'Mos [jordbær@350g] med [sukker@50g+æblecidereddike@2spsk+peber@0.25tsk+citron@0.5stk:citronsaft]. Lad det trække i 30 minutter, og pres det gennem en si.', 'Saften er mørkerød og dufter let krydret.', 'Eddike i saft er en gammel måde at holde frugt på. I dag bruger man det for smagens skyld.', 'Er den for skarp, så rør 1 spsk sukker i.']))] },
    { h: 'Klar saft trukket over damp', t: [GIV('saft', P(['Træk klar saft over damp', 'gryde', 2, 78, 'Kom [jordbær@600g+sukker@60g] i en skål, dæk den tæt, og stil den over en gryde med simrende vand i 45 minutter. Hæld det i en si med et klæde, og lad det dryppe på køl i 30 minutter uden at presse. Rør [citron@1stk:citronsaft+salt@0.13tsk] i.', 'Saften er klar som rødt glas.', 'Dampen varmer bærrene langsomt, så de slipper saften uden at koge. Bærrene bagefter er gode på yoghurt.', 'Er den uklar, så hæld den gennem et kaffefilter.']))] }]],
  ['Grønt', [
    { h: 'Klappet basilikum', t: [['Klap basilikummen', 'skær', 0, 1, 'Pluk [basilikum@8g], og klap bladene hårdt mellem hænderne én gang.', 'Det dufter kraftigt med det samme.', 'Et klap åbner bladet og frigiver duften uden at gøre det sort.', 'Bliver bladene mørke, så er de klappet for tidligt.']] }, 0,
    { h: 'Basilikumolie i dråber', t: [['Blend en basilikumolie', 'blend', 0, 7, 'Dyp [basilikum@15g] i 1 liter kogende vand i 10 sekunder, køl i koldt vand, og klem det tørt. Blend med [rapsolie@50ml] i 2 minutter, og hæld olien gennem en si.', 'Olien er klar og stærkt grøn.', 'Få dråber olie på overfladen bærer duften op til næsen, før du drikker.', 'Er den grumset, så brug kun toppen.']] }]]],
  an: [TAG('saft', ['Byg glassene', 'anret', 0, 2, 'Fordel [is@200g] og saften i fire glas, fyld op med [danskvand@800ml], iskold, og læg basilikum i.', 'Den er lysere i toppen og mørkere i bunden.', 'Rør kun en gang. Hver tur med skeen koster bobler.', 'Er den for sød, så pres lidt mere citron i.']),
    TAG('saft', ['Byg glassene', 'anret', 0, 2, 'Fordel [is@200g] og saften i fire glas, fyld op med [danskvand@700ml], iskold, og læg basilikum i. Kværn lidt peber over.', 'Små, sorte prikker ligger på overfladen.', 'Peber og jordbær er et gammelt par. Peberens duft gør bærrene mere spændende.', 'Er den for sur, så rør lidt sukker ud i saften.']),
    TAG('saft', ['Server små, kolde glas', 'anret', 0, 2, 'Følg tegningen. Hæld den iskolde saft i små glas med [danskvand@200ml], og sæt tre dråber basilikumolie på overfladen.', 'De grønne dråber ligger på det røde.', 'Server den som en velkomst eller mellem to retter. Lidt er nok.', 'Er den lunken, så stil glassene i fryseren i 10 minutter.'])],
  skaal: true,
  pl: [[['klarsuppe', 98, 100, 0, .9, 'Jordbærlemonade', 'Kande', 'I et højt glas.'], ['firkant', 94, 104, 12, .5, 'Is', 'Tang', 'Først i glasset.'], ['blade', 104, 90, 0, .8, 'Basilikum', 'Fingre', 'Øverst.']],
    [['klarsuppe', 98, 100, 0, .9, 'Jordbærlemonade', 'Kande', 'I et højt glas.'], ['firkant', 94, 104, 12, .5, 'Is', 'Tang', 'Først i glasset.'], ['blade', 104, 90, 0, .8, 'Basilikum', 'Fingre', 'Øverst.'], ['krummer', 98, 98, 0, .6, 'Peber', 'Kværn', 'Til sidst.']],
    [['klarsuppe', 98, 100, 0, .9, 'Klart jordbærvand', 'Kande', 'I et lille glas.'], ['prikker', 98, 100, 0, .7, 'Basilikumolie', 'Teske', 'På overfladen.']]]
});

/* ---------- Gløgg ---------- */
const ekstrakt = (saft, resten) => GIV('eks', P(['Kog en krydderekstrakt', 'simre', 3, 14, `Kog ${saft} ved svag varme i 12 minutter.`, 'Det dufter kraftigt, og væsken er mørk.', resten, 'Koger det tørt, så kom 1 dl saft i.']));
loeft('gloegg', {
  t: ['Alkoholfri gløgg', 'Gløgg på karamel med ristede mandler', 'Gløgg trukket natten over med brændt appelsin'],
  s: ['Varm drue, appelsin og krydderier', 'Mørkere, rundere og med smag af karamel', 'Dyb, klar og let røget'],
  faar: ['Gløgg uden alkohol, som ikke smager af saft.', 'Mere dybde uden mere sukker.', 'Den gløgg, som gæsterne spørger til.'],
  oever: ['At trække krydderier ud.', 'At lave en karamel til en drik.', 'At bygge smag over to dage.'],
  koster: ['En gryde og en si.', 'En pande til mandlerne.', 'Den skal trække fra dagen før.'],
  foer: 'Holder sig fem dage på køl. Varm den, men lad den ikke koge.',
  st: [['For sød', 'Citron og ikke mere sukker.'], ['Tynd', 'Kog lidt mere saft ind.'], ['For stærk', 'Mere druesaft.']],
  dele: [
  ['Gløgg', [
    { h: 'Krydderekstrakt med appelsinskal', t: [ekstrakt('[druesaft@250ml] med skrællen af [appelsin@1stk], [kanelstang@2stk+nelliker@8stk+kardemomme@1tsk+ingefær@15g], i skiver, og [brun farin@40g]', 'Krydderierne trækker i lidt saft først. Så får du en stærk ekstrakt, og resten af saften smager stadig friskt.'), TAG('eks', GIV('gl', P(['Lad krydderierne trække, og si', 'hvil', 0, 29, 'Tag gryden af varmen, lad den trække i 25 minutter, og si krydderierne fra.', 'Væsken er mørk, blank og næsten for krydret.', 'Meget af smagen kommer uden varme. Koger nellikerne længe, bliver de bitre.', 'Er den svag, så lad den trække en halv time mere.'])))] },
    { h: 'Ekstrakt på mørk karamel', t: [['Smelt en karamel', 'gryde', 5, 6, 'Smelt [sukker@50g] uden at røre i 5 minutter, til det er kobberfarvet. Hæld [druesaft@300ml] på.', 'Det bruser og bliver hårdt, og så smelter det igen.', 'Karamel giver bitterhed og dybde. Det er lidt af det, vinen ellers står for.', 'Hold ansigtet væk, når saften kommer i. Dampen er meget varm.'], ekstrakt('karamelsaften med skrællen af [appelsin@1stk], [kanelstang@2stk+nelliker@6stk+kardemomme@1tsk+stjerneanis@1stk+ingefær@20g], i skiver', 'Krydderierne trækker i lidt saft først. Så får du en stærk ekstrakt, og resten af saften smager stadig friskt.'), TAG('eks', GIV('gl', P(['Lad krydderierne trække, og si', 'hvil', 0, 29, 'Tag gryden af varmen, lad den trække i 25 minutter, og si krydderierne fra.', 'Væsken er mørk, blank og næsten for krydret.', 'Meget af smagen kommer uden varme. Koger nellikerne længe, bliver de bitre.', 'Er den svag, så lad den trække en halv time mere.'])))] },
    { h: 'Brændt appelsin, trukket til næste dag', t: [F(['Brænd appelsinen', 'pande', 9, 6, 'Halvér [appelsin@1stk], og læg den med snitfladen ned på en tør, glohed pande i 4 minutter.', 'Snitfladen er næsten sort.', 'Det brændte giver røg og bitterhed. Det er to ting, som saft mangler.', 'Klistrer den, så vent. Den slipper selv.']), F(P(['Kog og træk natten over', 'simre', 3, 18, 'Kog [druesaft@400ml+brun farin@40g+kanelstang@2stk+nelliker@6stk+kardemomme@1tsk+stjerneanis@2stk+ingefær@20g+peber@0.25tsk] med de brændte appelsiner ved svag varme i 12 minutter. Stil det på køl natten over.', 'Næste dag er den næsten sort og dufter af jul.', 'Natten henter den sidste smag, uden at noget koger væk.', 'Er du i tidsnød, så giv den mindst to timer.'])), GIV('gl', ['Si ekstrakten helt klar', 'si', 0, 6, 'Hæld ekstrakten gennem en si med et klæde eller et kaffefilter.', 'Den er mørk, men klar.', 'Små stykker krydderi bliver ved med at trække og gør den bitter.', 'Går det trægt, så lun den lidt først.'])] }]],
  ['Rosiner og mandler', [
    { h: 'Rosiner og mandler', t: [] },
    { h: 'Rosiner i appelsinsaft og ristede mandler', t: [P(['Læg rosinerne i blød', 'hvil', 0, 27, 'Lad [rosiner@60g] trække i saften af [appelsin@0.5stk] i 25 minutter.', 'De er tykke og blanke.', 'Rosiner i alkohol er det klassiske. Appelsin gør dem lige så saftige.', 'Er de tørre, så varm dem med saften i 1 minut.']), ['Rist mandlerne', 'pande', 5, 6, 'Rist [mandler@50g], groft hakkede, på en tør pande i 5 minutter.', 'De er gyldne og dufter varmt.', 'Ristede mandler bliver ved med at være faste i den varme gløgg.', 'Er de mørke, så begynd igen. De bliver bitre.']] },
    { h: 'Rosiner i appelsinsaft og brændte mandler', t: [P(['Læg rosinerne i blød', 'hvil', 0, 27, 'Lad [rosiner@60g] trække i saften af [appelsin@0.5stk] i 25 minutter.', 'De er tykke og blanke.', 'Rosiner i alkohol er det klassiske. Appelsin gør dem lige så saftige.', 'Er de tørre, så varm dem med saften i 1 minut.']), ['Lav brændte mandler', 'pande', 5, 12, 'Kog [mandler@80g+sukker@60g+vand@30ml+kanel@0.25tsk] på en pande, og rør hele tiden i 10 minutter, til sukkeret først bliver hvidt og så smelter igen. Hæld dem på bagepapir, og drys med [salt@0.13tsk].', 'De er blanke, mørke og klirrer.', 'Når sukkeret bliver hvidt, tror mange, det er gået galt. Bliv ved.', 'Ryger det, så tag panden af med det samme.']] }]]],
  an: [TAG('gl', ['Varm, og smag til', 'smag', 3, 6, 'Bland ekstrakten med [druesaft@750ml] og saften af appelsinen og [citron@0.5stk]. Varm i 4-5 minutter til 60 °C, og server med [rosiner@60g+mandler@50g].', 'Den damper, men bobler ikke.', 'Mangler den bid, så mere citron. Mere sukker gør den kun tungere.', 'Kogte den, så kom lidt frisk druesaft i.']),
    TAG('gl', ['Varm, og smag til', 'smag', 3, 6, 'Bland ekstrakten med [druesaft@700ml] og saften af appelsinen og [citron@0.75stk]. Varm i 4-5 minutter til 60 °C, og læg rosiner og mandler i glassene først.', 'Den damper, men bobler ikke.', 'Frisk saft til sidst giver liv. Derfor koger vi ikke det hele.', 'Kogte den, så kom lidt frisk druesaft i.']),
    TAG('gl', ['Server gløggen i små glas', 'smag', 3, 6, 'Følg tegningen. Bland ekstrakten med [druesaft@600ml] og saften af [citron@0.75stk]. Varm i 4-5 minutter til 60 °C, hæld den over rosinerne, og server de brændte mandler ved siden af.', 'Den er mørk og klar, og mandlerne er stadig sprøde.', 'Mandler i glasset bliver bløde. Ved siden af er de en lille dessert.', 'Er den for sød, så pres lidt mere citron i.'])],
  skaal: true,
  pl: [[['klarsuppe', 98, 100, 0, .9, 'Gløgg', 'Øse', 'I et varmt glas.'], ['krummer', 98, 98, 0, 1.2, 'Rosiner og mandler', 'Teske', 'Først i glasset.']],
    [['klarsuppe', 98, 100, 0, .9, 'Gløgg', 'Øse', 'I et varmt glas.'], ['krummer', 98, 98, 0, 1.2, 'Rosiner og ristede mandler', 'Teske', 'Først i glasset.']],
    [['klarsuppe', 98, 100, 0, .9, 'Klar gløgg', 'Øse', 'I et lille, varmt glas.'], ['krummer', 98, 98, 0, 1, 'Rosiner', 'Teske', 'Først i glasset.'], ['bue', 112, 86, 0, .6, 'Appelsinskal', 'Fingre', 'Øverst.']]]
});

/* ---------- Varm æblemost ---------- */
loeft('varmaeblemost', {
  t: ['Varm æblemost med ingefær og kanel', 'Varm æblemost med stjerneanis, appelsin og ristet æble', 'Varm æblemost med skum af brunet smør'],
  s: ['Varm, syrlig og krydret', 'Mere duft og et stykke frugt i bunden', 'Syrlig most under et salt, nøddeagtigt skum'],
  faar: ['Den bedste drik efter en gåtur.', 'Samme kop, men med lag af duft.', 'Æblekage i en kop.'],
  oever: ['At trække krydderier uden at koge.', 'At karamellisere frugt til en drik.', 'At lave et skum, der holder.'],
  koster: ['En gryde.', 'En pande mere.', 'En lille gryde og en stavblender.'],
  foer: 'Mosten holder sig tre dage på køl med krydderierne siet fra.',
  st: [['For sød', 'Citron.'], ['For stærk', 'Mere most.'], ['Flad', 'Et lille nip salt.']],
  dele: [
  ['Most', [
    { h: 'Trukket med ingefær og kanel', t: [GIV('most', P(['Lad krydderierne trække', 'simre', 2, 14, 'Varm [æblejuice@500ml] med [ingefær@15g], i skiver, og [kanelstang@1stk] til lige under kogepunktet i 12 minutter.', 'Overfladen dirrer, og det dufter af kanel.', 'Uklar, koldpresset most smager af mest. Koger den, mister den friskheden.', 'Koger den op, så skru ned, og smag til med citron.']))] },
    { h: 'Med stjerneanis og appelsinskal', t: [['Rist krydderierne', 'gryde', 4, 3, 'Rist [kanelstang@1stk+stjerneanis@1stk+nelliker@2stk] i en tør gryde i 2 minutter.', 'De dufter kraftigt og varmt.', 'Varmen vækker olierne i krydderierne, før de møder væske.', 'Ryger de, så tag gryden af med det samme.'], GIV('most', P(['Lad mosten trække', 'simre', 2, 16, 'Hæld [æblejuice@500ml] i med [ingefær@20g], i skiver, og skrællen af [appelsin@0.25stk]. Hold den lige under kogepunktet i 14 minutter, og si den.', 'Den er gylden og dufter af appelsin.', 'Skallen giver duft og en let bitterhed, der holder igen på sødmen.', 'Er den for krydret, så spæd med lidt most.']))] }, 1]],
  ['Til', [
    { h: 'Som den er', t: [] },
    { h: 'Æble stegt i smør', t: [['Steg æbletern', 'pande', 6, 6, 'Steg [æble@80g], i små tern, i [smør@5g+sukker@1tsk] i 5 minutter.', 'Ternene er gyldne og stadig faste.', 'En skefuld varm frugt i bunden gør drikken til en lille dessert.', 'Bliver de bløde, så tag dem af med det samme.']] },
    { h: 'Skum af brunet smør og fløde', t: [['Pisk et smørskum', 'gryde', 4, 10, 'Brun [smør@20g] i 4 minutter. Rør [fløde@80ml+brun farin@1tsk+salt@0.13tsk] i, og varm det. Blend med stavblender lige under overfladen i 1 minut.', 'Skummet er lysebrunt og holder formen på en ske.', 'Brunet smør, salt og fløde er smagen af en god æblekage. Skummet er let, så det fylder ikke.', 'Falder det sammen, så blend igen lige før servering.']] }]]],
  an: [TAG('most', ['Smag til, og server', 'smag', 0, 2, 'Rør [citron@0.25stk:citronsaft+honning@1tsk] i, og hæld mosten op i varme krus.', 'Den damper og er klar i kanten.', 'Smag efter citronen, før du kommer honning i. Tit er den sød nok.', 'Er den for skarp, så rør lidt mere honning i.']),
    TAG('most', ['Æble i bunden', 'anret', 0, 2, 'Rør [citron@0.25stk:citronsaft] i mosten. Læg æbletern i varme krus, og hæld mosten over. Server med en teske.', 'Ternene ligger i bunden og er gyldne.', 'Teskeen skal med. Den fortæller, at der er noget i bunden.', 'Er mosten kølnet, så varm den uden at koge.']),
    TAG('most', ['Læg skummet på', 'anret', 0, 2, 'Følg tegningen. Rør [citron@0.33stk:citronsaft] i mosten, hæld den i små, varme krus, og læg en skefuld skum på toppen. Drys med [kanel@0.13tsk].', 'Skummet ligger som et låg.', 'Drik den gennem skummet. Først salt og fedt, så syre og krydderi.', 'Synker skummet, så blend det en gang til.'])],
  skaal: true,
  pl: [[['klarsuppe', 98, 100, 0, .9, 'Varm æblemost', 'Øse', 'I et varmt krus.'], ['ringe', 104, 94, 0, .5, 'Ingefær', 'Teske', 'Lidt på toppen.']],
    [['klarsuppe', 98, 100, 0, .9, 'Varm æblemost', 'Øse', 'I et varmt krus.'], ['tern', 98, 102, 0, .8, 'Stegt æble', 'Teske', 'Først i kruset.']],
    [['klarsuppe', 98, 100, 0, .9, 'Varm æblemost', 'Øse', 'I et varmt krus.'], ['soe', 98, 100, 0, .5, 'Smørskum', 'Ske', 'Som et låg.'], ['krummer', 98, 98, 0, .6, 'Kanel', 'Fingre', 'Til sidst.']]]
});
})();
