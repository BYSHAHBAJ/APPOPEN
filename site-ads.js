/*
 * APNA FPS BOOSTER — Advertising loader
 * Early, compact placements are inserted after the first meaningful hero/intro.
 * SEO metadata and primary page content remain untouched.
 */
(function () {
  'use strict';

  if (window.__APNA_SITE_ADS_LOADED__) return;
  window.__APNA_SITE_ADS_LOADED__ = true;

  var MONETAG_BUTTON_URL = 'https://uplcm.com/4/12493231';
  var ADSTERRA_SMARTLINK_URL = 'https://ardance.org/4/f47d6d6f596ef3781416f27f49540a45';

  var ADSTERRA = {
    popunder: 'https://accountut.com/1/cb1f9c2a8b2f6b7e93a4b83b696a8e19',
    nativeBanner: 'https://bellnewyork.org/21/f593ea07f148d98472650ae2361efe61',
    banner: 'https://bellnewyork.org/22/3dc32601b0f70db92954561c469363a1',
    socialBar: 'https://bellnewyork.org/14/0644bfc73ddafb4ece58323374fd6780'
  };

  function appendExternalScript(src, options) {
    options = options || {};
    var script = document.createElement('script');
    script.src = src;
    script.async = options.async !== false;
    script.setAttribute('data-cfasync', 'false');
    if (options.fetchPriority) script.setAttribute('fetchpriority', options.fetchPriority);
    (document.head || document.documentElement).appendChild(script);
    return script;
  }

  function installStyles() {
    if (document.getElementById('apna-site-ads-styles')) return;
    var style = document.createElement('style');
    style.id = 'apna-site-ads-styles';
    style.textContent = [
      '.apna-site-advertisements{box-sizing:border-box;width:100%;max-width:1100px;margin:10px auto 12px;padding:0 12px;clear:both;position:relative;z-index:1;}',
      '.apna-site-advertisements *{box-sizing:border-box;}',
      '.apna-ad-unit{display:block;width:100%;margin:0 auto 7px;text-align:center;}',
      '.apna-ad-label{display:block;margin:0 0 4px;color:inherit;opacity:.62;font:500 10px/1.35 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;}',
      '.apna-native-ad-container{display:block;width:100%;min-height:0;overflow:hidden;}',
      '.apna-banner-ad-unit{display:none;max-width:728px;min-height:90px;margin-left:auto;margin-right:auto;overflow:hidden;}',
      '.apna-banner-ad-unit iframe{display:block;max-width:100%!important;margin-left:auto!important;margin-right:auto!important;}',
      '.apna-smartlink-card{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:728px;margin:4px auto 0;padding:9px 12px;border:1px solid rgba(127,127,127,.28);border-radius:10px;color:inherit;text-decoration:none;background:rgba(127,127,127,.055);font:500 12px/1.4 system-ui,sans-serif;}',
      '.apna-smartlink-card:hover,.apna-smartlink-card:focus-visible{border-color:currentColor;}',
      '.apna-smartlink-card .apna-smartlink-tag{flex:0 0 auto;padding:3px 7px;border-radius:6px;background:rgba(127,127,127,.14);font-size:10px;letter-spacing:.06em;text-transform:uppercase;}',
      '@media (min-width:768px){.apna-banner-ad-unit{display:block;}}',
      '@media (max-width:480px){.apna-site-advertisements{padding:0 10px;margin:8px auto 10px;}.apna-ad-unit{margin-bottom:5px;}.apna-smartlink-card{font-size:11px;padding:8px 10px;}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  function createAdUnit(label, className) {
    var section = document.createElement('section');
    section.className = 'apna-ad-unit ' + className;
    section.setAttribute('aria-label', label);
    var labelNode = document.createElement('span');
    labelNode.className = 'apna-ad-label';
    labelNode.textContent = 'Advertisement';
    section.appendChild(labelNode);
    return section;
  }

  function findIntroInsertionPoint(main) {
    var heading = main.querySelector('h1');
    if (!heading) return null;

    var node = heading;
    while (node && node.parentElement) {
      var parent = node.parentElement;
      var sibling = node.nextElementSibling;
      while (sibling) {
        if (sibling.matches && sibling.matches('p')) {
          if (sibling.matches('.meta, .text-sm, time')) {
            sibling = sibling.nextElementSibling;
            continue;
          }
          return sibling.closest('.article-card') || sibling;
        }
        if (sibling.matches && sibling.matches('.updated, .meta, nav')) {
          sibling = sibling.nextElementSibling;
          continue;
        }
        if (sibling.querySelector) {
          var intro = sibling.querySelector('p:not(.meta):not(.text-sm)');
          if (intro) return sibling.matches('.article-card') ? sibling : (intro.closest('.article-card') || intro);
        }
        sibling = sibling.nextElementSibling;
      }
      if (parent === main) break;
      node = parent;
    }
    return null;
  }

  function findAdInsertionAnchor() {
    var main = document.querySelector('main');
    if (main) {
      var first = main.firstElementChild;
      if (first && first.matches && first.matches('.hero, .cipher-directory-hero, .store')) {
        return first;
      }

      // On the app-store landing page, place ads after the title, summary and CTA
      // inside the hero instead of after the entire first section.
      var storeHero = main.querySelector(':scope > .store');
      if (storeHero) {
        var storeInfo = storeHero.querySelector('.info');
        if (storeInfo) return storeInfo;
        var storeIntro = findIntroInsertionPoint(storeHero);
        if (storeIntro) return storeIntro;
        return storeHero;
      }

      // Pages with a single large wrapper need an insertion point inside it,
      // immediately after the title and opening summary rather than after the footer.
      var introAnchor = findIntroInsertionPoint(main);
      if (introAnchor) return introAnchor;

      if (first) return first;
    }

    // The main homepage has no <main> element. Place ads after its first hero
    // section (the next meaningful element after the site header), not at page end.
    var header = document.querySelector('body > header');
    if (header) {
      var next = header.nextElementSibling;
      while (next && next.matches && next.matches('.glow-blob, script, style')) next = next.nextElementSibling;
      if (next && next.tagName === 'SECTION') return next;
    }

    var footer = document.querySelector('footer');
    return footer ? footer.previousElementSibling : null;
  }

  function insertContentAds() {
    if (document.getElementById('apna-site-advertisements')) return;

    var adArea = document.createElement('aside');
    adArea.id = 'apna-site-advertisements';
    adArea.className = 'apna-site-advertisements';
    adArea.setAttribute('aria-label', 'Sponsored advertisements');

    // Responsive Adsterra Native Banner.
    var nativeUnit = createAdUnit('Native advertisement', 'apna-native-ad-unit');
    var nativeScript = document.createElement('script');
    nativeScript.async = true;
    nativeScript.setAttribute('fetchpriority', 'high');
    nativeScript.setAttribute('data-cfasync', 'false');
    nativeScript.src = ADSTERRA.nativeBanner;
    var nativeContainer = document.createElement('div');
    nativeContainer.id = 'container-f593ea07f148d98472650ae2361efe61';
    nativeContainer.className = 'apna-native-ad-container';
    nativeUnit.appendChild(nativeScript);
    nativeUnit.appendChild(nativeContainer);
    adArea.appendChild(nativeUnit);

    // 728x90 desktop-only banner. It is hidden on narrow screens to avoid overflow.
    var bannerUnit = createAdUnit('Banner advertisement', 'apna-banner-ad-unit');
    window.atOptions = {
      key: '3dc32601b0f70db92954561c469363a1',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {}
    };
    var bannerScript = document.createElement('script');
    bannerScript.async = false;
    bannerScript.setAttribute('data-cfasync', 'false');
    bannerScript.src = ADSTERRA.banner;
    bannerUnit.appendChild(bannerScript);
    adArea.appendChild(bannerUnit);

    // Disclosed sponsored SmartLink.
    var smartLink = document.createElement('a');
    smartLink.className = 'apna-smartlink-card';
    smartLink.href = ADSTERRA_SMARTLINK_URL;
    smartLink.target = '_blank';
    smartLink.rel = 'nofollow sponsored noopener noreferrer';
    smartLink.setAttribute('aria-label', 'Open sponsored link in a new tab');
    var smartCopy = document.createElement('span');
    smartCopy.textContent = 'Explore this sponsored recommendation';
    var smartTag = document.createElement('span');
    smartTag.className = 'apna-smartlink-tag';
    smartTag.textContent = 'Sponsored';
    smartLink.appendChild(smartCopy);
    smartLink.appendChild(smartTag);
    adArea.appendChild(smartLink);

    var anchor = findAdInsertionAnchor();
    if (anchor && anchor.parentNode) {
      anchor.insertAdjacentElement('afterend', adArea);
    } else {
      document.body.appendChild(adArea);
    }
  }

  function installMonetagButtonHandler() {
    var buttonSelector = [
      'button',
      'input[type="button"]',
      'input[type="submit"]',
      'input[type="reset"]',
      '[role="button"]',
      'a.btn',
      'a.button',
      'a.cta',
      'a[class~="btn"]',
      'a[class~="button"]',
      'a[class*="btn"]',
      'a[class*="button"]',
      'a[class*="cta"]'
    ].join(',');

    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      var button = target.closest(buttonSelector);
      if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') return;
      try {
        window.open(MONETAG_BUTTON_URL, '_blank', 'noopener,noreferrer');
      } catch (error) {
        // Keep the page's original button action intact if a popup is blocked.
      }
    }, true);
  }

  function start() {
    installStyles();
    installMonetagButtonHandler();
    insertContentAds();
    appendExternalScript(ADSTERRA.popunder);
    appendExternalScript(ADSTERRA.socialBar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
