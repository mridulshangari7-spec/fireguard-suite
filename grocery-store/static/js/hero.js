// Hero carousel: 4 slides, roles (center/left/right/back) rotate on arrow click.
(() => {
  const root = document.getElementById('hero');
  if (!root) return;
  const slides = JSON.parse(document.getElementById('hero-data').textContent);
  const items = [...root.querySelectorAll('.hero-item')];
  const N = slides.length;
  const ease = 'cubic-bezier(0.4,0,0.2,1)';
  let active = 0, animating = false, isMobile = window.innerWidth < 640;

  slides.forEach((s) => { if (s.image) new Image().src = s.image; });   // preload

  const roles = (i) => ({ center: i, left: (i + N - 1) % N, right: (i + 1) % N, back: (i + 2) % N });

  function style(role) {
    const m = isMobile;
    const base = { center: { transform: `translateX(-50%) scale(1)`, filter: 'none', opacity: 1, zIndex: 20, left: '50%', height: m ? '64%' : '80%', bottom: m ? '24%' : '4%' },
      left:  { transform: 'translateX(-50%) scale(1)', filter: 'blur(2px)', opacity: .85, zIndex: 10, left: m ? '20%' : '28%', height: m ? '16%' : '26%', bottom: m ? '34%' : '14%' },
      right: { transform: 'translateX(-50%) scale(1)', filter: 'blur(2px)', opacity: .85, zIndex: 10, left: m ? '80%' : '72%', height: m ? '16%' : '26%', bottom: m ? '34%' : '14%' },
      back:  { transform: 'translateX(-50%) scale(1)', filter: 'blur(4px)', opacity: 1, zIndex: 5, left: '50%', height: m ? '13%' : '22%', bottom: m ? '34%' : '14%' } };
    return base[role];
  }

  function render() {
    const r = roles(active);
    items.forEach((el, idx) => {
      const role = Object.keys(r).find((k) => r[k] === idx);
      Object.assign(el.style, style(role));
      el.classList.toggle('is-center', role === 'center');
    });
    root.style.backgroundColor = slides[active].bg;
    root.querySelector('#hero-title').textContent = slides[active].title;
    root.querySelector('#hero-text').textContent = slides[active].text;
    root.querySelector('#hero-link').href = slides[active].href;
  }

  function navigate(dir) {
    if (animating) return;
    animating = true;
    active = dir === 'next' ? (active + 1) % N : (active + N - 1) % N;
    render();
    setTimeout(() => { animating = false; }, 650);
  }

  root.querySelector('#hero-prev').addEventListener('click', () => navigate('prev'));
  root.querySelector('#hero-next').addEventListener('click', () => navigate('next'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') navigate('next');
    if (e.key === 'ArrowLeft') navigate('prev');
  });
  window.addEventListener('resize', () => { isMobile = window.innerWidth < 640; render(); });

  // Pointer tilt on the centre product for a 3D feel.
  root.addEventListener('mousemove', (e) => {
    const b = root.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    const t = root.querySelector('.is-center .hero-tilt');
    if (t) t.style.transform = `perspective(900px) rotateY(${x * 28}deg) rotateX(${-y * 20}deg)`;
  });
  root.addEventListener('mouseleave', () => {
    const t = root.querySelector('.is-center .hero-tilt');
    if (t) t.style.transform = '';
  });

  render();
})();
