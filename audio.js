'use strict';

/* WEB AUDIO SOUNDSCAPE (AUTO SOUND ON + 1-TAP UNLOCK) */
const SoundEngine = {
  ctx: null,
  master: null,
  enabled: true,
  started: false,
  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
  },
  tryStart() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (this.ctx.state === 'running' && !this.started) {
      this.startPad();
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.linearRampToValueAtTime(0.15, now + 0.8);
      this.chime(1.05);
    }
  },
  toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    if (this.enabled) {
      if (!this.started) this.startPad();
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.linearRampToValueAtTime(0.15, now + 0.7);
    } else {
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.linearRampToValueAtTime(0, now + 0.4);
    }
    return this.enabled;
  },
  startPad() {
    this.started = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    filter.connect(this.master);
    [220, 277.18, 329.63, 440].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      g.gain.value = 0.09 / (i + 1);
      osc.connect(g);
      g.connect(filter);
      osc.start();
    });
  },
  chime(mult = 1) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 880, 1046.5];
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[Math.floor(Math.random() * notes.length)] * mult, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 1.9);
  }
};

const soundToggle = document.getElementById('sound-toggle');
const soundLabel = document.getElementById('sound-label');
const soundDot = document.getElementById('sound-dot');
soundToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const on = SoundEngine.toggle();
  soundLabel.textContent = on ? 'Sound: ON' : 'Muted';
  soundDot.classList.toggle('bg-gold', on);
  soundDot.classList.toggle('bg-mist/60', !on);
  soundToggle.classList.toggle('text-gold', on);
  soundToggle.classList.toggle('text-mist', !on);
  if (on) SoundEngine.chime(1);
});

SoundEngine.tryStart();
['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
  window.addEventListener(evt, () => SoundEngine.tryStart(), { once: true, passive: true });
});