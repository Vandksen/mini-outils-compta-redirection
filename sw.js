// L'ancienne adresse ne sert plus le site : ce service worker remplace l'ancien,
// vide ses caches, se désinscrit et renvoie les onglets ouverts vers mini-outils.fr.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) {
      const u = new URL(c.url);
      c.navigate("https://mini-outils.fr" + u.pathname + u.search + u.hash);
    }
  })());
});
