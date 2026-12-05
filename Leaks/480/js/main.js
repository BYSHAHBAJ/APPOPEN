(function () {
  // 0. Light / dark theme toggle (remembers choice)
  var root = document.documentElement;
  var tbtn = document.getElementById('theme-btn');
  if (tbtn) tbtn.addEventListener('click', function () {
    var cur = root.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // 1. Fall back to live image URL if local asset is missing
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
    }, { once: true });
  });

  // 2. Countdown to the Gilt Spin release
  var el = document.getElementById('count');
  var start = new Date('2027-02-25T00:00:00+05:30').getTime();
  function pad(n) { return n < 10 ? '0' + n : n; }
  function tick() {
    if (!el) return;
    var d = start - Date.now();
    if (d <= 0) {
      el.innerHTML = '<b>🔥 Crimson Bride Gilt Spin is live!</b>';
      return;
    }
    var s = Math.floor(d / 1000);
    el.innerHTML = [
      ['Days', Math.floor(s / 86400)],
      ['Hours', Math.floor((s % 86400) / 3600)],
      ['Min', Math.floor((s % 3600) / 60)],
      ['Sec', s % 60]
    ].map(function (x) {
      return '<div><b>' + pad(x[1]) + '</b><small>' + x[0] + '</small></div>';
    }).join('');
  }
  tick();
  setInterval(tick, 1000);

  // 3. Lightbox zoom for leak images
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var closeBtn = lb ? lb.querySelector('.lb-close') : null;

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.zoomable').forEach(function (box) {
    box.addEventListener('click', function () {
      var img = box.querySelector('img');
      if (!img || !lb) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = box.dataset.caption || img.alt;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  // 4. Smooth scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
