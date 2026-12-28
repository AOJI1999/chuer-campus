'use strict';
const prefix = 'chuer-campus-shell-';
const version = prefix + '20261227-v1';
const home = self.registration.scope;
const absolute = path => new URL(path, home).href;
const assets = ['manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png'].map(absolute);
const page = absolute('index.html');
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version);
  await cache.addAll([page,...assets].map(url => new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const address = new URL(req.url);
  address.search = ''; address.hash = '';
  const target = address.href;
  if (![home,page,...assets].includes(target)) return;
  const key = target === home ? page : target;
  const update = (async () => {
    const response = await fetch(req);
    if (!response.ok || response.redirected) throw new Error('Network response unavailable');
    const backup = response.clone();
    const cache = await caches.open(version);
    await cache.put(key, backup).catch(() => {});
    return response;
  })();
  event.waitUntil(update.then(()=>{},()=>{}));
  event.respondWith((async () => {
    const fallback = await caches.open(version).then(cache=>cache.match(key)).catch(()=>null);
    if (!fallback) return update;
    return Promise.race([update.catch(()=>fallback), new Promise(resolve=>setTimeout(()=>resolve(fallback),2500))]);
  })());
});
