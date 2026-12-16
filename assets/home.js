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
  // A made-up sample user tours the app: Home -> About you -> Wire (Poll, News, Orders; graded cards drop off)
  // -> post to X -> Dash -> Record -> Profile -> Support -> back Home, on a loop.
  var demo = document.getElementById('demo');
  if (!demo) return;
  var screen = demo.querySelector('.demo-screen'), dot = demo.querySelector('.demo-dot');
  var tabbar = demo.querySelector('.demo-tabbar');
  var steps = demo.querySelectorAll('.demo-steps li');
  var toggle = demo.querySelector('.demo-toggle');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = reduce, visible = false;
  var q = function (sel) { return demo.querySelector(sel); };
  var qa = function (sel) { return Array.prototype.slice.call(demo.querySelectorAll(sel)); };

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

  // Receipt dates: today, yesterday, the day before.
  qa('[data-day]').forEach(function (el) {
    var d = new Date(Date.now() - (+el.getAttribute('data-day')) * 864e5);
    el.textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  });

  // A wait that stands still while paused, scrolled away or in a background tab.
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
  function show(name, step) {
    qa('.ds').forEach(function (el) { el.classList.toggle('is-on', el.classList.contains('ds-' + name)); });
    var cur = q('.ds-' + name), tab = cur.getAttribute('data-tabbar');
    tabbar.classList.toggle('is-on', !!tab);
    qa('.demo-tabbar .tb').forEach(function (el) { el.classList.toggle('is-on', el.getAttribute('data-tab') === tab); });
    if (step != null) steps.forEach(function (el, k) { el.classList.toggle('is-on', k === step); });
    dot.classList.remove('is-on');
  }
  var WIRE = { poll: ["This week's poll", '#a78bfa'], news: ["Today's stories", '#f59e0b'], orders: ['Executive orders', '#ef4444'] };
  function wireTab(t) {
    qa('.w-tabs span').forEach(function (el) { el.classList.toggle('is-on', el.getAttribute('data-wtab') === t); });
    qa('.w-panel').forEach(function (el) { el.classList.toggle('is-on', el.getAttribute('data-panel') === t); });
    var sub = q('.w-sub'); sub.textContent = WIRE[t][0]; sub.style.setProperty('--wc', WIRE[t][1]);
  }
  function moveDot(x, y) { dot.style.left = x + 'px'; dot.style.top = y + 'px'; dot.classList.add('is-on'); }
  function center(el) {
    var r = el.getBoundingClientRect(), sr = screen.getBoundingClientRect(), k = sr.width / 300;
    return [(r.left + r.width / 2 - sr.left) / k, (r.top + r.height / 2 - sr.top) / k];
  }
  async function tap(target) {
    var el = typeof target === 'string' ? q('[data-t="' + target + '"]') : target;
    var c = center(el); moveDot(c[0], c[1]);
    await wait(reduce ? 50 : 650);
    dot.classList.add('is-down'); await wait(170); dot.classList.remove('is-down');
    return el;
  }
  // Simulated swipe: the finger drags up while the list scrolls.
  async function swipe(scrollEl, px) {
    moveDot(150, 470); await wait(450);
    scrollEl.style.transform = 'translateY(-' + px + 'px)';
    moveDot(150, 300); await wait(950);
    dot.classList.remove('is-on');
  }
  async function grade(card, g, drop) {
    var btn = q('[data-card="' + card + '"] i[data-g="' + g + '"]');
    (await tap(btn)).classList.add('is-set');
    await wait(450);
    if (drop) {
      // Like the app: the graded card collapses and the rest move up.
      var el = btn.closest('.w-card');
      el.style.height = el.offsetHeight + 'px'; void el.offsetHeight;
      el.classList.add('is-gone');
      el.style.height = '0px'; el.style.marginBottom = '0px'; el.style.paddingTop = el.style.paddingBottom = '0px'; el.style.borderWidth = '0px';
      await wait(500);
    }
  }
  function reset() {
    qa('.is-set, .is-ready, .is-done, .is-gone').forEach(function (el) { el.classList.remove('is-set', 'is-ready', 'is-done', 'is-gone'); });
    qa('.w-card').forEach(function (el) { el.removeAttribute('style'); });
    qa('.w-scroll').forEach(function (el) { el.style.transform = ''; });
    qa('.ab-field').forEach(function (el) { el.textContent = el.getAttribute('data-default'); });
  }
  qa('.ab-field').forEach(function (el) { el.setAttribute('data-default', el.textContent); });
  function pick(el) { el.classList.add('is-set'); if (el.hasAttribute('data-v')) el.textContent = el.getAttribute('data-v'); }

  async function run() {
    while (true) {
      reset(); show('home', 0);
      await wait(2200);
      await tap('start'); await wait(200);
      // About you
      show('about', 1); await wait(1300);
      pick(await tap('party')); await wait(600);
      pick(await tap('age')); await wait(600);
      pick(await tap('eth')); await wait(600);
      pick(await tap('emp'));
      q('.ab-continue').classList.add('is-ready'); await wait(800);
      await tap('continue'); await wait(200);
      // Wire: the weekly poll first (where the app lands), then News, then Orders
      wireTab('poll'); show('wire', 2); await wait(1500);
      await grade('p1', 'B'); await wait(300);
      await grade('p2', 'C'); await wait(300);
      await swipe(q('[data-panel="poll"] .w-scroll'), 150); await wait(300);
      await grade('p3', 'B'); await wait(700);
      await tap('wt-news'); wireTab('news'); await wait(1200);
      await grade('n1', 'A', true); await wait(500);
      await grade('n2', 'C', true); await wait(700);
      await tap('wt-orders'); wireTab('orders'); await wait(1200);
      await grade('o1', 'B', true); await wait(500);
      await grade('o2', 'A', true); await wait(1200);
      // Post to X
      steps.forEach(function (el, k) { el.classList.toggle('is-on', k === 3); });
      await tap('share'); await wait(200);
      show('x', 3); await wait(3000);
      (await tap('post')).classList.add('is-done'); await wait(400);
      q('.sh-btn').classList.add('is-done'); show('wire', 3); await wait(2000);
      // Dash -> Record -> Profile -> Support -> Home
      await tap('tab-dash'); show('dash', 4); await wait(2800);
      await tap('dash-record'); show('record', 5); await wait(1600);
      await swipe(q('.ds-record .w-scroll'), 230); await wait(1500);
      await tap('tab-profile'); show('profile', 5); await wait(1600);
      await swipe(q('.ds-profile .w-scroll'), 150); await wait(1400);
      await tap('tab-support'); show('support', 6); await wait(3200);
      await tap('tab-home'); await wait(200);
    }
  }
  run();
})();
