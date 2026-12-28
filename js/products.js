// Kygnus Private Limited — product filter
function filterProducts(btn, category) {
  document.querySelectorAll('.category-btn').forEach(function (b) {
    var on = b === btn;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  document.querySelectorAll('.product-item').forEach(function (p) {
    var show = category === 'all' || p.dataset.category === category;
    p.style.display = show ? 'grid' : 'none';
    if (show) p.classList.add('in');
  });
}
