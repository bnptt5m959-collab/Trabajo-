// Con conexión usa siempre la versión más reciente; sin conexión, la última guardada.
const CACHE = 'test-constitucion-v1';
const ARCHIVOS = ['./', 'index.html', 'estilo.css', 'app.js', 'logica.js', 'preguntas.txt', 'manifest.webmanifest',
  'icons/icono.svg', 'icons/icono-192.png', 'icons/icono-512.png', 'icons/apple-180.png'];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('test-constitucion-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (ev) => {
  const { request } = ev;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  ev.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(request);
      if (r.ok) ev.waitUntil(cache.put(request, r.clone()));
      return r;
    } catch (e) {
      const copia = await cache.match(request, { ignoreSearch: true });
      if (copia) return copia;
      throw e;
    }
  })());
});
