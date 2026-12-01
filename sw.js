/* Kişisel Asistan service worker: ağ öncelikli, çevrimdışıyken önbellekten açar */
const C="asistan-v6",A=["./","index.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);
  if(u.origin!==location.origin||u.pathname.startsWith("/rssp/"))return;
  e.respondWith(fetch(q).then(r=>{if(r.ok&&r.type==="basic"){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r})
    .catch(()=>caches.match(q).then(m=>m||(q.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{for(const w of ws){if("focus" in w)return w.focus()}return self.clients.openWindow("./")}));
});
