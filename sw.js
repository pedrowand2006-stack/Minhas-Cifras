const C='cifras-v5';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// com internet busca a versão nova; sem internet usa a cópia guardada
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{
    if(!r.ok)throw 0;
    const copia=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,copia)));return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
