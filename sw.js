/* 나의 농구팀 — 웹앱(홈 화면에 추가)용 서비스 워커
 * 늘 네트워크에서 새로 받고(그래서 고친 내용이 바로 보인다), 받은 화면 파일을 사본으로 둔다.
 * 인터넷이 끊겼을 때만 사본을 보여 준다. 서버 함수(api) 요청은 건드리지 않는다 (다른 주소). */
const CACHE = 'myhoop-web-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then((res) => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('./'))));
});
