<div align="center">

# ✨ Wishes by Tharu — Cheers to 2027

**An interactive, mobile-responsive New Year 2027 greeting website** — crafted with warmth, midnight-sapphire & champagne-gold visuals, joyful Web Audio music, and smooth page animations.

[![Live Website](https://img.shields.io/badge/🌐_Live_on_Vercel-Visit_Now-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://wishes-2027-lac.vercel.app/)
[![HTML5](https://img.shields.io/badge/HTML5-Canvas_2D-ff9a8b?style=flat-square&logo=html5&logoColor=white)]()
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-ffe29f?style=flat-square&logo=javascript&logoColor=black)]()
[![Web Audio](https://img.shields.io/badge/Web_Audio_API-Procedural_Synth-f6c96e?style=flat-square&logo=audiomack&logoColor=white)]()

</div>

---

## 🌐 Live Website

👉 **[https://wishes-2027-lac.vercel.app/](https://wishes-2027-lac.vercel.app/)**

---

## 🎉 What's Inside

| Feature | Description |
| --- | --- |
| 🎆 **Interactive Fireworks & Bokeh Lanterns** | Tap or click anywhere in the hero sky (or lower down the page) to launch colorful willow firework bursts. |
| ⏳ **Live 2027 Countdown** | Switch between **Local Time** and **UTC**, complete with a live year progress bar. |
| 📖 **Warm Reflections & Reading Drawer** | Four New Year wish cards that open smoothly into a slide-over / bottom-sheet reading drawer. |
| 🌌 **Interactive Constellation Wish Sky** | Add your own glowing star wish to the 2027 sky and hover/tap stars to read wishes from Tharu. |
| 💌 **Time Capsule Vault** | Seal personal notes or promises for 2027 directly in your browser using `localStorage`. |
| 📤 **Send a Wish Studio** | Personalize a greeting with quick presets and share via **Email, WhatsApp, Instagram (Copy), or native Web Share** — every shared message automatically includes Tharu's copyright mark. |
| 🎵 **Joyful Music Box Soundscape** | Built with the **Web Audio API** (no external audio files needed) that plays a bright, cheerful C-major melody on the first tap/click. |
| ✨ **Page Pop-In Animation** | A sleek loader overlay with a spinning star, followed by a staggered spring pop-in entrance for the header, main content, and footer. |
| 🎨 **Smooth Animations & Responsive Design** | Scroll progress bar, blur-to-sharp reveals, spring pop-in modals, and a zero-lag custom cursor on desktop (disabled on mobile/touch devices). |
| ⚙️ **Personalize Card** | Customize the greeting line and sender name; saved automatically in your browser. |

---

## 📁 Project Structure

```text
wishes-2027/
├── index.html          # Main HTML structure
├── style.css           # Custom CSS, animations, cursor, loader
├── config.js           # Shared helpers, toast, reduced-motion checks
├── audio.js            # Web Audio music box & chime synth
├── ui.js               # Mobile menu, scroll progress, custom cursor, reveals
├── fireworks.js        # Hero fireworks, bokeh lanterns & global bursts
├── countdown.js        # Live 2027 countdown & year progress
├── essays.js           # Wish cards & reading drawer
├── sky.js              # Interactive constellation wish sky
├── share.js            # Send a Wish Studio (Email, WhatsApp, Copy, Share)
├── capsule.js          # Time Capsule vault (localStorage)
├── personalize.js      # Personalization drawer
├── main.js             # Escape key handling & apply saved preferences
└── README.md           # Project documentation
