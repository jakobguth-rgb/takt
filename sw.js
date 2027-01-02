// Bei jeder Änderung an den Dateien die Nummer erhöhen, damit das iPhone die neue Fassung lädt.
const C = "takt-16";
const F = ["./", "index.html", "app.css", "app.js", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("takt-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(c => c.match(r.mode === "navigate" ? "index.html" : r, { ignoreSearch: true })).then(h => h || fetch(r)));
});
