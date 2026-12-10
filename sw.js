// Ludo School offline cache. Bump VERSION whenever any file changes.
const VERSION = 'ludo-school-v7';
const FILES = [
  './',
  'index.html',
  'manifest.json',
  'fonts/baloo2-800.woff2',
  'fonts/andika-400.woff2',
  'fonts/andika-700.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];
// Recorded voice clips. This line is written by tools/build_voice.py.
/*VOICE-START*/const VOICE = [];/*VOICE-END*/

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(FILES).then(() =>
        // The game must install even if a clip fails to download; a missing clip falls back to the phone's voice.
        Promise.allSettled(VOICE.map((f) => c.add(f)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache first, so the game opens with no connection. Falls back to the network, then to the game page.
// Audio is answered whole from the cache, without Range handling, which is fine for clips this short.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).catch(() => caches.match('index.html'))
    )
  );
});
