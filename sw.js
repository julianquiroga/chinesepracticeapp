// Service worker: cachea los recursos de la app para que funcione sin conexión
// después de la primera carga (útil para practicar sin datos/wifi). Estrategia:
// stale-while-revalidate — sirve de caché al instante y refresca en segundo plano.
const CACHE_NAME = "gwc-v34";

const SAME_ORIGIN_ASSETS = [
  "./",
  "./index.html",
  "./app.js",
  "./account.js",
  "./account-core.js",
  "./firebase-config.js",
  "./explore.js",
  "./exam.js",
  "./unit-guide.js",
  "./speak.js",
  "./unit-guide-data.js",
  "./unit-guide-data-b.js",
  "./unit-guide-data-c.js",
  "./unit-guide-data-d.js",
  "./exam-bank-a.js",
  "./exam-bank-b.js",
  "./exam-bank-c.js",
  "./data.js",
  "./hanzi-writer.min.js",
  "./strokes-data.js",
  "./char-pinyin.js",
  "./hsk-data.js",
  "./grammar-tips.js",
  "./grammar-map.js",
  "./hanzi-info.js",
  "./grammar-outline.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
];

// Las librerías vienen de un CDN externo; se cachean como respuestas "opacas"
// (no-cors) porque no podemos leer su contenido, pero sí guardarlas para reuso offline.
const CDN_ASSETS = [
  "https://unpkg.com/react@18.3.1/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js",
  "https://unpkg.com/@babel/standalone@7.29.8/babel.min.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // cache:"reload" evita que el caché HTTP del navegador (Pages: 10 min) meta archivos viejos en el caché nuevo.
    await Promise.all(SAME_ORIGIN_ASSETS.map(async (u) => {
      const res = await fetch(new Request(u, { cache: "reload" }));
      if (!res.ok) throw new Error("sw install: " + u + " " + res.status);
      await cache.put(u, res);
    }));
    await Promise.all(CDN_ASSETS.map(async (url) => {
      try {
        const res = await fetch(url, { mode: "no-cors" });
        await cache.put(url, res);
      } catch (e) {
        // sin conexión en la primera carga: se cacheará en la próxima visita online
      }
    }));
  })());
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // Las llamadas a Firebase van siempre a la red, nunca al caché.
  if (new URL(event.request.url).hostname.endsWith("googleapis.com")) return;
  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) {
      // Refresca en segundo plano sin bloquear la respuesta actual
      fetch(event.request, { cache: "no-cache" }).then((res) => {
        if (res && (res.ok || res.type === "opaque")) {
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, res));
        }
      }).catch(() => {});
      return cached;
    }
    try {
      const res = await fetch(event.request);
      // Archivos que se cargan bajo demanda (listas HSK, radicales, esquema): se guardan al usarlos la primera vez.
      if (res && res.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return res;
    } catch (e) {
      return cached || Response.error();
    }
  })());
});
