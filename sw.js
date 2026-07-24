/* BI Blueprint PWA service worker.
   HTML/navigation = NETWORK-FIRST (fresh when online, so the installed app auto-updates; cached
   copy is the offline fallback). Static assets (fonts/icons/manifest) = CACHE-FIRST (fast). */
const CACHE='bib-v2';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const p=new URL(e.request.url).pathname;
  const isDoc = e.request.mode==='navigate' || e.request.destination==='document' || p.endsWith('/') || p.endsWith('index.html');
  if(isDoc){
    e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res;}).catch(()=>caches.match('./index.html').then(h=>h||caches.match('./'))));
  } else {
    e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match('./index.html'))));
  }
});
