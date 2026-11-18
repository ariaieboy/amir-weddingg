(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------ reveals ------------------------------- */

  var items = document.querySelectorAll('[data-reveal]');

  function reveal() {
    var limit = window.innerHeight * 0.94;
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < limit) {
        el.classList.add('is-in');
      }
    }
  }

  if (reduce) {
    for (var k = 0; k < items.length; k++) items[k].classList.add('is-in');
  }

  /* --------------------- scroll progress + timeline rail ----------------- */

  var nav = document.querySelector('.nav');
  var bar = document.querySelector('[data-progress]');
  var rail = document.querySelector('[data-rail]');
  var timeline = document.querySelector('[data-timeline]');
  var queued = false;

  function frame() {
    queued = false;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    if (!reduce) reveal();

    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    if (nav) nav.classList.toggle('is-stuck', y > 16);

    if (rail && timeline) {
      var box = timeline.getBoundingClientRect();
      var p = (window.innerHeight * 0.78 - box.top) / Math.max(box.height, 1);
      rail.style.height = (Math.max(0, Math.min(p, 1)) * 100) + '%';
    }
  }

  function requestFrame() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(frame);
    }
  }

  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);
  frame();

  /* ------------------------------ countdown ----------------------------- */

  var count = document.querySelector('[data-countdown]');
  if (count) {
    var target = Date.UTC(2026, 11, 11, 13, 30, 0); // 20 Azar 1405, 17:00 Tehran
    var daysEl = count.querySelector('[data-days]');
    var hoursEl = count.querySelector('[data-hours]');
    var minutesEl = count.querySelector('[data-minutes]');
    var secondsEl = count.querySelector('[data-seconds]');
    var note = document.querySelector('[data-count-note]');
    var sr = document.querySelector('[data-count-sr]');
    var lastDay = null;

    var fa = function (num) {
      return String(num).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[+d]; });
    };
    var pad = function (num) { return (num < 10 ? '۰' : '') + fa(num); };

    var set = function (el, value) {
      if (!el || el.textContent === value) return;
      el.textContent = value;
      if (!reduce) {
        el.classList.remove('tick');
        void el.offsetWidth;
        el.classList.add('tick');
      }
    };

    var tick = function () {
      var diff = Math.max(0, target - Date.now());
      var secs = Math.floor(diff / 1000);
      var mins = Math.floor(secs / 60);
      var hours = Math.floor(mins / 60);
      var days = Math.floor(hours / 24);

      set(daysEl, pad(days));
      set(hoursEl, pad(hours % 24));
      set(minutesEl, pad(mins % 60));
      set(secondsEl, pad(secs % 60));

      if (note && diff <= 0 && !note.dataset.done) {
        note.dataset.done = '1';
        note.textContent = 'امشب همان شب است — خوشحالیم که کنارِ مایید.';
      }

      if (sr && days !== lastDay) {
        lastDay = days;
        sr.textContent = days > 0
          ? fa(days) + ' روز تا مراسم باقی مانده است.'
          : 'امشب مراسم است.';
      }
    };

    tick();
    window.setInterval(tick, 1000);
  }

  /* --------------------------- pointer spotlight ------------------------ */

  var panel = document.querySelector('[data-glow]');
  if (panel && window.matchMedia('(pointer: fine)').matches) {
    panel.addEventListener('pointermove', function (event) {
      var rect = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width * 100) + '%');
      panel.style.setProperty('--my', ((event.clientY - rect.top) / rect.height * 100) + '%');
    });
  }

  /* ------------------------------ orb drift ----------------------------- */

  var orb = document.querySelector('.orb');
  var hero = document.querySelector('.hero');
  if (orb && hero && !reduce && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', function (event) {
      var x = (event.clientX / window.innerWidth - 0.5) * 34;
      var y = (event.clientY / window.innerHeight - 0.5) * 26;
      orb.style.transform =
        'translate(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px))';
    });
  }
})();
