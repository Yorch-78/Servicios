
const CACHE = 'agenda-servicios-pwa-v19';

const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/app-icon.webp',
  './icons/playstore-icon.png',
  './assets/Tablas 2026.csv',
  './assets/Diferencias.csv',
  './docs/convenio 2025-2029.pdf',
  './docs/tablas 2026.pdf',
  './docs/Fondo Social.pdf',
  './docs/Familia Numerosa.pdf',
  './docs/Grado Sanguineo.pdf',
  './docs/Lista Promocion.pdf',
  './docs/Permisos Retribuidos.pdf'

];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    )
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (
    request.method !== 'GET' ||
    new URL(request.url).origin !== self.location.origin
  ) return;

  const url = new URL(request.url);

  // La autenticación siempre se descarga desde GitHub.
  if (url.pathname.endsWith('/firebase-auth.js')) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
    );
    return;
  }

  // El resto de archivos conserva la caché habitual.
  event.respondWith(
    caches.match(request).then(hit =>
      hit || fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache =>
            cache.put(request, copy)
          );
        }
        return response;
      }).catch(() => caches.match('./index.html'))
    )
  );
});
