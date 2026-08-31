/* Service worker cho Sổ báo giảng Hoá học.
   Đổi PHIEN_BAN mỗi lần sửa index.html để điện thoại tải lại bản mới. */
const PHIEN_BAN = "sbg-v1";
const CUC_BO = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", ev => {
  ev.waitUntil(
    caches.open(PHIEN_BAN)
      .then(c => c.addAll(CUC_BO))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== PHIEN_BAN).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if(req.method !== "GET") return;

  const cungGoc = new URL(req.url).origin === self.location.origin;

  if(cungGoc){
    /* File của ứng dụng: ưu tiên mạng để luôn có bản mới, mất mạng thì lấy trong bộ nhớ đệm. */
    ev.respondWith(
      fetch(req)
        .then(res => {
          const ban = res.clone();
          caches.open(PHIEN_BAN).then(c => c.put(req, ban));
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  /* Phông chữ Google: lấy trong bộ nhớ đệm trước cho nhanh, nền tải bản mới. */
  ev.respondWith(
    caches.match(req).then(cache => {
      const mang = fetch(req)
        .then(res => {
          if(res && (res.ok || res.type === "opaque")){
            const ban = res.clone();
            caches.open(PHIEN_BAN).then(c => c.put(req, ban));
          }
          return res;
        })
        .catch(() => cache);
      return cache || mang;
    })
  );
});
