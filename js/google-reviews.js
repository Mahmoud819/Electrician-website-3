/**
 * Live Google Reviews — Places API when configured; carousel fallback for homepage layout.
 */
(function () {
  'use strict';

  var container = document.getElementById('google-reviews-widget');
  if (!container) return;

  var cfg = window.IMCConfig || {};
  var apiKey = cfg.googleReviewsApiKey;
  var placeId = cfg.googlePlaceId;
  var carousel = document.getElementById('reviews-carousel');

  var sampleReviews = [
    { author: 'Sarah M.', text: 'Professional panel upgrade in Nepean — showed up on time, explained every step, and left the workspace clean.' },
    { author: 'James L.', text: 'Installed our Level 2 EV charger and handled the permit coordination. Clear quote and solid workmanship.' },
    { author: 'Restaurant Owner, ByWard', text: 'Commercial kitchen electrical fit-up completed on schedule for our opening. Would hire IMC again.' },
    { author: 'Karen T.', text: 'Emergency call for a tripping breaker — diagnosed the issue quickly and fixed it the same visit.' },
    { author: 'Mike R.', text: 'Under-cabinet LED and new circuits in our kitchen look great. Upfront pricing matched the final invoice.' },
    { author: 'Builder Partner', text: 'Reliable rough-in and temp power on Ottawa job sites. Good communication with our general contractor.' },
  ];

  function buildCarousel(reviews) {
    if (!carousel) return;
    var tiles = reviews.concat(reviews).map(function (rev) {
      return (
        '<article class="review-tile">' +
          '<div class="review-tile-stars" aria-hidden="true">★★★★★</div>' +
          '<p class="review-tile-body">' + rev.text + '</p>' +
          '<p class="review-tile-author">' + rev.author + '</p>' +
        '</article>'
      );
    }).join('');
    carousel.innerHTML = '<div class="reviews-carousel-track">' + tiles + '</div>';
    carousel.classList.remove('hidden');
    carousel.removeAttribute('aria-hidden');
  }

  function renderFallbackGrid() {
    container.innerHTML =
      '<div class="grid md:grid-cols-2 gap-6">' +
        sampleReviews.slice(0, 4).map(function (rev) {
          return (
            '<article class="bg-slate-bg rounded-2xl p-6 border border-gray-100">' +
              '<div class="text-gold mb-2">★★★★★</div>' +
              '<p class="text-slate-muted text-sm leading-relaxed">' + rev.text + '</p>' +
              '<p class="mt-3 text-xs font-semibold text-slate-charcoal">' + rev.author + '</p>' +
            '</article>'
          );
        }).join('') +
      '</div>' +
      '<p class="text-center text-xs text-slate-muted mt-6">Sample reviews for layout preview — connect Google Business Profile in <code class="bg-slate-100 px-1 rounded">js/config.js</code> when ready.</p>';
    buildCarousel(sampleReviews);
  }

  if (!apiKey || !placeId) {
    renderFallbackGrid();
    return;
  }

  fetch('https://places.googleapis.com/v1/places/' + placeId + '?fields=reviews,rating,userRatingCount&key=' + apiKey, {
    headers: { 'X-Goog-FieldMask': 'reviews,rating,userRatingCount' },
  })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data.reviews || !data.reviews.length) { renderFallbackGrid(); return; }
      var mapped = data.reviews.map(function (rev) {
        return {
          author: (rev.authorAttribution && rev.authorAttribution.displayName) || 'Google User',
          text: (rev.text || rev.originalText || '').substring(0, 280),
        };
      });
      container.innerHTML = '<div class="grid md:grid-cols-2 gap-6">' +
        mapped.slice(0, 4).map(function (rev) {
          return (
            '<article class="bg-slate-bg rounded-2xl p-6 border border-gray-100" itemscope itemtype="https://schema.org/Review">' +
              '<div class="text-gold mb-2">★★★★★</div>' +
              '<p class="text-slate-muted text-sm leading-relaxed" itemprop="reviewBody">' + rev.text + '</p>' +
              '<p class="mt-3 text-xs font-semibold text-slate-charcoal"><span itemprop="author">' + rev.author + '</span> · Google</p>' +
            '</article>'
          );
        }).join('') + '</div>';
      buildCarousel(mapped);
    })
    .catch(renderFallbackGrid);
})();
