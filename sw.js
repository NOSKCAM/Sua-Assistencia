// Service worker mínimo: habilita a instalação do app.
// Não faz cache, para o Firebase e os dados sempre virem do servidor.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
