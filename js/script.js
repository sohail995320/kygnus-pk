// Kygnus Private Limited — hero slider
document.addEventListener('DOMContentLoaded', function () {
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');
  if (!slides.length) return;
  var current = 0, timer = null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, j) { s.classList.toggle('active', j === current); });
    dots.forEach(function (d, j) {
      d.classList.toggle('active', j === current);
      d.setAttribute('aria-current', j === current ? 'true' : 'false');
    });
  }
  function start() { if (!reduced && !timer) timer = setInterval(function () { show(current + 1); }, 4500); }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }
  dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); restart(); }); });
  var wrapper = document.querySelector('.slider-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stop);
    wrapper.addEventListener('mouseleave', start);
    wrapper.addEventListener('focusin', stop);
    wrapper.addEventListener('focusout', start);
  }
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  show(0); start();
});
