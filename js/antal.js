/* Når man vælger et andet antal personer: tal i teksten følger med varerne.
   ANTAL: faste antal pr. ret. "to bøffer|én bøf" har ental efter stregen. "1 rød|røde" begynder med én og har flertal efter stregen.
   HELE: retter, der kun kan laves i hele portioner (én form, én kylling). STEGE: ét stort stykke kød, aldrig mindre end i opskriften. FADE: laget skal have samme højde. */
(() => {
const T = `
frikadeller: ti kugler
svinekaeber: to hold|ét hold
laks: fire både
aglio: et helt hvidløg|hele hvidløg
bolognese: tre hold|ét hold; otte tynde klatter; Del dejen i to|Del dejen i to
boef: fire stænger
carbonara: ét helt æg|hele æg; to blommer|én blomme; tre blommer; fire cirkler
kartoffelsuppe: to hold|ét hold
krapow: to hold|ét hold; to omgange|én omgang
ramen: fire skiver på
butterchicken: 3 stykker|1 stykke
dal: 3 stykker|1 stykke
chana: 3 stykker|1 stykke
tikkamasala: 3 stykker|1 stykke
keema: 3 stykker|1 stykke
smash: 4 løse kugler; 3 stramme boller
maccheese: 6 tykke skiver; to hold|ét hold
chili: to hold|ét hold; tre hold|ét hold
tacos: 6 kugler
shakshuka: fire fordybninger
shawarma: Del dejen i tre, og rul dem|Rul dejen; to hold|ét hold
and: to hold|ét hold
torsk: to pæne stykker|ét pænt stykke
pandekager: de to hvider|den ene hvide; tre hvider; 6 høje bunker
overnight: to glas|ét glas
dadelkugler: to hold|ét hold
ovnkartofler: seks aflange stykker
coleslaw: fire både
fladbroed: 6 stykker
nudelsalat: to papirtynde pandekager|én papirtynd pandekage
aeggesalat: to æg|ét æg; tre æg; de to hele æg|det ene hele æg
aeggemuffins: 6 muffinforme; 6 godt smurte forme; 6 små forme
hakkeboef: to bøffer på|én bøf på; to hold|ét hold
pizza: Del dejen i tre, stram hver til en kugle|Stram dejen til en kugle; tre kugler|én kugle
fiskefrikadeller: seks tern
braendende: to hold|ét hold
millionboef: tre hold|ét hold; to hold|ét hold
lasagne: to hold|ét hold; tre hold|ét hold; 6 skiver
norma: to hold|ét hold; en lille aubergine|små auberginer
bourguignon: tre hold|ét hold; fire stykker|ét stykke
bibimbap: to hold|ét hold
katsu: to flade stykker|ét fladt stykke
palak: fire tykke stykker
pulledpork: 6 firkanter
friedchicken: Del dejen i fire; To er til i dag|Én er til i dag; to til fryseren|én til fryseren; to boller|én bolle
fisketacos: to hold|ét hold; 6 kugler
falafel: 20 kugler; 20 let flade kugler; tre hold|ét hold; Del dejen i fire|Del dejen i to
culotte: otte stykker
burritomorgen: fire striber
aspargesaeg: Høvl tre af
roedspaetteasparges: Høvl tre af
koefte: 8 aflange køfter
tabbouleh: 9 små blade
forrolls: 4 almindelige; rul 4 i dobbelt; 4 dobbelte; fire sprøde
pannacotta: fire glas|ét glas; fire kopper|én kop
tiramisu: 6 stykker
cremebrulee: fire små forme|én lille form; fire små, lave forme|én lille, lav form
karbonader: to flade bøffer på|én flad bøf på; to bøffer på|én bøf på; to flade skiver|én flad skive; fire flade bøffer; to af dem|den ene
croque: fire skiver; seks tynde skiver; to stabler|én stabel
moussaka: to hold|ét hold; fem tykke skiver
oyakodon: Skil to af|Skil én af; de tre andre æg; to varme skåle|en varm skål
kungpao: to hold|ét hold
yakiudon: fire både
banhmi: to hold|ét hold
jambalaya: to hold|ét hold
shepherds: to hold|ét hold; fire små fade|ét lille fad
poke: to stykker|ét stykke; 6 firkanter
arme: 4 klodser
hytteostpandekager: 10 små pandekager; 8 tykke kager
chia: to glas|ét glas
kyllingwrap: 4 tynde cirkler
floedekartofler: otte firkanter
roedkaal: seks både
lammefrikadeller: 8 små frikadeller
rabarberlemonade: seks glas|ét glas; 6 tynde strimler|1 tynd strimmel
squashfritter: otte tern; to omgange|én omgang; otte flade kugler; to hold|ét hold
jordbaerlemonade: fire glas|ét glas
svampetoast: to tykke skiver|én tyk skive; to hold|ét hold
graeskarpasta: 2 hold|ét hold
roedbedeboeffer: 6 bøffer
gullasch: fire stykker|ét stykke
skovsvamperisotto: to hold|ét hold
jordskokkesuppe: to hold|ét hold
ossobuco: fire faste cylindre|én fast cylinder
bolleriselleri: to hold|ét hold
aebleskiver: 20 karameltern
nytaarstorsk: to stykker|ét stykke; to høje stykker|ét højt stykke
boefbearnaise: to tykke bøffer|én tyk bøf; to bøffer på|én bøf på; to hold|ét hold
stroganoff: to tykke bøffer|én tyk bøf; to hold|ét hold
flammkuchen: Del dejen i to. Rul hvert stykke|Rul dejen; Del dejen i to, og rul hvert stykke|Rul dejen; to tynde bunde|én tynd bund
muslinger: to hold|ét hold
wiener: to skiver|én skive
coqauvin: to hold|ét hold
hachis: fire stykker|ét stykke
cordonbleu: to stykker|ét stykke
fiskegratin: tre stykker|ét stykke; tre små fade|ét lille fad
fishchips: fire stykker; to hold|ét hold
saltimbocca: fire stykker; Del dejen i to|Del dejen i to
gnudi: 18 kugler; 16 kugler
cannelloni: fire stykker|ét stykke
oerred: to stykker|ét stykke
roegetlaks: fire skiver
hoensesalat: fire skiver
spidskaal: seks både
laksrillette: otte skiver; fire små, helt rene glas|ét lille, helt rent glas
rejemad: to tykke skiver|én tyk skive; fire pæne firkanter
kartoffelmad: fire skiver
nakke: fire tykke stykker
torskjordskok: to stykker|ét stykke
kaaldolmer: 8 stykker
groenkarry: 1 grøn chili uden kerner|grønne chilier uden kerner
massaman: fire store stykker|ét stort stykke
satay: 6 spyd
dandan: to varme skåle|en varm skål
okonomiyaki: to omgange|én omgang; to runde kager|én rund kage; to høje kager|én høj kage
misosuppe: to stykker|ét stykke
japanskkarry: to stykker|ét stykke
lavakage: fire smurte forme|én smurt form; fire små klatter|én lille klat
citronfromage: seks glas|ét glas; seks små forme|én lille form
cacio: Del dejen i to|Del dejen i to
puttanesca: Del dejen i to|Del dejen i to
limone: Del dejen i to|Del dejen i to
foraarspasta: Del dejen i to|Del dejen i to
`;
window.ANTAL = {}; T.trim().split('\n').forEach(l => { const k = l.indexOf(':'); window.ANTAL[l.slice(0, k)] = l.slice(k + 1).split(';').map(x => x.trim()).filter(Boolean).map(x => x.split('|')); });
window.HELE = new Set('bananbroed brownie mueslibar pizzasnegle focaccia rugbroed hindbaersnitter aebletaerte citronkage pavlova tomattaerte jordbaertaerte blommekage droemmekage brunsviger lagkage kanelstang tebirkes gulerodskage cheesecake cookies burgerbollerhjem morgenboller scones ciabatta profiteroles pebernoedder citrontaerte clafoutis leverpostej souffle quiche kanelsnegle fastelavnsboller heltkylling bagtselleri'.split(' '));
window.STEGE = new Set(['flaeskesteg', 'culotte', 'nakke', 'pulledpork']);
window.FADE = new Set('lasagne moussaka shepherds hachis cannelloni cassoulet maccheese enchiladas fiskegratin floedekartofler aeblekage baercrumble aeblecrumble tiramisu graeskkylling'.split(' '));

const ORD = ['nul', 'én', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni', 'ti', 'elleve', 'tolv'];
const TAL = { en: 1, et: 1, 'én': 1, 'ét': 1, to: 2, tre: 3, fire: 4, fem: 5, seks: 6, syv: 7, otte: 8, ni: 9, ti: 10, elleve: 11, tolv: 12 };
const FOERST = /(?<!\p{L})(\d+|én|ét|en|et|to|tre|fire|fem|seks|otte|ti)(?!\p{L})/iu;
/* flertal til ental, når der kun skal laves én */
const EN = { skiver: 'skive', boller: 'bolle', klatter: 'klat', firkanter: 'firkant', stykker: 'stykke', striber: 'stribe', kugler: 'kugle', toppe: 'top', cirkler: 'cirkel', kager: 'kage', bøffer: 'bøf', spyd: 'spyd', pandekager: 'pandekage', tern: 'tern', både: 'båd', tykke: 'tyk', tynde: 'tynd', små: 'lille', flade: 'flad', store: 'stor', pæne: 'pæn', runde: 'rund', løse: 'løs', aflange: 'aflang' };
const stort = (s) => s[0].toUpperCase() + s.slice(1), esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hel = (x) => Math.max(1, Math.round(x + 0.01));
/* ét led: "to bøffer" bliver til "fire bøffer" eller "én bøf" */
const led = ([a, b], f) => { const m = a.match(FOERST); if (!m) return a; const base = +m[1] || TAL[m[1].toLowerCase()], n = hel(base * f), ord = (k) => /\d/.test(m[1]) ? String(k) : ORD[k] || String(k);
  if (n === base) return a;
  if (base === 1) return ord(n) + ' ' + b;
  if (n === 1) return b || a.replace(FOERST, ord(1)).replace(/(?<=(?:1|én|ét|en|et) (?:\p{L}+ )*)\p{L}+/gu, o => EN[o] || o).replace(/^(én|1) (?=(?:\p{L}+ )?stykke(?!\p{L}))/u, (_, x) => x === '1' ? '1 ' : 'ét ');
  return a.replace(FOERST, ord(n)); };
/* "4 dl", "1½ spsk", "2-3 spsk" uden for klammerne */
const MAAL = /(?<![\d.,½¼¾\p{L}-])((?:\d+(?:,\d+)?)?[½¼¾]?)(?:-(\d+(?:,\d+)?[½¼¾]?))? (l|liter|dl|ml|g|spsk|tsk)(?!\p{L})/gu;
const BR = { '½': .5, '¼': .25, '¾': .75 }, TILML = { l: 1000, liter: 1000, dl: 100, ml: 1 };
const laes = (s) => { const m = s.match(/^(\d+(?:,\d+)?)?([½¼¾])?$/); return m && s ? (m[1] ? +m[1].replace(',', '.') : 0) + (BR[m[2]] || 0) : null; };
/* en form på 1 liter, en gryde på 5 liter og 2 spsk pr. person skal blive stående */
const FAST_FOER = /(?:form|fad|beholdere?|portioner|glas|gryde|krukke|skål)[^.,]{0,10} på (?:cirka |ca\. |mindst )?$/, FAST_EFTER = /^ (?:pr\.|per |til hver|på hver|til én|ad gangen)/;
const maal = (t, f, maengde) => t.replace(MAAL, (h, a, b, u, pos) => { const x = laes(a); if (x === null || !x || FAST_FOER.test(t.slice(0, pos)) || FAST_EFTER.test(t.slice(pos + h.length))) return h;
  const en = TILML[u] ? 'ml' : u, k = TILML[u] || 1, ud = (v) => maengde(v * k * f, en); if (!b) return ud(x);
  const p = ud(x), q = ud(laes(b)); if (p === q) return p; const eh = q.replace(/^[\d,½¼¾]+ /, ''); return p.endsWith(' ' + eh) && !/ og /.test(p + q) ? p.slice(0, -eh.length - 1) + '-' + q : q; });
/* navne i klammer: "to æggeblommer", "en halv citron", "100 ml kogende vand" */
const FLER = { citron: 'citroner', appelsin: 'appelsiner', 'løg': 'løg', 'æg': 'æg' }, broek = (x) => { const h = Math.floor(x), r = x - h; return (h || '') + (r ? { 0.25: '¼', 0.5: '½', 0.75: '¾' }[r] : ''); };
const navn = (n, f, maengde) => maal(n, f, maengde)
  .replace(/(?<!\p{L})(\d+|en|én|to|tre|fire|fem|seks) (ekstra )?(æggeblomme|æggehvide)r?(?!\p{L})/gu, (h, a, e, o) => { const k = hel((+a || TAL[a]) * f); return (/\d/.test(a) ? k : k === 1 ? 'én' : ORD[k] || k) + ' ' + (e || '') + o + (k > 1 ? 'r' : ''); })
  .replace(/(?<![\p{L}\d])(?:(?:en|et) (halvt?|kvart)|(1|[¼½¾])) (citron|appelsin|æg|løg)(?!\p{L})/gu, (h, d, a, o) => { const x = Math.max(.25, Math.round((d ? d === 'kvart' ? .25 : .5 : BR[a] || 1) * f * 4) / 4); return broek(x) + ' ' + (x > 1 ? FLER[o] : o); });
/* hele trinnets rå tekst, før varerne sættes ind */
const skaler = (id, t, f, maengde) => { if (!t || Math.abs(f - 1) < 0.001) return t; const A = window.HELE.has(id) ? [] : window.ANTAL[id] || [], gemt = [];
  A.slice().sort((x, y) => y[0].length - x[0].length).forEach(p => { t = t.replace(new RegExp('(?<![\\p{L}\\d½¼¾@])' + esc(p[0]) + '(?!\\p{L}| bagepapir| ad gangen)', 'giu'), (h, pos) => { const n = led(p, f); gemt.push(/^\p{Lu}/u.test(h) ? stort(n) : n); return '\u0001' + (gemt.length - 1) + '\u0002'; }); });
  t = t.split(/(\[[^\]]*\])/).map((d, i, D) => i % 2 ? /^ i hver/.test(D[i + 1] || '') ? d : '[' + d.slice(1, -1).split('+').map(x => { const k = x.indexOf(':'); return k < 0 ? x : x.slice(0, k + 1) + navn(x.slice(k + 1), f, maengde); }).join('+') + ']' : maal(d, f, maengde)).join('');
  return t.replace(/\u0001(\d+)\u0002/g, (_, i) => gemt[i]).replace(/ ,/g, ',').replace(/((?:ét hold|én omgang)[^.|]*?), (\d+(?:-\d+)? minutter) pr\. (?:hold|omgang)/g, '$1 i $2'); };
/* hvor mange portioner man reelt laver */
const portioner = (r, p) => window.HELE.has(r.id) ? Math.max(1, Math.ceil(p / r.p - 0.01)) * r.p : window.STEGE.has(r.id) ? Math.max(r.p, p) : p;
const valg = (r) => window.HELE.has(r.id) ? [1, 2, 3, 4].map(n => n * r.p) : window.STEGE.has(r.id) ? [r.p, r.p + 1, r.p + 2, r.p * 2] : null;
const besked = (r, p) => { const f = p / r.p; if (Math.abs(f - 1) < 0.001) return '';
  if (r.id === 'heltkylling') return `Du laver ${f} hele kyllinger. Sæt dem med luft imellem, og mål dem hver for sig.`;
  if (r.id === 'bagtselleri') return `Du bager ${f} hele knolde. Sæt dem med luft imellem. Tiden er den samme.`;
  if (window.HELE.has(r.id)) return `Du laver opskriften ${f} gange. Varer og mængder er til det hele. Del det i ${f} lige store dele, før du former eller fylder formen. Mål, antal stykker og bagetid gælder hver del.`;
  if (window.STEGE.has(r.id)) return 'Kødet er større end i opskriften og skal have længere tid. Gå efter temperaturen, ikke uret.';
  if (window.FADE.has(r.id)) return 'Vælg et fad, der passer til mængden. Laget skal være lige så højt som ellers, så passer tiden.';
  if (!r.steps.some(s => ['pande', 'gryde', 'simre', 'kog'].includes(s[1]))) return '';
  if (f >= 1.9) return 'Større mængde tager længere tid at brune og koge ind. Brug den største gryde, og steg i flere hold. Gå efter det, du ser, ikke uret.';
  if (f <= 0.55) return 'En lille mængde koger hurtigere ind. Brug en lille gryde, og hold øje til sidst.';
  return ''; };
OPS.forEach(r => { if (window.STEGE.has(r.id)) r.hel = true; });
/* en blomme eller en hvide kræver et helt æg. Varelisten må aldrig sige ½, når teksten siger 1 blomme */
const aeg = (r, m, f) => { if (Math.abs(f - 1) < 0.001) return m; const tekst = r.steps.map(s => s[4]).join(' '); if (!/blomme[rn]?(?!\p{L})|hvide[rn]?(?!\p{L})/u.test(tekst.replace(/blommer@|\[[^\]]*svesker[^\]]*\]/g, ''))) return m * f; let sum = 0;
  for (const [, d] of tekst.matchAll(/(?:\[|\+)æg@([^\]+]*)/g)) { const [q, lab = ''] = d.split(':'), tal = /blomme|hvide/.test(lab) ? [...lab.matchAll(/(?<!\p{L})(\d+|én|ét|en|et|to|tre|fire|fem|seks)(?!\p{L})/gu)].map(x => +x[1] || TAL[x[1]]) : []; sum += tal.length ? tal.reduce((a, x) => a + hel(x * f), 0) : parseFloat(q) * f || 0; }
  return Math.ceil(Math.max(m * f, sum) - .02); };
window.SKALA = { aeg, skaler, portioner, valg, besked, led };
})();
