/* ==========================================================================
   design-9 — «کاغذ و مهر»
   Scroll-snap deck, sealed cover, reveals, petals.
   ========================================================================== */

(() => {
  'use strict';

  const body = document.body;
  const deck = document.querySelector('[data-deck]');
  if (!deck) return;

  const pages = Array.from(deck.querySelectorAll('[data-page]'));
  const counter = document.querySelector('[data-counter]');
  const pagerButtons = Array.from(document.querySelectorAll('.pager [data-goto]'));
  const seal = document.querySelector('[data-open]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const faNumber = (value) =>
    String(value).padStart(2, '0').replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);

  let current = 0;
  let locked = true;
  let opening = false;

  body.classList.add('anim');
  deck.classList.add('is-locked');

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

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

    // Reveal each page the first time it is reached, then keep it visible.
    pages[next].classList.add('is-live');

    if (counter) counter.textContent = `${faNumber(next + 1)} / ${faNumber(pages.length)}`;

    pagerButtons.forEach((button, i) => {
      if (i === next) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });

    body.dataset.tone = pages[next].dataset.tone || 'dark';

    if (!body.classList.contains('is-open')) {
      body.classList.toggle('at-cover', next === 0);
    }
  }

  function openInvite() {
    if (opening) return;

    opening = true;
    body.classList.add('is-opening', 'is-open');
    body.classList.remove('at-cover');

    if (locked) {
      deck.classList.remove('is-locked');
      locked = false;
    }

    if (seal) seal.blur();

    // Let the wax seal break and the flap swing open, then move on.
    window.setTimeout(() => goTo(1), reduceMotion ? 30 : 780);
    window.setTimeout(() => {
      body.classList.remove('is-opening');
      opening = false;
    }, reduceMotion ? 140 : 1850);
  }

  /* ------------------------------ navigation ----------------------------- */

  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-open]');
    if (opener) {
      event.preventDefault();
      openInvite();
      return;
    }

    const jump = event.target.closest('[data-goto]');
    if (jump) {
      event.preventDefault();
      if (locked) return;
      goTo(Number(jump.dataset.goto));
    }
  });

  deck.addEventListener('keydown', (event) => {
    if (locked) return;
    const key = event.key;

    if (key === 'ArrowDown' || key === 'PageDown') {
      event.preventDefault();
      goTo(current + 1);
    } else if (key === 'ArrowUp' || key === 'PageUp') {
      event.preventDefault();
      goTo(current - 1);
    } else if (key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (key === 'End') {
      event.preventDefault();
      goTo(pages.length - 1);
    }
  });

  /* ------------------------------- tracking ------------------------------ */

  let frame = 0;
  deck.addEventListener('scroll', () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const step = pageStep();
      if (step <= 0) return;
      setCurrent(Math.round(deck.scrollTop / step));
    });
  }, { passive: true });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (locked) return;
      goTo(current, 'auto');
    }, 180);
  });

  /* -------------------------------- petals ------------------------------- */

  const petalLayer = document.querySelector('[data-petals]');
  if (petalLayer && !reduceMotion) {
    const count = window.innerWidth < 430 ? 10 : 15;

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.setProperty('--x', `${(Math.random() * 100).toFixed(2)}vw`);
      petal.style.setProperty('--s', `${(5 + Math.random() * 7).toFixed(1)}px`);
      petal.style.setProperty('--dur', `${(12 + Math.random() * 11).toFixed(1)}s`);
      petal.style.setProperty('--delay', `${(-Math.random() * 22).toFixed(1)}s`);
      petal.style.setProperty('--drift', `${(Math.random() * 160 - 80).toFixed(0)}px`);
      petal.style.setProperty('--rot', `${(180 + Math.random() * 540).toFixed(0)}deg`);
      petalLayer.appendChild(petal);
    }
  }

  /* -------------------------------- start -------------------------------- */

  deck.scrollTop = 0;
  setCurrent(0, true);
})();
