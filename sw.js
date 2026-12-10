// Ludo School offline cache. Bump VERSION whenever any file changes.
const VERSION = 'ludo-school-v9';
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
/*VOICE-START*/const VOICE = ["voice/bring-out.mp3", "voice/cannot.mp3", "voice/count-1.mp3", "voice/count-2.mp3", "voice/count-3.mp3", "voice/count-4.mp3", "voice/count-5.mp3", "voice/count-6.mp3", "voice/hint-roll-first.mp3", "voice/hint-wait.mp3", "voice/home-blue.mp3", "voice/home-green.mp3", "voice/home-red.mp3", "voice/home-yellow.mp3", "voice/lesson-01.mp3", "voice/lesson-02.mp3", "voice/lesson-03.mp3", "voice/lesson-04.mp3", "voice/lesson-05.mp3", "voice/lesson-06.mp3", "voice/lesson-07.mp3", "voice/lesson-08.mp3", "voice/lesson-09.mp3", "voice/lesson-10.mp3", "voice/lesson-11.mp3", "voice/lesson-12.mp3", "voice/lesson-13.mp3", "voice/lesson-14.mp3", "voice/lesson-15.mp3", "voice/lesson-16.mp3", "voice/lesson-17.mp3", "voice/lesson-18.mp3", "voice/lesson-19.mp3", "voice/lesson-20.mp3", "voice/lesson-21.mp3", "voice/lesson-22.mp3", "voice/lesson-23.mp3", "voice/lesson-24.mp3", "voice/no-move.mp3", "voice/only-six.mp3", "voice/roll-1.mp3", "voice/roll-2.mp3", "voice/roll-3.mp3", "voice/roll-4.mp3", "voice/roll-5.mp3", "voice/roll-6.mp3", "voice/roll-again.mp3", "voice/safe.mp3", "voice/sent-blue-green.mp3", "voice/sent-blue-red.mp3", "voice/sent-blue-yellow.mp3", "voice/sent-green-blue.mp3", "voice/sent-green-red.mp3", "voice/sent-green-yellow.mp3", "voice/sent-red-blue.mp3", "voice/sent-red-green.mp3", "voice/sent-red-yellow.mp3", "voice/sent-yellow-blue.mp3", "voice/sent-yellow-green.mp3", "voice/sent-yellow-red.mp3", "voice/tap-blue.mp3", "voice/tap-glowing.mp3", "voice/tap-green.mp3", "voice/tap-red.mp3", "voice/tap-yellow.mp3", "voice/try-this.mp3", "voice/voice-on.mp3", "voice/why-closer.mp3", "voice/why-danger.mp3", "voice/why-home.mp3", "voice/why-lane.mp3", "voice/why-out.mp3", "voice/why-safe.mp3", "voice/why-send-blue.mp3", "voice/why-send-green.mp3", "voice/why-send-red.mp3", "voice/why-send-yellow.mp3", "voice/wins-blue.mp3", "voice/wins-green.mp3", "voice/wins-red.mp3", "voice/wins-yellow.mp3"];/*VOICE-END*/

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

// The game page comes from the network when online, so a new release shows on the next open,
// and from the cache when offline. Everything else is cache first, falling back to the network.
// Audio is answered whole from the cache, without Range handling, which is fine for clips this short.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
          return r;
        })
        .catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).catch(() => caches.match('index.html'))
    )
  );
});
