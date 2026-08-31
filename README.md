# Goutham LM — Portfolio (Extraordinary Edition)

Single-page, award-worthy portfolio built with **Tailwind + GSAP + Three.js + Lenis** via CDN. No npm install, no build step — open `index.html` and it runs.

## 🚀 Run locally

Just double-click `index.html`, **or** for best results (Three.js/JSON loading works fully) run a tiny local server:

```powershell
# From this folder
python -m http.server 5500
# then open http://localhost:5500
```

Or with Node:

```powershell
npx serve .
```

Or use the **Live Server** VS Code extension → right-click `index.html` → "Open with Live Server".

## 📦 Deploy

- **GitHub Pages** — push to `techcodings/gouthamlm` and Pages will serve it directly (replace old `index.html`).
- **Vercel / Netlify** — drag-and-drop this folder.
- **Cloudflare Pages** — connect the repo.

## 🎨 What's inside

| Section | Highlights |
|---|---|
| Preloader | Terminal-style boot log + progress counter |
| Hero | Massive typography + Three.js particle field reacting to mouse |
| About | 4 animated stat counters |
| Skills | Bento grid: DE / AI-ML / Cloud / Languages / Full-Stack / DBs |
| **Pipeline** ⭐ | Interactive SVG medallion diagram (ADF → Bronze → Silver → Snowflake → Power BI) with flowing particles + click-to-detail |
| Projects | 9 real projects with metrics, stack chips, GitHub links |
| Timeline | 5 experience/education entries with tech stack |
| Awards | 8 trophy cards — SIH 2024, ML ShowDown, 3× Ideathon, etc. |
| Certifications | 8 verified certs (IBM, Cisco, Accenture, LinkedIn, Microsoft) |
| GitHub/Coding | Live stats for GitHub, LeetCode, HackerRank |
| Contact | Mailto form + magnetic social buttons |
| Footer | Live IST clock + Konami easter egg (↑↑↓↓←→←→BA → hidden SQL terminal) |

## 📝 Add your resume PDF

Drop your `resume.pdf` into this folder (root). The "Download Resume" button already points to `/resume.pdf`.

## 🎯 Tech stack (runtime, all CDN)

- Tailwind CSS v3 (Play CDN)
- GSAP 3.12.5 + ScrollTrigger
- Lenis 1.0.42 (smooth scroll)
- Three.js 0.160 (hero scene)
- Iconify (on-demand icons)
- Google Fonts: Inter · Geist Mono · Instrument Serif · Space Grotesk

## ✨ Easter egg

Type **↑ ↑ ↓ ↓ ← → ← → B A** anywhere → hidden terminal runs `SELECT * FROM goutham;`

---

Made with ❤️ in Coimbatore. Ping me: **lmgoutham8@gmail.com** · **+91 96006 73764**
