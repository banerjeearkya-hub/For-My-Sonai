# শুধু তোমার জন্য, সোনাই ❤️

A complete, luxury, mobile-first **Bengali birthday surprise website** made with love for **Nasrin** (*Sonai*) by **Arkya**.

---

## ✨ Features Included

- **Loading Screen**: Soft romantic heart loading screen in Bengali.
- **Cinematic Welcome Screen**: Full-screen pink & deep-red gradient, floating hearts, drifting rose petals, sparkles, and heart-burst reveal button.
- **Birthday Hero & Interactive Cake**: Heartfelt Bengali birthday greeting with an interactive tiered cake, flickering glowing candles, blowing-out smoke animation, confetti burst, and wish reveal.
- **Polaroid Photo Gallery**: Scrapbook-style responsive grid for 8 photos (`sonai-1.jpg` – `sonai-8.jpg`) with graceful luxury placeholders and a full-screen keyboard/touch-friendly lightbox.
- **Our Love Story Timeline**: Vertical glowing timeline with 5 editable chapter entries and scroll-triggered animations.
- **Why You Are Special**: 10 interactive 3D flip cards revealing romantic Bengali messages with a progress counter, Reveal All, and Reset controls.
- **A Letter From My Heart**: Animated pink envelope with wax heart seal opening onto lined stationery paper rendered in `Noto Serif Bengali`.
- **Secret Gift Surprise**: Luxury mystery gift box with satin champagne ribbon that pops open with confetti and reveals a heartfelt message.
- **Final Emotional Screen**: Cinematic deep burgundy-pink finale with glowing hearts, quote, signature (`ইতি, তোমার Arkya ❤️`), and beating heart centerpiece.
- **Floating Music Player**: Optional romantic background music (`public/music/our-song.mp3`) with play/pause, mute/unmute, animated sound bars, `sessionStorage` visit preference, and a gentle built-in Web Audio API piano music-box fallback when no MP3 is placed yet.
- **Mobile-First & WhatsApp Ready**: Built for 320px–desktop screens, Android Chrome, iPhone Safari, WhatsApp in-app browser, custom heart favicon, and Open Graph preview image (`public/og-preview.jpg`).

---

## 🗂️ Project Structure

```text
src/
  components/
    WelcomeScreen.jsx
    BirthdayHero.jsx
    PhotoGallery.jsx
    LoveTimeline.jsx
    SpecialReasons.jsx
    LoveLetter.jsx
    GiftSurprise.jsx
    FinalScreen.jsx
    MusicPlayer.jsx
    FloatingHearts.jsx
  data/
    birthdayContent.js
  styles/
    global.css
    animations.css
  App.jsx
  main.jsx

public/
  images/          # Put sonai-1.jpg ... sonai-8.jpg here
  music/           # Put our-song.mp3 here
  favicon.ico
  og-preview.jpg   # Open Graph preview image for WhatsApp
  404.html
```

---

## 🛠️ Personalizing Everything

All names, greetings, captions, timeline entries, 10 reasons, full love letter, secret gift message, and music settings live in one single file:

```text
src/data/birthdayContent.js
```

> **Important Name Rule:** Always keep the sender name as **`Arkya`** in English (`ইতি,\nতোমার Arkya ❤️`).

---

## 📸 Adding Your Photos

Place your photos inside `public/images/` using these exact filenames:

- `sonai-1.jpg`
- `sonai-2.jpg`
- `sonai-3.jpg`
- `sonai-4.jpg`
- `sonai-5.jpg`
- `sonai-6.jpg`
- `sonai-7.jpg`
- `sonai-8.jpg`

Missing photos automatically display an attractive romantic placeholder card with no broken image icons.

---

## 🎵 Adding Your Song

Place your MP3 file here:

```text
public/music/our-song.mp3
```

If the file is absent, the player gracefully switches to a soft, royalty-free Web Audio API romantic music-box lullaby with zero console errors.

---

## 🚀 Local Development & Build

```bash
npm install
npm run dev
```

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

---

## 🌐 Deployment

### Option 1: Vercel (Recommended)
1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import this repository.
3. `vercel.json` is already configured (Framework: **Vite**, Build: `npm run build`, Output: `dist`).
4. Click **Deploy**.
5. After deploying, update `og:image` and `twitter:image` inside `index.html` to your live HTTPS domain (e.g. `https://your-site.vercel.app/og-preview.jpg`) so WhatsApp shows the luxury preview thumbnail.

### Option 2: GitHub Pages
A workflow is already included at `.github/workflows/deploy.yml` and `package.json` includes `gh-pages`:

```bash
npm run deploy
```

Make sure **Settings → Pages → Source** is set to **GitHub Actions** (if using the workflow) or **`gh-pages` branch** (if running `npm run deploy`).

---

## ❤️ Note

Made with love for **Nasrin** (*Sonai*).

ইতি,
তোমার Arkya ❤️
