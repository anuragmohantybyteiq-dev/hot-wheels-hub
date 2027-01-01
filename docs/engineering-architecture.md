# Engineering Architecture — Hot Wheels Hub & Collector Arcade

**Document Owner:** Senior Product Engineer  
**Project:** Hot Wheels Hub & Collector Arcade  
**Root Path:** `/home/antigravity/hot-wheels-hub/`  
**Status:** Architecture Specification (v1.0)  
**Target Runtime:** Modern Evergreen Browsers (Chrome, Firefox, Safari, Edge — Desktop & Mobile down to 360px)

---

## 1. Technical Stack & Architectural Rationale

The application is engineered as a **zero-build, zero-dependency, vanilla HTML5 / CSS3 / ES2022+ web application** paired with a dual-mode JSON data layer (`fetch` + pre-bundled JS fallback).

| Layer | Technology Choice | Rationale |
| :--- | :--- | :--- |
| **Markup & Semantics** | Semantic HTML5 | Single `<h1>`, landmark regions (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), full ARIA labeling, native SEO indexing. |
| **Styling & Design System** | Vanilla CSS3 with Custom Properties | Exact control over Showroom Light / Pit Dark theme tokens, tactile blister-card elevation, foil shimmer animations, CSS Grid/Flexbox responsiveness, and `prefers-reduced-motion` support. |
| **Application Logic** | Vanilla ES2022+ JavaScript (`app.js`) | Zero framework overhead, sub-100ms time-to-interactive, straightforward DOM diffing/rendering, and complete transparency for debugging and auditing. |
| **Vehicle Artwork** | Procedural Inline SVG Renderer | Custom SVG silhouettes keyed by `silhouetteType` (`muscle`, `supercar`, `jdm`, `truck`, `monster`, `futuristic`, `classic`, `popculture`, `transport`, `track`), tinted dynamically with each casting's `hexColor`, `accentColor`, and `wheelType`. Guarantees zero broken images and crisp scaling at any DPR. |
| **Data Visualization** | Procedural SVG & Canvas Charts | Zero external charting library bloat; renders rarity distribution, value-range comparisons, era output trends, and collector demographics directly from `data/hotwheels-catalog.json` + `marketStats`. |
| **Arcade Game Engine** | HTML5 2D `<canvas>` + Web Audio API | Fixed/clamped delta-time `requestAnimationFrame` loop for **Track Rush** with HiDPI DPR scaling, lane physics, jump arcs, particles, and synthesized audio (no external audio assets required). |
| **Data Layer** | `data/hotwheels-catalog.json` + `data-bundle.js` | Attempts `fetch('./data/hotwheels-catalog.json')` over HTTP and gracefully falls back to `window.HOTWHEELS_DATA` when opened directly via `file://`. |
| **Persistence** | Browser `localStorage` | Instant client-side storage for Garage ownership, wishlist, theme, currency (`USD`/`INR`), audio mute, Track Rush records, quiz high scores, and unlocked collector badges. |

### Why No Build Step or External CDNs?
- **Offline & `file://` resilience:** Users can double-click `index.html` or serve the directory statically via Python, Nginx, GitHub Pages, or Netlify without running `npm install` or a bundler.
- **Zero broken-asset risk:** Google Fonts are loaded opportunistically with graceful system font stacks, and every vehicle illustration, icon, chart, and audio cue is generated locally.
- **Performance:** Total initial payload stays tiny, ensuring near-instant paint on mobile networks.

---

## 2. File & Module Architecture

