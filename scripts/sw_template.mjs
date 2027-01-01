/** Every cache this app creates starts with this: sister apps share the same origin. */
export const CACHE_PREFIX = 'the-photograph-closely-';

/**
 * Source of the offline service worker. Addresses are relative to sw.js.
 * It only ever serves the set of files it installed together, so a page never meets scripts from another version.
 */
export function buildServiceWorkerSource({ version, files }) {
  return `const PREFIX = '${CACHE_PREFIX}';
const CACHE = PREFIX + '${version}';
const FILES = ${JSON.stringify(['./', ...files], null, 2)};

self.addEventListener('install', (event) => {
  // 'reload' skips the browser's own cache, which could still hold the old page.
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const wanted = request.mode === 'navigate' ? './' : request;
  // ignoreVary: hosts that send "Vary: Origin" would otherwise make cached scripts miss offline.
  event.respondWith(
    caches.match(wanted, { cacheName: CACHE, ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(request))
  );
});
`;
}
