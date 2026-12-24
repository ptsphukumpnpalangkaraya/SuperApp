// Cache public, content-addressed assets ONLY. Never cache employee data or API.
const CACHE="superapp-v523-52e6eb79c54cc31d",PUBLIC=new Set(["/assets/style.f99f60ba747f34e3.css", "/assets/bridge.41f3e1c5358a29ad.js", "/assets/vendor.2e6567a688b8db00.js", "/assets/app.1101f3ff2d092d8c.js"]);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.add("/offline.html")).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("superapp-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==self.location.origin||u.pathname.startsWith("/api/"))return;
 if(r.mode==="navigate"){event.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match("/offline.html")).then(x=>x||new Response("SuperApp memerlukan internet.",{status:503,headers:{"Content-Type":"text/plain"}}))));return;}
 if(u.search||!PUBLIC.has(u.pathname))return;
 event.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&res.type==="basic")await c.put(r,res.clone()).catch(()=>{});return res;}).catch(()=>fetch(r)));
});
