# cullermayeno.github.io

Sara Mayeno — artist portfolio (paintings, quilts & other work). A React
single-page app built with Vite and React Router, styled with the **Taupe
Portfolio** design system (`design/Taupe Portfolio/`). Deployed to GitHub Pages
at <https://cullermayeno.github.io>.

## Develop

```bash
npm install
npm run dev      # local dev server
npm test         # run the test suite (Vitest)
npm run build    # production build into dist/ (+ 404.html SPA fallback)
npm run preview  # serve the production build locally
```

## Adding artwork

**See the step-by-step guide: [docs/uploading-assets.md](docs/uploading-assets.md).**

In short: drop an image in `public/art/<medium>/` and add one object to the
matching JSON array — the galleries are driven entirely by these files:

- Paintings → `src/data/paintings.json`
- Quilts → `src/data/quilts.json`
- Other → `src/data/other.json` (currently empty)

Each object follows the design system's `Work` type (see
`design/Taupe Portfolio/components/index.d.ts`). Works are shown newest-first by
`year`; `id` is unique within its gallery and becomes the URL
(`/paintings/<id>`). Events are edited in `src/pages/Events.jsx`.

The three mediums are defined by the `collections` config in `src/data/index.js`,
which also generates the nav, routes, and home sections — adding another medium
is a data-only change.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs the tests,
builds, and publishes `dist/` to GitHub Pages. One-time repo setup:
**Settings → Pages → Build and deployment → Source: GitHub Actions.**

To serve from a custom domain (e.g. `mayeno.com`), add a `CNAME` file in
`public/` containing the domain and configure it under Settings → Pages.

## Project layout

```
public/art/<medium>/   artwork images, served as-is
src/data/*.json        the galleries' source of truth (+ index.js config)
src/components/         Layout + the ported Taupe Portfolio components
src/pages/             one file per route (Home, Bio, Gallery, WorkDetail, …)
src/styles/            design tokens, component CSS, and app shell CSS
src/test/              Vitest suite (data integrity, components, routing)
scripts/build-data.mjs one-time migration that seeded the JSON from assets/
.github/workflows/     GitHub Pages deploy
docs/                  contributor docs (how to upload assets)
design/Taupe Portfolio the design system this site is built from
assets/                archived originals from the old site (not deployed)
```

The original PHP site has been removed; its source photographs and descriptions
remain archived under `assets/` and are not part of the build. `scripts/build-data.mjs`
is the one-time migration that seeded the JSON arrays from `assets/`.
