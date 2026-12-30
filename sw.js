// Conservative PWA shell cache: network-first for same-origin GETs, cache
// only as an offline fallback. Never intercepts API/provider traffic
// (cross-origin), non-GET requests, or range requests, so a new deploy is
// picked up on the next online load instead of being locked to an old build.
const CACHE = 'owngpt-shell-v1';

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request, { ignoreSearch: request.mode === 'navigate' });
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const shell = await caches.match(new URL('./', self.registration.scope).href, { ignoreSearch: true });
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
