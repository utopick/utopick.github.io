// The complete LEARN beta is one HTML file, so this shell cache is enough for offline use.
const BASE = self.registration.scope;
const CACHE_PREFIX = "learn-beta-" + new URL(BASE).pathname.replace(/\W/g, "-") + "-";
const CACHE = CACHE_PREFIX + "v1";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(path => new URL(path, BASE)))).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(BASE).pathname)) return;
  event.respondWith(fetch(req).then(response => {
    if (response.ok) event.waitUntil(caches.open(CACHE).then(cache => cache.put(req, response.clone())));
    return response;
  }).catch(async () => (await caches.match(req, {ignoreSearch:true})) || (req.mode === "navigate" ? caches.match(new URL("index.html", BASE)) : undefined) || Response.error()));
});
