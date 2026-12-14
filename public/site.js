// Reveal-on-scroll. Kept as an external file so the strict Content-Security-Policy
// (script-src 'self') allows it. "?static" in the URL shows everything at once.
(function () {
  var html = document.documentElement;
  html.classList.add(location.search.indexOf('static') > -1 ? 'static' : 'js');
  if (!('IntersectionObserver' in window)) { html.classList.replace('js', 'static'); return; }
  document.addEventListener('DOMContentLoaded', function () {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  });
})();
