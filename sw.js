// 海湖調代課 PWA：網路優先，避免舊版快取
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
