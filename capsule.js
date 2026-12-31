'use strict';

/* 11. WAX-SEALED TIME CAPSULE */
const VAULT_KEY = 'tharu_2027_capsules_v1';
let dispatches = [];
try { dispatches = JSON.parse(localStorage.getItem(VAULT_KEY) || '[]'); } catch {}

const vaultList = document.getElementById('vault-list');
const vaultCount = document.getElementById('vault-count');
const sealFeedback = document.getElementById('seal-feedback');
const unsealModal = document.getElementById('unseal-modal');

function renderVault() {
  vaultCount.textContent = `${dispatches.length} Stored`;
  if (dispatches.length === 0) {
    vaultList.innerHTML = `
      <div class="p-8 border border-dashed border-hairline rounded-2xl text-center">
        <p class="font-serif italic text-xl text-mist">No capsules sealed yet.</p>
        <p class="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mist/70">Write a joyful 2027 promise to save it here.</p>
      </div>`;
    return;
  }
  vaultList.innerHTML = dispatches.map((d, i) => `
    <div class="p-4 sm:p-5 border border-hairline bg-sapphire/50 rounded-2xl flex items-center justify-between gap-3 hover:border-gold/40 transition-colors">
      <div class="flex items-center gap-3.5 min-w-0">
        <div class="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-roseSpark to-[#9e3f3f] border border-champagne/50 flex items-center justify-center shadow ${i === 0 && d._fresh ? 'animate-seal' : ''}">
          <span class="font-mono text-[10px] font-medium text-ivory">27</span>
        </div>
        <div class="min-w-0">
          <p class="font-mono text-[9px] uppercase tracking-[0.18em] text-gold">${d.id}</p>
          <p class="text-sm text-ivory truncate">To: ${escapeHtml(d.to)}</p>
          <p class="font-mono text-[9px] uppercase tracking-[0.14em] text-mist">${d.date}</p>
        </div>
      </div>
      <button type="button" data-unseal="${i}" data-cursor="OPEN"
        class="min-h-[40px] px-4 py-2 border border-hairline rounded-full font-mono text-[9px] uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold transition-colors shrink-0">
        Open
      </button>
    </div>
  `).join('');

  vaultList.querySelectorAll('[data-unseal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = dispatches[Number(btn.dataset.unseal)];
      if (!d) return;
      document.getElementById('unseal-id').textContent = d.id;
      document.getElementById('unseal-to').textContent = d.to;
      document.getElementById('unseal-body').textContent = d.body;
      document.getElementById('unseal-date').textContent = `Sealed on ${d.date}`;
      unsealModal.classList.add('open');
      unsealModal.setAttribute('aria-hidden', 'false');
      SoundEngine.chime(0.92);
    });
  });
}

document.getElementById('dispatch-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const to = document.getElementById('dispatch-to').value.trim();
  const body = document.getElementById('dispatch-body').value.trim();
  if (!to || !body) return;
  const id = `CAP-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const date = new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  dispatches.forEach((d) => delete d._fresh);
  dispatches.unshift({ id, to, body, date, _fresh: true });
  try { localStorage.setItem(VAULT_KEY, JSON.stringify(dispatches.map(({ _fresh, ...rest }) => rest))); } catch {}
  document.getElementById('dispatch-to').value = '';
  document.getElementById('dispatch-body').value = '';
  renderVault();
  SoundEngine.chime(1.08);
  sealFeedback.textContent = `Sealed · ${id}`;
  sealFeedback.style.opacity = '1';
  setTimeout(() => { sealFeedback.style.opacity = '0'; }, 3000);
});

document.getElementById('close-unseal').addEventListener('click', () => {
  unsealModal.classList.remove('open');
  unsealModal.setAttribute('aria-hidden', 'true');
});
unsealModal.addEventListener('click', (e) => {
  if (e.target === unsealModal) {
    unsealModal.classList.remove('open');
    unsealModal.setAttribute('aria-hidden', 'true');
  }
});
renderVault();