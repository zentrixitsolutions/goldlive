const CACHE='goldlive-v42';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','zentrix-logo.png','marketpulse-logo.png','lwc.js'])));self.skipWaiting()});
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // live market data always comes from the network
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});

/* Price alerts from your MarketPulse server (works when the app is closed) */
self.addEventListener('push',e=>{e.waitUntil((async()=>{let title='MarketPulse alert',body='Your gold price alert was hit.';
  try{const c=await caches.open('mp-cfg'),r=await c.match('mp-cfg'),cfg=r&&await r.json();
    if(cfg&&cfg.url){const j=await(await fetch(cfg.url+'/fired?dev='+encodeURIComponent(cfg.dev),{cache:'no-store'})).json();const f=(j.fired||[]).slice(-1)[0];if(f&&f.msg)body=f.msg}}catch(err){}
  await self.registration.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',vibrate:[400,150,400,150,400],tag:'mp-alert',renotify:true,requireInteraction:true})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const all=await clients.matchAll({type:'window',includeUncontrolled:true});
  for(const c of all){if('focus' in c)return c.focus()}return clients.openWindow('./')})())});
