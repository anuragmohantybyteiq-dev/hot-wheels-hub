# Hot Wheels Archive (HUB.64)

An editorial, zero-dependency **1:64 die-cast archive, market data lab, personal garage checklist, side-by-side comparator, and playable Track Rush arcade** built with semantic HTML5, modern CSS3, vanilla ES2022+ JavaScript, and HTML5 Canvas.

**Live Site:** [https://anuragmohantybyteiq-dev.github.io/hot-wheels-hub/](https://anuragmohantybyteiq-dev.github.io/hot-wheels-hub/)

> **Independent Fan Archive Notice:** Hot Wheels Archive is an unofficial, non-commercial educational and hobby showcase. It is **not affiliated with, endorsed by, or sponsored by Mattel, Inc.** Hot Wheels® and related marks belong to Mattel, Inc. Secondary-market prices shown across the app are illustrative estimates.

---

## Highlights

1. **Dark Automotive Showroom Design System** — Full-site atmospheric obsidian `#08090B` showroom (with complete Light Mode parity) featuring dynamic per-car ambient aura glows (`--hero-aura`), giant fading `Barlow Condensed` section watermarks (`CATALOG`, `SERIES`, `HISTORY`, `MARKET`, `LEXICON`, `ARCADE`, `HUB.64`), dark-graded seamless studio photography, smoked-glass surfaces, animated SVG radial gauges, glowing vertical gradient Era bars, a heritage motorsport 4-accent switcher, active section nav indicator, and subtle scroll motion (respecting `prefers-reduced-motion`).
2. **Typography Hierarchy** — `Barlow Condensed` for monumental display headings & section watermarks, `IBM Plex Sans` for editorial prose & UI, **`Chakra Petch`** for rarity stamps & casting types, **`Space Mono`** (`tabular-nums`) for USD/INR prices, lot numbers & valuations, and `JetBrains Mono` for telemetry & arcade HUD readouts.
3. **Bespoke Dark-Stage Hero + Complete 42 / 42 Studio-Photographed Catalog** — **8 widescreen `1280×720` dark-stage hero plates** (`assets/hero/`, **324.6 KB** total) drive an interactive vertical chapter stepper (`Overview` radial rings, `Performance` 5-bar dyno histogram, `Provenance` USD/INR bands, `Gallery` plate switcher), backed by all 42 iconic castings across 12 product lines rendered as optimized `720×405` WebP studio photos (`assets/cars/`, **784.4 KB** total) with real-time search, line/rarity/era filters, and 8 sort modes.
4. **Product Lines Specification Ledger (12 Tiers)** — Full-width dark LED console ledger comparing Mainline, Treasure Hunt, Super Treasure Hunt, Car Culture, Boulevard, Team Transport, Red Line Club (RLC), Monster Trucks, Fast & Furious, Pop Culture, Track Stars, and Collector Sets / 5-Packs with glowing rarity pips, retail bands, materials, wheel specs, and click-to-filter links (plus status notes on *Silver Series*, discontinued *Hot Wheels id*, and wound-down *Virtual/NFT Garage*).
5. **3D Flip Spec Sheet & Provenance Modal** — Flip between **Specifications** (dark-graded studio photo, 3 radial SVG gauges, stat bars, finish, wheels, construction, valuation) and **Provenance & Notes** (USD/INR bands, casting history, collector notes, tags) with keyboard `F` flip, `Escape` close, Compare, and direct Race launch.
6. **Side-by-Side Casting Comparator** — Compare any two of the 42 castings head-to-head across Speed, Acceleration, Handling, Boost, Weight, Rarity Score, and USD/INR estimated value bands.
7. **History Timeline (1968–Present)** — Six eras from the Redline Sweet 16 through modern collector culture, framed by outlined ghost start-year watermarks, innovations, retail context, and clickable era castings.
8. **Market & Rarity Data** — Published Mattel FY2025/2026 highlights (`$1,749.7M` billings + 3 SVG radial KPI rings: `56.5%` international share, `12%` India market CAGR, `~33%` adult collector share) and 4 SVG/CSS charts including glowing vertical gradient Era output bars focused exclusively on Hot Wheels rarity, pricing, era output, and collector demographics.
9. **Glossary** — Searchable 16-term reference covering Base Codes, Case Codes (A–Q), Spectraflame, Real Riders, ZAMAC, Chase `0/5`, Short Cards, Tampos, Error Cars, and Circle Flame symbols.
10. **My Garage (`localStorage`)** — Track Owned vs. Wishlist items with an SVG radial **Completion Ring**, estimated portfolio value (USD / INR), 9 unlockable badges, **Export JSON**, **Import JSON**, and **Reset**.
11. **Playable Arcade (2 Modes)**
    - **Track Rush:** Pick any of the 42 castings with a 3-ring telemetry Pit Sidebar (stats drive handling & speed). Includes **Maximize/Fullscreen (`M`)**, **manual Jump (`↑`/`W` or button)**, **twin hood blaster Shoot (`F`/`X`/`Shift` or button)**, **Nitro Boost (`Space`)**, steering (`←`/`→` or `A`/`D`), Pause (`P`), Web Audio SFX with Mute, mobile thumb controls, and persistent high scores.
    - **Collector Showdown (Trivia Quiz):** 15 questions with difficulty filters, 15-second countdown timer, streak multiplier, and instant explanations.

---

## Project Structure

```text
/home/antigravity/hot-wheels-hub/
├── index.html                      # Semantic HTML5 archive shell
├── styles.css                      # Dark automotive showroom + light mode + 4-accent CSS
├── app.js                          # Hero showroom, catalog, charts, comparator, garage & arcade
├── portfolio-motion.js             # Accent switcher, header scroll state, nav spy & parallax
├── data-bundle.js                  # Synchronous window.HOTWHEELS_DATA mirror for file:// support
├── assets/
│   ├── hero/                       # 8 bespoke 1280×720 dark-stage hero WebPs (324.6 KB total)
│   └── cars/                       # 42 optimized 720×405 studio WebP renders (784.4 KB total)
├── data/
│   └── hotwheels-catalog.json      # Source-of-truth dataset (12 lines, 6 eras, 42 cars, 15 quiz Qs)
├── BUSINESS_REQUIREMENTS.md        # Executive BRD & functional requirements
├── README.md                       # This guide
└── docs/                           # Strategy, content, data, UX, and engineering documentation
```

---

## Run Locally & Validate

```bash
cd /home/antigravity/hot-wheels-hub
python3 -m http.server 8000
```

Validation checks:
```bash
python3 -m json.tool data/hotwheels-catalog.json > /dev/null
node --check app.js && node --check data-bundle.js && node --check portfolio-motion.js
```
