'use strict';

/* 10. SEND A WISH STUDIO */
const THARU_MARK = '— Crafted with joy via Wishes by Tharu • © 2027 Tharu (github.com/Tharu002)';
const swRecipient = document.getElementById('sw-recipient');
const swSender = document.getElementById('sw-sender');
const swEmail = document.getElementById('sw-email');
const swMessage = document.getElementById('sw-message');
const swPreviewTo = document.getElementById('sw-preview-to');
const swPreviewBody = document.getElementById('sw-preview-body');
const swPreviewFrom = document.getElementById('sw-preview-from');
const swEmailBtn = document.getElementById('sw-email-btn');
const swWaBtn = document.getElementById('sw-wa-btn');

function buildShareText() {
  const to = swRecipient.value.trim() || 'Dear Friend';
  const from = swSender.value.trim() || 'Best wishes';
  const msg = swMessage.value.trim() || 'Happy New Year 2027!';
  return `${to},\n\n${msg}\n\n— ${from}\n\n${THARU_MARK}`;
}

function updateShareStudio() {
  const to = swRecipient.value.trim() || 'Dear Friend';
  const from = swSender.value.trim() || 'Best wishes';
  const msg = swMessage.value.trim() || 'Happy New Year 2027!';
  swPreviewTo.textContent = `${to},`;
  swPreviewBody.textContent = msg;
  swPreviewFrom.textContent = `— ${from}`;
  const encoded = encodeURIComponent(buildShareText());
  const subject = encodeURIComponent('Happy New Year 2027! ✨');
  const emailAddr = swEmail.value.trim();
  swEmailBtn.href = `mailto:${encodeURIComponent(emailAddr)}?subject=${subject}&body=${encoded}`;
  swWaBtn.href = `https://wa.me/?text=${encoded}`;
}

[swRecipient, swSender, swEmail, swMessage].forEach((el) => el.addEventListener('input', updateShareStudio));
document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    swMessage.value = btn.getAttribute('data-preset');
    updateShareStudio();
    SoundEngine.chime(1.12);
  });
});

document.getElementById('sw-copy-btn').addEventListener('click', () => {
  const ta = document.createElement('textarea');
  ta.value = buildShareText();
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Wish copied with Tharu mark! Ready to paste ✨');
    spawnGlobalBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 36);
    SoundEngine.chime(1.2);
  } catch {
    showToast('Could not copy automatically');
  }
  document.body.removeChild(ta);
});

document.getElementById('sw-native-btn').addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Happy New Year 2027!', text: buildShareText() });
      SoundEngine.chime(1.18);
      return;
    } catch {}
  }
  document.getElementById('sw-copy-btn').click();
});

document.getElementById('sw-burst-btn').addEventListener('click', () => {
  spawnGlobalBurst(window.innerWidth * 0.3, window.innerHeight * 0.35, 34);
  setTimeout(() => spawnGlobalBurst(window.innerWidth * 0.7, window.innerHeight * 0.3, 34), 160);
  setTimeout(() => spawnGlobalBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 40), 320);
  SoundEngine.chime(1.15);
});
updateShareStudio();