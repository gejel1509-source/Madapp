/* Starter appen og gør den klar til at virke uden net */
start();
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => {
  const havde = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r => { document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); }); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (havde) besked('Appen er opdateret. Luk og åbn den for at se det nye.'); });
});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
