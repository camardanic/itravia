/* Solo per la copia di prova: apre la prenotazione quando si tocca la notifica */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async f=>{
  const u=e.notification.data;if(f[0])try{await f[0].focus();return await f[0].navigate(u)}catch{}return clients.openWindow(u)}))});
