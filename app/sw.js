// Service worker: la app abre sin conexión con los últimos datos descargados.
const CACHE = 'informado-v31';
const BASE = ['./', 'index.html', 'app.css', 'app.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-mask-192.png', 'icono-mask-512.png', 'icono-180.png', 'icono-32.png', 'icono-16.png', 'poster.js', 'poster.css'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // Datos y código: primero la red (siempre lo último), si no hay conexión, la copia guardada.
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request)));
});
