const CACHE_NAME = "initao-libertad-v2";
const BASE_URL = new URL("./", self.registration.scope);
const APP_SHELL = [
  BASE_URL.href,
  new URL("manifest.webmanifest", BASE_URL).href,
  new URL("photos/logo.webp", BASE_URL).href,
  new URL("icons/icon-192.png", BASE_URL).href,
  new URL("icons/icon-512.png", BASE_URL).href,
];
const BUILD_MANIFEST_URL = new URL(".vite/manifest.json", BASE_URL).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const response = await fetch(BUILD_MANIFEST_URL);
      if (!response.ok) {
        throw new Error(`Could not load build asset list (${response.status}).`);
      }

      const manifest = await response.json();
      const builtAssets = Object.values(manifest).flatMap((entry) => [
        entry.file,
        ...(entry.css ?? []),
        ...(entry.assets ?? []),
      ]);
      const urls = [
        ...new Set([
          ...APP_SHELL,
          BUILD_MANIFEST_URL,
          ...builtAssets
            .filter((asset) => typeof asset === "string")
            .map((asset) => new URL(asset, BASE_URL).href),
        ]),
      ];

      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(urls);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("initao-libertad-") && key !== CACHE_NAME
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const requestUrl = new URL(request.url);

  if (
    request.method !== "GET" ||
    requestUrl.origin !== self.location.origin ||
    !requestUrl.href.startsWith(BASE_URL.href)
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response.ok) {
            await caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(BASE_URL.href, response.clone()));
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          return cachedPage ?? (await caches.match(BASE_URL.href));
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(async (cached) => {
      if (cached) return cached;

      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await caches
          .open(CACHE_NAME)
          .then((cache) => cache.put(request, response.clone()));
      }
      return response;
    })
  );
});
