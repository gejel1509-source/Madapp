/* Skæreguiden. Først det fælles, så hver råvare.
   SNIT: navn: { f tegning, foto, c, tip, foer: 'gør klar', s: { snit: { til, mm, trin: [[tegning, titel, tekst]], tjek, fejl: [problem, løsning] } } } */
window.GREB = [
['Stå rigtigt', 'braet', 'Læg et fugtigt viskestykke under brættet, så det ligger helt fast. Stå med let afstand til bordet. Brættet skal være tomt. Skræl og rester ned i en skål med det samme.', 'Skub til brættet. Det må ikke flytte sig.'],
['Hold kniven', 'kniv', 'Knib om selve bladet med tommel og pegefinger, lige foran skaftet. De tre andre fingre lukker om skaftet. Det føles forkert den første dag og rigtigt efter en uge.', 'Vip kniven fra side til side. Den skal føles som en del af hånden.'],
['Lav en klo', 'loegskaaret', 'Den anden hånd holder maden. Bøj fingrene, så spidserne peger ind mod håndfladen, og gem tommelfingeren bagved. Knivens flade side glider op og ned ad knoerne. Så kan den ikke ramme spidserne.', 'Kig ned. Du skal kunne se dine knoer, men ikke dine negle.'],
['Skær i en glidende bevægelse', 'squash', 'Spidsen bliver på brættet. Før kniven frem og ned, løft den bagerste ende, og træk tilbage. Flyt kloen et lille stykke bagud for hvert snit. Så langt, som den flytter sig, så tykt bliver stykket.', 'Lyt. En rolig lyd er rigtig. Banker det, trykker du for hårdt.']
];
/* størrelser vist i cirka rigtig størrelse: [navn, mm, hvornår, fagord] */
window.STOERRELSER = [
['Helt fint', 2, 'Løg til dressing, hvidløg, chili', 'Brunoise er de fineste, helt ens tern'],
['Små tern', 5, 'Løg, gulerod og selleri til sauce og kødsovs', ''],
['Mellem', 10, 'Grønt til suppe og gryderet', ''],
['Store tern', 20, 'Kartofler på panden, squash og aubergine', ''],
['Gryderet', 40, 'Oksekød, der skal simre længe', '']
];
window.SNIT = {
'Løg': { f: 'løg', foto: 'loeg', tip: 'Roden er den hårede ende. Skær den ikke af. Den holder lagene sammen, mens du arbejder.', foer: 'Skær en halv centimeter af toppen, altså den spidse ende. Lad roden sidde.', s: {
  'Tern': { til: 'Sauce, suppe, frikadeller, kødsovs', mm: 5, trin: [
    ['løg half', 'Del løget i to', 'Stil det på den flade top. Skær ned gennem midten af roden, så begge halvdele har et stykke rod. Pil skallen af.'],
    ['løg v', 'Skær på langs', 'Læg en halvdel med den flade side ned og roden væk fra kniven. Skær lige ned med 5 mm mellem snittene. Stop en centimeter før roden, så det hele hænger sammen.'],
    ['løg g', 'Skær på tværs', 'Drej løget en kvart omgang. Hold om siderne med kloen, og skær på tværs med 5 mm mellem snittene. Ternene falder af selv.'],
    ['res tern', 'Brug det sidste', 'Når du er nær roden, vipper du stykket ned på den største flade side og skærer resten. Selve roden smider du ud.']],
    tjek: 'Ternene er nogenlunde lige store. De behøver ikke være perfekte.', fejl: ['Løget falder fra hinanden', 'Du skar gennem roden. Stop tidligere næste gang.'] },
  'Tynde både': { til: 'Bløde løg, løgsuppe og wok', mm: 3, trin: [
    ['løg half', 'Del løget i to', 'Skær fra top til rod, pil skallen af, og skær roden ud som en lille trekant.'],
    ['løg r', 'Skær fra top til rod', 'Læg den flade side ned. Følg løgets striber, og ret kniven ind mod midten for hvert snit, som når du deler en appelsin i både.'],
    ['res skiver', 'Skil dem ad', 'Gnid stykkerne let mellem fingrene, så lagene slipper hinanden.']],
    tjek: 'Alle stykker er buede og lige tykke på midten.', fejl: ['Løgene bliver til mos på panden', 'Du skar på tværs af striberne. På langs holder de formen.'] },
  'Ringe': { til: 'Burger, syltning og pynt', mm: 3, trin: [
    ['løg ends', 'Gør løget stabilt', 'Skær toppen af, og pil hele løget. Skær en tynd skive af siden, så det står fast og ikke ruller.'],
    ['løg t', 'Skær på tværs', 'Begynd ved toppen. Hold løget med kloen, og skær 3 mm tykke skiver hen mod roden.'],
    ['res ringe', 'Skub ringene ud', 'Tryk på midten af hver skive, så ringene slipper. De små inderste gemmer du til en sauce.']],
    tjek: 'Ringen er lige tyk hele vejen rundt.', fejl: ['Løget triller', 'Den flade side er for lille. Skær lidt mere af.'] } } },
'Hvidløg': { f: 'hvidløg', foto: 'hvidloeg', tip: 'Jo finere du skærer, jo skarpere smager det. Vælg snit efter, hvor meget det skal kunne mærkes.', foer: 'Læg et fed på brættet, læg knivens flade side ovenpå, og tryk til med håndroden, til skallen knækker. Æggen peger væk fra dig. Pil skallen af.', s: {
  'Skiver': { til: 'Olie, pasta og blid stegning', mm: 1, trin: [
    ['hvidløg ends', 'Skær enden af', 'Skær den hårde, flade ende af. Der sidder resten af roden.'],
    ['hvidløg v', 'Skær på langs', 'Læg fedet på den fladeste side. Skær så tynde skiver, du kan, uden at skynde dig.'],
    ['res skiver', 'Steg blidt', 'Kom dem i olien, mens den er kold. Så bliver de lysebrune på samme tid.']],
    tjek: 'Skiverne er så tynde, at du kan ane brættet igennem dem.', fejl: ['Nogle brænder, andre er rå', 'De er ikke lige tykke. Gå langsommere.'] },
  'Hakket': { til: 'Sauce, gryderet og wok', mm: 2, trin: [
    ['hvidløg v', 'Skær skiver', 'Skær fedet i tynde skiver på langs.'],
    ['hvidløg g', 'Skær på tværs', 'Læg skiverne oven på hinanden. Skær dem først i stave og så på tværs i bittesmå tern.'],
    ['res hak', 'Hak en sidste gang', 'Læg den frie hånd fladt oven på knivryggen, hold spidsen på brættet, og vip kniven frem og tilbage hen over bunken.']],
    tjek: 'Ingen stykker er større end et sesamfrø.', fejl: ['Det klistrer til kniven', 'Dryp lidt olie på brættet, eller tør kniven af undervejs.'] },
  'Hvidløgscreme': { til: 'Dressing, mayonnaise, marinade og smør', trin: [
    ['hvidløg g', 'Hak det groft', 'Hak fedet, og drys en god knivspids groft salt over. Saltet river hvidløget i stykker.'],
    ['res hak', 'Mas det ud', 'Læg knivens flade side ned over bunken med æggen væk fra dig. Tryk, og træk kniven hen mod dig, som når du smører smør på brød.'],
    ['res hak', 'Saml, og gentag', 'Skrab det sammen, og gør det igen 5-6 gange, til det er en glat creme. Husk saltet, når du smager retten til.']],
    tjek: 'Du kan smøre den ud uden at mærke korn.', fejl: ['Det smager alt for skarpt', 'Lad cremen trække i citron eller eddike i 10 minutter, før du blander den i.'] } } },
'Gulerod': { f: 'gulerod', foto: 'gulerod', tip: 'Runde ting ruller, og så glipper kniven. Lav altid en flad side først.', foer: 'Skræl den, og skær top og spids af. Del den på tværs i stykker på 5-6 cm.', s: {
  'Stave': { til: 'Salat, wok, snack og syltning', mm: 5, trin: [
    ['gulerod ends', 'Lav en flad side', 'Skær en tynd skive af på langs. Læg den flade side ned mod brættet. Nu ligger den stille.'],
    ['gulerod h', 'Skær plader', 'Skær lodret ned på langs, så du får plader på 5 mm. Til salat og nudler kan du gå ned til 2-3 mm.'],
    ['res stave', 'Skær stave', 'Læg to eller tre plader oven på hinanden, og skær dem på langs i samme bredde.']],
    tjek: 'Stavene er lige så brede, som de er høje.', fejl: ['Stablen skrider', 'Stabl kun to plader ad gangen.'] },
  'Små tern': { til: 'Kødsovs, suppe og sauce', mm: 5, trin: [
    ['gulerod h', 'Begynd med stave', 'Skær guleroden i plader på 5 mm og pladerne i stave på 5 mm.'],
    ['res stave', 'Saml et bundt', 'Læg stavene på række med enderne lige. Hold om bundtet med kloen.'],
    ['res tern', 'Skær på tværs', 'Skær 5 mm ad gangen. Flyt kloen bagud for hvert snit.']],
    tjek: 'Læg ti tern på række. De skal ligne hinanden.', fejl: ['De bliver aflange', 'Du flytter kloen for langt. Kig på terningen, ikke på kniven.'] },
  'Skrå stykker': { til: 'Ovn, glasering og gryderet', mm: 30, trin: [
    ['gulerod d', 'Skær, rul, skær', 'Lad guleroden være hel. Skær et skråt stykke af på 3 cm, rul guleroden en kvart omgang, og skær skråt igen.'],
    ['res skrå', 'Se på fladerne', 'Hvert stykke har nu flere skrå flader. De bliver brune, og de holder godt på glasuren.']],
    tjek: 'Stykkerne vejer nogenlunde det samme, også fra den tynde ende.', fejl: ['De tynde bliver bløde først', 'Skær længere stykker af den tynde ende.'] },
  'Bånd': { til: 'Rå salat og hurtig syltning', mm: 1, trin: [
    ['gulerod h', 'Brug kartoffelskrælleren', 'Læg guleroden på brættet, og hold i den tykke ende. Træk skrælleren hele vejen ned. Vend den, når du når midten.'],
    ['res bånd', 'Læg dem i isvand', '10 minutter i koldt vand med is gør dem sprøde, og så krøller de.']],
    tjek: 'Båndene kan rulles om en finger uden at knække.', fejl: ['Salaten bliver våd', 'Dup båndene helt tørre i et viskestykke.'] } } },
'Peberfrugt': { f: 'peber', foto: 'paprika', tip: 'Læg den blanke skræl ned mod brættet. Kniven får bedre fat i den matte inderside.', foer: 'Skyl den, og tør den. En våd peberfrugt er glat.', s: {
  'Strimler': { til: 'Wok, tacos og salat', mm: 5, trin: [
    ['peber ends', 'Skær top og bund af', 'Så kan den stå op. Skub stilken ud af toppen, og brug både top og bund.'],
    ['peber half', 'Rul den ud', 'Skær en lodret revne i siden. Læg kniven fladt indvendig, og rul peberfrugten ud, mens du skærer den hvide midte og kernerne fri.'],
    ['res stave', 'Skær strimler', 'Læg den flade plade med skrællen ned, og skær 5 mm brede strimler.']],
    tjek: 'Der er ingen hvide hinder tilbage. De smager bittert.', fejl: ['Kernerne ryger ud over det hele', 'Skær rundt om midten i stedet for igennem den.'] },
  'Tern': { til: 'Salsa, gryderet og salat', mm: 10, trin: [
    ['peber half', 'Rul den ud', 'Gør som ved strimler, så du har en flad plade uden kerner.'],
    ['res stave', 'Skær strimler', 'Skær dem 1 cm brede.'],
    ['res tern', 'Drej, og skær igen', 'Drej strimlerne en kvart omgang, og skær på tværs for hver centimeter.']],
    tjek: 'Ternene er firkantede og lige store.', fejl: ['Skrællen hænger sammen', 'Kniven er sløv, eller skrællen vender opad.'] } } },
'Chili': { f: 'chili', foto: 'chili', tip: 'Styrken sidder mest i det hvide indeni. Vask hænderne bagefter, og rør ikke dine øjne.', foer: 'Smag på en lille flig af spidsen, så du ved, hvor stærk den er.', s: {
  'Fine tern': { til: 'Salsa, dressing og marinade', mm: 2, trin: [
    ['chili half', 'Del den på langs', 'Skær stilken af, og del chilien i to. Skrab kerner og det hvide ud med en teske. Vil du have den stærk, lader du lidt sidde.'],
    ['chili h', 'Skær tynde strimler', 'Læg den blanke side ned, og skær på langs i strimler på 2 mm.'],
    ['res hak', 'Skær på tværs', 'Saml strimlerne, og skær dem i små tern.']],
    tjek: 'Ingen får en stor bid på én gang.', fejl: ['Den er alt for stærk', 'Brug kun halvdelen, og smag. Resten kan fryses hel.'] },
  'Ringe': { til: 'Pynt, wok og syltning', mm: 2, trin: [
    ['chili d', 'Skær skråt', 'Lad chilien være hel. Hold i stilken, og skær tynde, skrå ringe fra spidsen.'],
    ['res ringe', 'Skyl kernerne ud', 'Rør ringene rundt i en skål koldt vand. Kernerne falder ud.']],
    tjek: 'Ringene er hele og uden løse kerner.', fejl: ['Den bliver mast', 'Skær med et lille træk i stedet for at trykke.'] } } },
'Porre': { f: 'porre', foto: 'porre', tip: 'Der er næsten altid jord mellem lagene. Skyl den først, når den er delt.', foer: 'Skær de små rødder og de yderste, slappe toppe af. Fjern det yderste blad.', s: {
  'Halve ringe': { til: 'Suppe, tærte og gryderet', mm: 5, trin: [
    ['porre half', 'Del den på langs', 'Skær fra det hvide og hele vejen op. Spred lagene under den kolde hane, og hold det grønne nedad, så jorden løber væk.'],
    ['porre v', 'Skær på tværs', 'Læg den flade side ned, og skær stykker på 5 mm.'],
    ['res ringe', 'Gem det mørkegrønne', 'De øverste, seje blade er for grove i retten, men gode i en fond.']],
    tjek: 'Gnid et stykke mellem fingrene. Det må ikke knase af sand.', fejl: ['Maden knaser', 'Læg den skårne porre i en skål vand. Sandet synker til bunds, og du løfter porren op.'] },
  'Fine strimler': { til: 'Pynt og sprøde porrer', mm: 2, trin: [
    ['porre ends', 'Skær korte rør', 'Skær den hvide og lysegrønne del i stykker på 6 cm.'],
    ['porre h', 'Fold lagene ud', 'Skær et rør igennem på langs til midten, og fold lagene ud som bladene i en bog.'],
    ['res stave', 'Skær på langs', 'Læg lagene fladt oven på hinanden, og skær tynde strimler på langs. Skyl, og tør dem helt.']],
    tjek: 'Strimlerne ligner tynde nudler.', fejl: ['De bliver bløde i olien', 'De var våde. Dup dem, og steg få ad gangen.'] } } },
'Selleri og fennikel': { f: 'selleri', foto: 'selleri', tip: 'Tag de lange, seje tråde af den runde side med en kartoffelskræller.', foer: 'Bræk stænglerne fra hinanden, og skyl dem. Gem bladene. De smager af mere end stænglen.', s: {
  'Små tern': { til: 'Kødsovs, suppe og salat', mm: 5, trin: [
    ['selleri h', 'Skær på langs', 'Skær stænglen i to eller tre lange strimler på 5 mm.'],
    ['selleri v', 'Skær på tværs', 'Saml strimlerne, og skær dem i 5 mm stykker.'],
    ['res tern', 'Samme størrelse som resten', 'Løg, gulerod og selleri skal være lige store, så de er møre samtidig.']],
    tjek: 'Der hænger ingen tråde fra ternene.', fejl: ['De er seje at tygge', 'Trådene sad tilbage. Skræl den runde side næste gang.'] },
  'Tynd fennikel': { til: 'Salat, fisk og syltning', mm: 2, trin: [
    ['selleri ends', 'Rens knolden', 'Skær stængler og bund af fenniklen. Tag det yderste lag af, hvis det er plettet.'],
    ['selleri half', 'Del den i to', 'Skær fra top til bund. Skær den hårde kerne ud som en lille trekant.'],
    ['res skiver', 'Skær papirtyndt', 'Læg den flade side ned, og skær så tyndt, du kan. Læg skiverne i isvand i 10 minutter, så de bliver sprøde.']],
    tjek: 'Skiverne kan bøjes uden at knække.', fejl: ['Den bliver brun', 'Vend den i lidt citronsaft med det samme.'] } } },
'Tomat': { f: 'tomat', foto: 'tomat', tip: 'Maser kniven tomaten, er den sløv. Brug en brødkniv, til du får den slebet.', foer: 'Skær den lille, hårde plet ved stilken ud med spidsen af kniven.', s: {
  'Både': { til: 'Salat og ovn', mm: 25, trin: [
    ['tomat half', 'Del den i to', 'Skær ned gennem stilken.'],
    ['tomat r', 'Skær både', 'Læg den flade side ned. Del hver halvdel i tre eller fire, og ret kniven ind mod midten.'],
    ['res både', 'Salt dem', 'Drys med salt, og vent 10 minutter. Saften, der løber ud, er begyndelsen på din dressing.']],
    tjek: 'Kernerne sidder fast i bådene.', fejl: ['Salaten bliver til suppe', 'Hæld saften fra, og pisk den sammen med olie og eddike.'] },
  'Tern': { til: 'Salsa og ristet brød', mm: 10, trin: [
    ['tomat half', 'Fjern det våde', 'Del tomaten i fire. Skær kernehuset væk med ét fladt snit. Gem det til en sauce.'],
    ['tomat g', 'Skær strimler, så tern', 'Læg skrællen ned mod brættet. Skær 1 cm brede strimler, drej dem, og skær på tværs.'],
    ['res tern', 'Lad dem dryppe', 'Læg ternene i en si med lidt salt i 10 minutter.']],
    tjek: 'Der står ikke vand i bunden af skålen.', fejl: ['Ternene er mast', 'Skær med et langt træk. Tryk ikke.'] },
  'Skiver': { til: 'Sandwich og burger', mm: 6, trin: [
    ['tomat v', 'Læg den på siden', 'Skær på tværs, så du får hele, runde skiver på godt en halv centimeter.'],
    ['res skiver', 'Dup dem', 'Læg dem på køkkenrulle med lidt salt i 5 minutter. Så gør de ikke brødet blødt.']],
    tjek: 'Skiven kan løftes uden at gå i stykker.', fejl: ['Midten falder ud', 'Tomaten er for moden til skiver. Brug den i en sauce.'] } } },
'Kartoffel': { f: 'kartoffel', foto: 'kartoffel', tip: 'Læg de skårne kartofler i koldt vand. Så bliver de ikke brune, mens du skærer resten.', foer: 'Skyl dem. Skræl dem, hvis opskriften siger det. Skær en tynd skive af den ene side, så de ligger fast.', s: {
  'Tern': { til: 'Suppe og stegte kartofler', mm: 20, trin: [
    ['kartoffel h', 'Skær plader', 'Læg den flade side ned, og skær kartoflen i plader på 2 cm.'],
    ['kartoffel g', 'Skær stave, så tern', 'Læg to plader oven på hinanden. Skær dem i stave på 2 cm, drej dem, og skær på tværs.'],
    ['res tern', 'Tør dem', 'Skal de steges, så dup dem helt tørre i et viskestykke.']],
    tjek: 'Alle tern er lige store. Så er de møre på samme tid.', fejl: ['Nogle koger ud, andre er hårde', 'Ternene var ikke ens. Del de store en gang til.'] },
  'Fritter': { til: 'Ovn og friture', mm: 10, trin: [
    ['kartoffel h', 'Skær plader på 1 cm', 'Brug store kartofler. Læg den flade side ned.'],
    ['res stave', 'Skær stave på 1 cm', 'Skær på langs, så fritterne bliver lange.'],
    ['res stave', 'Skyl, og tør', 'Lad dem ligge i koldt vand i 20 minutter, så noget af stivelsen kommer ud. Tør dem så grundigt, at viskestykket bliver vådt og fritterne tørre.']],
    tjek: 'De klistrer ikke til hinanden.', fejl: ['De bliver bløde', 'De var våde, eller de lå for tæt.'] },
  'Både': { til: 'Kartofler i ovn', mm: 25, trin: [
    ['kartoffel half', 'Del den på langs', 'Lad skrællen sidde.'],
    ['kartoffel r', 'Skær både', 'Læg den flade side ned, og del hver halvdel i tre. Ret kniven ind mod midten.'],
    ['res både', 'Læg dem rigtigt', 'Snitfladen skal ned mod den varme plade. Det er den, der bliver sprød.']],
    tjek: 'Bådene er lige tykke på ryggen.', fejl: ['De tynde kanter brænder', 'Skær færre og større både.'] } } },
'Friske urter': { f: 'urter', foto: 'basilikum', tip: 'Tør urterne helt, før du skærer. Våde blade bliver til en mørk klump.', foer: 'Skyl dem i koldt vand, og slyng eller dup dem tørre. Pluk bladene af de tykke stilke.', s: {
  'Fine strimler': { til: 'Basilikum, mynte og salvie', mm: 2, trin: [
    ['urter half', 'Læg dem i en stak', 'Læg 6-8 blade oven på hinanden med de største nederst.'],
    ['urter h', 'Rul dem sammen', 'Rul stakken stramt på langs, som en lille cigar.'],
    ['res bånd', 'Skær på tværs', 'Skær tynde skiver med et langt træk. Løft kniven mellem hvert snit, og ryst strimlerne løse.']],
    tjek: 'Strimlerne er grønne og ikke sorte i kanten.', fejl: ['Bladene bliver mørke', 'Kniven maser dem. Slib den, og skær lige før servering.'] },
  'Hakket': { til: 'Persille, koriander og dild', mm: 2, trin: [
    ['urter v', 'Saml dem i en tæt bunke', 'Hold bunken sammen med kloen, og skær den igennem én gang fra ende til anden.'],
    ['res hak', 'Hak én gang mere', 'Skrab sammen. Hold spidsen af kniven på brættet, og vip hen over bunken. Stop så.']],
    tjek: 'Brættet er næsten rent. Er det grønt, er saften gået tabt.', fejl: ['Det bliver til mos', 'Du hakkede for længe. Stilkene af persille og koriander må gerne komme med.'] } } },
'Ingefær': { f: 'ingefær', foto: 'ingefaer', tip: 'Skrab skrællen af med kanten af en teske. Den følger knolden, så du mister mindre.', foer: 'Knæk det stykke af, du skal bruge. 2 cm på tykkelse med en tommelfinger er cirka 10 g.', s: {
  'Tynde stave': { til: 'Wok, suppe og fisk', mm: 2, trin: [
    ['ingefær h', 'Skær tynde plader', 'Skær på langs, så du følger trådene i knolden.'],
    ['res stave', 'Skær stave', 'Læg pladerne oven på hinanden, og skær dem i stave så tynde som tændstikker.']],
    tjek: 'Stavene er tynde nok til at spise, uden at det brænder i munden.', fejl: ['Den er fuld af tråde', 'Skær på tværs af trådene, når den skal hakkes.'] },
  'Finthakket': { til: 'Karry, marinade og dressing', mm: 2, trin: [
    ['ingefær v', 'Skær på tværs', 'Skær tynde skiver på tværs af trådene.'],
    ['res hak', 'Mas, og hak', 'Tryk hver skive flad med knivens side, og hak den fint. Et fint rivejern gør det samme på et øjeblik.']],
    tjek: 'Der er ingen lange tråde tilbage.', fejl: ['Den er tør og hård', 'Knolden er gammel. Frys frisk ingefær, og riv den direkte fra fryseren.'] } } },
'Kål': { f: 'kål', foto: 'kaal', tip: 'Brug din længste kniv. Et stort hoved er lettest at styre, når det er delt i fire.', foer: 'Tag de yderste, slappe blade af. Skær en tynd skive af bunden.', s: {
  'Fint snittet': { til: 'Råkost, tacos og syltning', mm: 2, trin: [
    ['kål half', 'Del den i fire', 'Skær ned gennem den hårde bund, og del halvdelene igen. Skær det hårde stykke ud med et skråt snit.'],
    ['kål v', 'Snit på tværs', 'Læg en flad side ned, og snit så tyndt, du kan. Tag kun en fjerdedel ad gangen.'],
    ['res bånd', 'Klem med salt', '1 tsk salt til 500 g kål. Klem med hænderne i to minutter, til kålen glinser og er blevet blødere.']],
    tjek: 'Strimlerne er lange og tynde og falder let fra hinanden.', fejl: ['Den er sej', 'For tykke strimler. Klem den lidt længere med salt.'] },
  'Både': { til: 'Pande, ovn og grill', mm: 30, trin: [
    ['kål half', 'Del den i to', 'Skær gennem bunden, og lad den hårde del sidde. Den holder bladene sammen.'],
    ['kål r', 'Skær både', 'Ret kniven ind mod bunden, så hver båd får et stykke af den med.'],
    ['res både', 'Brun fladen', 'Læg snitfladen ned på en varm pande, og lad den ligge, til den er mørk.']],
    tjek: 'Båden kan løftes uden at falde fra hinanden.', fejl: ['Den skiller ad', 'Der var ikke nok af bunden med.'] } } },
'Broccoli og blomkål': { f: 'broccoli', foto: 'broccoli', tip: 'Skær kun gennem stilken, og træk resten fra hinanden med hænderne. Så smuldrer hovedet ikke.', foer: 'Fjern bladene. Små, friske blade kan bages med.', s: {
  'Buketter': { til: 'Ovn, wok og damp', mm: 40, trin: [
    ['broccoli ends', 'Skær stokken af', 'Skær den tykke stok af lige under hovedet, og gem den.'],
    ['broccoli r', 'Del i buketter', 'Vend hovedet på ryggen. Skær gennem hver lille stilk, hvor den møder midten, og træk buketten af.'],
    ['res både', 'Del de store', 'Skær gennem stilken på de store, og bræk dem over. Så får de en flad side, der kan blive brun.']],
    tjek: 'Buketterne er på størrelse med en valnød. Alle ens.', fejl: ['Brættet er fuld af smulder', 'Du skar gennem toppen. Kun stilken skal skæres.'] },
  'Stokken': { til: 'Wok, salat og suppe', mm: 5, trin: [
    ['broccoli ends', 'Skræl den', 'Skær den seje, tykke yderside af. Indeni er den lys og saftig.'],
    ['res stave', 'Skær stave', 'Skær den i plader på langs og pladerne i stave på 5 mm.']],
    tjek: 'Du kan bide staven over rå. Så er alt det seje væk.', fejl: ['Den er træet', 'Skræl et lag mere af.'] } } },
'Squash og aubergine': { f: 'squash', foto: 'squash', tip: 'Begge er fulde af vand. Store stykker og en varm pande giver farve i stedet for grød.', foer: 'Skær enderne af. Skrællen bliver på.', s: {
  'Tern': { til: 'Gryderet, pasta og karry', mm: 20, trin: [
    ['squash half', 'Del den på langs', 'Er kernerne store og bløde, så skrab dem ud med en ske.'],
    ['squash h', 'Skær lange stave', 'Læg den flade side ned, og skær på langs i stave på 2 cm.'],
    ['res tern', 'Skær på tværs', 'Saml stavene, og skær dem i tern på 2 cm.']],
    tjek: 'De fleste tern har et stykke skræl. Den holder dem samlet.', fejl: ['De bliver til mos', 'For små tern eller for mange på panden.'] },
  'Lange skiver': { til: 'Grill, ovn og lasagne', mm: 7, trin: [
    ['squash ends', 'Lav en flad side', 'Skær en tynd skive af på langs, og læg den flade side ned.'],
    ['squash h', 'Skær på langs', 'Skær lige ned i plader på godt en halv centimeter. Hold med kloen, og flyt den bagud for hvert snit.'],
    ['res bånd', 'Pensl dem', 'Pensl med olie på begge sider. Hælder du olien på panden, suger de den til sig.']],
    tjek: 'Pladerne er lige tykke i begge ender.', fejl: ['De knækker', 'For tynde. Gå op til 1 cm.'] } } },
'Avocado': { f: 'avocado', foto: 'avocado', tip: 'Hold aldrig avocadoen i hånden, når du tager stenen ud. Den skal ligge på brættet.', foer: 'Tryk let ved stilken. Giver den lidt efter, er den klar.', s: {
  'Skiver': { til: 'Sandwich, skåle og salat', mm: 5, trin: [
    ['avocado half', 'Skær rundt om stenen', 'Læg den på brættet. Skær på langs ind til stenen, og drej avocadoen hele vejen rundt mod kniven. Vrid halvdelene fra hinanden.'],
    ['avocado core', 'Få stenen ud med en ske', 'Stik en ske ind under stenen, og løft den op. Hug aldrig kniven i den.'],
    ['avocado v', 'Skær skiver', 'Træk skrællen af, eller løsn kødet med en stor ske. Læg den flade side ned, og skær på tværs.'],
    ['res skiver', 'Skub til siden', 'Læg hånden let ovenpå, og skub, så skiverne ligger som en vifte. Dryp med citron.']],
    tjek: 'Skiverne er hele og grønne.', fejl: ['Den er brun indeni', 'Den er for gammel. Skær det brune væk, og mos resten.'] } } },
'Citrus': { f: 'citron', foto: 'citron', tip: 'Skal du bruge skallen, så riv den først. Det kan man ikke, når frugten er skåret.', foer: 'Skyl frugten i varmt vand. Riv kun det farvede. Det hvide er bittert.', s: {
  'Fileter uden hinde': { til: 'Salat, fisk og dessert', trin: [
    ['citron ends', 'Skær top og bund af', 'Skær så meget af, at du kan se frugtkødet. Stil den på den flade ende.'],
    ['citron peel', 'Skær skallen af', 'Følg kurven oppefra og ned, og tag alt det hvide med. Drej, og tag næste stykke.'],
    ['citron r', 'Skær fileterne fri', 'Hold frugten over en skål. Skær ind langs den ene hinde og så langs den næste. Fileten falder ud.'],
    ['res både', 'Klem resten', 'Pres saften ud af det, der er tilbage i hånden. Den er din dressing.']],
    tjek: 'Der er intet hvidt og ingen hinde på fileterne.', fejl: ['De går i stykker', 'Brug en lille, skarp kniv, og skær helt tæt på hinden.'] },
  'Både': { til: 'Til fisk og tacos', mm: 15, trin: [
    ['citron ends', 'Skær spidserne af', 'Tag en halv centimeter af hver ende.'],
    ['citron half', 'Del den på langs', 'Skær fra ende til ende, og del hver halvdel i tre.'],
    ['res både', 'Fjern den hvide kant', 'Skær den hvide streng langs midten af. Så sprøjter det ikke, og kernerne ryger med.']],
    tjek: 'Du kan klemme båden, uden at det rammer øjnene.', fejl: ['Der kommer næsten ingen saft', 'Rul den hårdt mod bordet, før du skærer den.'] } } },
'Champignon': { f: 'svamp', foto: 'loegskaaret', tip: 'Børst dem, eller skyl dem hurtigt, og tør dem med det samme.', foer: 'Skær den tørre ende af stokken.', s: {
  'Skiver': { til: 'Sauce og risotto', mm: 5, trin: [['svamp v', 'Skær gennem hat og stok', 'Skær skiver på 5 mm.'], ['res skiver', 'Steg få ad gangen', 'Så bliver de brune i stedet for at koge.']], tjek: 'Skiverne er lige tykke.', fejl: ['De koger', 'For mange på panden.'] },
  'Kvarte': { til: 'Gryderet og pande', mm: 20, trin: [['svamp half', 'Del den i to', 'Skær fra hat til stok.'], ['svamp r', 'Del den igen', 'Så har du fire ens stykker.'], ['res både', 'Læg fladen ned', 'Lad dem ligge, til de er brune.']], tjek: 'Alle har en flad side.', fejl: ['De er våde', 'De blev skyllet for længe.'] } } },
'Kylling': { f: 'kylling', foto: 'braet', tip: 'Brug et bræt kun til råt kød. Vask hænder, kniv og bræt med varmt vand og sæbe bagefter.', foer: 'Dup kødet tørt, så det ikke glider. Skyl det aldrig. Det spreder bakterier i vasken.', s: {
  'To tynde bøffer': { til: 'Panering og hurtig stegning', mm: 12, trin: [
    ['kylling h', 'Læg hånden fladt ovenpå', 'Læg brystet ved kanten af brættet. Stræk fingrene, så de peger opad og ikke er i vejen for kniven.'],
    ['kylling h', 'Skær vandret', 'Hold kniven fladt, midt på siden. Skær med lange, rolige træk, til du har to tynde stykker.'],
    ['res skiver', 'Bank dem jævne', 'Læg dem mellem to stykker bagepapir, og bank let med bunden af en gryde.']],
    tjek: 'Begge stykker er lige tykke, cirka som en lillefinger.', fejl: ['Den ene ende er tyk', 'Bank den tykke ende en smule mere.'] },
  'Strimler på tværs': { til: 'Wok, salat og tacos', mm: 10, trin: [
    ['kylling d', 'Find striberne', 'Kødet har lange striber. Det er fibrene. Læg det, så kniven går på tværs af dem.'],
    ['res stave', 'Skær strimler', 'Skær strimler på 1 cm. Tyve minutter i fryseren gør kødet fast og let at skære.']],
    tjek: 'Du kan se korte striber i snitfladen, ikke lange.', fejl: ['Kødet er sejt', 'Du skar langs med striberne.'] } } },
'Oksekød': { f: 'kød', foto: 'okse', tip: 'Striberne i kødet er fibre. Skærer du dem over, skal tænderne ikke gøre det.', foer: 'Lad stegt kød hvile først. Skal råt kød skæres tyndt, så læg det 30 minutter i fryseren.', s: {
  'Skiver på tværs af fibrene': { til: 'Bøf, wok og sandwich', mm: 5, trin: [
    ['kød h', 'Find retningen', 'Kig på overfladen. Striberne løber næsten altid samme vej.'],
    ['kød v', 'Drej kødet', 'Læg det, så kniven krydser striberne. Skær med ét langt træk pr. skive.'],
    ['res skiver', 'Hold kniven skråt', 'Vipper du kniven lidt, bliver skiverne bredere.']],
    tjek: 'Træk i en skive. Den skal give efter og ikke føles som et reb.', fejl: ['Den er sej', 'Drej kødet en kvart omgang, og skær resten.'] },
  'Store tern': { til: 'Gryderet og chili', mm: 40, trin: [
    ['kød v', 'Skær tykke skiver', 'Skær hele stykket i skiver på 4 cm. Fjern den tykke, blanke hinde, men lad det hvide fedt inde i kødet være.'],
    ['kød g', 'Skær tern', 'Skær skiverne i strimler på 4 cm og strimlerne i tern.'],
    ['res tern', 'Lad dem være store', 'De skrumper, mens de simrer. Små tern bliver tørre.']],
    tjek: 'Ternene ligner store isterninger.', fejl: ['Kødet er tørt', 'Ternene var for små, eller gryden kogte for hårdt.'] } } },
'Fisk': { f: 'fisk', foto: 'laks', tip: 'Før en finger hen over fileten mod den tykke ende. Sidder der ben, trækker du dem ud med en pincet.', foer: 'Dup fisken tør. Læg den med skindet ned.', s: {
  'Portioner': { til: 'Pande og ovn', mm: 50, trin: [
    ['fisk ends', 'Skær halen fra', 'Den tynde ende bliver hurtigt færdig. Steg den for sig.'],
    ['fisk v', 'Skær ens stykker', 'Skær stykker på 5-6 cm med ét langt træk. Skærer du frem og tilbage, flosser fisken.'],
    ['res skiver', 'Gå efter tykkelsen', 'Stykker med samme tykkelse er færdige samtidig, også selv om de ikke vejer det samme.']],
    tjek: 'Snitfladen er glat og ikke flosset.', fejl: ['Skindet vil ikke med', 'Tryk til i det sidste øjeblik af trækket.'] },
  'Fjern skindet': { til: 'Fiskefrikadeller og karry', trin: [
    ['fisk h', 'Lav et greb', 'Læg fisken med skindet ned. Skær et par centimeter fri i den tynde ende. Tag fat i skindet med et stykke køkkenrulle.'],
    ['fisk peel', 'Træk i skindet', 'Hold kniven næsten fladt mod brættet og helt stille. Vrik skindet fra side til side, mens du trækker det mod dig.'],
    ['res skiver', 'Brug skindet', 'Bag det mellem to stykker bagepapir med noget tungt ovenpå, til det er sprødt.']],
    tjek: 'Skindet er tyndt og næsten uden kød.', fejl: ['Der sidder kød på skindet', 'Kniven pegede for meget opad. Hold den fladere.'] } } }
};
