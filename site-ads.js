/*
 * APNA FPS BOOSTER — Advertising loader
 * Keeps ad network code centralized and outside SEO metadata/content.
 * All ad destinations are external and sponsored; existing button actions are not cancelled.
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
      '.apna-site-advertisements{box-sizing:border-box;width:100%;max-width:1100px;margin:28px auto;padding:0 16px;clear:both;}',
      '.apna-site-advertisements *{box-sizing:border-box;}',
      '.apna-ad-unit{display:block;width:100%;margin:0 auto 18px;text-align:center;}',
      '.apna-ad-label{display:block;margin:0 0 7px;color:inherit;opacity:.62;font:500 10px/1.4 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;}',
      '.apna-native-ad-container{display:block;width:100%;min-height:0;overflow:hidden;}',
      '.apna-banner-ad-unit{display:none;max-width:728px;min-height:90px;margin-left:auto;margin-right:auto;overflow:hidden;}',
      '.apna-banner-ad-unit iframe{display:block;max-width:100%!important;margin-left:auto!important;margin-right:auto!important;}',
      '.apna-smartlink-card{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:728px;margin:10px auto 0;padding:12px 15px;border:1px solid rgba(127,127,127,.28);border-radius:12px;color:inherit;text-decoration:none;background:rgba(127,127,127,.055);font:500 13px/1.45 system-ui,sans-serif;}',
      '.apna-smartlink-card:hover,.apna-smartlink-card:focus-visible{border-color:currentColor;}',
      '.apna-smartlink-card .apna-smartlink-tag{flex:0 0 auto;padding:4px 7px;border-radius:6px;background:rgba(127,127,127,.14);font-size:10px;letter-spacing:.06em;text-transform:uppercase;}',
      '@media (min-width:768px){.apna-banner-ad-unit{display:block;}}',
      '@media (max-width:480px){.apna-site-advertisements{padding:0 12px;margin:22px auto;}.apna-smartlink-card{font-size:12px;padding:10px 12px;}}'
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

  function insertContentAds() {
    if (document.getElementById('apna-site-advertisements')) return;

    var adArea = document.createElement('aside');
    adArea.id = 'apna-site-advertisements';
    adArea.className = 'apna-site-advertisements';
    adArea.setAttribute('aria-label', 'Sponsored advertisements');

    // Adsterra Native Banner — responsive placement for mobile and desktop.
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

    // Adsterra 728x90 banner — shown only when the viewport can accommodate it.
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

    // Adsterra SmartLink — explicitly labelled and marked as sponsored for search engines.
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

    var main = document.querySelector('main');
    var footer = document.querySelector('footer');
    if (main && main.children.length) {
      main.children[0].insertAdjacentElement('afterend', adArea);
    } else if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(adArea, footer);
    } else {
      document.body.appendChild(adArea);
    }
  }

  function installMonetagButtonHandler() {
    // Includes native buttons, form controls, ARIA buttons and common CTA links.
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

      // Open the ad synchronously during the user's gesture. Do not prevent the
      // original click, form submission, download, navigation or UI action.
      try {
        window.open(MONETAG_BUTTON_URL, '_blank', 'noopener,noreferrer');
      } catch (error) {
        // Popup blockers may reject the new tab; the page's original action remains intact.
      }
    }, true);
  }

  function start() {
    installStyles();
    installMonetagButtonHandler();
    insertContentAds();

    // Site-wide Adsterra formats. They are loaded asynchronously to avoid
    // blocking the page's primary content and SEO text.
    appendExternalScript(ADSTERRA.popunder);
    appendExternalScript(ADSTERRA.socialBar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
