// רשת קודם, ובלי קליטה נטען העותק השמור
const C='parking-v1',A=['./','index.html','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)c.put(e.request,r.clone());return r}
  catch{return await c.match(e.request,{ignoreSearch:true})||await c.match('./')||Response.error()}})())});
