'use strict';

/* 8. WISH CARDS & READING DRAWER */
const ESSAYS = [
  {
    index: '01 / Joy',
    title: 'Endless Laughter',
    subtitle: 'Here is to the loud laughs and quiet smiles.',
    body: [
      'May 2027 bring you hundreds of small, ordinary moments that unexpectedly turn into your favorite memories.',
      'I hope you find yourself laughing until your sides hurt with people who truly get you—and smiling quietly to yourself because life feels good.',
      'Celebrate every win this year, no matter how small. You earned every bit of joy coming your way.'
    ]
  },
  {
    index: '02 / Growth',
    title: 'Bold New Chapters',
    subtitle: 'Trust your talent and chase the big dreams.',
    body: [
      'A brand new year is a clean canvas. Try the idea you have been putting off, learn the skill that excites you, and bet on yourself.',
      'Even when the path feels uncertain, every step forward counts. You are capable of far more than you realize.',
      'May 2027 reward your hard work with growth, confidence, and breakthroughs you will be proud of.'
    ]
  },
  {
    index: '03 / Peace',
    title: 'Warmth & Friendship',
    subtitle: 'Good health, calm mornings, and loyal hearts.',
    body: [
      'Above everything else, I wish you peace of mind and good health throughout every season of 2027.',
      'May your circle stay filled with kindness, honesty, and friends who show up for you just as warmly as you show up for them.',
      'Take time to rest, breathe, and enjoy the present moment—you deserve a year that feels gentle as well as exciting.'
    ]
  },
  {
    index: '04 / Adventure',
    title: 'Unforgettable Moments',
    subtitle: 'Say yes to the stories you will love telling.',
    body: [
      'May 2027 surprise you in the best ways—new places to see, exciting projects to build, and happy plot twists around the corner.',
      'Take more photos of the sunset, say yes to spontaneous plans, and keep your curiosity wide open.',
      'Cheers to a year that feels bright, brave, and completely unforgettable. Happy New Year from Tharu!'
    ]
  }
];

const essayDrawer = document.getElementById('essay-drawer');
function openEssay(idx) {
  const e = ESSAYS[idx];
  if (!e) return;
  document.getElementById('drawer-index').textContent = e.index;
  document.getElementById('drawer-title').textContent = e.title;
  document.getElementById('drawer-subtitle').textContent = e.subtitle;
  document.getElementById('drawer-body').innerHTML = e.body.map((p) => `<p>${p}</p>`).join('');
  essayDrawer.classList.add('open');
  essayDrawer.setAttribute('aria-hidden', 'false');
  SoundEngine.chime(1.05);
}
function closeEssay() {
  essayDrawer.classList.remove('open');
  essayDrawer.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('.essay-card').forEach((card) => {
  card.addEventListener('click', () => openEssay(Number(card.dataset.essay)));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEssay(Number(card.dataset.essay));
    }
  });
});
document.getElementById('close-essay-drawer').addEventListener('click', closeEssay);
essayDrawer.addEventListener('click', (e) => { if (e.target === essayDrawer) closeEssay(); });