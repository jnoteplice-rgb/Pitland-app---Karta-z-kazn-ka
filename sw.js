'use strict';

// Nahrávání přes nahravky.html skončilo 24. 12. 2026, nahrává se přes Plaud a provozní appku.
// Zůstává jen přesměrování: kdo má starou appku v telefonu a nasdílí do ní nahrávku, uvidí upozornění.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'POST') return;
  const url = new URL(event.request.url);
  if (!url.pathname.endsWith('/nahravky.html')) return;
  event.respondWith(Response.redirect(url.origin + url.pathname, 303));
});
