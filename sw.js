self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim());
});

// 接收背景 Push 推播（未來若串接 Firebase Cloud Messaging 或 Web Push 可直接觸發）
self.addEventListener('push', (event) => {
    let data = { title: '井鹿背單字', body: '你有新的學習提醒！' };
    try {
        if (event.data) {
            data = { ...data, ...event.data.json() };
        }
    } catch (e) {
        if (event.data) data.body = event.data.text();
    }

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            tag: data.tag || 'ika-vocab-notify',
            renotify: true,
            data: data.url || './index_v2_2.html'
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = event.notification.data || './index_v2_2.html';
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
            for (const client of list) {
                if ('focus' in client) return client.focus();
            }
            return clients.openWindow(targetUrl);
        })
    );
});