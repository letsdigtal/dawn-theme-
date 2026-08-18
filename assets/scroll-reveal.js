/* Lux motion system — boot intro, once-only reveals, hero parallax, custom cursor. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Boot: fade header, settle hero image, lift hero text ---------- */
  function boot() {
    document.body.classList.add('lx-booted');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* ---------- Reveal on scroll (once only) ---------- */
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
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Numbered pagination / slide swap ---------- */
  function initPaginated(root) {
    var slides = root.querySelectorAll('[data-slide]');
    var dots = root.querySelectorAll('[data-slide-dot]');
    if (!slides.length || !dots.length) return;
    function go(i) {
      slides.forEach(function (s, idx) {
        var active = idx === i;
        s.classList.toggle('is-active', active);
        s.classList.toggle('hidden', !active);
        if (active) {
          s.removeAttribute('hidden');
          s.style.display = '';
          s.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-visible'); });
        } else {
          s.setAttribute('hidden', '');
          s.style.display = 'none';
        }
      });
      dots.forEach(function (d, idx) {
        d.classList.toggle('is-active', idx === i);
        if (idx === i) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }
    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { go(idx); });
    });
  }

  /* ---------- Hero parallax (transform only, rAF) ---------- */
  function initParallax() {
    if (reduced) return;
    var target = document.querySelector('[data-parallax]');
    if (!target) return;
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY || 0;
      if (y < window.innerHeight * 1.4) {
        target.style.transform = 'translateX(-50%) translateY(' + (y * 0.055).toFixed(1) + 'px)';
      }
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ---------- Custom cursor (desktop, fine pointer) ---------- */
  function initCursor() {
    if (reduced) return;
    if (!window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) return;
    var dot = document.createElement('div');
    dot.className = 'lx-cursor';
    document.body.appendChild(dot);
    var raf = null;
    document.addEventListener(
      'mousemove',
      function (e) {
        dot.classList.add('is-on');
        if (raf) return;
        raf = window.requestAnimationFrame(function () {
          dot.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
          raf = null;
        });
      },
      { passive: true }
    );
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest('a, button, input, summary')) dot.classList.add('is-active');
      else dot.classList.remove('is-active');
    });
    document.addEventListener('mouseleave', function () {
      dot.classList.remove('is-on');
    });
  }

  function init(scope) {
    initReveals(scope);
    (scope || document).querySelectorAll('[data-paginated]').forEach(function (root) {
      if (root.dataset.paginatedInit) return;
      root.dataset.paginatedInit = 'true';
      initPaginated(root);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    init(document);
    initParallax();
    initCursor();
  });
  document.addEventListener('shopify:section:load', function (e) {
    init(e.target);
  });
})();
