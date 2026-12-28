/* Kør før hver ny version: node vaerktoej/udgiv.js
   Laver sw.js med liste over alle filer og et fingeraftryk, så telefonen opdager, at der er noget nyt. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const rod = path.join(__dirname, '..'), i = (d, re) => fs.readdirSync(path.join(rod, d)).filter(f => re.test(f)).sort().map(f => d + '/' + f);
const kerne = ['./', 'index.html', 'manifest.webmanifest', ...i('css', /\.css$/), ...i('fonts', /\.woff2$/), ...i('icons', /\.png$/), ...i('js', /\.js$/)], foto = [...i('foto', /\.jpg$/), ...i('foto/r', /\.webp$/)];
const aftryk = (l) => { const h = crypto.createHash('sha256'); l.filter(f => f !== './').forEach(f => h.update(f).update(fs.readFileSync(path.join(rod, f)))); return h.digest('hex').slice(0, 10); };
/* alle scripts i index.html skal findes, og omvendt */
const html = fs.readFileSync(path.join(rod, 'index.html'), 'utf8'), brugt = [...html.matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]), findes = i('js', /\.js$/);
const mangler = brugt.filter(f => !findes.includes(f)).concat(findes.filter(f => !brugt.includes(f))); if (mangler.length) { console.error('Passer ikke med index.html: ' + mangler); process.exit(1); }
fs.writeFileSync(path.join(rod, 'sw.js'), `/* Lavet af vaerktoej/udgiv.js. Ret ikke her. */
const K = 'madapp-kerne-${aftryk(kerne)}', B = 'madapp-foto-${aftryk(foto)}';
const KERNE = ${JSON.stringify(kerne)};
const FOTO = ${JSON.stringify(foto)};
self.addEventListener('install', e => e.waitUntil(caches.open(K).then(c => c.addAll(KERNE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* ryd kun appens egne gamle udgaver, og hent årstidernes fotos stille bagefter */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(n => Promise.all(n.filter(x => x.startsWith('madapp-') && x !== K && x !== B).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(billeder)));
const billeder = async () => { const c = await caches.open(B), har = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/').pop())), ko = FOTO.filter(u => !har.has(u.split('/').pop())); const arb = async () => { while (ko.length) { const u = ko.shift(); try { const r = await fetch(u); if (r.ok) await c.put(u, r); } catch { return; } } }; await Promise.all([arb(), arb(), arb(), arb()]); };
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => { const k = await caches.open(K); if (e.request.mode === 'navigate') return (await k.match('index.html')) || fetch(e.request); const h = (await k.match(e.request, { ignoreSearch: true })) || (await (await caches.open(B)).match(e.request, { ignoreSearch: true })); if (h) return h; const r = await fetch(e.request); if (r.ok && /\\/foto\\/.*\\.(jpg|webp)$/.test(u.pathname)) (await caches.open(B)).put(e.request, r.clone()); return r; })()); });
`);
console.log(`sw.js: ${kerne.length} filer og ${foto.length} fotos`);
