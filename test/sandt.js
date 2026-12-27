/* Kør: node test/sandt.js  - fanger påstande, der lyder rigtige, men er gæt: opfundne tal, usikker holdbarhed og kendte fejl. Gælder al tekst i appen */
const fs = require('fs'), path = require('path'), J = path.join(__dirname, '../js/'), F = []; let antal = 0;
const TAL = '(to|tre|fire|fem|seks|syv|otte|ti|tolv|\\d+)';
/* [regel, hvad er galt, undtagelse] */
const REGLER = [
  [new RegExp('\\b' + TAL + ' gange (så|hurtigere|stærkere|mere (smag|saft|knas|olie))\\b', 'i'), 'opfundet tal: skriv "mere" eller giv en kilde', /1,3 gange så meget vand|fem gange kraftigere/],
  [/\b(dobbelt|halvt) så (mange?t? ?)?(smag|saft|saftig|hurtig|sprød|dyb|tung|nem|knas|olie|skorpe|let\b)/i, 'opfundet tal: skriv "mere" eller "mindre"'],
  [/\b(dobbelt|halvt) så meget (smag|saft|knas|olie|skorpe|smør|ud|vand|af)\b/i, 'opfundet tal: skriv "mere" eller "mindre"'],
  [/\b(to|tre|fire|fem|ti|tyve|hundrede|mange|\d+) gange (?!mere( og|$)|tre)[a-zæøå]+(ere|re)\b/i, 'opfundet tal: skriv "meget" eller "langt"', /fem gange kraftigere|bruges to gange/],
  [/på halv tid|halvdelen af (smagen|oplevelsen|glæden)|det halve af smagen|(smager|dufter) (af det )?dobbelt|det ældste (par|makkerpar)|den ældste dessert/i, 'opfundet mængde eller historie'],
  [/\b\d+ ?(%|procent) (mere|mindre|bedre|hurtigere)\b/i, 'opfundet procent'],
  [/\bretten (sauce|smør|lyd|syre|smag|fedt|salt|skorpe)\b/i, 'skal være "rettens"'],
  [/\b(bedste|enkleste|hurtigste|billigste|letteste|nemmeste|dyreste|sundeste)\b[^.]{0,30}der findes/i, 'superlativ uden kilde'],
  [/afglas(er|ér)|rouladesnit|tempering(?!sm)/i, 'opfundet fagord: deglacere, chiffonade, temperere'],
  [/halvdelen af (arbejdet|restaurantfølelsen)|på (et )?få sekunder ødelæg/i, 'opfundet mængde'],
  [/under en (halvtredser|hundredelap)|koster (kun )?\d+ kr/i, 'pris uden kilde'],
  [/kokkehemmelighed|hemmelig(t|e)? (trick|ingrediens)|kokke har altid|videnskaben (siger|viser)|undersøgelser viser|forskere (siger|har fundet)/i, 'påstand uden kilde', /Italienske fysikere/],
  [/Velouté.{0,30}(kinesisk|wok)|(kinesisk|wok).{0,30}velouté/i, 'det hedder velveting'],
  [/((hvidløgs|urte|chili|purløgs|dild|basilikum|persille|ramsløgs|krydder|rosmarin)olie\w*|pesto\w*)[^.]{0,60}\b(to|tre|fire|seks|\d+) uger|((hvidløgs|urte|chili|purløgs|dild|basilikum|persille|rosmarin)olie\w*|pesto\w*)[^.]{0,40}\ben uge på køl/i, 'olie med hvidløg, løg eller urter holder højst 4 dage på køl'],
  [/(fjerkræ|kylling|hakket)[^.]{0,40}(sikker|færdig|gennemstegt)[^.]{0,20}\b(5\d|6\d|7[0-4]) ?°C/i, 'fjerkræ og hakket kød skal være 75 °C', /sous vide|overlår|minutter/i],
  [/gennemstegt ved (5\d|6[0-2]) ?°C/i, 'fisk er gennemstegt ved 63 °C'],
];
for (const f of fs.readdirSync(J).filter(x => x.endsWith('.js'))) {
  const s = fs.readFileSync(J + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of s.matchAll(/'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) { const t = m[1] ?? m[2]; if (!/ .* /.test(t)) continue;
    for (const q of t.replace(/@[\d.]+(g|ml|spsk|tsk|stk|fed|blade|bundt)/g, '').split(/(?<=[.!?])\s+|\|/)) { antal++; for (const [r, hv, und] of REGLER) if (r.test(q) && !(und && und.test(q))) F.push(f + ' ' + hv + ': ' + q.slice(0, 140)); } }
}
/* falsk præcision: lange tider skrives i hele fem minutter (18 er en almindelig tid for ris og pasta) */
const skaev = t => [...String(t).matchAll(/(?<![\d½\-–,])(\d+) minutter/g)].map(m => +m[1]).filter(n => n >= 16 && n % 5 && n !== 18);
/* holdbarheden i løftet skal være den samme som under Rester */
global.window = global;
for (const f of ['ingredienser', 'ingredienser2', 'saeson', 'opskrifter', 'opskrifter2', 'opskrifter3', 'opskrifter4', 'opskrifter5', 'fagord', 'niveau', 'byggesten', ...fs.readdirSync(J).filter(x => /^loeft\d+\.js$/.test(x)).map(x => x.slice(0, -3)).sort((a, b) => a.slice(5) - b.slice(5))]) { const k = fs.readFileSync(J + f + '.js', 'utf8'); (0, eval)(k); }
const ORD = { en: 1, et: 1, to: 2, tre: 3, fire: 4, fem: 5, seks: 6 }, laes = t => { const m = String(t || '').toLowerCase().match(/\b(en|et|to|tre|fire|fem|seks|\d+) (dag|uge)[a-zæøå]*\b/); return m ? (ORD[m[1]] || +m[1]) * (m[2] === 'uge' ? 7 : 1) : 0; };
/* rå bær skal være friske: frosne kan have virus med og skal koges i 1 minut */
OPS.filter(r => r.niv).forEach(r => { const alle = r.niv.dele.flatMap(d => d[1].flatMap(u => u.t || [])).concat(r.niv.an || []); alle.forEach(t => { if (/\[(?:[^\]]*\+)?bær@/.test(t[4]) && !/\b[Kk]og\b|\b[Bb]ag\b/.test(t[4]) && t[1] !== 'ovn' && t[1] !== 'gryde' && !/frisk/.test(t[4])) F.push(r.id + ' "' + t[0] + '" bruger rå bær uden at sige friske'); }); });
if (!/bær/.test(fs.readFileSync(J + 'motor.js', 'utf8').match(/const advarsel.*/)?.[0] || '')) F.push('advarslen om frosne bær mangler i motor.js');
/* vild fisk under 60 °C skal advare om parasitter, og kogte ris holder et døgn */
OPS.filter(r => r.niv).forEach(r => { const alle = r.niv.dele.flatMap(d => d[1].flatMap(u => u.t || [])).concat(r.niv.an || []), tekst = alle.map(t => t.slice(4).join(' ')).join(' '); if (/\[(?:[^\]]*\+)?(torsk|rødspætte|makrel)@/.test(tekst) && /\b(4[5-9]|5\d)(-\d\d)? ?°C i midten|til den er (4[5-9]|5\d) ?°C|ved (4[5-9]|5[0-4]) ?°C, og lad/.test(tekst) && !/parasit/.test(r.niv.warn || '')) F.push(r.id + ' vild fisk under 60 °C mangler advarsel om parasitter'); if (/\brå\b/.test(r.niv.warn || '') && /\[(?:[^\]]*\+)?(laks|torsk)@/.test(tekst) && !/frosset/.test(r.niv.warn)) F.push(r.id + ' rå fisk mangler besked om frost'); if (/\[(?:[^\]]*\+)?(ris|sushiris|basmatiris)@/.test(tekst) && /\bris\w*[^.]{0,40}(to|tre|2|3) (dage|døgn)/i.test(r.niv.foer || '')) F.push(r.id + ' kogte ris holder højst et døgn'); });
OPS.filter(r => r.niv).forEach(r => { r.niv.dele.flatMap(d => d[1].flatMap(u => u.t || [])).concat(r.niv.an || []).forEach(t => { const n = skaev(t.slice(4).join(' ')); if (n.length) F.push(r.id + ' falsk præcis tid ' + n + ' i "' + t[0] + '"'); }); });
/* opskrifterne er skrevet til over- og undervarme. Appen regner selv om til varmluft */
fs.readdirSync(J).filter(x => /^(loeft\d|opskrifter|byggesten)/.test(x)).forEach(f => { if (/varmluft/i.test(fs.readFileSync(J + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''))) F.push(f + ' skriver varmluft'); });
/* hver fil hentes præcis én gang, og loeft-filerne i rækkefølge */
{ const H = [...fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8').matchAll(/src="js\/([\w-]+\.js)"/g)].map(m => m[1]), alleJs = fs.readdirSync(J).filter(x => x.endsWith('.js')); H.forEach((x, i) => { if (H.indexOf(x) !== i) F.push('index.html henter ' + x + ' flere gange'); }); alleJs.forEach(x => { if (!H.includes(x)) F.push('index.html mangler ' + x); });
  const nr = H.filter(x => /^loeft\d/.test(x)).map(x => +x.match(/\d+/)[0]); if (nr.some((n, i) => i && n !== nr[i - 1] + 1)) F.push('loeft-filerne står i forkert rækkefølge'); }
let par = 0; OPS.filter(r => r.niv && r.keep).forEach(r => { const a = laes(r.keep), b = laes(r.niv.foer); if (!a || !b) return; par++; if (a !== b) F.push(r.id + ' holdbarhed: "' + r.keep + '" mod "' + r.niv.foer + '"'); });
console.log(antal + ' sætninger, ' + par + ' holdbarheder sammenlignet'); console.log(F.length ? 'FEJL ' + F.length + '\n' + F.slice(0, 60).join('\n') : 'Alt i orden'); process.exit(F.length ? 1 : 0);
