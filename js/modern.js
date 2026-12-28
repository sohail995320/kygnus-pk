// Kygnus Private Limited — modern animations (28 Dec 2026)
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveal
  var targets = document.querySelectorAll(
    '.card,.news-box,.faq-section,.about-section,.history-card,.feature-card,.product-item,.news-card,.info-box,.form-box,.page-title,.hero-slider'
  );
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = Math.min(i * 70, 280) + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Slider arrows (works with existing js/script.js dots/autoplay)
  var wrapper = document.querySelector('.slider-wrapper');
  var dots = document.querySelectorAll('.slider-dots .dot');
  if (wrapper && dots.length) {
    function current() {
      var idx = 0;
      dots.forEach(function (d, i) { if (d.classList.contains('active')) idx = i; });
      return idx;
    }
    function go(dir) {
      var next = (current() + dir + dots.length) % dots.length;
      dots[next].click();
    }
    [['slider-prev', '‹', -1, 'Previous banner'], ['slider-next', '›', 1, 'Next banner']].forEach(function (cfg) {
      var b = document.createElement('button');
      b.className = 'slider-arrow ' + cfg[0];
      b.textContent = cfg[1];
      b.setAttribute('aria-label', cfg[3]);
      b.addEventListener('click', function () { go(cfg[2]); });
      wrapper.appendChild(b);
    });
    // Touch swipe
    var startX = null;
    wrapper.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    wrapper.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });
  }

  // Back to top
  var top = document.createElement('button');
  top.className = 'back-top';
  top.textContent = '↑';
  top.setAttribute('aria-label', 'Back to top');
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
  document.body.appendChild(top);
  window.addEventListener('scroll', function () {
    top.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
})();
