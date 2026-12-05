# Manshi Kholi — Textile Design Portfolio

A React, Vite and TypeScript portfolio. The five-room camera journey pairs each authored layered SVG scene with the matching textile project details and gallery.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use the mouse wheel, touch swipe, or the up/down arrows to move between the intro and four textile project rooms. The sequence loops from the last room back to the intro. Each room's portal leads to the next one. Enter a project with its button or Enter; close the detail preview with Escape. The sound toggle is off by default.

## Build

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Deploy

- **Vercel:** Import this repository, keep the build command `npm run build`, and set the output directory to `dist`.
- **Netlify:** Create a site from the repository, use `npm run build` as the build command and `dist` as the publish directory.

Project and profile text lives in `src/data/content.ts`; artwork pages and colour palettes are indexed in `src/data/assets.ts`. The current 41-page portfolio PDF is available from `public/portfolio-2026.pdf`; its embedded images are optimized for sharing while retaining selectable text.

## Project map

- `src/App.tsx` — room sequence, camera navigation and preview overlays
- `src/styles.css` — room transitions, palette styling and responsive layout
- `src/data/content.ts` — portfolio biography, education, recognition and projects
- `src/data/assets.ts` — project artwork paths, image descriptions and colour palettes
- `public/images/<project-slug>/` — extracted WebP portfolio pages
- `public/portfolio-2026.pdf` — downloadable screen-optimized portfolio copy