```text
/home/antigravity/hot-wheels-hub/
├── index.html                      # Semantic document shell, sections, modal & drawer anchors
├── styles.css                      # Design tokens, light/dark themes, blister-card UI, responsive rules
├── data-bundle.js                  # Synchronous window.HOTWHEELS_DATA mirror of hotwheels-catalog.json
├── app.js                          # Modular IIFE/namespace application controller & subsystems
├── README.md                       # Project overview, docs map, run instructions, feature guide
├── BUSINESS_REQUIREMENTS.md        # Optimized BRD (Content Writer)
├── data/
│   └── hotwheels-catalog.json      # Source-of-truth dataset (categories, eras, cars, marketStats, quizQuestions)
└── docs/
    ├── market-research.md          # Market sizing, taxonomy, competitors, monetization
    ├── content-guide.md            # Brand voice, editorial copy, timeline, glossary, arcade quips
    ├── data-analysis.md            # Schema docs, catalog statistics, rarity analysis, telemetry plan
    ├── ui-ux-design-spec.md        # Color/type tokens, IA, wireframes, micro-interactions, accessibility
    └── engineering-architecture.md # This document
```

### Logical Subsystems inside `app.js`

```text
┌──────────────────────────────────────────────────────────────────────┐
│                           App Bootstrap                              │
│   loadCatalogData() -> hydrateState() -> bindEvents() -> renderAll() │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐      ┌─────────────────┐     ┌──────────────────┐
│  Data & Store │      │   UI Renderers  │     │  Interactive UX  │
│ - Catalog API │      │ - Hero Metrics  │     │ - Inspector      │
│ - Filters     │      │ - Lines Guide   │     │   Blister Flip   │
│ - Sort Engine │      │ - Car Grid      │     │ - Garage Drawer  │
│ - Garage CRUD │      │ - Era Timeline  │     │ - Toast Feed     │
│ - Badges      │      │ - Market Charts │     │ - Theme/Currency │
│ - Export/Reset│      │ - Collector     │     │ - Keyboard Nav   │
└───────────────┘      │   Glossary      │     └──────────────────┘
                       └─────────────────┘
                                │
                                ▼
        ┌───────────────────────────────────────────────┐
        │                  Arcade Hub                   │
        │  ┌─────────────────────┐  ┌────────────────┐  │
        │  │  Track Rush Engine  │  │   Collector    │  │
        │  │  - Canvas Renderer  │  │   Showdown     │  │
        │  │  - Lane Physics     │  │   - 15 Qs      │  │
        │  │  - Boost/Jump/Crash │  │   - Timer      │  │
        │  │  - Particles & HUD  │  │   - Streak xN  │  │
        │  │  - Web Audio Synth  │  │   - Rank Badge │  │
        │  └─────────────────────┘  └────────────────┘  │
        └───────────────────────────────────────────────┘
```

### Procedural Vehicle Artwork Engine (`renderCarSVG(car, opts)`)
Each casting in the catalog specifies `silhouetteType`, `hexColor`, `accentColor`, and `wheelType`. The SVG generator maps each of the 10 silhouettes (`muscle`, `supercar`, `jdm`, `truck`, `monster`, `futuristic`, `classic`, `popculture`, `transport`, `track`) to bespoke multi-layer vector geometry:
- Subtle ground shadow ellipse & specular highlight band
- Painted body shell filled with a linear metallic gradient derived from `hexColor`
- Racing stripes / livery graphics tinted with `accentColor`
- Tinted cabin glass / windshield glare
- Custom wheel assemblies styled for `wheelType` (e.g., Redline rings, Real Riders thick sidewalls, 5-Spoke alloys, or oversized Monster Truck tires)
- Foil shimmer overlay restricted purely to high-tier cards (`Treasure Hunt`, `Super Treasure Hunt`, `Chase`, `RLC Exclusive`)

---

## 3. State Management

All runtime state lives in a single centralized `state` object inside `app.js`, updated through explicit action handlers that synchronize UI views and persist durable slices to `localStorage`.

