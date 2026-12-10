/* ==========================================================================
   design-8 — «مهر و گل»
   Scroll-snap deck, sealed cover, reveals, petals (realistic physics).
   ========================================================================== */

(() => {
  'use strict';

  const body = document.body;
  const deck = document.querySelector('[data-deck]');
  if (!deck) return;

  const pages       = Array.from(deck.querySelectorAll('[data-page]'));
  const counter     = document.querySelector('[data-counter]');
  const pagerBtns   = Array.from(document.querySelectorAll('.pager [data-goto]'));
  const seal        = document.querySelector('[data-open]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const FA = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  const fa = v => String(v).padStart(2,'0').replace(/\d/g, d => FA[+d]);

  let current = 0;
  let locked  = true;
  let opening = false;

  body.classList.add('anim');
  deck.classList.add('is-locked');

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ─── scroll helpers ─────────────────────────────────────────────────── */

  const pageStep = () => {
    const step = pages.length > 1 ? pages[1].offsetTop - pages[0].offsetTop : 0;
    return step > 0 ? step : deck.clientHeight;
  };

  function goTo(index, behavior) {
    const target = Math.max(0, Math.min(pages.length - 1, index));
    const top = pages[target].offsetTop;
    if (behavior === 'auto' || reduceMotion) deck.scrollTop = top;
    else deck.scrollTo({ top, behavior: 'smooth' });
  }

  function setCurrent(index, force) {
    const next = Math.max(0, Math.min(pages.length - 1, index));
    if (!force && next === current) return;
    current = next;

    // reveal page on first arrival, keep visible after
    pages[next].classList.add('is-live');

    if (counter) counter.textContent = `${fa(next + 1)} / ${fa(pages.length)}`;

    // update body tone for chrome contrast
    const tone = pages[next].dataset.tone || 'light';
    body.dataset.tone = tone;
    body.classList.toggle('at-cover', next === 0);

    // pager dots
    pagerBtns.forEach((btn, i) => {
      btn.setAttribute('aria-current', String(i === next));
    });
  }

  /* ─── background music ────────────────────────────────────────────────── */

  const music = document.querySelector('[data-music]');
  const musicToggle = document.querySelector('[data-music-toggle]');
  const MUSIC_VOLUME = 0.5; /* standard background level — not loud, not faint */

  function refreshMusicBtn() {
    if (!music || !musicToggle) return;
    const muted = music.muted || music.paused;
    musicToggle.classList.toggle('is-muted', muted);
    musicToggle.setAttribute('aria-pressed', String(muted));
    musicToggle.setAttribute('aria-label', muted ? 'پخش موسیقی' : 'قطع موسیقی');
  }

  function startMusic() {
    if (!music) return;
    music.volume = MUSIC_VOLUME;
    music.muted = false;
    const played = music.play();
    if (played && played.catch) played.catch(() => {}); /* needs a user gesture — the seal tap */
    refreshMusicBtn();
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      if (!music) return;
      if (music.paused) startMusic();
      else {
        music.muted = !music.muted;
        refreshMusicBtn();
      }
    });
  }

  if (music) {
    music.volume = MUSIC_VOLUME;
    music.addEventListener('play', refreshMusicBtn);
    music.addEventListener('pause', refreshMusicBtn);
    music.addEventListener('volumechange', refreshMusicBtn);
    refreshMusicBtn();
  }

  /* ─── open cover ──────────────────────────────────────────────────────── */

  function openCover() {
    if (opening || !locked) return;
    opening = true;

    const wrapper = document.querySelector('.envelope');
    if (!wrapper) return;

    /* Stage 1 — seal cracks off (0ms, 300ms duration) */
    wrapper.classList.add('is-breaking');

    /* Stage 2 — flap folds open (320ms, 800ms duration) */
    setTimeout(() => {
      wrapper.classList.remove('is-breaking');
      wrapper.classList.add('is-opening');
    }, 320);

    /* Stage 3 — card rises out (1150ms, 850ms duration) */
    setTimeout(() => {
      wrapper.classList.add('is-rising');
    }, 1150);

    /* Stage 4 — settle into the opened state + ivory overlay for the scroll
       to page 2. The opened envelope stays on the cover page afterwards. */
    setTimeout(() => {
      wrapper.classList.remove('is-rising');
      wrapper.classList.add('is-open');
      body.classList.add('is-opened');

      /* create a fixed ivory overlay that fades in over everything */
      const overlay = document.createElement('div');
      overlay.className = 'envelope-overlay';
      document.body.appendChild(overlay);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.add('is-visible');
        });
      });
    }, 2050);

    /* Navigate to page 2 after overlay covers the screen (2600ms) */
    setTimeout(() => {
      locked = false;
      deck.classList.remove('is-locked');

      const pager = document.querySelector('.pager');
      if (pager) pager.classList.add('is-visible');

      goTo(1, 'auto');
      setCurrent(1, true);

      /* remove the overlay after page 2 has faded in */
      setTimeout(() => {
        const ov = document.querySelector('.envelope-overlay');
        if (ov) {
          ov.classList.remove('is-visible');
          setTimeout(() => ov.remove(), 400);
        }
      }, 600);
    }, 2600);
  }

  if (seal) {
    seal.addEventListener('click', e => {
      e.preventDefault();
      startMusic();
      openCover();
    });
    seal.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startMusic(); openCover(); }
    });
  }

  /* ─── pager & keyboard ────────────────────────────────────────────────── */

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-goto]');
    if (!btn) return;
    e.preventDefault();
    if (locked) return;
    goTo(Number(btn.dataset.goto));
  });

  deck.addEventListener('keydown', e => {
    if (locked) return;
    if      (e.key === 'ArrowDown'  || e.key === 'PageDown') { e.preventDefault(); goTo(current + 1); }
    else if (e.key === 'ArrowUp'    || e.key === 'PageUp')   { e.preventDefault(); goTo(current - 1); }
    else if (e.key === 'Home')                               { e.preventDefault(); goTo(0); }
    else if (e.key === 'End')                                { e.preventDefault(); goTo(pages.length - 1); }
  });

  /* ─── scroll tracking ─────────────────────────────────────────────────── */

  let raf = 0;
  deck.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const step = pageStep();
      if (step > 0) setCurrent(Math.round(deck.scrollTop / step));
    });
  }, { passive: true });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!locked) goTo(current, 'auto');
    }, 180);
  });

  /* initial state */
  setCurrent(0, true);

  /* ─── petals ──────────────────────────────────────────────────────────── */

  const petalLayer = document.querySelector('[data-petals]');
  if (petalLayer && !reduceMotion) {
    const count = window.innerWidth < 430 ? 14 : 22;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'petal';

      const size  = (8 + Math.random() * 11).toFixed(1);   // 8–19 px
      const dur   = (14 + Math.random() * 14).toFixed(1);  // 14–28 s
      const delay = (-(Math.random() * 26)).toFixed(1);     // stagger: start mid-fall
      const x     = (Math.random() * 105 - 2).toFixed(1);  // -2 – 103 vw
      const rot   = (Math.random() * 360).toFixed(0);       // initial rotation
      const spin  = ((Math.random() * 180 + 60) * (Math.random() < .5 ? 1 : -1)).toFixed(0); // ±60–240°
      const tilt  = (20 + Math.random() * 50).toFixed(0);  // 20–70° rotateX
      const flip  = (Math.random() * 40 - 20).toFixed(0);  // ±20° rotateY
      const sway  = (12 + Math.random() * 28).toFixed(0);  // lateral sway 12–40 px

      p.style.cssText = [
        `--s:${size}px`,
        `--dur:${dur}s`,
        `--delay:${delay}s`,
        `--x:${x}vw`,
        `--rot:${rot}deg`,
        `--spin:${spin}deg`,
        `--tilt:${tilt}deg`,
        `--flip:${flip}deg`,
        `--sway:${sway}px`,
      ].join(';');

      petalLayer.appendChild(p);
    }
  }

  /* ─── countdown ───────────────────────────────────────────────────────── */

  const countEl = document.querySelector('[data-countdown]');
  if (countEl) {
    const target = new Date('2026-12-31T18:00:00+03:30').getTime();
    const parts = {
      d: countEl.querySelector('[data-count="d"]'),
      h: countEl.querySelector('[data-count="h"]'),
      m: countEl.querySelector('[data-count="m"]'),
      s: countEl.querySelector('[data-count="s"]'),
    };
    const done = countEl.querySelector('.countdown__done');
    let timer = 0;

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        countEl.classList.add('is-ended');
        if (done) done.hidden = false;
        if (timer) clearInterval(timer);
        return;
      }

      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000)  / 60000);
      const s = Math.floor((diff % 60000)     / 1000);

      if (parts.d) parts.d.textContent = fa(d);
      if (parts.h) parts.h.textContent = fa(h);
      if (parts.m) parts.m.textContent = fa(m);
      if (parts.s) parts.s.textContent = fa(s);
    }

    tick();
    timer = setInterval(tick, 1000);
  }

})();
