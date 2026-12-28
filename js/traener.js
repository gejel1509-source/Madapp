/* Træneren: 12 blokke à 4 pas, ét pas om ugen. Hvert fjerde pas er en prøve.
   Pas: [titel, ret, niveau, modul, ordre, [[krav, hvis nej], ×3], når det er bestået]. Kravene skal kunne ses, måles eller smages */
window.BLOKKE = [
['Kniv, salt og varme', 'Uden dem er resten ligegyldigt.', [
  ['Skær ens', 'minestrone', 0, 'kniv', 'Alt grønt i tern på 1 cm. Ikke cirka. Er ternene forskellige, er de små blevet til mos, mens de store stadig er hårde. Tag den tid, det tager. Farten kommer af sig selv.', [
    ['Læg ti tern på række. De er lige store.', 'Skær først plader, så stave, så tern. Øv det på én gulerod i morgen, før du laver suppen igen.'],
    ['Fingerspidserne var foldet ind hele vejen.', 'Knoerne styrer bladet. Strakte fingre bliver skåret. Sæt farten ned, til det sidder.'],
    ['Alt det grønne var mørt på samme tid.', 'Enten var ternene ikke ens, eller også kom alt i på én gang. Det hårde først, det bløde sidst.']], 'Ens tern. Nu kan man regne med dig.'],
  ['Smag, før du serverer', 'kartoffelsuppe', 0, 'smag', 'Salt suppen ad tre gange, og smag hver gang. Kom så citron i dråbevis, til smagen vågner. De fleste salter én gang, til sidst, i blinde. Det er at gætte.', [
    ['Du smagte mindst fem gange undervejs.', 'Læg en ske ved gryden, og brug den. En kok, der ikke smager, laver mad med bind for øjnene.'],
    ['Du saltede ad tre gange.', 'Salt kan kommes i, men ikke tages op igen. Lidt, smag, lidt mere.'],
    ['Du kan sige, hvad citronen gjorde.', 'Hæld to skåle op. Citron i den ene. Smag dem efter hinanden, til du kan sige forskellen højt.']], 'Du smager i stedet for at håbe. Det er halvdelen af faget.'],
  ['Styr varmen', 'roeraeg', 1, 'varme', 'Æg afslører alt. For meget varme, og du har gummi. Rør hele tiden, og tag panden af, før æggene ser færdige ud. Eftervarmen gør resten.', [
    ['Æggene er cremede uden tørre klumper.', 'Varmen var for høj, eller du gik fra panden. Skru to trin ned, og bliv stående.'],
    ['Du tog dem af varmen, før de så færdige ud.', 'Ser de færdige ud på panden, er de for meget på tallerkenen.'],
    ['Smørret er brunt og dufter af nødder.', 'Sort smør smager bittert. Smid det ud, og begynd igen. Hav en kold skål klar, som du kan hælde det over i.']], 'Rolig hånd og rigtig varme. Godt.'],
  ['Prøve: bøf til tiden', 'boef', 0, 'stegetid', 'Bøf, kartofler, porrer og sauce. Alt varmt samtidig. Dup kødet tørt, og vend det hvert minut. Termometeret bestemmer. Ikke uret, og ikke dig.', [
    ['Kødet er 56-58 °C i midten, når det har hvilet.', 'Tag det af ved 52-53 °C, og lad det hvile. Mål midt i den tykkeste del, ikke ved kanten.'],
    ['Skorpen er mørkebrun over det hele.', 'Panden var ikke varm nok, eller kødet var vådt. Dup det tørt, og vent på panden.'],
    ['Kartofler, porrer og sauce var varme, da kødet var hvilet.', 'Åbn tidslinjen, før du tænder. Planen er skrevet for dig. Følg den.']], 'Fire ting, én tid. Første blok er din.']]],
['Æg og smør', 'Billige råvarer. Dyre fejl.', [
  ['Omelet uden farve', 'omelet', 1, 'aeg', 'Bleg udenpå, cremet indeni. En brun plet er en fejl. Det hele er overstået på et par minutter, så hav alt klar, før æggene rammer panden.', [
    ['Der er ikke én brun plet.', 'For varm pande, eller for lang tid. Smørret må skumme, men ikke brune.'],
    ['Midten er cremet.', 'Stop med at røre, når æggene ligner våd creme. Rul med det samme.'],
    ['Samlingen vender nedad, og formen holder.', 'Vip panden, og lad tyngden rulle den. Øv med to æg i morgen tidlig.']], 'En fransk omelet. Den kan mange, der kalder sig kokke, ikke.'],
  ['Pochér et æg', 'cilbir', 0, 'aeg', 'Friske æg, en si og vand lige under kogepunktet. Boblerne må ikke slå ægget i stykker. Tre minutter, og så op.', [
    ['Hviden er samlet om blommen.', 'Ægget var for gammelt, eller vandet kogte. Si den tynde hvide fra først.'],
    ['Blommen løber, når du stikker i den.', 'Tre minutter. Brug et ur. Løft ægget op, når uret ringer, og ikke når du er klar.'],
    ['Paprikasmørret er knaldrødt, ikke brunt.', 'Paprika brænder på sekunder. Smørret af varmen først, så paprikaen i.']], 'Samlet hvide, flydende blomme. Bestået.'],
  ['Brun smør med vilje', 'havregroed', 0, 'varme', 'Morgenmad er også øvelse. Få sekunder skiller nøddebrunt smør fra brændt smør. Brug næsen, og hav æblerne skåret, før du begynder.', [
    ['Smørret er gyldent med brune korn og dufter af nødder.', 'Skru ned, og bliv stående. Når det dufter af nødder, skal der ske noget med det samme.'],
    ['Grynene er ristet og ikke brændt.', 'Rør hele tiden. Lysebrunt og duftende er nok.'],
    ['Du smagte og saltede grøden, før du serverede.', 'Grød uden salt er tapetklister. Et nip er nok.']], 'Du brugte næsen. Sådan.'],
  ['Prøve: carbonara', 'carbonara', 0, 'pasta', 'Æg, ost, bacon og pastavand. Ingen fløde. Panden er af varmen, når æggene kommer på. Bliver det til røræg, begynder du forfra.', [
    ['Saucen er glat. Ikke ét stykke røræg.', 'Panden var for varm. Af varmen, vent 30 sekunder, og rør så hurtigt.'],
    ['Pastaen har bid.', 'Op 2 minutter før tiden på pakken. Smag på den. Uret kender ikke din pasta.'],
    ['Saucen hænger på pastaen og ligger ikke i bunden.', 'Pastavandet binder. Kom det i lidt ad gangen, og bliv ved med at røre.']], 'Blank, glat og uden fløde. Blokken er din.']]],
['Farve', 'Brunt er smag. Gråt er dovenskab.', [
  ['Skorpe på en hakkebøf', 'hakkeboef', 0, 'bruning', 'Varm pande, tør bøf, og fingrene væk. Den slipper, når den er klar. Saucen laver du på det, der sidder tilbage på panden.', [
    ['Begge sider er mørkebrune.', 'Du flyttede den for tidligt, eller panden var for kold. Læg den, og lad den ligge.'],
    ['Den er 75 °C i midten.', 'Hakket kød skal være 75 °C. Ingen undtagelser. Brug termometeret.'],
    ['Saucen er uden klumper og smager af pande.', 'Væsken i lidt ad gangen, og skrab bunden ren. Klumper den, så pisk den gennem en si.']], 'Rigtig farve. Nu smager det af noget.'],
  ['Mørke kanter på grønt', 'blomkaal', 0, 'groent', 'Varm plade og luft imellem stykkerne. Ligger de tæt, damper de. Lysegult blomkål er sygehusmad.', [
    ['Hvert stykke har en mørk side.', 'Pladen var kold, eller du vendte for tidligt. Varm pladen med op i ovnen.'],
    ['Alt lå i ét lag.', 'Brug to plader, og byt om på dem halvvejs. Bunker damper.'],
    ['Det er mørt med bid.', 'Blødt hele vejen: kortere tid. Hårdt i midten: mindre stykker.']], 'Mørke kanter, mør midte. Sådan ser grønt ud.'],
  ['Pres den flad', 'smash', 0, 'bruning', 'Du har 30 sekunder til at presse. Bagefter er det for sent, for så presser du saften ud. Glohed pande. Tænd emhætten.', [
    ['Kanten er papirtynd og sprød.', 'Du pressede ikke hårdt nok. Læg vægt på med det samme.'],
    ['Du pressede kun i de første 30 sekunder.', 'Trykker du senere, løber saften ud på panden. Hold hænderne væk.'],
    ['Bollerne er ristet i smør.', 'Et koldt brød ødelægger en god bøf. Ét minut på panden. Det har du.']], 'Sprød kant og smeltet ost. Bedre end det meste, du kan købe.'],
  ['Prøve: hel kylling', 'heltkylling', 0, 'stegetid', 'Én fugl og ét forsøg. Dup skindet knastørt. Mål i låret uden at ramme benet. Lad den hvile, mens du laver saucen.', [
    ['Den tykkeste del af låret er 75 °C.', 'Tilbage i ovnen, og mål igen om 10 minutter. Rå kylling serverer man ikke. Aldrig.'],
    ['Skindet er gyldent og sprødt over det hele.', 'Skindet var vådt. Dup det bedre, og lad fuglen ligge på køl uden låg natten over næste gang.'],
    ['Den hvilede, før du skar i den.', 'Løb der en sø ud på brættet, skar du for tidligt. Den saft skulle have været i kødet.']], 'Hel kylling, saftig og sprød. Det er et håndværk, og nu har du det.']]],
['Kød og pandesauce', 'Panden er ikke snavset. Den er fuld af sauce.', [
  ['Frikadeller, der er ens', 'frikadeller', 1, 'stegetid', 'Samme størrelse, samme tid, samme farve. Steg en lille prøve først, og smag. Man gætter ikke på krydderi i rå fars.', [
    ['De er lige store.', 'Brug den samme ske, eller vej dem. Forskellige størrelser kan ikke blive færdige samtidig.'],
    ['De er 75 °C i midten.', 'Skru ned, og giv dem længere tid. Mørk udenpå og rå indeni betyder for høj varme.'],
    ['Du stegte en prøve og smagte til.', 'En teskefuld fars og to minutter. Det er forskellen på held og kunnen.']], 'Ens, saftige og smagt til. Godt arbejde.'],
  ['Pandesauce', 'boef', 1, 'pandesauce', 'Panden bliver ikke vasket. Hæld fond på, skrab bunden ren, og kog det ind. Halvdelen skal væk. Utålmodige folk får tynd sauce.', [
    ['Saucen dækker bagsiden af en ske.', 'Den er ikke kogt nok ind. Skru op, og vent. Boblerne bliver store, når den er klar.'],
    ['Alt det brune er skrabet op.', 'Det brune er smagen. Brug en grydeske af træ, og bliv ved, til bunden er blank.'],
    ['Kødet er 56-58 °C efter hvile.', 'Du tabte kødet af syne, mens du lavede sauce. Kødet først, så hvile, så sauce.']], 'Sauce fra din egen pande. Du køber aldrig pulver igen.'],
  ['And fra kold pande', 'and', 1, 'stegetid', 'Kold pande. Tænd lavt. Tålmodighed. Fedtet skal ud, før skindet får farve. Skruer du op, får du sort skind på en tyk kant af fedt.', [
    ['Skindet er tyndt, gyldent og sprødt.', 'For høj varme fra starten. Kold pande, trin 4, og hæld fedtet fra undervejs.'],
    ['Midten var 54 °C, før den hvilede.', 'Mål, før du tror, den er klar. Den stiger videre, mens den hviler.'],
    ['Kødet er ens rosa i alle skiver.', 'Hvil den i 9 minutter, og skær så. Ikke før.']], 'And som på restaurant. Du er ikke begynder længere.'],
  ['Prøve: flæskesteg', 'flaeskesteg', 1, 'stegetid', 'Hele Danmark har en mening om sprød svær. Du skal have beviset. Tør svær, stegen vandret, og bliv stående til sidst.', [
    ['Hele sværen er sprød. Også hjørnerne.', 'Stegen lå skævt, eller sværen var våd. Løft den lave side med folie, og tør den længere med salt.'],
    ['Kødet er 63-65 °C.', 'Tag den ud til tiden, og mål to steder. Over 70 °C er den tør.'],
    ['Skyen er blank og smagt til.', 'Skum fedtet af, og si den. Smag så: salt, og bagefter lidt syre.']], 'Sprød svær, saftigt kød. Inviter nogen.']]],
['Grønt og kartofler', 'Tilbehør er ikke pynt.', [
  ['Puré uden undskyldninger', 'mos', 2, 'groent', 'Kartoffelpresser og si. Aldrig stavblender, for så får du lim. Tør kartoflerne af, før de bliver presset.', [
    ['Den er helt glat.', 'Pres den gennem sien, mens den er varm. Kolde kartofler klumper.'],
    ['Den er luftig og ikke sej.', 'Du rørte for længe eller for hårdt. Pres, vend, stop.'],
    ['Skindet på toppen knaser.', 'Skrællerne var våde, da de kom i ovnen. Dup dem, og spred dem ud.']], 'Glat som silke. Den kan bære en hel tallerken.'],
  ['De sprødeste kartofler', 'ovnkartofler', 1, 'groent', 'Kog dem med natron, ryst dem hårdt, og læg dem på en glohed plade. Kan jeg ikke høre dem knase, er de ikke færdige.', [
    ['De klirrer, når du ryster pladen.', 'De skal have længere tid. Mørkegyldne, ikke lysegule.'],
    ['Kanterne var lasede, før de kom i ovnen.', 'Kog dem længere, og ryst gryden ti gange. De ru kanter er dem, der bliver sprøde.'],
    ['Der var luft imellem dem på pladen.', 'Færre kartofler eller to plader. Damp er sprødhedens fjende.']], 'Det kunne høres. Bestået.'],
  ['Glasur', 'glaserede', 1, 'groent', 'Væsken skal koge væk i samme øjeblik, gulerødderne er møre. Ikke før. Ikke efter. Ryst panden, og hold øje.', [
    ['Glasuren sidder på guleroden og ikke i bunden.', 'Kog det sidste væske væk ved høj varme, mens du ryster panden.'],
    ['De er møre med bid.', 'Stik med en kniv, mens der stadig er væske tilbage. Er de hårde, så kom en skefuld vand i.'],
    ['De er brunet, før de blev glaseret.', 'Farve først, væske bagefter. Den rækkefølge kan ikke byttes om.']], 'Blanke og møre. En gulerod med selvtillid.'],
  ['Prøve: selleri som hovedret', 'bagtselleri', 1, 'groent', 'En billig knold skal bære hele måltidet. Lad den få tid i ovnen, lav sauce på skrællerne, og smid ikke noget ud.', [
    ['Den er mør helt ind til midten.', 'Stik en tynd kniv i. Møder den modstand, så tilbage i ovnen.'],
    ['Saucen er mørk og blank.', 'Rist skrællerne mørkere, og kog saucen længere ind.'],
    ['Du smagte hver del for sig, før du anrettede.', 'Tre dele, tre skeer. Er én af dem flad, er tallerkenen flad.']], 'Du fik en knold til at smage af en hel aften. Blokken er din.']]],
['Fond og suppe', 'Det, ingen ser. Det, alle kan smage.', [
  ['Din egen fond', 'kyllingefondop', 0, 'fond', 'Rist benene brune, start med koldt vand, og hold den på en boble i ny og næ. Koger den hårdt, bliver den grumset. Den tid har du.', [
    ['Skrogene er ristet brune.', 'Lyse ben giver lys smag. Længere tid i ovnen.'],
    ['Den kogte aldrig hårdt.', 'Laveste blus. Se efter én boble ad gangen, og gå ikke fra den, før det passer.'],
    ['Den er stiv som gelé, når den er kold.', 'For meget vand. Kog den ind, og prøv igen i morgen.']], 'Rigtig fond i fryseren. Nu har du et forspring.'],
  ['Klar suppe', 'hoensesuppe', 1, 'fond', 'Skum, og lad være med at røre. En klar suppe er tålmodighed, man kan spise. Grøntsagerne skal have bid. Det er ikke babymad.', [
    ['Suppen er klar.', 'Den kogte for hårdt, eller du skummede ikke. Si den gennem et klæde, og hold varmen nede.'],
    ['Kødet er saftigt.', 'Tag det op, når det er 75 °C. Lad ikke kødet ligge i, bare fordi suppen skal have mere.'],
    ['Du saltede til sidst.', 'Suppen koger ind, og saltet bliver. Smag først til, når mængden passer.']], 'Klar og dyb. Det er sværere, end det ser ud.'],
  ['Løg i over en time', 'loegsuppe', 1, 'bruning', 'Løgene skal have over en time. Ikke tyve minutter og lidt sukker. Skrab bunden, hver gang den bliver brun. Det er hele retten.', [
    ['Løgene er mørkebrune og søde.', 'Du stoppede for tidligt. Skru ned, og giv dem den tid, der står.'],
    ['Intet er sort eller bittert.', 'For høj varme, eller du gik fra gryden. Kom vand på i tide, og skrab.'],
    ['Osten er gylden og bobler.', 'Højere op i ovnen, og bliv stående. Den går fra gylden til sort på et øjeblik.']], 'Løg, vand og tid. Du gjorde det til noget stort.'],
  ['Prøve: risotto', 'risotto', 1, 'ris', 'En risotto, der står op, er grød. Den skal flyde. Gæsterne venter på risottoen. Risottoen venter ikke på nogen.', [
    ['Den flyder ud, når du banker på tallerkenen.', 'Rør en skefuld varm fond i til sidst. Den stivner, mens du anretter.'],
    ['Kornene har bid i midten.', 'Smag fra det femtende minut. Hvert minut derefter.'],
    ['Den stod på bordet med det samme.', 'Dæk bordet, og kald folk til bords, før du kommer smørret i.']], 'Den flyder. Blokken er din.']]],
['Fisk', 'Ét minut for meget, og den er ødelagt.', [
  ['Skind, der knaser', 'laks', 0, 'fisk', 'Tørt skind, varm pande, og pres filetten ned de første sekunder. Lad den så være. Næsten hele stegningen sker på skindet.', [
    ['Skindet knaser.', 'Det var vådt. Dup det, vent, og dup det igen.'],
    ['Midten er saftig og blank.', 'For længe. Tag den af, mens midten stadig ser lidt for rå ud.'],
    ['Du vendte den kun én gang.', 'Nervøse fingre river skindet i stykker. Læg den, og stå stille.']], 'Knas og saft i samme bid. Bestået.'],
  ['En hel filet på tallerkenen', 'roedspaette', 1, 'fisk', 'Tynd fisk er hurtig fisk. Alt andet skal være klar, før den rammer panden. Bred palet, én bevægelse.', [
    ['Fileten kom hel på tallerkenen.', 'Vent, til den slipper af sig selv, og tag paletten helt ind under.'],
    ['Smørret er brunt og ikke sort.', 'Nyt smør til saucen. Det brændte smør fra stegningen hører til i skraldespanden.'],
    ['Rejerne er ikke seje.', 'De skal varmes. Ikke koges. Kom dem i til allersidst.']], 'Hel, gylden og saftig. Godt håndværk.'],
  ['Smørsauce til fisk', 'torsk', 0, 'saucer', 'Beurre blanc: koldt smør i syrlig væske, lidt ad gangen. For varmt, og den skiller. Du har termometeret. Brug det.', [
    ['Saucen er samlet og blank.', 'Den blev for varm. Pisk en spiseskefuld koldt vand i, og hold den under 60 °C.'],
    ['Fisken deler sig i store, blanke flager.', 'Den fik for meget. Tag den ud ved 50-52 °C.'],
    ['Spinaten er grøn og ikke våd.', 'Ét minut. Klem den, før den kommer på tallerkenen.']], 'Samlet sauce, blank fisk. Det her er svært, og du gjorde det.'],
  ['Prøve: laks på restaurantniveau', 'laks', 2, 'fisk', 'Lav varme, skindet for sig og en grøn olie, du har lavet i går. Læs hele opskriften, før du køber ind. Overraskelser er for amatører.', [
    ['Laksen har samme farve hele vejen igennem.', 'Ovnen var for varm. Mål i den, og stol ikke på knappen.'],
    ['Skindet er sprødt som en chip.', 'Mere pres og mere tid. Det skal være helt fladt og tørt.'],
    ['Olien er grøn og klar.', 'Klem urterne helt tørre, og lad olien løbe gennem filteret af sig selv. Du må ikke presse.']], 'Den tallerken kunne du tage penge for. Blokken er din.']]],
['Lang tid', 'Billigt kød og en god plan.', [
  ['Ragù', 'bolognese', 1, 'braisering', 'Brun kødet, som om det var en bøf. To og en halv time på svag varme. Og så samler du pastaen i saucen. Sauce ovenpå hvid pasta er en skolekantine.', [
    ['Kødet var mørkebrunt, før væsken kom i.', 'Del det i to hold. Gråt kød giver grå sauce.'],
    ['Den simrede i to og en halv time.', 'Der findes ingen genvej. Begynd tidligere.'],
    ['Pastaen er vendt blank i saucen.', 'Pasta, sauce og lidt kogevand i panden sammen. Vend, til det skinner.']], 'Dyb og blank. Frys resten, og vær stolt.'],
  ['Mørt med en ske', 'gullasch', 1, 'braisering', 'Paprika brænder let, og kød bliver ikke mørt af at koge hårdt. Lav varme. Smag på syren til sidst.', [
    ['Du kan dele kødet med en ske.', 'Det er ikke sejt, fordi det har fået for meget. Det har fået for lidt. En halv time mere.'],
    ['Saucen smager rundt og ikke bittert.', 'Paprikaen brændte. Gryden af varmen, når den kommer i.'],
    ['Du smagte til med syre til sidst.', 'Tung mad skal have syre. Et par dråber eddike, og smag igen.']], 'Mørt, rødt og i balance. Bestået.'],
  ['Kog den ind', 'svinekaeber', 1, 'saucer', 'Kæberne passer sig selv. Det gør saucen ikke. Si den, kog den ind, og montér den med koldt smør uden for varmen.', [
    ['Kæberne er møre og stadig hele.', 'Falder de fra hinanden, fik de for meget eller kogte for hårdt. Seje? Giv dem længere tid.'],
    ['Saucen dækker en ske og er blank.', 'Kog videre. Du stoppede, fordi du var sulten.'],
    ['Der er noget syrligt på tallerkenen.', 'Uden syre er tredje bid kedelig. Det syltede rødløg er ikke pynt.']], 'Sådan en sauce kan man ikke købe. Godt.'],
  ['Prøve: bourguignon', 'bourguignon', 2, 'braisering', 'Kødet braiseres og presses i dag og skæres i morgen. Glace, garniture og puré. Har du ikke planlagt det, har du allerede tabt.', [
    ['Kødet kan skæres i skarpe blokke.', 'Det var ikke koldt nok. Natten over under pres, og skær det koldt.'],
    ['Træk en finger gennem saucen. Stregen bliver stående.', 'Den er ikke en glace endnu. Kog ind, og hold øje de sidste minutter.'],
    ['Du havde alt klar, før gæsterne kom.', 'Skriv en liste med klokkeslæt. Et køkken uden plan er kaos.']], 'To dages arbejde og ingen panik. Blokken er din.']]],
['Saucer, der skiller', 'Lær at redde dem. Så er du ikke bange for dem.', [
  ['Mayonnaise', 'mayo', 0, 'vinaigrette', 'Olien i dråber til at begynde med. Dråber. Når den først har samlet sig, kan du hælde hurtigere. Skiller den, redder du den. Du køber ikke en ny.', [
    ['Den bliver stående på skeen.', 'For lidt olie eller for hurtigt i starten. Langsomt i, og pisk hele tiden.'],
    ['Den smager af syre og salt og ikke kun af olie.', 'Smag. Et par dråber eddike og et nip salt, og smag igen.'],
    ['Du kan forklare, hvordan man redder en, der skiller.', 'En ny blomme i en ren skål, og pisk den skilte i dråbevis. Sig det højt, til det sidder.']], 'Du er færdig med mayonnaise på tube.'],
  ['Hvid sauce og lag', 'lasagne', 1, 'saucer', 'Bechamel, som er tyndere, end du tror, den skal være. Mindst seks tynde lag. Og så lader du den hvile. Ja, også selv om du er sulten.', [
    ['Den hvide sauce er helt glat.', 'Mælken i lidt ad gangen, og pisk hele vejen ud i kanten af gryden.'],
    ['Den smager ikke af mel.', 'Kog den i 6 minutter. Rå melsmag forsvinder kun ved at koge.'],
    ['Stykket står op på tallerkenen.', 'Du skar for tidligt. 20 minutter på bordet. Sæt et ur, og gå væk.']], 'Lag, der står. Sådan ser tålmodighed ud.'],
  ['Hollandaise i hånden', 'hollandaise', 1, 'saucer', 'Blommerne op på 65-70 °C, og så smørret i dråbevis. Termometer i den ene hånd, piskeris i den anden. Bliver det til røræg, var du ikke til stede.', [
    ['Den falder i et bånd fra piskeriset.', 'Pisk blommerne tykkere, før smørret kommer i. Du skal kunne se bunden af skålen.'],
    ['Den er glat uden korn.', 'For varm. Skålen af dampen tidligere, og mål undervejs.'],
    ['Den har nok syre.', 'Smag på en teskefuld. Er den tung, skal der et par dråber citron i.']], 'I hånden, uden at skille. Det er ikke mange, der kan det.'],
  ['Prøve: and med tre dele', 'and', 2, 'saucer', 'And, puré, sauce og appelsin. Intet må være lunkent, og intet må være sjusket. Anden skal tørre natten over. Du begynder i dag.', [
    ['Skindet er blankt og sprødt under lakken.', 'Lakken kom på for tidligt eller for tykt. Tyndt lag, til sidst.'],
    ['Saucen dækker en ske, og stjerneanis overdøver ikke.', 'Fisk den op, når smagen er der. Krydderi skal kunne anes. Ikke råbe.'],
    ['Alle dele var varme på samme tid.', 'Varme tallerkener, og saucen til sidst. Brug tidslinjen.']], 'Tre dele, én tallerken og styr på det hele. Blokken er din.']]],
['Dej og pasta', 'Dej kan ikke skyndes på. Det kan du heller ikke.', [
  ['Brød i en gryde', 'groedbroed', 0, 'dej', 'Mel, vand, salt, gær og tolv timer. Dejen er grim og klistret. Det skal den være. Lad melet stå.', [
    ['Skorpen er mørkebrun og knitrer.', 'Tag låget af, og giv det længere tid. Lyst brød er halvt brød.'],
    ['Krummen har huller og er sej.', 'For lidt hævning, eller du kom ekstra mel i. Vej af, og vent.'],
    ['Du ventede en time med at skære.', 'Varmt brød bliver klistret, når det skæres. Gå en tur.']], 'Dit eget brød. Bageren kan godt være nervøs.'],
  ['Gnocchi som skyer', 'gnocchi', 1, 'pasta', 'Tørre kartofler og så lidt mel som muligt. Få tryk, og så stopper du. Ælter du den, får du viskelæder.', [
    ['De er bløde og lette.', 'For meget mel eller for mange tryk. Damp kartoflerne tørre, så skal der mindre mel i.'],
    ['Den ene side er gylden og sprød.', 'Varm pande, ét lag, og lad dem ligge i 4 minutter.'],
    ['Du kogte en prøve først.', 'Én gnocchi i gryden, før du former resten. Falder den fra hinanden, så kom en skefuld mel i.']], 'Lette og sprøde. Din italienske side er vågnet.'],
  ['Pizza med tålmodighed', 'pizza', 1, 'dej', 'Dejen skal have to til tre døgn på køl. Ovnen skal være på sit højeste, og pladen skal varme i 45 minutter. Top let. En pizza er ikke et ta’-selv-bord.', [
    ['Kanten er boblet med mørke pletter.', 'Ovnen var ikke varm nok. Vent længere, end du har lyst til.'],
    ['Bunden er sprød, når du løfter et stykke.', 'For meget fyld eller for kold plade. Halvér fyldet.'],
    ['Du formede den med hænderne.', 'Kagerullen presser luften ud. Fingrene, fra midten og ud.']], 'Bobler, knas og balance. Den er god.'],
  ['Prøve: æbletærte', 'aebletaerte', 1, 'dej', 'Koldt smør, kolde hænder og få bevægelser. Kan du se klatter af smør i dejen, er det rigtigt. Er bunden våd, er det forkert.', [
    ['Dejen er sprød og i flager.', 'Smørret blev varmt. Dejen på køl, hver gang den bliver blød.'],
    ['Bunden er gennembagt.', 'Nederst i ovnen, og længere tid. Løft kanten, og kig.'],
    ['Æblerne ligger tæt i lige rækker.', 'Skær dem lige tynde. Knivarbejdet fra første uge gælder stadig.']], 'Flager, frugt og orden. Blokken er din.']]],
['Wok og krydderier', 'Fart, varme og næse.', [
  ['Klar, før du tænder', 'krapow', 1, 'wok', 'Alt skåret, alt målt op, alt i små skåle. Når panden er varm, er der ikke tid til at lede efter fiskesaucen.', [
    ['Alt stod klar, før du tændte.', 'Så begyndte du for tidligt. Mise en place er ikke pynt. Det er hele metoden.'],
    ['Kødet stegte og kogte ikke.', 'Varmere pande, mindre portioner. Løber der væde ud, var der for meget på.'],
    ['Ægget har sprød kant og flydende blomme.', 'Mere olie, højere varme, og øs olien over hviden.']], 'Fart uden panik. Sådan arbejder et køkken.'],
  ['Væk krydderierne', 'dal', 1, 'krydderier', 'Krydderier skal i varmt fedt, til de dufter. Sekunder. Ikke minutter. Er de sorte, smider du dem ud og begynder igen.', [
    ['Det duftede i hele køkkenet, og intet blev sort.', 'Hav linserne klar ved siden af. Hæld krydderierne over i samme øjeblik, de dufter.'],
    ['Linserne er cremede.', 'Længere tid og lidt mere vand. Rør hårdt til sidst.'],
    ['Der er syre på toppen.', 'Citron, lige før den serveres. Smag før og efter.']], 'Linser til få kroner med smag af meget mere.'],
  ['Fire smage i balance', 'roedkarry', 2, 'smagstraening', 'Salt, surt, sødt, stærkt. Du skal kunne pege på alle fire. Kan du kun smage chili, har du ikke lavet mad. Du har lavet en prøvelse.', [
    ['Du kan smage alle fire hver for sig.', 'Ret én ad gangen: fiskesauce, lime, sukker, chili. Smag imellem.'],
    ['Kyllingen er 75 °C med sprødt skind.', 'Tryk på hele vejen, og giv skindet tid. Sauce ved siden af skindet og aldrig over det.'],
    ['Saucen er helt glat.', 'Den skal gennem sien. Ja, også når der er opvask nok.']], 'Fire smage, ingen støj. Det er kontrol.'],
  ['Prøve: mapo tofu', 'mapo', 2, 'umami', 'Styrke, dybde og tofu, der er så blød som creme og stadig hel. Chiliolien laver du i går. Rør forsigtigt. Det er ikke cement.', [
    ['Tofuen er hel.', 'Skub med bagsiden af skeen. Du må ikke røre rundt.'],
    ['Chiliolien er klar og rød.', 'Olien var for varm. Brug termometeret, og hæld ad to gange.'],
    ['Den er stærk, og du kan stadig smage resten.', 'Skru ned for chilien, ikke op for saltet. Styrke skal kunne nydes.']], 'Stærk, dyb og præcis. Blokken er din.']]],
['Dit eget køkken', 'Nu holder jeg ikke i hånden længere.', [
  ['Anret som en kok', 'svinekaeber', 2, 'anretning', 'Kæberne laver du i går. I dag handler det om tallerkenen. Læs tegningen, bestem, hvor hver ting skal ligge, og stop, mens den er pæn.', [
    ['Den ligner tegningen.', 'Tag et billede, og læg det ved siden af. Ret én ting på den næste tallerken.'],
    ['Kanten er helt ren.', 'Et fugtigt klæde. Hver gang. Fingeraftryk serverer man ikke.'],
    ['Tallerkenerne var varme.', 'I ovnen ved 60-70 °C i ti minutter. En kold tallerken slår sauce ihjel.']], 'Den kunne sættes frem hvor som helst.'],
  ['Dessert på forhånd', 'mousse', 2, 'anretning', 'En god dessert er lavet i går. Glat, sprødt og surt på samme tallerken. Er der kun sødt, er der ikke tænkt.', [
    ['Moussen er formet glat med en varm ske.', 'Skeen i varmt vand, tør den af, og én bevægelse. Øv i skålen først.'],
    ['Der er noget surt og noget sprødt.', 'Uden dem er det bare chokolade. Kirsebær og krumme skal på.'],
    ['Du skulle kun anrette, da gæsterne sad der.', 'Så lavede du for lidt i går. Skriv det ned, og flyt det.']], 'Klar i går, perfekt i dag. Sådan gør man.'],
  ['Uden opskrift', '', 0, 'udenopskrift', 'Luk opskrifterne. Åbn køleskabet. Vælg én hovedting og én metode, du kan. Så salt, syre, fedt og noget sprødt. Du har lært det hele.', [
    ['Du fulgte ingen opskrift.', 'Så var det bare en almindelig aften. Prøv igen med tre ting fra køleskabet.'],
    ['Retten havde salt, syre, fedt og noget sprødt.', 'Hvad manglede? Skriv det ned. Det er det, du skal kunne høre i hovedet næste gang.'],
    ['Du ville servere den for andre.', 'Hvad var i vejen med den? Ret den ene ting, og lav den igen i denne uge.']], 'Dit eget hoved, din egen mad. Det var det, det hele handlede om.'],
  ['Sidste prøve: tre retter', 'and', 2, 'menu', 'Forret, and og pannacotta til gæster. Skriv tidsplanen dagen før. Kun ét må ske i sidste øjeblik. Og du skal sidde ned og spise med.', [
    ['Tidsplanen holdt.', 'Hvor gled den? Der skal ti minutters luft ind næste gang.'],
    ['Det varme var varmt, og det kolde var koldt.', 'Varme tallerkener til det varme. Desserten ud af køleskabet i sidste øjeblik.'],
    ['Du sad ved bordet sammen med gæsterne.', 'Stod du i køkkenet hele aftenen, var der for meget, der ikke var lavet i går.']], 'Et år. Otteogfyrre pas. Du er ikke begynder. Du er kok i dit eget køkken, og det har du selv arbejdet dig til.']]]
];
/* Prøvemenuen: en forret i sæson og en dessert, der er klar dagen før */
window.PROEVEMENU = { vinter: 'jordskokkesuppe', forår: 'spinatsuppe', sommer: 'gazpacho', efterår: 'graeskarsuppe', dessert: 'pannacotta' };
/* Korte råb ved hvert trin i kokketilstand */
window.RAAB = {
  kold: ['Kold pande. Tålmodighed. Fedtet skal ud, før farven kommer.', 'Skru ikke op. Det går langsomt, fordi det skal.'],
  hed: ['Vent, til panden er rigtig varm. En lunken pande koger maden.', 'Er der ikke plads, så tag to omgange. En fyldt pande damper.', 'Tørt på panden. Vand er skorpens fjende.'],
  pande: ['Lyt. En rolig syden er rigtig. Stilhed er for koldt.', 'Bliv ved panden. Telefonen er kun til mig.', 'Skru ned, før det brænder. Ikke efter.'],
  gryde: ['Skrab bunden. Det er der, det brænder på.', 'Bliv i nærheden. Gryden holder ikke øje med sig selv.', 'Kig i gryden og ikke på uret.'],
  simre: ['Små bobler. Koger den hårdt, skruer du ned nu.', 'Smag på den undervejs. Ikke kun til sidst.'],
  kog: ['Sæt uret nu. Ikke om lidt.', 'Prøv den to minutter før tid. Uret kan ikke smage.'],
  ovn: ['Er ovnen helt varm? Ellers venter du.', 'Luk lågen. Hver gang du kigger, falder varmen.', 'Sæt uret nu, og ryd op imens.'],
  skær: ['Fingrene ind. Knoerne styrer bladet.', 'Ens stykker. Ellers bliver nogle rå og andre mos.', 'Ryd brættet, før du går videre.'],
  rør: ['Helt ned i bunden og helt ud i kanten.', 'Rør, til det er ens. Ikke næsten ens.'],
  pisk: ['Se på den og ikke på uret. Den er færdig, når den ser rigtig ud.', 'Skål på et fugtigt klæde, så den står fast. Og så arbejder du.'],
  smag: ['Smag. Du skal ikke kigge på den. Smag.', 'Salt først, så syre. Én ting ad gangen.', 'Smager den fladt? Et par dråber syre, før du salter mere.'],
  hvil: ['Rør den ikke. Den arbejder.', 'Brug tiden. Vask op.'],
  køl: ['Koldt hele vejen igennem. Ikke lunkent.', 'Dæk det til, og skriv dato på.'],
  marinér: ['Sæt et ur, og ryd op imens.', 'Vend det, så alt er dækket. Ikke kun toppen.'],
  dej: ['Mærk på dejen. Den fortæller mere end uret.', 'Klistrer det? Vent med melet. Hænderne først.'],
  blend: ['Varm væske? Hold på låget, og begynd langsomt.', 'Skrab siderne ned, og giv den en omgang til.'],
  si: ['Tag dig tid. Det, der bliver i sien, vil du ikke have på tungen.'],
  anret: ['Tør kanten af. Altid.', 'Stop, mens den er pæn. Den skal ikke have mere.', 'Varm tallerken til varm mad. Kold til kold.']
};
