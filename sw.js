// Офлайн-кэш. При изменении файлов увеличивайте VERSION — телефоны подтянут обновление.
const VERSION = "sopr-v7";
const FILES = ["./", "index.html", "manifest.webmanifest", "lib/pdf-lib.min.js", "lib/fontkit.umd.min.js",
  "assets/tpl_zay.pdf", "assets/tpl_sero.pdf", "assets/tpl_pcr.pdf", "assets/tpl_bak.pdf", "assets/carlito.ttf", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match("index.html"))));
});
