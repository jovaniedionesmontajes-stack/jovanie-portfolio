(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* Contact rows: a row appears once its value is filled in. messenger/telegram = username, others = digits with country code */
  var CHAT = { messenger: 'jhong.diones123', telegram: 'jongdionesmontajes', whatsapp: '', viber: '639361917059', phone: '639911285139' };
  var local = function (n) { return '0' + n.slice(2, 5) + ' ' + n.slice(5, 8) + ' ' + n.slice(8); };
  var ARROW = '<svg class="i" aria-hidden="true"><use href="#i-arrow"/></svg>';
  function row(href, icon, title, sub, ext) {
    return '<a class="chat-row" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span class="chat-ico"><svg class="i big" aria-hidden="true"><use href="#' + icon + '"/></svg></span><span class="chat-txt"><b>' + title + '</b><span>' + sub + '</span></span>' + ARROW + '</a>';
  }
  var rowsHTML = '';
  if (CHAT.messenger) rowsHTML += row('https://m.me/' + CHAT.messenger, 'i-chat', 'Messenger', 'Opens a chat with me', true);
  if (CHAT.telegram) rowsHTML += row('https://t.me/' + CHAT.telegram, 'i-send', 'Telegram', '@' + CHAT.telegram, true);
  if (CHAT.whatsapp) rowsHTML += row('https://wa.me/' + CHAT.whatsapp, 'i-chat', 'WhatsApp', local(CHAT.whatsapp), true);
  if (CHAT.viber) rowsHTML += row('viber://chat?number=%2B' + CHAT.viber, 'i-viber', 'Viber', 'Number ' + local(CHAT.viber), false);
  if (CHAT.phone) rowsHTML += row('tel:+' + CHAT.phone, 'i-phone', 'Call or text', local(CHAT.phone), false);
  // Email is assembled here so it is not sitting in the page HTML for bots to collect.
  var mailTo = ['jovanie', 'diones', 'montajes'].join('') + '@' + 'gmail' + '.com';
  var mailBody = 'Hi Jovanie,\n\nMy name:\nMy business:\nWhat I need:\nMy deadline (if any):\nPhone or other contact:\n';
  rowsHTML += row('https://mail.google.com/mail/?view=cm&fs=1&to=' + mailTo + '&su=' + encodeURIComponent('Project inquiry') + '&body=' + encodeURIComponent(mailBody), 'i-mail', 'Email', 'Opens Gmail with my address filled in', true);
  $$('[data-chat-list]').forEach(function (el) { el.innerHTML = rowsHTML; });

  /* Theme toggle (preference saved in localStorage) */
  var tt = $('#theme-toggle');
  function paintTheme() {
    var dark = root.dataset.theme === 'dark';
    if (tt) { tt.setAttribute('aria-pressed', String(dark)); tt.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); }
    var m = $('meta[name=theme-color]'); if (m) m.content = dark ? '#0f1a15' : '#f6f1e7';
  }
  paintTheme();
  if (tt) tt.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    paintTheme();
  });

  /* Mobile menu */
  var toggle = $('.menu-toggle'), nav = $('#nav');
  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  }

  /* Nav highlight */
  var links = {};
  if (nav) $$('a[href^="#"]', nav).forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'services', 'work', 'process', 'about'].forEach(function (id) { var s = doc.getElementById(id); if (s) spy.observe(s); });
  }

  /* Process line fills as you scroll past it */
  var steps = $('#steps'), ticking = false;
  function onScroll() { ticking = false; if (!steps) return; var r = steps.getBoundingClientRect(), p = (window.innerHeight * .6 - r.top) / r.height; steps.style.setProperty('--prog', Math.max(0, Math.min(1, p))); steps.querySelectorAll('li').forEach(function (li) { li.classList.toggle('in', li.getBoundingClientRect().top < window.innerHeight * .65); }); }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Project filter */
  var fbtns = $$('.filters button');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      fbtns.forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      $$('[data-cat]').forEach(function (p) { p.hidden = b.dataset.filter !== 'all' && p.dataset.cat !== b.dataset.filter; });
    });
  });

  /* Screenshot gallery + lightbox */
  var shotImg = $('#shot-img'), shotCap = $('#shot-cap'), main = $('#shot-open');
  var tabs = $$('.shot-tabs button'), idx = 0;
  function showShot(i) {
    if (!tabs.length || !shotImg) return;
    idx = (i + tabs.length) % tabs.length;
    var t = tabs[idx];
    tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
    if (shotCap) shotCap.textContent = t.dataset.cap;
    var mine = ++shotToken, src = t.dataset.src;
    function apply() {
      if (mine !== shotToken) return; /* a newer click won */
      shotImg.src = src; shotImg.width = t.dataset.w; shotImg.height = t.dataset.h; shotImg.alt = t.dataset.alt;
      if (main) { main.classList.remove('swap'); void main.offsetWidth; main.classList.add('swap'); }
    }
    /* only swap once the new picture is fully loaded, so the old one never lingers under the wrong tab */
    var pre = new Image(); pre.onload = apply; pre.onerror = apply; pre.src = src;
    if (pre.complete) apply();
  }
  var shotToken = 0;
  /* warm the cache so tab clicks feel instant */
  function preloadShots() { tabs.forEach(function (t) { var im = new Image(); im.src = t.dataset.src; }); }
  if ('requestIdleCallback' in window) requestIdleCallback(preloadShots); else setTimeout(preloadShots, 1500);
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { showShot(i); }); });

  var lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lastFocus = null;
  function paintLb() { var t = tabs[idx]; lbImg.src = t.dataset.src; lbImg.alt = t.dataset.alt; lbCap.textContent = t.dataset.cap + ' (' + (idx + 1) + ' of ' + tabs.length + ')'; }
  if (lb && lbImg && main && tabs.length && typeof lb.showModal === 'function') {
    main.addEventListener('click', function () { lastFocus = main; paintLb(); lb.showModal(); $('#lb-close').focus(); });
    $('#lb-close').addEventListener('click', function () { lb.close(); });
    $('#lb-prev').addEventListener('click', function () { showShot(idx - 1); paintLb(); });
    $('#lb-next').addEventListener('click', function () { showShot(idx + 1); paintLb(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { showShot(idx - 1); paintLb(); }
      if (e.key === 'ArrowRight') { showShot(idx + 1); paintLb(); }
    });
    lb.addEventListener('close', function () { if (lastFocus) lastFocus.focus(); }); /* Escape is handled natively by <dialog> */
  } else if (main) { main.style.cursor = 'default'; main.disabled = true; }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();

/* Hanging ID badge: calm pendulum, hover nudge + drag */
(function () {
  var stage = document.getElementById('idStage'), card = document.getElementById('idCard');
  if (!stage || !card) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CW = 240, L0 = 150, MAXA = 0.45, MAXW = 1.2;
  var th = reduce ? 0 : 0.12, w = 0, ph = 0, pw = 0, L = L0, Lv = 0, drag = false, last = null, run = false;
  var s1 = document.getElementById('idS1'), s2 = document.getElementById('idS2');
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function draw(cx, cy) {
    var px = stage.clientWidth / 2;
    var T = innerWidth <= 980 ? 0 : -300, my = (T + cy) / 2 + 10; // straps run up under the header
    s1.setAttribute('d', 'M' + (px - 52) + ',' + T + ' Q' + ((px - 52 + cx - 6) / 2 - 4) + ',' + my + ' ' + (cx - 6) + ',' + cy);
    s2.setAttribute('d', 'M' + (px + 52) + ',' + T + ' Q' + ((px + 52 + cx + 6) / 2 + 4) + ',' + my + ' ' + (cx + 6) + ',' + cy);
    s1.setAttribute('stroke', '#f0a31b'); s2.setAttribute('stroke', '#f0a31b');
  }
  function render() {
    var px = stage.clientWidth / 2, cx = px + L * Math.sin(th), cy = -6 + L * Math.cos(th);
    card.style.transform = 'translate(' + (cx - CW / 2) + 'px,' + cy + 'px) rotate(' + ph + 'rad)';
    card.style.setProperty('--sx', (50 + clamp(ph * 80, -60, 60)) + '%');
    card.style.setProperty('--sy', (30 + Math.abs(ph) * 30) + '%');
    draw(cx, cy + 14);
  }
  function step() {
    var dt = 1 / 60;
    if (!drag) {
      w += (-14 * Math.sin(th) - 2.2 * w) * dt; w = clamp(w, -MAXW, MAXW); th = clamp(th + w * dt, -MAXA, MAXA);
      Lv += ((L0 - L) * 120 - 10 * Lv) * dt; L += Lv * dt;
    }
    pw += (-40 * (ph - th) - 6 * pw) * dt; ph += pw * dt;
    render();
    if (!drag && Math.abs(w) < 0.004 && Math.abs(th) < 0.002 && Math.abs(pw) < 0.004 && Math.abs(ph) < 0.002 && Math.abs(L - L0) < 0.05) { th = ph = w = pw = 0; L = L0; render(); run = false; return; }
    requestAnimationFrame(step);
  }
  function kick() { if (!run && !reduce) { run = true; requestAnimationFrame(step); } }
  function pos(e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  stage.addEventListener('pointermove', function (e) {
    if (drag) {
      var m = pos(e), dx = m.x - stage.clientWidth / 2, dy = Math.max(40, m.y + 6);
      var nt = clamp(Math.atan2(dx, dy), -0.6, 0.6); w = clamp((nt - th) * 60, -MAXW * 2, MAXW * 2); th = nt;
      L = clamp(Math.hypot(dx, dy), L0 * 0.9, L0 * 1.25); Lv = 0; kick();
    } else if (last && e.pointerType === 'mouse' && !reduce) {
      var r = card.getBoundingClientRect();
      if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
        w = clamp(w + clamp(e.clientX - last.x, -25, 25) * 0.012, -MAXW, MAXW); kick();
      }
    }
    last = { x: e.clientX, y: e.clientY };
  });
  card.addEventListener('pointerdown', function (e) { if (reduce) return; drag = true; card.classList.add('drag'); stage.setPointerCapture(e.pointerId); last = { x: e.clientX, y: e.clientY }; kick(); });
  var up = function () { drag = false; card.classList.remove('drag'); kick(); };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  addEventListener('resize', render);
  render(); kick();
})();
