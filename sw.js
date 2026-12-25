// 離線快取：題目、圖、程式先存在手機；有網路時首頁和題庫先抓新的，抓不到才用快取
var VERSION = 'afff1341aa';
var CACHE = 'gongdi-' + VERSION;
var PRECACHE = ["./","index.html","bank.json","manifest.webmanifest","figs/fig-001faef73a.png","figs/fig-01feff54fb.png","figs/fig-0369f015de.png","figs/fig-088f9533f1.png","figs/fig-0da5818610.png","figs/fig-12d8eff046.png","figs/fig-13f45d8c92.png","figs/fig-16977d47db.png","figs/fig-172f68769a.png","figs/fig-1ebae8cfb1.png","figs/fig-24b52a2264.png","figs/fig-25791e5eed.png","figs/fig-299854f823.png","figs/fig-29b0fd9594.png","figs/fig-2d7ac1c9ac.png","figs/fig-2fef33269e.png","figs/fig-3bd6c3b0cf.png","figs/fig-46191f4652.png","figs/fig-4a743d89ad.png","figs/fig-4bbc20b3af.png","figs/fig-4e7368cacc.png","figs/fig-50967f4468.png","figs/fig-516cc8c4cf.png","figs/fig-537e12c6cc.png","figs/fig-538ad75a28.png","figs/fig-55dbbc3c9c.png","figs/fig-57ffc9e5ab.png","figs/fig-58032ce4ac.png","figs/fig-5a6eeec2a4.png","figs/fig-5ab4fdf47d.png","figs/fig-5c264a51a3.png","figs/fig-5c7fe828f2.png","figs/fig-5ec7898ffb.png","figs/fig-67199751d7.png","figs/fig-67d411ec4a.png","figs/fig-6967cb8c3a.png","figs/fig-6a944041f1.png","figs/fig-6acc3539e2.png","figs/fig-6e805fe034.png","figs/fig-734744fde1.png","figs/fig-754d9fb71f.png","figs/fig-783b66bee6.png","figs/fig-78daf40583.png","figs/fig-7b407e9cd1.png","figs/fig-7c53cd0d6b.png","figs/fig-7e778b7a12.png","figs/fig-7e93db4049.png","figs/fig-7e9ce90d9f.png","figs/fig-84df75cbfb.png","figs/fig-8650b28c28.png","figs/fig-9830524e3b.png","figs/fig-9d9e6e82e8.png","figs/fig-a05a84c17f.png","figs/fig-a3cd3d8cd1.png","figs/fig-a8a60b0830.png","figs/fig-b03b0a2218.png","figs/fig-b87ae303c4.png","figs/fig-b98d177f66.png","figs/fig-ba16639e2c.png","figs/fig-baf5c6184b.png","figs/fig-c71fcf225f.png","figs/fig-ca0428ce96.png","figs/fig-cac8e44a5d.png","figs/fig-d686f73d31.png","figs/fig-dc4290866c.png","figs/fig-e097957557.png","figs/fig-e27179346e.png","figs/fig-e740bc15f2.png","figs/fig-e78a55885d.png","figs/fig-f0586ed033.png","figs/fig-f7d794fbe5.png","figs/fig-fbe437a315.png","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","icons/play-icon-512.png"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('gongdi-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function fresh(req) {   // 網路優先：拿到新的就順便更新快取
  return fetch(req).then(function (r) {
    if (r && r.ok) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
    return r;
  }).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || caches.match('index.html'); }); });
}
function cached(req) {  // 快取優先：圖片、圖示、字型
  return caches.match(req).then(function (m) {
    return m || fetch(req).then(function (r) {
      if (r && (r.ok || r.type === 'opaque')) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
      return r;
    });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin === location.origin) {
    if (req.mode === 'navigate' || /\/(index\.html|bank\.json)?$/.test(u.pathname) || /bank\.json$/.test(u.pathname)) { e.respondWith(fresh(req)); return; }
    e.respondWith(cached(req)); return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(cached(req));
});
