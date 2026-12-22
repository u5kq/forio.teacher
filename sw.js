const CACHE="forio-teacher-v0.24.1";
const CORE=["./index.html","./assets/styles.css?v=0.24.1","./assets/app.js?v=0.24.1","./assets/icon.svg","./manifest.webmanifest"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("forio-teacher-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(request.mode==="navigate"){
  event.respondWith(fetch(request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put("./index.html",copy));}
   return response;
  }).catch(()=>caches.match("./index.html")));
  return;
 }
 const core=CORE.some(path=>new URL(path,self.location.href).pathname===url.pathname);
 if(core||/\.(?:css|js|svg|png|webmanifest)$/.test(url.pathname)){
  event.respondWith(fetch(request).then(response=>{
   if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));
   return response;
  }).catch(()=>caches.match(request,{ignoreSearch:true})));
 }
});