# MARGAN_DAS

Personal portfolio of **Margan Das** — B.Tech Computer Science graduate (Class of 2026) from NIT Agartala and Full-Stack & AI Developer.

## Live Deployments

- **Custom Domain**: [https://www.margandas.in](https://www.margandas.in/)
- **Vercel**: [https://margan-das.vercel.app](https://margan-das.vercel.app)
- **GitHub Pages**: [https://mr-nobody003.github.io/MARGAN_DAS/](https://mr-nobody003.github.io/MARGAN_DAS/)
- **Cloudflare**: [https://margan-das.pages.dev](https://margan-das.pages.dev)

## Highlights & Features

- **Futuristic Boot & Splash Screen**: Two-phase dark HUD loader and pitch-black glowing ASCII `M` splash screen (`Loader.jsx`, `SplashScreen.jsx`) with instant skip support.
- **Interactive 3D Hero**: Lazy-loaded Spline 3D robot (`@splinetool/react-spline`) with mobile viewport suspension and a responsive two-column layout.
- **Scroll Choreography & Momentum**: Continuous scroll-scrubbed converging/diverging animations (`Framer Motion`), `Lenis` smooth momentum scrolling on desktop fine pointers, and a capture-phase animated gradient arrow cursor (`CustomCursor.jsx`).
- **Date-Driven Seasonal Themes**: Automatic occasion overlays based on the visitor's local date (`seasonalConfig.js`, `SeasonalOverlay.jsx`)—including `react-snowfall` + festive lights in December, Halloween particles in October, New Year sparkles, Spring blossoms, and Diwali embers.
- **Sections**:
  - **About**: Portrait card, 2026 graduate & current role summary, and 2×2 highlight grid.
  - **Experience**: Scroll-lit vertical timeline covering NIT Agartala (`Technical Assistant (Trainee)`), NIC (`Summer Intern`), and ONGC (`Winter Intern`).
  - **Projects**: Filterable project showcase (`All`, `AI & ML`, `Full-Stack`, `Interactive`) with bespoke SVG previews and mouse-tracking card spotlights.
  - **Skills & Contact**: Categorized technical arsenal bento grid, one-click clipboard email copy, and direct links.
- **PWA, Favicon & Social Previews**: Custom vector Neon ASCII `M` favicon (`favicon.svg`, `favicon.ico`, PNG sets), dark `#030712` `site.webmanifest` (`any` + `maskable` icons), and a `1200×630` Open Graph preview (`og-preview.jpg`).
- **Cloudflare Pages Ready**: Builds cleanly under Cloudflare Pages' 25 MiB per-file limit (`CF_PAGES=1`) by pruning oversized assets from `dist/` and fetching them from GitHub raw via `getLargeAssetUrl`.

## Repository Structure

```text
MARGAN_DAS/
├── .github/workflows/
│   ├── deploy.yml                 # GitHub Pages CI/CD workflow
│   └── cloudflare-deployment.yml  # Registers Cloudflare Pages in GitHub Deployments
├── CLIENT/                        # React + Vite + Tailwind CSS v4 frontend
├── SERVER/                        # C++ Crow + SQLite3 REST API (see SERVER/README.md)
└── DATABASE/                      # Database assets
```

## Getting Started (Frontend)

```bash
cd CLIENT
npm install
npm run dev
```

### Production Builds

```bash
# Standard build (Vercel / local preview)
npm run build

# GitHub Pages build (sets base to /MARGAN_DAS/)
GITHUB_PAGES=true npm run build

# Cloudflare Pages build (auto-detected via CF_PAGES=1; excludes >24 MiB files from dist/)
CF_PAGES=1 npm run build
```

For backend setup and API endpoints, see [SERVER/README.md](./SERVER/README.md).
