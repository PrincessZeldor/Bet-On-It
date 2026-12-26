const CACHE_NAME = "bid-a-list-8bit-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./sound.js",
  "./manifest.webmanifest",
  "./assets/1798242544933.png",
  "./assets/1798242620106.png",
  "./assets/1798242625030.jpg",
  "./assets/1798242549536.png",
  "./assets/1798242554060.png",
  "./assets/1798242595102.png",
  "./assets/1798242603893.png",
  "./assets/1798242610268.png",
  "./assets/1798242616107.png",
  "./assets/1798242655428.png",
  "./assets/1798242658410.png",
  "./assets/1798242662965.png",
  "./assets/1798242669915.png",
  "./assets/1798242671821.png",
  "./assets/1798242676728.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
