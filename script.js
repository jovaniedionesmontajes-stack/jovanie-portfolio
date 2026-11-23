(function () {
  'use strict';
  var EMAIL = 'jovaniedionesmontajes@gmail.com';
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* Contact buttons: a channel appears once its value is filled in (phone is live) */
  var CHAT = { messenger: '', whatsapp: '', viber: '', phone: '639911285139' };
  var chatHTML = '';
  if (CHAT.messenger) chatHTML += '<a class="button small chat-btn" href="https://m.me/' + CHAT.messenger + '" target="_blank" rel="noopener noreferrer">Chat on Messenger</a>';
  if (CHAT.viber) chatHTML += '<a class="button small chat-btn" href="viber://chat?number=%2B' + CHAT.viber + '">Chat on Viber</a>';
  if (CHAT.whatsapp) chatHTML += '<a class="button small chat-btn" href="https://wa.me/' + CHAT.whatsapp + '?text=Hi%20Jovanie%2C%20I%20need%20a%20website." target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>';
  if (CHAT.phone) chatHTML += '<a class="button small chat-btn" href="tel:+' + CHAT.phone + '">Call / text 0' + CHAT.phone.slice(2, 5) + ' ' + CHAT.phone.slice(5, 8) + ' ' + CHAT.phone.slice(8) + '</a>';
  if (chatHTML) {
    $$('[data-chat]').forEach(function (el) { el.innerHTML = chatHTML; el.hidden = false; });
  }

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

  /* Copy email */
  var copyBtn = $('#copy-email'), status = $('#copy-status'), stT;
  function say(msg) { if (!status) return; status.textContent = msg; clearTimeout(stT); stT = setTimeout(function () { status.textContent = ''; }, 3500); }
  if (copyBtn) copyBtn.addEventListener('click', function () {
    function fallback() {
      var t = doc.createElement('textarea'); t.value = EMAIL; t.style.cssText = 'position:fixed;opacity:0'; doc.body.appendChild(t); t.select();
      try { doc.execCommand('copy'); say('Email copied.'); } catch (e) { say('Press and hold the email to copy it.'); }
      doc.body.removeChild(t);
    }
    var old = copyBtn.textContent;
    function ok() { say('Email copied.'); copyBtn.textContent = 'Copied'; setTimeout(function () { copyBtn.textContent = old; }, 2000); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(EMAIL).then(ok, fallback); else fallback();
  });

  /* Service cards pre-select the project type */
  var typeSel = $('#f-type');
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { if (typeSel) typeSel.value = a.dataset.pick; refresh(); }); });

  /* Contact form: validation, then opens email app (no backend) */
  var form = $('#contact-form'), gm = $('#gmail-fallback');
  function field(id) { return $('#' + id); }
  function compose() {
    var g = function (id) { var f = field(id); return f ? f.value.trim() : ''; };
    var body = 'Hi Jovanie,\n\nI need help with: ' + g('f-type') + '.\n\n' + g('f-msg') + '\n\nName: ' + g('f-name') + (g('f-biz') ? '\nBusiness: ' + g('f-biz') : '') + '\nReply to: ' + g('f-email');
    return { subject: 'Project inquiry: ' + g('f-type'), body: body };
  }
  function refresh() { if (!form || !gm) return; var m = compose(), u = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + EMAIL + '&su=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body); gm.href = u; var g2 = $('#gmail-link'); if (g2) g2.href = u; }
  function check(id, errId, test, msg) {
    var f = field(id), e = field(errId); if (!f || !e) return true;
    var bad = !test(f.value.trim());
    f.setAttribute('aria-invalid', String(bad)); e.textContent = bad ? msg : '';
    return !bad;
  }
  function validate() {
    var a = check('f-name', 'e-name', function (v) { return v.length > 1; }, 'Please enter your name.');
    var b = check('f-email', 'e-email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, 'Please enter a valid email address.');
    var c = check('f-msg', 'e-msg', function (v) { return v.length >= 10; }, 'Please describe your project in at least a few words.');
    if (!a) field('f-name').focus(); else if (!b) field('f-email').focus(); else if (!c) field('f-msg').focus();
    return a && b && c;
  }
  if (form) {
    form.addEventListener('input', function (e) { refresh(); if (e.target.getAttribute && e.target.getAttribute('aria-invalid') === 'true') validate(); });
    refresh();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var btn = $('#send-btn'), m = compose(), label = btn.innerHTML;
      btn.disabled = true; btn.textContent = 'Opening your email app…';
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body);
      setTimeout(function () { btn.disabled = false; btn.innerHTML = label; }, 2500);
    });
  }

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
