const CACHE="noa-v0.48.0";
const CORE=["./index.html","./assets/styles.css?v=0.47.0","./assets/experience.css?v=0.48.0","./assets/app.js?v=0.48.0","./assets/icon.svg?v=0.45.0","./manifest.webmanifest","./studio.html","./assets/studio.css?v=0.45.0","./assets/studio.js?v=0.45.0","./control.html","./board.html","./assets/board.css?v=0.45.0","./assets/board.js?v=0.45.0"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>(key.startsWith("noa-")||key.startsWith("forio-teacher-"))&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const request=event.request;if(request.method!=="GET")return;
 const url=new URL(request.url);if(url.origin!==self.location.origin)return;
 if(request.mode==="navigate"){event.respondWith(fetch(new Request(request,{cache:"no-store"})).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));return response}).catch(()=>caches.match(request).then(hit=>hit||caches.match("./index.html"))));return}
 if(CORE.some(path=>new URL(path,self.location.href).pathname===url.pathname)||/\.(?:css|js|svg|png|webmanifest)$/.test(url.pathname)){event.respondWith(fetch(request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));return response}).catch(()=>caches.match(request,{ignoreSearch:true})))}
});
