/* Push apenas: nenhum dado privado ou resposta da API é colocado em cache. */
const appURL = new URL(self.registration.scope);
const iconURL = new URL('icons/icon-192.png?v=purple-heart-1', appURL).href;
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data?.json() ?? {}; } catch { /* Mensagem inválida ainda gera notificação visível. */ }
  event.waitUntil(self.registration.showNotification('❤️eu te amo❤️', {
    icon: iconURL,
    badge: iconURL,
    // A URL é fixa para impedir redirecionamento para outros sites.
    data: { url: appURL.href, eventId: payload.eventId },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const app = windows.find((client) => {
      const url = new URL(client.url);
      return url.origin === appURL.origin && url.pathname.startsWith(appURL.pathname);
    });
    if (app) { await app.navigate(appURL.href); return app.focus(); }
    return self.clients.openWindow(appURL.href);
  })());
});
