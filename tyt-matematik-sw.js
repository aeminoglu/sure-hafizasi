/* TYT Matematik: yalnız kendi dosyalarını önbelleğe alır (kapsam: tyt-matematik*). */
const CACHE="tyt-matematik-v2";
const FILES=["tyt-matematik.html","tyt-sorular.js","tyt-ozet.js","tyt-ders.js","tyt-matematik.webmanifest","fonts.css","icons/tyt-192.png","icons/tyt-512.png",

"fonts/figtree-latin-400-normal.woff2","fonts/figtree-latin-500-normal.woff2","fonts/figtree-latin-600-normal.woff2",
"fonts/figtree-latin-ext-400-normal.woff2","fonts/figtree-latin-ext-500-normal.woff2","fonts/figtree-latin-ext-600-normal.woff2",
"fonts/literata-latin-500-normal.woff2","fonts/literata-latin-700-normal.woff2",
"fonts/literata-latin-ext-500-normal.woff2","fonts/literata-latin-ext-700-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("tyt-matematik-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return res;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
