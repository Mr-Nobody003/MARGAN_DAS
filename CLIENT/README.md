# Portfolio Frontend (`CLIENT`)

Modern, responsive React + Vite frontend for **Margan Das's** portfolio.

## Tech Stack

- **Framework**: React 19, Vite 7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), `Inter` / `Outfit` / `JetBrains Mono`
- **Motion & Scrolling**: Framer Motion, Lenis (desktop fine-pointer momentum scrolling)
- **3D & Visuals**: `@splinetool/react-spline`, Three.js (`@react-three/fiber`, `@react-three/drei`), `react-snowfall`, `react-spinners`, `react-icons`
- **Analytics**: `@vercel/analytics`

## Directory Layout

```text
CLIENT/
├── public/
│   ├── legacy_icons/      # Backed-up original favicon & manifest icons
│   ├── models/            # 3D GLB assets (served via GitHub raw on Cloudflare Pages)
│   ├── favicon.svg        # Vector Neon ASCII "M" favicon
│   ├── og-preview.jpg     # 1200x630 Open Graph / WhatsApp link preview
│   ├── robot.splinecode   # Interactive 3D Hero scene
│   └── site.webmanifest   # Dark-mode PWA manifest
└── src/
    ├── assets/            # Portrait & organization logos (NITA, NIC, ONGC)
    ├── components/        # Navbar, Hero, About, Experience, Projects, Skills, Contact, Footer, Loader, SplashScreen, CustomCursor, SeasonalOverlay
    ├── hooks/             # useMediaQuery responsive hook
    ├── themes/            # Date-driven seasonal theme registry (seasonalConfig.js)
    └── utils/             # getLargeAssetUrl helper for Cloudflare Pages builds
```

## Scripts

```bash
npm run dev      # Start Vite dev server (--host)
npm run build    # Production build into dist/ with manualChunks splitting
npm run preview  # Preview dist/ locally
npm run lint     # Run ESLint
```

## Large Asset Handling (Cloudflare Pages)

Cloudflare Pages enforces a 25 MiB per-file asset limit. When `CF_PAGES=1` (automatically set by Cloudflare Pages) or `EXCLUDE_LARGE_ASSETS=true` is present during `npm run build`, `vite.config.js` removes any output file in `dist/` exceeding 24 MiB (`models/combat_robot.glb`), and `getLargeAssetUrl` resolves those paths to GitHub raw (`main` branch).
