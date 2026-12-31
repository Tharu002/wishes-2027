'use strict';

/* ESCAPE CLOSES OVERLAYS */
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeEssay();
    pDrawer.classList.remove('open');
    unsealModal.classList.remove('open');
  }
});

/* Apply saved personalization on load */
applyPrefs();