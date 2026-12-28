/* Ingredienser. Én linje pr. vare:
   id | navn | afdeling | roller | gram pr. stk | søgeord til tilbud | erstatninger
   Erstatning: id~mængdeforhold~hvad ændrer sig~ny enhed (kun hvis enheden skifter) ; adskilt med semikolon */
window.ING = {};
window.laesIng = (txt) => txt.trim().split('\n').forEach(l => {
  const [id, n, a, r, pc, q, s] = l.split('|');
  ING[id] = { id, n, a, r: (r || '').split(' ').filter(Boolean), pc: +pc || 0, q: q || n.split(',')[0].replace(/\(.*?\)/g, '').trim(),
    subs: (s || '').split(';').filter(Boolean).map(x => { const [i, f, w, u] = x.split('~'); return { i, f: +f, w, u }; }) };
});
laesIng(`
løg|løg|grønt|aroma sødme|110|løg|skalotteløg~1~Mildere og sødere. Bliver hurtigere brune.;porre~1~Brug mest det hvide. Skru lidt ned, porre brænder let på.;forårsløg~0.8~Mildere. Kom dem i de sidste 2-3 minutter.;rødløg~1~Næsten det samme. Farver saucen lidt mørkere.
rødløg|rødløg|grønt|aroma sprød|100|rødløg|skalotteløg~1~Finere og mildere smag.;løg~1~Skarpere rå. Skyl skiverne i koldt vand i 5 minutter.;forårsløg~0.8~Friskere og mildere.;hvidkål~1~Snittet helt fint. Mildere og mere sprødt.
skalotteløg|skalotteløg|grønt|aroma sødme|30|skalotteløg|løg~1~Hak det ekstra fint, og giv det 2 minutter mere.;rødløg~1~Lidt skarpere og farver retten.;porre~1~Brug kun det hvide, fint hakket.
forårsløg|forårsløg|grønt|friskhed aroma|15|forårsløg|purløg~0.5~Mere delikat. Kom det på til allersidst.;rødløg~0.5~Skarpere. Skær meget tyndt.;porre~0.7~Skær den fint og steg den kort.
porre|porre|grønt|aroma sødme|200|porre|løg~0.8~Sødere og kraftigere. Giv det 3 minutter mere.;forårsløg~1~Mildere og hurtigere mørt.;skalotteløg~0.8~Rund og sød smag.
hvidløg|hvidløg|grønt|aroma umami|5|hvidløg|hvidløgspulver~0.25~Kom pulveret i sammen med de andre krydderier, det brænder let.~tsk;skalotteløg~10~Mildere. Hak det fint og steg det blødt.~g;ramsløg~5~Kun i sæson. Kom det i til sidst.~g
hvidløgspulver|hvidløgspulver|krydderi|aroma|||hvidløg~3~Steg det blødt først.~fed;løgpulver~1~Rundere og sødere.;stødt ingefær~0.5~Varm og krydret i stedet for løgagtig.
gulerod|gulerødder|grønt|sødme fylde|75|gulerødder|pastinak~1~Mere nøddeagtig og krydret. Samme tid.;græskar~1~Sødere og blødere. Kom det i 5 minutter senere.;knoldselleri~1~Mindre sød, mere jordet. Skær lidt mindre stykker.;rød peberfrugt~1~Friskere og mere saftig. Halvér tiden.
pastinak|pastinak|grønt|sødme fylde|120|pastinak|gulerod~1~Mildere og sødere.;persillerod~1~Mere urteagtig.;knoldselleri~1~Mere jordet smag.
knoldselleri|knoldselleri|grønt|umami fylde|700|knoldselleri|pastinak~1~Sødere.;persillerod~1~Mildere og mere urteagtig.;gulerod~1~Sødere, uden den jordede dybde.
selleri|bladselleri|grønt|aroma friskhed|50|bladselleri|knoldselleri~0.7~Kraftigere. Skær det i små tern.;fennikel~0.8~Giver en let anissmag.;porre~1~Rundere og sødere.
kartoffel|kartofler|grønt|fylde|90|kartofler|knoldselleri~1~Lettere og mere smagfuldt. Bliver mindre cremet.;sød kartoffel~1~Sødere og hurtigere mør. Tjek 5 minutter før.;jordskok~1~Nøddeagtig. Skrub dem grundigt.
sød kartoffel|søde kartofler|grønt|sødme fylde|250|søde kartofler|kartoffel~1~Mindre sød. Giv 5 minutter mere.;græskar~1~Mere saftigt.;gulerod~1~Fastere og mindre stivelse.
rød peberfrugt|rød peberfrugt|grønt|sødme sprød|180|peberfrugt|squash~1~Mildere. Steg den hårdt, så den ikke koger.;gulerod~0.8~Fastere. Skær den tyndt.;tomat~1~Mere saft. Lad den koge lidt ind.;grillet peberfrugt~0.8~Fra glas. Allerede flået og klar til brug.;gul peberfrugt~1~Samme smag, anden farve.
squash|squash|grønt|fylde|250|squash|aubergine~1~Suger mere olie og skal have 5 minutter mere.;rød peberfrugt~1~Sødere og mere sprød.;champignon~1~Mere umami.;broccoli~1~I små stykker. Mere bid.;grønne bønner~1~Skær dem småt.
aubergine|aubergine|grønt|umami fylde|300|aubergine|squash~1~Mildere og hurtigere mør.;champignon~1~Mere umami og kødfuld.;kartoffel~1~Mere mættende. Forkog i tern i 6 minutter.
champignon|champignon|grønt|umami fylde|18|champignon|østershatte~1~Riv dem i strimler. Bliver sprøde i kanten.;aubergine~1~Skær små tern og steg i lidt mere olie.;shiitake~0.7~Kraftigere. Fjern stokken.
tomat|tomater|grønt|syre umami friskhed|90|tomater|hakkede tomater~0.8~Mere koncentreret, mindre friskt.;rød peberfrugt~1~Sødere. Tilsæt lidt ekstra syre.;cherrytomat~1~Sødere og mindre saft.;flåede tomater~1~Blødere og sødere. Dryp dem godt af.
cherrytomat|cherrytomater|grønt|syre sødme friskhed|12|cherrytomater|tomat~1~Skær i både og fjern lidt af kernerne.;rød peberfrugt~1~Mere sødme, mindre syre.;agurk~1~Kun i kolde retter.;soltørrede tomater~0.3~Meget kraftigere. Brug få.
agurk|agurk|grønt|friskhed sprød|350|agurk|squash~1~Høvl den rå i tynde skiver.;fennikel~0.7~Let anissmag, meget sprød.;radise~0.6~Mere bid og styrke.
spinat|spinat|grønt|friskhed|||grønkål~0.8~Fjern stokken, og giv den 4 minutter mere.;rucola~0.8~Mere pebret. Rør den i til sidst.;ærter~1~Sødere og mere mættende.;spidskål~1~Snit den helt fint. Sprødere og mildere.;persille~0.4~Kraftigere. Brug mindre, og kom den i til sidst.
grønkål|grønkål|grønt|bitter fylde|||spinat~1.2~Falder sammen på 1 minut.;spidskål~1~Sødere og mildere.;savojkål~1~Lidt længere tid.
spidskål|spidskål|grønt|sprød sødme|700|spidskål|hvidkål~1~Skær den finere. Den er mere fast.;kinakål~1~Mere saftig og hurtigere færdig.;grønkål~0.8~Mere bitter og kraftig.
broccoli|broccoli|grønt|friskhed fylde|400|broccoli|blomkål~1~Mildere. Giv 2 minutter mere.;grønne bønner~1~Mere bid.;spidskål~1~Sødere og hurtigere færdig.
grønne bønner|grønne bønner|grønt|sprød friskhed|||sukkerærter~1~Sødere. Halvér tiden.;broccoli~1~Skær små buketter.;asparges~1~Knæk den træede ende af.
ærter|ærter (frost)|frost|sødme friskhed||ærter|edamamebønner~1~Fastere og mere mættende.;majs~1~Sødere.;grønne bønner~1~Skær dem småt.
chili|frisk chili|grønt|stærk|15|chili|chiliflager~0.5~Tilsæt lidt ad gangen.~tsk;sriracha~1~Giver også sødme og syre.~tsk;rød peberfrugt~40~Uden styrke, men med sødme og farve.~g;cayennepeber~0.2~Kun styrken. Brug en knivspids ad gangen.;tørrede chilier~1~Røget og dybere. Udblød dem først.
ingefær|frisk ingefær|grønt|aroma stærk||ingefær|stødt ingefær~0.1~Varmere og mindre frisk. Rist den kort.~tsk;citrongræs~1~Mere citrus end styrke.;galangal~1~Skarpere og mere pinjeagtig.
citron|citron|grønt|syre friskhed|100|citroner|lime~1.3~Mere markant og lidt bitter.;æblecidereddike~1.5~Rundere syre. Uden citronskal mister du aroma.~spsk;hvidvinseddike~1.5~Skarpere. Smag til lidt ad gangen.~spsk
lime|lime|grønt|syre friskhed|65|lime|citron~0.7~Blødere og sødere syre.;riseddike~1.5~Mild syre. Uden limens duft.~spsk;tamarindpasta~1~Mørk og frugtig syre.~spsk
appelsin|appelsin|grønt|syre sødme friskhed|180|appelsiner|klementin~2.5~Sødere. Tilsæt lidt ekstra syre.;blodappelsin~1~Mere syrlig og bitter.;æblejuice~80~Mildere. Tilsæt lidt citron.~ml
æble|æbler|grønt|syre sødme sprød|140|æbler|pære~1~Sødere og blødere. Kortere tid.;kvæde~0.8~Skal koge markant længere.;rabarber~1~Meget syrlig. Tilsæt mere sukker.
avocado|avocado|grønt|fedt|170|avocado|cremefraiche~50~Cremet, men mere syrlig.~g;hummus~60~Mere mættende.~g;feta~50~Mere salt. Skru ned for saltet.~g
persille|persille|grønt|friskhed aroma||persille|kørvel~1~Finere med let anis.;purløg~0.7~Mild løgsmag.;tørret persille~0.1~Kom den i tidligere. Mindre friskt.~tsk;koriander~0.8~En helt anden retning, mere citrus.
dild|dild|grønt|friskhed aroma||dild|kørvel~1~Mildere anis.;purløg~0.8~Løg i stedet for anis.;fennikeltop~1~Tæt på i smag.
purløg|purløg|grønt|friskhed aroma||purløg|forårsløg~1.3~Brug det grønne, skåret fint.;persille~1~Mere grøn end løg.;ramsløg~0.7~Kraftig hvidløgssmag.
basilikum|basilikum|grønt|friskhed aroma||basilikum|persille~1~Friskere og mindre sød.;mynte~0.6~Mere kølig. Brug mindre.;oregano~0.1~Tørret, kom den i tidligere.~tsk
koriander|frisk koriander|grønt|friskhed aroma||koriander|persille~1~Tilsæt lidt limesaft for friskheden.;mynte~0.6~Kølig og sød.;basilikum~0.8~Sødere og rundere.;purløg~0.6~Mild løgsmag. Klip det fint.;dild~0.6~Frisk og anisagtig. Brug lidt ad gangen.
mynte|mynte|grønt|friskhed aroma||mynte|basilikum~1~Sødere.;persille~1~Mere neutral.;koriander~1~Mere citrus.;dild~0.6~Frisk og anisagtig. Brug lidt ad gangen.;purløg~0.5~Mild løgsmag i stedet for kulde.
timian|frisk timian|grønt|aroma||timian|tørret timian~0.35~Kom den i tidligt.~tsk;rosmarin~0.5~Kraftigere. Brug mindre.;salvie~0.5~Jordet og varm.
rosmarin|rosmarin|grønt|aroma||rosmarin|timian~1.2~Blødere smag.;salvie~0.8~Mere jordet.;tørret timian~0.35~Kom den i tidligt.~tsk
laurbær|laurbærblade|krydderi|aroma||laurbær|timian~2~Et par kviste giver samme rolige dybde.~g;enebær~3~Mere skovagtig.;salvie~2~Et par blade.~g
salat|sprød salat|grønt|friskhed sprød|250|salat|spidskål~0.8~Snit den helt fint.;agurk~1~Giver den samme sprøde friskhed.;rucola~0.6~Mere pebret.
kylling, hel|hel kylling|kød|protein umami|1400|hel kylling|kyllingeoverlår~0.8~Steg i 40-45 minutter til mindst 75 °C i midten.;kyllingelår~0.8~Steg i 45-50 minutter til mindst 75 °C.;knoldselleri~0.7~Vegetarisk. Bag den hel i 90 minutter.
kyllingeoverlår|kyllingeoverlår uden ben|kød|protein umami||kyllingeoverlår|kyllingebryst~1~Tørrer hurtigere ud. Tag det af ved 75 °C.;fast tofu~1~Pres vandet ud, og steg den gylden.;kikærter~0.9~Dryp dem af, og giv dem 10 minutter.
overlår med skind|kyllingeoverlår med skind og ben|kød|protein umami||kyllingeoverlår|kyllingelår~1.2~Hele lår. Giv dem længere tid, til de er 80 °C ved benet.;kyllingeoverlår~0.8~Uden ben og skind. Hurtigere færdige, men intet sprødt skind.;kyllingebryst~0.8~Intet sprødt skind. Tag det af ved 75 °C.
kyllingelår|kyllingelår|kød|protein umami||kyllingelår|kyllingeoverlår~0.8~Uden ben er de hurtigere færdige.;kyllingebryst~0.8~Kortere tid. 75 °C i midten.;knoldselleri~1~Vegetarisk, bag i tykke skiver.
kyllingebryst|kyllingebryst|kød|protein||kyllingebryst|kyllingeoverlår~1~Mere saftigt og sværere at overstege.;fast tofu~1~Pres og steg gylden.;kalkunbryst~1~Lidt mere tørt.
kyllingeskrog|kyllingeskrog og vinger|kød|umami fylde||kyllingevinger|kyllingelår~0.8~Mere kød, lidt mindre gelatine.;kalvekød med ben~1~Neutral og fyldig. Skal simre i 6 timer.;champignon~0.6~Vegetarisk. Brun dem hårdt og simr 45 minutter.
hakket oksekød|hakket oksekød 8-12 %|kød|protein umami fedt||hakket oksekød|hakket svinekød~1~Mildere og federe. Hæld lidt fedt fra.;linser~0.6~Kogte linser. Rør dem i til sidst.;champignon~1.2~Finhakkede, brun dem hårdt.
hakket svinekød|hakket svine- og kalvekød|kød|protein umami fedt||hakket grisekød|hakket oksekød~1~Kraftigere smag og lidt tørrere. Tilsæt lidt mere væde.;hakket kylling~1~Mildere. 75 °C i midten.;fast tofu~1~Smuldr den, og steg den gylden.
hakket kylling|hakket kylling|kød|protein||hakket kylling|hakket svinekød~1~Federe og mere saftigt.;fast tofu~1~Smuldr den, og steg den hårdt.;champignon~1.2~Finhak og brun dem.
svinekæber|svinekæber|kød|protein umami fylde||svinekæber|oksekæber~1~Kraftigere. Giv 1 time mere.;nakkefilet~1~Skær i store stykker. Lidt federe.;knoldselleri~1~Vegetarisk, i store stykker i 50 minutter.
flæsk|stegeflæsk|kød|protein fedt sprød||stegeflæsk|nakkekotelet~1~Mindre sprød, mere kødfuld.;bacon~0.8~Meget mere salt. Drop saltet.;østershatte~1~Steg dem sprøde i olie.
flæsk i ét stykke|flæsk i ét stykke, med svær|kød|protein fedt||flæsk|nakkefilet~1~Magrere og uden svær. Samme tid.;svinekam med svær~1~Meget magrere. Tag den af ved 65 °C.
bacon|bacon|kød|salt umami fedt||bacon|pancetta~1~Mindre røget.;champignon~1.3~Steg dem hårdt og tilsæt lidt ekstra salt.;kapers~0.2~Salt bid uden fedtet. Tilsæt en spsk olie.
bøf|bøf (entrecote eller filet)|kød|protein umami||oksesteak|nakkekotelet~1~Svinekød. Steg til 65 °C.;kyllingebryst~1~Steg til 75 °C.;portobello~1~Steg i 4 minutter på hver side.
andebryst|andebryst|kød|protein fedt umami||andebryst|bøf~1~Kom fedt på panden, og steg varmere fra start.;kyllingebryst~1~Med skind. Steg til 75 °C.;nakkefilet~1~Steg hel til 65 °C.
laks|laksefilet med skind|fisk|protein fedt||laksefilet|ørred~1~Næsten samme smag. Tyndere, så kortere tid.;torsk~1~Magrere og mere sart. Vend den kun én gang.;fast tofu~1~Pres og steg gylden.
torsk|torskefilet|fisk|protein||torskefilet|kuller~1~Næsten identisk.;laks~1~Federe og kraftigere.;knoldselleri~1.2~Vegetarisk, bag i tykke skiver.
rejer|rå rejer|fisk|protein sødme||rejer|kyllingebryst~1~Tynde strimler, 4 minutter til 75 °C.;fast tofu~1~Steg sprød.;torsk~1~Store tern, kom i til sidst.
fast tofu|fast tofu|kolonial|protein||tofu|kikærter~1~Mere nøddeagtige, og ingen stegeskorpe.;kyllingebryst~1~Skær i tern, og steg til 75 °C.;paneer~1~Holder faconen og er mere salt.
æg|æg|mejeri|protein fylde|58|æg|silketofu~60~Cremet, men uden æggesmag.~g;kikærter~60~Giver protein og fylde.~g;feta~40~Salt og cremet i stedet.~g
smør|smør|mejeri|fedt|||olivenolie~0.8~Mindre rund. Kan ikke brunes.;rapsolie~0.8~Neutral.;ghee~0.8~Tåler højere varme.;plantemargarine~1~Uden mælk. Bruner ikke på samme måde.
fløde|piskefløde|mejeri|fedt fylde|||kokosmælk~1~Sødere og med kokossmag.;cremefraiche~0.8~Syrligere. Rør den i uden for varmen.;flødeost~0.5~Tykkere. Spæd med lidt vand.;madlavningsfløde~1~Lettere. Kog den ikke hårdt.
mælk|sødmælk|mejeri|fylde||sødmælk|havremælk~1~Lidt sødere. Vælg usødet.;fløde~0.5~Spæd med samme mængde vand.;sojamælk~1~Vælg usødet.
cremefraiche|cremefraiche 18 %|mejeri|syre fedt|||græsk yoghurt~1~Friskere og magrere. Må ikke koge.;skyr~1~Magrere og mere syrlig.;fløde~0.8~Tilsæt et par dråber citron.
græsk yoghurt|græsk yoghurt 10 %|mejeri|syre fylde|||skyr~1~Magrere og tykkere. Rør med lidt olie.;cremefraiche~1~Federe og rundere.;kokosyoghurt~1~Sødere. Tilsæt lidt syre.
parmesan|parmesan|mejeri|salt umami fedt|||grana padano~1~Lidt mildere.;pecorino~0.8~Mere salt og skarp.;vesterhavsost~1~Dansk og lidt sødere.;gærflager~0.4~Vegansk umami. Tilsæt salt.
cheddar|lagret cheddar|mejeri|salt umami fedt|||gouda~1~Mildere og smelter fint.;gruyère~1~Mere nøddeagtig.;vesterhavsost~0.9~Mere salt.
gruyère|gruyère|mejeri|salt umami fedt|||comté~1~Næsten samme smag.;emmentaler~1~Mildere.;cheddar~1~Skarpere og mere syrlig.
feta|feta|mejeri|salt syre fedt|||gedeost~1~Mere cremet.;halloumi~1~Steg den. Den smelter ikke.;hytteost~1.2~Mildere. Tilsæt salt.
mel|hvedemel|kolonial|jævner|||majsstivelse~0.5~Rør den ud i koldt vand, og tilsæt til sidst.;rismel~1~Glutenfrit og let.;speltmel~1~Lidt mere nøddeagtig.
rasp|rasp|kolonial|sprød|||panko~1~Mere luftigt og sprødt.;havregryn~1~Blend dem kort.;knuste cornflakes~1~Sødere og meget sprøde.
majsstivelse|majsstivelse|kolonial|jævner|||mel~2~Skal koge 3 minutter, så melsmagen forsvinder.;kartoffelmel~1~Må ikke koge længe.;rismel~2~Mindre blank sauce.
spaghetti|spaghetti|kolonial|fylde||spaghetti|linguine~1~Samme tid eller 1 minut mere.;penne~1~Fanger tykkere sauce.;fuldkornspasta~1~Mere smag og bid.
tagliatelle|tagliatelle|kolonial|fylde||tagliatelle|pappardelle~1~Bredere bånd.;spaghetti~1~Tyndere, men fungerer.;rigatoni~1~Fanger ragù godt.
makaroni|makaroni|kolonial|fylde||makaroni|penne~1~Lidt længere tid.;fusilli~1~Fanger meget sauce.;conchiglie~1~Skaller med sauce i midten.
risottoris|risottoris (arborio eller carnaroli)|kolonial|fylde jævner||risottoris|perlebyg~1~Mere bid. 35 minutter og mere fond.;grødris~1~Mere cremet og mindre bid.;perlespelt~1~Nøddeagtig. Ca. 25 minutter.
ris|jasminris|kolonial|fylde||jasminris|basmatiris~1~Mere luftige og tørre.;bulgur~1~Trækker i kogende vand i 12 minutter.;quinoa~1~15 minutter. Skyl den først.
nudler|ramennudler|kolonial|fylde||nudler|udonnudler~1.2~Tykke og bløde.;risnudler~1~Glutenfri. Udblød, og kog kort.;spaghetti~1~Kog i vand med 1 tsk natron pr. liter for mere bid.
burgerboller|burgerboller|brød|fylde|||briochebrød~1~Sødere.;toastbrød~2~Rist det sprødt i smør.;salat~60~Brug store blade som bolle.~g
tortillas|små tortillas|brød|fylde||tortilla|pitabrød~0.5~Fyld dem i stedet.;salat~40~Brug bladene som skaller.~g;ris~40~Lav en skål i stedet.~g
brød|surdejsbrød|brød|sprød fylde||surdejsbrød|rugbrød~1~Mere syrligt og mættende.;fladbrød~1~Varm på en tør pande.;kartoffel~1.5~Kogte eller ristede ved siden af.
hakkede tomater|hakkede tomater på dåse|kolonial|syre umami||hakkede tomater|tomat~1.4~Lad dem koge 10 minutter ekstra.;passata~1~Glattere sauce.;cherrytomat~1.2~Sødere. Mos dem, når de er bløde.
tomatpuré|tomatpuré|kolonial|umami sødme|||soltørrede tomater~1~Blend eller finhak dem.;ketchup~1.5~Sødere. Drop andet sukker.;miso~0.5~Umami uden tomat.
kokosmælk|kokosmælk|kolonial|fedt sødme fylde|||fløde~0.8~Rundere, uden kokos.;græsk yoghurt~0.7~Rør den i uden for varmen.;cashewcreme~0.8~Nøddeagtig og tyk.
kikærter|kikærter på dåse|kolonial|protein fylde||kikærter|hvide bønner~1~Blødere og mere cremede.;linser~0.9~Falder mere ud.;kidneybønner~1~Mere kødfulde.
kidneybønner|kidneybønner på dåse|kolonial|protein fylde||kidneybønner|sorte bønner~1~Lidt sødere og fastere.;kikærter~1~Mere bid.;linser~0.8~Jævner retten mere.
linser|røde linser|kolonial|protein fylde jævner||røde linser|gule flækærter~1~Skal koge ca. 45 minutter.;grønne linser~1~Holder faconen. 25 minutter.;kikærter~1.5~Fra dåse. Mos en tredjedel.
kyllingefond|kyllingefond|kolonial|umami fylde||hønsefond|grøntsagsfond~1~Lettere. Tilsæt lidt sojasauce.;bouillonvand~1~Mere salt. Vent med at salte.;dashi~1~Asiatisk retning med meget umami.
oksefond|oksefond|kolonial|umami fylde|||kyllingefond~1~Lysere og mildere.;svampebouillon~1~Vegetarisk og dyb.;grøntsagsfond~1~Tilsæt 1 tsk sojasauce.
grøntsagsfond|grøntsagsfond|kolonial|umami|||kyllingefond~1~Fyldigere.;bouillonvand~1~Salt først til sidst.;svampebouillon~1~Mørkere og dybere.
mørk øl|mørk øl|drikke|alkohol bitter sødme||mørk øl|maltøl 0,0 %~1~100 % alkoholfri. Samme maltsmag, lidt sødere.;oksefond~1~100 % alkoholfri. Tilsæt 1 tsk mørk sirup for maltsmagen.;æblejuice~0.7~100 % alkoholfri. Sødere, tilsæt lidt eddike.;druesaft~0.7~100 % alkoholfri. Mørk og sød. Tilsæt lidt eddike.
rødvin|rødvin|drikke|alkohol syre||rødvin|granatæblejuice~0.7~100 % alkoholfri. Tilsæt 1 spsk balsamico pr. 2 dl.;solbærsaft, usødet~0.6~100 % alkoholfri. Mørk frugt og syre.;oksefond~1~100 % alkoholfri. Tilsæt 1 spsk rødvinseddike pr. 2 dl.
hvidvin|hvidvin|drikke|alkohol syre||hvidvin|grøntsagsfond~1~100 % alkoholfri. Tilsæt 1 spsk citronsaft pr. dl.;æblejuice~0.7~100 % alkoholfri. Tilsæt 1 spsk eddike pr. dl.;verjus~0.6~100 % alkoholfri druesyre.
olivenolie|olivenolie|kolonial|fedt aroma|||rapsolie~1~Mere neutral.;smør~1.2~Rundere. Brænder ved høj varme.;avocadoolie~1~Neutral og tåler høj varme.;solsikkeolie~1~Neutral og billig.
rapsolie|neutral olie (raps)|kolonial|fedt||rapsolie|solsikkeolie~1~Fungerer helt ens.;olivenolie~1~Mere smag. Undgå meget høj varme.;jordnøddeolie~1~Tåler høj varme. Allergen.
sesamolie|ristet sesamolie|kolonial|aroma fedt|||ristede sesamfrø~1.5~Drys på til sidst.;tahin~0.7~Mere cremet.;valnøddeolie~1~Anden nød, samme varme.
hvidvinseddike|hvidvinseddike|kolonial|syre|||æblecidereddike~1~Lidt sødere og rundere.;citron~0.4~Friskere syre.~stk;riseddike~1.2~Mildere.
æblecidereddike|æblecidereddike|kolonial|syre|||hvidvinseddike~1~Skarpere.;citron~0.4~Friskere syre.~stk;riseddike~1.2~Mildere.
rødvinseddike|rødvinseddike|kolonial|syre|||balsamico~1.2~Sødere. Skru ned for sukkeret.;æblecidereddike~1~Lysere og rundere.;hvidvinseddike~1~Skarpere.
balsamico|balsamico|kolonial|syre sødme|||rødvinseddike~0.7~Tilsæt lidt honning.;granatæblesirup~0.7~Frugtig og syrlig.;æblecidereddike~0.7~Tilsæt lidt brun farin.
riseddike|riseddike|kolonial|syre|||æblecidereddike~0.8~Lidt skarpere.;lime~0.5~Friskere.~stk;hvidvinseddike~0.7~Skarpere. Tilsæt lidt sukker.
sojasauce|sojasauce|kolonial|salt umami|||tamari~1~Glutenfri og rundere.;fiskesauce~0.6~Mere salt, og den smager af fisk.;miso~0.7~Rør den ud i lidt vand.
fiskesauce|fiskesauce|kolonial|salt umami|||sojasauce~1.3~Mørkere og uden smag af fisk.;ansjos~3~Mos dem helt ud.~stk;tamari~1.3~Rundere.
østerssauce|østerssauce|kolonial|umami sødme salt|||hoisinsauce~0.8~Sødere.;sojasauce~0.7~Tilsæt en knivspids sukker.;svampesauce~1~Vegetarisk udgave.
miso|lys miso|kolonial|umami salt|||sojasauce~1~Mere flydende og mere salt.;tahin~1~Cremet uden salt. Tilsæt soja.;gochujang~0.8~Stærk og sød.;fiskesauce~0.5~Rent salt og umami. Bliver tyndere.;gærekstrakt~0.4~Meget koncentreret.
gochujang|gochujang|kolonial|stærk umami sødme|||sriracha~0.8~Tyndere og mere syrlig.;harissa~0.8~Mere røget krydderi.;miso~0.8~Uden styrke. Tilsæt chili.
doubanjiang|chilibønnepasta (doubanjiang)|kolonial|stærk umami salt|||gochujang~1~Sødere. Drop sukkeret.;miso~0.8~Tilsæt chiliflager.;sambal oelek~0.8~Tilsæt lidt sojasauce.
rød karrypasta|rød karrypasta|kolonial|stærk aroma||karrypasta|gul karrypasta~1~Mildere.;grøn karrypasta~1~Friskere og ofte stærkere.;harissa~0.7~Anden retning. Tilsæt lime og ingefær.
tahin|tahin|kolonial|fedt bitter|||peanutbutter~0.9~Sødere og tydelig smag. Allergen.;græsk yoghurt~1~Lettere og mere syrlig.;cashewsmør~1~Mildere og sødere.
sennep|dijonsennep|kolonial|stærk syre|||grov sennep~1.2~Mildere med mere bid.;wasabi~0.3~Skarp på en anden måde.;peberrod~0.7~Renere styrke. Emulgerer ikke.
honning|honning|kolonial|sødme|||ahornsirup~1~Mindre blomsteragtig.;sukker~0.8~Rør, til det er opløst.;lys sirup~1~Neutral sødme.
sukker|sukker|kolonial|sødme|||honning~1.2~Mere aroma.;brun farin~1~Karamelsmag.;ahornsirup~1.2~Rundere.;sirup, mørk~1.2~Mørkere og maltet.
kapers|kapers|kolonial|salt syre|||grønne oliven~15~Hak dem fint.~g;cornichoner~15~Mere syre og bid.~g;ansjos~2~Mere umami.~stk
ansjos|ansjoser|kolonial|salt umami|||fiskesauce~0.5~Samme dybde i flydende form.~tsk;kapers~1~Salt og syre uden fisk.~tsk;miso~0.5~Vegetarisk umami.~tsk
pinjekerner|pinjekerner|kolonial|fedt sprød|||mandler~1~Hak dem groft.;solsikkekerner~1~Billigt og godt. Rist dem.;cashewnødder~1~Mere cremet.
salt|fint salt|krydderi|salt|||sojasauce~3~Farver retten.;flagesalt~1.7~Fylder mere, derfor større mål.;miso~3~Umami oveni.;groft salt~1.2~Fylder lidt mere. Knus det let.
peber|sort peber|krydderi|stærk aroma||peber|hvid peber~0.7~Skarpere og mere jordet.;chiliflager~0.4~Mere direkte styrke.;szechuanpeber~0.8~Prikker på tungen.
chiliflager|chiliflager|krydderi|stærk|||chili~1~Friskere. Steg med fra start.~stk;cayennepeber~0.4~Meget stærkere.;røget paprika~1~Røg i stedet for styrke.;paprika~1~Mild og sød, næsten uden styrke.;sriracha~2~Flydende og let sød. Smag til undervejs.
paprika|sød paprika|krydderi|aroma sødme||paprika|røget paprika~0.7~Tydelig røgsmag.;ancho chili~1~Frugtig og mild.;tomatpuré~2~Farve og sødme.;cayennepeber~0.1~Meget stærkere. Kun et nip, og det giver ingen farve.
røget paprika|røget paprika|krydderi|aroma||paprika|paprika~1.2~Uden røgsmag.;chipotle~0.5~Røget og stærk.;spidskommen~0.7~Jordet i stedet for røget.;stødt koriander~0.8~Varm og citrusagtig i stedet for røget.;cayennepeber~0.1~Kun styrken. Brug meget lidt.
spidskommen|stødt spidskommen|krydderi|aroma|||stødt koriander~1~Lettere og mere citrus.;garam masala~0.8~Varmere blanding.;røget paprika~0.8~Røget dybde.;karry~0.7~Mildere og mere sammensat.;kommen, hel~0.5~Skarpere og mere nordisk.
stødt koriander|stødt koriander|krydderi|aroma|||spidskommen~0.7~Mere jordet.;garam masala~0.8~Varmere.;fennikelfrø~0.8~Sødere, let anis.;karry~0.5~Mere samlet smag.;kardemomme~0.3~Mere blomsteragtig.
gurkemeje|gurkemeje|krydderi|aroma bitter|||karry~1~Mere sammensat.;safran~0.1~Finere og dyrere.;paprika~0.7~Farve uden jordet smag.;stødt ingefær~0.7~Varme og krydring, men ingen farve.;stødt koriander~1~Rund og mild.
garam masala|garam masala|krydderi|aroma|||karry~1~Mere gurkemeje.;spidskommen~0.8~Tilsæt en knivspids kanel.;allehånde~0.4~Varm og sød.
karry|karry|krydderi|aroma|||garam masala~0.8~Varmere, uden gul farve.;spidskommen~0.7~Tilsæt lidt gurkemeje.;rød karrypasta~1.5~Friskere og stærkere.
kanel|kanel|krydderi|aroma sødme|||allehånde~0.5~Mere krydret.;kardemomme~0.6~Mere blomsteragtig.;muskatnød~0.4~Varm og rund.
muskatnød|muskatnød|krydderi|aroma|||allehånde~0.8~Mere nellike.;hvid peber~0.8~Skarpere.;kanel~0.5~Sødere.
oregano|tørret oregano|krydderi|aroma|||tørret timian~1~Mere jordet.;merian~1.2~Mildere og sødere.;basilikum~8~Frisk, i til sidst.~g
tørret timian|tørret timian|krydderi|aroma|||timian~3~Frisk.~g;oregano~1~Mere middelhav.;rosmarin~2~Frisk og kraftig.~g
tørgær|tørgær|kolonial|fylde|||frisk gær~10~Smuldr den i vandet.~g;surdej~50~Drop lidt vand og mel, og hæv længere.~g;instantgær~1~Bland direkte i melet.
chokolade|mørk chokolade 70 %|kolonial|bitter fedt|||mælkechokolade~1.1~Sødere. Halvér sukkeret.;hvid chokolade~1~Meget sød og blød.;kakaopulver~0.6~Tilsæt lidt smør.
vaniljesukker|vaniljesukker|kolonial|aroma sødme|||tonkabønne~0.1~Meget kraftig. Riv en anelse.;kardemomme~0.3~Ny, varm retning.;citronskal~1~Frisk i stedet.
makroner|makroner|kolonial|sprød sødme|||havregryn~1~Rist dem med smør og sukker.;mandler~0.7~Rist og hak dem.;knuste digestivekiks~1~Mere smuldret og sød.
havregryn|havregryn|kolonial|fylde||havregryn|speltflager~1~Lidt mere bid.;rugflager~1~Kraftigere smag. Giv dem 3 minutter mere.;boghvedeflager~1~Glutenfri og nøddeagtig.
hasselnødder|hasselnødder|kolonial|fedt sprød|||mandler~1~Mildere.;valnødder~1~Lidt bitre.;græskarkerner~1~Uden nødder.;pekannødder~1~Federe og mere karamel.;cashewnødder~1~Mildere og blødere.
mandler|mandler|kolonial|fedt sprød||mandler|hasselnødder~1~Mere aroma.;cashewnødder~1~Blødere og sødere.;græskarkerner~1~Uden nødder.;pekannødder~1~Federe og mere karamel.;solsikkekerner~1~Uden nødder. Rist dem godt.
valnødder|valnødder|kolonial|fedt sprød bitter||valnødder|pekannødder~1~Sødere.;hasselnødder~1~Mere rund smag.;mørk chokolade, hakket~1~Uden nødder.
jordnødder|jordnødder|kolonial|fedt sprød salt||peanuts|cashewnødder~1~Sødere.;ristede sesamfrø~0.5~Uden nødder.;sprøde løg~0.6~Salt og sprødt.
solsikkekerner|solsikkekerner|kolonial|fedt sprød|||græskarkerner~1~Større bid.;sesamfrø~0.7~Finere.;hørfrø~0.7~Mere jordet.;valnødder~1~Groft hakkede.
tørret frugt|tørret frugt|kolonial|sødme|||rosiner~1~Sødere.;tranebær, tørrede~1~Mere syre.;abrikoser, tørrede~1~Hak dem småt.
bær|bær (friske eller frost)|frost|syre sødme friskhed||jordbær|æble~1~Skær det småt.;banan~1~Sødere, uden syre.;appelsin~1~Skåret i fileter.
banan|modne bananer|grønt|sødme fylde|120|bananer|æblemos~0.7~Mere syrlig og lettere.;græskarpuré~0.8~Tilsæt lidt mere sukker.;dadelpuré~0.6~Meget sød. Halvér sukkeret.
ahornsirup|ahornsirup|kolonial|sødme||sirup|honning~1~Mere blomsteragtig.;lys sirup~1~Mere neutral.;æblesirup~1~Syrligere.
kærnemælk|kærnemælk|mejeri|syre||kærnemælk|tykmælk~1~Spæd med lidt mælk.;mælk~0.95~Tilsæt 1 spsk citronsaft pr. 2,5 dl, og vent 5 minutter.;skyr~0.6~Spæd med mælk, til det er flydende.
bagepulver|bagepulver|kolonial|jævner|||natron~0.33~Kræver syre i dejen.;tørgær~1~Skal hæve i en time.;hjortetaksalt~0.7~Kun til flade ting.;selvhævende mel~10~Erstat en del af melet.
brun farin|brun farin|kolonial|sødme|||sukker~1~Mindre karamelsmag.;muscovadosukker~1~Mørkere og dybere.;honning~0.8~Skru lidt ned for andet væske.;ahornsirup~1~Rundere, let røget.;sirup, mørk~1~Mørk og maltet.
mayonnaise|mayonnaise|kolonial|fedt||mayonnaise|græsk yoghurt~1~Lettere og syrligere.;cremefraiche~1~Rør med lidt sennep.;hummus~1~Tungere og nøddeagtig.
kakao|kakao|kolonial|bitter|||carobpulver~1~Sødere og uden bitterhed.;mørk chokolade, revet~2~Mere fedt og sødme.;kanel~0.3~En anden, varm retning.
dadler|bløde dadler|kolonial|sødme fylde||dadler|figner, tørrede~1~Mere kerner og bid.;abrikoser, tørrede~1~Syrligere.;rosiner~1~Udblød dem i 10 minutter.
popcornkerner|popcornkerner|kolonial|sprød||popcorn|mandler~1.5~Rist dem i ovnen i stedet.;kikærter~3~Bag dem sprøde i ovnen i stedet.
blomkål|blomkål|grønt|fylde|600|blomkål|broccoli~1~Kortere tid, ca. 18 minutter.;spidskål~1~I tykke skiver.;knoldselleri~1~I tern. Giv 10 minutter mere.
granatæblekerner|granatæblekerner|grønt|syre sprød sødme||granatæble|tranebær, tørrede~0.6~Sejere og sødere.;rødløg~0.6~Syltet, for farve og syre.;vindruer~1~Halveret, mere saft.
peanutbutter|peanutbutter|kolonial|fedt fylde||peanutbutter|tahin~1~Uden nødder. Lidt mere bitter.;mandelsmør~1~Mildere.;cashewsmør~1~Sødere.
grønne linser|grønne linser|kolonial|protein fylde||linser|belugalinser~1~Holder faconen perfekt.;kikærter~2~Fra dåse, klar med det samme.;perlebyg~1~Ca. 30 minutter.
sorte bønner|sorte bønner på dåse|kolonial|protein fylde||sorte bønner|kidneybønner~1~Lidt melede.;kikærter~1~Mere bid.;grønne linser~0.4~Kog dem først.
majs|majs (frost eller dåse)|frost|sødme sprød||majs|ærter~1~Kortere tid.;edamamebønner~1~Mere protein.;rød peberfrugt~1~Steg den hårdt.
mozzarella|mozzarella|mejeri|fedt||mozzarella|burrata~1~Kom den på efter bagning.;gouda~0.7~Mere smag, mere fedt.;feta~0.6~Mere salt, smelter ikke.
sesamfrø|sesamfrø|kolonial|sprød|||hampefrø~1~Blødere.;hakkede jordnødder~1~Mere fedt og bid.;græskarkerner~1~Hak dem.
rugbrød|rugbrød|brød|fylde syre||rugbrød|brød~1~Rist det, så det holder.;knækbrød~0.4~Pak det for sig.;salat~0.5~Brug bladene som skaller.
hytteost|hytteost|mejeri|protein|||skyr~1~Mere syrlig.;ricotta~1~Mere cremet.;feta~0.6~Mere salt.
halloumi|halloumi|mejeri|salt protein|||feta~1~Smelter ikke, men smuldrer.;fast tofu~1~Tilsæt salt.;paneer~1~Mildere.
kikærtemel|kikærtemel|kolonial|fylde protein|||mel~1~Mere neutral.;linsemel~1~Meget tæt på.;majsmel~1~Sødere.
natron|natron|kolonial|jævner|||bagepulver~3~Mildere virkning.
vand|vand|hane|||
is|isterninger|frost|||
`);
/* Erstatninger, som ikke selv har en linje ovenfor, får en gættet afdeling, så de lander rigtigt på indkøbslisten */
window.ingOf = (id) => ING[id] || { id, n: id, a: AFD_EKSTRA[id] || 'kolonial', r: ROL_EKSTRA[id] || [], pc: 0, q: id.split(',')[0].replace(/ \d.*$/, ''), subs: [] };
window.AFD_EKSTRA = {}; window.ROL_EKSTRA = {};
[['grønt', 'ramsløg græskar persillerod fennikel jordskok østershatte shiitake radise rucola savojkål hvidkål kinakål blomkål sukkerærter asparges citrongræs galangal klementin blodappelsin pære kvæde rabarber kørvel fennikeltop salvie portobello'],
 ['kød', 'kalkunbryst oksekæber nakkefilet nakkekotelet pancetta'], ['fisk', 'ørred kuller'],
 ['mejeri', 'ghee flødeost madlavningsfløde havremælk sojamælk skyr kokosyoghurt pecorino vesterhavsost gouda comté emmentaler gedeost halloumi hytteost paneer'],
 ['krydderi', 'løgpulver kardemomme allehånde merian enebær chipotle safran cayennepeber fennikelfrø szechuanpeber flagesalt'],
 ['brød', 'briochebrød toastbrød pitabrød rugbrød fladbrød'], ['frost', 'majs edamamebønner']]
  .forEach(([a, s]) => s.split(' ').forEach(x => AFD_EKSTRA[x] = a));
