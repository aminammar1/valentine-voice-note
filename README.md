<p align="center">
  <img src="https://img.shields.io/badge/%F0%9F%92%95-made%20with%20love-ff69b4?style=for-the-badge" alt="Made with Love" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS 4" />
</p>

<h1 align="center">💌 A Voice Note For You</h1>

<p align="center">
  <i>A magical little web app that sends a voice note wrapped in love, puzzles, and pretty animations.</i>
</p>

<p align="center">
  <b>Because a simple "I love you" deserved something a little extra ♥</b>
</p>

---

## ✨ What Is This?

This is a **romantic surprise web app** — a one-of-a-kind digital love letter disguised as a mini game. It guides your special someone through a series of cute interactive challenges before revealing a personal voice note alongside a photo gallery.

> Think of it as: **love letter** meets **slot machine** meets **voice message** 💕

---

## 🎮 The Experience

The app flows through **5 dreamy stages**:

| Stage | What Happens |
|-------|-------------|
| 💖 **Entrance** | Animated starry sky with sweet intro texts that fade in |
| 🎰 **Name Slot** | A slot machine that spells out your name letter by letter |
| ♟️ **Love Slot** | Spin the reels — match 3 chess pieces to prove you *really* know them |
| 🔐 **Secret Gate** | A password gate that only *she* can unlock (hashed with SHA-256!) |
| 🎧 **Voice Note** | The grand reveal — a beautiful audio player with a photo slideshow |

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 16** | App framework & SSG |
| **React 19** | UI components |
| **Tailwind CSS 4** | Styling & design system |
| **Framer Motion** | Silky smooth animations |
| **Web Crypto API** | SHA-256 secret gate hashing |
| **Service Worker** | PWA support for offline use |

---

## 📁 Project Structure

```
app/
  layout.tsx          # Root layout with PWA meta & fonts
  page.tsx            # Stage orchestrator
components/
  Entrance.tsx        # Starry animated welcome screen
  NameSlot.tsx        # Letter-by-letter name reveal slot machine
  LoveSlot.tsx        # Sport emoji slot machine challenge
  SecretGate.tsx      # Password-protected gate (SHA-256)
  VoiceNoteCard.tsx   # Audio player + photo gallery
  RegisterSW.tsx      # Service worker registration
constants/
  index.ts            # All configurable texts, images & secrets
hooks/
  useAudioPlayer.ts   # Audio playback + progress tracking
  useSlotMachine.ts   # Reusable slot machine logic
utils/
  index.ts            # SHA-256, waveform gen, confetti, helpers
public/
  assets/audio/       # Your voice note goes here
  assets/gallery/     # Your photos go here
  icons/              # PWA icons
  manifest.json       # PWA manifest
  sw.js               # Service worker
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) and feel the love 💗

---

## 🎨 Customization

Everything personal lives in **`constants/index.ts`** — change it to make it yours:

```ts
export const YOUR_NAME = "AMINE";         // The name for the slot machine
export const GALLERY_IMAGES = [ ... ];     // Your photo paths
export const AUDIO_SRC = "...";            // Your voice note path
export const SECRET_HASH = "...";          // SHA-256 hash of her name
export const ENTRANCE_TEXTS = [ ... ];     // Intro messages
```

> 💡 To generate a new secret hash, run in your browser console:
> ```js
> crypto.subtle.digest("SHA-256", new TextEncoder().encode("hername"))
>   .then(b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2,"0")).join(""))
>   .then(console.log)
> ```

---

## 📱 PWA Ready

This app is installable as a Progressive Web App! It includes:

- `manifest.json` with app icons
- Service worker for offline caching
- Full-screen standalone mode
- Portrait orientation lock

---

## 🌐 Deploy on Vercel

Click the button or push to GitHub and connect to [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

> The app is fully static — no server needed. Just deploy and share the link 💌

---

<p align="center">
  <br />
  <i>Built with sleepless nights, butterflies, and way too much CSS blur ✨</i>
  <br /><br />
  <b>💕 forever yours ♥</b>
</p>