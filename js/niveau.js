/* Tre niveauer: God (0), Bedre (1), Restaurant (2).
   En løftet ret er delt i dele (kød, sauce, tilbehør). Hver del har tre udgaver og kan løftes for sig.
   loeft(id, { t: [navn x3], s: [smag x3], faar, oever, koster: [x3], dele: [[navn, [god, bedre, rest]]], an: [anretning x3], pl: [tallerken x3], st: [[hvis, så]], foer: tekst })
   udgave af en del: { h: 'hvad den er', k: minutter før anretning den skal være klar, t: [trin] }   eller et tal = samme som det niveau
   trin: [titel, teknik, varme, minutter, tekst, se efter, hvorfor, hvis det går galt]
   F(trin) = gøres dagen før.  P(trin) = passer næsten sig selv.
   GIV('pande', trin) laver noget, som TAG('pande', trin) i en anden del bruger. Så ligger de altid i den rækkefølge, også når delene blandes.
   STRAKS(trin) = det næste trin i delen følger lige efter, uden ventetid.
   tekst: [vare@mængde enhed] = "30 g smør" og tæller med på listen.  [vare@30g:smørret] = tæller med, men viser kun ordet.
   Varelisten regnes ud fra trinnene, så de altid passer sammen. */
(() => {
/* gram pr. dl, så rummål og gram kan lægges sammen */
window.TÆT = { mel: 60, rugmel: 55, sukker: 85, 'brun farin': 75, flormelis: 60, havregryn: 38, ris: 85, basmatiris: 85, risottoris: 85, grødris: 85, paellaris: 85, bulgur: 75, couscous: 75, perlebyg: 85, linser: 80, 'grønne linser': 85, 'gule ærter': 85, smør: 95, 'græsk yoghurt': 100, cremefraiche: 100, hytteost: 100, mayonnaise: 95, honning: 140, majsstivelse: 55, rasp: 50, panko: 25, parmesan: 40, gruyère: 40, cheddar: 40, mandler: 60, hasselnødder: 60, valnødder: 45, jordnødder: 60, solsikkekerner: 60, græskarkerner: 60, pinjekerner: 60, kakao: 45, ærter: 60, bær: 55, 'hakkede tomater': 100, tahin: 100, peanutbutter: 105, ketchup: 110, 'syltede rødbeder': 100, spinat: 20, sesamfrø: 60, salt: 115, flagesalt: 55, tomatpuré: 105, sennep: 100, miso: 115, æblejuice: 100, kapers: 60, rosiner: 65 };
const SKE = { ml: 1, tsk: 5, spsk: 15 };
const NAVNE = window.NIVEAU = ['God', 'Bedre', 'Restaurant'];
const med = (s, o) => Object.assign(s.slice(), { foer: s.foer, pas: s.pas, giv: s.giv, tag: s.tag, straks: s.straks }, o);
window.F = (s) => med(s, { foer: true });
/* lange tider i teksten i hele fem minutter: ingen måler 138 minutter */
window.RUND = (n) => (typeof n !== 'number' || n < 16 || n === 18 ? n : Math.round(n / 5) * 5);
window.P = (s) => med(s, { pas: true });
window.STRAKS = (s) => med(s, { straks: true });
window.GIV = (n, s) => med(s, { giv: n });
window.TAG = (n, s) => med(s, { tag: n });
const RO = { ovn: 6, simre: 8, hvil: 5, køl: 5, marinér: 5, kog: 9 };
const passer = (s) => !!s.pas || (RO[s[1]] !== undefined && s[3] >= RO[s[1]]);
const KLAM = /\[([^\]]+)\]/g;
/* varer i en tekst: [id, mængde, enhed] */
const varerI = (t) => { const ud = []; for (const m of t.matchAll(KLAM)) { m[1].split('+').forEach(x => { const a = x.split(':')[0].match(/^(.+?)@([\d.]+) ?(g|ml|spsk|tsk|stk|fed|blade|bundt)$/); if (a) ud.push([a[1], +a[2], a[3]]); }); } return ud; };
/* læg to mængder sammen */
const plus = (id, a, b) => { if (!a) return b; if (a[1] === b[1]) return [a[0] + b[0], a[1]]; const x = SKE[a[1]], y = SKE[b[1]], t = TÆT[id];
  if (x && y) { const ml = a[0] * x + b[0] * y; return a[1] === 'ml' || b[1] === 'ml' ? [ml, 'ml'] : [ml / 15, 'spsk']; }
  if (t && (a[1] === 'g' || b[1] === 'g')) { const g = (v) => v[1] === 'g' ? v[0] : SKE[v[1]] ? v[0] * SKE[v[1]] * t / 100 : NaN; return [g(a) + g(b), 'g']; }
  return [NaN, a[1]]; };
const delAf = (d, n) => { let x = d[1][n]; while (typeof x === 'number') x = d[1][x]; return x; };
/* et trin kan bruge flere ting: TAG('fedt creme', …) */
const bruger = (tag, g) => !!tag && tag.split(' ').includes(g);
/* Plan baglæns fra anretningen. Ting, der passer sig selv, må overlappe. Hænderne kan kun én ting ad gangen. */
const planlaeg = (dele, an, igaar = false) => {
  const ovn = [], grader = (s) => s[1] === 'ovn' ? +(s[4].match(/(\d{2,3}) °C/) || [0, 0])[1] : 0;
  const ud = [{ s: an, del: -1, slut: 0, fra: an[3] }], optaget = [[0, an[3]]], A = an[3];
  const spor = dele.map((d, i) => ({ i, t: d.t.filter(s => !!s.foer === igaar), n: 0, frist: A + (igaar ? 0 : d.k || 0) })).filter(x => x.t.length);
  spor.forEach(x => x.n = x.t.length);
  while (spor.some(x => x.n)) {
    /* et trin, der giver noget til en anden del, må vente, til det, der bruger det, er lagt ind */
    const mangler = (y) => { for (let k = y.n - 1; k >= 0 && (k === y.n - 1 || y.t[k].straks); k--) { const g = y.t[k].giv; if (g && spor.some(z => z !== y && z.t.slice(0, z.n).some(q => bruger(q.tag, g)))) return true; } return false; };
    const kand = spor.filter(y => y.n), fri = kand.filter(y => !mangler(y));
    const x = (fri.length ? fri : kand).sort((a, b) => a.frist - b.frist || a.i - b.i)[0], kaede = [x.t[--x.n]]; while (x.n && x.t[x.n - 1].straks) kaede.push(x.t[--x.n]);
    /* hele kæden skubbes sammen, til hænder, ovn og afhængigheder passer for hvert led. Ovnen har kun én temperatur ad gangen */
    let slut = x.frist, flyt = true; while (flyt) { flyt = false; let a0 = slut; for (const s of kaede) { let m = a0; const b0 = a0 + s[3], g = grader(s);
      if (s.giv) ud.forEach(u => { if (bruger(u.s.tag, s.giv) && u.del !== x.i) m = Math.max(m, u.fra); });
      if (!passer(s)) for (const [a, b] of optaget) if (a0 < b && b0 > a) m = Math.max(m, b);
      if (g) for (const [a, b, h] of ovn) if (h !== g && a0 < b && b0 > a) m = Math.max(m, b);
      if (m > a0) { slut += m - a0; flyt = true; break; } a0 = b0; } }
    for (const s of kaede) { const fra = slut + s[3]; if (!passer(s)) optaget.push([slut, fra]); if (grader(s)) ovn.push([slut, fra, grader(s)]); ud.push({ s, del: x.i, slut, fra }); slut = fra; } x.frist = slut;
  }
  return ud.sort((a, b) => b.fra - a.fra || a.del - b.del);
};
const niveauer = (r, v) => r.niv.dele.map((_, i) => v.loft && v.loft[i] !== undefined ? v.loft[i] : v.niv === undefined || v.niv === null ? 1 : +v.niv);
const byg = (r, nv) => {
  const N = r.niv, n0 = nv.n, dele = N.dele.map((d, i) => delAf(d, nv.dele[i])), an = N.an[n0];
  /* det, der hører til dagen før, får sin egen plan */
  const foer = dele.some(d => d.t.some(s => s.foer)) ? planlaeg(dele, ['', 'anret', 0, 0], true).filter(x => x.del >= 0) : [];
  const plan = planlaeg(dele, an), sum = {}, brug = {};
  const tael = (t, i) => varerI(t).forEach(([id, m, u]) => { sum[id] = plus(id, sum[id], [m, u]); (brug[id] = brug[id] || {})[i] = plus(id, brug[id][i], [m, u]); });
  dele.forEach((d, i) => d.t.forEach(s => tael(s[4], i))); tael(an[4], -1);
  const ing = Object.keys(sum).map(id => [id, Math.round(sum[id][0] * 1000) / 1000, sum[id][1], N.hoved.includes(id) || id === 'overlår med skind' || id === 'flæsk i ét stykke' && N.hoved.includes('flæsk') ? '!' : undefined]).sort((a, b) => (b[3] === '!') - (a[3] === '!'));
  const i_alt = Math.max(...plan.map(x => x.fra)), frem = 5 + (5 - i_alt % 5) % 5;
  /* nyt i forhold til niveauet under: trin, som ikke fandtes, og varer, der ikke var brug for */
  const nogle = (s) => s[4].replace(/@[\d.]+ ?[a-z]+/g, ''), gammel = new Set(), gvarer = new Set();
  N.dele.forEach((d, i) => { const L = nv.dele[i]; for (let q = 0; q < L; q++) delAf(d, q).t.forEach(s => gammel.add(nogle(s))); if (!L) dele[i].t.forEach(s => gammel.add(nogle(s))); });
  const under = Math.max(...nv.dele, n0) - 1; if (under >= 0) N.dele.forEach(d => delAf(d, under).t.forEach(s => varerI(s[4]).forEach(x => gvarer.add(x[0])))); if (under >= 0) varerI(N.an[under][4]).forEach(x => gvarer.add(x[0]));
  const trin = foer.concat(plan).map(({ s, del, fra, slut }) => Object.assign(s.slice(), { del, fra, slut, k: del >= 0 ? dele[del].k || 0 : 0, giv: s.giv, tag: s.tag, straks: !!s.straks, foer: !!s.foer, pas: !!s.pas, ny: del >= 0 && !gammel.has(nogle(s)) }));
  return { ...r, _u: undefined, _ord: undefined, _sa: undefined, t: N.t[n0], ing, steps: trin, min: i_alt + frem, act: Math.min(i_alt + frem, frem + plan.filter(x => !passer(x.s)).reduce((a, x) => a + x.s[3], 0)), frem, fast: undefined, slow: undefined, brug, nyvare: under >= 0 ? new Set(ing.map(x => x[0]).filter(id => !gvarer.has(id))) : new Set(), valgt: nv.dele, valgtNiv: n0 };
};
/* retten på et valgt niveau, som en helt almindelig opskrift */
window.UDGAVE = (r, v = {}) => { if (!r || !r.niv || r.valgt) return r; const d = niveauer(r, v), n = v.niv === undefined || v.niv === null ? 1 : +v.niv, k = n + ':' + d.join(''); r._u = r._u || {}; return r._u[k] = r._u[k] || byg(r, { n, dele: d }); };
window.loeft = (id, o) => { const r = OPS.find(x => x.id === id); if (!r) throw new Error('loeft: ukendt ret ' + id); o.hoved = o.hoved || r.ing.filter(x => x[3] === '!').map(x => x[0]); r.niv = o; const g = UDGAVE(r, { niv: 0 }); Object.assign(r, { t: o.t[0], ing: g.ing, steps: g.steps, min: g.min, act: g.act }); delete r.fast; delete r.slow; if (o.c) r.c = o.c; if (o.sub) { r.sub = { ...r.sub, ...o.sub }; r._u = undefined; /* God er allerede regnet ud uden de nye erstatninger */ } };
/* en helt ny ret: grunddata og de tre niveauer på én gang. b: { id, k, c, sa?, l, p, tr, why, keep, use, smag, til?, hoved, taaler? } */
window.nyret = (b, o) => { if (OPS.some(x => x.id === b.id)) throw new Error('nyret: findes allerede ' + b.id); const { smag, til, hoved, ...r } = b;
  OPS.push({ l: 2, p: 2, tr: [], ing: [], steps: [], ...r, ny: true }); if (b.sa) RETSAESON[b.id] = b.sa; (window.SMAG = window.SMAG || {})[b.id] = smag; LOFT[b.id] = ['', '', til || '']; loeft(b.id, { hoved, ...o }); };
window.NIVPLAN = { varerI, passer, delAf };
})();
