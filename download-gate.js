/* Download gate: first click scrolls below the ad, second click does the real action. */
(function () {
  'use strict';
  var SEL = 'a[data-dynamic="download-url"], a[data-dynamic="playstore-url"], a[href*="play.google.com/store/apps/details?id=com.wildsoulfury"], a[href$=".apk"]';
  var box, button, target, passing = false;

  function build(ad) {
    box = document.createElement('div');
    box.style.cssText = 'text-align:center;padding:24px 16px 40px';
    button = document.createElement('button');
    button.type = 'button';
    button.style.cssText = 'background:#10b981;color:#04110c;border:0;border-radius:12px;padding:16px 28px;font:700 17px system-ui,sans-serif;cursor:pointer;width:100%;max-width:360px';
    button.addEventListener('click', function () {
      passing = true;
      target.click(); /* runs the original link and any handler on it */
      passing = false;
    });
    box.appendChild(button);
    ad.parentNode.insertAdjacentElement('afterend', box);
  }

  window.addEventListener('click', function (e) {
    if (passing || !e.target.closest) return;
    var link = e.target.closest(SEL);
    var ad = document.getElementById('container-f593ea07f148d98472650ae2361efe61');
    if (!link || !ad) return; /* no ad slot: link works as before */
    e.preventDefault();
    e.stopImmediatePropagation();
    target = link;
    if (!box) build(ad);
    var store = link.matches('[data-dynamic="playstore-url"], [href*="play.google.com"]');
    button.textContent = store ? 'Click Here To Open Play Store' : 'Click Here To Download';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, true);
})();