Object.assign(AFD_EKSTRA, { 'grana padano': 'mejeri', 'hvid peber': 'krydderi', 'stødt ingefær': 'krydderi', 'tørret persille': 'krydderi', 'ancho chili': 'krydderi', 'kalvekød med ben': 'kød', 'frisk gær': 'mejeri' });
[['syre', 'riseddike tamarindpasta verjus skyr rabarber kokosyoghurt cornichoner granatæblesirup granatæblejuice'], ['fedt', 'ghee solsikkeolie avocadoolie jordnøddeolie valnøddeolie flødeost madlavningsfløde cashewcreme cashewsmør pancetta'],
 ['umami', 'shiitake tamari dashi svampebouillon bouillonvand gærflager pecorino comté vesterhavsost portobello østershatte ansjos'], ['salt', 'tamari pecorino vesterhavsost flagesalt halloumi oliven'],
 ['stærk', 'sriracha harissa cayennepeber peberrod wasabi chipotle'], ['sprød', 'panko radise hvidkål fennikel sukkerærter'], ['friskhed', 'kørvel ramsløg rucola radise fennikel citrongræs'], ['sødme', 'ahornsirup græskar æblejuice ketchup hoisinsauce'],
 ['protein', 'ørred kuller nakkefilet nakkekotelet oksekæber kalkunbryst paneer silketofu'], ['fylde', 'perlebyg bulgur quinoa græskar persillerod jordskok']]
  .forEach(([r, s]) => s.split(' ').forEach(x => (ROL_EKSTRA[x] = ROL_EKSTRA[x] || []).push(r)));
window.AFD = [['grønt', 'Frugt og grønt'], ['kød', 'Kød'], ['fisk', 'Fisk'], ['mejeri', 'Mejeri og æg'], ['brød', 'Brød'], ['kolonial', 'Kolonial'], ['krydderi', 'Krydderier'], ['frost', 'Frost'], ['drikke', 'Drikke'], ['andet', 'Andet']];
