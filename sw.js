/*
 * PAK-MESH service worker — makes the guide work offline.
 *
 * Strategy
 *  - pages, code (scripts, styles), data JSON and the worker itself: network-first.
 *    An online visitor always gets the version that matches the page; the cache is
 *    only used when the network fails.
 *  - images and everything else: stale-while-revalidate (instant from cache, updated
 *    in the background).
 * Only same-origin GET requests are handled. The live map and the join form always
 * go to the network.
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

function save(req, res) {
  var copy = res.clone();
  caches.open(CACHE).then(function (c) { c.put(req, copy); });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  var isNav = req.mode === "navigate";
  var isCode = /^(script|style|worker|manifest)$/.test(req.destination) || /\/data\/[^/]+\.json$/.test(url.pathname) || /\/sw\.js$/.test(url.pathname);

  if (isNav || isCode) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) save(isNav ? "index.html" : req, res);
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || (isNav ? caches.match("index.html") : Response.error());
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) save(req, res);
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
