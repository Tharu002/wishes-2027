'use strict';

/* 1. MOBILE MENU */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

/* Scroll progress bar */
const scrollProgressEl = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
  scrollProgressEl.style.width = `${pct}%`;
}, { passive: true });

/* 3. ZERO-LAG GPU DESKTOP CURSOR */
if (!isTouch && !reducedMotion) {
  document.body.classList.add('cursor-ready');
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');
  let mx = -100, my = -100, rx = -100, ry = -100, visible = false;

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    if (!visible) {
      visible = true;
      rx = mx;
      ry = my;
      dot.classList.add('visible');
      ring.classList.add('visible');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.classList.remove('visible');
    ring.classList.remove('visible');
  });

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target) {
      label.textContent = target.getAttribute('data-cursor');
      ring.classList.add('expanded');
    } else {
      ring.classList.remove('expanded');
      label.textContent = '';
    }
  });

  const tickCursor = () => {
    rx += (mx - rx) * 0.42;
    ry += (my - ry) * 0.42;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(tickCursor);
  };
  requestAnimationFrame(tickCursor);
}

/* 4. SCROLL REVEALS */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in-view'));
}