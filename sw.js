self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
self.addEventListener('push',e=>{const d=e.data.json();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.some(c=>c.visibilityState=='visible')?0:self.registration.showNotification(d.title,{body:d.body,icon:'icon.png',tag:d.tag,renotify:true,vibrate:[100,50,100]})))});
