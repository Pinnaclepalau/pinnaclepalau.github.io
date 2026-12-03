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
  const vid = document.querySelector('.hx video');
  const mute = document.querySelector('.hx .mute');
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
