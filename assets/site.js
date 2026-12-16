// Shared header behaviour on every page:
// 1) the term clock: days left until the next Inauguration Day (Jan 20 every 4 years, noon ET = 17:00 UTC);
// 2) the centred seal shrinks into the bar once the page is scrolled (adds .is-scrolled to <html>).
(function () {
  var el = document.querySelector('[data-term-days]');
  if (el) {
    var now = Date.now(), y = new Date(now).getUTCFullYear();
    while (true) {
      if ((y - 2025) % 4 === 0 && Date.UTC(y, 0, 20, 17) > now) break;
      y++;
    }
    el.textContent = Math.ceil((Date.UTC(y, 0, 20, 17) - now) / 864e5).toLocaleString('en-US');
  }
  var root = document.documentElement, queued = false;
  function update() { queued = false; root.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
