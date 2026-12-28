/* Tallerkenen, tegnet i den rækkefølge man anretter. Set ovenfra på en flad, hvid tallerken.
   element: [form, x, y, drejning, størrelse, navn, redskab, sådan gør du]   x og y er 0-200, midten er 100,100 */
(() => {
const fast = (n) => { let x = n * 9301 + 49297; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
const c = (x, y, r, k = 's') => `<circle class="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`, p = (d, k = 's') => `<path class="${k}" d="${d}"/>`, el = (x, y, a, b, v, k = 'b') => `<ellipse class="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${a}" ry="${b}" transform="rotate(${Math.round(v)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
/* spredt i en klynge uden at ligge oven i hinanden */
const klynge = (n, R, d, f) => { const s = fast(n + R), ud = []; let v = 0; while (ud.length < n && v++ < 600) { const a = s() * 6.283, q = Math.sqrt(s()) * R, x = Math.cos(a) * q, y = Math.sin(a) * q * .82; if (ud.every(([X, Y]) => Math.hypot(X - x, Y - y) > d)) ud.push([x, y]); } return ud.map(([x, y], i) => f(x, y, i)).join(''); };
/* en åben taco set fra oven: bageste kant, fyld og forreste kant */
const TACO = ([x, y, v, k = 1]) => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${k})">${p('M-12 -34C-27 -18 -27 18 -12 34L6 30V-30Z', 'b')}${p('M-10 -29C-19 -30 -19 -21 -13 -20C-22 -18 -21 -9 -14 -9C-23 -6 -22 3 -14 3C-22 6 -21 14 -13 14C-20 18 -18 26 -9 27L8 24V-26Z', 'b')}${p('M-12 -24L-2 -20M-15 -13C-9 -16 -6 -10 0 -12M-16 -2L-3 -4M-15 8C-10 5 -6 11 -1 8M-13 20L-2 17', 't')}${p('M-4 -35C18 -30 28 -14 27 2C26 18 16 31 -4 35C-9 22 -10 -20 -4 -35Z', 'b')}${p('M8 -18L10 -16M16 -4L17 -1M9 6L11 8M15 16L13 18M2 22L4 21M3 -5L4 -3', 't')}</g>`;
const FORM = {
  pure: () => { const d = 'M-25 28C-33 0 -17 -32 13 -46C27 -52 35 -44 25 -34C5 -16 1 6 9 30C13 46 -19 52 -25 28Z'; return p(d, 'f') + p('M-15 24C-19 2 -9 -20 11 -34M-5 30C-9 10 -5 -8 9 -24', 't'); },
  mos: () => p('M-38 6C-40 -18 -18 -34 6 -32C30 -30 42 -12 38 8C34 28 14 36 -8 34C-26 32 -37 24 -38 6Z', 'f') + p('M-22 4C-22 -12 -8 -20 6 -19C20 -18 27 -7 24 6C21 18 8 22 -4 20', 't'),
  klat: () => p('M-17 2C-19 -10 -7 -18 5 -16C16 -14 21 -4 17 6C13 16 -2 18 -10 14C-15 11 -16 8 -17 2Z', 'f') + p('M-9 3C-10 -6 0 -10 6 -7C12 -4 9 5 2 5', 't'),
  soe: () => p('M-55 4C-58 -26 -32 -54 2 -54C36 -55 58 -28 55 2C53 34 28 54 -3 54C-34 54 -53 32 -55 4Z', 'f'),
  quenelle: () => p('M-33 3C-26 -17 20 -22 34 -3C26 17 -20 21 -33 3Z', 'b') + p('M-33 3C-26 -17 20 -22 34 -3C26 17 -20 21 -33 3Z', 'm') + p('M-24 1C-12 -10 12 -12 25 -4M-20 6C-8 0 10 -2 22 1', 't'),
  stykker: () => [[-15, 4, -6], [15, -3, 6]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-10 -36C-3 -42 8 -40 11 -31C14 -12 13 14 9 33C5 41 -6 41 -10 33C-15 12 -15 -16 -10 -36Z', 'b')}${p('M-6 -33C-10 -12 -10 12 -6 32M-1 -26L6 -21M-2 -13L8 -8M-2 0L8 5M-2 13L7 18', 't')}</g>`).join(''),
  staenger: () => [[-10, 2, -8], [14, -2, 6]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})"><rect class="b" x="-9" y="-30" width="18" height="60" rx="1.5"/>${p('M-5.5 -29V29M-2.5 -29V29M.5 -29V29M3.5 -29V29M6.5 -29V29', 't')}</g>`).join(''),
  porrer: () => [[0, -14, 3], [2, 0, -2], [-1, 14, 4]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-34 -6H34C36 -3 36 3 34 6H-34C-36 3 -36 -3 -34 -6Z', 'b')}${p('M-34 -3H34M-34 0H34M-34 3H34', 't')}</g>`).join(''),
  cylindre: () => [[-19, 5], [2, -8], [21, 7]].map(([x, y]) => c(x, y, 11, 'b') + c(x, y, 7.6, 't') + c(x, y, 4.4, 't') + c(x, y, 1.8, 't')).join(''),
  sauce: () => p('M-28 12C-34 -6 -18 -20 4 -17C22 -15 36 -8 32 6C28 20 6 22 -8 22C-18 22 -25 20 -28 12Z', 'v'),
  bue: () => p('M-46 -4C-34 30 20 38 46 2C50 -6 42 -12 34 -4C16 16 -18 14 -34 -10C-40 -17 -49 -14 -46 -4Z', 'v'),
  prikker: () => [[-34, 8, 5], [-22, 15, 4], [-9, 19, 3.4], [4, 19, 2.8], [15, 16, 2.2], [24, 11, 1.7]].map(([x, y, r]) => c(x, y, r, 'v')).join(''),
  kartofler: () => klynge(6, 26, 18, (x, y, i) => el(x, y, 12, 9.5, i * 47)),
  tern: () => klynge(11, 28, 13, (x, y, i) => `<rect class="b" x="${(x - 5.5).toFixed(1)}" y="${(y - 5.5).toFixed(1)}" width="11" height="11" transform="rotate(${i * 31} ${x.toFixed(1)} ${y.toFixed(1)})"/>`),
  boef: () => c(0, 0, 31, 'b') + [-22, -13, -4, 5, 14, 23].map(i => { const h = Math.sqrt(31 * 31 - i * i) - 4; return p(`M${i - h * .3} ${h * .9}L${i + h * .3} ${-h * .9}`, 't'); }).join(''),
  karbonade: () => p('M-36 4C-38 -14 -18 -25 4 -24C26 -23 39 -10 36 6C33 21 12 27 -8 26C-24 25 -35 19 -36 4Z', 'b') + klynge(26, 28, 6, (x, y) => c(x, y * .8, .9, 'k')),
  skiver: () => [0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${-34 + i * 13} ${(i - 2.5) ** 2 * .8 - 4}) rotate(${-12 + i * 6})">${p('M-7 -19C-3 -24 5 -23 7 -17C9 -6 9 8 6 18C3 23 -5 23 -7 17C-9 6 -9 -8 -7 -19Z', 'b')}${p('M-3 -14C-4 -4 -4 5 -2 14M2 -14C4 -4 4 5 3 13', 't')}</g>`).join(''),
  fisk: () => p('M-40 6C-41 -10 -30 -19 -8 -19C16 -19 38 -15 41 -3C42 10 26 19 2 19C-20 19 -38 17 -40 6Z', 'b') + [-24, -10, 4, 18].map(x => p(`M${x} -16C${x + 9} -6 ${x + 9} 7 ${x - 1} 16`, 't')).join(''),
  kaeber: () => [[-15, -4, -14], [17, 7, 24]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-20 2C-20 -12 -6 -17 7 -14C18 -11 22 -1 18 8C12 17 -4 17 -13 13C-18 10 -20 8 -20 2Z', 'b')}${p('M-13 0C-4 -6 8 -6 14 -2M-11 7C-3 2 7 2 13 5', 't')}</g>`).join(''),
  pasta: () => c(0, 0, 37, 'b') + [33, 28, 23, 18, 13, 8].map((r, i) => p(`M${-r} ${i % 2 ? 4 : -3}C${-r} ${-r * .9} ${r * .8} ${-r * 1.05} ${r} ${i}C${r} ${r * .8} ${-r * .5} ${r * 1.02} ${-r * .82} ${r * .36}`, 't')).join(''),
  kod: () => klynge(17, 21, 8, (x, y, i) => p(`M${(x - 4).toFixed(1)} ${y.toFixed(1)}c1 -4 6 -4 8 -1c1 4 -4 5 -8 1Z`, 'm')),
  ris: () => c(0, 0, 42, 'b') + klynge(64, 38, 7, (x, y, i) => { const a = i * 1.7; return p(`M${x.toFixed(1)} ${(y * 1.18).toFixed(1)}l${(3.6 * Math.cos(a)).toFixed(1)} ${(3.6 * Math.sin(a)).toFixed(1)}`, 't'); }),
  graenser: () => '',
  groed: () => c(0, 0, 66, 'f') + p('M-44 -8C-30 -32 20 -36 40 -14M-34 18C-14 34 24 30 42 10', 't'),
  aegget: () => p('M-46 6C-52 -20 -26 -40 2 -38C30 -38 52 -20 47 6C44 30 18 40 -6 38C-28 36 -43 26 -46 6Z', 'f') + p('M-30 -4C-20 -18 0 -22 14 -14M-18 14C-4 22 16 20 28 8', 't') + klynge(8, 26, 16, (x, y, i) => p(`M${(x - 6).toFixed(1)} ${y.toFixed(1)}c2 -6 9 -6 12 -1c1 6 -7 7 -12 1Z`, 'b')),
  /* fransk omelet: glat og spids i enderne */
  omelet: () => p('M-46 6C-36 -14 -14 -20 4 -19C24 -18 38 -9 47 3C36 15 18 20 0 19C-20 19 -36 14 -46 6Z', 'b') + p('M-34 1C-20 -9 4 -13 28 -6', 't'),
  spejlaeg: () => p('M-24 2C-26 -14 -10 -24 6 -21C22 -19 28 -5 22 9C16 22 -2 24 -13 18C-20 14 -23 10 -24 2Z', 'b') + c(1, 0, 9, 'v'),
  blomme: () => c(0, 0, 10, 'b') + p('M-4 -5C-1 -8 4 -7 6 -4', 't'),
  aeg: () => [[-13, 0, -20], [14, 3, 25]].map(([x, y, v]) => el(x, y, 14, 10, v) + el(x, y, 6, 5.6, 0, 'v')).join(''),
  /* tarteletter set ovenfra: bølget kant og en skål i midten */
  tartelet: () => [[-17, 8], [17, 8], [0, -16]].map(([x, y]) => { let d = ''; for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.2832, b = a - .2244; d += i ? `Q${(x + 19 * Math.cos(b)).toFixed(1)} ${(y + 19 * Math.sin(b)).toFixed(1)} ${(x + 15 * Math.cos(a)).toFixed(1)} ${(y + 15 * Math.sin(a)).toFixed(1)}` : `M${x + 15} ${y}`; } return p(d + 'Z', 'b') + c(x, y, 10.5, 's'); }).join(''),
  /* krans af korn med plads i midten */
  krans: () => c(0, 0, 46, 'b') + c(0, 0, 27, 'b') + Array.from({ length: 34 }, (_, i) => { const a = i * .97, r = 31 + i % 4 * 3.6; return c(r * Math.cos(a), r * Math.sin(a), 1.1, 'k'); }).join(''),
  ringe: () => klynge(8, 21, 7, (x, y, i) => c(x, y, 5 + i % 3 * 1.6, 's')),
  skaale: () => [[-14, 2, -30], [2, -8, 20], [15, 4, 70], [0, 11, 160]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-9 4A9 8 0 0 1 9 4M-6 5A6 5 0 0 1 6 5')}</g>`).join(''),
  /* dessert sat i glas eller lav form, set ovenfra */
  form: () => c(0, 0, 32, 'b') + c(0, 0, 28, 'f') + p('M-18 -8C-12 -19 4 -22 14 -15', 't'),
  /* bundet knude af snoet dej */
  knude: () => [[-22, 9], [22, 9], [0, -21]].map(([x, y]) => c(x, y, 18, 'b') + p(`M${x - 16} ${y + 4}C${x - 6} ${y - 13} ${x + 7} ${y - 13} ${x + 15} ${y - 6}M${x - 13} ${y + 11}C${x - 5} ${y - 5} ${x + 8} ${y - 4} ${x + 16} ${y + 3}M${x - 5} ${y + 16}C${x - 1} ${y + 4} ${x + 8} ${y + 4} ${x + 12} ${y + 12}M${x - 15} ${y - 6}C${x - 8} ${y - 2} ${x - 5} ${y + 5} ${x - 6} ${y + 15}`, 't')).join(''),
  /* halvt æble eller halv blomme med snitfladen opad */
  halvfrugt: () => p('M0 -15C9 -20 19 -13 18 0C17 12 9 19 0 16C-9 19 -17 12 -18 0C-19 -13 -9 -20 0 -15Z', 'b') + p('M0 -7C5 -7 6 3 0 8C-6 3 -5 -7 0 -7Z', 'f') + p('M0 -15C1 -19 3 -21 6 -22', 't'),
  halvloeg: () => c(0, 0, 16, 'b') + c(0, 0, 11.5, 't') + c(0, 0, 7.2, 't') + c(0, 0, 3.2, 't'),
  blade: () => [[-13, 4, -50], [3, -7, -15], [12, 8, 35], [-3, 12, 80]].map(([x, y, v]) => p('M0 0C4 -5 10 -5 14 0C10 5 4 5 0 0M0 0H11', 's').replace('<path', `<path transform="translate(${x} ${y}) rotate(${v})"`)).join(''),
  kvist: () => p('M-18 10C-8 2 6 -4 20 -8') + [[-10, 5, 60], [-4, 1, -70], [2, -2, 60], [8, -5, -70], [14, -6, 55]].map(([x, y, v]) => p('M0 0C2 -4 6 -4 9 0C6 3 2 3 0 0').replace('<path', `<path transform="translate(${x} ${y}) rotate(${v})"`)).join(''),
  strimler: () => klynge(15, 18, 4, (x, y, i) => { const a = i * 2.3; return p(`M${(x - 7 * Math.cos(a)).toFixed(1)} ${(y - 7 * Math.sin(a)).toFixed(1)}Q${(x + 3).toFixed(1)} ${(y - 4).toFixed(1)} ${(x + 7 * Math.cos(a)).toFixed(1)} ${(y + 7 * Math.sin(a)).toFixed(1)}`, 's'); }),
  krummer: () => klynge(24, 20, 4.4, (x, y, i) => c(x, y, 1 + i % 3 * .5, 'k')),
  baade: () => [[-17, 5, -22], [-4, 0, -8], [9, 0, 8], [22, 5, 22]].map(([x, y, v]) => p('M-4 -17C8 -12 9 11 -3 18C-7 8 -8 -8 -4 -17ZM-3 -14C1 -6 1 7 -2 15', 'b').replace('<path', `<path transform="translate(${x} ${y}) rotate(${v})"`)).join(''),
  filet: () => [[-13, 3, -35], [2, -4, 0], [15, 5, 40]].map(([x, y, v]) => p('M-10 0C-7 -7 7 -7 10 0C6 5 -6 5 -10 0ZM-6 -1L-2 3M0 -4V3M6 -1L3 3', 'b').replace('<path', `<path transform="translate(${x} ${y}) rotate(${v})"`)).join(''),
  gulerod: () => [[-12, -5, -18], [0, 3, -8], [10, 11, 4]].map(([x, y, v]) => p('M-22 0C-20 -6 16 -4 24 0C16 4 -20 6 -22 0ZM-14 -3L-13 3M-4 -3L-3 3', 'b').replace('<path', `<path transform="translate(${x} ${y}) rotate(${v})"`)).join(''),
  buketter: () => [[-17, 5, -20], [2, -9, 5], [18, 9, 22]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-4 14L-3 6L-9 1M4 14L3 6L9 1M0 6V0M-4 14C-2 15.5 2 15.5 4 14')}${[[-10, -3], [10, -3], [-6, -9], [6, -9], [0, -12], [-3, -3], [4, -3]].map(([a, b]) => c(a, b, 4.6, 'b') + c(a - 1.4, b - .6, .5, 't') + c(a + 1.3, b - 1.4, .5, 't') + c(a + .3, b + 1.4, .5, 't')).join('')}</g>`).join(''),
  /* salatblade: bølget kant og midterribbe */
  salatblad: () => [[-14, 6, -28], [13, 6, 26], [0, -4, 0]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M0 26C-5 24 -7 19 -11 18C-10 13 -16 11 -14 6C-18 1 -13 -3 -15 -8C-15 -14 -9 -14 -8 -19C-4 -25 4 -25 8 -19C9 -14 15 -14 15 -8C13 -3 18 1 14 6C16 11 10 13 11 18C7 19 5 24 0 26Z', 'b')}${p('M0 26C1 12 0 -4 0 -17M0 14C-4 11 -7 10 -9 9M0 6C4 3 7 2 10 1M0 -2C-4 -5 -7 -6 -10 -7M0 -9C3 -11 5 -12 8 -13', 't')}</g>`).join(''),
  /* fintsnittet kål: en løs tot */
  tot: () => p('M-26 8C-30 -10 -12 -22 4 -20C20 -19 30 -6 25 8C20 20 -20 21 -26 8Z', 'b') + p('M-22 6C-14 -14 2 -4 10 -16M-18 11C-4 -6 6 6 22 -8M-12 14C-6 2 12 16 24 2M-24 0C-10 -6 -8 -18 2 -18M-8 -14C4 -10 12 0 21 -4M-20 -6C-6 4 2 14 14 13M-2 16C4 6 16 8 24 6M-14 -12C-12 0 -22 4 -21 11'),
  /* pakke med et net af æg over */
  net: () => p('M-40 -4C-38 -26 -20 -32 2 -31C26 -31 40 -20 39 0C38 22 22 31 0 31C-22 31 -40 20 -40 -4Z', 'b') + p('M-36 -14C-14 -8 10 -26 28 -24M-40 2C-16 8 12 -12 38 -10M-36 16C-10 18 14 4 39 6M-22 27C0 22 18 18 34 18M-28 -25C-24 -4 -32 8 -30 21M-12 -30C-6 -10 -16 12 -12 29M6 -31C12 -12 0 14 6 31M22 -27C26 -8 18 10 22 26'),
  /* gennemsigtig suppe: man kan se det, der ligger i */
  klarsuppe: () => c(0, 0, 66, 't') + p('M-58 -18C-50 -30 -42 -30 -36 -22M36 -38C44 -36 50 -28 52 -20M-50 34C-42 44 -32 46 -26 42M30 46C40 44 48 36 50 26', 't'),
  aerter: () => klynge(22, 25, 7.4, (x, y) => c(x, y, 3.6, 'b')),
  rundskiver: () => [0, 1, 2, 3, 4].map(i => c(-22 + i * 11, (i - 2) ** 2 * 1.4 - 3, 9, 'b') + c(-22 + i * 11, (i - 2) ** 2 * 1.4 - 3, 6.4, 't')).join(''),
  broed: () => `<rect class="b" x="-44" y="-27" width="88" height="54" rx="4"/>` + klynge(30, 40, 9, (x, y) => c(x, y * .74, 1, 'k')),
  salat: () => p('M-36 4C-38 -16 -14 -24 6 -21C28 -20 40 -8 35 7C31 21 10 23 -8 22C-24 22 -35 17 -36 4Z', 'f') + klynge(11, 24, 11, (x, y, i) => p(`M${(x - 5).toFixed(1)} ${y.toFixed(1)}c2 -5 7 -5 10 0c-2 5 -8 5 -10 0Z`, 'b')),
  mousse: () => c(0, 0, 58, 'm') + p('M-34 10C-34 -14 -14 -30 8 -27C28 -24 35 -6 28 10C20 24 0 26 -10 14C-18 4 -10 -8 0 -8C8 -8 11 0 6 5', 't'),
  flager: () => klynge(9, 17, 9, (x, y, i) => p(`M${(x - 4).toFixed(1)} ${(y - 2).toFixed(1)}l6 -2l2 5l-7 2Z`, 'b')),
  boller: () => [[-20, -6], [4, -14], [22, 4], [-4, 12]].map(([x, y], i) => c(x, y, 13, 'b') + p(`M${x - 7} ${y - 4}C${x - 3} ${y - 9} ${x + 4} ${y - 9} ${x + 7} ${y - 3}`, 't')).join(''),
  suppe: () => c(0, 0, 66, 'f') + p('M-40 -14C-24 -34 18 -36 36 -16M-30 24C-10 38 22 34 40 14', 't'),
  olie: () => [[-26, 8, 4], [-14, -14, 2.6], [2, 14, 5], [14, -10, 3.4], [26, 6, 2.4], [-6, 0, 2], [20, 20, 2]].map(([x, y, r]) => c(x, y, r, 'v')).join(''),
  gryde: () => klynge(13, 34, 15, (x, y, i) => p(`M${(x - 8).toFixed(1)} ${(y - 2).toFixed(1)}c1 -7 12 -8 15 -2c2 7 -3 10 -9 9c-4 0 -7 -3 -6 -7Z`, 'b')),
  laar: () => p('M-34 10C-38 -10 -18 -26 4 -22C22 -19 30 -8 26 6C22 20 -4 28 -18 24C-28 21 -33 18 -34 10Z', 'b') + p('M25 2C34 -4 40 -12 47 -14C52 -13 53 -8 49 -5C53 -3 51 3 46 2C40 3 34 8 27 10', 'b') + p('M-22 6C-16 -8 0 -14 12 -10M-14 14C-4 6 8 4 16 6', 't'),
  bryst: () => p('M-38 4C-36 -14 -10 -22 12 -18C30 -14 44 -4 42 4C38 14 14 20 -8 18C-26 17 -38 14 -38 4Z', 'b') + p('M-26 2C-10 -8 14 -8 30 0', 't'),
  rejer: () => [[-18, -6, 0], [6, -14, 40], [18, 8, 100], [-8, 14, 200]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-9 6C-14 -6 -2 -14 8 -8C14 -4 12 6 6 8C10 0 4 -5 -1 -3C-5 -1 -5 4 -3 8Z', 'b')}${p('M-9 -2L-4 -1M-4 -9L-2 -4M4 -9L3 -4', 't')}</g>`).join(''),
  firkant: () => p('M-30 -24H30V24H-30Z', 'b') + p('M-24 -14C-8 -20 6 -8 24 -15M-22 2C-6 -4 8 8 23 0M-23 15C-8 10 8 20 22 13', 't'),
  trekant: () => p('M-30 24L0 -36L30 24C12 32 -12 32 -30 24Z', 'b') + p('M-24 19C-8 25 8 25 24 19M-8 -8L8 -8M-14 6L14 6', 't'),
  kugle: () => c(0, 0, 17, 'b') + p('M-10 -5C-4 -13 6 -12 11 -5M-9 4C-2 -2 6 -1 10 5', 't'),
  dyppe: () => c(0, 0, 21, 'b') + c(0, 0, 17, 'v') + p('M-8 -2C-4 -8 4 -8 8 -2', 't'),
  taco: () => [[-24, 2, -10], [20, 0, 10]].map(TACO).join(''),
  ravioli: () => [0, 1, 2, 3, 4].map(i => { const v = i * 72 - 90, x = 34 * Math.cos(v * Math.PI / 180), y = 34 * Math.sin(v * Math.PI / 180); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${v + 90 + (i % 2 ? 12 : -9)})">${p('M-15 -15L-10 -14L-5 -15L0 -14L5 -15L10 -14L15 -15L14 -10L15 -5L14 0L15 5L14 10L15 15L10 14L5 15L0 14L-5 15L-10 14L-15 15L-14 10L-15 5L-14 0L-15 -5L-14 -10Z', 'b')}${c(0, 0, 8.5, 'b')}${p('M-4 -4C-1 -6 3 -5 5 -2', 't')}</g>`; }).join(''),
  tacoer: () => [[-36, 4, -12, .8], [0, -2, 0, .8], [36, 4, 12, .8]].map(TACO).join(''),
  burger: () => c(0, 0, 33, 'b') + klynge(16, 24, 8, (x, y, i) => el(x, y, 2, 1.2, i * 40)) ,
  rulle: () => [[-14, 0, -20], [16, 4, -20]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-11 -30H11V26C6 32 -6 32 -11 26Z', 'b')}${el(0, -30, 11, 6, 0)}${el(0, -30, 6, 3, 0, 't')}${p('M-11 -12L11 -4M-11 6L11 14', 't')}</g>`).join(''),
  spyd: () => [[0, -10, -12], [0, 12, -12]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M-50 0H50', 's')}${[-28, -10, 8, 26].map(q => `<rect class="b" x="${q - 8}" y="-8" width="16" height="16" rx="3"/>`).join('')}</g>`).join(''),
  pandekager: () => c(4, 6, 38, 'b') + c(0, 0, 38, 'b') + p('M-24 -8C-10 -26 14 -24 24 -8M-20 14C-6 24 12 22 22 12', 't'),
  bunke: () => p('M-36 8C-40 -6 -28 -14 -22 -20C-14 -28 -2 -24 6 -28C18 -30 24 -20 32 -14C42 -6 40 8 32 16C24 24 10 22 0 26C-12 28 -32 24 -36 8Z', 'b') + klynge(13, 24, 11, (x, y, i) => p(`M${(x - 6).toFixed(1)} ${(y + 2).toFixed(1)}l3 -6 7 1 2 6 -5 3Z`, i % 3 ? 't' : 'f')),
  musling: () => [[-20, 8, -30], [4, -16, 10], [22, 10, 40]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">${p('M0 17C-13 12 -15 -8 -1 -18C13 -9 13 12 0 17Z', 'm')}${p('M0 12C-8 8 -9 -4 -1 -11C7 -4 7 8 0 12Z', 'b')}${p('M-3 6C-3 1 0 -3 3 -4', 't')}</g>`).join(''),
  spids: () => p('M-52 0C-44 -14 -22 -26 6 -26C30 -26 44 -14 46 0C44 14 30 26 6 26C-22 26 -44 14 -52 0Z', 'b') + p('M46 -6L22 -5L-8 0L22 5L46 6Z', 'f') + p('M-40 -2C-20 -14 4 -20 34 -16M-40 2C-20 14 4 20 34 16M-24 -2C-10 -10 8 -13 28 -11M-24 2C-10 10 8 13 28 11', 't'),
  vaffel: () => c(0, 0, 38, 'b') + p('M-36 -12H36M-38 0H38M-36 12H36M-29 -24H29M-29 24H29M-12 -36V36M0 -38V38M12 -36V36M-24 -29V29M24 -29V29', 't'),
  snegl: () => [[-22, 10], [4, -18], [24, 12]].map(([x, y]) => c(x, y, 17, 'b') + `<g transform="translate(${x} ${y})">${p('M-11 2C-11 -9 7 -13 10 -2C12 8 -4 12 -6 2C-7 -5 4 -6 4 0', 's')}</g>`).join(''),
  wok: () => klynge(15, 36, 14, (x, y, i) => i % 3 ? p(`M${(x - 7).toFixed(1)} ${y.toFixed(1)}c2 -6 11 -7 14 -1c1 5 -10 8 -14 1Z`, 'b') : p(`M${(x - 8).toFixed(1)} ${(y + 3).toFixed(1)}q8 -9 16 -2`, 's')),
  is: () => [[-12, -8, 12], [12, 6, 40], [-6, 14, 70]].map(([x, y, v]) => `<rect class="b" x="${x - 9}" y="${y - 9}" width="18" height="18" rx="3" transform="rotate(${v} ${x} ${y})"/>`).join(''),
  baand: () => [[-14, 4, 20], [10, -6, -35], [2, 12, 70]].map(([x, y, v]) => `<g transform="translate(${x} ${y}) rotate(${v})">` + p('M-15 3Q-11 -8 -4 0T8 -1T16 -5L16 1Q12 0 8 5T-4 6T-15 9Z', 'b') + '</g>').join(''),
  svaer: () => [-10, 0, 10].map((x, i) => p('M-5 -15L5 -13L4 15L-5 13Z', 'b').replace('<path', `<path transform="translate(${x * 1.3} 0) rotate(${i * 11 - 12})"`)).join('')
};
const tegn = ([f, x, y, v = 0, k = 1]) => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${k})">${FORM[f]()}</g>`;
const bund = (skaal) => skaal ? c(100, 100, 90) + c(100, 100, 74, 'b') + c(100, 100, 70, 't') : c(100, 100, 92) + c(100, 100, 67, 't');
const billede = (pl, n, skaal) => `<svg viewBox="0 0 200 200" class="tl" aria-hidden="true">${bund(skaal)}${pl.slice(0, n).map((q, i) => i < n - 1 || n === 0 ? `<g class="gl">${tegn(q)}</g>` : tegn(q)).join('')}</svg>`;
/* hele rækkefølgen som små billeder. Til sidst den færdige tallerken */
window.TALLERKEN = { FORM: Object.keys(FORM),
  /* skål eller tallerken? kan være forskelligt pr. niveau */
  skaal: (r) => Array.isArray(r.niv.skaal) ? r.niv.skaal[r.valgtNiv === undefined ? 1 : r.valgtNiv] : !!r.niv.skaal,
  raekke: (pl, skaal) => `<ol class="tal-r">${pl.map((q, i) => `<li>${billede(pl, i + 1, skaal)}<b>${i + 1} ${q[5]}</b><span class="sub">${q[6]}</span><p>${q[7]}</p></li>`).join('')}<li><svg viewBox="0 0 200 200" class="tl" role="img" aria-label="Den færdige tallerken set ovenfra: ${pl.map(q => q[5].toLowerCase()).join(', ')}">${bund(skaal)}${pl.map(tegn).join('')}</svg><b>Færdig</b><p>Tør kanten med et stykke fugtigt køkkenrulle.</p></li></ol>`,
  faerdig: (pl, skaal) => `<svg viewBox="0 0 200 200" class="tl" role="img" aria-label="Den færdige tallerken">${bund(skaal)}${pl.map(tegn).join('')}</svg>` };
})();
