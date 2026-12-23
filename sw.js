// Tidak menyimpan data apa pun. Hanya menampilkan pesan saat HP offline.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>Tidak ada koneksi internet. Sambungkan lalu muat ulang.</p>',{headers:{'Content-Type':'text/html;charset=utf-8'}})));
});