```js
const state = {
  data: null,                   // Loaded catalog JSON (categories, eras, cars, marketStats, quizQuestions)
  dataSource: 'bundle',         // 'fetch' | 'bundle'
  theme: 'light',               // 'light' (Showroom) | 'dark' (Pit Dark)
  currency: 'USD',              // 'USD' | 'INR'
  muted: false,                 // Web Audio API mute preference

  // Encyclopedia filter/sort state
  filters: {
    search: '',
    categoryId: 'all',
    rarity: 'all',
    eraId: 'all',
    sort: 'popularity',         // 'popularity' | 'year-desc' | 'year-asc' | 'value-desc' | 'value-asc' | 'rarity-desc' | 'speed-desc'
  },

  // Active section sub-views
  selectedEraId: null,
  activeInspectorCarId: null,
  inspectorFlipped: false,
  garageTab: 'owned',           // 'owned' | 'wishlist' | 'badges'
  arcadeMode: 'track-rush',     // 'track-rush' | 'quiz'
  selectedRaceCarId: null,

  // Persisted collector data
  garage: {
    owned: [],                  // Array of car.id strings
    wishlist: [],               // Array of car.id strings
    unlockedBadges: [],         // Array of badge id strings
  },

  // Persisted arcade metrics
  arcadeStats: {
    bestScore: 0,
    bestDistance: 0,
    bestCoins: 0,
    racesPlayed: 0,
    totalCoins: 0,
    quizBestScore: 0,
    quizBestStreak: 0,
    quizzesCompleted: 0,
    topRank: 'Rookie Driver',
  },
};
```

### Derived Selectors (Pure Functions)
- `getFilteredCars()` — Applies case-insensitive search (matching name, series, designer, country, tags, rarity), category, rarity, and era filters, then sorts deterministically.
- `getPortfolioMetrics()` — Computes owned count, completion %, wishlist count, and aggregated min/max estimated portfolio value in both USD and INR.
- `getCarValueRange(car, currency)` — Normalizes `estValueUSD` / `estValueINR` for sorting, cards, inspector view, and Market Lab charts.
- `evaluateBadges()` — Idempotently evaluates unlock conditions whenever garage items change, a race finishes, or a quiz completes, triggering a celebratory toast only on newly unlocked badges.

---

## 4. `localStorage` Persistence Schema

All persisted keys share the versioned namespace prefix `hwh_` to prevent collisions and enable clean migrations or resets.

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `hwh_prefs_v1` | JSON Object | `{ theme: "light", currency: "USD", muted: false }` | Visual theme, currency toggle, and audio preference. |
| `hwh_garage_v1` | JSON Object | `{ version: 1, owned: [], wishlist: [], unlockedBadges: [], updatedAt: null }` | Collector's owned castings, wishlist castings, and unlocked badges. |
| `hwh_arcade_v1` | JSON Object | `{ version: 1, bestScore: 0, bestDistance: 0, bestCoins: 0, racesPlayed: 0, totalCoins: 0, quizBestScore: 0, quizBestStreak: 0, quizzesCompleted: 0, topRank: "Rookie Driver", lastCarId: null }` | Track Rush and Collector Showdown persistent records. |

### Export Format (JSON Download)
The **Export Garage** button generates a portable snapshot file (`hot-wheels-garage-YYYY-MM-DD.json`) containing:
```json
{
  "app": "Hot Wheels Hub & Collector Arcade",
  "schemaVersion": 1,
  "exportedAt": "2027-01-01T10:35:00.000Z",
  "summary": {
    "ownedCount": 5,
    "wishlistCount": 3,
    "completionPct": 11.9,
    "estPortfolioUSD": { "min": 120, "max": 240 },
    "estPortfolioINR": { "min": 10000, "max": 20000 }
  },
  "owned": ["twin-mill", "..."],
  "wishlist": ["..."],
  "unlockedBadges": ["..."],
  "arcadeStats": { "...": "..." }
}
```
Storage reads and writes are wrapped in `try/catch` blocks so private browsing or restricted storage environments degrade gracefully to in-memory state without runtime errors.

---

## 5. Arcade Game Engine Design (`Track Rush`)

**Track Rush** is an arcade lane-based stunt racer built on HTML5 `<canvas>` with a 2.5D top-down orange-track perspective.

### 5.1 Car-Stat Mapping
Every casting loaded from the encyclopedia physically alters gameplay feel:

