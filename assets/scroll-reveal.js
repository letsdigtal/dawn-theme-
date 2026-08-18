/* Scroll reveal + lightweight sliders for the brand sections. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal on scroll ---------- */
  function initReveals(scope) {
    var els = (scope || document).querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!els.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Generic fade slider ---------- */
  function initSlider(root) {
    var track = root.querySelector('[data-slider-track]');
    if (!track) return;
    var slides = track.children;
    var dots = root.querySelectorAll('[data-slider-dot]');
    var prev = root.querySelector('[data-slider-prev]');
    var next = root.querySelector('[data-slider-next]');
    var index = 0;
    var timer = null;
    var autoMs = parseInt(root.getAttribute('data-slider-auto') || '0', 10);

    function go(i, user) {
      index = ((i % slides.length) + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      dots.forEach(function (d) {
        d.classList.toggle('is-active', parseInt(d.getAttribute('data-slider-dot'), 10) === index);
        if (d.hasAttribute('aria-current')) d.removeAttribute('aria-current');
      });
      if (dots[index]) dots[index].setAttribute('aria-current', 'true');
      if (user) restart();
    }

    function restart() {
      if (!autoMs) return;
      clearInterval(timer);
      timer = setInterval(function () { go(index + 1, false); }, autoMs);
    }

    if (prev) prev.addEventListener('click', function () { go(index - 1, true); });
    if (next) next.addEventListener('click', function () { go(index + 1, true); });
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        go(parseInt(d.getAttribute('data-slider-dot'), 10), true);
      });
    });

    /* Touch swipe */
    var startX = null;
    track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1), true);
      startX = null;
    }, { passive: true });

    restart();
  }

  function init(scope) {
    initReveals(scope);
    (scope || document).querySelectorAll('[data-slider]').forEach(function (root) {
      if (root.dataset.sliderInit) return;
      root.dataset.sliderInit = 'true';
      initSlider(root);
    });
  }

  document.addEventListener('DOMContentLoaded', function () { init(document); });

  /* Shopify theme editor / section reloads */
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
