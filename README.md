# Ace F. Dumandagan — Portfolio

Personal portfolio for Ace F. Dumandagan, a BS Computer Science student at Tangub City Global College. The site presents selected web, mobile, capstone, and practice projects alongside a downloadable resume and contact details.

Live site: https://ace12345-gwapo.github.io/portfolio-react/

## Features

- Responsive single-page layout with light and dark themes
- Holographic hero HUD with rotating theme backgrounds and a custom cursor
- Grouped technology marquee with a static reduced-motion/Save-Data fallback
- Featured project cards with detailed case-study modals
- About section, journey timeline, live statistics, and a full footer
- Project filtering with shareable section anchors
- Project detail modals and live demo links where available
- Resume preview and download
- Opt-in interface sound effects with persisted preference
- Reduced-motion and Save-Data support
- Accessible focus states, keyboard controls, and scroll locking for modals
- SEO metadata, font preloading, Open Graph image, sitemap, robots file, and JSON-LD profile data

## Tech Stack

- React 19 and TypeScript
- Vite 8
- Motion
- Lenis smooth scrolling
- Lucide and Simple Icons
- Fraunces and Plus Jakarta Sans, self-hosted
- Oxlint

## Getting Started

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Scripts

```bash
npm run dev       # Start the development server
npm run lint      # Run Oxlint
npm run build     # Type-check and create a production build
npm run preview   # Preview the production build locally
npm run deploy    # Build and publish dist to the gh-pages branch
```

## Project Structure

```text
src/
  assets/         Optimized portraits, resume, and decorative SVGs
  components/     Page sections, UI controls, and background scenes
  context/        Theme and sound providers
  data/           Central portfolio copy, links, and project data
  hooks/          Reusable interaction and animation hooks
  motion/         Shared Motion variants
public/           Static SEO, icon, and social preview assets
```

Most visible copy and links live in `src/data/portfolio.ts`. Update that file to change the hero, section headings, technology groups, project case studies, About content, navigation, footer, and contact details.

Background scenes can be previewed directly with the `?scene=` URL parameter, for example `?scene=synthwave` or `?scene=waves`.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which installs dependencies, runs lint, builds the site, and publishes `dist` to GitHub Pages.

The Vite base path is configured for the `/portfolio-react/` project site in `vite.config.ts`.

## Assets

Portraits are served as responsive WebP files. The 640px versions load initially, while the 1254px versions are only used in the full-size portrait viewer. The resume PDF is compressed and retains its text, links, and transparent portrait cutout.
