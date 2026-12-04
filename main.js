// Pinnacle Catamaran Charters — small site script (menu, fade-in, enquiry form)
{
  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Fade sections in as they scroll into view
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Enquiry form: opens the visitor's email app with the details filled in.
  // (No server needed. Can be swapped later for a form service or Bókun.)
  const form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const d = new FormData(form);
      const to = form.dataset.to || 'bookings@pinnaclepalau.com';
      const subject = `Charter enquiry — ${d.get('experience') || 'General'}`;
      const body = [
        `Name: ${d.get('name') || ''}`,
        `Email: ${d.get('email') || ''}`,
        `Experience: ${d.get('experience') || ''}`,
        `Preferred date: ${d.get('date') || ''}`,
        `Guests: ${d.get('guests') || ''}`,
        '',
        d.get('message') || ''
      ].join('\n');
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const msg = document.getElementById('form-msg');
      if (msg) msg.textContent = `Your email app should now open with your enquiry. If it doesn't, please write to ${to}.`;
    });
  }

  // Hero reel: sound toggle (video starts muted so it can autoplay)
  const vid = document.querySelector('.hero video, .hx video');
  const mute = document.querySelector('.hero .mute, .hx .mute');
  if (vid && mute) {
    mute.addEventListener('click', () => {
      vid.muted = !vid.muted;
      mute.textContent = vid.muted ? 'Sound' : 'Mute';
      mute.setAttribute('aria-pressed', String(!vid.muted));
    });
  }
  if (vid && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { vid.removeAttribute('autoplay'); vid.pause(); }

  // Gallery lightbox
  const lb = document.querySelector('.lightbox');
  const shots = [...document.querySelectorAll('.gallery button')];
  if (lb && shots.length) {
    const img = lb.querySelector('img');
    let i = 0;
    const show = (n) => { i = (n + shots.length) % shots.length; const b = shots[i]; img.src = b.dataset.full; img.alt = b.querySelector('img').alt; };
    const close = () => { lb.classList.remove('open'); shots[i].focus(); };
    shots.forEach((b, n) => b.addEventListener('click', () => { show(n); lb.classList.add('open'); lb.querySelector('.lb-close').focus(); }));
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
    lb.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
  }

  // Palau slideshow: crossfades through the photos listed in data-photos
  document.querySelectorAll('.slides[data-photos]').forEach((box) => {
    if (getComputedStyle(box).display === 'none') return;
    const small = window.innerWidth < 900;
    const list = box.dataset.photos.trim().split(/\s+/).filter(Boolean)
      .map((f) => (small && f.endsWith('.webp') && !f.endsWith('-sm.webp')) ? f.replace(/\.webp$/, '-sm.webp') : f);
    if (!list.length) return;
    const imgs = list.map((src, n) => {
      const im = document.createElement('img');
      im.alt = ''; im.decoding = 'async';
      if (n === 0) { im.src = src; im.className = 'on'; } else { im.dataset.src = src; }
      box.appendChild(im);
      return im;
    });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (imgs.length < 2 || still) return;
    let i = 0;
    const load = (im) => { if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } };
    load(imgs[1]);
    setInterval(() => {
      if (document.hidden) return;
      const next = (i + 1) % imgs.length;
      load(imgs[next]); load(imgs[(next + 1) % imgs.length]);
      imgs[i].classList.remove('on'); imgs[next].classList.add('on'); i = next;
    }, 6000);
  });

  // Gallery theme filters
  const fbtns = document.querySelectorAll('.filters button');
  fbtns.forEach((b) => b.addEventListener('click', () => {
    fbtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const t = b.dataset.f;
    document.querySelectorAll('.gallery figure').forEach((f) => { f.hidden = t !== 'all' && !f.dataset.t.split(' ').includes(t); });
  }));
  const want = location.hash.slice(1);
  const pre = want && document.querySelector('.filters button[data-f="' + want + '"]');
  if (pre) pre.click();

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

// ── Google Analytics (Google tag), loaded only after the visitor accepts cookies ──
{
  const TAG = 'GTM-59XZFKWS';
  const KEY = 'pinnacle-consent';
  const load = () => {
    if (window.__pinnacleGA) return;
    window.__pinnacleGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + TAG;
    document.head.appendChild(s);
  };
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const banner = () => {
    const box = document.createElement('div');
    box.className = 'cookie';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie preferences');
    box.innerHTML = '<p>We use analytics cookies to understand how visitors find and use our site.</p>' +
      '<div class="cookie-actions"><button type="button" class="btn ghost" data-c="no">Decline</button><button type="button" class="btn" data-c="yes">Accept</button></div>';
    box.addEventListener('click', (e) => {
      const v = e.target.dataset && e.target.dataset.c;
      if (!v) return;
      save(v);
      if (v === 'yes') load();
      box.remove();
    });
    document.body.appendChild(box);
  };
  if (choice === 'yes') load();
  else if (choice !== 'no') banner();
  document.querySelectorAll('[data-cookie-settings]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.querySelector('.cookie') || banner(); }));
}
