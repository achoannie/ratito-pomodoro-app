const CACHE = 'ratito-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(clients.claim()));

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    // only our own files, only GET (never Supabase logins etc.)
    if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                const copy = response.clone();
                caches.open(CACHE).then((cache) => cache.put(event.request, copy));
                return response;
            })
            .catch(() => caches.match(event.request))   // offline → use the saved copy
    );
});

// RAT-03: clicking a "Time's up!" notification brings Ratito back to the front
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((tabs) => {
            const open = tabs.find((tab) => tab.url.startsWith(self.location.origin));
            return open ? open.focus() : clients.openWindow('/');
        })
    );
});