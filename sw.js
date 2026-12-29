// 有网时总是取最新版，没网时用上次存下的版本
const CACHE='puke80';
const FILES=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
    if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
        if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}
        return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
