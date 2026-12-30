/*
 * APNA FPS BOOSTER — Advertising loader
 * Monetag only: Vignette Banner only.
 */
(function () {
  'use strict';

  if (window.__APNA_SITE_ADS_LOADED__) return;
  window.__APNA_SITE_ADS_LOADED__ = true;

  function addScript(src, data) {
    var script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    for (var key in data) script.dataset[key] = data[key];
    script.src = src;
    document.body.appendChild(script);
  }

  function start() {
    // Vignette Banner
    addScript('https://n6wxm.com/vignette.min.js', { zone: '12588005' });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
