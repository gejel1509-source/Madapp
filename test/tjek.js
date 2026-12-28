/* Kør: node test/tjek.js  - prøver alle erstatninger, sletninger, tider og portioner i alle opskrifter */
const fs = require('fs'), path = require('path');
global.window = global;
for (const f of ['ingredienser', 'ingredienser2', 'saeson', 'opskrifter', 'opskrifter2', 'opskrifter3', 'opskrifter4', 'opskrifter5', 'fagord', 'niveau', 'byggesten', ...fs.readdirSync(path.join(__dirname, '../js')).filter(x => /^loeft\d+\.js$/.test(x)).map(x => x.slice(0, -3)).sort((a, b) => a.slice(5) - b.slice(5)), 'laer', 'antal', 'motor']) (0, eval)(fs.readFileSync(path.join(__dirname, '../js/' + f + '.js'), 'utf8'));
const fejl = [], obs = [], tabt = [], hoved = [], sæsontal = [], tekster = new Set(); let g; let n = 0;
const E = (r, t) => fejl.push(r.id + ': ' + t);
const TEK_OK = ['skær', 'pande', 'gryde', 'ovn', 'simre', 'rør', 'pisk', 'hvil', 'smag', 'anret', 'kog', 'marinér', 'dej', 'blend', 'si', 'køl'];
const TR = ['fed', 'stærk', 'syrlig', 'cremet', 'sød', 'umami', 'salt', 'fisk', 'urter', 'mørk', 'bitter', 'neutral'];
const ids = new Set(OPS.map(r => r.id));
if (ids.size !== OPS.length) fejl.push('dublerede id');
const UNDTAG = new Set(['vand', 'is', 'natron']);
const lydefri = (r, b, hvad) => { n++;
  b.steps.forEach(s => s.s.concat(s.tip || '', s.titel).forEach(t => { if (/[∅§\[\]{}|]|undefined|NaN|null|  | \.| ,|\bog og\b|,\s*,/.test(t)) E(r, hvad + ' -> "' + t + '"'); }));
  b.ing.forEach(v => { if (/undefined|NaN|Infinity/.test(v.txt + v.navn) || !(v.m > 0)) E(r, hvad + ' mængde ' + v.id + ' ' + v.txt); });
  if (!b.steps.length && b.ing.some(v => v.hoved)) E(r, hvad + ' ingen trin tilbage'); };
