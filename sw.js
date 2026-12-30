/* Invisible Deck — service worker (pacote GitHub Pages, assets em chunks).
   Para atualizar: troque o número da versão abaixo (v6 -> v7) e suba este
   arquivo junto com o index.html e os chunks novos. O cache antigo é
   apagado na ativação, então o iPhone nunca fica preso numa versão velha. */
var VERSION = 'v6';
var CACHE = 'invisible-deck-' + VERSION;
var CORE = [
  './',
  'index.html',
  'chunks/core-1.js',
  'chunks/core-2.js',
  'chunks/core-3.js',
  'chunks/core-4.js'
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
  /* chunks dos baralhos e demais arquivos: cache primeiro, guardando o
     que for baixado (cartas de cada deck entram no cache no 1º uso) */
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
