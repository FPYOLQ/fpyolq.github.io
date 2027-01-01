/* Chispa Studio: deja la app lista para abrir rápido y sin internet. */
const VERSION = 'chispa-studio-v4';
const BASE = ['./', 'nube.js', 'manifest.webmanifest', 'f/anton.woff2', 'f/inter.woff2', 'icono-192.png', 'icono-512.png', 'icono-180.png', 'insignia.png'];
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

// Avisos: llega uno y se muestra, aunque la app esté cerrada.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (er) { d = { cuerpo: e.data ? e.data.text() : '' }; }
  const opciones = { body: d.cuerpo || '', icon: 'icono-192.png', badge: 'insignia.png', lang: 'es', data: { url: d.url || RAIZ } };
  if (d.etiqueta) { opciones.tag = d.etiqueta; opciones.renotify = true; }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.titulo || 'Chispa Studio', opciones),
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((abiertas) => abiertas.forEach((c) => c.postMessage({ refresca: true }))).catch(() => {})
  ]));
});

// Al tocar el aviso: abre la app en ese pedido, o la trae al frente si ya estaba abierta.
// Una novedad puede llevar a la página de Chispa: esa se abre tal cual.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  let destino = new URL(RAIZ, self.location).href, fuera = false;
  try {
    const u = new URL((e.notification.data && e.notification.data.url) || RAIZ, self.location);
    if (u.origin === self.location.origin) { destino = u.href; fuera = !u.pathname.startsWith(RAIZ); }
  } catch (er) { /* dirección rara: se abre el inicio */ }
  if (fuera) return e.waitUntil(self.clients.openWindow(destino));
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((abiertas) => {
    const una = abiertas.find((c) => { try { const u = new URL(c.url); return u.origin === self.location.origin && u.pathname.startsWith(RAIZ); } catch (er) { return false; } });
    if (!una) return self.clients.openWindow(destino);
    una.postMessage({ abrir: destino });
    return una.focus().catch(() => {});
  }));
});
