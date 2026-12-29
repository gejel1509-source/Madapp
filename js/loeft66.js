/* Nye retter 66: cheesecake, fromage, citrontærte og burgerboller */
(() => { const B = BYGGESTEN;
const kompot = (g, s) => P(['Kog en bærkompot', 'gryde', 5, 37, `Kog [bær@${g}g+sukker@${s}g+citron@0.25stk:citronsaft] i 8 minutter. Lad det køle i 25 minutter.`, 'Kompotten er blank og falder i klatter fra skeen.', 'Frosne bær skal koges igennem. Det er både sikrere og giver mere smag.', 'Er den tynd, så kog den 3 minutter mere.']);
/* ---------- Cheesecake ---------- */
{ const bund = (x, sm) => GIV('bund', ['Lav en kiksebund', 'rør', 0, 8, `Knus [digestivekiks@180g] fint, og rør dem med [smør@${sm}g], smeltet${x}. Tryk det fast i en springform på 22 cm med bunden af et glas.`, 'Bunden er jævn og føles som vådt sand.', 'Tryk hårdt. En løs bund smuldrer, når du skærer.', 'Er den tør, så kom 1 spsk smeltet smør mere i.']),
  bagt = (x) => ['Rør en glat ostemasse', 'rør', 0, 9, `Rør [flødeost@600g], stuevarm, med [sukker@140g+majsstivelse@1.5spsk], til det er glat. Rør [æg@3stk] i, ét ad gangen, og til sidst [cremefraiche@200g+vaniljesukker@2tsk]${x}. Hæld det på bunden.`, 'Massen er helt glat og uden bobler.', 'Rør, og pisk ikke. Luft får kagen til at hæve og revne.', 'Er der klumper, så pres massen gennem en si.'],
  ovn = P(['Bag ved lav varme', 'ovn', 5, 112, 'Bag kagen ved 150 °C i 50 minutter til 68 °C i midten. Sluk ovnen, og lad kagen stå med lågen på klem i 60 minutter. Stil den på køl natten over.', 'Kanten er fast, og midten dirrer som budding.', 'Den ser ikke færdig ud. Den sætter sig først på køl.', 'Revner den, så læg bær på. Smagen er den samme.']);
nyret({ id: 'cheesecake', k: 'Amerikansk', c: ['dessert', 'bagværk', 'gæster', 'frys'], l: 2, p: 10, tr: ['cremet', 'syrlig', 'sød'], smag: 'Tæt, syrlig creme på en sprød kiksebund', til: 'is', hoved: ['flødeost', 'digestivekiks'],
  why: 'Flødeosten skal være stuevarm og kun røres. Så bliver cremen tæt og helt glat.', keep: '3 dage på køl eller 1 måned på frost', use: 'Frys den i stykker, og tø dem på køl' }, { nat: true,
  t: ['Kold cheesecake med citron og bær', 'Bagt cheesecake med vanilje og bær', 'Bagt cheesecake med hvid chokolade og bærsauce'],
  s: ['Helt uden ovn', 'Tæt og cremet som i New York', 'Blank, glat og med rene snit'],
  faar: ['En sikker dessert til mange.', 'Den ægte, bagte udgave.', 'Rund smag, som bærrene skærer igennem.'],
  oever: ['At bruge husblas.', 'At bage en creme langsomt.', 'At smage sødt, surt og salt sammen.'],
  koster: ['En springform og plads i køleskabet.', 'Kagen bages dagen før.', 'Dagen før og lidt mere at smelte.'],
  foer: 'Alle tre er bedst, når de er lavet dagen før.',
  st: [['Revner', 'For varm ovn, eller du piskede luft i.'], ['Løs', 'For kort tid på køl.'], ['For sød', 'Flere syrlige bær.']],
  dele: [
  ['Kage', [
    { h: 'Kold med citron', t: [bund('', 85), P(['Rør creme med husblas', 'køl', 2, 134, 'Læg [husblas@5blade] i blød i koldt vand i 5 minutter. Smelt den i [citron@1.5stk:varm citronsaft]. Rør [flødeost@400g] glat med [sukker@100g+vaniljesukker@2tsk], og rør husblassen i. Pisk [fløde@250ml] til bløde toppe, vend den i, og hæld det på bunden. Stil den på køl i 2 timer.', 'Cremen dirrer som én samlet masse, når du skubber til formen.', 'Rør 2 spsk creme i husblassen først. Så stivner den ikke i klumper.', 'Er den blød i midten, så giv den en time mere.'])] },
    { h: 'Bagt med vanilje', t: [F(bund('', 85)), F(TAG('bund', bagt(''))), F(ovn)] },
    { h: 'Bagt med hvid chokolade', t: [F(bund(', og [flagesalt@0.5tsk]', 90)), F(TAG('bund', bagt('. Rør derefter [hvid chokolade@120g], smeltet og lunken, i'))), F(ovn)] }]],
  ['Bær', [
    { h: 'Bærkompot', t: [GIV('baer', kompot(300, 60))] }, 0,
    { h: 'Blank bærsauce', t: [GIV('baer', P(['Kog, og si en bærsauce', 'gryde', 5, 38, 'Kog [bær@350g+sukker@60g+citron@0.25stk:citronsaft] i 8 minutter. Pres det gennem en si, og lad saucen køle i 25 minutter.', 'Saucen er blank og helt uden kerner.', 'Kernerne gør saucen bitter og mat. Pres godt, men skrab ikke sien ren for dem.', 'Er den for tyk, så rør 1 tsk vand i.']))] }]]],
  an: [['Løsn og server', 'anret', 0, 4, 'Løsn kanten med en varm kniv, og tag ringen af. Læg bærkompot på toppen, og skær kagen i 10 stykker.', 'Kanten er glat, og bunden holder sammen.', 'Varm kniven i vand, og tør den. En kold kniv river i cremen.', 'Sidder bunden fast, så server den på bunden af formen.'],
    ['Løsn og server', 'anret', 0, 4, 'Løsn kanten med en varm kniv, og tag ringen af. Læg bærkompot på toppen, og skær kagen i 10 stykker.', 'Snittet er tæt, lyst og cremet.', 'Varm kniven i vand, og tør den. En kold kniv river i cremen.', 'Sidder bunden fast, så server den på bunden af formen.'],
    ['Skær og anret', 'anret', 0, 6, 'Følg tegningen. Skær stykker med en varm, tør kniv. Hæld lidt sauce ved siden af, og riv [citron@0.25stk:citronskal] over.', 'Snittet er helt rent, og saucen rører kun lige kagen.', 'Sauce ved siden af, så den blanke overflade kan ses.', 'Tværer cremen ud, så stil kagen i fryseren i 15 minutter.']],
  pl: [[['trekant', 98, 96, 0, 1.2, 'Cheesecake', 'Paletkniv', 'I midten.'], ['klat', 98, 108, 0, .8, 'Bærkompot', 'Ske', 'På toppen.']],
    [['trekant', 98, 96, 0, 1.2, 'Bagt cheesecake', 'Paletkniv', 'I midten.'], ['klat', 98, 108, 0, .8, 'Bærkompot', 'Ske', 'På toppen.']],
    [['trekant', 90, 92, 0, 1.1, 'Bagt cheesecake', 'Paletkniv', 'Lidt til venstre.'], ['bue', 108, 132, 0, .7, 'Bærsauce', 'Ske', 'Langs kagen.'], ['krummer', 90, 86, 0, .5, 'Citronskal', 'Rivejern', 'Til sidst.']]]
}); }

/* ---------- Citronfromage ---------- */
{ const from = (x, y, form) => [GIV('creme', ['Varm æg og citron', 'gryde', 3, 12, `Læg [husblas@5blade] i blød i koldt vand. Pisk [æg@4stk+sukker@120g+citron@2stk:saft og skal af citronerne]${x} i en lille gryde. Varm op under omrøring til 80 °C, cirka 7 minutter, og rør husblassen i.`, 'Cremen dækker bagsiden af en ske.', 'I gamle opskrifter er æggene rå. Her bliver de varmet igennem, og det smager mere af citron.', 'Er der små klumper, så pres cremen gennem en si.']), TAG('creme', GIV('from', P(['Vend fløde i, og køl', 'køl', 0, 142, `Lad cremen køle i 15 minutter, til den er lunken. Pisk [fløde@300ml] til bløde toppe, og vend den i. Fordel den i ${form}, og stil dem på køl i 2 timer.`, 'Fromagen er let og dirrer svagt.', y, 'Er cremen begyndt at stivne i kanten, så varm den kort, og rør den glat.'])))];
nyret({ id: 'citronfromage', k: 'Dansk', c: ['dessert', 'klassiker', 'gæster'], l: 2, p: 6, tr: ['syrlig', 'cremet', 'sød'], smag: 'Let, kold og syrlig creme af citron og fløde', til: 'is', hoved: ['citron', 'fløde'],
  why: 'Æggene bliver varmet med citronen, så der ikke er rå æg i. Husblas holder luften på plads.', keep: '2 dage på køl', use: 'Læg resten i lag med knuste makroner' }, {
  t: ['Citronfromage med flødeskum', 'Citronfromage med makroner og syrlige bær', 'Citronfromage med citronsirup og ristet kokos'],
  s: ['Mormors dessert uden rå æg', 'Knas i bunden og bær på toppen', 'Vendt ud, blank og meget frisk'],
  faar: ['Den lette afslutning på en tung middag.', 'Tre lag, der hver især gør noget.', 'En klassiker, der ligner noget fra i dag.'],
  oever: ['At bruge husblas og vende fløde i.', 'At bygge en dessert i lag.', 'At vende en fromage ud af formen.'],
  koster: ['En lille gryde og ro til at røre.', 'En gryde mere til bær.', 'Små forme og en rolig hånd.'],
  foer: 'Kan laves dagen før. Kom knas og pynt på, lige før I spiser.',
  st: [['Klumper', 'Husblassen blev for kold. Si cremen, mens den er lun.'], ['For fast', 'For meget husblas til så lidt creme.'], ['For sur', 'Mere flødeskum til.']],
  dele: [
  ['Fromage', [
    { h: 'I glas', t: from('', 'Er cremen varm, smelter fløden. Er den kold, bliver der klumper. Lunken er lige rigtig.', 'seks glas') }, 0,
    { h: 'I små forme', t: from(' og [salt@0.13tsk]', 'Et lille nip salt gør citronen tydeligere uden at smage af salt.', 'seks små forme, smurt med en dråbe olie') }]],
  ['Knas og bær', [
    { h: 'Revet citronskal', t: [['Gør pynten klar', 'skær', 0, 3, 'Riv skallen af [citron@0.5stk:en halv citron] fint, og stil den til side.', 'Der er kun gul skal og intet hvidt.', 'Al duften sidder i det gule. Det hvide under er bittert.', 'Kom der hvidt med, så pil det fra.']] },
    { h: 'Makroner og bær', t: [P(['Kog en bærkompot', 'gryde', 5, 37, 'Kog [bær@250g+sukker@40g] i 8 minutter. Lad det køle i 25 minutter.', 'Kompotten er blank og falder i klatter fra skeen.', 'Frosne bær skal koges igennem. Det er både sikrere og giver mere smag.', 'Er den tynd, så kog den 3 minutter mere.']), ['Knus makronerne', 'skær', 0, 2, 'Knus [makroner@60g] groft med hænderne, og stil dem tørt til side.', 'Der er både store stykker og krummer.', 'Kom dem på til sidst. Makroner suger væde og bliver bløde.', 'Er de blevet bløde, så rist dem kort på en tør pande.']] },
    { h: 'Citronsirup og kokos', t: [P(['Kog en citronsirup', 'gryde', 5, 32, 'Kog [citron@1stk:citronsaft+sukker@60g+vand@40ml] i 6 minutter, og lad siruppen køle i 20 minutter.', 'Den er blank og løber som tynd honning.', 'Den skal være så sur, at det trækker i kinderne. Fromagen dæmper den.', 'Er den for tyk, så rør 1 tsk vand i.']), ['Rist kokosmelet', 'pande', 4, 5, 'Rist [kokosmel@25g] på en tør pande i 3 minutter under omrøring.', 'Det er gyldent og dufter af kage.', 'Kokos og citron deler den samme friske retning, og knaset mangler ellers.', 'Bliver det mørkt i pletter, så hæld det væk fra varmen.']] }]],
  ['Fløde', [
    { h: 'Flødeskum', t: [['Pisk fløden', 'pisk', 0, 4, 'Pisk [fløde@150ml] til bløde toppe i en kold skål.', 'Den falder i en blød top fra piskeriset.', 'Usødet flødeskum gør den syrlige fromage rundere.', 'Er den for stiv, så rør 1 spsk flydende fløde i.']] }, 0,
    { h: 'Uden fløde', t: [] }]]],
  an: [['Pynt og server', 'anret', 0, 2, 'Læg en skefuld flødeskum på hvert glas, og drys med citronskal.', 'Der er små, gule prikker på det hvide.', 'Server den iskold. Kulde gør den let og frisk.', 'Er den blevet blød, så giv den 20 minutter mere på køl.'],
    ['Pynt og server', 'anret', 0, 3, 'Læg bær på hver fromage, så flødeskum, og til sidst makroner.', 'Lagene kan ses gennem glasset.', 'Skeen skal helt ned til bunden, så alle lag kommer med.', 'Er makronerne bløde, så læg et par friske på.'],
    ['Vend ud og anret', 'anret', 0, 5, 'Følg tegningen. Dyp formene i varmt vand i 5 sekunder, løsn kanten med en fingerspids, og vend dem ud på kolde tallerkener. Hæld sirup rundt om, og drys med kokos.', 'Fromagen står selv og dirrer let.', 'Kun fem sekunder. Så slipper kanten uden at smelte.', 'Vil den ikke slippe, så giv den 3 sekunder mere.']],
  pl: [[['form', 98, 100, 0, 1.3, 'Citronfromage', 'Glas', 'I midten.'], ['klat', 98, 96, 0, .8, 'Flødeskum', 'Ske', 'På toppen.'], ['krummer', 98, 92, 0, .5, 'Citronskal', 'Rivejern', 'Til sidst.']],
    [['form', 98, 100, 0, 1.3, 'Citronfromage', 'Glas', 'I midten.'], ['prikker', 98, 116, 0, .7, 'Bær', 'Ske', 'På fromagen.'], ['klat', 98, 94, 0, .7, 'Flødeskum', 'Ske', 'På toppen.'], ['krummer', 98, 88, 0, .7, 'Makroner', 'Fingre', 'Til sidst.']],
    [['soe', 98, 104, 0, .8, 'Citronsirup', 'Ske', 'Rundt om.'], ['pandekager', 98, 98, 0, .75, 'Citronfromage', 'Hånd', 'I midten.'], ['krummer', 126, 118, 0, .7, 'Ristet kokos', 'Fingre', 'I den ene side.']]]
}); }

/* ---------- Citrontærte ---------- */
{ const dej = (x, y) => GIV('dej', P(['Saml en mørdej', 'dej', 0, 40, `Gnid [mel@200g+flormelis@60g+salt@0.25tsk${x}] med [smør@110g], koldt og i tern. Saml det hurtigt med [æg@1stk:1 æggeblomme+vand@1spsk]. Tryk dejen flad, og stil den på køl i 30 minutter.${y}`, 'Dejen er glat og kold og revner let i kanten.', 'Arbejd hurtigt. Varme hænder smelter smørret, og så bliver bunden hård.', 'Smuldrer den, så kom 1 tsk vand mere i.'])),
  bag = TAG('dej', GIV('bund', P(['Bag bunden sprød', 'ovn', 7, 52, 'Rul dejen ud, og læg den i en tærteform på 24 cm. Prik den, og stil den i fryseren i 10 minutter. Læg bagepapir og tørrede ærter eller ris i. Bag den ved 180 °C i 15 minutter, tag papiret af, og bag 10 minutter mere.', 'Bunden er gylden og tør også i midten.', 'Vægten holder siderne oppe. Kulden gør, at dejen ikke trækker sig.', 'Er midten lys, så giv den 4 minutter mere.']))),
  creme = GIV('creme', ['Kog en citroncreme', 'gryde', 3, 15, 'Pisk [æg@4stk+sukker@150g+citron@3stk:saft og skal af citronerne] i en gryde. Varm op under omrøring til 80 °C, cirka 9 minutter. Pisk [smør@120g] i, lidt ad gangen, og si cremen.', 'Cremen er tyk, blank og helt glat.', 'Ved 80 °C bliver ægget tykt. Koger det, bliver det til røræg.', 'Er der små klumper, tager sien dem.']),
  saml = TAG('bund creme', GIV('taerte', P(['Fyld og køl tærten', 'køl', 0, 92, 'Hæld den lune creme i den kølige bund, glat den ud, og stil tærten på køl i 1½ time.', 'Overfladen er blank, og midten dirrer kun svagt.', 'Smørret i cremen stivner i kulden. Det er det, der gør den skærefast.', 'Er den blød i midten, så giv den en time mere.'])));
nyret({ id: 'citrontaerte', k: 'Fransk', c: ['dessert', 'bagværk', 'gæster'], l: 2, p: 8, tr: ['syrlig', 'sød', 'fed'], smag: 'Sprød mørdej med blank, meget syrlig citroncreme', til: 'is', hoved: ['citron', 'smør'],
  why: 'Bunden bages helt færdig for sig, og cremen koges for sig. Så er den ene sprød og den anden blank.', keep: '2 dage på køl', use: 'Bunden bliver blødere dagen efter, men smagen er den samme' }, {
  t: ['Citrontærte med flødeskum', 'Citrontærte på mandelbund med syrlig creme', 'Citrontærte med gylden marengs'],
  s: ['Sprød, blank og godt sur', 'Mere smag i bunden og blødere syre', 'Sødt, surt og let brændt'],
  faar: ['Den franske klassiker i ren form.', 'En bund, der smager af mandel.', 'En dessert, der får bordet til at klappe.'],
  oever: ['At bage en bund uden fyld.', 'At arbejde med mandler i dej.', 'At koge sirup til en marengs.'],
  koster: ['En tærteform og en si.', 'Lidt flere mandler at male.', 'Et termometer og en håndmikser.'],
  foer: 'Bund og creme kan laves dagen før. Saml dem samme dag.',
  warn: 'Marengsen i Restaurant er lavet på æggehvider, der kun bliver varmet af siruppen. Brug pasteuriserede æggehvider til gravide, små børn, ældre og svækkede.',
  st: [['Bunden krymper', 'Den var ikke kold nok.'], ['Blød creme', 'Den nåede ikke 80 °C.'], ['For sur', 'Mere flødeskum til.']],
  dele: [
  ['Tærte', [
    { h: 'Klassisk mørdej', t: [dej('', ''), bag, creme, saml] },
    { h: 'Med mandel i bunden', t: [dej('+mandler@40g', ' Mandlerne skal være malet helt fint.'), bag, creme, saml] }, 1]],
  ['Top', [
    { h: 'Flødeskum', t: [['Pisk fløden', 'pisk', 0, 4, 'Pisk [fløde@200ml] til bløde toppe i en kold skål.', 'Den falder i en blød top fra piskeriset.', 'Usødet og blød. Den dæmper syren, så du kan spise et helt stykke.', 'Er den for stiv, så rør 1 spsk flydende fløde i.']] },
    { h: 'Syrlig creme', t: [['Pisk en syrlig creme', 'pisk', 0, 5, 'Pisk [cremefraiche@150g+fløde@100ml+vaniljesukker@1tsk] til bløde toppe i en kold skål.', 'Cremen falder i en blød top fra piskeriset.', 'Cremefraiche har sin egen, mildere syre. Den runder citronen af.', 'Er den tynd, så stil den på køl i 10 minutter.']] },
    { h: 'Marengs på varm sirup', t: [TAG('taerte', ['Pisk en varm marengs', 'pisk', 6, 14, 'Kog [sukker@140g+vand@50ml] til 118 °C. Pisk imens [æg@3stk:3 æggehvider] til bløde toppe. Hæld den kogende sirup i en tynd stråle ned i hviderne, mens du pisker, og pisk i 5 minutter.', 'Marengsen er spejlblank og står i en spids.', 'Den varme sirup varmer hviderne og gør marengsen stabil, så den ikke græder.', 'Rammer siruppen piskeriset, så hæld tættere på kanten af skålen.']), ['Giv den farve under grill', 'ovn', 9, 7, 'Varm ovnens grill til 250 °C. Fordel marengsen på den kolde tærte i toppe med en ske, og stil den øverst i 1-2 minutter. Gå ikke fra den.', 'Spidserne er gyldne, og resten er hvidt.', 'Den brændte kant smager af karamel. Et øjeblik for længe smager den af kul.', 'Brænder en spids, så klip den af med en saks.']] }]]],
  an: [['Skær og server', 'anret', 0, 3, 'Skær tærten i 8 stykker med en varm, tør kniv, og server flødeskum til.', 'Bunden knækker sprødt, og cremen holder formen.', 'Varm kniven i vand mellem hvert snit. Så bliver kanterne rene.', 'Er bunden hård at skære, så tryk kniven lige ned og ikke frem og tilbage.'],
    ['Skær og server', 'anret', 0, 3, 'Skær tærten i 8 stykker med en varm, tør kniv, og server den syrlige creme til.', 'Bunden knækker sprødt, og cremen holder formen.', 'Varm kniven i vand mellem hvert snit. Så bliver kanterne rene.', 'Er bunden hård at skære, så tryk kniven lige ned og ikke frem og tilbage.'],
    ['Skær og anret', 'anret', 0, 4, 'Følg tegningen. Skær tærten i 8 stykker med en våd, varm kniv, og læg dem med spidsen mod gæsten.', 'Der er tre lag: gyldent, gult og hvidt med mørke spidser.', 'Våd kniv slipper marengsen. Tør kniv trækker den med.', 'Glider marengsen, så lad tærten stå 5 minutter, før du skærer.']],
  pl: [[['trekant', 94, 98, 0, 1.2, 'Citrontærte', 'Paletkniv', 'I midten.'], ['quenelle', 136, 128, -20, .7, 'Flødeskum', 'Ske', 'Ved siden af.']],
    [['trekant', 94, 98, 0, 1.2, 'Citrontærte', 'Paletkniv', 'I midten.'], ['quenelle', 136, 128, -20, .7, 'Syrlig creme', 'Ske', 'Ved siden af.']],
    [['trekant', 98, 98, 0, 1.2, 'Citrontærte', 'Paletkniv', 'I midten.'], ['klat', 98, 112, 0, .9, 'Gylden marengs', 'Ske', 'På toppen.']]]
}); }

/* ---------- Burgerboller ---------- */
{ const aelt = (x, sm, y) => GIV('raadej', ['Ælt en blød dej', 'dej', 0, 15, `${x} Kom [tørgær@2tsk+æg@1stk+sukker@2spsk+mel@460g+salt@1.5tsk] i, og ælt i 6 minutter. Ælt [smør@${sm}g], blødt, i lidt ad gangen i 5 minutter.${y}`, 'Dejen er blank og kan trækkes i en tynd hinde uden at gå i stykker.', 'Hinden viser, at dejen kan holde på luften. Det er den, der gør bollen let.', 'Revner hinden, så ælt 2 minutter mere.']),
  haev = TAG('raadej', GIV('dej', P(['Lad dejen hæve', 'hvil', 0, 62, 'Dæk skålen med et klæde, og lad dejen hæve et lunt sted i 60 minutter.', 'Den er dobbelt så stor og fuld af luft.', 'Smør og sukker gør gæren langsom. Se på dejen og ikke på uret.', 'Er den ikke hævet, så giv den 20 minutter mere.']))),
  form = (min) => [TAG('dej', ['Tril stramme boller', 'dej', 0, 10, 'Del dejen i 8 lige store stykker på vægten. Tril dem stramt mod bordet med en hul hånd, læg dem på bagepapir, og tryk dem let flade.', 'De er glatte på toppen og lige store.', 'Spænding i overfladen giver en rund bolle. En løs bolle flyder ud.', 'Glider dejen, så fugt bordet med en dråbe vand.']), P(['Efterhæv, og pensl', 'hvil', 0, min + 2, `Lad bollerne hæve tildækket i ${min} minutter. Pensl dem forsigtigt med [æg@1stk], pisket, og drys med [sesamfrø@2spsk].`, 'De dirrer, når du skubber til pladen.', 'Pensl let. Trykker du, falder de sammen.', 'Springer dejen hurtigt tilbage, så giv dem 10 minutter mere.']), P(['Bag bollerne gyldne', 'ovn', 7, 17, 'Bag bollerne midt i ovnen ved 200 °C i 14-15 minutter.', 'De er blanke og dybt gyldne på toppen.', 'En burgerbolle skal være blød i siden. Bag den derfor varmt og kort.', 'Bliver de for mørke, så læg folie løst over.'])];
nyret({ id: 'burgerbollerhjem', k: 'Amerikansk', c: ['bagværk', 'grund', 'frys'], l: 2, p: 8, tr: ['neutral', 'fed', 'sød'], smag: 'Bløde, let søde boller med blank top og sesam', til: 'smash', hoved: ['mel', 'smør'],
  why: 'Smør, æg og mælk gør bollen blød, men stærk nok til at holde på sauce og saft.', keep: '1 dag eller 2 måneder på frost', use: 'Rist resten i smør til morgenmad' }, {
  t: ['Hjemmebagte burgerboller', 'Burgerboller med melgrød, der holder sig bløde', 'Brioche-burgerboller på nathævet dej'],
  s: ['Bløde boller med sesam', 'Endnu blødere, også i morgen', 'Mere smør og mere smag'],
  faar: ['En burger, der er hjemmelavet hele vejen.', 'Et trick, der holder brød blødt.', 'Bollen fra den gode burgerbar.'],
  oever: ['At ælte, til dejen kan strækkes.', 'At koge en melgrød til brød.', 'At arbejde med en fed, kold dej.'],
  koster: ['En skål, en vægt og en formiddag.', 'En lille gryde mere.', 'Dejen æltes dagen før.'],
  foer: 'Frys bollerne samme dag, de er bagt. Tø dem ved stuetemperatur, og rist dem.',
  st: [['Tunge', 'Ikke æltet længe nok, eller for kort hævning.'], ['Tørre', 'Bagt for længe.'], ['Flade', 'Trillet for løst.']],
  dele: [
  ['Dej', [
    { h: 'Klassisk', t: [aelt('Lun [mælk@250ml], til den er fingervarm.', 60, ''), haev] },
    { h: 'Med melgrød', t: [GIV('groed', P(['Kog en melgrød', 'gryde', 4, 19, 'Pisk [mel@25g] ud i [mælk@120ml] i en lille gryde. Varm op under omrøring i 3 minutter, til det er tykt. Lad det køle i 12 minutter.', 'Grøden er tyk som budding, og skeen laver spor.', 'Kogt mel binder meget mere vand end råt. Vandet bliver i bollen, og den tørrer langsommere.', 'Er der klumper, så pisk grøden glat, mens den er varm.'])), TAG('groed', aelt('Rør grøden ud i [mælk@150ml], lunken.', 60, '')), haev] },
    { h: 'Brioche, hævet natten over', t: [F(aelt('Lun [mælk@200ml], til den er fingervarm, og rør [æg@1stk:1 æg ekstra] i.', 110, ' Stil den tildækket på køl natten over.')), GIV('dej', ['Tag dejen ud', 'dej', 0, 3, 'Tag dejen ud af køleskabet, og tryk luften ud.', 'Den er kold, fast og let at forme.', 'Så meget smør kan kun formes koldt. Lun dej ville klistre til alt.', 'Er den stenhård, så lad den stå i 10 minutter.'])] }]],
  ['Bagning', [
    { h: 'Med æg og sesam', t: form(40) }, 0,
    { h: 'Langsomt efterhævet', t: form(75) }]]],
  an: [P(['Køl under et klæde', 'anret', 0, 22, 'Lad bollerne køle på en rist under et klæde i 20 minutter.', 'De er bløde og giver efter for et let tryk.', 'Klædet holder på dampen, så skorpen bliver blød.', 'Er de blevet hårde, så giv dem 15 sekunder i mikroovnen.']),
    P(['Køl under et klæde', 'anret', 0, 22, 'Lad bollerne køle på en rist under et klæde i 20 minutter.', 'De er bløde og giver efter for et let tryk.', 'Klædet holder på dampen, så skorpen bliver blød.', 'Er de blevet hårde, så giv dem 15 sekunder i mikroovnen.']),
    P(['Køl, og rist snitfladen', 'anret', 6, 26, 'Lad bollerne køle på en rist under et klæde i 20 minutter. Flæk dem, og rist snitfladerne i [smør@20g] på en pande i 1-2 minutter.|Følg tegningen, når du bygger din burger.', 'Snitfladen er gylden og sprød, og toppen er blød.', 'Den ristede flade er et skjold. Den holder saucen ude af brødet.', 'Bliver de mørke, så skru ned til 5.'])],
  pl: [[['boller', 98, 100, 0, 1.3, 'Burgerboller', 'Fingre', 'I midten.'], ['krummer', 98, 82, 0, .7, 'Sesam', 'Fingre', 'Følger med.']],
    [['boller', 98, 100, 0, 1.3, 'Burgerboller', 'Fingre', 'I midten.'], ['krummer', 98, 82, 0, .7, 'Sesam', 'Fingre', 'Følger med.']],
    [['burger', 98, 100, 0, 1.2, 'Ristet briochebolle', 'Fingre', 'I midten.'], ['krummer', 98, 78, 0, .6, 'Sesam', 'Fingre', 'Følger med.']]]
}); }
})();
