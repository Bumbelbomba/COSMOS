# COSMOS — Interactive Universe Encyclopedia

An interactive field guide to the observable universe, built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Vite 8**. Everything runs locally with no backend, no tracking and no external font or image requests at runtime: fonts are bundled through `@fontsource` and all 12 photographs live in `public/images/`.

Design direction: a **scientific instrument meets an editorial atlas** — deep-void `#04050a`, warm gold `#e6c58c`, electric blue `#7fa9ff`, aurora teal and ember accents; Space Grotesk for display, Inter for body copy, Instrument Serif italic for editorial notes and JetBrains Mono for telemetry labels. Planetary bodies, the orrery, the Milky Way map, galaxy types and the black-hole anatomy diagram are drawn in CSS and SVG rather than hot-linked images.

## Quick start

```bash
cd /home/nicolas/cosmos
npm install
npm run dev
```

Vite prints the local URL (by default <http://localhost:5173>). To test the production bundle locally:

```bash
npm run build
npm run preview     # http://localhost:4173
```

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and produce the static bundle in `dist/` |
| `npm run preview` | Serve the built `dist/` folder |
| `npm run typecheck` | Strict TypeScript check, no emit |
| `npm run test` | Run the Vitest suite once (62 tests in 11 files) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run lint` | Oxlint (see [Known caveats](#known-caveats)) |

## What's inside

| Chapter | Highlights |
| --- | --- |
| **01 · Home** | Animated star canvas, cinematic hero with a Webb First Deep Field porthole, live search, and the “Earth to the edge of everything” cosmic-scale explorer (logarithmic slider with seven landmarks, distance equivalents and light-crossing times). |
| **02 · The Solar System** | Clickable CSS-rendered orrery of the Sun and eight planets (pause on hover, Earth highlighted), live detail panel with expandable dossier of nine measurements plus field notes, facts and a source link per world. Reachable by click, planet chips or search (`Saturn`, `Earth`, …). |
| **03 · Galaxies** | Hubble-sequence tabs (spiral, elliptical, lenticular, irregular) with animated SVG glyphs and keyboard arrow navigation; a face-on Milky Way schematic marking the Sun’s orbit around Sgr A*; six famous-galaxy cards with real imagery. |
| **04 · Black Holes** | Numbered anatomy diagram (singularity, event horizon, photon sphere, accretion disk, relativistic jets) with selectable layers; a Schwarzschild-radius calculator spanning 1 to 2×10¹⁰ solar masses with presets (Earth-mass, Sun, Sgr A*, M87*, TON 618) and light-crossing time; discovery timeline and the EHT image of M87*. |
| **05 · Stars** | Interactive Hertzsprung–Russell diagram with twelve real stars on logarithmic temperature/luminosity axes; stellar evolution tracks for low-, Sun-like and massive stars; a section on supernovae, neutron stars and pulsars with Supernova 1987A. |
| **06 · Deep Space** | Nebula gallery (Carina, Orion, Helix, Crab) with a switchable stage; TRAPPIST-1 system explorer (seven planets, real periods and radii, habitable-zone markers, artist’s concept); notable exoplanets; cosmic structures from the cosmic web to the observable universe; five JWST discoveries. |

Global features:

- **Search overlay** (`⌘K` / `Ctrl+K`, or the header/footer buttons) across 80+ indexed objects with diacritic-insensitive ranking, arrow-key navigation, `Enter` to jump, and cross-section focus events (searching a star selects it in the HR diagram, a nebula opens its gallery card, a TRAPPIST planet selects it, and so on).
- **Navigation**: sticky glass header with scroll-progress bar, scroll-spy active chapter, smooth scrolling, a full-screen mobile menu with focus trap, and a keyboard “Skip to content” link.
- **Motion**: scroll reveals, staggered typography, counters, animated starfield; every animation is reduced or removed under `prefers-reduced-motion`.

## Tech stack

- React 19 + TypeScript 7 (`strict`, `noUnusedLocals`, `verbatimModuleSyntax`)
- Vite 8 (`@vitejs/plugin-react`)
- Tailwind CSS v4 via `@tailwindcss/vite` with design tokens in `src/index.css`
- Framer Motion for transitions and overlays
- Lucide React for icons
- Fonts: `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/jetbrains-mono`, `@fontsource/instrument-serif`
- Testing: Vitest 5, Testing Library (React, jest-dom, user-event), jsdom

## Project structure

```
cosmos/
├─ public/
│  ├─ favicon.svg             SVG favicon
│  ├─ apple-touch-icon.png    180×180 touch icon
│  ├─ og.jpg                  1200×630 social preview card
│  ├─ _headers                Security + cache headers (Cloudflare Pages)
│  ├─ robots.txt              Crawler permissions + sitemap
│  ├─ sitemap.xml             Canonical URL sitemap
│  └─ images/                 12 local WebP photographs (3.2 MB)
├─ src/
│  ├─ components/             Navbar, SearchOverlay, Footer, Starfield, Reveal, Counter,
│  │                          PlanetGlyph, HRDiagram, StarEvolution, TrappistSystem,
│  │                          BlackHoleAnatomy, BlackHoleCalculator, SectionHeading …
│  ├─ data/                   Typed datasets + copy: planets, galaxies, blackholes,
│  │                          stars, deepspace, navigation
│  ├─ hooks/                  useActiveSection, useLockBodyScroll, useFocusTrap
│  ├─ lib/                    search index & ranking, focus events, number formatters
│  ├─ sections/               Home, Hero, CosmicScale, SolarSystem, Galaxies, BlackHoles,
│  │                          Stars, DeepSpace
│  ├─ styles/planets.css      CSS planet bodies, rings, orrery animations
│  ├─ test/                   11 Vitest files (unit, component and app-level tests)
│  ├─ App.tsx                 Shell, skip link, global shortcuts
│  ├─ index.css               Tailwind theme tokens and global styles
│  └─ main.tsx
├─ index.html
└─ package.json
```

## Data and sourcing

All figures were written from primary NASA, ESA and EHT material and are linked in-context throughout the site:

- **Planetary fact sheets** — NASA NSSDC Planetary Fact Sheet (<https://nssdc.gsfc.nasa.gov/planetary/factsheet/>) and NASA Science planet/Sun pages (<https://science.nasa.gov/sun/>, `/mercury/`, …, `/neptune/`).
- **Galaxies and the Milky Way** — NASA Science, “Galaxies” (<https://science.nasa.gov/universe/galaxies/>); ESA/Gaia estimates for Milky Way mass and age; EHT Collaboration for M87* and Sgr A*.
- **Black holes** — NASA Science, “Black Holes” and “What happens when something gets too close to a black hole?”; LIGO Scientific Collaboration (GW150914); Event Horizon Telescope (<https://eventhorizontelescope.org/>).
- **Stars** — NASA Science, “Stars” (<https://science.nasa.gov/universe/stars/>); stellar parameters compiled from standard astronomical references (temperatures, luminosities, masses rounded for display).
- **Exoplanets and deep space** — NASA Exoplanets (<https://science.nasa.gov/exoplanets/>); NASA Science, “Webb” and “First Images” (<https://science.nasa.gov/mission/webb/first-images/>); TRAPPIST-1 discovery and follow-up data from NASA/JPL-Caltech.
- **Cosmology** — NASA/ESA/Planck-era concordance figures (≈13.8 billion years, ≈93 billion light-years observable diameter, ≈2 trillion galaxies).

Calculations are done in code with defined constants: the event-horizon radius uses r<sub>s</sub> = 2GM/c² ≈ 2.953 km per solar mass; the light-year uses the exact Julian year (365.25 days × 299,792.458 km/s); the HR diagram places stars by measured temperature and logarithmic luminosity; the cosmic-scale explorer interpolates logarithmically between seven landmarks from Earth (12,756 km) to the observable universe (93 billion light-years).

**Accuracy note:** sizes, distances and masses are rounded for readability and the orrery, galaxy glyphs, black-hole diagram and HR marker sizes are explicitly labelled schematic. COSMOS is an independent educational project, not affiliated with NASA or ESA.

## Image credits

All photographs are stored locally as optimized WebP files and credited in the interface beside each object.

| File | Subject | Credit |
| --- | --- | --- |
| `deep-field.webp` | Webb’s First Deep Field (SMACS 0723) | NASA, ESA, CSA, STScI |
| `carina.webp` | Cosmic Cliffs, Carina Nebula (NGC 3324) | NASA, ESA, CSA, STScI |
| `orion.webp` | Orion Nebula (M42) in infrared | NASA/JPL-Caltech |
| `helix.webp` | Helix Nebula (NGC 7293) | NASA/JPL-Caltech |
| `crab.webp` | Crab Nebula (M1) | NASA, ESA, Hubble |
| `andromeda.webp` | Andromeda Galaxy (M31) | NASA/ESA, Hubble |
| `whirlpool.webp` | Whirlpool Galaxy (M51) | NASA/ESA, Hubble |
| `sombrero.webp` | Sombrero Galaxy (M104) | NASA/JPL-Caltech, Spitzer |
| `m87.webp` | First image of M87* | Event Horizon Telescope Collaboration, CC BY 4.0 |
| `antennae.webp` | Antennae Galaxies (NGC 4038/4039) | NASA/ESA, Hubble |
| `supernova-1987a.webp` | Supernova 1987A remnant | NASA, ESA, P. Challis & R. Kirshner (CfA) |
| `trappist.webp` | Artist’s concept of the TRAPPIST-1 system | NASA/JPL-Caltech |

The M87* image is used under CC BY 4.0 (<https://creativecommons.org/licenses/by/4.0/>); the credit is shown in the interface and in this README. NASA/ESA/STScI/JPL-Caltech imagery is used for educational purposes with credit as requested by the source archives.

## Accessibility and motion

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`, labelled sections, descriptive `alt` text and `aria-label`s on icon-only controls.
- Search is a modal combobox/dialog with a focus trap, `Escape` to close, focus restoration to the trigger, and `aria-activedescendant` on options.
- Tabbed galaxy types use `role="tablist"`/`tab`/`tabpanel` with arrow-key navigation; toggle states use `aria-pressed`/`aria-expanded`; live regions announce planet and star selection changes.
- Visible gold focus rings, a skip link, touch targets of at least ~36 px, and horizontal overflow clipped so decorative glow layers never create sideways scroll.
- `prefers-reduced-motion: reduce` disables smooth scrolling, canvas star animation, Framer Motion transitions and the auto-rotating orrery.

## Responsive verification

Checked with headless Chromium (Playwright) at **1440×900** and **390×844** (DPR 2, touch): no console errors or failed requests, all images decoded, `scrollWidth === clientWidth` at both sizes, and interactive flows exercised — search (`Ctrl+K` → Saturn, Betelgeuse, Crab Nebula, Event horizon, TRAPPIST-1 f, M87*), mobile menu open/navigate, galaxy tabs, HR star selection, black-hole presets, TRAPPIST planet switching, nebula switching and the expandable planet dossier.

## Automated tests

```bash
npm run typecheck
npm run test
npm run build
```

The Vitest suite covers the search ranking and overlay behaviour, formatters, the orrery/detail panel/dossier, black-hole anatomy and calculator math, galaxy tabs and Milky Way map, HR diagram and star evolution, nebula gallery, TRAPPIST system, and the full app shell (skip link, mobile navigation, global shortcut). jsdom lacks `matchMedia`, `IntersectionObserver`, `ResizeObserver`, `scrollIntoView` and canvas 2D, so minimal mocks live in `src/test/setup.ts` with reduced motion forced on for deterministic renders.

## Deployment

- **Live site:** <https://cosmos-c5k.pages.dev/> — Cloudflare Pages, free plan, no Functions, no runtime environment variables, no backend.
- **Source code:** <https://github.com/Bumbelbomba/COSMOS> — public GitHub repository, branch `main`.
- **Project:** Cloudflare Pages project `cosmos`, production branch `main`, connected to the GitHub repository `Bumbelbomba/COSMOS`. Pushes to `main` trigger an automatic build and production deployment; pull requests and other branches can create preview deployments.
- **Manual redeploy (fallback):** `npm run build && npx wrangler pages deploy dist --project-name=cosmos --branch=main`
- **Cloudflare Pages Git build settings:**
  - Repository: `Bumbelbomba/COSMOS`, production branch `main`
  - Framework preset: `None` (build command and output directory are set explicitly)
  - Build command: `npm run build`
  - Build output directory: `dist`
  - Root directory: `/`
  - Node.js version: `22` (detected automatically from `.nvmrc`; `NODE_VERSION=22` is also set for production and preview)
  - Environment variables: `NODE_VERSION=22`; no secrets or runtime config
- **Production files copied from `public/`:**
  - `_headers` — CSP (`default-src 'self'`, `font-src 'self' data:`, inline styles allowed for React/Framer Motion), HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; immutable one-year caching for hashed `/assets/*`, one-week caching for `/images/*`.
  - SPA routing — the site is a single scrolling document with no top-level `404.html`, so Cloudflare Pages automatically serves `index.html` for unknown paths (a navigation to `/some/deep-link` returns the app shell). No `_redirects` file is needed; the earlier `/* /index.html 200` rule was ignored by Pages as an infinite loop and has been removed.
  - `robots.txt` + `sitemap.xml` — point to the production URL.
  - `og.jpg` + `apple-touch-icon.png` — social preview and touch icon.
- **Metadata in `index.html`:** title, description, canonical URL, Open Graph, Twitter `summary_large_image`, robots, theme color, SVG favicon, preloaded hero image.
- **Deployment verification (2026-12-19):** a push to `main` triggered a `github:push` production build that succeeded; the live URL returned HTTP 200 with the security headers, deep-link SPA fallback and immutable asset caching, and passed Playwright checks at desktop, mobile and reduced-motion settings (0 console errors, 0 failed requests, 0 broken images).

## Known caveats

- **Oxlint on this machine:** `npm run lint` aborts with `Illegal instruction (core dumped)` on this laptop’s Celeron N4500 CPU. This is an environment/toolchain limitation rather than a lint finding; `npm run typecheck` (strict TypeScript) and the full test suite pass. On a different machine `npm run lint` should run normally with the included `.oxlintrc.json`.
- **Bundle size:** the single JS chunk is ~615 kB (~188 kB gzipped) including Framer Motion; Vite prints a chunk-size advisory but the build succeeds. Route-level code splitting is not used because the site is a single scrolling atlas.
- **Smooth scrolling in tests:** jumping from Deep Space to the Solar System via search scrolls several thousand pixels smoothly; automated checks should wait for the scroll to settle before measuring positions.
- **Fonts and network:** nothing is fetched at runtime. Re-running `npm install` requires network access once to populate `node_modules`.
