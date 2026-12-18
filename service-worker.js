// KRITISCH: Feste Version, die bei JEDER Änderung erhöht werden muss!
const CACHE_VERSION = 'v3.6.11';
const CACHE_NAME = 'smarthockey-' + CACHE_VERSION;
const IMAGE_FILE_PATTERN = /\.(png|jpg|jpeg|svg|webp)$/i;

const urlsToCache = [
  './',
  './index.html?v=' + CACHE_VERSION,
  './style.css?v=' + CACHE_VERSION,
  './season_table_styles.css?v=' + CACHE_VERSION,
  './season_map_momentum.css?v=' + CACHE_VERSION,
  './js/app.js?v=' + CACHE_VERSION,
  './js/modules/last-line.js?v=' + CACHE_VERSION,
  './js/modules/game-archive.js?v=' + CACHE_VERSION,
  './js/core/config.js?v=' + CACHE_VERSION,
  './js/core/helpers.js?v=' + CACHE_VERSION,
  './js/utils/storage.js?v=' + CACHE_VERSION,
  './js/utils/file-backup.js?v=' + CACHE_VERSION,
  './js/utils/marker-handler.js?v=' + CACHE_VERSION,
  './js/modules/team-selection.js?v=' + CACHE_VERSION,
  './js/modules/player-selection.js?v=' + CACHE_VERSION,
  './js/modules/stats-table.js?v=' + CACHE_VERSION,
  './js/modules/season-table.js?v=' + CACHE_VERSION,
  './js/modules/goal-map.js?v=' + CACHE_VERSION,
  './js/modules/season-map.js?v=' + CACHE_VERSION,
  './js/modules/goal-value.js?v=' + CACHE_VERSION,
  './js/modules/line-up.js?v=' + CACHE_VERSION,
  './js/modules/csv-handler.js?v=' + CACHE_VERSION,
  './js/modules/timer.js?v=' + CACHE_VERSION,
  './js/modules/page-info.js?v=' + CACHE_VERSION,
  './js/modules/theme-toggle.js?v=' + CACHE_VERSION,
  './season_table_ui_patch.js?v=' + CACHE_VERSION,
  './season_map_momentum.js?v=' + CACHE_VERSION,
  './enhancements-wakelock.js?v=' + CACHE_VERSION,
  './Spielfeld%20Overlay.png',
  './Tor%20Gr%C3%BCn.png',
  './Tor%20Rot.png',
  './icons/icon-48.png',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-152.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png'
];

// Install: Cache alle Dateien
self.addEventListener('install', event => {
  console.log('[SW] Installing new version:', CACHE_VERSION);
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        console.log('[SW] Caching files');
        const imageUrls = [];
        const nonImageUrls = [];
        for (const url of urlsToCache) {
          if (IMAGE_FILE_PATTERN.test(url)) {
            imageUrls.push(url);
          } else {
            nonImageUrls.push(url);
          }
        }

        try {
          await cache.addAll(nonImageUrls);
        } catch (err) {
          console.log('[SW] Cache addAll failed for non-image assets, retrying one-by-one:', err && err.message ? err.message : err);
          await Promise.all(nonImageUrls.map(async url => {
            try {
              await cache.add(url);
            } catch (addErr) {
              console.log('[SW] Cache add failed for non-image asset:', url, addErr && addErr.message ? addErr.message : addErr);
            }
          }));
        }

        const failedImageUrls = [];
        await Promise.all(imageUrls.map(async url => {
          try {
            await cache.add(url);
          } catch (err) {
            failedImageUrls.push(url);
            console.log('[SW] Cache add failed for image:', url, err && err.message ? err.message : err);
          }
        }));
        if (failedImageUrls.length > 0) {
          console.log('[SW] Images failed to cache during install:', failedImageUrls);
        }
      })
      .then(() => {
        console.log('[SW] All files cached');
        return self.skipWaiting(); // KRITISCH: Sofort aktivieren!
      })
      .catch(err => {
        console.log('[SW] Cache addAll failed:', err);
      })
  );
});

// Activate: ALLE alten Caches löschen
self.addEventListener('activate', event => {
  console.log('[SW] Activating new version:', CACHE_VERSION);
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => {
      console.log('[SW] Claiming all clients');
      return self.clients.claim(); // KRITISCH: Alle Tabs übernehmen!
    })
  );
});

// Fetch: Network-First Strategie für HTML/JS/CSS
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  // Für HTML/Navigations-Requests: Network-First, Fallback auf gecachte index.html
  if (event.request.destination === 'document' ||
      event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (!response || !response.ok) {
            // Netzwerk lieferte Fehler (z.B. 404 für SPA-Route) → index.html aus Cache
            return caches.match('./index.html?v=' + CACHE_VERSION, { ignoreSearch: true })
              .then(r => r || caches.match('./'));
          }
          // Speichere im Cache für offline
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(() => {
          // Offline: gecachte index.html zurückgeben
          return caches.match('./index.html?v=' + CACHE_VERSION, { ignoreSearch: true })
            .then(r => r || caches.match('./'));
        })
    );
  } else if (url.pathname.endsWith('.js') ||
      url.pathname.endsWith('.css')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // Speichere im Cache für offline
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(() => {
          // Offline: Aus Cache laden
          return caches.match(event.request);
        })
    );
  } else {
    // Für andere Ressourcen (Bilder, etc.): Cache-First
    event.respondWith(
      caches.match(event.request)
        .then(cached => {
          if (cached) return cached;
          return fetch(event.request)
            .then(response => {
              if (response && response.ok && response.type === 'basic') {
                const responseClone = response.clone();
                caches.open(CACHE_NAME).then(cache => {
                  cache.put(event.request, responseClone)
                    .catch(err => {
                      console.log('[SW] Cache put failed for image request:', event.request.url, err && err.message ? err.message : err);
                    });
                });
              }
              return response;
            })
            .catch(err => {
              console.log('[SW] Fetch failed for image request:', event.request.url, err && err.message ? err.message : err);
              return Response.error();
            });
        })
    );
  }
});
