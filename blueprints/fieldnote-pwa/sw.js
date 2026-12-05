const CACHE_NAME="fieldnote-shell-v1";
const SHELL_FILES=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./offline.html","./icons/icon-192.svg","./icons/icon-512.svg"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL_FILES)));
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(name=>name.startsWith("fieldnote-shell-")&&name!==CACHE_NAME).map(name=>caches.delete(name)));
  await self.clients.claim();
 })());
});
self.addEventListener("message",event=>{
 if(event.data?.type==="SKIP_WAITING")self.skipWaiting();
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(request.mode==="navigate"){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request);
    if(response.ok){
     const cache=await caches.open(CACHE_NAME);
     await cache.put(new URL("./",self.registration.scope).href,response.clone());
    }
    return response;
   }catch(error){
    return await caches.match(request)||await caches.match(new URL("./offline.html",self.registration.scope).href);
   }
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(request);
  if(cached)return cached;
  return fetch(request);
 })());
});
