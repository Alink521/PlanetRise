const CACHE_NAME = "planetrise-v1";
const assetsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/connect.html",
  "/solution.html",
  "/schedule.html",
  "/learn.html",
  "/wellness.html",
  "/dashboard.html",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// Install service worker
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assetsToCache);
    })
  );
});

// Fetch offline content
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
