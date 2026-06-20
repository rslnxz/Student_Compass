// Keep deployments fresh: remove old cache-first service workers from previous builds.
(function () {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;

  window.addEventListener('load', function () {
    navigator.serviceWorker.getRegistrations()
      .then(function (registrations) {
        return Promise.all(registrations.map(function (registration) {
          return registration.unregister();
        }));
      })
      .then(function () {
        if (!('caches' in window)) return null;
        return caches.keys().then(function (keys) {
          return Promise.all(keys.filter(function (key) {
            return /^student-compass/i.test(key);
          }).map(function (key) {
            return caches.delete(key);
          }));
        });
      })
      .catch(function (err) {
        console.warn('Service worker cleanup failed', err);
      });
  });
})();