/* en løftet ret prøves på alle tre niveauer */
/* DEL=0/3 kører den første tredjedel af retterne, så delene kan køre samtidig. Uden DEL køres alt */
const [DEL, AF] = (process.env.DEL || '0/1').split('/').map(Number), KUN = process.env.KUN && process.env.KUN.split(','), MINE = OPS.filter((r, i) => KUN ? KUN.includes(r.id) : i % AF === DEL);
for (const r of MINE.flatMap(r => r.niv ? [0, 1, 2].map(n => Object.assign(UDGAVE(r, { niv: n }), { id: r.id })) : [r])) {
  const har = new Set(r.ing.map(i => i[0]));
  if (har.size !== r.ing.length) E(r, 'samme ingrediens to gange');
  if (!r.steps.every(s => s.length === (r.niv ? 8 : 6) && TEK_OK.includes(s[1]) && s[2] >= 0 && s[2] <= 9 && s[3] > 0)) E(r, 'forkert trin ' + JSON.stringify(r.steps.find(s => s.length !== (r.niv ? 8 : 6) || !TEK_OK.includes(s[1]) || !(s[3] > 0))));
  r.tr.forEach(t => TR.includes(t) || E(r, 'ukendt egenskab ' + t));
  if (!r.ing.some(i => i[3] === '!')) obs.push(r.id + ': ingen hovedingrediens');
  const alle = [r.steps, ...['fast', 'slow'].map(k => Object.values((r[k] || {}).rep || {}))].flat();
  const brugt = new Set();
  alle.forEach(s => (s[4].match(/\[([^\]]+)\]/g) || []).forEach(k => { const i = k.slice(1, -1); i.split('+').map(x => x.split(/[@:]/)[0]).forEach(id => { brugt.add(id); if (!har.has(id)) E(r, 'trin bruger [' + id + '], som ikke er på listen'); }); }));
  har.forEach(id => { if (!ING[id]) E(r, 'ukendt vare ' + id); if (!brugt.has(id)) E(r, 'varen ' + id + ' bruges ikke i nogen trin'); });
  /* tid: summen af trin skal kunne rummes nogenlunde */
  const sum = r.steps.reduce((a, s) => a + s[3], 0); if (!r.niv && Math.abs(sum - r.min) > Math.max(12, r.min * 0.3)) obs.push(r.id + ': trin ' + sum + ' min, angivet ' + r.min);
  if (r.act > r.min) E(r, 'aktiv tid over samlet tid');
  if (r.fast && r.fast.min >= r.min) E(r, 'travl udgave er ikke hurtigere');
  ['normal', 'fast', 'slow'].forEach(tid => { if (tid !== 'normal' && !r[tid]) return;
    [1, 2, 3, 6, 12].forEach(p => lydefri(r, MOTOR.byg(r, { p, tid }), tid + ' p' + p));
    r.ing.forEach(([id, m, u]) => {
      const b = MOTOR.byg(r, { tid, del: [id] }); if (r.ing.length > 1) lydefri(r, b, tid + ' uden ' + id);
      if (tid === 'normal') { const h = b.ing.filter(v => v.ledig).map(v => v.id); if (h.length) (g = r.ing.find(x => x[0] === id)[3] === '!' ? hoved : tabt).push(r.id + ' uden ' + id + ' mister ' + h.join('+')); }
      if (tid === 'normal' && process.argv[2] === '-t') MOTOR.byg(r, { del: [id] }).steps.forEach(s => s.s.forEach(t => tekster.add(r.id + ' −' + id + ': ' + t)));
      const subs = MOTOR.erstatninger(r, id);
      if (tid === 'normal' && subs.length < 2 && !UNDTAG.has(id)) E(r, 'kun ' + subs.length + ' erstatninger for ' + id);
      subs.forEach(s => { if (s.u && MOTOR.omregn(1, u, BASIS[id] || 'g') === null) E(r, id + ' i ' + u + ' kan ikke omregnes til ' + (BASIS[id] || 'g')); if (!s.w || !(s.f > 0)) E(r, 'mangelfuld erstatning ' + id + '>' + s.i);
        const c = MOTOR.byg(r, { tid, byt: { [id]: s.i } }); lydefri(r, c, id + '>' + s.i);
        const v = c.ing.find(v => v.id === id); if (!v.byttet) E(r, 'bytte slog ikke igennem ' + id); });
      r.ing.forEach(([id2]) => { if (id2 !== id && r.ing.length > 3) lydefri(r, MOTOR.byg(r, { tid, del: [id, id2] }), 'uden ' + id + '+' + id2); });
    }); });
  /* alkohol: altid en fri udgave, og kun i retter der simrer længe */
  if (MOTOR.byg(r).alkohol) { const b = MOTOR.byg(r, { byt: MOTOR.udenAlkohol(r) }); if (b.alkohol) E(r, 'alkohol kan ikke fjernes'); if (r.min < 120 && !r.steps.some(s => (s[1] === 'simre' || s[1] === 'ovn') && s[3] >= 100)) E(r, 'alkohol i kort ret'); }
  /* varer nævnt i ren tekst uden klammer */
  alle.forEach(s => { const ren = s[4].replace(/\[[^\]]*\]/g, '').toLowerCase(); har.forEach(id => { const o = ingOf(id).n.split(/[ ,(]/)[0].toLowerCase(); if (o.length > 4 && !['frisk', 'stødt', 'mørk', 'grønne', 'sorte', 'hvide', 'store', 'røget', 'tørret', 'hakket', 'hakkede', 'neutral', 'tørrede', 'stærk,', 'lagret', 'sprød', 'små', 'syltede', 'kogt', 'røde'].includes(o) && ren.includes(o)) obs.push(r.id + ': "' + o + '" i ren tekst: ' + s[0]); }); });
}
Object.entries(LOFT).forEach(([k, v]) => { if (!ids.has(k)) fejl.push('LOFT ukendt ' + k); if (v[2] && !ids.has(v[2])) fejl.push('LOFT ' + k + ' tilbehør ukendt ' + v[2]); });
MOD.forEach(m => { m.ops.forEach(o => ids.has(o) || fejl.push('modul ' + m.id + ' ukendt opskrift ' + o)); if (!m.quiz[1][m.quiz[2]]) fejl.push('quiz ' + m.id); });
TEK.forEach(t => t[7].forEach(o => ids.has(o) || fejl.push('tekstur ' + t[0] + ' ' + o)));
TR.forEach(t => { const k = DRI.filter(d => d[3][t]).length; if (k < 2) fejl.push('for få drikke til ' + t); });
RAA.forEach(r => ING[r[1]] || fejl.push('råvare ' + r[1])); Object.values(LAGER).flat().forEach(i => ING[i] || fejl.push('lager ' + i));
ESS.forEach(e => e.mod && !MOD.some(m => m.id === e.mod) && fejl.push('ess ' + e.id));
/* brødtekst må ikke have cirkulære eller tomme erstatninger */
Object.values(ING).forEach(i => i.subs.forEach(s => { if (s.i === i.id) fejl.push('erstatter sig selv ' + i.id); if (!ING[s.i] && !AFD_EKSTRA[s.i]) global.UK = (global.UK || new Set()).add(s.i); }));
/* årstider: hver sæson skal have rigeligt af alt, og alle varer skal findes */
Object.keys(SAESON).forEach(i => ING[i] || fejl.push('SAESON ukendt vare ' + i)); Object.keys(RETSAESON).forEach(i => ids.has(i) || fejl.push('RETSAESON ukendt ' + i));
MOTOR.SAES.forEach(sa => { const d = OPS.filter(r => MOTOR.rettensSaeson(r).liste.includes(sa)), k = OPS.filter(r => { const x = MOTOR.rettensSaeson(r); return !x.hele && x.liste.includes(sa); });
  AARSTID[sa].mod.forEach(m => MOD.some(x => x.id === m) || fejl.push('årstid modul ' + m));
  if (k.length < 20) fejl.push(sa + ': kun ' + k.length + ' egentlige sæsonretter'); sæsontal.push(sa + ' ' + k.length + '+' + (d.length - k.length)); });
