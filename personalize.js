'use strict';

/* 12. PERSONALIZATION DRAWER */
const PREF_KEY = 'tharu_2027_prefs_v1';
const DEFAULT_PREFS = { kicker: 'To Everyone Who Made 2026 Brighter', sender: 'Tharu' };
let prefs = { ...DEFAULT_PREFS };
try {
  const saved = localStorage.getItem(PREF_KEY);
  if (saved) prefs = { ...DEFAULT_PREFS, ...JSON.parse(saved) };
} catch {}

function applyPrefs() {
  document.getElementById('dedication-kicker').innerHTML = `<span>✦</span> ${escapeHtml(prefs.kicker)}`;
  document.getElementById('dedication-sender').textContent = prefs.sender;
  document.getElementById('p-kicker').value = prefs.kicker;
  document.getElementById('p-sender').value = prefs.sender;
}

const pDrawer = document.getElementById('personalize-drawer');
document.getElementById('open-personalize').addEventListener('click', () => {
  pDrawer.classList.add('open');
  pDrawer.setAttribute('aria-hidden', 'false');
});
document.getElementById('close-personalize').addEventListener('click', () => {
  pDrawer.classList.remove('open');
  pDrawer.setAttribute('aria-hidden', 'true');
});
pDrawer.addEventListener('click', (e) => {
  if (e.target === pDrawer) {
    pDrawer.classList.remove('open');
    pDrawer.setAttribute('aria-hidden', 'true');
  }
});
document.getElementById('personalize-form').addEventListener('submit', (e) => {
  e.preventDefault();
  prefs = {
    kicker: document.getElementById('p-kicker').value.trim() || DEFAULT_PREFS.kicker,
    sender: document.getElementById('p-sender').value.trim() || DEFAULT_PREFS.sender
  };
  try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch {}
  applyPrefs();
  pDrawer.classList.remove('open');
  pDrawer.setAttribute('aria-hidden', 'true');
  SoundEngine.chime(1.15);
});
document.getElementById('reset-personalize').addEventListener('click', () => {
  prefs = { ...DEFAULT_PREFS };
  try { localStorage.removeItem(PREF_KEY); } catch {}
  applyPrefs();
});