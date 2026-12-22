# kashish-portfolio

Live site: [kashishcrafts.github.io](https://kashishcrafts.github.io/)

A personal portfolio for Kashish Kalim Shaikh. Built with React, Vite, and Tailwind CSS v4, with Motion for animation, Lenis smooth scrolling, and self-hosted fonts. Nine projects, including the RAG prompt-injection evaluation suite.

## Run locally

```
npm install
npm run dev
```

Open the printed local URL (default http://localhost:5173).

## Build

```
npm run build
```

Output goes to `dist/`. Serve it with any static host (`npm run preview` for a local check).

## Design system

Read `DESIGN.md` — it is the contract for this project: tokens, type, spacing, radius, and hard rules. The page is built against it, and the anti-slop scanner (`npx @deliverwebsite/unslop lint src`) reports clean.

## What's inside

- Lenis smooth scrolling, wired to reduced-motion preference.
- A custom cursor (dot + trailing ring) on fine-pointer devices, hidden under reduced motion or touch.
- A scroll progress bar, film-grain overlay, and a structured grid background. No orbs, no glow blobs.
- Character-level masked word reveals on headings and clip-path image reveals on projects.
- A live terminal line in the hero that types and cycles commands. The only idle motion on the page.
- Magnetic buttons and 3D tilt cards using spring physics.
- Opaque surfaces with hairline borders; glass is reserved for the fixed nav chrome only.
- Animated counters with real numbers, a tools marquee, and a full keyboard-focusable, WCAG AA-contrast layout.

## Dev note

Appending `?motion=on` to the URL forces animations on even when the OS prefers reduced motion. Development-only hook; no effect in normal browsing.

## Design notes

- One accent (emerald) with one meaning: primary action and links. Chart series use extra hues only because they carry data.
- Space Grotesk for UI, JetBrains Mono for data, labels, and code. No second display face.
- Project screenshots in `public/work/` are real captures from the shipped repositories.
- Sentence case, no em dashes, no emoji icons, no invented metrics. Buttons name the action.
- Motion respects `prefers-reduced-motion` throughout.