[[2026, 11, 27, 'vinter'], [2027, 1, 28, 'vinter'], [2027, 2, 1, 'forår'], [2027, 5, 1, 'sommer'], [2027, 8, 1, 'efterår'], [2027, 10, 30, 'efterår']].forEach(([a, b, c, d]) => MOTOR.saesonNu(new Date(a, b, c)) === d || fejl.push('årstid forkert ' + d));
OPS.forEach(r => MOTOR.SAES.forEach(sa => r.ing.forEach(([id]) => { if (MOTOR.varesaeson(id, sa) === 0) { const s = MOTOR.saesonbytte(r, id, sa); if (s && MOTOR.varesaeson(s.i, sa) === 0) E(r, 'sæsonbytte ude af sæson ' + id); } })));
console.log('Sæsonretter + hele året: ' + sæsontal.join(', '));
console.log((AF > 1 ? MINE.length + ' af ' : '') + OPS.length + ' opskrifter, ' + Object.keys(ING).length + ' varer, ' + n + ' varianter prøvet');
if (process.argv[2] === '-v') { console.log('--- obs'); console.log(obs.join('\n')); console.log('uden afdeling:', [...(global.UK || [])].join(' | ')); }
if (process.argv[2] === '-t') { console.log('hoved ' + hoved.length); console.log('TABT ' + tabt.length + '\n' + tabt.join('\n')); fs.writeFileSync(process.argv[3], [...tekster].join('\n')); }
console.log(fejl.length ? 'FEJL ' + fejl.length + '\n' + [...new Set(fejl)].slice(0, 80).join('\n') : 'Alt i orden');
if (fejl.length) process.exitCode = 1;
/* alle mængder kan måles op med rigtige skeer og ligger tæt på det regnede */
{ const F2 = new Set(), B = { '½': .5, '¼': .25, '¾': .75, '⅓': .333, '⅔': .667, '⅛': .125 }, ml = { spsk: 15, tsk: 5, ml: 1, dl: 100, l: 1000 }; let n = 0;
  const læs = (t) => t === '1 knivspids' ? .6 : t.split(' og ').reduce((a, d) => { const m = d.match(/^([\d,]*)([½¼¾⅓⅔⅛]?) (spsk|tsk|ml|dl|l)$/); return m ? a + ((+m[1].replace(',', '.') || 0) + (B[m[2]] || 0)) * ml[m[3]] : NaN; }, 0);
  for (const r of OPS) for (const p of [1, 2, 3, 4, 6, 8]) for (const x of MOTOR.byg(r, { p }).ing) if (x.u === 'spsk' || x.u === 'tsk') { n++; const t = MOTOR.maengde(x.m, x.u), a = x.m * ml[x.u], b = læs(t); if (/[⅓⅔⅛]/.test(t) || !(Math.abs(a - b) <= Math.max(.65, a * .17))) F2.add(r.id + ' ' + x.m + ' ' + x.u + ' blev ' + t); }
  for (const r of OPS) for (const p of [1, 2, 3, 4, 6, 8]) for (const x of MOTOR.byg(r, { p }).ing) if (x.u === 'stk') { n++; if (/[⅓⅔⅛]/.test(x.txt)) F2.add(r.id + ' ' + x.txt + ' ' + x.navn); }
  console.log(n + ' mål tjekket'); if (F2.size) { console.log('FEJL ' + F2.size + '\n' + [...F2].slice(0, 15).join('\n')); process.exitCode = 1; } }
