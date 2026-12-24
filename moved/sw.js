// The app moved to /HalalHai/. This replaces the old app's saved copy, so phones that kept it go to the new address too.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith("halalhai-")) await caches.delete(name);
    await self.clients.claim();
    await self.registration.unregister();
    // Pages from the old app reload themselves at this point. This moves any that don't.
    for (const page of await self.clients.matchAll({ type: "window" })) if (new URL(page.url).pathname.startsWith("/HalalLens/")) await page.navigate("/HalalHai/").catch(() => {});
  })());
});
