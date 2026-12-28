/* Starter appen og gør den klar til at virke uden net */
start();
/* appen kan ligge åben i flere dage. Når den kommer frem igen, skal dag, uge og klokkeslæt passe */
{ let sidst = Date.now(), dag = PLAN.dato(new Date()); document.addEventListener('visibilitychange', () => { if (document.hidden) { sidst = Date.now(); return; }
  const ny = PLAN.dato(new Date()) !== dag, skriver = document.activeElement && document.activeElement.matches('input,textarea,select'); if ($('dialog.kok') || (!ny && (skriver || $('dialog[open]') || Date.now() - sidst < 3e5))) return; if (ny) { lukAlle(); dag = PLAN.dato(new Date()); } sikrUge(); opdater(); }); }
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => {
  const havde = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r => { document.addEventListener('visibilitychange', () => { if (!document.hidden && r) r.update().catch(() => {}); }); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (havde) besked('Appen er opdateret. Luk og åbn den for at se det nye.'); });
});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
