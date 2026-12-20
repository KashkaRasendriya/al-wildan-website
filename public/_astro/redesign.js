/* AL-WILDAN Unslop Redesign v3 Interactions:
   1. Default dark theme (#121214) preserving user theme toggle
   2. Exact NuboBot / Siteglade notched clip-path geometry (top logo notch, left/right arrow notches, bottom down notch)
   3. NuboBot 5-Slide Interactive School Showcase with subtle per-slide AL-WILDAN color glow
   4. 99% OpenBotRun-identical scroll-triggered floating pill navbar + sliding hover/active pill
   5. Mobile Navigation Drawer (hidden cleanly with visibility: hidden when closed)
   6. Floating WhatsApp auto-show (3.5s) & auto-dismiss small bubble
   7. Kaldik 12-month compact pill selector
*/

(() => {
  // 1. Default to dark theme (one-time reset of legacy pre-v1.0.0 light preference, then respect user toggle)
  try {
    if (!localStorage.getItem('aw_theme_v1')) {
      localStorage.removeItem('theme');
      localStorage.setItem('aw_theme_v1', '1');
      document.documentElement.dataset.theme = 'dark';
    } else if (!localStorage.getItem('theme')) {
      document.documentElement.dataset.theme = 'dark';
    }
  } catch {
    document.documentElement.dataset.theme = 'dark';
  }

  // 2. Exact NuboBot Hero Stage Clip-Path (from NuboBot/scripts/nubo-state.mjs)
  const STAGE_SHAPE = Object.freeze({
    referenceWidth: 1214,
    corner: 44,
    tab: Object.freeze({ outer: 156, inner: 96, depth: 50 }),
    side: Object.freeze({ half: 41, depth: 27, at: 0.525 }),
    phoneWidth: 760,
    phoneAspect: 1.15,
    foot: Object.freeze({ half: 54, depth: 43 }),
  });

  const round1 = (v) => Math.round(v * 10) / 10;
  const stageScale = (w) => Math.min(1.22, Math.max(0.62, w / STAGE_SHAPE.referenceWidth));

  function buildHeroStageClipPath(width, height) {
    if (width <= 0 || height <= 0) return { path: '', sideY: 0 };
    const isPhone = width <= STAGE_SHAPE.phoneWidth;
    const isNarrow = width <= 640;
    const scale = stageScale(width);
    const corner = Math.min(STAGE_SHAPE.corner * scale, width / 8, height / 8);
    const midX = width / 2;
    const tab = {
      outer: Math.min(STAGE_SHAPE.tab.outer * scale, width * (isNarrow ? 0.30 : 0.34)),
      inner: Math.min(STAGE_SHAPE.tab.inner * scale, width * (isNarrow ? 0.20 : 0.22)),
      depth: STAGE_SHAPE.tab.depth * (isNarrow ? 0.68 : scale),
    };
    const tabCtrl = (tab.outer - tab.inner) * 0.52;
    const side = {
      half: STAGE_SHAPE.side.half * scale,
      depth: isNarrow ? 0 : isPhone ? 16 : STAGE_SHAPE.side.depth * scale,
    };
    const foot = {
      half: STAGE_SHAPE.foot.half * (isNarrow ? 0.72 : scale),
      depth: STAGE_SHAPE.foot.depth * (isNarrow ? 0.72 : scale),
    };
    const bottom = height - foot.depth;
    const sideY = isPhone ? bottom * 0.48 : bottom * STAGE_SHAPE.side.at;
    const sideCtrl = side.half * 0.42;

    const path = [
      `M${round1(corner)} 0`,
      `L${round1(midX - tab.outer)} 0`,
      `C${round1(midX - tab.outer + tabCtrl)} 0 ${round1(midX - tab.inner - tabCtrl)} ${round1(tab.depth)} ${round1(midX - tab.inner)} ${round1(tab.depth)}`,
      `L${round1(midX + tab.inner)} ${round1(tab.depth)}`,
      `C${round1(midX + tab.inner + tabCtrl)} ${round1(tab.depth)} ${round1(midX + tab.outer - tabCtrl)} 0 ${round1(midX + tab.outer)} 0`,
      `L${round1(width - corner)} 0`,
      `A${round1(corner)} ${round1(corner)} 0 0 1 ${round1(width)} ${round1(corner)}`,
      `L${round1(width)} ${round1(sideY - side.half)}`,
      `C${round1(width)} ${round1(sideY - side.half + sideCtrl)} ${round1(width - side.depth)} ${round1(sideY - side.half * 0.55)} ${round1(width - side.depth)} ${round1(sideY)}`,
      `C${round1(width - side.depth)} ${round1(sideY + side.half * 0.55)} ${round1(width)} ${round1(sideY + side.half - sideCtrl)} ${round1(width)} ${round1(sideY + side.half)}`,
      `L${round1(width)} ${round1(bottom - corner)}`,
      `A${round1(corner)} ${round1(corner)} 0 0 1 ${round1(width - corner)} ${round1(bottom)}`,
      `L${round1(midX + foot.half)} ${round1(bottom)}`,
      `C${round1(midX + foot.half * 0.55)} ${round1(bottom)} ${round1(midX + foot.half * 0.55)} ${round1(height)} ${round1(midX)} ${round1(height)}`,
      `C${round1(midX - foot.half * 0.55)} ${round1(height)} ${round1(midX - foot.half * 0.55)} ${round1(bottom)} ${round1(midX - foot.half)} ${round1(bottom)}`,
      `L${round1(corner)} ${round1(bottom)}`,
      `A${round1(corner)} ${round1(corner)} 0 0 1 0 ${round1(bottom - corner)}`,
      `L0 ${round1(sideY + side.half)}`,
      `C0 ${round1(sideY + side.half - sideCtrl)} ${round1(side.depth)} ${round1(sideY + side.half * 0.55)} ${round1(side.depth)} ${round1(sideY)}`,
      `C${round1(side.depth)} ${round1(sideY - side.half * 0.55)} 0 ${round1(sideY - side.half + sideCtrl)} 0 ${round1(sideY - side.half)}`,
      `L0 ${round1(corner)}`,
      `A${round1(corner)} ${round1(corner)} 0 0 1 ${round1(corner)} 0`,
      'Z',
    ].join('');

    return { path, sideY };
  }

  const nuboFrame = document.querySelector('[data-aw-nubo-frame]');
  const nuboStage = document.querySelector('[data-aw-nubo-stage]');
  if (nuboFrame && nuboStage) {
    const SVG_NS = 'http://www.w3.org/2000/svg';
    let strokeSvg = nuboFrame.querySelector('.nubo-hero__stroke');
    let strokePath = null;
    if (!strokeSvg) {
      strokeSvg = document.createElementNS(SVG_NS, 'svg');
      strokeSvg.setAttribute('class', 'nubo-hero__stroke');
      strokeSvg.setAttribute('aria-hidden', 'true');
      const defs = document.createElementNS(SVG_NS, 'defs');
      const grad = document.createElementNS(SVG_NS, 'linearGradient');
      grad.setAttribute('id', 'aw-hero-logo-grad');
      grad.setAttribute('x1', '0%');
      grad.setAttribute('y1', '0%');
      grad.setAttribute('x2', '100%');
      grad.setAttribute('y2', '100%');
      [
        ['0%', 'var(--hero-stroke-1, #1d4ed8)'],
        ['36%', 'var(--hero-stroke-2, #059669)'],
        ['68%', 'var(--hero-stroke-3, #f59e0b)'],
        ['100%', 'var(--hero-stroke-4, #2563eb)'],
      ].forEach(([offset, color]) => {
        const stop = document.createElementNS(SVG_NS, 'stop');
        stop.setAttribute('offset', offset);
        stop.style.stopColor = color;
        grad.appendChild(stop);
      });
      defs.appendChild(grad);
      strokeSvg.appendChild(defs);
      strokePath = document.createElementNS(SVG_NS, 'path');
      strokePath.setAttribute('class', 'nubo-hero__stroke-path');
      strokePath.setAttribute('fill', 'none');
      strokePath.setAttribute('stroke', 'url(#aw-hero-logo-grad)');
      strokePath.setAttribute('stroke-width', '2.5');
      strokePath.setAttribute('stroke-linejoin', 'round');
      strokePath.setAttribute('stroke-linecap', 'round');
      strokeSvg.appendChild(strokePath);
      nuboFrame.appendChild(strokeSvg);
    } else {
      strokePath = strokeSvg.querySelector('.nubo-hero__stroke-path');
    }

    const updateShape = () => {
      const { width, height } = nuboFrame.getBoundingClientRect();
      if (!width || !height) return;
      const shape = buildHeroStageClipPath(width, height);
      nuboStage.dataset.shaped = 'true';
      nuboStage.style.clipPath = `path('${shape.path}')`;
      nuboFrame.style.setProperty('--nubo-hero-side-y', `${shape.sideY}px`);
      if (strokeSvg && strokePath) {
        strokeSvg.setAttribute('viewBox', `0 0 ${round1(width)} ${round1(height)}`);
        strokePath.setAttribute('d', shape.path);
      }
    };
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(updateShape).observe(nuboFrame);
    }
    window.addEventListener('resize', updateShape, { passive: true });
    updateShape();
  }

  // 3. NuboBot 5-Slide Interactive School Showcase
  const SLIDES = [
    {
      num: '01 / 05',
      title: 'PG & TK AL-WILDAN',
      desc: 'Fondasi iman, adab Islami, tahfizh bertahap, serta phonics & numerasi dalam kelas kecil penuh perhatian.',
      img: '/media/ed400cf10da6-960.webp',
      tag: 'PG · TK A · TK B',
      glow: '#34D399',
    },
    {
      num: '02 / 05',
      title: 'SD Fullday · Kurikulum TIC',
      desc: 'Memadukan kurikulum nasional, internasional, dan pesantren dengan pembiasaan Al-Qur\'an serta bahasa asing.',
      img: '/media/78788cdaee66-960.webp',
      tag: 'SD · Kelas 1–6',
      glow: '#5B9BFF',
    },
    {
      num: '03 / 05',
      title: 'SMP Fullday & Boarding',
      desc: 'Pembinaan karakter, penguasaan hafalan Al-Qur\'an, bahasa Arab & Inggris aktif, serta kesiapan akademik global.',
      img: '/media/b4ca408bb8b0-960.webp',
      tag: 'SMP · Fullday & Boarding',
      glow: '#FF8F3F',
    },
    {
      num: '04 / 05',
      title: 'SMA · 5 Jurusan TIC',
      desc: 'Jalur terarah Markaz Al-Qur\'an, America–Europe, Middle East, Diknas International, dan International Programme.',
      img: '/media/d009e2a57375-960.webp',
      tag: 'SMA · 5 Jalur Masa Depan',
      glow: '#5B9BFF',
    },
    {
      num: '05 / 05',
      title: 'Cambridge ID438 & British Council',
      desc: 'Terdaftar resmi di Cambridge University Press & Assessment dan bermitra dengan British Council Partner School.',
      img: '/media/5c2f58159adf-poster-1280.webp',
      tag: 'Akreditasi Internasional',
      glow: '#34D399',
    },
  ];

  if (nuboFrame) {
    let current = 0;
    const SLIDE_INTERVAL_MS = 5800;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevBtn = nuboFrame.querySelector('[data-aw-nubo-prev]');
    const nextBtn = nuboFrame.querySelector('[data-aw-nubo-next]');
    const leftCard = nuboFrame.querySelector('[data-aw-slot="left"]');
    const centerCard = nuboFrame.querySelector('[data-aw-slot="center"]');
    const rightCard = nuboFrame.querySelector('[data-aw-slot="right"]');
    const counterEl = nuboFrame.querySelector('[data-aw-nubo-counter]');
    const titleEl = nuboFrame.querySelector('[data-aw-nubo-title]');
    const descEl = nuboFrame.querySelector('[data-aw-nubo-desc]');
    const progressEl = nuboFrame.querySelector('[data-aw-nubo-progress]');
    const heroHeading = nuboFrame.querySelector('.aw-nubo-title');

    // Unique Hero choreographed entrance: split AL-WILDAN into animated characters
    if (heroHeading && !heroHeading.querySelector('.aw-char') && !reducedMotion) {
      const txt = heroHeading.textContent || 'AL-WILDAN';
      heroHeading.setAttribute('aria-label', txt);
      heroHeading.innerHTML = [...txt]
        .map((ch, i) => `<span class="aw-char" aria-hidden="true" style="--ci:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`)
        .join('');
    }
    nuboFrame.style.setProperty('--aw-slide-ms', `${SLIDE_INTERVAL_MS}ms`);
    requestAnimationFrame(() => {
      nuboFrame.dataset.awHeroReady = 'true';
    });

    const restartProgressBar = () => {
      if (!progressEl || reducedMotion) return;
      const bar = progressEl.querySelector('i');
      if (!bar) return;
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    };

    const renderSlide = (idx, dir = null) => {
      current = (idx + SLIDES.length) % SLIDES.length;
      const prevIdx = (current - 1 + SLIDES.length) % SLIDES.length;
      const nextIdx = (current + 1) % SLIDES.length;

      const applyCard = (el, slide) => {
        if (!el) return;
        const img = el.querySelector('img');
        const tag = el.querySelector('.aw-nubo-card-tag');
        if (img) {
          img.src = slide.img;
          img.alt = slide.title;
        }
        if (tag) tag.textContent = slide.tag;
      };

      if (dir && !reducedMotion) {
        delete nuboFrame.dataset.awSlideDir;
        void nuboFrame.offsetWidth;
        nuboFrame.dataset.awSlideDir = dir;
      }

      nuboFrame.style.setProperty('--nubo-hero-glow', SLIDES[current].glow);
      applyCard(leftCard, SLIDES[prevIdx]);
      applyCard(centerCard, SLIDES[current]);
      applyCard(rightCard, SLIDES[nextIdx]);

      if (counterEl) counterEl.textContent = SLIDES[current].num;
      if (titleEl) titleEl.textContent = SLIDES[current].title;
      if (descEl) descEl.textContent = SLIDES[current].desc;
      restartProgressBar();
    };

    let autoTimer = null;
    const stopAuto = () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
      nuboFrame.dataset.awPaused = 'true';
    };
    const startAuto = () => {
      if (reducedMotion || document.hidden) return;
      stopAuto();
      delete nuboFrame.dataset.awPaused;
      restartProgressBar();
      autoTimer = setInterval(() => renderSlide(current + 1, 'next'), SLIDE_INTERVAL_MS);
    };

    const stepManual = (delta) => {
      renderSlide(current + delta, delta >= 0 ? 'next' : 'prev');
      startAuto();
    };

    prevBtn?.addEventListener('click', () => stepManual(-1));
    nextBtn?.addEventListener('click', () => stepManual(1));
    leftCard?.addEventListener('click', () => stepManual(-1));
    rightCard?.addEventListener('click', () => stepManual(1));

    nuboFrame.addEventListener('mouseenter', stopAuto);
    nuboFrame.addEventListener('mouseleave', () => {
      nuboFrame.style.setProperty('--hx', '0px');
      nuboFrame.style.setProperty('--hy', '0px');
      nuboFrame.style.setProperty('--hrx', '0deg');
      nuboFrame.style.setProperty('--hry', '0deg');
      startAuto();
    });
    nuboFrame.addEventListener('focusin', stopAuto);
    nuboFrame.addEventListener('focusout', startAuto);
    document.addEventListener('visibilitychange', () => (document.hidden ? stopAuto() : startAuto()));

    // Subtle pointer depth response on Hero cards (desktop fine pointer only)
    if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
      let tiltRaf = 0;
      nuboFrame.addEventListener('mousemove', (e) => {
        if (tiltRaf) return;
        tiltRaf = requestAnimationFrame(() => {
          tiltRaf = 0;
          const rect = nuboFrame.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          nuboFrame.style.setProperty('--hx', `${(nx * 7).toFixed(1)}px`);
          nuboFrame.style.setProperty('--hy', `${(ny * 5).toFixed(1)}px`);
          nuboFrame.style.setProperty('--hrx', `${(-ny * 1.8).toFixed(2)}deg`);
          nuboFrame.style.setProperty('--hry', `${(nx * 2.2).toFixed(2)}deg`);
        });
      }, { passive: true });
    }

    // Listen for language changes from i18n.js to update Hero slide captions dynamically
    window.addEventListener('aw:langchange', (ev) => {
      const translated = ev?.detail?.slides;
      if (Array.isArray(translated) && translated.length === SLIDES.length) {
        translated.forEach((t, i) => {
          if (t.title) SLIDES[i].title = t.title;
          if (t.desc) SLIDES[i].desc = t.desc;
          if (t.tag) SLIDES[i].tag = t.tag;
        });
        renderSlide(current, null);
      }
    });

    renderSlide(0);
    startAuto();
  }

  // 4. OpenBotRun-Identical Scroll-Triggered Floating Pill Navbar + Sliding Hover/Active Pill
  const obNav = document.querySelector('[data-aw-ob-nav]');
  const heroEl = document.getElementById('top');
  const siteNav = document.querySelector('[data-aw-site-nav]');
  const navPill = document.querySelector('[data-aw-nav-pill]');
  const navLinks = siteNav ? [...siteNav.querySelectorAll('.site-nav-link')] : [];

  const movePillTo = (linkEl) => {
    if (!siteNav || !navPill || !linkEl) return;
    const track = siteNav.querySelector('.site-nav-track');
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    if (!linkRect.width) return;
    const x = linkRect.left - trackRect.left - 4;
    navPill.style.setProperty('--site-nav-pill-x', `${x}px`);
    navPill.style.setProperty('--site-nav-pill-width', `${linkRect.width}px`);
    navPill.dataset.shown = 'true';
  };

  let activeNavLink = navLinks[0] || null;

  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => movePillTo(link));
    link.addEventListener('focus', () => movePillTo(link));
  });

  siteNav?.addEventListener('mouseleave', () => {
    if (activeNavLink) {
      movePillTo(activeNavLink);
    } else if (navPill) {
      delete navPill.dataset.shown;
    }
  });

  if (obNav && heroEl) {
    const sections = navLinks
      .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
      .filter((item) => item.el);

    const onScroll = () => {
      const heroRect = heroEl.getBoundingClientRect();
      const threshold = Math.max(260, heroRect.height * 0.62);
      const shouldShow = window.scrollY > threshold;
      const wasVisible = obNav.dataset.visible === 'true';
      obNav.dataset.visible = shouldShow ? 'true' : 'false';

      // Scroll-spy active section
      const probeY = window.scrollY + 180;
      let matched = null;
      for (const s of sections) {
        if (s.el.offsetTop <= probeY) matched = s.link;
      }
      if (matched && matched !== activeNavLink) {
        activeNavLink?.removeAttribute('aria-current');
        activeNavLink = matched;
        activeNavLink.setAttribute('aria-current', 'page');
        if (shouldShow) movePillTo(activeNavLink);
      } else if (shouldShow && !wasVisible && activeNavLink) {
        requestAnimationFrame(() => movePillTo(activeNavLink));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      if (obNav.dataset.visible === 'true' && activeNavLink) movePillTo(activeNavLink);
    }, { passive: true });
    onScroll();
  }

  // 5. Mobile Navigation Drawer (shared by Hero menu button & OpenBotRun navbar button)
  const menuBtns = [...document.querySelectorAll('[data-aw-menu-open], [data-aw-menu-open-hero]')];
  const drawer = document.querySelector('[data-aw-drawer]');
  const backdrop = document.querySelector('[data-aw-drawer-backdrop]');
  const closeBtn = document.querySelector('[data-aw-menu-close]');

  if (menuBtns.length > 0 && drawer && backdrop) {
    const setOpen = (open) => {
      drawer.dataset.open = open ? 'true' : 'false';
      backdrop.dataset.open = open ? 'true' : 'false';
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      menuBtns.forEach((b) => b.setAttribute('aria-expanded', open ? 'true' : 'false'));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus();
    };

    menuBtns.forEach((btn) => btn.addEventListener('click', () => setOpen(drawer.dataset.open !== 'true')));
    closeBtn?.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.dataset.open === 'true') setOpen(false);
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  }

  // 6. Floating WhatsApp Bubble: appears briefly (3.5s) then auto-dismisses cleanly
  const waFloat = document.querySelector('[data-aw-wa-float]');
  if (waFloat) {
    setTimeout(() => {
      waFloat.dataset.bubble = 'visible';
      setTimeout(() => {
        waFloat.dataset.bubble = 'hidden';
      }, 3500);
    }, 700);
  }

  // 7. Kaldik 12-Month Horizontal Timeline (scroll-snap, "Hari Ini" marker, "Ke hari ini" jump)
  const kaldik = document.getElementById('kaldik');
  if (kaldik) {
    const view = kaldik.querySelector('.kd-view');
    const cols = [...kaldik.querySelectorAll('.kd-col')];
    const pillsWrap = kaldik.querySelector('[data-aw-kaldik-pills]');
    const prevBtn = kaldik.querySelector('[data-aw-kaldik-prev]');
    const nextBtn = kaldik.querySelector('[data-aw-kaldik-next]');
    const todayBtn = kaldik.querySelector('[data-aw-kaldik-today]');

    if (view && cols.length > 0 && pillsWrap) {
      // Ensure a "Hari Ini" marker exists even if system date is outside 2026-07..2027-06
      const ensureTodayMarker = () => {
        let nowIdx = cols.findIndex((c) => c.classList.contains('is-now'));
        if (nowIdx === -1) {
          const now = new Date();
          const m = now.getMonth(); // 0=Jan..11=Dec; Kaldik starts in July (6)
          nowIdx = (m - 6 + 12) % 12;
          const targetCol = cols[nowIdx] || cols[0];
          targetCol.classList.add('is-now');
          const line = targetCol.querySelector('.kd-line');
          if (line && !line.querySelector('.kd-now')) {
            const pct = Math.min(92, Math.max(8, Math.round((now.getDate() / 31) * 100)));
            line.insertAdjacentHTML('beforeend', `<i class="kd-now" style="--x:${pct}%"><span class="mono">Hari ini</span></i>`);
          }
        }
        return nowIdx;
      };

      const setActive = (idx, scrollHorizontally = false) => {
        const clamped = Math.max(0, Math.min(cols.length - 1, idx));
        cols.forEach((col, i) => {
          col.dataset.awActive = i === clamped ? 'true' : 'false';
        });
        pillsWrap.querySelectorAll('button').forEach((btn, i) => {
          btn.setAttribute('aria-pressed', i === clamped ? 'true' : 'false');
          if (i === clamped && scrollHorizontally) {
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        });
        if (scrollHorizontally && cols[clamped]) {
          const targetLeft = Math.max(0, cols[clamped].offsetLeft - 8);
          view.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
      };

      const frag = document.createDocumentFragment();
      cols.forEach((col, idx) => {
        const year = col.querySelector('.kd-col-h span')?.textContent?.trim() || '';
        const month = col.querySelector('.kd-col-h b')?.textContent?.trim() || `Bulan ${idx + 1}`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aw-kaldik-pill';
        btn.textContent = year ? `${month} ${year}` : month;
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => setActive(idx, true));
        frag.appendChild(btn);
      });
      pillsWrap.appendChild(frag);

      prevBtn?.addEventListener('click', () => {
        view.scrollBy({ left: -346, behavior: 'smooth' });
      });
      nextBtn?.addEventListener('click', () => {
        view.scrollBy({ left: 346, behavior: 'smooth' });
      });

      const jumpToToday = (smooth = true) => {
        const nowIdx = ensureTodayMarker();
        setActive(nowIdx, false);
        const col = cols[nowIdx];
        if (col) {
          const centeredLeft = Math.max(0, col.offsetLeft - Math.max(8, (view.clientWidth - col.offsetWidth) / 2));
          view.scrollTo({ left: centeredLeft, behavior: smooth ? 'smooth' : 'auto' });
        }
      };

      todayBtn?.addEventListener('click', () => jumpToToday(true));

      let scrollTick = 0;
      view.addEventListener('scroll', () => {
        if (scrollTick) return;
        scrollTick = requestAnimationFrame(() => {
          scrollTick = 0;
          const viewCenter = view.scrollLeft + view.clientWidth / 2;
          let nearest = 0;
          let minDist = Infinity;
          cols.forEach((col, i) => {
            const colCenter = col.offsetLeft + col.offsetWidth / 2;
            const dist = Math.abs(colCenter - viewCenter);
            if (dist < minDist) {
              minDist = dist;
              nearest = i;
            }
          });
          setActive(nearest, false);
        });
      }, { passive: true });

      // Initialize marker & center on today's month by default after Kaldik.js runs
      // Scroll pillsWrap horizontally without calling scrollIntoView (which would jump the window away from header)
      const initTodayPosition = () => {
        jumpToToday(false);
        const nowIdx = ensureTodayMarker();
        const activeBtn = pillsWrap.querySelectorAll('button')[nowIdx];
        if (activeBtn) {
          pillsWrap.scrollLeft = Math.max(0, activeBtn.offsetLeft - (pillsWrap.clientWidth - activeBtn.offsetWidth) / 2);
        }
      };
      requestAnimationFrame(() => {
        initTodayPosition();
        requestAnimationFrame(initTodayPosition);
      });
      document.fonts?.ready.then(() => requestAnimationFrame(initTodayPosition));
    }
  }

  // 8. Career (#career) — Click-to-open 7-blade camera aperture lens
  const AP_TURN = Math.PI / 2.4;
  const AP_CURVE = 0.55;
  const AP_LIGHT_ANGLE = -Math.PI * 0.72;

  document.querySelectorAll('[data-aperture]').forEach((root) => {
    const canvas = root.querySelector('canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blades = Math.max(5, Math.min(9, Number(root.dataset.blades) || 7));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let dpr = 1;
    let progress = 0;
    let velocity = 0;
    let target = 0;
    let rafId = 0;
    let lastTs = 0;
    let palette = {
      dark: true,
      raised: '#1b1b20',
      ink: '#09090b',
      light: '#ffffff',
      lift: 0.14,
      shade: 0.56,
      seam: 0.58,
    };

    const readPalette = () => {
      const st = getComputedStyle(root);
      const isDark = st.getPropertyValue('--ap-tone').trim() !== 'light';
      palette = {
        dark: isDark,
        raised: st.getPropertyValue('--ap-raised').trim() || '#1b1b20',
        ink: st.getPropertyValue('--ap-ink').trim() || '#09090b',
        light: '#ffffff',
        lift: isDark ? 0.14 : 0.5,
        shade: isDark ? 0.56 : 0.16,
        seam: isDark ? 0.58 : 0.18,
      };
    };

    const mix = (color, alpha) => `color-mix(in srgb, ${color} ${Math.round(alpha * 100)}%, transparent)`;

    const holePath = (cx, cy, radius, turn) => {
      const path = new Path2D();
      for (let i = 0; i < blades; i++) {
        const a = turn + (i / blades) * Math.PI * 2;
        const x = cx + Math.cos(a) * radius;
        const y = cy + Math.sin(a) * radius;
        if (i === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
      }
      path.closePath();
      return path;
    };

    const bladePath = (idx, { cx, cy, rho, turn, far }) => {
      const step = (Math.PI * 2) / blades;
      const a0 = turn + idx * step;
      const a1 = a0 + step;
      const x0 = cx + Math.cos(a0) * rho;
      const y0 = cy + Math.sin(a0) * rho;
      const x1 = cx + Math.cos(a1) * rho;
      const y1 = cy + Math.sin(a1) * rho;
      const n1 = a0 + step / 2 + Math.PI / 2;
      const n0 = a0 - step / 2 + Math.PI / 2;
      const path = new Path2D();
      path.moveTo(x0, y0);
      path.lineTo(x1, y1);
      path.quadraticCurveTo(
        x1 + Math.cos(n1) * far * 0.5,
        y1 + Math.sin(n1) * far * 0.5,
        x1 + Math.cos(n1 + AP_CURVE) * far,
        y1 + Math.sin(n1 + AP_CURVE) * far
      );
      path.lineTo(
        x0 + Math.cos(n0 + AP_CURVE) * far,
        y0 + Math.sin(n0 + AP_CURVE) * far
      );
      path.quadraticCurveTo(
        x0 + Math.cos(n0) * far * 0.5,
        y0 + Math.sin(n0) * far * 0.5,
        x0,
        y0
      );
      path.closePath();
      return path;
    };

    const render = () => {
      if (!w || !h) return;
      const isReduced = reduced.matches;
      root.style.setProperty('--ap-p', progress.toFixed(4));
      canvas.style.opacity = isReduced ? String(1 - progress) : progress > 0.995 ? '0' : '1';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (progress > 0.995 && !isReduced) return;

      const openRatio = isReduced ? 0 : progress;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy) / Math.cos(Math.PI / blades) + 2;
      const geom = {
        cx,
        cy,
        rho: openRatio * maxR,
        turn: (1 - openRatio) * AP_TURN,
        far: maxR * 1.7 + 16,
      };
      const { ink, light, lift, shade, seam, dark } = palette;

      const mask = new Path2D();
      mask.rect(0, 0, w, h);
      mask.addPath(holePath(cx, cy, geom.rho, geom.turn));
      ctx.fillStyle = palette.raised;
      ctx.fill(mask, 'evenodd');

      for (let i = 0; i < blades; i++) {
        const bp = bladePath(i, geom);
        const lit = 0.5 + 0.5 * Math.cos(geom.turn + (i + 0.5) * ((Math.PI * 2) / blades) + Math.PI / 2 - AP_LIGHT_ANGLE);
        ctx.globalAlpha = lit * lift;
        ctx.fillStyle = light;
        ctx.fill(bp);
        ctx.globalAlpha = (1 - lit) * shade;
        ctx.fillStyle = ink;
        ctx.fill(bp);
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.clip(bp);
        ctx.lineWidth = 3;
        ctx.strokeStyle = mix(light, 0.1);
        ctx.stroke(bp);
        ctx.restore();
        ctx.lineWidth = 1;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = mix(ink, seam);
        ctx.stroke(bp);
      }

      const gradR = Math.max(1, geom.rho + Math.min(w, h) * 0.55);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, gradR);
      grad.addColorStop(0, mix(ink, dark ? 0.68 : 0.22));
      grad.addColorStop(1, mix(ink, 0));
      ctx.fillStyle = grad;
      ctx.fill(mask, 'evenodd');

      ctx.lineWidth = 1.5;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = mix(light, dark ? 0.35 : 0.9);
      ctx.stroke(holePath(cx, cy, geom.rho, geom.turn));
    };

    const tick = (ts) => {
      const dt = Math.min(0.032, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      if (reduced.matches) {
        const diff = target - progress;
        progress += Math.sign(diff) * Math.min(Math.abs(diff), dt / 0.25);
      } else {
        velocity += (110 * (target - progress) - 21 * velocity) * dt;
        progress += velocity * dt;
        if ((target === 1 && progress >= 1) || (target === 0 && progress <= 0)) {
          progress = target;
          velocity = 0;
        }
      }
      render();
      if (Math.abs(target - progress) > 5e-4 || Math.abs(velocity) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        progress = target;
        velocity = 0;
        rafId = 0;
        render();
      }
    };

    const setOpen = (open) => {
      target = open ? 1 : 0;
      root.classList.toggle('is-open', open);
      root.setAttribute('aria-expanded', String(open));
      if (!rafId) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = root.clientWidth;
      h = root.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      render();
    };

    // Click while closed opens the aperture lens; click while open follows the career link
    root.addEventListener('click', (e) => {
      if (target === 0 || progress < 0.75) {
        e.preventDefault();
        setOpen(true);
      }
    });

    // Clicking outside or pressing Escape closes the lens again
    document.addEventListener('pointerdown', (e) => {
      if (target === 1 && !root.contains(e.target)) {
        setOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && target === 1) {
        setOpen(false);
      }
    });

    readPalette();
    new ResizeObserver(resize).observe(root);
    new MutationObserver(() => {
      readPalette();
      render();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    resize();
  });
})();
