// Medora template scripts. All markup is static HTML; JS only adds behaviour.
(function () {
  var isDesktop = function () { return window.matchMedia('(min-width: 1024px)').matches; };

  /* ---------- Navbar dropdowns (hover on desktop via CSS, click/tap everywhere) ---------- */
  var groups = Array.prototype.slice.call(document.querySelectorAll('[data-dd-group]'));

  function closeAll(except) {
    groups.forEach(function (g) {
      if (g === except) return;
      g.setAttribute('data-open', 'false');
      var b = g.querySelector('[data-dd]');
      if (b) b.setAttribute('aria-expanded', 'false');
      if (!isDesktop()) g.querySelector('[data-dd-panel]').classList.add('hidden');
    });
  }

  groups.forEach(function (g) {
    var btn = g.querySelector('[data-dd]');
    var panel = g.querySelector('[data-dd-panel]');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = g.getAttribute('data-open') === 'true';
      closeAll(g);
      if (isDesktop()) {
        g.setAttribute('data-open', open ? 'false' : 'true');
      } else {
        panel.classList.toggle('hidden', open);
        g.setAttribute('data-open', open ? 'false' : 'true');
      }
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-dd-group]')) closeAll(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
  window.addEventListener('resize', function () {
    groups.forEach(function (g) {
      g.setAttribute('data-open', 'false');
      g.querySelector('[data-dd-panel]').classList.add('hidden');
    });
  });

  /* ---------- Swiper sliders ---------- */
  if (typeof Swiper !== 'undefined') {
    if (document.querySelector('.doctor-swiper')) {
      new Swiper('.doctor-swiper', {
        loop: true, spaceBetween: 24, slidesPerView: 1,
        autoplay: { delay: 3500, disableOnInteraction: false },
        pagination: { el: '.doctor-swiper .swiper-pagination', clickable: true },
        breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      });
    }
    if (document.querySelector('.testi-swiper')) {
      new Swiper('.testi-swiper', {
        loop: true, spaceBetween: 24, slidesPerView: 1,
        autoplay: { delay: 4500, disableOnInteraction: false },
        pagination: { el: '.testi-pagination', clickable: true },
        breakpoints: { 768: { slidesPerView: 2 } },
        navigation: { prevEl: '.testi-prev', nextEl: '.testi-next' },
      });
    }
  }

  /* ---------- Count-up numbers ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function setFinal(el) {
    var t = parseInt(el.getAttribute('data-count'), 10);
    el.textContent = t >= 1000 ? t / 1000 : t;
  }
  if (counters.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var end = target >= 1000 ? target / 1000 : target;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1400, 1);
          el.textContent = Math.floor(end * p);
          if (p < 1) requestAnimationFrame(step); else setFinal(el);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(setFinal);
  }

  /* ---------- BMI tool ---------- */
  var bmiBtn = document.getElementById('bmi-btn');
  if (bmiBtn) {
    bmiBtn.addEventListener('click', function () {
      var h = parseFloat(document.getElementById('bmi-h').value);
      var w = parseFloat(document.getElementById('bmi-w').value);
      var out = document.getElementById('bmi-result');
      if (!h || !w || h < 50 || w < 10) {
        out.textContent = 'Please enter a valid height and weight.';
        return;
      }
      var bmi = w / Math.pow(h / 100, 2);
      var label = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obesity range';
      out.textContent = 'Your BMI is ' + bmi.toFixed(1) + ' (' + label + '). Book a checkup for personal advice.';
    });
  }

  /* ---------- Header shadow + back-to-top ---------- */
  var topBtn = document.getElementById('back-to-top');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (topBtn) {
      topBtn.classList.toggle('hidden', y < 400);
      topBtn.classList.toggle('grid', y >= 400);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (topBtn) topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