| Catalog Stat (`1–100`) | Gameplay Parameter | Formula / Range |
| :--- | :--- | :--- |
| `speed` | Base & Max cruise velocity | `340 + (speed / 100) * 260` px/s |
| `acceleration` | Throttle recovery & ramp-up rate | `120 + (acceleration / 100) * 180` px/s² |
| `handling` | Lateral lane-switch spring speed | `9 + (handling / 100) * 11` rad/s |
| `boost` | Nitro thrust multiplier & charge rate | `1.38 + (boost / 100) * 0.37`× speed |
| `weight` | Invulnerability shield stability / knockback damping | Reduces oil-slick drift duration |

### 5.2 Loop, Timing & Physics
- Driven by `requestAnimationFrame(tick)`.
- Frame delta `dt` is clamped to `Math.min((now - lastTime) / 1000, 0.05)` so switching browser tabs never teleports obstacles or causes tunneling.
- **Responsive HiDPI Canvas:** Logical game coordinate space scales cleanly using `window.devicePixelRatio` via `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`.
- **4-Lane Orange Stunt Track:** Iconic hot-orange track deck with raised blue/chrome guard rails, scrolling distance chevron strips, lane seams, and subtle ambient speed lines during boost.
- **Entity Types:**
  - `coin` — Golden Flame / Treasure Hunt tokens (score + nitro charge + chime + sparkle burst).
  - `boostPad` — Chevron turbo strip triggering burst speed & streak glow.
  - `ramp` — Stunt jump zone launching the player car along a parabolic vertical arc (`z = sin(progress * Math.PI) * 1.0`), scaling the car sprite up while offsetting its cast shadow and granting temporary overhead clearance over ground hazards.
  - `rival` — Colored die-cast traffic cars moving slower down lanes with smooth spacing logic (guaranteed navigable lane openings at all times).
  - `barrier` — Track hazard cones/barriers requiring lane dodge or jump clearance.
  - `oil` — Dark slick causing brief lateral wobble/speed dip unless jumped or boosted through.
- **Lives & Shield:** Player starts with 3 lives. Hitting a hazard triggers brief invulnerability flicker (`1.5s`), screen-shake decay, spark particles, and Web Audio crash synth.
- **Progressive Difficulty:** Spawn cadence and rival speed ramp smoothly with distance traveled, keeping runs exhilarating without becoming unfair.
- **Controls:**
  - Desktop: `A`/`D` or `ArrowLeft`/`ArrowRight` (lane change), `Space` (Nitro Boost), `P` (Pause/Resume).
  - Mobile/Touch: Dedicated large on-screen Left, Boost, and Right tactile buttons + canvas swipe support.

### 5.3 Procedural Web Audio Synthesizer
- Instantiates `AudioContext` lazily on first user gesture (respecting browser autoplay policies).
- Generates synthesized tones for: lane tick, coin pickup (bright rising arpeggio), boost pad / nitro whoosh (filtered noise + pitch sweep), ramp launch, crash thud (low sine drop + noise burst), and badge fanfare.
- Controlled globally by a persistent Mute toggle.

### 5.4 Collector Showdown (Trivia Quiz)
- Uses the 15 catalog `quizQuestions`, shuffled per session.
- **15-second countdown timer** per question with visual progress bar.
- **Streak multiplier** (`1x` to `4x`) rewarding consecutive correct answers + speed bonus.
- Instant feedback revealing the `explanation` text before advancing.
- Final rank assignment based on percentage score:
  - `0–39%`: **Rookie Driver**
  - `40–69%`: **Mainline Hunter**
  - `70–89%`: **STH Legend**
  - `90–100%`: **RLC Master**

---

## 6. Market Lab Data Visualizations

