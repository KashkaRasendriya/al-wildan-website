/* ==========================================================================
   AL-WILDAN ISLAMIC SCHOOL — Reversible Scroll-Reveal & Smooth Wheel Scroll
   - Plays entrance smoothly on scroll down AND reverses/replays on scroll up
   - Lightweight smooth wheel inertia on desktop (yields to inner scrollables)
   - Respects prefers-reduced-motion
   ========================================================================== */
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReversibleScrollReveal() {
    if (reduced || typeof IntersectionObserver === 'undefined') return;

    var selectors = [
      '.qc',
      'section > .bar',
      '#experience .intro',
      '#experience .aw-pillars-head',
      '#experience .cell',
      '#experience .aw-tic-curriculum',
      '#experience .tic-card',
      '#experience .tic-lux',
      '#experience .plan',
      '#experience .stairs',
      '#experience .trust',
      '#commitment .intro',
      '#commitment .card',
      '#journey .intro',
      '#journey .film',
      '#journey .sd',
      '#spmb .intro',
      '#spmb .sj-stream',
      '#spmb .sj-below > *',
      '#spmb .sj-map',
      '#faq .intro',
      '#faq .fq-app',
      '#kaldik .intro',
      '#kaldik .aw-kaldik-bar',
      '#admissions > *',
      '#career .intro',
      '#career .aperture',
      '#social .intro',
      '#social .sc',
      'footer.foot > *'
    ];

    var targets = Array.prototype.slice.call(document.querySelectorAll(selectors.join(',')));
    if (!targets.length) return;

    var groupCounters = new WeakMap();
    targets.forEach(function (el) {
      el.classList.add('aw-reveal');
      var parent = el.parentElement;
      if (parent) {
        var count = groupCounters.get(parent) || 0;
        if (count > 0 && count <= 5) {
          el.style.setProperty('--aw-delay', count * 48 + 'ms');
        }
        groupCounters.set(parent, count + 1);
      }
    });

    document.documentElement.classList.add('aw-motion-ready');

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add('aw-in');
          } else {
            // Reverse/reset when scrolled out so returning from either direction replays freshly
            el.dataset.awDir = entry.boundingClientRect.top < 0 ? 'up' : 'down';
            el.classList.remove('aw-in');
          }
        });
      },
      { rootMargin: '-4% 0px -4% 0px', threshold: 0.02 }
    );

    var vh = window.innerHeight || 900;
    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add('aw-in');
      } else {
        el.dataset.awDir = rect.top < 0 ? 'up' : 'down';
      }
      io.observe(el);
    });
  }

  function initSmoothWheelScroll() {
    if (reduced) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    var targetY = window.scrollY;
    var currentY = window.scrollY;
    var rafId = 0;
    var active = false;

    var hasInnerScroll = function (node, dy) {
      var el = node instanceof Element ? node : null;
      while (el && el !== document.body && el !== document.documentElement) {
        if (el.tagName === 'DIALOG' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') return true;
        var st = getComputedStyle(el);
        var oy = st.overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2) {
          if ((dy < 0 && el.scrollTop > 0) || (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1)) {
            return true;
          }
        }
        el = el.parentElement;
      }
      return false;
    };

    var tick = function () {
      var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.max(0, Math.min(maxY, targetY));
      var diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        currentY = targetY;
        window.scrollTo({ top: Math.round(currentY), behavior: 'instant' });
        active = false;
        rafId = 0;
        return;
      }
      currentY += diff * 0.14;
      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener(
      'wheel',
      function (e) {
        if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        if (hasInnerScroll(e.target, e.deltaY)) return;

        e.preventDefault();
        var delta = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
        if (!active) {
          currentY = window.scrollY;
          targetY = currentY;
          active = true;
        }
        targetY += delta;
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      { passive: false }
    );

    // Sync targetY if user drags scrollbar or clicks anchor links
    window.addEventListener(
      'scroll',
      function () {
        if (!active) {
          currentY = window.scrollY;
          targetY = currentY;
        }
      },
      { passive: true }
    );
  }

  function ensureStartAtHeader() {
    if (window.location.hash) return;
    try {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
    } catch (_) {}
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.addEventListener(
      'load',
      function () {
        if (!window.location.hash) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      },
      { once: true }
    );
  }

  function boot() {
    ensureStartAtHeader();
    initReversibleScrollReveal();
    initSmoothWheelScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
