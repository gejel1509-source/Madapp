/* Kør: node vaerktoej/billeder.js  - tegner alle retter til færdige billeder i img/ */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const R = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('FEJL', e.message));
  const js = ['ingredienser', 'ingredienser2', 'saeson', 'opskrifter', 'opskrifter2', 'opskrifter3', 'opskrifter4', 'opskrifter5', 'motor', 'tegn'].map(f => '<script>' + fs.readFileSync(path.join(R, 'js', f + '.js'), 'utf8') + '</script>').join('');
  await p.setContent('<body></body>' + js); const ids = await p.evaluate(() => OPS.map(r => r.id)); let sum = 0;
  fs.readdirSync(path.join(R, 'img')).forEach(f => f.endsWith('.webp') && fs.unlinkSync(path.join(R, 'img', f)));
  for (let i = 0; i < ids.length; i += 20) {
    const ud = await p.evaluate(async (del) => Promise.all(del.map(async id => { const S = 440, svg = TEGN.ret(OPS.find(r => r.id === id)).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" `).replaceAll('var(--s1)', '#d8432f').replaceAll('var(--s2)', '#a32c1d');
      const im = new Image(); await new Promise((a, f) => { im.onload = a; im.onerror = () => f(new Error('svg ' + id)); im.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); });
      const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(im, 0, 0, S, S); return [id, c.toDataURL('image/webp', .82).split(',')[1]]; })), ids.slice(i, i + 20));
    ud.forEach(([id, d]) => { const buf = Buffer.from(d, 'base64'); sum += buf.length; fs.writeFileSync(path.join(R, 'img', id + '.webp'), buf); });
  }
  console.log(ids.length + ' billeder, ' + Math.round(sum / 1024) + ' kB'); await b.close();
})();
