'use strict';

/* 5. HERO FIREWORKS & BOKEH LANTERNS */
const heroCanvas = document.getElementById('hero-canvas');
const hCtx = heroCanvas.getContext('2d');
let hW = 0, hH = 0;
let lanterns = [], rockets = [], sparks = [];
let heroVisible = true;
const SPARK_COLORS = ['#ffe29f', '#f6c96e', '#ff9a8b', '#fff8ee', '#ffd1a9'];

function resizeHero() {
  const rect = heroCanvas.getBoundingClientRect();
  hW = rect.width;
  hH = rect.height;
  heroCanvas.width = hW * dpr;
  heroCanvas.height = hH * dpr;
  hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(34, Math.max(16, Math.floor((hW * hH) / 30000)));
  lanterns = Array.from({ length: count }, () => ({
    x: Math.random() * hW,
    y: Math.random() * hH,
    r: Math.random() * 14 + 5,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -Math.random() * 0.35 - 0.12,
    alpha: Math.random() * 0.18 + 0.06,
    color: Math.random() > 0.35 ? '246,201,110' : '255,154,139'
  }));
}

function launchFirework(tx, ty) {
  SoundEngine.chime(0.95 + Math.random() * 0.25);
  const startX = tx + (Math.random() - 0.5) * 60;
  rockets.push({
    x: startX,
    y: hH + 8,
    ty: Math.max(50, Math.min(ty, hH * 0.65)),
    vx: (tx - startX) * 0.022,
    vy: -Math.max(8.5, (hH - ty) * 0.024)
  });
}

function burstFirework(x, y) {
  const count = hW < 500 ? 44 : 64;
  const primary = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
    const speed = Math.random() * 4.2 + 1.1;
    sparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.013 + 0.008,
      size: Math.random() * 2.2 + 0.8,
      color: i % 3 === 0 ? '#fff8ee' : (i % 2 === 0 ? primary : '#ff9a8b')
    });
  }
}

if ('IntersectionObserver' in window) {
  new IntersectionObserver((entries) => {
    heroVisible = entries[0].isIntersecting;
  }, { threshold: 0.01 }).observe(heroCanvas);
}

function animateHero() {
  if (heroVisible) {
    hCtx.fillStyle = 'rgba(11, 16, 33, 0.22)';
    hCtx.fillRect(0, 0, hW, hH);

    for (const l of lanterns) {
      l.x += l.vx;
      l.y += l.vy;
      if (l.y < -l.r * 2) { l.y = hH + l.r * 2; l.x = Math.random() * hW; }
      if (l.x < -l.r * 2) l.x = hW + l.r * 2;
      if (l.x > hW + l.r * 2) l.x = -l.r * 2;
      hCtx.beginPath();
      hCtx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      hCtx.fillStyle = `rgba(${l.color}, ${l.alpha})`;
      hCtx.fill();
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx; r.y += r.vy; r.vy += 0.16;
      hCtx.beginPath();
      hCtx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      hCtx.fillStyle = '#ffe29f';
      hCtx.fill();
      if (r.vy >= -0.6 || r.y <= r.ty) {
        burstFirework(r.x, r.y);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.vx *= 0.982;
      s.vy = s.vy * 0.982 + 0.055;
      s.x += s.vx; s.y += s.vy; s.alpha -= s.decay;
      hCtx.globalAlpha = Math.max(0, s.alpha);
      hCtx.fillStyle = s.color;
      hCtx.beginPath();
      hCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      hCtx.fill();
      if (s.alpha <= 0) sparks.splice(i, 1);
    }
    hCtx.globalAlpha = 1;
  }
  requestAnimationFrame(animateHero);
}

heroCanvas.addEventListener('pointerdown', (e) => {
  const rect = heroCanvas.getBoundingClientRect();
  launchFirework(e.clientX - rect.left, e.clientY - rect.top);
});

document.getElementById('illuminate-btn').addEventListener('click', () => {
  launchFirework(hW * 0.25, hH * 0.26);
  setTimeout(() => launchFirework(hW * 0.72, hH * 0.22), 200);
  setTimeout(() => launchFirework(hW * 0.5, hH * 0.18), 420);
});

window.addEventListener('resize', resizeHero);
resizeHero();
if (!reducedMotion) {
  requestAnimationFrame(animateHero);
  setTimeout(() => launchFirework(hW * 0.65, hH * 0.26), 650);
  setTimeout(() => launchFirework(hW * 0.3, hH * 0.32), 1150);
}

/* 6. FULL-PAGE AMBIENT & INTERACTIVE FIREWORKS */
const gCanvas = document.getElementById('global-fireworks');
const gCtx = gCanvas.getContext('2d');
let gW = 0, gH = 0, gSparks = [];

function resizeGlobal() {
  gW = window.innerWidth;
  gH = window.innerHeight;
  gCanvas.width = gW * dpr;
  gCanvas.height = gH * dpr;
  gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawnGlobalBurst(x, y, count = 28) {
  if (reducedMotion) return;
  const primary = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const speed = Math.random() * 3.4 + 0.9;
    gSparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.6,
      alpha: 1,
      decay: Math.random() * 0.018 + 0.012,
      size: Math.random() * 2 + 0.8,
      color: i % 3 === 0 ? '#fff8ee' : (i % 2 === 0 ? primary : '#ff9a8b')
    });
  }
}

function animateGlobal() {
  gCtx.clearRect(0, 0, gW, gH);
  for (let i = gSparks.length - 1; i >= 0; i--) {
    const s = gSparks[i];
    s.vx *= 0.97;
    s.vy = s.vy * 0.97 + 0.06;
    s.x += s.vx; s.y += s.vy; s.alpha -= s.decay;
    gCtx.globalAlpha = Math.max(0, s.alpha);
    gCtx.fillStyle = s.color;
    gCtx.beginPath();
    gCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    gCtx.fill();
    if (s.alpha <= 0) gSparks.splice(i, 1);
  }
  gCtx.globalAlpha = 1;
  requestAnimationFrame(animateGlobal);
}

resizeGlobal();
window.addEventListener('resize', resizeGlobal);
if (!reducedMotion) {
  requestAnimationFrame(animateGlobal);
  setInterval(() => {
    if (window.scrollY > window.innerHeight * 0.55) {
      spawnGlobalBurst(
        gW * (0.12 + Math.random() * 0.76),
        gH * (0.15 + Math.random() * 0.6),
        22
      );
    }
  }, 2800);
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('input, textarea, select')) return;
    spawnGlobalBurst(e.clientX, e.clientY, 18);
  });
}