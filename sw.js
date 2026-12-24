const CACHE='agenda-servicios-pwa-v14';
const CORE=['./','./index.html','./styles.css','./app.js','./firebase-auth.js','./manifest.webmanifest','./icons/app-icon.webp','./icons/playstore-icon.png','./assets/Tablas 2026.csv','./assets/Diferencias.csv','./docs/convenio 2025-2029.pdf','./docs/tablas 2026.pdf','./docs/Fondo social.pdf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return res}).catch(()=>caches.match('./index.html'))));});
