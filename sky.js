'use strict';

/* 9. INTERACTIVE CONSTELLATION WISH SKY */
const SKY_KEY = 'tharu_2027_sky_v1';
const DEFAULT_WISHES = [
  { text: 'Wishing everyone endless happiness and success in 2027!', author: 'Tharu-4', x: 0.5, y: 0.34, ts: 'Dec 31' },
  { text: 'May every dream you worked for finally come true.', author: 'Tharu-3', x: 0.24, y: 0.52, ts: 'Dec 31' },
  { text: 'More laughter, good health, and unforgettable trips.', author: 'Tharu-2', x: 0.76, y: 0.48, ts: 'Dec 31' },
  { text: 'Peaceful mornings and bold new beginnings.', author: 'Tharu-1', x: 0.38, y: 0.72, ts: 'Dec 31' },
  { text: 'Cheers to coding great things and leveling up in 2027!', author: 'Tharu-5', x: 0.65, y: 0.7, ts: 'Dec 31' }
];
let skyWishes = [...DEFAULT_WISHES];
try {
  const savedSky = JSON.parse(localStorage.getItem(SKY_KEY) || 'null');
  if (Array.isArray(savedSky) && savedSky.length) skyWishes = savedSky;
} catch {}

const skyCanvas = document.getElementById('sky-canvas');
const sCtx = skyCanvas.getContext('2d');
const skyTooltip = document.getElementById('sky-tooltip');
const skyCount = document.getElementById('sky-count');
let sW = 0, sH = 0, bgStars = [], hoveredWish = null;

function resizeSky() {
  const rect = skyCanvas.getBoundingClientRect();
  sW = rect.width;
  sH = rect.height;
  skyCanvas.width = sW * dpr;
  skyCanvas.height = sH * dpr;
  sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  bgStars = Array.from({ length: 65 }, () => ({
    x: Math.random() * sW,
    y: Math.random() * sH,
    r: Math.random() * 1.2 + 0.3,
    a: Math.random() * 0.45 + 0.15
  }));
  drawSky();
}

function drawSky() {
  sCtx.clearRect(0, 0, sW, sH);
  skyCount.textContent = `${String(skyWishes.length).padStart(2, '0')} Stars Shining`;
  for (const st of bgStars) {
    sCtx.fillStyle = `rgba(255, 248, 238, ${st.a})`;
    sCtx.beginPath();
    sCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    sCtx.fill();
  }
  for (let i = 0; i < skyWishes.length; i++) {
    for (let j = i + 1; j < skyWishes.length; j++) {
      const x1 = skyWishes[i].x * sW, y1 = skyWishes[i].y * sH;
      const x2 = skyWishes[j].x * sW, y2 = skyWishes[j].y * sH;
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const maxD = Math.max(sW * 0.35, 160);
      if (dist < maxD) {
        sCtx.beginPath();
        sCtx.moveTo(x1, y1);
        sCtx.lineTo(x2, y2);
        sCtx.strokeStyle = `rgba(246, 201, 110, ${(1 - dist / maxD) * 0.32})`;
        sCtx.lineWidth = 1;
        sCtx.stroke();
      }
    }
  }
  for (const w of skyWishes) {
    const x = w.x * sW, y = w.y * sH;
    const active = w === hoveredWish;
    const r = active ? 22 : 13;
    const grad = sCtx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, active ? 'rgba(255, 248, 238, 0.95)' : 'rgba(246, 201, 110, 0.65)');
    grad.addColorStop(1, 'rgba(246, 201, 110, 0)');
    sCtx.fillStyle = grad;
    sCtx.beginPath();
    sCtx.arc(x, y, r, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.fillStyle = active ? '#fff8ee' : '#ffe29f';
    sCtx.beginPath();
    sCtx.arc(x, y, active ? 4 : 2.8, 0, Math.PI * 2);
    sCtx.fill();
  }
}

function inspectSky(clientX, clientY) {
  const rect = skyCanvas.getBoundingClientRect();
  const mx = clientX - rect.left;
  const my = clientY - rect.top;
  let closest = null, best = 36;
  for (const w of skyWishes) {
    const d = Math.hypot(w.x * sW - mx, w.y * sH - my);
    if (d < best) { best = d; closest = w; }
  }
  hoveredWish = closest;
  drawSky();
  if (closest) {
    document.getElementById('sky-tooltip-text').textContent = `“${closest.text}”`;
    document.getElementById('sky-tooltip-author').textContent = closest.author || 'Friend';
    document.getElementById('sky-tooltip-time').textContent = closest.ts;
    const tx = Math.min(Math.max(closest.x * sW - 110, 10), Math.max(10, sW - 268));
    const ty = Math.min(Math.max(closest.y * sH + 16, 10), Math.max(10, sH - 115));
    skyTooltip.style.left = `${tx}px`;
    skyTooltip.style.top = `${ty}px`;
    skyTooltip.style.opacity = '1';
  } else {
    skyTooltip.style.opacity = '0';
  }
}

skyCanvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') inspectSky(e.clientX, e.clientY); });
skyCanvas.addEventListener('pointerdown', (e) => inspectSky(e.clientX, e.clientY));
skyCanvas.addEventListener('pointerleave', () => { hoveredWish = null; skyTooltip.style.opacity = '0'; drawSky(); });

document.getElementById('sky-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = document.getElementById('sky-input').value.trim();
  const author = document.getElementById('sky-author').value.trim() || 'Friend';
  if (!text) return;
  const w = {
    text, author,
    x: 0.12 + Math.random() * 0.76,
    y: 0.16 + Math.random() * 0.68,
    ts: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  };
  skyWishes.push(w);
  try { localStorage.setItem(SKY_KEY, JSON.stringify(skyWishes)); } catch {}
  document.getElementById('sky-input').value = '';
  document.getElementById('sky-author').value = '';
  hoveredWish = w;
  drawSky();
  SoundEngine.chime(1.25);
  showToast('Your star is now shining in the 2027 sky ✨');
});

window.addEventListener('resize', resizeSky);
resizeSky();