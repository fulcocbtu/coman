// Service worker do app COMAN: permite "Instalar app" e mostra as notificações (avisos de permuta, sábado etc.)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
 
// Chegou um aviso do COMAN (enviado pelo servidor pelo Firebase)
self.addEventListener('push', function (e) {
    var d = {};
    try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
    var info = d.data || d, n = d.notification || {};
    var titulo = info.titulo || n.title || 'COMAN';
    var corpo = info.corpo || n.body || '';
    e.waitUntil(self.registration.showNotification(titulo, {
        body: corpo,
        icon: 'coman-192.png',
        badge: 'coman-192.png',
        tag: 'coman-' + (info.quando || Date.now()),
        vibrate: [200, 100, 200]
    }));
});
 
// Tocou na notificação: abre (ou traz para frente) o app
self.addEventListener('notificationclick', function (e) {
    e.notification.close();
    var url = self.registration.scope;
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
        for (var i = 0; i < lista.length; i++) { if (lista[i].url.indexOf(url) === 0 && 'focus' in lista[i]) return lista[i].focus(); }
        return self.clients.openWindow(url);
    }));
});
 
