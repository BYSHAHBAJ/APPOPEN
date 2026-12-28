/*
 * APNA FPS BOOSTER — Advertising loader
 * Monetag only: Vignette Banner + In-App Interstitial.
 */
(function () {
  'use strict';

  if (window.__APNA_SITE_ADS_LOADED__) return;
  window.__APNA_SITE_ADS_LOADED__ = true;

  function addScript(src, data, onload) {
    var script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    for (var key in data) script.dataset[key] = data[key];
    if (onload) script.onload = onload;
    script.src = src;
    document.body.appendChild(script);
  }

  function start() {
    // Vignette Banner
    addScript('https://n6wxm.com/vignette.min.js', { zone: '12588005' });

    // In-App Interstitial: 2 ads per 6 minutes, 30s apart, first after 5s
    addScript('https://libtl.com/sdk.js', { zone: '12581393', sdk: 'show_12581393' }, function () {
      window.show_12581393({
        type: 'inApp',
        inAppSettings: { frequency: 2, capping: 0.1, interval: 30, timeout: 5, everyPage: false }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
