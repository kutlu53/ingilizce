/* Sürümü değiştirdiğinde (herhangi bir dosyayı güncellediğinde) bu numarayı artır:
   böylece telefon yeni sürümü indirir ve eski önbelleği siler. */
const CACHE = "ingilizce-v4";

const ASSETS = [
  "./",
  "./index.html",
  "./kelime.html",
  "./yds.html",
  "./ileri.html",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

// Kur: tüm dosyaları önbelleğe al
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Etkinleş: eski sürüm önbelleklerini temizle (kelime-v1 dahil)
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// İstekleri karşıla: önce önbellek, yoksa ağ; sayfa gezinmelerinde çevrimdışıysa ana menüye düş
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => {
          if (req.mode === "navigate") return caches.match("./index.html");
        });
    })
  );
});
