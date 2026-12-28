/* Årstider. SAESON: måneder hvor den danske vare er god (friland, væksthus eller godt lager).
   Varer uden linje er lige gode hele året (kolonial, frost, champignon, opdrættet laks ...). */
laesIng(`
ramsløg|ramsløg|grønt|aroma friskhed|||purløg~1~Mildere. Tilsæt et halvt fed hvidløg.;spinat~1~Farven er den samme. Tilsæt et fed hvidløg.;persille~1~Friskere, uden løgsmagen.
majskolber|friske majskolber|grønt|sødme|250|majs|majs~0.6~Fra frost. Svits dem hårdt på panden i stedet for grillen.;squash~1~I tykke skiver. Mindre sød.;broccoli~1~I store buketter.
makrel|makrelfilet|fisk|protein fedt|100|makrel|laks~1~Mildere. Giv den 2 minutter mere.;rødspætte~1~Mager. Brug lidt mere smør.;halloumi~0.8~Grøn udgave. Salt mindre.
skovsvampe|blandede svampe|grønt|umami||svampe|champignon~1~Mildere. Steg dem ekstra mørke.;østershatte~1~Riv dem i strimler.;portobello~1~Kødfulde. Skær dem i tykke skiver.
blommer|blommer|grønt|syre sødme|45|blommer|æble~1~I tynde både. Giv dem 5 minutter mere.;pære~1~Sødere. Tilsæt lidt citron.;kirsebær~1~Fra frost. Lad dem dryppe af.
pære|pærer|grønt|sødme|150|pære|æble~1~Mere syre og bid.;blommer~1~Syrligere. Kortere tid.;kvæde~0.8~Skal koges mør først.
blåskimmelost|blåskimmelost|mejeri|salt umami fedt||blåskimmel|feta~1~Friskere og mere salt.;gedeost~1~Cremet og syrlig.;gruyère~1~Mild og nøddeagtig.
peberrod|frisk peberrod|grønt|stærk|||sennep~0.3~Brug den skarpe slags. Smag dig frem.;wasabi~0.1~Meget stærk. Start med en ært.;radise~1.5~Fint revet, meget mildere.
gule ærter|gule, flækkede ærter|kolonial|protein fylde||gule ærter|linser~1~Røde linser. De er færdige på 25 minutter.;grønne flækærter~1~Samme tid, mere jordet smag.
jordskok|jordskokker|grønt|sødme|60|jordskok|knoldselleri~1~Mere selleri, mindre nød.;pastinak~1~Sødere.;kartoffel~1~Mildere. Slut med lidt ristet hasselnød.
kalveskank|kalveskank i skiver|kød|protein|350|kalveskank|oksebov~0.8~I store stykker. Samme tid.;svinekæber~0.7~Færdige en halv time før.;svampe~1~Grøn udgave. Kun 40 minutter.
fennikel|fennikel|grønt|friskhed sprød|250|fennikel|selleri~1~Bladselleri i tynde skiver, uden anis.;spidskål~1~Fint snittet, mildere.;æble~0.8~Sødere og lige så sprød.
medister|medisterpølse|kød|protein fedt||medister|røget pølse~0.8~Skal kun varmes og brunes.;frikadellefars~1~Form den til aflange boller.;vegetariske pølser~1~Skal kun steges igennem.
hvidkål|hvidkål|grønt|sprød sødme|1200|hvidkål|spidskål~1~Bliver hurtigere mør.;savojkål~1~Mere smag.;grønkål~0.8~Mørkere og kraftigere.
hindbær|friske hindbær|grønt|syre sødme||hindbær|bær~1~Fra frost: kog dem i 1 minut, og køl dem.;jordbær~1~Sødere. Skær dem i halve.;blåbær~1~Mindre syre. Tilsæt lidt citron.
digestivekiks|digestivekiks|kolonial|sprød sødme||digestivekiks|kammerjunkere~1~Lidt sødere. Knus dem fint.;havregryn~1~Ristet gyldne i smør og farin først.;makroner~0.9~Sødere. Skær sukkeret i bunden fra.
birkes|blå birkes|kolonial|sprød|||sesamfrø~1~Mildere og mere nøddeagtig.;hørfrø~1~Samme knas, men mildere smag.;solsikkekerner~1~Hak dem først.
svesker|svesker|kolonial|sødme syre|||dadler~0.8~Sødere og mindre syrlige.;abrikoser, tørrede~1~Lysere og mere syrlige.;rosiner~0.8~Mindre og sødere.
rosiner|rosiner|kolonial|sødme|||tørret frugt~1~Hak den fint.;tranebær, tørrede~1~Mere syre.;dadler~1~Hakkede. Sødere.
nelliker|hele nelliker|krydderi|aroma|||allehånde~1~Hele korn. Mildere.;stjerneanis~0.3~Lakridsagtig. Én er nok.;kanelstang~0.3~Varm og sød. Brug en lille stang.;muskatnød~0.3~Varm og krydret. Riv lidt ad gangen.
danskvand|danskvand|drikke|friskhed|||tonicvand~1~Bitter og sødere. Skru ned for sukkeret.;ginger ale~1~Sødere. Skru ned for sukkeret.
druesaft|mørk druesaft|drikke|sødme syre||druesaft|æblejuice~1~Lysere og friskere.;solbærsaft~0.6~Færdigblandet, kraftigere syre.;alkoholfri rødvin~1~Vælg en på 0,0 %. Mere bitterhed.
stødt ingefær|stødt ingefær|krydderi|stærk aroma|||ingefær~3~Frisk og fintrevet.;kardemomme~0.7~Mere blomsteragtig.;allehånde~0.7~Varm og nellikeagtig.
blomkålsris|blomkålsris|frost|friskhed|||ris~0.5~Kogte.;bulgur~0.4~Kogt.
`);
Object.assign(AFD_EKSTRA, { østershatte: 'grønt', portobello: 'grønt', kvæde: 'grønt', gedeost: 'mejeri', wasabi: 'kolonial', 'grønne flækærter': 'kolonial', svampe: 'grønt', savojkål: 'grønt', frikadellefars: 'kød', 'vegetariske pølser': 'kød', blåbær: 'grønt', 'tranebær, tørrede': 'kolonial', allehånde: 'krydderi', tonicvand: 'drikke', 'ginger ale': 'drikke', solbærsaft: 'drikke', 'alkoholfri rødvin': 'drikke',
  ricotta: 'mejeri', burrata: 'mejeri', ising: 'fisk', svinebov: 'kød', chorizo: 'kød', ananas: 'grønt', hummus: 'kolonial', silketofu: 'kolonial' });
