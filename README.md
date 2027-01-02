# Hot Wheels Archive (HUB.64)

An editorial, zero-dependency **1:64 die-cast archive, market data lab, personal garage checklist, side-by-side comparator, and playable Track Rush arcade** built with semantic HTML5, modern CSS3, vanilla ES2022+ JavaScript, and HTML5 Canvas.

**Live Site:** [https://anuragmohantybyteiq-dev.github.io/hot-wheels-hub/](https://anuragmohantybyteiq-dev.github.io/hot-wheels-hub/)

> **Independent Fan Archive Notice:** Hot Wheels Archive is an unofficial, non-commercial educational and hobby showcase. It is **not affiliated with, endorsed by, or sponsored by Mattel, Inc.** Hot Wheels® and related marks belong to Mattel, Inc. Secondary-market prices shown across the app are illustrative estimates.

---

## Highlights

1. **Automotive Print Monograph Design System** — Open-canvas Museum Rag light mode & Vault Carbon dark mode with `0px` architectural corners, chapter ink rules, hairline dividers, a heritage motorsport 4-accent switcher (*Signal Carmine*, *French Racing Blue*, *British Racing Green*, *Carrera Ochre*), active section nav indicator, and subtle fade reveals (respecting `prefers-reduced-motion`).
2. **5-Font Editorial Hierarchy** — `Instrument Serif` for monumental display headings, `IBM Plex Sans` for editorial prose & UI, **`Chakra Petch`** for rarity stamps & casting types, **`Space Mono`** (`tabular-nums`) for USD/INR prices, lot numbers & valuations, and `JetBrains Mono` for telemetry & arcade HUD readouts.
3. **Complete 42 / 42 Studio-Photographed Catalog** — All 42 iconic castings across 12 product lines feature optimized `720×405` WebP 3D studio renders (`assets/cars/`, **784.4 KB** total) with an unobstructed 15-plate Hero showcase, unboxed auction-lot tiles, real-time search, line/rarity/era filters, and 8 sort modes.
4. **Product Lines Specification Ledger (12 Tiers)** — Full-width Swiss ledger comparing Mainline, Treasure Hunt, Super Treasure Hunt, Car Culture, Boulevard, Team Transport, Red Line Club (RLC), Monster Trucks, Fast & Furious, Pop Culture, Track Stars, and Collector Sets / 5-Packs with monochrome rarity pips, retail bands, materials, wheel specs, and click-to-filter links (plus status notes on *Silver Series*, discontinued *Hot Wheels id*, and wound-down *Virtual/NFT Garage*).
5. **3D Flip Spec Sheet & Provenance Modal** — Flip between **Specifications** (studio photo, stat bars, finish, wheels, construction, valuation) and **Provenance & Notes** (USD/INR bands, casting history, collector notes, tags) with keyboard `F` flip, `Escape` close, Compare, and direct Race launch.
6. **Side-by-Side Casting Comparator** — Compare any two of the 42 castings head-to-head across Speed, Acceleration, Handling, Boost, Weight, Rarity Score, and USD/INR estimated value bands.
7. **History Timeline (1968–Present)** — Six eras from the Redline Sweet 16 through modern collector culture, with innovations, retail context, and clickable era castings.
8. **Market & Rarity Data** — Published Mattel FY2025/2026 highlights (`$1,749.7M` billings, `56.5%` international share, India `12.0%` CAGR) and 4 SVG/CSS charts focused exclusively on Hot Wheels rarity, pricing, era output, and collector demographics.
9. **Glossary** — Searchable 16-term reference covering Base Codes, Case Codes (A–Q), Spectraflame, Real Riders, ZAMAC, Chase `0/5`, Short Cards, Tampos, Error Cars, and Circle Flame symbols.
10. **My Garage (`localStorage`)** — Track Owned vs. Wishlist items, completion progress, estimated portfolio value (USD / INR), 9 unlockable badges, **Export JSON**, **Import JSON**, and **Reset**.
11. **Playable Arcade (2 Modes)**
    - **Track Rush:** Pick any of the 42 castings (stats drive handling & speed). Includes **Maximize/Fullscreen (`M`)**, **manual Jump (`↑`/`W` or button)**, **twin hood blaster Shoot (`F`/`X`/`Shift` or button)**, **Nitro Boost (`Space`)**, steering (`←`/`→` or `A`/`D`), Pause (`P`), Web Audio SFX with Mute, mobile thumb controls, and persistent high scores.
    - **Collector Showdown (Trivia Quiz):** 15 questions with difficulty filters, 15-second countdown timer, streak multiplier, and instant explanations.

---

## Project Structure

```text
/home/antigravity/hot-wheels-hub/
├── index.html                      # Semantic HTML5 archive shell
├── styles.css                      # Editorial light/dark + 4-accent design system
├── app.js                          # Catalog controller, 42-photo map, charts, comparator & arcade
├── portfolio-motion.js             # Accent switcher, header scroll state, nav spy & subtle reveals
├── data-bundle.js                  # Synchronous window.HOTWHEELS_DATA mirror for file:// support
├── assets/cars/                    # 42 optimized 720×405 studio WebP renders (784.4 KB total)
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
