/* Pocketbook service worker: lets the app open without internet.
   The page is fetched fresh when online (so updates appear) and served from the cache when offline.
   Sign-in and sync requests (Supabase) are never cached. */
const CACHE = "pocketbook-v1";
const SHELL = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

const timeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]);
async function fresh(req, key) {
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") { const c = await caches.open(CACHE); c.put(key || req, res.clone()); }
  return res;
}
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (req.mode === "navigate" && url.origin === location.origin) {
    /* The app page: network first (3 s), then the saved copy. */
    e.respondWith(timeout(fresh(req, "./"), 3000).catch(() => caches.match("./")));
    return;
  }
  if (url.origin === location.origin || url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    /* Icons, manifest and the Inter font: saved copy first, refreshed in the background. */
    e.respondWith(caches.match(req).then(hit => { const net = fresh(req).catch(() => hit); return hit || net; }));
  }
});
