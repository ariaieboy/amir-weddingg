(function () {
  /* ------------------------------- reveal ------------------------------- */
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || !items.length) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is-in');
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------ countdown ----------------------------- */
  // جمعه ۲۰ آذر ۱۴۰۵ — ساعت ۱۷:۰۰ به وقت تهران (UTC+3:30)
  var TARGET = Date.UTC(2026, 11, 11, 13, 30, 0);

  var out = {
    d: document.querySelector('[data-cd="d"]'),
    h: document.querySelector('[data-cd="h"]'),
    m: document.querySelector('[data-cd="m"]'),
    s: document.querySelector('[data-cd="s"]')
  };

  if (!out.d) return;

  var fa = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  function pad(n) {
    var s = String(n);
    if (s.length < 2) s = '0' + s;
    return s.replace(/\d/g, function (c) { return fa[+c]; });
  }

  function tick() {
    var left = TARGET - Date.now();
    if (left < 0) left = 0;

    var sec = Math.floor(left / 1000);
    var d = Math.floor(sec / 86400);
    var h = Math.floor((sec % 86400) / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;

    out.d.textContent = pad(d);
    out.h.textContent = pad(h);
    out.m.textContent = pad(m);
    out.s.textContent = pad(s);
  }

  tick();

  var timer = setInterval(function () {
    tick();
    if (TARGET - Date.now() < -1000) clearInterval(timer);
  }, 1000);
})();
