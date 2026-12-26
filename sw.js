const CACHE_NAME = "bid-a-list-8bit-v3";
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

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("bid-a-list-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always check the network first for page navigations so deployments update.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy)));
        }
        return response;
      } catch {
        return (await caches.match("./index.html")) || Response.error();
      }
    })());
    return;
  }

  // App files use cache-first for reliable offline play, with network fallback.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
      }
      return response;
    } catch {
      return Response.error();
    }
  })());
});