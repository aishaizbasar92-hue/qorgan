const C="qorgan-v5";const F=["./","index.html","css/style.css","js/data-constitution.js","js/data-extra.js","js/i18n.js","js/engine.js","js/art.js","js/data-lawyers.js","js/data-en.js","js/app.js","icon.svg","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
