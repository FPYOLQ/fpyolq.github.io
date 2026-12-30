/* Chispa Studio: deja la app lista para abrir rápido y sin internet. */
const VERSION = 'chispa-studio-v2';
const BASE = ['./', 'nube.js', 'manifest.webmanifest', 'f/anton.woff2', 'f/inter.woff2', 'icono-192.png', 'icono-512.png', 'icono-180.png'];
const RAIZ = new URL('./', self.location).pathname;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nombres) => Promise.all(nombres.filter((n) => n.startsWith('chispa-studio-') && n !== VERSION).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const pide = e.request;
  if (pide.method !== 'GET') return;
  const url = new URL(pide.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(RAIZ)) return;

  // La página: primero internet, para que cada corrección llegue al momento; sin señal, la guardada.
  if (pide.mode === 'navigate') {
    e.respondWith(
      fetch(url.href, { cache: 'no-cache' })
        .then((res) => { const copia = res.clone(); caches.open(VERSION).then((c) => c.put('./', copia)); return res; })
        .catch(() => caches.match('./'))
    );
    return;
  }
  // Letras e iconos: primero lo guardado.
  e.respondWith(
    caches.match(pide).then((guardado) => guardado || fetch(pide).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSION).then((c) => c.put(pide, copia)); }
      return res;
    }))
  );
});
