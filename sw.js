/*
 * PAK-MESH service worker — makes the guide work offline.
 * Strategy: navigations are network-first (fresh page when online, cached page when not);
 * everything else is stale-while-revalidate (instant from cache, updated in the background).
 * Only same-origin GET requests are handled. The live map and the join form always go to the network.
 */
var CACHE = "pakmesh-v1";
var CORE = [
  "./",
  "index.html",
  "css/styles.css",
  "js/config.js",
  "js/app.js",
  "manifest.webmanifest",
  "assets/logo.svg",
  "assets/favicon.svg",
  "assets/icon-192.png",
  "assets/qr-site.svg",
  "assets/qr-play-store.svg",
  "assets/qr-app-store.svg",
  "data/news.json",
  "data/events.json",
  "data/firmware.json",
  "data/nodes.json",
  "data/gallery.json",
  "data/hardware.json"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(new Request(url, { cache: "reload" })).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf("pakmesh-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match("index.html"); });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
