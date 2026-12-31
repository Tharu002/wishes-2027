'use strict';

/* 7. LIVE 2027 COUNTDOWN */
let useUTC = false;
const tzLocalBtn = document.getElementById('tz-local');
const tzUtcBtn = document.getElementById('tz-utc');
const pad = (n) => String(Math.floor(Math.max(0, n))).padStart(2, '0');

function updateClock() {
  const now = new Date();
  document.getElementById('nav-clock').textContent = useUTC
    ? `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} UTC`
    : now.toLocaleTimeString([], { hour12: false });

  const target = useUTC
    ? Date.UTC(2027, 0, 1, 0, 0, 0)
    : new Date(2027, 0, 1, 0, 0, 0).getTime();
  const yearStart = useUTC
    ? Date.UTC(2026, 0, 1, 0, 0, 0)
    : new Date(2026, 0, 1, 0, 0, 0).getTime();
  const year2027End = useUTC
    ? Date.UTC(2028, 0, 1, 0, 0, 0)
    : new Date(2028, 0, 1, 0, 0, 0).getTime();

  const diff = target - now.getTime();
  if (diff > 0) {
    const s = Math.floor(diff / 1000);
    document.getElementById('ep-days').textContent = pad(s / 86400);
    document.getElementById('ep-hours').textContent = pad((s % 86400) / 3600);
    document.getElementById('ep-mins').textContent = pad((s % 3600) / 60);
    document.getElementById('ep-secs').textContent = pad(s % 60);
    document.getElementById('epoch-status').textContent = useUTC
      ? 'Countdown to January 1, 2027 · 00:00:00 UTC'
      : 'Countdown to January 1, 2027 · Local Time';
    const pct = Math.min(100, Math.max(0, ((now.getTime() - yearStart) / (target - yearStart)) * 100));
    document.getElementById('progress-label').textContent = '2026 Progress';
    document.getElementById('progress-pct').textContent = `${pct.toFixed(2)}%`;
    document.getElementById('progress-bar').style.width = `${pct}%`;
  } else {
    const elapsed = Math.floor((now.getTime() - target) / 1000);
    document.getElementById('ep-days').textContent = pad(elapsed / 86400);
    document.getElementById('ep-hours').textContent = pad((elapsed % 86400) / 3600);
    document.getElementById('ep-mins').textContent = pad((elapsed % 3600) / 60);
    document.getElementById('ep-secs').textContent = pad(elapsed % 60);
    document.getElementById('epoch-status').textContent = 'Happy New Year 2027! ✨ Time Elapsed Since Midnight';
    const pct = Math.min(100, Math.max(0, ((now.getTime() - target) / (year2027End - target)) * 100));
    document.getElementById('progress-label').textContent = '2027 Progress';
    document.getElementById('progress-pct').textContent = `${pct.toFixed(2)}%`;
    document.getElementById('progress-bar').style.width = `${pct}%`;
  }
}

function setTZ(utc) {
  useUTC = utc;
  tzLocalBtn.className = utc
    ? 'min-h-[38px] px-5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.18em] text-mist hover:text-ivory transition-colors'
    : 'min-h-[38px] px-5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.18em] bg-gold text-midnight font-medium transition-colors';
  tzUtcBtn.className = utc
    ? 'min-h-[38px] px-5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.18em] bg-gold text-midnight font-medium transition-colors'
    : 'min-h-[38px] px-5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.18em] text-mist hover:text-ivory transition-colors';
  updateClock();
}
tzLocalBtn.addEventListener('click', () => setTZ(false));
tzUtcBtn.addEventListener('click', () => setTZ(true));
updateClock();
setInterval(updateClock, 1000);