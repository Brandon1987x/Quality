const CACHE_NAME = 'aero-ipc-v2-2026-12-01';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './apple-touch-icon.png',
  './data/failure_modes.json',
  './data/as9100_clauses.json',
  './data/standards_docs.json',
  './data/drawings_guide.json',
  './images/reference/bga_c1c2_acceptable.jpg',
  './images/reference/bga_voiding.jpg',
  './images/reference/bga_voiding_acceptable.jpg',
  './images/reference/bga_voiding_desirable.jpg',
  './images/reference/bridging.jpg',
  './images/reference/bridging_acceptable.jpg',
  './images/reference/bridging_desirable.jpg',
  './images/reference/cold_c1_acceptable.jpg',
  './images/reference/cold_joint.jpg',
  './images/reference/cold_joint_acceptable.jpg',
  './images/reference/cold_joint_desirable.jpg',
  './images/reference/dendrites.jpg',
  './images/reference/dendrites_acceptable.jpg',
  './images/reference/dendrites_c1_acceptable.jpg',
  './images/reference/dendrites_desirable.jpg',
  './images/reference/dewetting.jpg',
  './images/reference/dewetting_acceptable.jpg',
  './images/reference/dewetting_c1c2_acceptable.jpg',
  './images/reference/dewetting_desirable.jpg',
  './images/reference/lifted_c1_acceptable.jpg',
  './images/reference/lifted_pad.jpg',
  './images/reference/lifted_pad_acceptable.jpg',
  './images/reference/lifted_pad_desirable.jpg',
  './images/reference/mlcc_c1_acceptable.jpg',
  './images/reference/mlcc_crack.jpg',
  './images/reference/mlcc_crack_acceptable.jpg',
  './images/reference/mlcc_crack_desirable.jpg',
  './images/reference/pth_c1_acceptable_50.jpg',
  './images/reference/pth_c2_acceptable_200.jpg',
  './images/reference/pth_fill.jpg',
  './images/reference/pth_fill_acceptable.jpg',
  './images/reference/pth_fill_desirable.jpg',
  './images/reference/solder_balls.jpg',
  './images/reference/solder_balls_acceptable.jpg',
  './images/reference/solder_balls_c2_acceptable.jpg',
  './images/reference/solder_balls_c3_near_defect.jpg',
  './images/reference/solder_balls_desirable.jpg',
  './images/reference/tombstone_billboard.jpg',
  './images/reference/tombstoning.jpg',
  './images/reference/tombstoning_acceptable.jpg',
  './images/reference/tombstoning_desirable.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const networkFetch = fetch(event.request).then(resp => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
