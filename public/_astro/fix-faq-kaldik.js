/* ==========================================================================
   AL-WILDAN — Modular Behavior Fixes for Section 05 / FAQ (#faq) &
   Section 06 / Kalender Akademik (#kaldik)
   Loaded AFTER redesign.js.
   ========================================================================== */

(() => {
  /* ------------------------------------------------------------------------
     1. Section 05 / FAQ (#faq)
        - Guarantee only the active tab's category nav (.fq-cats) and panel
          (.fq-panel) are visible (TK / Boarding / Fullday).
        - Smoothly reset sidebar scroll on tab switch.
     ------------------------------------------------------------------------ */
  const faqRoot = document.querySelector('#faq [data-faq]');
  if (faqRoot) {
    const tabs = [...faqRoot.querySelectorAll('.fq-tab')];
    const cats = [...faqRoot.querySelectorAll('.fq-cats')];
    const panels = [...faqRoot.querySelectorAll('.fq-panel')];
    const side = faqRoot.querySelector('.fq-side');

    const syncFaqTabVisibility = () => {
      let activeIdx = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      if (activeIdx < 0) activeIdx = 0;

      cats.forEach((nav, idx) => {
        nav.hidden = idx !== activeIdx;
      });
      panels.forEach((panel, idx) => {
        panel.hidden = idx !== activeIdx;
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        requestAnimationFrame(() => {
          syncFaqTabVisibility();
          if (side && side.scrollTop > 0) {
            side.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          requestAnimationFrame(syncFaqTabVisibility);
        }
      });
    });

    window.addEventListener('hashchange', () => requestAnimationFrame(syncFaqTabVisibility));
    requestAnimationFrame(syncFaqTabVisibility);
  }

  /* ------------------------------------------------------------------------
     2. Section 06 / Kalender Akademik (#kaldik)
        - On desktop (>= 960px & !prefers-reduced-motion):
          Vertical scrolling down through #kaldik smoothly drives horizontal
          scrollLeft across all 12 month cards inside a sticky stage.
        - Month pills, < / > buttons, and "Ke hari ini" scroll the window
          vertically to the exact matching horizontal offset on desktop, and
          preserve native horizontal scrollTo on mobile (< 960px).
     ------------------------------------------------------------------------ */
  const kaldik = document.getElementById('kaldik');
  if (!kaldik) return;

  const bar = kaldik.querySelector('.aw-kaldik-bar');
  const track = kaldik.querySelector('.kd-track');
  const pin = kaldik.querySelector('.kd-pin');
  const view = kaldik.querySelector('.kd-view');
  const rail = kaldik.querySelector('.kd-rail');
  const cols = [...kaldik.querySelectorAll('.kd-col')];
  const pillsWrap = kaldik.querySelector('[data-aw-kaldik-pills]');
  const prevBtn = kaldik.querySelector('[data-aw-kaldik-prev]');
  const nextBtn = kaldik.querySelector('[data-aw-kaldik-next]');
  const todayBtn = kaldik.querySelector('[data-aw-kaldik-today]');

  if (!track || !pin || !view || !rail || cols.length === 0) return;

  // Move .aw-kaldik-bar inside .kd-pin (above .kd-view) so pills + controls + cards stick together
  if (bar && bar.parentElement !== pin) {
    pin.insertBefore(bar, view);
  }

  // Add subtle horizontal scroll progress indicator inside .kd-pin
  let progressBar = pin.querySelector('.aw-kd-progress');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.className = 'aw-kd-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    progressBar.innerHTML = '<i></i>';
    pin.insertBefore(progressBar, view);
  }

  const desktopMQ = window.matchMedia('(min-width: 960px)');
  const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  let isStickyMode = false;
  let maxScrollLeft = 0;
  let startScrollLeft = 0;
  let pinTopPx = 84;
  let rafId = 0;
  let manualScrollX = null;
  let manualAnchorY = 0;

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

  const getTodayX = () => {
    let nowIdx = cols.findIndex((c) => c.classList.contains('is-now'));
    if (nowIdx < 0) {
      const m = new Date().getMonth(); // Kaldik starts in July (6)
      nowIdx = (m - 6 + 12) % 12;
    }
    const col = cols[nowIdx] || cols[0];
    if (!col) return 0;
    return clamp(col.offsetLeft - Math.max(8, (view.clientWidth - col.offsetWidth) / 2), 0, maxScrollLeft);
  };

  const updateRunway = () => {
    const canStick = desktopMQ.matches && !reducedMotionMQ.matches && window.innerHeight >= 560;

    if (!canStick) {
      isStickyMode = false;
      manualScrollX = null;
      kaldik.classList.remove('aw-kd-sticky-active');
      track.style.removeProperty('--kd-runway-h');
      track.style.height = '';
      pin.style.removeProperty('--kd-progress');
      return;
    }

    // Measure horizontal overflow width
    maxScrollLeft = Math.max(0, view.scrollWidth - view.clientWidth);
    if (maxScrollLeft <= 4) {
      isStickyMode = false;
      manualScrollX = null;
      kaldik.classList.remove('aw-kd-sticky-active');
      track.style.removeProperty('--kd-runway-h');
      return;
    }

    isStickyMode = true;
    kaldik.classList.add('aw-kd-sticky-active');
    pinTopPx = parseFloat(getComputedStyle(pin).top) || 84;

    // Default Kaldik start offset = today's month so arriving at #kaldik shows today first
    const todayX = getTodayX();
    startScrollLeft = todayX < maxScrollLeft - 4 ? todayX : 0;
    const forwardSpan = Math.max(1, maxScrollLeft - startScrollLeft);

    const pinHeight = pin.offsetHeight;
    // Brisk, natural vertical-to-horizontal ratio (~0.58x) from today through end of academic year
    const runwayHeight = Math.ceil(pinHeight + forwardSpan * 0.58);
    track.style.setProperty('--kd-runway-h', `${runwayHeight}px`);

    syncHorizontalFromScroll();
  };

  const syncHorizontalFromScroll = () => {
    rafId = 0;
    if (!isStickyMode || maxScrollLeft <= 0) return;

    if (manualScrollX !== null) {
      if (Math.abs(window.scrollY - manualAnchorY) < 40) {
        return;
      }
      manualScrollX = null;
    }

    const trackRect = track.getBoundingClientRect();
    const travel = track.offsetHeight - pin.offsetHeight;
    if (travel <= 0) return;

    const progress = clamp((pinTopPx - trackRect.top) / travel, 0, 1);
    const targetLeft = startScrollLeft + progress * (maxScrollLeft - startScrollLeft);

    if (Math.abs(view.scrollLeft - targetLeft) > 0.5) {
      view.scrollLeft = targetLeft;
    }
    pin.style.setProperty('--kd-progress', (targetLeft / maxScrollLeft).toFixed(4));
  };

  const scheduleSync = () => {
    if (!rafId) {
      rafId = requestAnimationFrame(syncHorizontalFromScroll);
    }
  };

  // Convert desired horizontal scrollLeft inside .kd-view to vertical window scrollY (or smooth horizontal for past months)
  const scrollWindowToHorizontalX = (targetX) => {
    const clampedX = clamp(targetX, 0, maxScrollLeft);
    const travel = track.offsetHeight - pin.offsetHeight;
    if (travel <= 0 || maxScrollLeft <= 0) return;

    const behavior = reducedMotionMQ.matches ? 'auto' : 'smooth';

    if (clampedX < startScrollLeft - 2) {
      manualScrollX = clampedX;
      manualAnchorY = window.scrollY;
      view.scrollTo({ left: clampedX, behavior });
      pin.style.setProperty('--kd-progress', (clampedX / maxScrollLeft).toFixed(4));
      return;
    }

    manualScrollX = null;
    const forwardSpan = Math.max(1, maxScrollLeft - startScrollLeft);
    const progress = clamp((clampedX - startScrollLeft) / forwardSpan, 0, 1);
    const trackPageTop = window.scrollY + track.getBoundingClientRect().top;
    const targetY = Math.max(0, Math.round(trackPageTop - pinTopPx + progress * travel));
    if (Math.abs(window.scrollY - targetY) < 4) {
      view.scrollTo({ left: clampedX, behavior });
      pin.style.setProperty('--kd-progress', (clampedX / maxScrollLeft).toFixed(4));
      return;
    }

    window.scrollTo({
      top: targetY,
      behavior,
    });
  };

  // Capture-phase handlers so desktop sticky mode scrolls vertically (driving horizontal glide)
  // while mobile (< 960px) falls through untouched to redesign.js native horizontal scrollTo.
  if (pillsWrap) {
    pillsWrap.addEventListener(
      'click',
      (e) => {
        if (!isStickyMode) return;
        const btn = e.target.closest('button.aw-kaldik-pill');
        if (!btn) return;
        const allBtns = [...pillsWrap.querySelectorAll('button.aw-kaldik-pill')];
        const idx = allBtns.indexOf(btn);
        if (idx < 0 || !cols[idx]) return;

        e.stopImmediatePropagation();
        const col = cols[idx];
        const targetX = Math.max(0, col.offsetLeft - 8);
        scrollWindowToHorizontalX(targetX);
      },
      true
    );
  }

  prevBtn?.addEventListener(
    'click',
    (e) => {
      if (!isStickyMode) return;
      e.stopImmediatePropagation();
      const step = (cols[0]?.offsetWidth || 330) + 16;
      scrollWindowToHorizontalX(view.scrollLeft - step);
    },
    true
  );

  nextBtn?.addEventListener(
    'click',
    (e) => {
      if (!isStickyMode) return;
      e.stopImmediatePropagation();
      const step = (cols[0]?.offsetWidth || 330) + 16;
      scrollWindowToHorizontalX(view.scrollLeft + step);
    },
    true
  );

  todayBtn?.addEventListener(
    'click',
    (e) => {
      if (!isStickyMode) return;
      e.stopImmediatePropagation();
      let nowIdx = cols.findIndex((c) => c.classList.contains('is-now'));
      if (nowIdx < 0) {
        const m = new Date().getMonth();
        nowIdx = (m - 6 + 12) % 12;
      }
      const col = cols[nowIdx] || cols[0];
      if (!col) return;
      const centeredX = col.offsetLeft - Math.max(8, (view.clientWidth - col.offsetWidth) / 2);
      scrollWindowToHorizontalX(centeredX);
    },
    true
  );

  window.addEventListener('scroll', scheduleSync, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(updateRunway), { passive: true });
  desktopMQ.addEventListener('change', updateRunway);
  reducedMotionMQ.addEventListener('change', updateRunway);

  if (typeof ResizeObserver !== 'undefined') {
    let lastW = window.innerWidth;
    new ResizeObserver(() => {
      if (window.innerWidth !== lastW || !maxScrollLeft) {
        lastW = window.innerWidth;
        requestAnimationFrame(updateRunway);
      }
    }).observe(view);
  }

  document.fonts?.ready.then(() => requestAnimationFrame(updateRunway));
  requestAnimationFrame(() => {
    updateRunway();
    // Second pass after redesign.js rAF initializes pills & today marker
    requestAnimationFrame(updateRunway);
  });
})();