All charts are rendered procedurally using crisp inline SVG and CSS layout directly from `hotwheels-catalog.json` (`cars` + `marketStats`), ensuring automatic light/dark theme contrast adaptation and hover/focus tooltips:
1. **Rarity Distribution Donut / Breakdown Chart:** Live count & share computed across all catalog cars.
2. **Estimated Value Range by Product Line (Range Bar Chart):** Min-to-max secondary-market bands updating instantaneously when toggling USD ↔ INR.
3. **Era Casting Output Trend (Area/Bar Chart):** Chronological evolution from 1968 Redline Era to the 2020s Modern Collector Era.
4. **Collector Demographic Split (Stacked/Horizontal Chart):** Kids, casual adults, and serious collectors modeled from market research findings.
5. **Competitor Landscape Table:** Compact comparison summarizing Hot Wheels Hub against adjacent platforms (Wiki/Fandom, Mattel Creations, CollectHW, HobbyDB, Mini GT/Tomica ecosystems).

---

## 7. Performance, SEO & Accessibility Architecture

### Performance
- **Single-pass DOM rendering** with `DocumentFragment` / batched `innerHTML` updates.
- **Event delegation** on catalog grids, category pills, and timeline tabs to keep memory footprint low.
- **Debounced search** (`80ms`) for crisp real-time filtering without jank.
- **Canvas pause lifecycle:** Automatically pauses `Track Rush` when the tab loses visibility (`visibilitychange`) or the user switches away from Arcade mode.
- **Zero layout shift (CLS):** Explicit aspect ratios on blister-card artwork frames, chart containers, and the game canvas.

### SEO
- Descriptive `<title>` and `<meta name="description">`, Open Graph metadata, and clean canonical structure.
- Exactly **one `<h1>`** in the hero section; logical `<h2>`/`<h3>` hierarchy across sections.
- Meaningful `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` landmarks.
- Unique, descriptive `id` attributes on all interactive controls for reliable accessibility linking and automated testing.

### Accessibility (WCAG AA)
- Minimum 4.5:1 text contrast across both Showroom Light and Pit Dark themes.
- Full keyboard operability: skip-to-content link, visible `:focus-visible` outlines, `Escape` closes active modals/drawers, arrow/enter navigation on interactive tabs and cards.
- Proper ARIA roles and states (`role="dialog"`, `aria-modal="true"`, `aria-pressed`, `aria-expanded`, `aria-live="polite"` for search counts, quiz feedback, and toast notifications).
- Respects `@media (prefers-reduced-motion: reduce)` by disabling foil shimmer sweeps, parallax tilts, and aggressive transitions.

---

## 8. Deployment & Verification Guide

### Local Preview
- **Direct file open:** Double-click `index.html` — loads seamlessly from `data-bundle.js`.
- **Local HTTP server:**
  ```bash
  cd /home/antigravity/hot-wheels-hub
  python3 -m http.server 8000
  ```
  Visit `http://localhost:8000` (uses `fetch('./data/hotwheels-catalog.json')` with `data-bundle.js` fallback).

### Production Static Hosting
Because there is no build step or backend requirement, any static host deploys the folder verbatim:
- **GitHub Pages:** Push `/home/antigravity/hot-wheels-hub/` to a repo branch and enable Pages at root.
- **Netlify / Vercel / Cloudflare Pages:** Set publish directory to `.` with no build command.
- **Nginx / S3 + CloudFront:** Serve static files with `gzip`/`brotli` compression and standard cache headers (`Cache-Control: public, max-age=3600` for JSON/JS/CSS).

### Data Update Workflow
Whenever `data/hotwheels-catalog.json` is edited:
1. Validate JSON: `python3 -m json.tool data/hotwheels-catalog.json > /dev/null`
2. Regenerate `data-bundle.js` directly from the JSON so `file://` mode stays in sync.
3. Syntax-check JavaScript: `node --check app.js && node --check data-bundle.js`
4. Run HTTP smoke test confirming `200 OK` across all assets.

---

*Note: Hot Wheels® is a registered trademark of Mattel, Inc. This project is an independent, fan-created educational and entertainment showcase with no affiliation, endorsement, or sponsorship by Mattel, Inc.*
