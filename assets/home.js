// Home page only.
// 1) "Not about one president": line the White House photo up so its flag flies just above the phone,
//    and keep the words clear of the phone. The phone is never cropped.
// 2) Live demo: a sample user taps through the app (Home -> About you -> grade three orders -> post to X), then loops.
(function () {
  /* ---------- 1. Flag above the phone ---------- */
  var every = document.querySelector('.every');
  if (every) {
    var bg = every.querySelector('.every-bg'), phone = every.querySelector('.every-phone'), main = every.querySelector('.every-main');
    var FLAG_X = 0.752, FLAG_BOTTOM = 0.325, IW = 2688, IH = 1520; // flag position in the photo (fractions)
    var mobile = window.matchMedia('(max-width: 700px)');
    var align = function () {
      if (mobile.matches) { bg.style.objectPosition = ''; phone.style.left = phone.style.top = phone.style.right = ''; main.style.maxWidth = ''; every.style.minHeight = ''; return; }
      every.style.minHeight = '';
      for (var i = 0; i < 4; i++) {
        var W = every.clientWidth, H = every.clientHeight, s = Math.max(W / IW, H / IH), iw = IW * s, ih = IH * s;
        var ox = (W - iw) * 0.72, oy = (H - ih) * 0.5;
        var fx = ox + FLAG_X * iw, fy = oy + FLAG_BOTTOM * ih;
        var pw = phone.offsetWidth, ph = phone.offsetHeight;
        var left = Math.min(W - pw - 24, Math.max(W * 0.5, fx - pw / 2));
        bg.style.objectPosition = ox + 'px ' + oy + 'px';
        phone.style.right = 'auto';
        phone.style.left = left + 'px';
        phone.style.top = (fy + 18) + 'px';
        var wrapLeft = main.getBoundingClientRect().left - every.getBoundingClientRect().left;
        main.style.maxWidth = Math.max(320, left - 48 - wrapLeft) + 'px';
        var need = fy + 18 + ph + 56;
        if (need > H + 1) every.style.minHeight = Math.ceil(need) + 'px'; else break;
      }
    };
    var queued = false;
    var schedule = function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; align(); }); } };
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    phone.querySelector('img').addEventListener('load', schedule);
    if (mobile.addEventListener) mobile.addEventListener('change', schedule);
    align();
  }

  /* ---------- 2. Live demo ---------- */
  var demo = document.getElementById('demo');
  if (!demo) return;
  var screen = demo.querySelector('.demo-screen'), dot = demo.querySelector('.demo-dot');
  var screens = demo.querySelectorAll('.ds'), steps = demo.querySelectorAll('.demo-steps li');
  var toggle = demo.querySelector('.demo-toggle');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = reduce, visible = false;

  function setPaused(p) {
    paused = p;
    toggle.setAttribute('aria-pressed', p ? 'true' : 'false');
    toggle.querySelector('.txt').textContent = p ? 'Play demo' : 'Pause demo';
  }
  setPaused(paused);
  toggle.addEventListener('click', function () { setPaused(!paused); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: 0.25 }).observe(demo);
  } else { visible = true; }

  // A wait that stands still while the demo is paused or scrolled out of view.
  function wait(ms) {
    return new Promise(function (resolve) {
      var last = performance.now();
      (function tick(now) {
        if (!paused && visible && !document.hidden) ms -= now - last;
        last = now;
        if (ms <= 0) resolve(); else requestAnimationFrame(tick);
      })(last);
    });
  }
  var q = function (sel) { return demo.querySelector(sel); };
  function show(i, step) {
    for (var k = 0; k < screens.length; k++) screens[k].classList.toggle('is-on', k === i);
    for (var j = 0; j < steps.length; j++) steps[j].classList.toggle('is-on', j === step);
  }
  function tap(name) {
    var el = q('[data-t="' + name + '"]');
    var r = el.getBoundingClientRect(), sr = screen.getBoundingClientRect(), k = sr.width / 300;
    dot.style.left = ((r.left + r.width / 2 - sr.left) / k) + 'px';
    dot.style.top = ((r.top + r.height / 2 - sr.top) / k) + 'px';
    dot.classList.add('is-on');
    return wait(reduce ? 50 : 650).then(function () {
      dot.classList.add('is-down');
      return wait(170);
    }).then(function () {
      dot.classList.remove('is-down');
      return el;
    });
  }
  function reset() {
    demo.querySelectorAll('.is-set, .is-ready, .is-done').forEach(function (el) { el.classList.remove('is-set', 'is-ready', 'is-done'); });
    demo.querySelectorAll('.ab-field').forEach(function (el) { el.textContent = el.getAttribute('data-default'); });
  }
  demo.querySelectorAll('.ab-field').forEach(function (el) { el.setAttribute('data-default', el.textContent); });
  function pick(el) { el.classList.add('is-set'); if (el.hasAttribute('data-v')) el.textContent = el.getAttribute('data-v'); }

  async function run() {
    while (true) {
      reset(); show(0, 0);
      await wait(2200);
      await tap('start');
      await wait(250); show(1, 1); dot.classList.remove('is-on');
      await wait(1400);
      pick(await tap('party')); await wait(700);
      pick(await tap('age')); await wait(700);
      pick(await tap('eth')); await wait(700);
      pick(await tap('emp'));
      q('.ab-continue').classList.add('is-ready'); await wait(900);
      await tap('continue');
      await wait(250); show(2, 2); dot.classList.remove('is-on');
      await wait(1600);
      pick(await tap('g1')); await wait(900);
      pick(await tap('g2')); await wait(900);
      pick(await tap('g3')); await wait(1400);
      show(3, 3); dot.classList.remove('is-on');
      await wait(2600);
      await tap('share');
      await wait(250); show(4, 3); dot.classList.remove('is-on');
      await wait(3200);
      (await tap('post')).classList.add('is-done');
      await wait(500); q('.sh-btn').classList.add('is-done'); show(3, 3); dot.classList.remove('is-on');
      await wait(3000);
    }
  }
  run();
})();
