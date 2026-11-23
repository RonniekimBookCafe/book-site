/* Ronnie Kim Books — shared locale routing (v1.28.2).
 * Explicit /ko/ and /en/ URLs stay authoritative. At /, stored choice takes
 * priority over the browser's preferred languages. No geolocation is used. */
(function () {
  "use strict";
  var KEY = "siteLanguage";
  function valid(v) { return v === "ko" || v === "en" ? v : null; }
  function saved() { try { return valid(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function browserLanguage() {
    var ls = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var first = String(ls[0] || navigator.language || "").toLowerCase();
    return /^ko(?:-|$)/.test(first) ? "ko" : "en";
  }
  function preferred() { return saved() || browserLanguage(); }
  function remember(lang) { lang = valid(lang); if (lang) { try { localStorage.setItem(KEY, lang); } catch (e) {} } }
  function currentPathLanguage() { var m = location.pathname.match(/\/(ko|en)\//); return m && m[1]; }
  function counterpart(targetLanguage) {
    var path = location.pathname;
    if (/\/(ko|en)\//.test(path)) path = path.replace(/\/(ko|en)\//, "/" + targetLanguage + "/");
    else path = "/" + targetLanguage + "/books/";
    return path + location.search + location.hash;
  }
  function isLocalHTML(url) {
    return url.origin === location.origin && (/\/$/.test(url.pathname) || /\.html$/i.test(url.pathname));
  }
  function switchTo(language) { if (!valid(language)) return; remember(language); location.assign(counterpart(language)); }
  window.RKLanguage = { preferred: preferred, browserLanguage: browserLanguage, remember: remember, switchTo: switchTo, counterpart: counterpart };

  function init() {
    var lang = currentPathLanguage();
    if (!lang) return; // / is handled by home.js via preferred().
    document.documentElement.lang = lang;
    // An explicit language URL is an intentional choice and is never auto-redirected.
    remember(lang);

    // Standardize the header language switch on ALL book and video pages.
    var header = document.querySelector('.book-header');
    if (header) {
      var back = header.querySelector('.back');
      if (!back) { back = document.createElement('div'); back.className = 'back'; header.insertBefore(back,header.firstChild); }
      back.querySelectorAll('.lang-link').forEach(function (el) { el.remove(); });
      if (!back.querySelector('.rk-locale-picker')) {
        var picker = document.createElement('nav');
        picker.className = 'rk-locale-picker';
        picker.setAttribute('aria-label', lang === 'ko' ? '언어 선택' : 'Choose language');
        ['ko','en'].forEach(function (l) {
          var a = document.createElement('a'); a.href = counterpart(l); a.textContent = l.toUpperCase();
          a.lang = l; a.hreflang = l;
          if (l === lang) a.setAttribute('aria-current','page');
          a.addEventListener('click', function () { remember(l); });
          picker.appendChild(a);
        });
        back.appendChild(picker);
      }
    }

    // Hub pages already have KO/EN controls: store the selection on click.
    document.querySelectorAll('.lang-toggle a[hreflang]').forEach(function (a) {
      a.addEventListener('click', function () { remember(a.getAttribute('hreflang')); });
    });

    // Old English templates contain links to Korean-only book previews.
    // Keep the language consistent when an equivalent local HTML route exists;
    // explicit language switches and binary downloads are intentionally exempt.
    function fixLinks(scope) {
      (scope || document).querySelectorAll('a[href]').forEach(function (a) {
        if (a.closest('.rk-locale-picker, .lang-toggle') || a.classList.contains('lang-link') || a.hasAttribute('download')) return;
        if (a.getAttribute('hreflang') && a.getAttribute('hreflang') !== lang) return;
        var raw = a.getAttribute('href');
        if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
        try {
          var u = new URL(raw,location.href);
          if (!isLocalHTML(u)) return;
          var m = u.pathname.match(/\/(ko|en)\//);
          if (m && m[1] !== lang) {
            u.pathname = u.pathname.replace(/\/(ko|en)\//, '/' + lang + '/');
            a.href = u.href;
          }
        } catch (e) {}
      });
    }
    fixLinks(document);
    // Dynamic listings are rendered after the initial page is parsed.
    if (window.MutationObserver) {
      var mo = new MutationObserver(function (changes) {
        changes.forEach(function (change) {
          change.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) {
              if (node.matches && node.matches('a[href]')) fixLinks(node.parentNode);
              else fixLinks(node);
            }
          });
        });
      });
      mo.observe(document.body, {childList:true,subtree:true});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
