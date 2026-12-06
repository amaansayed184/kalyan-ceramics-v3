/* ==========================================================================
   Kalyan Ceramics v3 — GSAP-driven motion
   Hero split-text, parallax, magnetic buttons, 3D tilt, custom cursor,
   marquee brands, count-up stats, horizontal project scroll, scroll progress.
   Falls back to the v2 vanilla reveals if GSAP isn't available.
   ========================================================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Custom cursor ---------- */
  (function initCursor() {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;
    if (window.matchMedia('(pointer: coarse)').matches) { cursor.style.display = 'none'; return; }
    const dot = cursor.querySelector('.cursor__dot');
    const ring = cursor.querySelector('.cursor__ring');
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    })();
    const hoverSel = 'a, button, .card, .project, .quote-card, details summary';
    document.querySelectorAll(hoverSel).forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  })();

  /* ---------- Wait for GSAP ---------- */
  function whenGsap(cb) {
    if (window.gsap && window.ScrollTrigger) return cb();
    let tries = 0;
    const t = setInterval(() => {
      if (window.gsap && window.ScrollTrigger) { clearInterval(t); cb(); }
      else if (++tries > 50) { clearInterval(t); initVanilla(); }
    }, 50);
  }

  function initVanilla() {
    // v2 fallback
    const els = document.querySelectorAll('[data-reveal]');
    if (reduceMotion) { els.forEach((e) => e.classList.add('is-in')); return; }
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    // header
    const head = document.getElementById('siteHead');
    if (head) window.addEventListener('scroll', () => head.classList.toggle('is-scrolled', window.scrollY > 12), { passive: true });
    initMenu();
    initForm();
  }

  function initMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const menu = document.getElementById('menu');
    const menuClose = document.getElementById('menuClose');
    if (!menuBtn || !menu) return;
    const focusableSelector = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
    function openMenu() {
      menu.classList.add('is-open');
      menu.removeAttribute('inert');
      menu.setAttribute('aria-hidden', 'false');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      const first = menuClose || menu.querySelector('a');
      if (first) window.setTimeout(() => first.focus(), 60);
    }
    function closeMenu() {
      menu.classList.remove('is-open');
      menu.setAttribute('inert', '');
      menu.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      menuBtn.focus();
    }
    menuBtn.addEventListener('click', () => menu.classList.contains('is-open') ? closeMenu() : openMenu());
    if (menuClose) menuClose.addEventListener('click', closeMenu);
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { if (menu.classList.contains('is-open')) closeMenu(); }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { e.preventDefault(); closeMenu(); } });
    menu.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !menu.classList.contains('is-open')) return;
      const fs = Array.from(menu.querySelectorAll(focusableSelector));
      if (!fs.length) return;
      const first = fs[0], last = fs[fs.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (menu.classList.contains('is-open') && window.innerWidth > 1080) closeMenu(); }, 120); });
  }

  function initForm() {
    const form = document.getElementById('enquiryForm');
    if (!form) return;
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const success = document.getElementById('formSuccess');
    function setError(input, errorEl, show) {
      if (!input || !errorEl) return;
      if (show) { input.setAttribute('aria-invalid', 'true'); errorEl.hidden = false; }
      else { input.removeAttribute('aria-invalid'); errorEl.hidden = true; }
    }
    function validPhone(v) { return v.replace(/\D/g, '').length >= 10; }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      const nv = (nameInput && nameInput.value || '').trim();
      if (!nv) { setError(nameInput, nameError, true); ok = false; } else setError(nameInput, nameError, false);
      const pv = (phoneInput && phoneInput.value || '').trim();
      if (!pv || !validPhone(pv)) { setError(phoneInput, phoneError, true); ok = false; } else setError(phoneInput, phoneError, false);
      if (!ok) { const fi = form.querySelector('[aria-invalid="true"]'); if (fi) fi.focus(); return; }
      if (success) { success.hidden = false; form.reset(); setError(nameInput, nameError, false); setError(phoneInput, phoneError, false); }
    });
    if (nameInput) nameInput.addEventListener('input', () => setError(nameInput, nameError, false));
    if (phoneInput) phoneInput.addEventListener('input', () => setError(phoneInput, phoneError, false));
  }

  function initGsap() {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(window.SplitText);

    initMenu();
    initForm();

    // sticky header
    const head = document.getElementById('siteHead');
    if (head) ScrollTrigger.create({ start: 12, end: 99999, onUpdate: (self) => head.classList.toggle('is-scrolled', self.scroll() > 12) });

    if (reduceMotion) {
      document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-in'));
      return;
    }

    /* ---------- Scroll progress bar ---------- */
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);
    gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    /* ---------- Hero entrance ---------- */
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    // eyebrow
    heroTl.from('.hero .eyebrow', { y: 20, duration: 0.7 }, 0.1);
    // title split
    const titleEl = document.querySelector('.hero__title');
    if (titleEl) {
      // manual word/char split for a richer entrance (no SplitText plugin needed)
      const original = titleEl.innerHTML;
      const wrapped = original.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
        if (tag) return tag;
        return text.replace(/(\S+)/g, (w) => '<span class="w"><span class="c">' + w.split('').map((ch) => '<span class="ch">' + ch + '</span>').join('') + '</span></span>');
      });
      titleEl.innerHTML = wrapped;
      const chars = titleEl.querySelectorAll('.ch');
      heroTl.from(chars, { scale: 0.72, rotation: 5, transformOrigin: '50% 100%', stagger: 0.02, duration: 1.0, ease: 'power4.out' }, 0.25);
    } else {
      heroTl.from('.hero__title', { y: 40, duration: 1.0 }, 0.25);
    }
    heroTl.from('.hero__lede', { y: 24, duration: 0.8 }, 0.55);
    heroTl.from('.hero__actions', { y: 20, duration: 0.7 }, 0.7);
    heroTl.from('.hero__stats > div', { y: 24, stagger: 0.12, duration: 0.7 }, 0.85);
    // reveal the hero media container immediately (CSS uses .is-in for img scale)
    document.querySelectorAll('.hero__media').forEach((m) => m.classList.add('is-in'));
    // hero image
    gsap.from('.hero__frame img', { scale: 1.18, duration: 2.0, ease: 'power2.out' });
    gsap.to('.hero__frame img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    // hero caption slide in
    gsap.from('.hero__caption', { x: -30, duration: 1.0, delay: 1.1, ease: 'power3.out' });

    /* ---------- Count-up stats ---------- */
    document.querySelectorAll('.hero__stats dd').forEach((dd) => {
      const raw = dd.textContent.trim();
      const num = parseFloat(raw.replace(/[^\d.]/g, ''));
      if (isNaN(num)) return;
      const suffix = raw.replace(/[\d.,]/g, '');
      const obj = { v: 0 };
      gsap.to(obj, {
        v: num, duration: 1.6, delay: 1.0, ease: 'power2.out',
        onUpdate: () => { dd.textContent = Math.round(obj.v).toLocaleString('en-IN') + suffix; },
      });
    });

    /* ---------- Brand marquee ---------- */
    (function marquee() {
      const list = document.querySelector('.brands__list');
      if (!list) return;
      const parent = list.parentNode;
      const track = document.createElement('div');
      track.className = 'brands__track';
      const clone = list.cloneNode(true);
      track.appendChild(list);
      track.appendChild(clone);
      const label = parent.querySelector('.brands__label');
      if (label && label.nextSibling) parent.insertBefore(track, label.nextSibling);
      else parent.insertBefore(track, parent.firstChild);
      // hide original label? keep label
      gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
    })();

    /* ---------- Batch reveals for [data-reveal] ---------- */
    const revealGroups = new Map();
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.closest('.hero')) return; // hero has its own timeline
      const key = el.parentElement;
      if (!revealGroups.has(key)) revealGroups.set(key, []);
      revealGroups.get(key).push(el);
    });
    revealGroups.forEach((els) => {
      els.forEach((el, i) => {
        gsap.from(el, {
          y: 36, duration: 0.85, delay: i * 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' },
        });
      });
    });
    // hero media is-in for caption/parallax already; add is-in class for css
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: 'top 90%', onEnter: () => el.classList.add('is-in') });
    });

    /* ---------- Image scale-in (never hides the image) ---------- */
    document.querySelectorAll('.media img, .card__media img, .project__media img').forEach((img) => {
      gsap.from(img, { scale: 1.08, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: img, start: 'top 92%' } });
    });

    /* ---------- Image parallax ---------- */
    document.querySelectorAll('.media img, .card__media img, .project__media img').forEach((img) => {
      gsap.to(img, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* ---------- 3D tilt on cards/projects ---------- */
    document.querySelectorAll('.card, .project, .quote-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotationY: x * 10, rotationX: -y * 10, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'power3.out' });
      });
    });

    /* ---------- Magnetic buttons ---------- */
    document.querySelectorAll('.btn, .menu-btn, .menu__close, .link-arrow').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        gsap.to(btn, { x: x * 0.28, y: y * 0.28, duration: 0.3, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });

    /* ---------- Horizontal scroll: projects ---------- */
    const projectsSection = document.querySelector('.projects');
    const projectsGrid = document.querySelector('.projects__grid');
    if (projectsSection && projectsGrid && window.innerWidth >= 900) {
      const track = document.createElement('div');
      track.className = 'projects__track';
      Array.from(projectsGrid.children).forEach((c) => track.appendChild(c));
      projectsGrid.style.display = 'none';
      projectsGrid.parentNode.insertBefore(track, projectsGrid.nextSibling);
      const getDistance = () => track.scrollWidth - window.innerWidth + 120;
      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: projectsSection,
          start: 'top top',
          end: () => '+=' + getDistance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      // fade-in cards
      gsap.from(track.children, { opacity: 0, y: 40, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: projectsSection, start: 'top 80%' } });
    }

    /* ---------- Process steps stagger on scroll ---------- */
    gsap.from('.steps li', {
      y: 40, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.steps', start: 'top 80%' },
    });

    /* ---------- FAQ details smooth open ---------- */
    document.querySelectorAll('.faq__list details').forEach((d) => {
      const summary = d.querySelector('summary');
      const content = d.querySelector('p');
      if (!summary || !content) return;
      summary.addEventListener('click', (e) => {
        // let native toggle happen, then animate not needed (css handles)
      });
    });

    /* ---------- Section headings clip reveal ---------- */
    document.querySelectorAll('.section-head .h2').forEach((h) => {
      gsap.from(h, {
        y: 40, duration: 1.0, ease: 'power4.out',
        scrollTrigger: { trigger: h, start: 'top 90%' },
      });
    });

    /* ---------- Visit image parallax stronger ---------- */
    gsap.to('.visit .media img', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* ---------- Footer wordmark reveal ---------- */
    gsap.from('.foot__wordmark', { y: 60, duration: 1.0, ease: 'power3.out', scrollTrigger: { trigger: '.foot', start: 'top 90%' } });
  }

  whenGsap(initGsap);
})();
