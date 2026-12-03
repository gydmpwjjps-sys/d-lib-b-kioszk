// Hotel Délibáb kioszk – offline tartalék.
// Mindig a hálózatról próbál tölteni (így a frissítések azonnal megjelennek),
// és csak akkor használja a tárolt másolatot, ha nincs kapcsolat.
const CACHE = "delibab-kioszk";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // TeamUp, Jotform, Villa Cuvée: mindig élő
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}))
  );
});
