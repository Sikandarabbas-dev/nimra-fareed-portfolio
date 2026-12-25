# Nimra Fareed — Research Portfolio

Personal academic and research website. Next.js (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber · Framer Motion.

## Running locally

```powershell
npm install
npm run dev
```

The site runs at http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `$env:NEXT_DIST_DIR=".next-build"; npm run build` | Production build that leaves a running dev server alone |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run certificates` | Re-render the certificate PDFs to PNG |
| `npm run footer-image` | Regenerate the footer's abstract nanomaterial background (`public/images/footer-nanomaterial.jpg`) |

> **Don't run `npm run build` while `npm run dev` is live** — both write to `.next/`, and the build replaces the files the dev server is serving, which produces confusing `ENOENT … _document.js` errors. Either stop the dev server first, or set `NEXT_DIST_DIR` so the build writes elsewhere (see table above).

## Pages

`/` Home · `/about` · `/research` · `/publications` · `/experience` · `/contact`

## Where the content lives

All text and data sit in `src/content/`. Editing these files is the only thing needed to update the site — no layout work.

| File | Holds |
| --- | --- |
| `profile.ts` | Name, title, intro, biography, contact details, languages |
| `education.ts` | Degrees and academic achievements |
| `research.ts` | Thesis, objectives, synthesis, characterisation techniques, interests, software |
| `publications.ts` | Published papers (with DOI) and manuscripts under review |
| `experience.ts` | Professional roles and research engagements |
| `certificates.ts` | Certificate entries and their image paths |

### Adding a publication

Append an object to `publishedWorks` in `src/content/publications.ts`. The DOI drives the external link — the whole card opens `https://doi.org/<doi>` in a new tab.

For a manuscript still in review, append to `underReviewWorks` instead. Those entries deliberately have no DOI and render no link. When the paper is published, move the entry across and add the DOI.

### Adding a certificate

1. Put the original PDF in `source-documents/`.
2. Add an entry to the `CERTIFICATES` array in `scripts/extract-certificates.mjs`.
3. Run `npm run certificates` — it writes an unmodified page render to `public/certificates/`.
4. Append an object to `certificates` in `src/content/certificates.ts` (heading, one-line description, issuer, date, image path, pixel width/height, optional `verifyUrl`).

The certificate grid and lightbox pick it up automatically on Home and About.

## Source documents

`source-documents/` holds the original CV and certificate PDFs that every fact on the site is drawn from. Certificate images are page renders of those PDFs — the artwork is never redrawn or edited.

## 3D and motion

Three.js loads in its own async chunk (`src/components/three/index.tsx`) so it never blocks first paint. `Canvas3D` refuses to mount when WebGL is missing or the visitor has `prefers-reduced-motion: reduce`, and renders a static gradient instead. Scene geometry is instanced, device pixel ratio is capped, and each canvas only mounts once it approaches the viewport.

## Design tokens

Colours, fonts, type scale, radii and shadows are defined once in the `@theme` block of `src/app/globals.css`:

- Deep Teal `#102C35` · Ocean Teal `#175B64` · Soft Aqua `#62B6B0` · Warm Ivory `#F4F1E8` · White `#FFFFFF`

## Before deploying

`src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts` use the placeholder origin `https://nimrafareed.example`. Replace it with the real domain.
