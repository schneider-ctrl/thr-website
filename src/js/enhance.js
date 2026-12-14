/* Designverfeinerung: Lesefortschritt, Telefon-Leiste, Kennzahlen */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.getElementById('progress');
  var callbar = document.getElementById('callbar');
  var hero = document.querySelector('.hero');
  var ticking = false;

  function update() {
    var h = document.documentElement;
    if (bar) {
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    }
    if (callbar) {
      var grenze = hero ? hero.offsetHeight * 0.8 : 500;
      var amEnde = window.innerHeight + window.scrollY >= document.body.offsetHeight - 180;
      callbar.classList.toggle('is-visible', window.scrollY > grenze && !amEnde);
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();

  if (!reduced && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        obs.unobserve(entry.target);
        var el2 = entry.target;
        var text = el2.textContent.trim();
        var m = text.match(/^(\d+)/);
        if (!m) return;
        var ziel = parseInt(m[1], 10);
        var rest = text.slice(m[1].length);
        var dauer = 1300;
        var start = performance.now();
        (function tick(now) {
          var p = Math.min((now - start) / dauer, 1);
          el2.textContent = Math.round(ziel * (1 - Math.pow(1 - p, 3))) + rest;
          if (p < 1) requestAnimationFrame(tick);
        })(performance.now());
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-count]').forEach(function (el3) { obs.observe(el3); });
  }
})();
