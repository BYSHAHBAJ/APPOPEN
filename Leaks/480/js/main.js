(function () {
  // Fall back to the live image URL if a local asset is missing
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
    }, { once: true });
  });

  // Countdown to the Gilt Spin release
  var el = document.getElementById('count');
  var start = new Date('2027-02-25T00:00:00+05:30').getTime();
  function pad(n) { return n < 10 ? '0' + n : n; }
  function tick() {
    var d = start - Date.now();
    if (d <= 0) { el.innerHTML = '<b>Crimson Bride Gilt Spin is live!</b>'; return; }
    var s = Math.floor(d / 1000);
    el.innerHTML = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s % 86400 / 3600)],
      ['Min', Math.floor(s % 3600 / 60)], ['Sec', s % 60]]
      .map(function (x) { return '<div><b>' + pad(x[1]) + '</b><small>' + x[0] + '</small></div>'; }).join('');
  }
  tick(); setInterval(tick, 1000);
})();
