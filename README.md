# Madapp

Personlig madapp på dansk: ugens madplan, 302 opskrifter efter årstid, indkøbsliste med lager, kokketilstand og 25 træningsmoduler. Den kører i browseren, virker uden net og gemmer alt på telefonen.

## På iPhone

1. Åbn adressen i Safari.
2. Tryk på Del, og vælg **Føj til hjemmeskærm**.
3. Brug altid appen fra ikonet. Safari og ikonet gemmer hver for sig.

Ny telefon: Køkken → Backup og ny telefon.

## Ændre noget

Der er ingen byggeproces. Åbn `index.html` gennem en lokal server, fx `npx serve`.

| Mappe | Indhold |
|---|---|
| `js/ingredienser*.js`, `js/saeson.js` | Råvarer, erstatninger og sæson |
| `js/opskrifter*.js` | Opskrifterne |
| `js/niveau.js`, `js/byggesten.js`, `js/loeft*.js` | De tre niveauer: God, Bedre og Restaurant, del for del. Byggesten er trin, som flere retter deler (ris, pasta, mos, krummer) |
| `js/tallerken.js` | Tallerkenskitserne, der viser rækkefølgen |
| `js/fagord.js` | Fagord, der kan trykkes på |
| `js/smag.js` | Én linje om smagen til hver ret |
| `js/laer.js`, `js/ekstra.js` | Træning, smagsformler, pakker og holdbarhed |
| `js/motor.js`, `js/plan.js` | Portioner, bytte, slet, madplan, indkøb og arbejdsplan |
| `js/side-*.js` | Skærmbillederne |
| `js/tegn.js` | Stregtegningerne til knivteknik |
| `css/app.css` | Farver efter årstid, skrift og opsætning |
| `foto/` | Ét foto til hver årstid |

Før en ny version:

```
node test/tjek.js                 # alle opskrifter og varianter
node test/nytaar.js              # nytårsmenuen: hænder, ovn, kogezoner, klokkeslæt og indkøb
node test/niveau.js               # tre niveauer: varer, trin, tider og alle blandinger af dele
node test/plan.js                 # 52 ugers madplan
node test/app.js                  # hele forløbet i en browser (kræver Playwright og en server på port 8123)
node vaerktoej/udgiv.js           # laver sw.js, så telefonen henter det nye
```

Kør altid `udgiv.js` til sidst. Ellers bliver telefonen på den gamle version.

## Forbehold

Opskrifterne er regnet igennem, men ikke prøvelavet. Pakkestørrelser og holdbarhed er skøn.

## Skrift og fotos

Skriften Albert Sans bruges under SIL Open Font License 1.1 (`fonts/OFL.txt`).

Fotos er CC BY 2.0, beskåret og tonet:

- Vinter: [Richy](https://www.flickr.com/photos/61435711@N00/2044036838)
- Forår: [Anathea Utley](https://www.flickr.com/photos/anathea/562889487)
- Sommer: [woodleywonderworks](https://www.flickr.com/photos/wwworks/2878220728)
- Efterår: [S B](https://www.flickr.com/photos/sarahbaker/272685229)
