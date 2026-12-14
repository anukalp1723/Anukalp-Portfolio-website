# Anukalp Jain — Portfolio

A dark-mode personal portfolio web application built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **GSAP ScrollTrigger**, and **Lenis** smooth scrolling — featuring an Apple-style scroll-scrubbed 60fps portrait sequence in the Hero section.

## Features

- **Scroll-Scrubbed Portrait Hero (`#hero`):** Sticky `100vh` viewport inside a `280vh` scroll runway rendering 120 preloaded `1600x900` WebP frames (`public/hero-frames/frame_0001.webp` – `frame_0120.webp`) onto a DPR-aware `<canvas>` with `object-fit: cover` math, edge vignette blending, and automatic `<video>` fallback.
- **Obsidian & Burnt-Orange Design System:** `#0A0A0A` obsidian canvas, `#131313` / `#171717` elevated surfaces with subtle hairline borders, `#F2541B` / `#FF5500` accents, and `Plus Jakarta Sans` + `Inter` typography.
- **Complete Interactive Sections:**
  - Floating pill navigation bar with active section tracking and responsive mobile drawer
  - 4-column production metrics strip
  - 3x2 Engineering Bento Grid (`01`–`05` + `06` burnt-orange quote card) with capability detail modals
  - Filterable / paginated Case Studies grid with interactive Project Case Study Modals
  - Monochrome Core Technologies & Platforms strip
  - Footer CTA & 4-column links with interactive Contact modal + one-click email copy
- **Single-File Content Config:** All personal copy, metrics, projects, stack, and social links live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

### Re-generating Hero WebP Frames

If you replace the source frames in `Man_turning_head_smiling_2a5298df_1080p-jpg-frames/`, run:

```bash
npm run prepare-frames
```

## Customization

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update:
- `SITE_CONFIG` (name, role, email, social URLs)
- `HERO_CONFIG` (headline, subtext, featured case study, frame settings)
- `METRICS`, `EXPERTISE_ITEMS`, `ENGINEERING_QUOTE`, `PROJECTS`, `TECH_STACK`, and `FOOTER_COLUMNS`

## Deployment

`vite.config.ts` uses `base: './'` and all public assets reference `import.meta.env.BASE_URL`, so the production build works out of the box on both **GitHub Pages** (including project subpaths) and **Vercel / Netlify**.

### GitHub Pages (Automatic)

1. Push this repository to GitHub with `main` as your default branch.
2. Open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and publishes `dist/`.

### Vercel / Netlify (One-Step)

Import the repository in Vercel or Netlify with:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
