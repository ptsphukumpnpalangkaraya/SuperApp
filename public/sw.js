// Cache public, content-addressed assets ONLY. Never cache employee data or API.
const CACHE="superapp-v524-0d509b1e44429806",PUBLIC=new Set(["/assets/style.e1a7c68ef411916e.css", "/assets/bridge.41f3e1c5358a29ad.js", "/assets/vendor.2e6567a688b8db00.js", "/assets/app.04fdb623f803e067.js"]);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.add("/offline.html")).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("superapp-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==self.location.origin||u.pathname.startsWith("/api/"))return;
 if(r.mode==="navigate"){event.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match("/offline.html")).then(x=>x||new Response("SuperApp memerlukan internet.",{status:503,headers:{"Content-Type":"text/plain"}}))));return;}
 if(u.search||!PUBLIC.has(u.pathname))return;
 event.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&res.type==="basic")await c.put(r,res.clone()).catch(()=>{});return res;}).catch(()=>fetch(r)));
});
