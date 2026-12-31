/* Invisible Deck — service worker do pacote GitHub Pages.
   Para atualizar: troque o número da versão abaixo (v7 -> v8) e suba este
   arquivo junto com o index.html novo. O cache antigo é apagado na ativação,
   então o iPhone nunca fica preso numa versão velha. */
var VERSION = 'v7';
var CACHE = 'invisible-deck-' + VERSION;
var CORE = [
  './',
  'index.html',
  'assets/menu_bg_tall_v3.jpg',
  'assets/Default_tall_v3.webp',
  'assets/loader_tall_v3.webp',
  'assets/icon-512-v4.png',
  'assets/apple-touch-icon-180-v4.png',
  'assets/apple-touch-icon-167-v4.png',
  'assets/apple-touch-icon-152-v4.png',
  'assets/apple-touch-icon-120-v4.png',
  'assets/return.webp',
  'assets/impulsis.webp',
  'assets/1background.jpg',
  'assets/2background.jpg',
  'assets/3background.jpg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  /* página: rede primeiro (versão nova entra na hora), cache só offline */
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('index.html');
      })
    );
    return;
  }
  /* assets: cache primeiro, guardando o que for baixado (cartas, botões...) */
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      });
    })
  );
});
