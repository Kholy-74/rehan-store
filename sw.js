// REHAN STORE — Service Worker: cache-first for the store shell + assets.
const CACHE = "rehan-store-v2";
const CORE = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest",
  "assets/logo.png", "assets/icon-192.png", "assets/icon-512.png",
  "assets/cardigan-navy-baby.jpg", "assets/cardigan-pink.jpg", "assets/cardigan-grey.jpg",
  "assets/sweater-olive.jpg", "assets/baby-shoes.jpg", "assets/scarf.jpg",
  "assets/gloves-dark.jpg", "assets/gloves-beige.jpg", "assets/macrame.jpg",
  "assets/cardigan-mint-baby.jpg", "assets/backpack-daisy.jpg", "assets/bag-sequin-black.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match("index.html")))
  );
});
