// Hex Appeal offline cache.
// IMPORTANT: change VERSION every time any app file changes. That is what tells
// installed apps an update exists and shows them the update screen.
const VERSION = 'hexappeal-14';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/fonts.css',
  'fonts/Cinzel-600-latin-ext.woff2',
  'fonts/Cinzel-600-latin.woff2',
  'fonts/CinzelDecorative-700-latin-ext.woff2',
  'fonts/CinzelDecorative-700-latin.woff2',
  'fonts/Nunito-500-latin-ext.woff2',
  'fonts/Nunito-500-latin.woff2',
  'art/black-candle.jpg',
  'art/black-cat.jpg',
  'art/cauldron.jpg',
  'art/crystal-ball.jpg',
  'art/dragons-blood.jpg',
  'art/evil-eye.jpg',
  'art/grimoire.jpg',
  'art/hester.jpg',
  'art/hourglass.jpg',
  'art/mandrake.jpg',
  'art/margaux.jpg',
  'art/moonstone.jpg',
  'art/needle.jpg',
  'art/nightshade.jpg',
  'art/poppet.jpg',
  'art/raven-feather.jpg',
  'art/ravenna.jpg',
  'art/silver-moon.jpg',
  'art/summoning-circle.jpg',
  'art/sybil.jpg',
  'art/tarot.jpg',
  'art/witchs-knot.jpg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png'];

async function tell(msg) {
  const cs = await self.clients.matchAll({includeUncontrolled: true, type: 'window'});
  cs.forEach(c => c.postMessage(Object.assign({version: VERSION}, msg)));
}

// Download every file into a fresh cache, reporting progress as we go.
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    let done = 0;
    await tell({type: 'ha-progress', done, total: FILES.length});
    for (const f of FILES) {
      const r = await fetch(f, {cache: 'reload'});
      if (!r.ok) throw new Error('Could not download ' + f);
      await cache.put(f, r);
      done++;
      await tell({type: 'ha-progress', done, total: FILES.length});
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
    await tell({type: 'ha-ready'});
  })());
});

// Serve the installed version from the cache, so a launch never mixes old and new files.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true}) || (e.request.mode === 'navigate' && await c.match('./'));
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) { return (await c.match('index.html')) || Response.error(); }
  }));
});
