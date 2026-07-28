(function () {
  'use strict';

  var cfg = window.IMCConfig;
  if (!cfg) return;

  /* ── Trust strip (above footer on every page) ── */
  var trustStrip = document.getElementById('trust-strip');
  if (trustStrip) {
    var trustLine = cfg.showLicensePublic
      ? cfg.licenseLabel + ' · #' + cfg.license
      : cfg.licenseLabel;
    trustStrip.innerHTML =
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-4 text-center">' +
        '<p class="text-xs sm:text-base font-bold text-navy">' + trustLine + '</p>' +
        '<p class="text-[10px] sm:text-sm text-slate-charcoal mt-0.5 hide-mobile">' +
          cfg.insurance + ' serving ' + cfg.serviceRadius + '.' +
        '</p>' +
      '</div>';
  }

  /* ── Footer NAP (consistent punctuation) ── */
  var napPhone = document.querySelectorAll('[data-nap-phone]');
  var napEmail = document.querySelectorAll('[data-nap-email]');
  var napName = document.querySelectorAll('[data-nap-name]');
  var napLicense = document.querySelectorAll('[data-nap-license]');
  var napLicensePublic = document.querySelectorAll('[data-nap-license-public]');
  napPhone.forEach(function (el) {
    el.textContent = 'Phone: ' + cfg.phone;
    if (el.tagName === 'A') el.href = 'tel:' + cfg.phoneTel;
  });
  napEmail.forEach(function (el) {
    el.textContent = 'Email: ' + cfg.email;
    if (el.tagName === 'A') el.href = 'mailto:' + cfg.email;
  });
  napName.forEach(function (el) { el.textContent = cfg.legalName; });
  var licensePublicText = cfg.showLicensePublic
    ? 'ESA / ECRA Licence #' + cfg.license
    : 'Fully licensed, insured & WSIB compliant';
  napLicense.forEach(function (el) { el.textContent = licensePublicText; });
  napLicensePublic.forEach(function (el) { el.textContent = licensePublicText; });

  /* ── Mobile sticky action bar ── */
  var stickyBar = document.getElementById('mobile-sticky-bar');
  if (stickyBar) {
    stickyBar.innerHTML =
      '<a href="tel:' + cfg.phoneTel + '" class="sticky-bar-call flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 text-sm">' +
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>' +
        'Call Emergency Dispatch' +
      '</a>' +
      '<a href="' + (document.body.dataset.bookingHref || 'index.html#booking') + '" class="sticky-bar-book flex-1 flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep text-white font-bold py-3.5 text-sm border-l border-white/20">' +
        'Book Appointment' +
      '</a>';
    document.body.classList.add('has-sticky-bar');
  }

  /* ── Nav dropdowns (desktop) ── */
  document.querySelectorAll('.nav-dropdown').forEach(function (wrap) {
    var btn = wrap.querySelector('.nav-dropdown-btn');
    var menu = wrap.querySelector('.nav-dropdown-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-dropdown.open').forEach(function (w) {
      w.classList.remove('open');
      var b = w.querySelector('.nav-dropdown-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  /* ── Google map embed src ── */
  var mapFrame = document.getElementById('service-map');
  if (mapFrame && cfg.googleMapsEmbed) mapFrame.src = cfg.googleMapsEmbed;

  /* ── Homepage marketing copy from config ── */
  var heroIntro = document.querySelector('[data-imc-hero-intro]');
  if (heroIntro && cfg.heroIntro) heroIntro.textContent = cfg.heroIntro;
  var heroHeadline = document.querySelector('[data-imc-hero-headline]');
  if (heroHeadline && cfg.heroHeadline) heroHeadline.textContent = cfg.heroHeadline;
  var reviewCount = document.querySelector('[data-imc-review-count]');
  if (reviewCount && cfg.ratingCount) reviewCount.textContent = cfg.ratingCount;
  var ratingVal = document.querySelector('[data-imc-rating-value]');
  if (ratingVal && cfg.ratingValue) ratingVal.textContent = cfg.ratingValue;
  var showRating = cfg.showGoogleRating && cfg.ratingCount && cfg.ratingValue;
  document.querySelectorAll('[data-imc-rating-live]').forEach(function (el) {
    el.classList.toggle('hidden', !showRating);
  });
  var ratingPending = document.querySelector('[data-imc-rating-pending]');
  if (ratingPending) ratingPending.classList.toggle('hidden', showRating);
  if (cfg.primaryOffer) {
    var ot = document.querySelector('[data-imc-offer-title]');
    var os = document.querySelector('[data-imc-offer-subtitle]');
    if (ot) ot.textContent = cfg.primaryOffer.title;
    if (os) os.textContent = cfg.primaryOffer.subtitle;
  }
  var promiseTitle = document.querySelector('[data-imc-promise-title]');
  var promiseText = document.querySelector('[data-imc-promise-text]');
  if (promiseTitle && cfg.promiseTitle) promiseTitle.textContent = cfg.promiseTitle;
  if (promiseText && cfg.promiseText) promiseText.textContent = cfg.promiseText;
  document.querySelectorAll('[data-imc-phone-display]').forEach(function (el) {
    el.textContent = cfg.phone;
    if (el.tagName === 'A') el.href = 'tel:' + cfg.phoneTel;
  });
  document.querySelectorAll('[data-imc-gbp-link]').forEach(function (el) {
    if (cfg.googleBusinessUrl) {
      el.href = cfg.googleBusinessUrl;
    } else {
      el.removeAttribute('href');
      el.classList.add('pointer-events-none', 'opacity-50');
    }
  });

  /* ── Special offers slider cards ── */
  var offersTrack = document.getElementById('offers-track');
  if (offersTrack && cfg.specialOffers && cfg.specialOffers.length) {
    offersTrack.innerHTML = cfg.specialOffers.map(function (o) {
      return (
        '<div class="offer-slide">' +
          '<div class="offer-card-inner">' +
            '<div><p class="text-xs font-bold uppercase text-gold mb-2">IMC Electric</p>' +
            '<h3>' + o.title + '</h3><p>' + o.line + '</p></div>' +
            '<p class="offer-expires">Expires: ' + o.expires + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* ── Expandable service catalog (Plus list) ── */
  var catalogRoot = document.getElementById('service-catalog-accordion');
  if (catalogRoot && cfg.serviceCatalog && cfg.serviceCatalog.length) {
    catalogRoot.innerHTML = cfg.serviceCatalog.map(function (item, idx) {
      var bullets = (item.bullets || []).map(function (b) {
        return '<li>' + b + '</li>';
      }).join('');
      return (
        '<div class="service-plus-item" role="listitem">' +
          '<button type="button" class="service-plus-trigger" aria-expanded="false" aria-controls="service-plus-panel-' + idx + '" id="service-plus-trigger-' + idx + '">' +
            '<span class="service-plus-title">' + item.title + '</span>' +
            '<span class="service-plus-icon" aria-hidden="true"><span class="service-plus-plus">Plus</span><span class="service-plus-minus">Minus</span></span>' +
          '</button>' +
          '<div class="service-plus-panel" id="service-plus-panel-' + idx + '" role="region" aria-labelledby="service-plus-trigger-' + idx + '">' +
            '<p class="service-plus-teaser">' + item.teaser + '</p>' +
            (bullets ? '<ul class="service-plus-bullets">' + bullets + '</ul>' : '') +
            '<a href="' + item.href + '" class="service-plus-link">Learn more →</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

})();
