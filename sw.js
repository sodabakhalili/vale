/* Eerst het netwerk (altijd de nieuwste versie), anders de opgeslagen kopie. Na een wijziging: nummer ophogen. */
const NAAM = 'vale-v2';
const BESTANDEN = ['./', 'index.html', 'stijl.css', 'woorden1.js', 'woorden2.js', 'gesprekken.js', 'trucos.js', 'teken.js', 'geluid.js', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAAM).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('vale-') && n !== NAAM).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(NAAM).then((c) => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
