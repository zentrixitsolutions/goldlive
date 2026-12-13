const CACHE='goldlive-v36';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','zentrix-logo.png','marketpulse-logo.png','lwc.js'])));self.skipWaiting()});
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // live market data always comes from the network
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
