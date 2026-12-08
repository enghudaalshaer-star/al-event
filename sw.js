/* حفظ صفحة الماسح وصفحة البطاقات على الجهاز حتى تفتحا بدون إنترنت.
   لا يتدخل في صفحة التسجيل ولوحة التحكم ولا في اتصالات Firestore */
const V = 'mw-gate-v3';
const PRE = ['gate.html', 'ticket.html', 'tickets.js', 'logo.webp', 'icon-180.png', 'vendor/zxing-reader.js', 'vendor/zxing_reader.wasm'];
const PAGES = ['/gate.html', '/ticket.html'];
const STATIC = ['/tickets.js', '/logo.webp', '/icon-180.png', '/vendor/zxing-reader.js', '/vendor/zxing_reader.wasm'];
const EXT = /^https:\/\/(www\.gstatic\.com\/firebasejs\/|cdn\.jsdelivr\.net\/npm\/firebase@|fonts\.googleapis\.com\/css2|fonts\.gstatic\.com\/)/;

self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(PRE)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mw-gate-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// الصفحات: من الشبكة أولاً (حتى تصل التحديثات)، وإن تأخرت أو انقطعت فمن الجهاز
async function pageFirst(req, path) {
  const c = await caches.open(V);
  try {
    const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
    if (res && res.ok) c.put(path.slice(1), res.clone());
    return res;
  } catch (e) {
    return (await c.match(path.slice(1))) || (await c.match(req)) || Response.error();
  }
}
// الملفات الثابتة: من الجهاز فوراً، مع تحديث في الخلفية
async function cacheFirst(req) {
  const c = await caches.open(V), hit = await c.match(req);
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === self.location.origin) {
    if (PAGES.includes(u.pathname)) return e.respondWith(pageFirst(req, u.pathname));
    if (STATIC.includes(u.pathname)) return e.respondWith(cacheFirst(req));
    return; // باقي الموقع (التسجيل واللوحة) كما هو
  }
  if (EXT.test(req.url)) e.respondWith(cacheFirst(req));
});
