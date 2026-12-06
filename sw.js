// Keystix: service worker tối thiểu để trình duyệt cho phép cài app.
// Không lưu dữ liệu kế toán vào bộ nhớ máy; mọi dữ liệu luôn lấy từ máy chủ.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
