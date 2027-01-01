const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const FILES = [
  'head-talk.html',
  CDN + '/vision_bundle.mjs',
  CDN + '/wasm/vision_wasm_internal.js',
  CDN + '/wasm/vision_wasm_internal.wasm',
  CDN + '/wasm/vision_wasm_nosimd_internal.js',
  CDN + '/wasm/vision_wasm_nosimd_internal.wasm',
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'
];
self.addEventListener('install', e => e.waitUntil(
  caches.open('head-talk-v1').then(c => c.addAll(FILES)).then(() => self.skipWaiting())
));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    // newest page when online, saved copy when not
    e.respondWith(fetch(e.request).catch(() => caches.match('head-talk.html')));
  } else {
    e.respondWith(caches.match(e.request.url).then(hit => hit || fetch(e.request)));
  }
});
