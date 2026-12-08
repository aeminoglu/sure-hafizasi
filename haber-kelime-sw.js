/* Haber Arapçası 10.000 Kelime: yalnız kendi sayfasını ve verisini önbelleğe alır (kapsam: haber-kelime*). */
const CACHE="haber-kelime-v2";
const FILES=["haber-kelime.html","haber-kelime-veri.json","haber-kelime.webmanifest","fonts.css","icons/haber-192.png","icons/haber-512.png",
"fonts/amiri-arabic-400-normal.woff2","fonts/amiri-arabic-700-normal.woff2",
"fonts/figtree-latin-400-normal.woff2","fonts/figtree-latin-500-normal.woff2","fonts/figtree-latin-600-normal.woff2",
"fonts/figtree-latin-ext-400-normal.woff2","fonts/figtree-latin-ext-500-normal.woff2","fonts/figtree-latin-ext-600-normal.woff2",
"fonts/literata-latin-500-normal.woff2","fonts/literata-latin-700-normal.woff2",
"fonts/literata-latin-ext-500-normal.woff2","fonts/literata-latin-ext-700-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("haber-kelime-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return res;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
