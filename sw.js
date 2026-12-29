// Notificações do aplicativo IMCA
self.addEventListener("push", e => {
  let a = {};
  try { a = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(a.titulo || "IMCA", {body:a.texto || "", icon:"icone.png"}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window", includeUncontrolled:true}).then(abas => {
    const aberta = abas.find(a => a.url.startsWith(self.registration.scope));
    return aberta ? aberta.focus() : clients.openWindow(self.registration.scope);
  }));
});
