# Raj Chovatiya · Portfolio

Personal site of Raj Chovatiya, AI Engineer. Built from scratch with:

- **React 19 + TypeScript + Vite 7**
- **Tailwind CSS 4**
- **Motion** (motion.dev) for scroll-linked text, the draggable desk, the dynamic-island menu, the timeline scrubber and the project viewer
- **anime.js 4** for the letter-by-letter name, role scrambles, counters and word reveals
- **Kokonut UI**: the command search inside the island menu (⌘K)

The look is warm paper with film grain, one loud accent colour, mono labels and blueprint rules. Five accents (Signal, Cobalt, Magenta, Forest, Violet) and a light/dark switch live in the island menu and wipe across the page in a circle.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Deploy

`vercel.json` tells Vercel to run `npm run build` and serve `dist/`. No other settings are needed.

## Editing content

All text, links, projects and experience live in `src/content.ts`. Project screenshots are in `public/media/img`. The original full-size files are kept in `data/`.

Kokonut UI components are in `src/components/kokonutui` (MIT; licence alongside).
