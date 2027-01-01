# Hot Wheels Hub & Collector Arcade

An interactive, zero-dependency, collector-grade **1:64 die-cast encyclopedia, market insights lab, personal garage tracker, side-by-side car comparator, and playable arcade** built with semantic HTML5, modern CSS3, vanilla ES2022+ JavaScript, custom inline SVG vehicle artwork, and HTML5 Canvas.

**Live Site:** [https://anuragmohantybyteiq-dev.github.io/hot-wheels-hub/](https://anuragmohantybyteiq-dev.github.io/hot-wheels-hub/)

> **Independent Fan Project Notice:** Hot Wheels Hub & Collector Arcade is an unofficial, non-commercial educational and entertainment showcase. It is **not affiliated with, endorsed by, or sponsored by Mattel, Inc.** Hot Wheels® and related marks belong to Mattel, Inc. Secondary-market prices shown across the app are illustrative modeled estimates.

---

## Features

1. **Portfolio-Inspired Design & Motion System (`portfolio-motion.js`)** — Draws directly from [`anurag-portfolio`](https://github.com/anuragmohantybyteiq-dev/anurag-portfolio): **4-accent live switcher** (*Vermilion*, *Cobalt*, *Emerald*, *Amber*), **Showroom Light & Pit Asphalt Dark** modes, subtle SVG paper grain, **`SignalField`** ambient canvas (dot grid, outer-wing shards, stepped chromatic bursts on clicks & theme shifts), **`BlurText`** hero reveal, **`ShinyText`** metallic eyebrow sweep, **`CountUp`** metrics, **`Magnet`** spring CTAs, diagonal **`.shimmer`** sweeps, **`SpotlightCard`** pointer glow, frosted sticky header with animated **`.nl`** underline nav spy, and staggered scroll reveals (all respecting `prefers-reduced-motion`).
2. **Types & Lines Guide (12 Product Lines)** — Compare Mainline, Treasure Hunt, Super Treasure Hunt, Car Culture, Boulevard, Team Transport, Red Line Club (RLC), Monster Trucks, Fast & Furious, Pop Culture, Track Stars, and Collector Sets / 5-Packs with rarity stars, retail bands, materials, wheel specs, and click-to-filter integration (plus status notes on *Silver Series*, discontinued *Hot Wheels id*, and wound-down *Virtual/NFT Garage*).
3. **Interactive Showroom Encyclopedia (42 Castings)** — Real-time search, wrapped category pills, rarity & era filters, `Featured (Studio 3D)` default sort + 7 more sort modes, **31 photorealistic 3D studio WebP renders** (`assets/cars/`, ~579 KB total) + sleek dark-anodized **CAD blueprint plinths** for the final 11 castings, Hero `‹ / ›` 3D Studio showcase switcher (12 flagships), **distinct `Chakra Petch` rarity/type font & `Space Mono` price font**, earned foil shimmer exclusively on TH/STH/Chase/RLC cards, and quick Garage/Wishlist toggles.
4. **3D Blister-Card Inspector Modal** — Flip between **Front** (artwork, stat bars, specs, Finish/Wheels/Body) and **Back** (dual-currency value bands, casting lore, collector pro tip, tags) with keyboard `F` flip, `Escape` close, pinned `×` close button, **"Compare"**, and direct **"Race This Car"** launch into Track Rush.
5. **Side-by-Side Versus Comparator** — Pick any two of the 42 castings head-to-head with mirrored battle bars across Speed, Acceleration, Handling, Boost, Weight, and Rarity Score plus USD/INR market value comparison and instant launch into Track Rush.
6. **Interactive Era Timeline (1968–Modern Era)** — Explore 6 historical eras from the Redline Sweet 16 through 2020s collector culture, innovations, retail context, and clickable castings from each era.
7. **Market & Rarity Lab** — Real published Mattel FY2025/2026 KPI highlights (`$1,749.7M` Hot Wheels billings, `56.5%` international share, India `12.0%` CAGR) and 4 live SVG/CSS charts focused strictly on Hot Wheels cars, rarity, prices, era output, and collector demographics.
8. **Collector Glossary** — Searchable 16-term field guide covering Base Codes, Case Codes (A–Q), Spectraflame, Real Riders, ZAMAC, Chase `0/5`, Short Cards, Tampos, Error Cars, and Circle Flame symbols.
9. **My Garage & Checklist Drawer (`localStorage`)** — Track Owned vs. Wishlist items, completion % progress bar, estimated portfolio value (USD / INR), 9 unlockable collector badges, **Export JSON**, **Import JSON**, and **Reset**.
10. **Playable Collector Arcade (2 Modes)**
   - **Track Rush (HTML5 Canvas Stunt Racer):** Pick any of the 42 castings (its Speed, Acceleration, Handling, Boost, Weight, and colors drive gameplay!). **Maximize/Fullscreen toggle (`M`)**, **manual Jump (`↑`/`W` or button)**, **twin plasma Shoot blasters (`F`/`X`/`Shift` or button, reloads over time & on Flame Coins)** destroying barriers & rival cars, 4-lane orange stunt track, boost pads, golden Flame Coins, airborne ramp jumps, oil slicks, nitro boost (`Space`), 3 lives, Web Audio API synthesized SFX (with Mute), keyboard + mobile touch/swipe controls, persistent high scores/distance, and badge unlocks.
   - **Collector Showdown (Trivia Quiz):** 15 verified questions with difficulty filters (`All`, `Easy`, `Medium`, `Hard`), 15-second countdown timer, streak multiplier (up to `4×`), instant explanations, and rank progression (*Peg-Hunt Rookie → Mainline Cruiser → STH Legend → RLC Vault Master*).

---

## Project Structure

```text
/home/antigravity/hot-wheels-hub/
├── index.html                      # Semantic HTML5 shell & accessibility landmarks
├── styles.css                      # Showroom & Pit Board + 4-accent design system + Chakra Petch / Space Mono
├── app.js                          # Complete vanilla JS app, 3D photo / CAD blueprint renderer, charts & arcade
├── portfolio-motion.js             # SignalField canvas, accent switcher, BlurText, ShinyText, Magnet, Spotlight
├── data-bundle.js                  # Synchronous window.HOTWHEELS_DATA mirror for file:// support
├── assets/cars/                    # 31 optimized 3D studio WebP renders (~579 KB total)
├── data/
│   └── hotwheels-catalog.json      # Source-of-truth dataset (12 lines, 6 eras, 42 cars, 15 quiz Qs)
├── BUSINESS_REQUIREMENTS.md        # Optimized executive BRD & functional requirements
├── README.md                       # This guide
└── docs/
    ├── market-research.md          # Global & India market sizing, taxonomy, competitors, compliance
    ├── content-guide.md            # Brand voice, editorial copy, timeline, glossary, arcade quips
    ├── data-analysis.md            # Schema docs, catalog statistics, valuation & telemetry plan
    ├── ui-ux-design-spec.md        # Design tokens, IA, wireframes, motion, accessibility spec
    └── engineering-architecture.md # Technical stack, state, localStorage schema, canvas engine design
```

---

## How to Run

### Option 1: Direct Open (No Server Required)
Open `index.html` directly in any modern browser. The app gracefully falls back to `data-bundle.js` (`window.HOTWHEELS_DATA`) when `fetch` is restricted on `file://`.

### Option 2: Local HTTP Server (Recommended)
```bash
cd /home/antigravity/hot-wheels-hub
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser. Over HTTP, the app loads live from `./data/hotwheels-catalog.json` (with `data-bundle.js` as a backup fallback).

---

## Validation Commands

```bash
# Validate catalog JSON
python3 -m json.tool data/hotwheels-catalog.json > /dev/null

# Syntax-check JavaScript modules
node --check app.js && node --check data-bundle.js
```
