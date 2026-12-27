// Nejdřív síť, aby se projevily úpravy. Bez internetu se použije uložená kopie.
const C='vyjmenovana-slova-v1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||Response.error()));
});
