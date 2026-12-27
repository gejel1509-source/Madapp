# Madapp

Personlig madapp på dansk: ugens madplan, 226 opskrifter efter årstid, indkøbsliste med lager, kokketilstand og 25 træningsmoduler. Den kører i browseren, virker uden net og gemmer alt på telefonen.

## På iPhone

1. Åbn adressen i Safari.
2. Tryk på Del, og vælg **Føj til hjemmeskærm**.
3. Brug altid appen fra ikonet. Safari og ikonet gemmer hver for sig.

Ny telefon: Køkken → Indstillinger → Backup og ny telefon.

## Ændre noget

Der er ingen byggeproces. Åbn `index.html` gennem en lokal server, fx `npx serve`.

| Mappe | Indhold |
|---|---|
| `js/ingredienser*.js`, `js/saeson.js` | Råvarer, erstatninger og sæson |
| `js/opskrifter*.js` | Opskrifterne |
| `js/laer.js`, `js/ekstra.js` | Træning, smagsformler, pakker og holdbarhed |
| `js/motor.js`, `js/plan.js` | Portioner, bytte, slet, madplan, indkøb og arbejdsplan |
| `js/side-*.js` | Skærmbillederne |

Før en ny version:

```
node test/tjek.js                 # alle opskrifter og varianter
node test/plan.js                 # 52 ugers madplan
node test/app.js                  # hele forløbet i en browser (kræver Playwright og en server på port 8123)
node vaerktoej/udgiv.js           # laver sw.js, så telefonen henter det nye
```

Kør altid `udgiv.js` til sidst. Ellers bliver telefonen på den gamle version.

## Forbehold

Opskrifterne er regnet igennem, men ikke prøvelavet. Pakkestørrelser og holdbarhed er skøn. Skriften Familjen Grotesk bruges under SIL Open Font License.
