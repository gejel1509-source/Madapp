/* Løftede retter, hold 14: tilbehør, anden del. Formatet står i niveau.js, de fælles trin i byggesten.js */
(() => {
const B = BYGGESTEN;
const groenOlie = (urt, g) => ['Blend en hurtig grøn olie', 'blend', 0, 7, `Dyp [${urt}@${g}g] i 1 liter kogende vand i 10 sekunder, køl i koldt vand, og klem det tørt. Blend med [rapsolie@60ml] i 2 minutter, og hæld olien gennem en si.`, 'Olien er klar og stærkt grøn.', 'Det korte dyp låser den grønne farve. Alt vandet skal ud, ellers bliver olien grumset.', 'Er den grumset, så lad den stå i et glas, og brug kun toppen.'];

/* ---------- Coleslaw ---------- */
const saltKaal = (x, y = '') => GIV('kaal', P(['Salt kålen, og klem den', 'hvil', 0, 23, `Snit [spidskål@500g] så fint, du kan, og riv ${x} groft. Vend det med [salt@1.5tsk+sukker@1tsk], lad det trække i 15 minutter, og klem vandet ud med hænderne.${y}`, 'Kålen er blød nok til at bøje, og der er vand i bunden af skålen.', 'Vandet kommer ud nu i stedet for senere. Derfor bliver salaten ikke til suppe på bordet.', 'Er den for salt, så skyl den hurtigt i koldt vand, og klem igen.']));
loeft('coleslaw', {
  t: ['Sprød coleslaw', 'Coleslaw med æble, kærnemælk og ristede kerner', 'Brændt spidskål med rå kål, kærnemælk og grøn olie'],
  s: ['Kold og sprød, syrlig frem for sød', 'Lettere, friskere og med mere knas', 'Røg og sprødhed fra samme hoved kål'],
  faar: ['En coleslaw, der ikke flyder.', 'En salat, der kan stå ved siden af alt.', 'Kål som en ret i stedet for tilbehør.'],
  oever: ['At salte grøntsager, så de holder sig sprøde.', 'At lave en let dressing.', 'At bruge en råvare både rå og brændt.'],
  koster: ['En skål og et par hænder.', 'En pande til kernerne.', 'En glohed pande og en stavblender.'],
  foer: 'Holder sig to dage på køl. Kom kerner og løg på til sidst.',
  st: [['Flad', 'Mere eddike og peber.'], ['Våd', 'Klem kålen hårdere næste gang.'], ['Fed', 'Mere yoghurt, mindre mayonnaise.']],
  dele: [
  ['Kål', [
    { h: 'Saltet og klemt', t: [saltKaal('[gulerod@150g]')] },
    { h: 'Saltet og klemt, med æble og forårsløg', t: [saltKaal('[gulerod@100g]'), ['Skær æble og løg', 'skær', 0, 5, 'Skær [æble@150g] i tynde stave, og snit [forårsløg@30g]. Vend æblet med [citron@0.25stk:citronsaft].', 'Stavene er lyse og sprøde.', 'Æble giver syre og sødme uden mere sukker i dressingen.', 'Bliver æblet brunt, så kom lidt mere citron på.']] },
    { h: 'Halvt brændt og halvt rå', t: [['Brænd kålen i både', 'pande', 9, 13, 'Skær [spidskål@400g] i fire både gennem stokken. Steg dem med snitfladen ned i [rapsolie@2spsk] på en glohed pande i 5 minutter på hver af de to flader. Drys med [salt@0.5tsk].', 'Snitfladen er sort i kanten, og midten er stadig sprød.', 'Det brændte smager af grill, og det søde i midten bliver tydeligere.', 'Ryger det for meget, så skru ned til 8.'], GIV('kaal', P(['Salt den rå kål', 'hvil', 0, 14, 'Snit [spidskål@150g] så fint, du kan, og vend det med [salt@0.5tsk+æblecidereddike@1tsk]. Lad det trække i 10 minutter, og klem vandet ud.', 'Kålen er blød nok til at bøje.', 'En lille bunke rå og sur kål på toppen gør den brændte let at spise.', 'Er den for salt, så skyl den hurtigt, og klem igen.']))] }]],
  ['Dressing', [
    { h: 'Mayonnaise, yoghurt og sennep', t: [GIV('dres', ['Rør dressingen', 'rør', 0, 4, 'Rør [mayonnaise@75g+græsk yoghurt@75g+æblecidereddike@2spsk+sennep@2tsk+peber@0.25tsk] glat.', 'Den er tyk og smager skarpere, end du bryder dig om.', 'Kålen gør den mild. Derfor skal dressingen være for skarp, når du smager på den alene.', 'Er den for sur, så rør et nip sukker i.'])] },
    { h: 'Kærnemælk og grov sennep', t: [GIV('dres', ['Rør en let dressing', 'rør', 0, 4, 'Rør [mayonnaise@50g+kærnemælk@75ml+æblecidereddike@1.5spsk+sennep@1spsk+honning@1tsk+peber@0.25tsk] glat.', 'Den er tynd nok til at løbe af skeen.', 'Kærnemælk giver syre og gør dressingen let. Den lægger sig om hver strimmel i stedet for at klumpe.', 'Er den for tynd, så rør 1 spsk mayonnaise mere i.'])] },
    { h: 'Kold kærnemælkssauce med purløg', t: [GIV('dres', ['Rør en kærnemælkssauce', 'rør', 0, 4, 'Rør [kærnemælk@150ml+cremefraiche@100g+citron@0.25stk:citronsaft+salt@0.25tsk+peber@0.13tsk] glat med [purløg@6g], klippet fint.', 'Den er hvid, kold og løber let.', 'Saucen skal hældes i bunden, så den må være tynd.', 'Er den for tynd, så rør 1 spsk cremefraiche mere i.'])] }]],
  ['Top', [
    { h: 'Uden top', t: [] },
    { h: 'Ristede solsikke- og græskarkerner', t: [['Rist kernerne', 'pande', 5, 6, 'Rist [solsikkekerner@30g+græskarkerner@20g] på en tør pande i 4 minutter. Vend dem med [salt@0.13tsk+rapsolie@1tsk].', 'De popper og er gyldne.', 'Kerner giver knas, der ikke bliver blødt med det samme.', 'Er de mørke, så begynd igen. De bliver bitre.']] },
    { h: 'Sprøde skalotteløg og persilleolie', t: [B.sproedSkalot(60), groenOlie('persille', 25)] }]]],
  an: [TAG('kaal dres', ['Vend kålen i dressingen', 'rør', 0, 3, 'Vend kålen i dressingen med to skeer, og smag til med salt og eddike.', 'Hver strimmel er dækket, men der er ingen sø i bunden.', 'Smag på den efter et par minutter. Så har kålen taget dressingen til sig.', 'Er den for våd, så løft kålen op, og lad resten blive i skålen.']),
    TAG('kaal dres', ['Vend kålen, og drys', 'rør', 0, 3, 'Vend kål og æble i dressingen med to skeer, og drys kernerne på toppen.', 'Man kan se grønt, hvidt og orange mellem hinanden.', 'Kernerne kommer på til sidst, så de stadig knaser.', 'Er den for våd, så løft kålen op, og lad resten blive i skålen.']),
    TAG('kaal dres', ['Sauce nederst, kål øverst', 'anret', 0, 4, 'Følg tegningen. Hæld saucen i en dyb tallerken, læg den brændte kål i, stil den rå på toppen, og drys med løg og grøn olie.', 'De brændte kanter er tørre og vender opad.', 'Koldt og hvidt under, varmt og sort over. Kontrasten er hele retten.', 'Synker kålen, så hæld lidt af saucen fra.'])],
  pl: [[['tot', 98, 100, 0, 1.5, 'Coleslaw', 'Tang', 'I en høj bunke.'], ['krummer', 98, 94, 0, .6, 'Peber', 'Kværn', 'Til sidst.']],
    [['tot', 98, 100, 0, 1.5, 'Coleslaw med æble', 'Tang', 'I en høj bunke.'], ['krummer', 98, 90, 0, 1.1, 'Ristede kerner', 'Fingre', 'Til sidst.']],
    [['sauce', 98, 104, 0, 1.1, 'Kærnemælkssauce', 'Lille kande', 'Nederst.'], ['baade', 98, 100, 0, 1.2, 'Brændt spidskål', 'Tang', 'I saucen.'], ['tot', 104, 90, 0, .6, 'Rå kål', 'Fingre', 'På toppen.'], ['ringe', 98, 78, 0, .7, 'Sprøde løg', 'Fingre', 'Til sidst.'], ['prikker', 98, 138, 0, .8, 'Persilleolie', 'Teske', 'Rundt om.']]]
});

/* ---------- Tomatsalat ---------- */
loeft('tomatsalat', {
  t: ['Tomatsalat, der smager af tomat', 'Tomatsalat med burrata og sprøde krummer', 'Tomat på tre måder i sin egen klare saft'],
  s: ['Saftig, salt og syrlig', 'Kold tomat, blød ost og knas', 'Friske, bagte og flydende tomater på samme tallerken'],
  faar: ['En salat, hvor tomaten laver sin egen dressing.', 'En hel frokost på et fad.', 'Smagen af august i en dyb tallerken.'],
  oever: ['At salte og vente.', 'At bygge en salat med cremet, sprødt og surt.', 'At trække klar saft ud af en grøntsag.'],
  koster: ['Næsten ingenting.', 'En pande og en god ost.', 'Saften skal dryppe natten over.'],
  foer: 'Skal spises samme dag. Den klare saft holder sig to dage på køl.',
  st: [['Flad', 'Mere salt og lidt eddike.'], ['Sur', 'Et nip sukker.'], ['Våd', 'Hæld saften fra, og kog den ind.']],
  dele: [
  ['Tomater', [
    { h: 'Uens stykker, saltet', t: [GIV('tom', P(['Salt tomaterne, og vent', 'hvil', 0, 19, 'Skær [tomat@450g] i uens stykker, vend dem med [salt@0.75tsk], og lad dem stå på bordet i 15 minutter.', 'De ligger i deres egen saft.', 'Saltet trækker saften ud, og den er din dressing. Uens stykker giver forskellige mundfulde.', 'Er de smagløse, så kom et nip sukker på sammen med saltet.']))] },
    { h: 'Store tomater og halve cherrytomater', t: [GIV('tom', P(['Salt to slags tomater', 'hvil', 0, 20, 'Skær [tomat@300g] i tykke skiver, og halvér [cherrytomat@200g]. Vend dem med [salt@0.75tsk], og lad dem stå på bordet i 15 minutter.', 'De ligger i deres egen saft.', 'De store er saftige, og de små er søde. Sammen smager det af mere end én slags.', 'Er de smagløse, så kom et nip sukker på sammen med saltet.']))] },
    { h: 'Friske, pillede og bagte', t: [P(['Bag cherrytomaterne', 'ovn', 5, 77, 'Halvér [cherrytomat@150g], læg dem med snitfladen op, og drys med [salt@0.25tsk+timian@1g+olivenolie@1spsk]. Bag dem ved 130 °C i 75 minutter.', 'De er skrumpet og seje i kanten, men stadig bløde.', 'Vandet damper af, og sødmen bliver tilbage. De smager af tomat i stor skrift.', 'Er de våde, så giv dem 15 minutter mere.']), GIV('tom', ['Pil og salt de store', 'skær', 0, 14, 'Rids et kryds i [tomat@250g], dyp dem i 1 liter kogende vand i 15 sekunder, og læg dem i koldt vand. Pil skindet af, skær dem i både, og drys med [salt@0.25tsk].', 'Kødet er blankt og glat uden skind.', 'Uden skind suger tomaten dressingen til sig, og den smelter på tungen.', 'Sidder skindet fast, så dyp dem 10 sekunder mere.'])] }]],
  ['Dressing', [
    { h: 'Tomatsaft, eddike og olie', t: [TAG('tom', GIV('dres', ['Pisk saften til dressing', 'pisk', 0, 4, 'Hæld saften fra tomaterne i en skål, og pisk den med [rødvinseddike@2tsk+olivenolie@3spsk+peber@0.25tsk].', 'Den er lyserød og let tyk.', 'Saften har både syre, salt og umami. Den er bedre end enhver dressing på flaske.', 'Er den for tynd, så pisk 1 spsk olie mere i.']))] },
    { h: 'Tomatsaft med hvidløg og ansjos', t: [TAG('tom', GIV('dres', ['Pisk en salt dressing', 'pisk', 0, 6, 'Mos [ansjos@2stk+hvidløg@0.25fed] til en pasta med bagsiden af en kniv. Pisk den med saften fra tomaterne, [rødvinseddike@2tsk+olivenolie@3spsk+peber@0.25tsk].', 'Den er let grumset og dufter skarpt.', 'Ansjos kan ikke smages som fisk her. Den gør tomaten mere kødfuld.', 'Er den for salt, så rør 1 spsk olie i.']))] },
    { h: 'Klar tomatsaft, dryppet natten over', t: [F(['Dryp tomatsaften', 'si', 0, 8, 'Blend [tomat@400g] kort med [salt@0.75tsk+basilikum@4g]. Hæld det i en si med et klæde eller kaffefilter over en skål, og stil det på køl natten over.', 'Saften i skålen er klar og næsten uden farve.', 'Farven sidder i frugtkødet, men smagen løber med vandet. Tryk ikke, for så bliver saften grumset.', 'Er den grumset, så hæld den gennem et nyt filter.']), GIV('dres', ['Smag saften til', 'smag', 0, 2, 'Smag den klare saft til med [hvidvinseddike@1tsk+sukker@0.25tsk], og stil den på køl.', 'Den smager stærkt af tomat, men ligner vand.', 'Den skal være lidt for syrlig alene. Olie og tomater gør den mild.', 'Er den svag, så rør et nip salt i.'])] }]],
  ['Til', [
    { h: 'Rødløg og basilikum', t: [['Skær løget tyndt', 'skær', 0, 4, 'Skær [rødløg@30g] i papirtynde ringe, læg dem i koldt vand i 2 minutter, og tør dem. Pluk [basilikum@8g].', 'Ringene er sprøde og næsten gennemsigtige.', 'Koldt vand skyller det skarpeste væk, så løget ikke overdøver tomaten.', 'Er de stadig skarpe, så skift vandet.']] },
    { h: 'Burrata, basilikum og sprøde krummer', t: [B.krummer(40), P(['Tag burrataen ud af køleskabet', 'hvil', 0, 12, 'Hæld væden fra [burrata@125g], og lad den ligge på bordet i 10 minutter. Pluk [basilikum@8g].', 'Den er blød at røre ved.', 'Iskold ost smager af næsten ingenting. Den skal være kølig, ikke kold.', 'Har du travlt, så læg den i lunkent vand i posen.'])] },
    { h: 'Basilikumolie og rugknas', t: [groenOlie('basilikum', 20), B.rugkrumme(40, 15)] }]]],
  an: [TAG('dres', ['Vend salaten, og server', 'anret', 0, 2, 'Vend tomater, løg og basilikum i dressingen, og læg det på et fad med al saften.', 'Alt er blankt, og der er en lille sø i bunden.', 'Server brød til, så saften bliver spist. Den er det bedste af det hele.', 'Er den for våd, så hæld lidt saft fra, og gem den til en sauce.']),
    TAG('dres', ['Riv osten over', 'anret', 0, 3, 'Læg tomaterne på et fad, og hæld dressingen over. Riv burrataen i stykker på toppen, og drys med krummer og basilikum.', 'Fløden løber ud i tomatsaften.', 'Krummerne skal på til sidst. De suger saft på få minutter.', 'Er osten meget våd, så dup den let.']),
    TAG('dres', ['Hæld saften i ved bordet', 'anret', 0, 4, 'Følg tegningen. Læg både og bagte tomater i en kold, dyb tallerken, drys rugknas på, og hæld den klare saft i ved bordet. Dryp med grøn olie.', 'Olien ligger som grønne dråber på den klare saft.', 'Alle forventer, at tomat er rød. Overraskelsen er halvdelen af retten.', 'Er saften lunken, så stil den i fryseren i 10 minutter.'])],
  pl: [[['baade', 92, 100, 0, 1.1, 'Tomater', 'Ske', 'I deres saft.'], ['ringe', 104, 94, 0, .9, 'Rødløg', 'Fingre', 'Hist og her.'], ['blade', 98, 88, 0, .9, 'Basilikum', 'Fingre', 'Til sidst.']],
    [['baade', 90, 102, 0, 1.1, 'Tomater', 'Ske', 'I dressingen.'], ['klat', 110, 92, 0, 1.1, 'Burrata', 'Fingre', 'Revet over.'], ['krummer', 96, 96, 0, 1.1, 'Sprøde krummer', 'Fingre', 'Til sidst.'], ['blade', 112, 116, 0, .8, 'Basilikum', 'Fingre', 'Til sidst.']],
    [['klarsuppe', 98, 100, 0, .9, 'Klar tomatsaft', 'Lille kande', 'Ved bordet.'], ['baade', 92, 100, 0, .8, 'Pillede tomater', 'Ske', 'I midten.'], ['boller', 114, 96, 0, .5, 'Bagte cherrytomater', 'Ske', 'Imellem.'], ['krummer', 98, 88, 0, .8, 'Rugknas', 'Fingre', 'På tomaterne.'], ['prikker', 98, 130, 0, .8, 'Basilikumolie', 'Teske', 'På saften.']]]
});

/* ---------- Knust agurk ---------- */
const knusAg = (g) => GIV('agurk', P(['Knus og salt agurken', 'hvil', 0, 13, `Slå på [agurk@${g}g] med siden af en stor kniv, til den revner. Riv den i bidder, vend dem med [salt@0.5tsk], og lad dem dryppe af i en si i 8 minutter.`, 'Bidderne har ujævne kanter, og der er vand i skålen.', 'Når agurken knuses, får den ru flader, som dressingen hænger fast på. En skåret agurk er glat.', 'Splatter den, så slå blødere, og hold på den med et klæde.']));
loeft('smashagurk', {
  t: ['Knust agurk med sesam og chili', 'Knust agurk med sesamcreme og jordnødder', 'Iskold agurk med chiliolie og agurkevand'],
  s: ['Kold og sprød, med sesam og varme', 'Cremet, knasende og let stærk', 'Koldt, klart, stærkt og grønt'],
  faar: ['En klassisk kinesisk salat på et øjeblik.', 'Samme agurk, men mere cremet og med knas.', 'En lille kold ret, der vækker appetitten.'],
  oever: ['At knuse i stedet for at skære.', 'At binde en dressing med sesam.', 'At bruge alt på en agurk, også vandet.'],
  koster: ['En kniv og en skål.', 'En pande til nødderne.', 'Chiliolien laves dagen før.'],
  foer: 'Spis den straks. Dressingen holder sig en uge på køl uden hvidløg.',
  st: [['Vandet', 'Den skulle dryppe længere af.'], ['Flad', 'Mere eddike.'], ['For stærk', 'Lidt sukker.']],
  dele: [
  ['Agurk', [
    { h: 'Knust og saltet', t: [knusAg(350)] }, 0,
    { h: 'Knust, saltet og iskold', t: [GIV('agurk', P(['Knus, salt og køl agurken', 'hvil', 0, 25, 'Slå på [agurk@450g] med siden af en stor kniv, til den revner, og skær den i pæne stykker. Gem enderne. Vend stykkerne med [salt@0.5tsk], og stil dem i fryseren i 20 minutter over en skål.', 'De er iskolde, men ikke frosne.', 'Kulden gør agurken ekstra sprød. Gem vandet i skålen, for det er bunden i saucen.', 'Er de frosset til, så lad dem stå i 5 minutter.']))] }]],
  ['Dressing', [
    { h: 'Soja, eddike og sesamolie', t: [GIV('dres', ['Rør dressingen', 'rør', 0, 3, 'Rør [riseddike@1spsk+sojasauce@1spsk+sesamolie@2tsk+sukker@0.5tsk+chiliflager@0.5tsk] med [hvidløg@1fed], revet, til sukkeret er væk.', 'Den er blank, og der ligger ingen sukker i bunden.', 'Salt, surt, sødt og stærkt i lige mål. Smag på den alene først.', 'Er den for salt, så rør lidt mere eddike i.'])] },
    { h: 'Sesamcreme med soja', t: [GIV('dres', ['Rør en sesamcreme', 'rør', 0, 5, 'Rør [tahin@1.5spsk+sojasauce@1spsk+riseddike@1spsk+sukker@1tsk+sesamolie@1tsk+hvidløg@0.5fed], revet, med 1 spsk vand, til det er glat.', 'Den er blank og løber langsomt.', 'Tahin er malet sesam. I Kina bruger man en mørkere pasta af ristede frø, men tahin er nemmere at få.', 'Skiller den, så rør 1 tsk varmt vand i.'])] },
    { h: 'Klart agurkevand med lime og ingefær', t: [TAG('agurk', GIV('dres', ['Blend og si agurkevandet', 'blend', 0, 8, 'Blend enderne og vandet fra skålen med [agurk@100g+koriander@6g+ingefær@5g+lime@1stk:limesaft+fiskesauce@2tsk+sukker@1tsk]. Hæld det gennem en si, og stil det koldt.', 'Det er lysegrønt og klart.', 'Alt det, der ellers var spild, er blevet til sauce. Den skal være sur, salt og iskold.', 'Er det for skarpt, så rør lidt sukker i.']))] }]],
  ['Top', [
    { h: 'Ristede sesamfrø', t: [['Rist sesamfrøene', 'pande', 4, 4, 'Rist [sesamfrø@2tsk] på en tør pande i 3 minutter, og ryst hele tiden.', 'De er gyldne, og et par af dem hopper.', 'Ristede frø smager af langt mere end rå.', 'Er de mørke, så begynd igen. De bliver bitre.']] },
    { h: 'Jordnødder, sesam og chili', t: [['Rist jordnødder og sesam', 'pande', 5, 6, 'Rist [jordnødder@30g], groft hakkede, i [rapsolie@1tsk] i 3 minutter. Kom [sesamfrø@2tsk+chiliflager@0.25tsk+salt@0.13tsk] i, og rist et minut mere.', 'Alt er gyldent og dufter varmt.', 'Nødderne giver knas og fedt til noget, der ellers mest er vand.', 'Er de mørke, så begynd igen. De bliver bitre.']] },
    { h: 'Hjemmerørt chiliolie og koriander', t: [B.chiliolieH()] }]]],
  an: [TAG('agurk dres', ['Vend agurken, og server', 'rør', 0, 2, 'Vend agurken i dressingen, og drys sesamfrø over.', 'Dressingen hænger fast i alle de ru kanter.', 'Vend den, lige før du spiser. Salt og eddike trækker mere vand ud for hvert minut.', 'Er den blevet vandet, så hæld væden fra, og kom lidt ny dressing på.']),
    TAG('agurk dres', ['Creme nederst', 'anret', 0, 2, 'Smør sesamcremen ud på tallerkenen, læg agurken på, og drys nødderne over.', 'Agurken er grøn og ren, og cremen kan ses i kanten.', 'Når cremen ligger nederst, holder agurken sig sprød helt til bunden.', 'Er agurken våd, så dup den med køkkenrulle.']),
    TAG('agurk dres', ['Hæld agurkevand i skålen', 'anret', 0, 3, 'Følg tegningen. Læg agurken i en iskold skål, hæld agurkevandet ved, dryp med chiliolie, og læg [koriander@3g] på.', 'De røde dråber ligger på det grønne.', 'Olie og vand blander sig ikke, og her er det en fordel. Det ligner noget, og det smager af begge dele.', 'Er skålen lun, så stil den i fryseren i 5 minutter først.'])],
  pl: [[['tern', 98, 100, 0, 1.5, 'Knust agurk', 'Ske', 'I en bunke.'], ['krummer', 98, 94, 0, .9, 'Ristet sesam', 'Fingre', 'Til sidst.']],
    [['pure', 96, 102, 0, 1.3, 'Sesamcreme', 'Bagsiden af en ske', 'Nederst.'], ['tern', 98, 98, 0, 1.3, 'Knust agurk', 'Ske', 'På cremen.'], ['krummer', 98, 92, 0, 1, 'Jordnødder og sesam', 'Fingre', 'Til sidst.']],
    [['klarsuppe', 98, 100, 0, .9, 'Agurkevand', 'Lille kande', 'Rundt om.'], ['tern', 98, 98, 0, 1.4, 'Iskold agurk', 'Ske', 'I midten.'], ['prikker', 98, 130, 0, .9, 'Chiliolie', 'Teske', 'I dråber.'], ['blade', 102, 84, 0, .8, 'Koriander', 'Fingre', 'Til sidst.']]]
});

/* ---------- Fladbrød ---------- */
const stegFlad = (x) => TAG('dej', ['Rul og steg brødene', 'pande', 9, 16, `Del dejen i 6 stykker, og rul dem tynde med lidt mel. Steg dem på en tør, glohed pande i 1-2 minutter på hver side.${x}`, 'Der er bobler og mørke pletter på begge sider.', 'Dejen skal ramme noget meget varmt. Så bliver vandet til damp på et øjeblik, og det er dampen, der laver boblerne.', 'Bliver de tørre, så var panden for kold, og de lå der for længe.']);
loeft('fladbroed', {
  t: ['Yoghurtfladbrød på pande', 'Fladbrød med gær, sesam og hvidløgssmør', 'Koldhævet fladbrød med rug og pisket urtesmør'],
  s: ['Blødt og boblet, med mørke pletter', 'Luftigt og sejt med ristede frø', 'Dyb smag af korn og luftigt, salt smør'],
  faar: ['Varmt brød uden gær og uden ventetid.', 'Mere luft og mere smag.', 'Et brød, du kan servere for sig selv som forret.'],
  oever: ['At røre en blød dej og stege varmt.', 'At arbejde med gær.', 'At lade tid give smag.'],
  koster: ['En skål og en pande.', 'Dejen skal hæve.', 'Dejen skal stå på køl natten over.'],
  foer: 'Bedst nystegt. Frys dem med bagepapir imellem, og varm dem på en tør pande.',
  st: [['Hårde', 'Panden var for kold.'], ['Seje', 'Dejen fik ikke lov at hvile.'], ['Flade', 'Salt i dejen og på smørret.']],
  dele: [
  ['Dej', [
    { h: 'Yoghurt og bagepulver', t: [GIV('dej', P(['Rør dejen, og lad den hvile', 'hvil', 0, 21, 'Rør [mel@250g+bagepulver@2tsk+salt@0.75tsk+græsk yoghurt@250g] til en blød dej, og ælt den i 1 minut. Lad den hvile tildækket i 15 minutter.', 'Dejen er blød og klistrer en lille smule.', 'Syren i yoghurten sætter gang i bagepulveret. Hvilen gør dejen nem at rulle.', 'Klistrer den meget, så ælt 1 spsk mel i.']))] },
    { h: 'Gær og yoghurt, hævet varmt', t: [GIV('dej', P(['Ælt dejen, og lad den hæve', 'dej', 0, 99, 'Rør [mel@250g+tørgær@1tsk+salt@1tsk+sukker@1tsk+græsk yoghurt@100g+vand@110ml:lunt vand+olivenolie@1spsk]. Ælt i 7 minutter, og lad dejen hæve tildækket i 90 minutter.', 'Dejen er dobbelt så stor og fuld af luft.', 'Gær giver både luft og smag, når den får tid. Yoghurten holder brødet blødt.', 'Sker der ikke noget, så stil skålen et lunere sted.']))] },
    { h: 'Koldhævet med rugmel', t: [F(['Rør en koldhævet dej', 'dej', 0, 10, 'Rør [mel@210g+rugmel@40g+tørgær@0.5tsk+salt@1tsk+honning@1tsk+kærnemælk@100ml+vand@80ml]. Ælt i 6 minutter, og stil dejen tildækket på køl natten over.', 'Næste dag er den steget og har små bobler.', 'Når dejen hæver langsomt og koldt, når den at danne mere smag. Det er tiden, der arbejder.', 'Er den meget klistret, så fold den et par gange med våde hænder.']), GIV('dej', P(['Tag dejen ud', 'hvil', 0, 47, 'Lad dejen stå på bordet i 45 minutter, før du ruller den.', 'Den er blød og giver efter for fingeren.', 'En kold dej er stram og trækker sig sammen. Lun er den nem at rulle.', 'Er den stadig stram, så vent 15 minutter mere.']))] }]],
  ['Stegning', [
    { h: 'På tør pande', t: [GIV('broed', stegFlad(''))] },
    { h: 'På tør pande med sesam trykket i', t: [GIV('broed', stegFlad(' Tryk [sesamfrø@1spsk] ned i den ene side, før de kommer på panden.'))] }, 0]],
  ['Smør', [
    { h: 'Smeltet smør med hvidløg og persille', t: [GIV('smoer', ['Rør et varmt smør', 'gryde', 3, 4, 'Smelt [smør@30g] med [hvidløg@1fed], revet, i 2 minutter, og rør [persille@6g], hakket, i.', 'Smørret er grønt og dufter mildt af hvidløg.', 'Hvidløget skal kun have lidt varme. Så mister det det skarpe.', 'Bliver det brunt, så begynd igen.'])] },
    { h: 'Brunet smør med hvidløg', t: [GIV('smoer', ['Brun smør med hvidløg', 'gryde', 5, 7, 'Brun [smør@40g] i 5 minutter, tag gryden af, og rør [hvidløg@1fed], revet, og [flagesalt@0.5tsk+persille@6g] i.', 'Smørret er nøddebrunt, og hvidløget syder kort.', 'Eftervarmen er nok til hvidløget. Kom det først i, når gryden er af varmen.', 'Er hvidløget mørkt, så si det fra.'])] },
    { h: 'Pisket smør med urter', t: [GIV('smoer', ['Pisk et urtesmør', 'pisk', 0, 7, 'Pisk [smør@80g], blødt, med [kærnemælk@1.5spsk+flagesalt@0.5tsk] i 4 minutter. Vend [purløg@5g+dild@5g], hakket, i.', 'Det er næsten hvidt og holder toppe.', 'Luften gør smørret let, og kærnemælken giver syre.', 'Skiller det, så varm skålen lidt med hænderne, og pisk videre.'])] }]]],
  an: [TAG('broed smoer', ['Pensl, og hold brødene bløde', 'anret', 0, 2, 'Pensl de varme brød med smørret, og stak dem i et viskestykke.', 'De er blanke og bløde nok til at folde.', 'Klædet holder på dampen. Uden det bliver de stive på få minutter.', 'Er de blevet stive, så dryp dem med lidt vand, og varm dem igen.']),
    TAG('broed smoer', ['Pensl, og riv brødene over', 'anret', 0, 2, 'Pensl de varme brød med det brunede smør, og riv dem i store stykker.', 'Kanterne er sprøde, og midten er luftig.', 'Revet brød har ru kanter, der tager mere dip og sauce med.', 'Er de blevet stive, så dryp dem med lidt vand, og varm dem igen.']),
    TAG('broed smoer', ['Server med smørret ved siden af', 'anret', 0, 2, 'Følg tegningen. Læg et varmt brød på tallerkenen, sæt en klat pisket smør ved siden af, og drys med [flagesalt@0.25tsk].', 'Smørret smelter først, når det rammer brødet.', 'Varmt brød og køligt smør er en ret i sig selv. Server det først, og giv det ro.', 'Er smørret hårdt, så lad det stå på bordet i 10 minutter.'])],
  pl: [[['pandekager', 98, 100, 0, 1, 'Fladbrød', 'Hånd', 'I en stak.'], ['blade', 98, 92, 0, .8, 'Persille og smør', 'Pensel', 'Penslet på.']],
    [['pandekager', 98, 100, 0, 1, 'Fladbrød med sesam', 'Hånd', 'Revet i stykker.'], ['krummer', 98, 92, 0, 1, 'Sesam', 'Fingre', 'På toppen.']],
    [['pandekager', 90, 98, 0, .9, 'Koldhævet fladbrød', 'Hånd', 'I midten.'], ['quenelle', 136, 116, 20, .9, 'Pisket urtesmør', 'To skeer', 'Ved siden af.'], ['krummer', 92, 92, 0, .6, 'Flagesalt', 'Fingre', 'Til sidst.']]]
});

/* ---------- Ris ---------- */
loeft('perfekteris', {
  t: ['Løse ris hver gang', 'Udblødte ris med smør, citron og urter', 'Pilaf bagt i fond med sprøde løg og mandler'],
  s: ['Løse, lette og neutrale', 'Luftige, blanke og friske', 'Dyb smag, tydelige korn og knas'],
  faar: ['Ris, der aldrig klistrer.', 'Ris, der smager af noget i sig selv.', 'Ris, der kan bære en hel middag.'],
  oever: ['At skylle, måle og lade være.', 'At udbløde og krydre til sidst.', 'At riste korn og bage dem i fond.'],
  koster: ['En gryde med tæt låg.', 'Risene skal stå i vand først.', 'En pande med løg og en ovn.'],
  foer: 'Køl rester hurtigt, og stil dem på køl inden for en time. Spis dem inden for et døgn.',
  st: [['Klistrede', 'Skyl dem bedre næste gang.'], ['Hårde', 'Et par skefulde vand og fem minutter mere under låg.'], ['Flade', 'Salt og en klat smør.']],
  dele: [
  ['Ris', B.RIS(160)],
  ['Til', [
    { h: 'Uden noget', t: [] },
    { h: 'Citronskal, persille og purløg', t: [['Hak urter og citronskal', 'skær', 0, 4, 'Hak [persille@6g+purløg@5g] fint, og bland dem med revet skal af [citron@0.5stk].', 'Blandingen er tør og dufter af citron.', 'Skal giver duft uden væske, så risene bliver ved med at være løse.', 'Er urterne våde, så dup dem først.']] },
    { h: 'Sprøde skalotteløg og mandler', t: [B.sproedSkalot(60), ['Rist mandlerne', 'pande', 5, 5, 'Rist [mandler@25g], groft hakkede, i [smør@5g] i 4 minutter, og drys med et nip salt.', 'De er gyldne og dufter varmt.', 'Nødder og løg giver ris det, de mangler: knas og fedt.', 'Er de mørke, så begynd igen. De bliver bitre.']] }]]],
  an: [['Løsn risene med en gaffel', 'anret', 0, 1, 'Løsn risene med en gaffel, og kom dem i en varm skål.', 'Kornene falder fra hinanden.', 'En ske maser kornene. En gaffel skiller dem.', 'Er de våde, så lad dem dampe af uden låg i 3 minutter.'],
    ['Vend urterne i', 'anret', 0, 1, 'Vend urter og citronskal i risene med en gaffel, lige før du serverer.', 'De er prikket af grønt og gult.', 'Varmen fra risene vækker duften. Kommer urterne i for tidligt, bliver de brune.', 'Er de våde, så lad dem dampe af uden låg i 3 minutter.'],
    ['Drys knaset på til sidst', 'anret', 0, 2, 'Følg tegningen. Læg risene i en løs top, og fordel løg og mandler over.', 'Risene er blanke, og toppen er tør.', 'Pres dem ikke i en form. Løse ris skal se løse ud.', 'Er løgene bløde, så giv dem 2 minutter i en varm ovn.']],
  pl: [[['skaale', 98, 100, 0, 1.2, 'Skål', 'Hånd', 'Varm.'], ['ris', 98, 98, 0, 1, 'Ris', 'Gaffel', 'I en løs top.']],
    [['ris', 98, 100, 0, 1.2, 'Ris med smør', 'Gaffel', 'I en løs top.'], ['krummer', 98, 94, 0, 1, 'Urter og citronskal', 'Fingre', 'Vendt i.']],
    [['ris', 98, 102, 0, 1.2, 'Pilaf', 'Gaffel', 'I en løs top.'], ['ringe', 96, 88, 0, .9, 'Sprøde løg', 'Fingre', 'Øverst.'], ['krummer', 106, 96, 0, .8, 'Mandler', 'Fingre', 'Øverst.']]]
});

/* ---------- Tabbouleh ---------- */
loeft('tabbouleh', {
  t: ['Tabbouleh med masser af urter', 'Tabbouleh med granatæble og varme krydderier', 'Tabbouleh i salatblade med tahin og sprød bulgur'],
  s: ['Næsten kun urter, citron og olie', 'Grøn og frisk med søde kerner og kanel', 'Sprødt korn, kold creme og grønne blade'],
  faar: ['Den rigtige, libanesiske måde: en urtesalat med lidt korn.', 'Mere dybde uden at miste friskheden.', 'En lille ret, man spiser med fingrene.'],
  oever: ['At hakke urter uden at mase dem.', 'At krydre koldt.', 'At bruge samme korn blødt og sprødt.'],
  koster: ['En skarp kniv og ro.', 'Lidt mere at skære.', 'En pande og en skål mere.'],
  foer: 'Hak urterne samme dag. Rester holder sig en dag på køl, men mister farve.',
  st: [['Tung', 'For meget bulgur. Hak flere urter.'], ['Våd', 'Urterne var ikke tørre.'], ['Flad', 'Citron og salt.']],
  dele: [
  ['Bulgur', [
    { h: 'Blødgjort i tomat og citron', t: [GIV('bul', P(['Lad bulguren trække', 'hvil', 0, 25, 'Skær [tomat@300g] i små tern, og vend dem med [salt@1tsk+bulgur@50g] og saften af [citron@1stk]. Lad det stå i 20 minutter.', 'Kornene er møre med lidt bid, og væsken er næsten væk.', 'Bulgur er allerede kogt og tørret. Fin bulgur kan blive mør i saft fra tomat og citron helt uden varme.', 'Er den grov eller stadig hård, så hæld 3 spsk kogende vand over, og vent 10 minutter.']))] },
    { h: 'Ristet i olie og krydret', t: [['Rist bulguren', 'pande', 5, 5, 'Rist [bulgur@50g] i [olivenolie@1spsk+spidskommen@0.5tsk+kanel@0.25tsk] i 4 minutter.', 'Den dufter af nødder, og kornene er en tone mørkere.', 'Krydderier åbner sig i varm olie. Her sker det, før de møder noget koldt.', 'Ryger det, så hæld kornene over på en tallerken med det samme.'], GIV('bul', P(['Lad bulguren trække', 'hvil', 0, 25, 'Skær [tomat@300g] i små tern, og vend dem med bulguren, [salt@1tsk] og saften af [citron@1stk]. Lad det stå i 20 minutter.', 'Kornene er møre med lidt bid, og væsken er næsten væk.', 'Kornene drikker tomat og citron i stedet for vand. Derfor smager de af noget.', 'Er den grov eller stadig hård, så hæld 3 spsk kogende vand over, og vent 10 minutter.']))] },
    { h: 'Halvt blød og halvt sprødstegt', t: [GIV('bul', P(['Lad bulguren trække', 'hvil', 0, 25, 'Skær [tomat@250g] i små tern, og vend dem med [salt@1tsk+bulgur@40g] og saften af [citron@1stk]. Lad det stå i 20 minutter.', 'Kornene er møre med lidt bid, og væsken er næsten væk.', 'Kornene drikker tomat og citron i stedet for vand. Derfor smager de af noget.', 'Er den grov eller stadig hård, så hæld 3 spsk kogende vand over, og vent 10 minutter.'])), GIV('knas', ['Steg bulgur sprød', 'pande', 6, 12, 'Kog [bulgur@40g] i vand i 6 minutter, si den, og tør den godt. Steg den i [olivenolie@2spsk] i 4 minutter, og drys med [salt@0.13tsk+spidskommen@0.25tsk].', 'Kornene er gyldne og knaser.', 'Korn, der først er kogt og så stegt, bliver sprøde og lette. Rå korn bliver kun hårde.', 'Sprutter det, så var kornene våde.'])] }]],
  ['Urter', [
    { h: 'Persille, mynte og forårsløg', t: [GIV('urt', ['Hak urterne tørre', 'skær', 0, 12, 'Skyl [persille@120g+mynte@20g], og tør dem helt. Skær dem fint med en skarp kniv, og snit [forårsløg@40g].', 'Urterne er tørre og lette som konfetti.', 'En skarp kniv skærer, og en blender maser. Mast persille bliver våd og bitter.', 'Er de våde, så rul dem i et viskestykke.'])] },
    { h: 'Med granatæble', t: [GIV('urt', ['Hak urterne tørre', 'skær', 0, 13, 'Skyl [persille@120g+mynte@20g], og tør dem helt. Skær dem fint med en skarp kniv, snit [forårsløg@40g], og vend [granatæblekerner@50g] i.', 'Urterne er tørre, og kernerne er hele.', 'Kernerne giver små, søde stød af syre i alt det grønne.', 'Er de våde, så rul dem i et viskestykke.'])] }, 0]],
  ['Til', [
    { h: 'God olivenolie', t: [] }, 0,
    { h: 'Tahincreme og salatblade', t: [['Pisk en tahincreme', 'pisk', 0, 5, 'Pisk [tahin@3spsk+græsk yoghurt@50g+citron@0.25stk:citronsaft+salt@0.25tsk], og rør [vand@50ml:iskoldt vand] i lidt efter lidt.', 'Den er lys og løber langsomt fra skeen.', 'Den cremede bund samler alt det løse og grønne.', 'Er den tynd, så pisk 1 tsk tahin mere i.'], ['Gør bladene klar', 'skær', 0, 4, 'Pluk 9 små blade af [romainesalat@120g], og læg dem i iskoldt vand i 2 minutter. Tør dem godt.', 'De er stive og danner små både.', 'I Libanon spiser man ofte tabbouleh med et blad i stedet for en gaffel.', 'Er de bløde, så giv dem 5 minutter mere i vandet.']] }]]],
  an: [TAG('bul urt', ['Vend salaten med olie', 'rør', 0, 2, 'Vend urterne i bulgur og tomat med [olivenolie@4spsk], og smag til med salt og citron.', 'Den er grøn med røde og lyse prikker.', 'Olien til sidst lægger sig om urterne og holder dem friske.', 'Er den for sur, så rør 1 spsk olie mere i.']),
    TAG('bul urt', ['Vend salaten, og lad den samle sig', 'rør', 0, 3, 'Vend urterne i bulgur og tomat med [olivenolie@4spsk], og smag til med salt og citron.', 'Den er grøn med røde kerner.', 'Smag på den efter et par minutter. Citronen bliver mildere, når den møder olie.', 'Er den for sur, så rør 1 spsk olie mere i.']),
    TAG('bul urt knas', ['Fyld bladene', 'anret', 0, 6, 'Vend urterne i den bløde bulgur med [olivenolie@4spsk]. Følg tegningen. Kom en teske tahincreme i hvert blad, fyld tabbouleh på, og drys med sprød bulgur.', 'Bladene ligger på række og kan løftes med to fingre.', 'Blødt, sprødt, koldt og friskt i én bid. Den sprøde bulgur skal på til allersidst.', 'Vælter bladene, så sæt en lille klat creme under dem.'])],
  pl: [[['tot', 98, 100, 0, 1.4, 'Tabbouleh', 'Ske', 'I en løs top.'], ['prikker', 98, 136, 0, .7, 'Olivenolie', 'Teske', 'Rundt om.']],
    [['tot', 98, 100, 0, 1.4, 'Tabbouleh', 'Ske', 'I en løs top.'], ['krummer', 98, 94, 0, 1, 'Granatæble', 'Fingre', 'Vendt i.']],
    [['baade', 98, 102, 0, 1.3, 'Salatblade', 'Fingre', 'På række.'], ['tot', 98, 96, 0, .9, 'Tabbouleh', 'Ske', 'I bladene.'], ['krummer', 98, 88, 0, 1, 'Sprød bulgur', 'Fingre', 'Til sidst.']]]
});
})();
