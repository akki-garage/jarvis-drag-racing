const CACHE='jarvis-drag-racing-v19';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./friday-starter.webp','./friday-starter-ready.webp','./friday-starter-go.webp','./car-raven.webp','./car-vortex.webp','./car-mustang.webp','./car-zenith.webp','./car-falcon.webp','./car-raven-rear.webp','./car-vortex-rear.webp','./car-mustang-rear.webp','./car-zenith-rear.webp','./car-falcon-rear.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res}).catch(()=>caches.match('./index.html'))))});
