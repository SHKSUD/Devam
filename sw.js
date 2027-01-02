/**
 * Phase 4: Devam Study Two-Tier Service Worker
 * - Tier 1 (APP_SHELL_CACHE): Core HTML/CSS/JS, curriculum modules, icons, and offline WEBAPPS.
 *   Network-first ({ cache: 'no-cache' }) with offline fallback so deployments update immediately.
 * - Tier 2 (PDF_CACHE): Opened NCERT chapter & syllabus PDFs persisted across app-shell updates
 *   so students never lose hundreds of MBs of cached textbooks when code/styles update.
 */
const APP_SHELL_CACHE = 'devam-shell-v3-ux95';
const PDF_CACHE = 'devam-pdfs-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './css/tokens.css',
  './css/layout.css',
  './css/views.css',
  './css/exam-replica.css',
  './css/skins.css',
  './css/deep-lab.css',
  './css/modes.css',
  './js/state.js',
  './js/router.js',
  './js/deep-lab.js',
  './js/pronounce.js',
  './js/paper-studio.js',
  './js/visuals.js',
  './js/visuals-science.js',
  './js/visuals-math.js',
  './js/visuals-ssc.js',
  './assets/quiz-images/s2_herbs_shrubs_trees.jpg',
  './assets/quiz-images/s2_leaf_venation_roots.jpg',
  './assets/quiz-images/s4_magnetic_poles.jpg',
  './assets/quiz-images/s4_magnetic_materials.jpg',
  './assets/quiz-images/s2_habitat_adaptations.jpg',
  './assets/quiz-images/s3_food_tests.jpg',
  './assets/quiz-images/s4_compass.jpg',
  './assets/quiz-images/s5_motion_types.jpg',
  './assets/quiz-images/s6_light_transmission.jpg',
  './assets/quiz-images/s8_water_cycle.jpg',
  './assets/quiz-images/s7_thermometers.jpg',
  './assets/quiz-images/s9_separation_liquids.jpg',
  './assets/quiz-images/s11_renewable_resources.jpg',
  './assets/quiz-images/s2_animals_real.jpg',
  './assets/quiz-images/s3_nutrients_real.jpg',
  './assets/quiz-images/s3_millets_real.jpg',
  './assets/quiz-images/s5_measure_real.jpg',
  './assets/quiz-images/s6_matter_real.jpg',
  './assets/quiz-images/s8_evap_real.jpg',
  './assets/quiz-images/s9_grains_real.jpg',
  './assets/quiz-images/s9_other_real.jpg',
  './assets/quiz-images/s10_living_real.jpg',
  './assets/quiz-images/s10_germination_real.jpg',
  './assets/quiz-images/s10_frog_lifecycle.jpg',
  './assets/quiz-images/s11_resources_real.jpg',
  './assets/quiz-images/s12_saptarishi_polestar.jpg',
  './assets/quiz-images/s12_solar_real.jpg',
  './assets/quiz-images/s12_universe_real.jpg',
  './js/quiz-engine.js',
  './js/tools.js',
  './js/views.js',
  './js/modes.js',
  './js/app.js',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './classes/registry.js',
  './classes/class6/curriculum.js',
  './classes/class6/quiz.js',
  './classes/class6/reference.js',
  './classes/class6/concepts.js',
  './classes/class6/concepts-science.js',
  './classes/class6/japanese.js',
  './classes/class6/french.js',
  './classes/class6/quests.js',
  './classes/class6/deep-learning.js',
  './classes/class6/annual-paper-science.js',
  './classes/class6/annual-paper-math.js',
  './classes/class6/annual-paper-ssc.js',
  './classes/class6/annual-paper-english.js',
  './classes/class10/curriculum.js',
  './classes/class10/board-paper-math.js',
  './classes/class10/board-paper-science.js',
  './WEBAPPS/GANITAPRAKAASH_MATH/patterns_visualizer.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/lines_angles_lab.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/index_datahandling_ch04.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/mathquiz_numbers.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/prime_sieve_tree.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/perimeter_area_grid.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/fractions_slicer.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/constructions_compass.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/symmetry_mirror.html',
  './WEBAPPS/GANITAPRAKAASH_MATH/integers_elevator.html',
  './WEBAPPS/CURIOSITY_SCIENCE/food_test_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/magnets_compass_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/thermometer_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/separation_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/living_world_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/motion_measurement_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/living_creatures_lab.html',
  './WEBAPPS/CURIOSITY_SCIENCE/beyond_earth_lab.html',
  './WEBAPPS/POORVI_ENGLISH/voice_transformer.html',
  './WEBAPPS/WHITEBOARD/manifest.js',
  './WEBAPPS/WHITEBOARD/whiteboard.html',
  './WEBAPPS/WHITEBOARD/whiteboard.css',
  './WEBAPPS/WHITEBOARD/whiteboard.js',
  './WEBAPPS/WHITEBOARD/whiteboard_shapes.js',
  './WEBAPPS/MINDMAP/mindmap.html',
  './WEBAPPS/MINDMAP/mindmap.css',
  './WEBAPPS/MINDMAP/mindmap.js',
  './WEBAPPS/GANITAPRAKAASH_MATH/assets/whiteboard_bg.jpg',
  './WEBAPPS/SSC/india_map_lab.html',
  './WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/index.html',
  './WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/app.js',
  './WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/style.css',
  './WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/data/manifest.json',
  './WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/data/math/ch04.json',
  './WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/data/science/ch04.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_SHELL_CACHE).then((cache) =>
      Promise.all(CORE_ASSETS.map((asset) =>
        fetch(asset, { cache: 'no-cache' }).then((res) => {
          if (res && res.ok) return cache.put(asset, res).catch(() => {});
        }).catch(() => null)
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== APP_SHELL_CACHE && k !== PDF_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.headers.get('range') || /\.(mp4|webm)$/i.test(url.pathname)) return;

  // Tier 2 — PDFs: Cache-first in persistent PDF_CACHE (with QuotaExceededError guard)
  if (url.pathname.toLowerCase().endsWith('.pdf')) {
    event.respondWith(
      caches.open(PDF_CACHE).then((pdfCache) =>
        pdfCache.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              pdfCache.put(req, copy).catch(() => {});
            }
            return res;
          }).catch(() => cached);
        })
      )
    );
    return;
  }

  // Navigation requests (e.g., launching ./#/home offline on iPad Safari): Network-first with HTML shell fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(APP_SHELL_CACHE).then((cache) => cache.put('./index.html', copy).catch(() => {}));
        }
        return res;
      }).catch(() =>
        caches.match('./index.html', { ignoreSearch: true }).then((m) => m || caches.match('./', { ignoreSearch: true }))
      )
    );
    return;
  }

  // Tier 1 — App Shell, Classes Data & WEBAPPS: Network-first with ignoreSearch offline fallback
  event.respondWith(
    fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(APP_SHELL_CACHE).then((cache) => cache.put(req, copy).catch(() => {}));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
