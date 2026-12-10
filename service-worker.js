const CACHE_NAME = "seba-apps-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./customer-premium.html",
  "./seba-driver-updated.html",
  "./manifest.json",
  "./customer.webmanifest",
  "./driver.webmanifest",
  "./icons/seba.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("seba-apps-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/rest/") || url.pathname.includes("/auth/") || url.pathname.includes("/functions/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        }
        return response;
      }).catch(async () => {
        const exact = await caches.match(req);
        if (exact) return exact;
        const path = url.pathname;
        if (path.endsWith("/customer-premium.html")) return caches.match("./customer-premium.html");
        if (path.endsWith("/seba-driver-updated.html")) return caches.match("./seba-driver-updated.html");
        return caches.match("./index.html");
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
      }
      return response;
    }))
  );
});