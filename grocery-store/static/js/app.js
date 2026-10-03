// Site-wide behaviour: accent colour morph, page transitions, reveal-on-scroll, card tilt, cart animation.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safe = (fn) => { try { return fn(); } catch (_) { return null; } };

  const header = document.querySelector('.site-header');
  const setH = () => header && root.style.setProperty('--header-h', header.offsetHeight + 'px');
  setH(); addEventListener('resize', setH);

  // One-shot reveal for big blocks (e.g. the category grid): threshold from data-threshold.
  document.querySelectorAll('[data-inview]').forEach((el) => {
    if (!('IntersectionObserver' in window) || reduce) return el.classList.add('is-visible');
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { el.classList.add('is-visible'); io.disconnect(); } }, { threshold: +el.dataset.threshold || .15 });
    io.observe(el);
  });
  // Muted background videos must be started from script on some browsers.
  document.querySelectorAll('video[autoplay]').forEach((v) => { v.muted = true; v.play().catch(() => {}); });

  // Fade out before following internal links.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
    if (a.pathname === location.pathname && a.search === location.search) return;
    e.preventDefault();
    document.body.classList.add('page-leave');
    setTimeout(() => { location.href = a.href; }, reduce ? 0 : 220);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('page-leave'); });

  // Reveal on scroll (staggered via --d).
  const reveals = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .12 });
    reveals.forEach((el, i) => { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(el); });
  } else reveals.forEach((el) => el.classList.add('is-in'));

  // 3D tilt on cards.
  if (matchMedia('(pointer: fine)').matches && !reduce) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // Quantity steppers.
  document.querySelectorAll('[data-stepper]').forEach((w) => {
    const input = w.querySelector('input');
    w.querySelectorAll('button[data-step]').forEach((b) => b.addEventListener('click', () => {
      const min = +input.min || 0, max = +input.max || 999;
      input.value = Math.min(max, Math.max(min, (+input.value || 0) + +b.dataset.step));
      if (w.hasAttribute('data-autosubmit')) w.closest('form').submit();
    }));
  });

  // Add to cart: product flies to the cart pill.
  const toast = document.getElementById('toast');
  const pill = document.getElementById('cart-pill');
  function fly(src) {
    if (!src || !pill || reduce) return;
    const r = src.getBoundingClientRect(), p = pill.getBoundingClientRect(), c = src.cloneNode(true);
    c.classList.add('fly'); c.classList.remove('float');
    Object.assign(c.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, transform: 'none', opacity: 1 });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const dx = p.left + p.width / 2 - (r.left + r.width / 2), dy = p.top + p.height / 2 - (r.top + r.height / 2);
      c.style.transform = `translate(${dx}px, ${dy}px) scale(.12) rotate(360deg)`; c.style.opacity = .4;
    }));
    setTimeout(() => c.remove(), 800);
  }
  document.querySelectorAll('form.add-to-cart').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const src = form.closest('[data-fly-scope]')?.querySelector('[data-fly-src] img, [data-fly-src] .emoji-fallback');
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'X-Requested-With': 'XMLHttpRequest' } });
        if (!res.ok) throw new Error();
        const data = await res.json();
        fly(src);
        setTimeout(() => {
          const n = document.getElementById('cart-count'); n.textContent = data.count;
          pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
        }, reduce ? 0 : 600);
        if (toast) { toast.textContent = `Added ${data.name} to cart`; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); }
      } catch (_) { form.submit(); }
    });
  });

  // Flash messages fade away.
  document.querySelectorAll('.flash').forEach((f) => setTimeout(() => { f.classList.add('out'); setTimeout(() => f.remove(), 450); }, 3800));

  // Confetti on the order-complete page.
  if (document.querySelector('[data-confetti]') && !reduce) {
    const colors = ['#111111', '#8a6f4e', '#d8c3a5', '#a3b18a', '#e5989b', '#bfc7d1'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('i'); c.className = 'confetti';
      Object.assign(c.style, { left: Math.random() * 100 + 'vw', background: colors[i % colors.length], animationDuration: 2.5 + Math.random() * 2.5 + 's', animationDelay: Math.random() * 1.2 + 's', borderRadius: i % 3 ? '2px' : '50%' });
      document.body.appendChild(c); setTimeout(() => c.remove(), 7000);
    }
  }
})();
