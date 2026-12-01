const CACHE="russian-all-v3";
const FILES=["./", "index.html","vocab.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "basics/maskable-icon-512x512.png", "basics/pwa-192x192.png", "basics/apple-touch-icon-180x180.png", "basics/favicon.ico", "basics/index.html", "basics/pwa-64x64.png", "basics/pwa-512x512.png", "basics/icon.svg", "basics/manifest.webmanifest", "basics/assets/index-B2nRRQuy.css", "basics/assets/index-DIyDbQwR.js", "phrases/maskable-icon-512x512.png", "phrases/pwa-192x192.png", "phrases/apple-touch-icon-180x180.png", "phrases/favicon.ico", "phrases/index.html", "phrases/pwa-64x64.png", "phrases/pwa-512x512.png", "phrases/icon.svg", "phrases/manifest.webmanifest", "phrases/assets/index-CUb6VHBn.css", "phrases/assets/index-BMKUk_bs.js", "basics/", "phrases/"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).catch(()=>caches.match("index.html"))));
});
