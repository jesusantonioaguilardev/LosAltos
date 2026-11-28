/* Reemplaza al service worker del sitio anterior (app de Vue instalable).
   Al activarse borra la copia guardada del sitio viejo, se desinstala
   y recarga las pestañas abiertas para que muestren el sitio actual. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var claves = await caches.keys();
    await Promise.all(claves.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var ventanas = await self.clients.matchAll({ type: 'window' });
    ventanas.forEach(function (c) { c.navigate(c.url); });
  })());
});