const TIL = (a, b) => { const u = []; for (let m = a; ; m = m % 12 + 1) { u.push(m); if (m === b) return u; } };
window.SAESON = {
  porre: TIL(8, 4), gulerod: TIL(6, 4), pastinak: TIL(9, 3), knoldselleri: TIL(9, 3), selleri: TIL(7, 11), kartoffel: TIL(6, 4), 'rød peberfrugt': TIL(7, 10), squash: TIL(7, 10), aubergine: TIL(7, 10),
  tomat: TIL(6, 10), cherrytomat: TIL(6, 10), agurk: TIL(4, 10), spinat: TIL(4, 10), grønkål: TIL(10, 3), spidskål: TIL(6, 11), broccoli: TIL(6, 11), blomkål: TIL(6, 11), 'grønne bønner': TIL(7, 9), forårsløg: TIL(5, 10),
  æble: TIL(8, 3), pære: TIL(8, 12), blommer: TIL(8, 10), jordbær: TIL(5, 7), hindbær: TIL(7, 9), rabarber: TIL(4, 6), asparges: TIL(4, 6), ramsløg: TIL(3, 5), radise: TIL(4, 10), salat: TIL(5, 10), romainesalat: TIL(5, 10), rucola: TIL(5, 10),
  græskar: TIL(9, 12), rødkål: TIL(9, 3), rosenkål: TIL(10, 2), hvidkål: TIL(7, 4), rødbede: TIL(7, 3), jordskok: TIL(10, 4), fennikel: TIL(7, 10), majskolber: TIL(8, 10), skovsvampe: TIL(8, 11), peberrod: TIL(9, 4),
  persille: TIL(5, 11), dild: TIL(5, 10), purløg: TIL(4, 10), basilikum: TIL(6, 9), kørvel: TIL(5, 9), mynte: TIL(5, 9), koriander: TIL(6, 9), salvie: TIL(5, 11),
  torsk: TIL(9, 4), rødspætte: TIL(3, 11), makrel: TIL(6, 11), appelsin: TIL(11, 4), granatæblekerner: TIL(10, 1), løg: TIL(8, 5), rødløg: TIL(8, 5), skalotteløg: TIL(8, 4), hvidløg: TIL(7, 3)
};
/* Importeret: varen er i sæson der, hvor den dyrkes */
window.IMPORT = ['appelsin', 'granatæblekerner'];
/* Retter, hvor retternes væsen (tung, kold, højtid) vejer tungere end råvarerne */
window.RETSAESON = {};
const SR = (sa, ids) => ids.split(' ').forEach(i => RETSAESON[i] = sa);
SR('efterår vinter', 'svinekaeber loegsuppe bourguignon moussaka and flaeskesteg braendende biksemad aeblekage roedkaal brunede rosenkaal karbonader hoensesuppe graeskarsuppe gulerodssuppe risotto floedekartofler shepherds aebletaerte millionboef aebleflaesk kartoffelsuppe minestrone havregroed ceci');
SR('vinter', 'risengroed risalamande');
SR('forår sommer', 'roedspaette koldskaal nicoise tarteletter pannacotta tzatziki salsaverde remoulade');
SR('sommer', 'gazpacho ratatouille tomatsalat norma boenner caesar pavlova is tabbouleh pesto');
SR('sommer efterår', 'babaganoush muhammara tacos fisketacos');
SR('efterår vinter forår', 'heltkylling quiche torsk mos glaserede svinekaeber graeskkylling lasagne chili bolognese');
SR('forår sommer efterår', 'smashagurk coleslaw forrolls poke laks blomkaal');
SR('alle', 'frikadeller tortilla ovnkartofler pommes hakkeboef roeraeg omelet pizza krapow roedkarry teriyaki stegteris padthai bibimbap dal chana aloogobi butterchicken palak mapo ramen shakshuka hummus falafel shawarma syltedeloeg tomatsauce boef smash bananbroed koefte paella guacamole aeggesalat karrykylling tunsalat kyllingwrap bollerikarry tagine tomkha yakiudon katsu biryani banhmi enchiladas burritomorgen fiskefrikadeller moerbradgryde gnocchi jambalaya kungpao pho gyoza nudelsalat syltedeagurker groentfond kyllingefondop flaesk linsesalat pastasalat overnight chia pandekager pulledpork larb aeggemuffins burritobowl vinaigrette urteolie chimichurri');
window.AARSTID = {
  vinter: { navn: 'Vinter', mdr: 'december til februar', farve: '#2f5fd0', kort: 'Rodfrugter, kål og lange gryder',
    tekst: 'Kulden gør grønkål og rosenkål sødere, og rodfrugterne kommer fra lager. Nu er det tid til braisering, supper og citrus, der skærer igennem det tunge.',
    smag: 'Tænk syre. Vintermad er fed og sød, og næsten altid er det en skvæt eddike, citron eller syltet grønt, der mangler.',
    traen: ['Braisering og simren', 'Fond og kraft', 'Ristede rodfrugter ved høj varme'], mod: ['braisering', 'fond', 'stegetid'],
    gem: ['Kog fond af skrog og ben, og frys den i små portioner.', 'Salt citroner i glas. De er klar til foråret.', 'Bag rugbrød i dobbelt portion, og frys i skiver.'],
    drik: ['Alkoholfri gløgg', 'Varm æblemost med kanel', 'Kraftig sort te', 'Alkoholfri stout 0,0 %'], hoej: 'Jul, nytår og fastelavn: flæskesteg, risalamande og nytårstorsk.' },
  forår: { navn: 'Forår', mdr: 'marts til maj', farve: '#2e9e4f', kort: 'Ramsløg, rabarber og de første asparges',
    tekst: 'Marts lever stadig af lageret. Fra april kommer ramsløg, radiser, spinat og rabarber, og i maj de danske asparges og de første jordbær.',
    smag: 'Kort tid og lav salt. De nye grøntsager smager af sig selv, så smør, citron og lidt salt er ofte nok.',
    traen: ['Blanchering, så det grønne forbliver grønt', 'Hollandaise og andre smørsaucer', 'Skånsom fisk'], mod: ['groent', 'saucer', 'fisk'],
    gem: ['Lav ramsløgspesto, og frys den i isterningbakke.', 'Kog rabarbersaft, og frys den i små portioner.', 'Frys rabarber i stykker til sommerens kager.'],
    drik: ['Rabarberlemonade', 'Grøn te, kold', 'Danskvand med agurk', 'Alkoholfri mousserende 0,0 %'], hoej: 'Påske: lam, æg og sprøde salater.' },
  sommer: { navn: 'Sommer', mdr: 'juni til august', farve: '#e5383b', kort: 'Tomater, nye kartofler og bær',
    tekst: 'Alt er friskest nu. Nye kartofler og jordbær i juni, ærter og hindbær i juli, tomater, squash og majs i august.',
    smag: 'Rør så lidt som muligt ved råvarerne. Salt tomaterne 15 minutter før, og server dem aldrig kolde.',
    traen: ['Grill med to varmezoner', 'Dressinger og emulsioner', 'Salat som hel ret'], mod: ['vinaigrette', 'smag', 'syltning'],
    gem: ['Kog tomatsauce af overmodne tomater, og frys den.', 'Sylt agurker og rødløg.', 'Frys bær fladt på en bakke, før de kommer i pose.'],
    drik: ['Jordbærlemonade med basilikum', 'Hyldeblomst og danskvand', 'Kold te af hyben og hibiscus', 'Alkoholfri hvedeøl 0,0 %'], hoej: 'Sankthans og grillaftener: majs, makrel og nye kartofler.' },
  efterår: { navn: 'Efterår', mdr: 'september til november', farve: '#d9730d', kort: 'Æbler, kål og græskar',
    tekst: 'Den rigeste tid. September har stadig sommerens grønt, og samtidig kommer æbler, pærer, blommer og græskar.',
    smag: 'Rist og brun. Græskar, rodfrugter og æbler får dybde af høj varme, brunet smør og et stænk syre.',
    traen: ['Bruning og stegeskorpe', 'Brunet smør', 'Surt mod sødt'], mod: ['bruning', 'pandesauce', 'smagstraening'],
    gem: ['Kog æblemos, og frys den i små portioner.', 'Bag blommer til kompot, og frys den.', 'Rist græskarkerner med salt.'],
    drik: ['Koldpresset æblemost', 'Æblemost med ingefær og bobler', 'Kold rooibos med appelsinskal', 'Tranebær og danskvand'], hoej: 'Mortensaften: and, rødkål og brunede kartofler.' }
};
