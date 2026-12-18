/* Çevrimdışı çalışma: uygulama dosyaları ilk açılışta önbelleğe alınır, sonra internetsiz açılır. */
const CACHE="sure-hafizasi-v67";
const FILES=["./","index.html","kelime.html","irab.html","belagat.html","tahrir-belagat.html","dilbilgisi.html","bahs.html","menhec.html","yds.html","mukaleme.html","masa.html","kisa-sureler.html","kisa-sureler.webmanifest","kuran-kelime.webmanifest","belagat-eserleri.webmanifest","icons/belagat-eserleri-192.png","icons/belagat-eserleri-512.png","icons/kuran-kelime-192.png","icons/kuran-kelime-512.png","icons/kisa-192.png","icons/kisa-512.png","masa.webmanifest","icons/masa-192.png","icons/masa-512.png","evrad.html","fonts.css","manifest.webmanifest","icons/icon-48.png","icons/icon-72.png","icons/icon-96.png","icons/icon-144.png","icons/icon-192.png","icons/icon-256.png","icons/icon-384.png","icons/icon-512.png","icons/maskable-512.png",
"fonts/amiri-arabic-400-normal.woff2","fonts/amiri-arabic-700-normal.woff2",
"fonts/figtree-latin-400-normal.woff2","fonts/figtree-latin-500-normal.woff2","fonts/figtree-latin-600-normal.woff2",
"fonts/figtree-latin-ext-400-normal.woff2","fonts/figtree-latin-ext-500-normal.woff2","fonts/figtree-latin-ext-600-normal.woff2",
"fonts/literata-latin-500-normal.woff2","fonts/literata-latin-700-normal.woff2",
"fonts/literata-latin-ext-500-normal.woff2","fonts/literata-latin-ext-700-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return res;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return res;}).catch(()=>caches.match("index.html"))));
});
