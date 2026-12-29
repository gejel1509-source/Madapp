/* Motoren: portioner, tid, erstatninger og sletninger. Ingen skærm her, så den kan testes for sig. */
(() => {
const ML = { ml: 1, tsk: 5, spsk: 15 };
/* omregn mellem ml, tsk og spsk; null hvis det ikke giver mening */
const omregn = (m, fra, til) => fra === til ? m : ML[fra] && ML[til] ? m * ML[fra] / ML[til] : null;
const BROEK = [[0.13, '⅛'], [0.25, '¼'], [0.33, '⅓'], [0.5, '½'], [0.67, '⅔'], [0.75, '¾']];
const broek = (x) => {
  const h = Math.floor(x + 0.06), r = x - h;
  if (r < 0.07) return String(h || '⅛');
  const b = BROEK.reduce((a, c) => Math.abs(c[0] - r) < Math.abs(a[0] - r) ? c : a);
  return (h ? h : '') + b[1];
};
const komma = (x) => String(Math.round(x * 10) / 10).replace('.', ',');
/* pæn mængde: 1250 g -> 1,25 kg, 4 tsk -> 1⅓ spsk */
const maengde = (m, u) => {
  if (u === 'g' || u === 'ml') {
    const stor = u === 'g' ? 'kg' : 'l';
    if (m >= 1000) return String(Math.round(m / 50) / 20).replace('.', ',') + ' ' + stor;
    const n = m < 10 ? Math.max(1, Math.round(m)) : m < 50 ? Math.round(m) : m < 250 ? Math.round(m / 5) * 5 : Math.round(m / 10) * 10;
    if (u === 'ml' && n >= 100) return komma(n / 100) + ' dl';
    return n + ' ' + u;
  }
  /* kun mål, der findes som måleskeer: 1 spsk, 1 tsk, ½ og ¼ */
  if (u === 'tsk' && m >= 2.8) return maengde(m / 3, 'spsk');
  if (u === 'spsk' && m < 0.93) return maengde(m * 3, 'tsk');
  if (u === 'spsk' && m >= 8) return maengde(m * 15, 'ml');
  if (u === 'tsk' && m < 0.19) return '1 knivspids';
  if (u === 'tsk') { const n = m < 2 ? Math.round(m * 4) / 4 : Math.round(m * 2) / 2; return broek(n) + ' tsk'; }
  if (u === 'spsk') { if (m >= 4) return broek(Math.round(m * 2) / 2) + ' spsk'; const h = Math.floor(m + 0.12), r = m - h; if (r < 0.17) return h + ' spsk'; if (r > 0.42 && r < 0.59) return h + '½ spsk'; return h + ' spsk og ' + (r < 0.5 ? 1 : 2) + ' tsk'; }
  if (u === 'stk' && m > 1 && m - Math.floor(m) < 0.19) m = Math.floor(m);
  if (u === 'fed' || u === 'blade') return (m < 0.75 ? '½' : Math.round(m)) + ' ' + (u === 'blade' && Math.round(m) <= 1 ? 'blad' : u);
  return broek(m) + ' ' + u;
};
/* hele ting, som man faktisk deler dem i et køkken */
const halve = (m) => broek(Math.max(0.5, Math.round(m * 2) / 2)) + ' stk';
const stykTxt = (id, m) => {
  if (id === 'æg') return m < 0.17 ? '1 tsk pisket' : m < 0.42 ? '1 spsk pisket' : m > 2 ? Math.round(m + .01) + ' stk' : halve(m);
  if (id === 'laurbær' || id === 'nelliker') return Math.max(1, Math.round(m)) + ' stk';
  if (['chili', 'avocado', 'kanelstang', 'stjerneanis'].includes(id)) return halve(m);
  if (['citron', 'lime', 'appelsin'].includes(id)) return m < 0.19 ? '1 lille båd' : m < 0.9 ? broek(Math.round(m * 4) / 4) + ' stk' : halve(m);
  return maengde(m, 'stk');
};
const og = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' og ' + a[a.length - 1];

/* erstatninger til en vare i en bestemt opskrift, uden dem der allerede er i retten */
const erstatninger = (r, id, alleredeBrugt = []) => {
  const egne = r.sub && r.sub[id];
  const liste = egne ? egne.split(';').map(x => { const [i, f, w, u] = x.split('~'); return { i, f: +f, w, u }; }) : (ING[id] ? ING[id].subs : []);
  const har = new Set(r.ing.map(x => x[0]).concat(alleredeBrugt));
  return liste.filter(s => !har.has(s.i));
};

const KOMP = {
  syre: 'Retten mangler nu syre. Smag til med citron eller et par dråber eddike lige før servering.',
  salt: 'Den salte del er væk. Smag til med lidt ekstra salt.',
  umami: 'Dybden er væk. ½ tsk sojasauce eller lidt parmesan pr. portion henter den igen.',
  fedt: 'Fedtet bar smagen. Rør en skefuld god olie eller smør i til sidst.',
  sødme: 'Lidt af sødmen er væk. En knivspids sukker eller honning runder af.',
  stærk: 'Styrken er væk. Friskkværnet peber giver lidt bid.',
  friskhed: 'Den mangler noget friskt til sidst. Revet citronskal eller en håndfuld urter løfter den.',
  sprød: 'Det sprøde er væk. Ristede nødder, kerner eller rasp giver kontrasten tilbage.',
  jævner: 'Uden jævning bliver den tyndere. Kog lidt længere ind uden låg.'
};
const ROLLER = ['salt', 'syre', 'fedt', 'sødme', 'umami', 'friskhed', 'sprød', 'stærk'];

/* Ord i den løbende tekst, som også peger på en vare ("kartoflerne", "fisken"). De skifter med, når varen byttes. */
const ORD = {
  kartoffel: 'kartoflerne kartofler', løg: 'løgene løget løg', rødløg: 'løgene', hvidløg: 'hvidløget hvidløg', skalotteløg: 'løgene', gulerod: 'gulerødderne gulerødder', ris: 'risene ris', basmatiris: 'risene', risottoris: 'risene', grødris: 'risene',
  spaghetti: 'pastaen pasta', penne: 'pastaen pasta', makaroni: 'pastaen', tagliatelle: 'pastaen', fusilli: 'pastaen pasta', smør: 'smørret smør', sukker: 'sukkeret sukker', laks: 'fisken', torsk: 'fisken', rødspætte: 'fisken', æg: 'æggene ægget æg blommerne blommen hviderne hviden', bacon: 'baconen bacon',
  kikærter: 'kikærterne kikærter', aubergine: 'auberginerne auberginen aubergine', champignon: 'svampene', 'fast tofu': 'tofuen', citron: 'citronsaften citronsaft citronen citron', lime: 'limesaften limen', persille: 'persillen persille', nudler: 'nudlerne nudler', risnudler: 'nudlerne nudler', udonnudler: 'nudlerne',
  fløde: 'fløden fløde', mælk: 'mælken', spidskål: 'kålen kål', tomat: 'tomaterne', rejer: 'rejerne', 'grønne bønner': 'bønnerne', 'hvide bønner': 'bønnerne', 'sorte bønner': 'bønnerne', æble: 'æblerne æbler', agurk: 'agurkerne agurken agurker', sojasauce: 'sojaen', linser: 'linserne', 'grønne linser': 'linserne', spinat: 'spinaten',
  makroner: 'makronerne makroner', husblas: 'husblassen husblas', kapers: 'kapers', kokosmælk: 'kokosmælken', ansjos: 'ansjoserne ansjoser', flormelis: 'flormelissen', appelsin: 'appelsinfileter', broccoli: 'broccolien', karry: 'karryen', banan: 'bananerne', græskar: 'græskarret græskarkødet', squash: 'squashen', flæsk: 'flæsket', 'flæsk i ét stykke': 'flæsket',
  hytteost: 'hytteosten', chokolade: 'chokoladen', pølse: 'pølsen', mel: 'melet', 'kylling, hel': 'kyllingen', kyllingebryst: 'kyllingen kylling', kyllingelår: 'kyllingen', kyllingeskrog: 'skroget', tun: 'tunen', ørred: 'fisken', 'røget laks': 'laksen', blåmuslinger: 'muslingerne muslinger', andelår: 'lårene', 'and, hel': 'anden', svinelever: 'leveren', marcipan: 'marcipanen', nori: 'tangen'
};
const KOED = ['svinekæber', 'bøf', 'andebryst', 'hakket oksekød', 'hakket svinekød', 'hakket kylling', 'hakket lammekød', 'kyllingeoverlår', 'overlår med skind', 'kyllingebryst', 'kyllingelår', 'svinemørbrad', 'oksebov', 'nakkefilet', 'stegt kød, rest', 'svinekam med svær', 'culotte', 'kalveschnitzel', 'spareribs'];
const ordFor = (r) => {
  if (r._ord) return r._ord;
  const ids = r.ing.map(x => x[0]), ud = {}, optaget = {};
  const giv = (id, ord) => ord.split(' ').forEach(o => { optaget[o] = (optaget[o] || 0) + 1; ud[o] = id; });
  ids.forEach(id => ORD[id] && giv(id, ORD[id]));
  const koed = ids.filter(i => KOED.includes(i)); if (koed.length === 1) giv(koed[0], 'kødet');
  const olie = ids.filter(i => /olie$/.test(i) && i !== 'sesamolie' && i !== 'chiliolie'); if (olie.length === 1) giv(olie[0], 'olien');
  const fond = ids.filter(i => /fond$/.test(i)); if (fond.length === 1) giv(fond[0], 'fonden');
  const ost = ids.filter(i => ['parmesan', 'cheddar', 'gruyère', 'pecorino', 'mozzarella', 'feta'].includes(i)); if (ost.length === 1) giv(ost[0], 'osten ost');
  Object.keys(optaget).forEach(o => { if (optaget[o] > 1) delete ud[o]; });
  const alle = Object.keys(ud).sort((a, b) => b.length - a.length);
  return r._ord = { ud, re: alle.length ? new RegExp('(?<![\\p{L}\\[])(' + alle.join('|') + ')(?![\\p{L}])', 'gu') : null };
};
/* skifter løse ord i tekst uden for klammer. slettet = har teksten nævnt noget slettet */
const loese = (r, t, vis, mrk) => {
  const o = ordFor(r); let slettet = false;
  if (!o.re) return { t, slettet };
  const ud = t.split(/(\[[^\]]*\])/).map((d, i) => i % 2 ? d : d.replace(o.re, (ord, _g, pos, hel) => {
    const v = vis[o.ud[ord]];
    if (!v) { slettet = true; return ord; }
    if (!v.byttet) return ord;
    const n = mrk(v.navn, v); return n;
  })).join('');
  return { t: ud, slettet };
};

/* Fjerner det led, hvor en slettet vare stod (markeret med ∅), og lader resten af sætningen stå. */
const LED = /^(til |så |mens |når |og |hvis |uden |for |men |indtil |ca\.|\d|lad |hæld |krydr |brun |steg |vend |pisk |rør |tag |skær |kog |læg |drys |smag |stil |blend |sæt |skru |svits |rist |fyld |bag |rul |mas |hak |tilsæt |varm |server |top |dup |knus )/;
/* efterladte udsagnsord, når deres genstand er slettet */
const HALE = /,? og (drys|top|server|smag|smag til|krydr|vend|slut|pynt|tilsæt|gnid|dryp|pisk|rør|riv|saml|spæd)( det| den| dem| over| i| af)?\.$/;
const TOM = /^(Drys|Top|Server|Servér|Smag|Smag til|Krydr|Vend|Saml|Slut|Pynt|Rør|Tilsæt|Gnid|Dryp|Riv|Fyld|Læg|Skær|Steg|Varm|Pisk|Bland|Kom|Hæld|Rist|Svits|Spæd|Så|Kog|Bag|Brun)( det hele| det| den| dem| i| over| godt| hårdt| fint| groft| på| ud| rundt)*[.,]/;
const VERBER = /^(Tilsæt|Rør|Vend|Bland|Pisk|Kom|Drys|Top|Server|Servér|Smag|Svits|Rist|Kog|Blend|Fyld|Læg|Steg|Skær|Brun|Slut|Hak|Riv|Krydr|Knus|Stød|Varm|Smuldr|Smelt|Mas|Gnid|Rul)/;
const lap = (s) => {
  let vagt = 0;
  while (s.includes('∅') && vagt++ < 12) {
    const pos = s.indexOf('∅'), foer = s.slice(0, pos), efter = s.slice(pos + 1);
    /* næste skel efter hullet */
    const m = efter.match(/(, og |, | og | sammen med | med |\.$)/), skel = m ? m[0] : '', rest = m ? efter.slice(m.index + skel.length) : '';
    /* led foran hullet: sidste bindeord */
    const bind = [...foer.matchAll(/(, og |, | og | sammen med | med | i | over | på | til | under )/g)].pop();
    const start = bind ? bind.index : -1, ord = bind ? bind[0] : '';
    const punktum = (x) => x.replace(/\s+$/, '').replace(/,$/, '') + (/[.!]$/.test(x.trim()) ? '' : '.');
    const ting = (skel === ', ' && !LED.test(rest)) || skel === ' og ' || skel === ' med ' || skel === ' sammen med ';
    if (start < 0) { /* hullet er sætningens hovedled */
      if (!(VERBER.test(foer) && (skel === ' og ' || (skel === ', ' && !LED.test(rest))) && /§/.test(rest))) {
        /* måske er der en selvstændig sætning bagefter */
        const k = efter.indexOf(', og '); const senere = k >= 0 ? efter.slice(k + 5) : '';
        if (/§/.test(senere) && !/^(vend|tag|lad|rør i|server|dup|drys resten)/.test(senere)) { s = senere[0].toUpperCase() + senere.slice(1); continue; }
        return null;
      }
      s = foer.match(/^\S+( til med)? ?/)[0] + rest; continue;
    }
    if (skel === '.' || !skel) { s = punktum(foer.slice(0, start)); continue; }
    const tilfoej = [', ', ' og ', ', og '].includes(ord);
    if (tilfoej) {
      if (ord === ', og ') { /* egen sætning: den ryger, resten bliver */ s = skel === ', og ' ? foer.slice(0, start) + skel + rest : punktum(foer.slice(0, start)) + ''; continue; }
      s = foer.slice(0, start) + skel + rest; continue;
    }
    /* forholdsord: "med ∅ og B" -> "med B",  "i ∅, til de er" -> ", til de er" */
    s = (skel === ' og ' || (skel === ', ' && !LED.test(rest))) ? foer.slice(0, start) + ord + rest : foer.slice(0, start) + skel + rest;
  }
  return s;
};

/* tekst med [vare+vare], [vare:udtryk] og {valgfri del}. mrk pakker et navn ind (fx i <b>) */
/* én af noget: 1 ansjos og ikke 1 ansjoser */
const ENTAL = { ansjoser: 'ansjos', laurbærblade: 'laurbærblad', limeblade: 'limeblad', 'friske majskolber': 'frisk majskolbe', 'hele nelliker': 'hel nellike', isterninger: 'isterning', burgerboller: 'burgerbolle', citrongræs: 'stængel citrongræs', rispapir: 'stykke rispapir', 'store tortillas': 'stor tortilla', 'små tortillas': 'lille tortilla' };
/* og flere af noget: 2 appelsiner og ikke 2 appelsin */
const FLERTAL = { appelsin: 'appelsiner', citron: 'citroner', avocado: 'avocadoer', 'frisk chili': 'friske chilier', kanelstang: 'kanelstænger', citrongræs: 'stængler citrongræs', rispapir: 'stykker rispapir' };
const ental = (a, n) => /^(1|[½¼¾]) stk$/.test(a) ? ENTAL[n] || n : /^([2-9]|\d\d)[½¼¾]? stk$/.test(a) && FLERTAL[n] || n;
/* samme regel på varelisten: 1 stk ansjos og 2 stk appelsiner */
const listeNavn = (v) => { const n = ental(v.txt, v.navn); return /^(stængel|stængler|stykke|stykker) /.test(n) ? v.navn : n; };
/* "lunt vand" og "friske bær" skal have deres mængde med. "et halvt løg" og "ricottaen" siger det selv */
const medMaal = (mm, navn) => /(g|ml|spsk|tsk)$/.test(mm) && !/^(et|en|to|tre|fire|\d+)\b/.test(navn) && !/(en|(?<!^rev)et|ene|erne|stilke)$/.test(navn.split(/[ ,]/)[0]);
/* "salt og 5 g mynte og 2 tsk eddike" bliver til "salt, 5 g mynte og 2 tsk eddike": kun det sidste led får "og" */
/* "2 spsk og 2 tsk tahin" er én mængde og røres ikke, og mængden kan stå i <b> */
const MGD = '(?:<b>)?(?:\\d|[½¼¾⅓⅔]|saften af|et nip|lidt )', REMSE = new RegExp('(?<![\\d½¼¾⅓⅔] (?:spsk|tsk|dl|l|kg)),? og (?=' + MGD + '((?:(?:spsk|dl|l|kg) og|[^.,]){0,400}?)(?<! (?:spsk|dl|l|kg)) og (?:' + MGD + '|(?:<b>)?revet skal|(?:<b>)?saft og))', 'gu');
/* "løg og gulerødder i store stykker og 2 laurbærblade" bliver stående, for stykkerne gælder begge dele */
const remse = (t) => t.replace(REMSE, (og, midt) => / (?:i|med|på|ved|appelsinen) /.test(midt.replace(/<[^>]*>/g, '') + ' ') ? og : ', ');
/* "citronsaft" siger ikke hvor meget. "saften af ½ citron" gør. foer og efter er teksten rundt om varen */
const FRUGT = { citron: 'citroner', lime: 'limefrugter', appelsin: 'appelsiner' };
const saftMaal = (id, a, navn, foer, efter) => {
  if (a === '1 lille båd' && FRUGT[id] && /^(?:revet )?\S+skal$/.test(navn)) return /(?:^|[ |.])riv $/i.test(foer) ? 'lidt ' + id + 'skal' : 'lidt revet ' + id + 'skal';
  if (a === '1 lille båd' && (navn === id + 'saft' || navn === id + 'saften')) return 'saften af 1 lille båd ' + id;
  const m = /^(\S+) stk$/.exec(a || ''); if (!m || /(?:\d|[½¼¾]|spsk|tsk|lidt|nip|knivspids|dråber?) ?$/.test(foer) || /^ (?:af|fra) /.test(efter)) return null;
  if (id === 'æg') return /^æggeblommer?$|^æggehvider?$/.test(navn) ? m[1] + ' ' + navn.replace(/r$/, '') + (m[1] === '1' ? '' : 'r') : null;
  if (!FRUGT[id] || !/[\d½¼¾]/.test(m[1])) return null;
  const f = m[1] + ' ' + (/^(?:1|[½¼¾]|1[½¼¾])$/.test(m[1]) ? id : FRUGT[id]);
  if (/(?: (?:af|fra)|^Skræl|[|.] ?Skræl) $/.test(foer) && (navn === id + 'en' || navn === FRUGT[id])) return f;
  if (/(?:^|[ |.])riv $/i.test(foer) && /^(?:revet )?\S+skal$/.test(navn)) return 'skal af ' + f;
  if (navn === id + 'saft' || navn === id + 'saften') return 'saften af ' + f;
  if (navn === 'varm ' + id + 'saft') return 'den varme saft af ' + f;
  if (navn === id + 'saft og revet skal') return 'saft og revet skal af ' + f;
  if (navn === 'revet ' + id + 'skal' || navn === id + 'skal' || navn === id + 'skal, revet') return 'revet skal af ' + f;
  if (/^saft og skal af /.test(navn)) return 'saft og revet skal af ' + f;
  return null;
};
const saetning = (r, s, vis, mrk) => {
  const brugt = [], navne = [], maal = [];
  const klammer = (t) => t.replace(/\[([^\]]+)\]/g, (hel, inde, hvor) => {
    /* hver vare kan have sit eget ord: [smør@20g+citron@0.25stk:citronsaft] */
    const n = inde.split('+').map(del => { const k = del.indexOf(':'), [id, mm] = (k < 0 ? del : del.slice(0, k)).split('@'), v = vis[id]; if (!v) return null; brugt.push(id); const a = mm && v.dl(mm); if (a) maal.push([id, a]); const navn = k > 0 && !v.byttet ? del.slice(k + 1) : v.navn, saft = k > 0 && !v.byttet && saftMaal(id, a, navn, t.slice(0, hvor), del === inde.split('+').pop() ? t.slice(hvor + hel.length) : ''); return mrk(saft ? saft : a && (k < 0 || v.byttet || medMaal(mm, navn)) ? a.replace(/ stk$/, '') + ' ' + ental(a, navn) : navn, v); }).filter(Boolean);
    if (!n.length) return '∅';
    navne.push(og(n)); return '§' + (navne.length - 1) + '§';
  });
  const l = loese(r, s, vis, mrk);
  let lapPet = false, t = l.t.replace(/\{([^}]*)\}/g, (_, del) => { const x = klammer(del); return x.includes('∅') ? '' : x; });
  t = klammer(t);
  if (t.includes('∅')) { lapPet = true; t = lap(t); if (t) { t = t.replace(HALE, '.').replace(/, (drys|krydr|vend dem|top|smag til)(?=,)/g, '').replace(/^Smag til (?!med|§)/, 'Smag til med ').replace(/^Drys (§\d+§), og stil den/, 'Stil $1').replace(/^(Rør|Pisk|Vend) ([^,.]*§\d+§)\.$/, (_, v, x) => v + ' ' + x + (/ og /.test(x) || navne.some((n, i) => x.includes('§' + i + '§') && / og /.test(n)) ? ' sammen.' : ' i.')).replace(/^Så §.*$/, '').replace(/^Dyp §\d+§\.$|^Læg §\d+§\.$/, ''); if (!t || (TOM.test(t) && !/§/.test(t))) t = null; } }
  if (t === null || !t.trim()) return null;
  /* en sætning, der kun handler om noget slettet, ryger helt ud */
  if (l.slettet && !/§/.test(t) && !t.includes(',')) return null;
  const med = new Set([...t.matchAll(/§(\d+)§/g)].map(m => +m[1]));
  t = t.replace(/§(\d+)§/g, (_, i) => navne[i]).replace(/\s+([.,])/g, '$1').replace(/ {2,}/g, ' ').trim();
  t = remse(t);
  return { t: t[0].toUpperCase() + t.slice(1), maal, brugt: brugt.filter(id => { const v = vis[id]; return navne.some((n, i) => med.has(i) && n.includes(mrk(v.navn, v))) || true; }), slettet: l.slettet, rettet: s.includes('[') && lapPet };
};
/* "Kog [ris] imens" skrevet i et tip er en handling og flyttes op i trinnet */
const ret = (s) => {
  if (!/\[/.test(s[5] || '')) return s;
  const d = s[5].split(/(?<=[.!?])\s+/), op = d.filter(x => x.includes('['));
  return [s[0], s[1], s[2], s[3], s[4] + '|' + op.join('|'), d.filter(x => !x.includes('[')).join(' ')];
};
OPS.forEach(r => { r.steps = r.steps.map(ret); ['fast', 'slow'].forEach(k => r[k] && r[k].rep && Object.keys(r[k].rep).forEach(i => r[k].rep[i] = ret(r[k].rep[i]))); });

/* mild madlavning: de stærke varer dæmpes, og resten kan serveres ved siden af */
const DAEMP = { chili: .5, chiliflager: .5, cayennepeber: .5, sriracha: .5, chiliolie: .5, 'tørrede chilier': .5, 'chipotle': .5, gochujang: .7, doubanjiang: .7, 'rød karrypasta': .7, szechuanpeber: .6 };
const byg = (r0, st = {}, mrk = (n) => n) => {
  const r = UDGAVE(r0, st);
  const p = SKALA.portioner(r, st.p || r.p), faktor = p / r.p, del = new Set(st.del || []), byt = st.byt || {}, tid = r[st.tid] ? st.tid : 'normal';
  const advarsler = [], justeret = [];
  /* grupper: resten dækker for det slettede, højst 50 % mere */
  const grp = {};
  r.ing.forEach(([id, m, u, g]) => { if (g && g !== '!' && u === 'g') { grp[g] = grp[g] || { alt: 0, rest: 0 }; grp[g].alt += m; if (!del.has(id)) grp[g].rest += m; } });
  const vis = {}, ing = [];
  r.ing.forEach(([id, m, u, g]) => {
    const x = ingOf(id);
    if (del.has(id)) { if (g === '!') advarsler.push('Du har slettet en hovedingrediens (' + x.n + '). En erstatning giver en bedre ret.'); return; }
    let mg = id === 'æg' && u === 'stk' && !byt[id] ? SKALA.aeg(r, m, faktor) : m * faktor, enh = u, navn = x.n, note = '', vareId = id, op = false;
    const G = g && g !== '!' && grp[g];
    if (G && u === 'g' && G.rest < G.alt && G.rest > 0) { mg *= Math.min(1.5, G.alt / G.rest); op = true; justeret.push(x.n); }
    const b = byt[id] && erstatninger(r, id).find(s => s.i === byt[id]);
    if (b) {
      const y = ingOf(b.i); vareId = b.i; navn = y.n; note = b.w;
      if (b.u) { const basis = BASIS[id] || 'g', k = omregn(mg, u, basis); mg = (k === null ? mg : k) * b.f; enh = b.u; } else mg *= b.f;
    }
    /* en delmængde fra teksten ("30g") regnes om med samme faktorer som hele varen */
    const dl = (t) => { const a = t.match(/^([\d.]+) ?(\D+)$/); let q = +a[1] * faktor, eh = a[2]; if (b) { if (b.u) { const basis = BASIS[id] || 'g', k = omregn(q, eh, basis); q = (k === null ? q : k) * b.f; eh = b.u; } else q *= b.f; } if (DAEMP[vareId]) q *= st.styrke === 'mild' ? DAEMP[vareId] : st.styrke === 'stærk' ? 1.4 : 1; return eh === 'stk' ? stykTxt(vareId, q) : maengde(q, eh); };
    const y = ingOf(vareId), mild = st.styrke === 'mild' && DAEMP[vareId] && r.id !== 'chiliolie' && r.id !== 'karrypasta'; if (mild) mg *= DAEMP[vareId];
    if (st.styrke === 'stærk' && DAEMP[vareId]) mg *= 1.4;
    const v = { id, vareId, navn, dl, m: mg, u: enh, txt: enh === 'stk' ? stykTxt(vareId, mg) : maengde(mg, enh), stk: enh === 'g' && y.pc && mg >= y.pc * 0.4 ? 'ca. ' + broek(Math.max(0.5, Math.round(mg / y.pc * 2) / 2)) + ' stk' : '', note, byttet: !!b, op, mild, hoved: g === '!', r: y.r, a: y.a, alkohol: y.r.includes('alkohol') };
    vis[id] = v; ing.push(v);
  });
  /* trin */
  const T = tid === 'normal' ? {} : r[tid], skip = new Set(T.skip || []);
  let spildt = 0; const steps = [], notevist = new Set();
  r.steps.forEach((s0, i) => {
    if (skip.has(i)) return;
    const s1 = (T.rep && T.rep[i]) || s0, s = faktor === 1 ? s1 : Object.assign(s1.slice(), s1 /* tider og del følger med */, s1.map((x, k) => typeof x === 'string' && ![1, 6].includes(k) ? SKALA.skaler(r.id, x, faktor, maengde) : x)), ny8 = s.length === 8, [titel, tek, varme, min, tekst] = s, tip = ny8 ? '' : s[5];
    const dele = tekst.split('|').map(x => saetning(r, x, vis, mrk)).filter(Boolean);
    if (!dele.length) { spildt += min; return; }
    const brugt = [...new Set(dele.flatMap(d => d.brugt))];
    const noter = brugt.filter(id => vis[id].byttet && vis[id].note && !notevist.has(id)).map(id => { notevist.add(id); return vis[id].navn[0].toUpperCase() + vis[id].navn.slice(1) + ': ' + vis[id].note; });
    if (dele.some(d => d.slettet)) noter.push('Noget af teksten nævner en ingrediens, du har slettet. Spring den del over.');
    const let1 = (q) => (q || '').split(/(?<=[.!?])\s+/).map(x => loese(r, x, vis, n => n)).filter(x => !x.slettet).map(x => x.t).join(' '), tipUd = let1(tip);
    steps.push({ titel: loese(r, titel, vis, n => n).t, id: s1[0], tek, varme, min, s: dele.map(d => d.t), tip: tipUd, brugt, noter, nr: i, rettet: dele.some(d => d.rettet) || dele.length < tekst.split('|').length, ...(ny8 ? { se: let1(s[5]), hv: let1(s[6]), galt: let1(s[7]), del: s.del, fra: s.fra, slut: s.slut, k: s.k, giv: s.giv, tag: s.tag, straks: s.straks, foer: s.foer, pas: s.pas, ny: s.ny, maal: dele.flatMap(d => d.maal) } : {}) });
  });
  /* noget kan være blevet overflødigt, fordi det hørte til det slettede */
  const iBrug = new Set(steps.flatMap(s => s.brugt)); ing.forEach(v => v.ledig = !iBrug.has(v.id));
  const ledige = ing.filter(v => v.ledig).map(v => v.navn);
  if (ledige.length) advarsler.push(og(ledige)[0].toUpperCase() + og(ledige).slice(1) + ' hørte til det, du har slettet, og bruges ikke længere i trinnene.');
  /* smagsbalance før og nu */
  const har = (rol) => ing.filter(v => v.r.includes(rol) || (rol === 'salt' && v.vareId === 'salt'));
  const foerR = (rol) => r.ing.some(([id]) => ingOf(id).r.includes(rol));
  const balance = ROLLER.map(rol => ({ rol, fra: har(rol).map(v => v.navn), foer: foerR(rol) }));
  const raad = Object.keys(KOMP).filter(rol => foerR(rol) && !har(rol).length).map(rol => KOMP[rol]);
  if (justeret.length) raad.unshift('Mængden af ' + og(justeret) + ' er sat op, så retten fylder det samme.');
  if (ing.some(v => v.mild)) raad.push('Styrken er sat ned til mild. Stil ' + og(ing.filter(v => v.mild).map(v => v.navn)) + ' på bordet, så den, der vil, kan tage mere.');
  const min0 = T.min || r.min, idag = steps.filter(s => !s.foer), foer = steps.filter(s => s.foer);
  return { r, p, skala: SKALA.besked(r, p), tid, ing, steps: idag, foer, frem: r.frem, min: Math.max(5, r.valgt ? r.frem + Math.max(...idag.map(s => s.fra), 0) : min0 - spildt), act: Math.min(T.min || r.act, r.act), balance, raad, advarsler, note: T.note || '', alkohol: ing.some(v => v.alkohol) };
};
/* bytter al alkohol ud med den første alkoholfri erstatning */
const udenAlkohol = (r, byt = {}) => { const b = { ...byt }; r.ing.forEach(([id]) => { if (ingOf(id).r.includes('alkohol')) { const s = erstatninger(r, id)[0]; if (s) b[id] = s.i; } }); return b; };
/* det, der skal siges højt: rettens egen advarsel, og at frosne bær skal koges */
const advarsel = (r, b) => [r.niv && r.niv.warn || r.warn || '', b && b.ing.some(x => x.vareId === 'bær') ? 'Frosne bær skal koge i 1 minut, før du spiser dem, også hvis de skal bruges kolde. Friske bær skal bare skylles.' : ''].filter(Boolean).join(' ');
const tidstekst = (m) => m < 60 ? m + ' min' : m >= 1440 ? Math.round(m / 1440) + ' døgn' : Math.floor(m / 60) + ' t' + (m % 60 ? ' ' + Math.round(m % 60) + ' min' : '');
/* Årstider. Måneder 1-12 pr. dansk råvare (friland og godt lager). Kilde og metode står på siden Kilder. */
const SAES = ['vinter', 'forår', 'sommer', 'efterår'];
const saesonNu = (d = new Date()) => { const m = d.getMonth() + 1; return m === 12 || m < 3 ? 'vinter' : m < 6 ? 'forår' : m < 9 ? 'sommer' : 'efterår'; };
const MND = { vinter: [12, 1, 2], forår: [3, 4, 5], sommer: [6, 7, 8], efterår: [9, 10, 11] };
/* hvor mange af sæsonens tre måneder varen er god i: 0-3 */
const varesaeson = (id, sa) => { const m = window.SAESON[id]; return m ? MND[sa].filter(x => m.includes(x)).length : null; };
/* Rettens årstider: vægtet efter hvor meget de sæsonbestemte råvarer fylder, plus rettens væsen (tung, kold, grill). */
const rettensSaeson = (r) => {
  if (r._sa) return r._sa;
  const fast = window.RETSAESON[r.id];
  const vaerd = {}; const g = r.ing.filter(([id]) => window.SAESON[id]).map(([id, m, u, gr]) => { const x = ingOf(id), gram = u === 'g' ? m : u === 'stk' || u === 'bundt' ? m * (x.pc || 80) : 10; return [id, Math.min(gram, 900) * (gr === '!' ? 1.5 : 1)]; }).filter(x => x[1] >= 60);
  const sum = g.reduce((a, x) => a + x[1], 0);
  SAES.forEach(sa => vaerd[sa] = sum ? g.reduce((a, [id, v]) => a + v * varesaeson(id, sa) / 3, 0) / sum : null);
  const i = fast ? fast.split(' ') : SAES.filter(sa => vaerd[sa] === null || vaerd[sa] >= 0.6);
  const liste = i.includes('alle') || !i.length ? SAES : i;
  return r._sa = { liste, hele: liste.length === 4, vaerd, raavarer: (sa) => g.filter(([id]) => varesaeson(id, sa) >= 2).map(x => x[0]), ude: (sa) => r.ing.filter(([id, , , gr]) => varesaeson(id, sa) === 0).map(x => x[0]) };
};
/* bedste sæsonbytte: den første erstatning, som selv er i sæson (eller ikke har nogen) */
const saesonbytte = (r, id, sa) => { const e = erstatninger(r, id); return e.find(s => varesaeson(s.i, sa) >= 2) || null; };
window.MOTOR = { listeNavn, udgave: UDGAVE, SAES, MND, saesonNu, varesaeson, rettensSaeson, saesonbytte, byg, erstatninger, maengde, omregn, og, udenAlkohol, advarsel, tidstekst, KOMP };
})();
