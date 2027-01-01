# Hot Wheels Hub & Collector Arcade — UI/UX Design Specification

**Document Owner:** Senior UI/UX Designer (`@uiux-designer`)  
**Product:** Hot Wheels Hub & Collector Arcade (`/home/antigravity/hot-wheels-hub/`)  
**Status:** Ready for Engineering Handoff  
**Target Stack:** Semantic HTML5, CSS Custom Properties, Vanilla ES6+, Inline Custom SVG Art, HTML5 Canvas  
**Design Theme Codename:** *"Showroom & Pit Board"*  

---

## Table of Contents

1. [Design Philosophy & Anti-Cliché Manifesto](#1-design-philosophy--anti-cliché-manifesto)
2. [Visual Identity & Design System](#2-visual-identity--design-system)
3. [Information Architecture & Sitemap](#3-information-architecture--sitemap)
4. [Detailed Wireframes (Desktop & Mobile)](#4-detailed-wireframes-desktop--mobile)
5. [Component Specifications & Interactive States](#5-component-specifications--interactive-states)
6. [Micro-Interactions & Animation Spec](#6-micro-interactions--animation-spec)
7. [Arcade Game UX Loop](#7-arcade-game-ux-loop)
8. [Accessibility (WCAG 2.1 AA) Specification](#8-accessibility-wcag-21-aa-specification)
9. [Responsive Breakpoints & Layout Grid](#9-responsive-breakpoints--layout-grid)
10. [Engineering Handoff Token Reference](#10-engineering-handoff-token-reference)

---

## 1. Design Philosophy & Anti-Cliché Manifesto

Hot Wheels is not a sterile SaaS analytics product. Since 1968, its emotional DNA lives in **pegboard blister cards, snap-together orange plastic tracks, Spectraflame lacquer, chrome wheel hubs, and pit-lane timing boards**.

Every layout, surface, and interaction choice follows five core principles:

1. **Tactile Die-Cast Heritage over Flat SaaS Cards:** Every vehicle card echoes a real **1:64 pegboard blister card**—featuring a subtle die-cut J-hook punch accent at the top edge, a crisp cardback color stripe keyed to product line, a recessed glossy "blister bubble" housing the custom SVG vehicle silhouette, and structured spec telemetry printed cleanly below.
2. **Earned Spectacle (Foil Restraint Rule):** Standard Mainlines look clean, matte, and collectible. **Prismatic foil shimmer is strictly reserved for Treasure Hunt (TH), Super Treasure Hunt (STH), Chase (`0/5`), and RLC Exclusive castings.** When everything shines, nothing feels rare.
3. **Showroom Light + Pit Asphalt Dark:** No purple-on-black neon gradients, no glowing cyberpunk borders, no floating glassmorphism soup. The default **Showroom Light** theme mimics a sunlit collector's display wall (`#F8F5F0` warm gallery plaster + `#FFFFFF` cardbacks); **Pit Asphalt Dark** mimics a warm charcoal paddock floor (`#111317` + `#181C23` slate).
4. **Data Meets Play Without Seam:** The Encyclopedia, Market Lab, Personal Garage, and Arcade are one interconnected system. Filtering a car reveals its value trend; inspecting its blister card exposes its racing stats; clicking **"Race This Car"** drops that exact die-cast casting (color, silhouette, stats) straight onto the orange Track Rush lanes.
5. **Fast, Scannable Collector Telemetry:** Serious collectors scan year, series, wheel type, rarity, and value in under a second. All numbers use tabular monospace (`font-variant-numeric: tabular-nums`), clear `USD` / `INR` live switching, and unmistakable badge hierarchy.

### Explicit Anti-Patterns Avoided
| Cliché Avoided | What We Do Instead |
|---|---|
| Generic purple/indigo dark dashboard | Warm showroom plaster light (`#F8F5F0`) & warm asphalt-slate dark (`#111317`) |
| Glowing neon borders on every card | Solid 1px brushed-pewter borders (`#D8D2C8` / `#2E3542`) + directional physical shadows |
| Icon-stuffed bento box grids | Disciplined pegboard catalog grid + structured pit-board data strips |
| Stock photos or broken external image URLs | Custom inline SVG vehicle silhouettes dynamically colored per casting's `hexColor`, `accentColor`, and `silhouetteType` |
| Constant distracting animations | Calm gallery idle state; kinetic motion on hover/flip/race, honoring `prefers-reduced-motion` |
| Tiny `#FF5500` orange text on white | Racing orange `#FF5500` for track bars/buttons (with `#111317` ink text for `5.8:1` contrast); deepened `#C94100` for small orange links/labels on white (`4.95:1`) |

---

## 2. Visual Identity & Design System

### 2.1 Color Tokens

#### Core Brand Palette (Theme-Invariant Track & Heritage Accents)
| Token | Hex | Heritage Inspiration | Primary Usage |
|---|---|---|---|
| `--brand-orange` | `#FF5500` | Classic Snap-Track Orange | Primary CTAs (paired with `#111317` ink), active track lines, boost bar, active tab underline |
| `--brand-orange-hover` | `#E04A00` | Heated Track Stripe | Primary button hover/pressed state |
| `--brand-orange-text` | `#C94100` | Burnt Enamel | Small orange text labels/links on Light Showroom surfaces (`4.95:1` AA) |
| `--brand-cobalt` | `#0052CC` | Classic Cardback Blue | Secondary CTAs, heritage headers, era timeline markers, encyclopedia badges |
| `--brand-crimson` | `#D91E36` | Spectraflame Red | Alert/danger states, rival hazards, "STH / Rare" highlight tags, flame emblems |
| `--brand-chrome` | `#CBD5E1` | Brushed ZAMAC / Metal | Metallic trim, divider accents, blister highlight rim, neutral spec tags |
| `--brand-gold` | `#FBBF24` | Treasure Hunt Flame Gold | Arcade Flame Coins, streak multipliers, STH foil stops (dark surface) |
| `--brand-gold-text` | `#92400E` | Vintage Brass | Gold badge text on light surfaces (`7.09:1` AA) |
| `--brand-emerald` | `#047857` / `#34D399` | Owned Checkmark / TH Green | Garage "Owned" status (`#047857` on light `5.48:1`, `#34D399` on dark `9.67:1`) |

#### Theme Surface & Typography Tokens
| Token | Showroom Light (Default) | Pit Asphalt Dark | Purpose |
|---|---|---|---|
| `--bg-canvas` | `#F8F5F0` | `#111317` | Page background (warm gallery plaster / warm paddock asphalt) |
| `--bg-surface` | `#FFFFFF` | `#181C23` | Blister cardback, modal body, filter bar, data panels |
| `--bg-surface-alt` | `#EFEAE2` | `#202630` | Blister cavity recess, alternating table rows, pit-board readout strip |
| `--bg-elevated` | `#FFFFFF` | `#262D38` | Popovers, drawers, active segmented toggles, tooltips |
| `--bg-nav` | `rgba(248, 245, 240, 0.92)` | `rgba(17, 19, 23, 0.92)` | Sticky top navigation with subtle backdrop blur |
| `--border-subtle` | `#E4DFD6` | `#2A313D` | Card hairlines, section rules, table separators |
| `--border-strong` | `#C7C0B4` | `#3D4655` | Input borders, blister edge outline, button outlines |
| `--text-primary` | `#14181F` | `#F4F1EB` | Headings, car names, primary body (`16.36:1` light / `16.49:1` dark) |
| `--text-secondary` | `#4B5563` | `#A8B0BC` | Metadata, descriptions, axis labels (`7.56:1` light / `7.81:1` dark) |
| `--text-tertiary` | `#6B7280` | `#848E9D` | Placeholders, legal captions, subtle timestamps |
| `--accent-orange-fg` | `#C94100` | `#FF6B1A` | Inline orange links/eyebrows (`4.95:1` light / `6.00:1` dark) |
| `--accent-cobalt-fg` | `#0052CC` | `#5BA0FF` | Inline blue links/badges (`6.82:1` light / `6.44:1` dark) |
| `--accent-crimson-fg` | `#D91E36` | `#FF5C72` | Rare/alert inline text (`5.01:1` light / `5.72:1` dark) |

> **Critical Contrast Rule:** Never place pure white (`#FFFFFF`) body text on `#FF5500` orange (`3.21:1` fails AA). Primary `#FF5500` buttons MUST use deep asphalt ink (`#111317`) text (`5.80:1` AA pass), which also evokes black-on-orange race signage! Use `#FFFFFF` text on `#0052CC` Cobalt (`6.82:1`) and `#D91E36` Crimson (`5.01:1`).

#### Rarity & Finish Token System (Controls Card Chrome & Foil Eligibility)
| Rarity Tier | Cardback Header Band | Badge Palette | Foil Shimmer? | Signature Visual Cue |
|---|---|---|---|---|
| **Common** *(Mainline)* | Classic Cobalt-to-Orange pinstripe | `#EFF4FF` bg / `#0052CC` text (dark: `#1D2B44` / `#93C5FD`) | **NO** | Clean matte pegboard cardback |
| **Uncommon** *(Silver / Track)* | Brushed Aluminum `#CBD5E1` bar | `#F1F5F9` bg / `#334155` text | **NO** | Subtle horizontal hairline sheen (static) |
| **Rare** *(Car Culture / Boulevard)* | Matte Asphalt `#1F2937` bar | `#FDECEF` bg / `#B91C1C` text (dark: `#3B1820` / `#FCA5A5`) | **NO** | Double-stripe racing rim + "REAL RIDERS" chip |
| **Treasure Hunt (TH)** | Emerald-tinted Chrome bar | `#ECFDF5` bg / `#047857` text | **YES (Subtle)** | Low-contrast flame logo watermark + gentle silver sweep |
| **Super Treasure Hunt (STH)** | Spectraflame Crimson-Gold bar | `#FFF7ED` bg / `#9A3412` text + `#D91E36` dot | **YES (Signature)** | Diagonal gold/spectraflame holographic shimmer + rubber-tire rim icon |
| **Chase (`0/5` / Special)** | Obsidian `#111317` + Gold `#FBBF24` stripe | `#111317` bg / `#FBBF24` text | **YES (Signature)** | Diagonal obsidian foil ribbon in upper-right corner |
| **RLC Exclusive** | Prismatic Brushed Silver bar | `#1E293B` bg / `#E2E8F0` text + cobalt border | **YES (Holographic)** | Serial-number style stamp (`#XXXX / 30,000`) + prismatic border sheen |

---

### 2.2 Typography System

Three distinct typographic voices replicate authentic die-cast packaging: bold condensed headers, crisp modern reading copy, and precision spec telemetry.

```css
--font-display: 'Barlow Condensed', 'Oswald', 'Impact', 'Arial Narrow', sans-serif;
--font-body:    'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-mono:    'JetBrains Mono', 'IBM Plex Mono', 'SFMono-Regular', Menlo, monospace;
```

> **Graceful Offline Fallback:** Google Fonts (`Barlow Condensed` 700/800/900 italic, `Inter` 400/500/600/700, `JetBrains Mono` 500/700) are loaded non-blockingly (`display=swap`); if offline or opened via `file://`, system fallbacks preserve identical hierarchy and condensed punch.

| Role | Font Family | Size (Mobile → Desktop) | Weight / Style | Line Height | Tracking | Example Usage |
|---|---|---|---|---|---|---|
| **Hero Display (`h1`)** | `--font-display` | `2.75rem` → `4.75rem` (44–76px) | `900` Italic | `0.94` | `-0.02em` | `"ICONIC 1:64. BUILT TO RACE."` |
| **Section Title (`h2`)** | `--font-display` | `2.0rem` → `3.0rem` (32–48px) | `800` Uppercase | `1.0` | `-0.01em` | `"THE DIE-CAST ENCYCLOPEDIA"` |
| **Blister Card Title (`h3`)** | `--font-display` | `1.375rem` → `1.625rem` (22–26px) | `800` | `1.08` | `0.005em` | `"'55 Chevy Bel Air Gasser"` |
| **Card Series / Eyebrow** | `--font-body` | `0.75rem` (12px) | `700` Uppercase | `1.2` | `0.08em` | `"CAR CULTURE • 2024"` |
| **Body Copy** | `--font-body` | `0.9375rem` → `1.0rem` (15–16px) | `400` | `1.6` | `0` | Editorial intros, modal history notes |
| **UI Control / Pill / Nav** | `--font-body` | `0.8125rem` → `0.875rem` (13–14px) | `600` | `1.2` | `0.01em` | Filter pills, nav links, CTAs |
| **Telemetry / Prices / HUD** | `--font-mono` | `0.8125rem` → `1.125rem` (13–18px) | `700` (`tabular-nums`) | `1.2` | `-0.02em` | `"$45–$90"`, `"SPD 94"`, `"04,280 M"` |

---

### 2.3 Spacing, Grid & Radius Scale

Base unit: **4px** (`0.25rem`). All layout rhythms snap to `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px`.

| Token | Value | Primary Application |
|---|---|---|
| `--space-1` | `4px` | Badge internal gap, tight eyebrow-to-title offset |
| `--space-2` | `8px` | Chip row gap, inline icon-to-label gap |
| `--space-3` | `12px` | Compact card metadata spacing, mobile padding |
| `--space-4` | `16px` | Standard card body padding, mobile container gutter |
| `--space-5` | `20px` | Filter bar internal padding |
| `--space-6` | `24px` | Desktop grid gap, tablet container gutter, modal padding |
| `--space-8` | `32px` | Subsection spacing, hero stat strip padding |
| `--space-12` | `48px` | Major section break (mobile) |
| `--space-16` | `64px` | Major section break (desktop) |
| `--space-24` | `96px` | Hero vertical breathing room (desktop) |

**Border Radii (Die-Cast Packaging Geometry):**
- `--radius-xs: 4px` — Pit-board micro tags, bar chart segments
- `--radius-sm: 6px` — Inputs, currency toggle segments, stat bars
- `--radius-md: 10px` — Blister cavity window, buttons, dropdown menus
- `--radius-lg: 14px` — Outer blister cardback, modal frame, data panels
- `--radius-pill: 9999px` — Category filter pills, rarity badges, J-hook cutout

---

### 2.4 Elevation & Surface Finishes (Blister Card & Pit-Board)

No blurred neon drop shadows. Shadows mimic **physical card thickness on a showroom wall**.

```css
/* Showroom Light Elevation */
--shadow-card:        0 1px 2px rgba(20, 24, 31, 0.06), 0 6px 16px -6px rgba(20, 24, 31, 0.08);
--shadow-card-hover:  0 4px 10px rgba(20, 24, 31, 0.09), 0 18px 34px -10px rgba(20, 24, 31, 0.16);
--shadow-blister:     inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -10px 18px rgba(20, 24, 31, 0.05);
--shadow-drawer:      -12px 0 40px rgba(20, 24, 31, 0.18);

/* Pit Asphalt Dark Elevation */
--shadow-card-dark:       0 1px 2px rgba(0, 0, 0, 0.45), 0 8px 20px -6px rgba(0, 0, 0, 0.55);
--shadow-card-hover-dark: 0 6px 14px rgba(0, 0, 0, 0.55), 0 20px 38px -10px rgba(0, 0, 0, 0.72);
--shadow-blister-dark:    inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -12px 22px rgba(0, 0, 0, 0.42);
```

**Signature Surface Recipes:**
1. **Blister Cardback Texture (Light):** Subtle warm cardstock fiber via `background-image: radial-gradient(rgba(20,24,31,0.03) 1px, transparent 0)` at `16px 16px` grid—barely perceptible, instantly tactile.
2. **Track-Stripe Divider:** A crisp `6px` horizontal band separating major sections: `linear-gradient(90deg, #FF5500 0% 58%, #D91E36 58% 72%, #0052CC 72% 100%)` echoing classic orange stunt track connectors.
3. **J-Hook Peg Punch Slot:** A small centered `28px × 8px` capsule cutout at the top edge of every car card and the inspector modal (`background: var(--bg-canvas); border: 1px solid var(--border-subtle); border-radius: 999px`) reinforcing authentic retail blister-pack identity.
4. **Pit-Board Telemetry Strip:** Compact dark-bordered horizontal readout cells inside the Hero, Market Lab, and Track Rush HUD using `--font-mono` uppercase labels and `tabular-nums` values.

---

### 2.5 Custom Inline SVG Vehicle Silhouette Art Direction

Because the app runs offline/zero-dependency with zero broken image links, every casting renders a **custom side-profile SVG die-cast illustration** (`viewBox="0 0 240 100"`) inside the blister cavity:

- **10 Distinct Body Silhouettes** matching `data/hotwheels-catalog.json` `silhouetteType`:
  `muscle`, `supercar`, `jdm`, `truck`, `monster`, `futuristic`, `classic`, `popculture`, `transport`, `track`.
- **Dynamic Casting Color Binding:** Primary body fill binds to `car.hexColor`; racing stripe/spoiler/decal layer binds to `car.accentColor`; window glazing uses semi-transparent tinted smoked glass (`rgba(15, 23, 42, 0.55)` with crisp diagonal specular highlight).
- **Wheel Fidelity by `wheelType`:**
  - `Redline` → Classic red concentric inner sidewall ring + chrome hub cap
  - `Real Riders` → Thick matte-rubber tread ring + detailed 5-spoke/BBS mesh hub
  - `Monster Oversized` → Deep knobby tractor tread rings (enlarged radius) + lifted chassis gap
  - `5-Spoke` / `Track` → High-contrast metallic star hub with crisp axle shadow
- **Blister Cavity Stage:** Ground contact ellipse shadow beneath both tires, subtle curved plastic dome specular highlight (`linear-gradient(135deg, rgba(255,255,255,0.42) 0%, transparent 45%)`) across the upper-left corner of the window, and a subtle category emblem watermark in the lower-right corner.

---

## 3. Information Architecture & Sitemap

All sections live inside a fast, single-page editorial experience with **URL-friendly anchor navigation**, **global shared state** (selected currency `USD`/`INR`, theme `light`/`dark`, garage ownership map, active race car), and **two slide-over / modal focus surfaces** (Car Inspector Blister-Card Flip Modal & My Garage Checklist Drawer).

```mermaid
flowchart TD
    TopNav["Sticky Top Navigation Bar<br/>(Logo • Explore • Lines • Timeline • Market Lab • Arcade • USD/INR • Theme • Garage Badge)"]

    TopNav --> Hero["Hero & Quick Finder<br/>Live Catalog Stats • Instant Search • Play Track Rush CTA"]
    TopNav --> Lines["Types & Lines Guide<br/>12 Product Lines • Rarity Tiers • Price Bands • Click-to-Filter"]
    TopNav --> Catalog["Encyclopedia / Catalog Grid<br/>Search • Category Pills • Rarity • Era • Sort • Blister Cards"]
    TopNav --> Timeline["Era Timeline (1968–Present)<br/>Redline → Modern Collector • Milestones • Era-Filtered Cars"]
    TopNav --> Market["Market & Analytics Lab<br/>Rarity Chart • Value Tiers • Era Output • Demographics • Competitor Matrix"]
    TopNav --> Arcade["Arcade Game Hub<br/>Mode Tabs: Track Rush (Canvas) & Collector Showdown (Trivia)"]
    TopNav --> GarageDrawer["Slide-Over: My Garage & Wishlist Drawer<br/>Progress % • Portfolio Value • Badges • Export/Import JSON • Reset"]

    Hero -->|"Type query"| Catalog
    Hero -->|"Play Track Rush"| Arcade
    Lines -->|"Click 'Browse Line'"| Catalog
    Timeline -->|"Click car pill"| Inspector
    Catalog -->|"Click card / Inspect"| Inspector["Car Inspector Modal (3D Blister-Card Flip)<br/>Front: Art, Specs, Stat Bars | Back: Story, Value, Tip, Actions"]

    Inspector -->|"Add Owned / Wishlist"| GarageDrawer
    Inspector -->|"Race This Car"| Arcade
    Arcade -->|"Unlock Badges"| GarageDrawer
    GarageDrawer -->|"Inspect Saved Car"| Inspector
```

### Global State Synchronization Rules
- **Currency Switch (`USD` ↔ `INR`)**: Toggling currency in the top nav immediately updates price bands in *Types & Lines*, card value badges in *Catalog*, valuation ranges in *Car Inspector*, axis labels/tooltips in *Market Lab*, and total portfolio value in *My Garage*. Persisted in `localStorage`.
- **Category / Era Cross-Filtering**: Clicking any product line card in *Types & Lines* or any era chip in *Era Timeline* smoothly scrolls to `#explore` and applies that exact filter (displaying an active removable filter chip + toast confirmation).
- **Race This Car Sync**: Triggering **Race This Car** from any Blister Card or Inspector Modal closes the modal, sets `activeRaceCarId`, switches the Arcade tab to **Track Rush**, smoothly scrolls to `#arcade`, and updates the pre-race Pit Board with that car's exact SVG, paint colors, and gameplay physics stats.

---

## 4. Detailed Wireframes (Desktop & Mobile)

### 4.1 Hero & Quick Finder

#### Desktop (`1280px+`)
```text
+======================================================================================+
| [HW-HUB]  Explore   Lines   Timeline   Market Lab   Arcade  | [USD|INR] [☀/☾] [Garage (4)] |
+======================================================================================+
|█████████████████████ TRACK STRIPE DIVIDER (Orange / Crimson / Cobalt) ███████████████|
+--------------------------------------------------------------------------------------+
|                                                    |                                 |
|  [● 1968–PRESENT DIE-CAST ARCHIVE & ARCADE]        |   +-------------------------+   |
|                                                    |   |        (  ===  )        |   |
|  ICONIC 1:64.                                      |   |  STH • FEATURED CASTING |   |
|  BUILT TO COLLECT.                                 |   | +---------------------+ |   |
|  TUNED TO RACE.                                    |   | |    ___/===\___      | |   |
|                                                    |   | |   /   SVG Car  \    | |   |
|  Explore 42+ iconic castings from Redline classics |   | |  (O)----------(O)   | |   |
|  to Super Treasure Hunts, inspect market values,   |   | +---------------------+ |   |
|  build your garage, and rip orange stunt tracks.   |   |  '55 Bel Air Gasser     |   |
|                                                    |   |  [STH] $85–$160  SPD 88 |   |
|  +---------------------------------+ [RACE NOW ▶]  |   +-------------------------+   |
|  | ⌕ Search Skyline, Gasser, STH...|               |   (subtle tilt on desktop hover)|
|  +---------------------------------+               |                                 |
|  Quick hits: [JDM] [STH] [Redline] [RLC] [Muscle]  |                                 |
|                                                    |                                 |
+--------------------------------------------------------------------------------------+
| PIT-BOARD TELEMETRY STRIP:                                                           |
| [ 42+ CASTINGS ]   |   [ 12 PRODUCT LINES ]   |   [ 6 ERAS: 1968–2026 ]   | [ 15 TRIVIA Qs ] |
+--------------------------------------------------------------------------------------+
```

#### Mobile (`360px`)
```text
+-----------------------------------+
| [HW-HUB]        [USD] [☾] [G(4)] |
+-----------------------------------+
|█████████ TRACK STRIPE ████████████|
| [● 1968–PRESENT ARCHIVE & ARCADE] |
|                                   |
| ICONIC 1:64.                      |
| BUILT TO COLLECT.                 |
| TUNED TO RACE.                    |
|                                   |
| 42+ castings, real market bands,  |
| garage tracker & stunt racer.     |
|                                   |
| +-------------------------------+ |
| | ⌕ Search Skyline, STH, JDM... | |
| +-------------------------------+ |
| [PLAY TRACK RUSH ▶] [EXPLORE ↓]   |
|                                   |
| +---------------+---------------+ |
| | 42+ CASTINGS  | 12 LINES      | |
| +---------------+---------------+ |
| | 6 ERAS        | 15 TRIVIA Qs  | |
| +---------------+---------------+ |
+-----------------------------------+
```

> **Note:** On mobile (`< 768px`), primary section navigation collapses into a clean bottom-edge-safe drawer or hamburger button next to the Garage badge, keeping the top bar uncluttered at `56px` height with zero wrapping.

---

### 4.2 Interactive Car Catalog Grid & Filter Bar

#### Desktop (`1280px+`)
```text
+--------------------------------------------------------------------------------------+
| THE DIE-CAST ENCYCLOPEDIA                                        Showing 42 of 42    |
| Filter by line, rarity, or era. Click any blister card to flip & inspect.            |
+--------------------------------------------------------------------------------------+
| FILTER BAR (sticky below nav when scrolling inside catalog)                          |
| +-----------------------------------+  [Rarity: All v]  [Era: All v]  [Sort: Pop v]  |
| | ⌕ Search name, designer, tag...   |                                 [Clear All]    |
| +-----------------------------------+                                                |
| (● All) (Mainline) (TH) (STH) (Car Culture) (Boulevard) (Team Trans.) (RLC) (F&F) -> |
+--------------------------------------------------------------------------------------+
| [ Active Filter Chips:  STH ×   JDM ×  ] (only shown when filters active)            |
+--------------------------------------------------------------------------------------+
|                                                                                      |
|  +-----------------------+  +-----------------------+  +-----------------------+     |
|  |       (  ===  )       |  |       (  ===  )       |  |       (  ===  )       |     |
|  | ▓▓▓▓ MAINLINE • '23   |  | ▒▒▒▒ STH • FOIL ★ '24 |  | ▓▓▓▓ CAR CULTURE '24  |     |
|  | +-------------------+ |  | +-------------------+ |  | +-------------------+ |     |
|  | |   SVG Silhouette  | |  | |  [✨ Foil Sweep]  | |  | |   SVG Silhouette  | |     |
|  | |  (custom colors)  | |  | |   SVG Silhouette  | |  | |   Real Riders     | |     |
|  | +-------------------+ |  | +-------------------+ |  | +-------------------+ |     |
|  | Nissan Skyline GT-R   |  | '55 Bel Air Gasser    |  | Mazda 787B            |     |
|  | Real Riders • JDM     |  | Spectraflame • Muscle |  | Metal/Metal • Track   |     |
|  | [COMMON]     $2–$5    |  | [STH]       $85–$160  |  | [RARE]      $12–$24   |     |
|  | [SPD 92 ████░]        |  | [SPD 88 ████░]        |  | [SPD 95 █████]        |     |
|  | [♡ Garage] [Inspect→] |  | [✓ Owned ] [Inspect→] |  | [★ Wish  ] [Inspect→] |     |
|  +-----------------------+  +-----------------------+  +-----------------------+     |
|                                                                                      |
|  (3 columns on ≥1024px, 4 columns on ≥1440px, 2 columns on 768px, 1 column on 360px) |
+--------------------------------------------------------------------------------------+
```

#### Mobile (`360px`)
```text
+-----------------------------------+
| THE ENCYCLOPEDIA      42 of 42    |
| +-------------------------------+ |
| | ⌕ Search name, tag, year...   | |
| +-------------------------------+ |
| [Filters (2) ▾]  [Sort: Popular▾] |
| (All) (Mainline) (TH) (STH) (JDM→ | <- horizontal snap scroll
+-----------------------------------+
| +-------------------------------+ |
| |           (  ===  )           | |
| | ▒▒▒▒ STH • '24          [STH] | |
| | +---------------------------+ | |
| | |      SVG Silhouette       | | |
| | +---------------------------+ | |
| | '55 Bel Air Gasser            | |
| | Muscle • $85–$160    SPD 88   | |
| | [✓ Owned]        [Inspect →]  | |
| +-------------------------------+ |
| +-------------------------------+ |
| | (Next full-width blister card)| |
| +-------------------------------+ |
+-----------------------------------+
```

**UX Details:**
- **Zero-Result Empty State:** Shows a friendly die-cast mechanic empty card: *"No castings parked in this lane. Try clearing filters or searching for 'Skyline', 'Camaro', or 'Twin Mill'."* with a prominent **[Reset All Filters]** button.
- **Sticky Compact Filter Strip:** On desktop, the filter bar tucks smoothly below the top nav with a crisp 1px bottom hairline so users can re-sort while deep in the catalog. On mobile, secondary dropdowns (Rarity, Era) collapse into an expandable **[Filters]** accordion sheet to preserve vertical viewport height.

---

### 4.3 Car Inspector Modal / Blister-Card Flip View

Clicking any card opens a centered, focus-trapped **Blister-Card Inspector Modal** with an authentic **3D Card Flip** button (toggling between **FRONT: Showcase & Telemetry** and **BACK: Collector Dossier & Market Card**).

#### Desktop (`1280px+`) — FRONT & BACK Side-by-Side State Diagram
```text
+--------------------------------------------------------------------------------------+
| [Modal Backdrop: warm dark scrim rgba(17,19,23,0.68) with Esc hint]                   |
|                                                                                      |
|        +--------------------------------------------------------------+              |
|        |               (  ===  J-HOOK PUNCH  )              [↻ Flip] [×] |           |
|        |--------------------------------------------------------------|              |
|        | FRONT FACE: SHOWCASE & SPECS                                 |              |
|        | +----------------------------+  CAR CULTURE / STH • 2024     |              |
|        | |                            |  '55 CHEVY BEL AIR GASSER     |              |
|        | |   BLISTER CAVITY (2.2x)    |  [STH] [MUSCLE] [REAL RIDERS] |              |
|        | |   Large Custom SVG Car     |  Est. Value: $85–$160 USD     |              |
|        | |   (+ foil shimmer if STH)  |  (₹7,100–₹13,400 INR)         |              |
|        | |                            |                               |              |
|        | +----------------------------+  PERFORMANCE TELEMETRY        |              |
|        | Designer: Brendon Vetuskey      Speed        [████████░] 88  |              |
|        | Debut: 2013 • Scale 1:64        Acceleration [█████████] 94  |              |
|        | Body: Metal / Metal             Handling     [██████░░░] 68  |              |
|        | Wheels: Real Riders             Boost        [█████████] 92  |              |
|        | Country: USA                    Weight       [███████░░] 79  |              |
|        |--------------------------------------------------------------|              |
|        | [✓ Owned]  [☆ Wishlist]        [↻ Flip to Card Back] [RACE ▶]|              |
|        +--------------------------------------------------------------+              |
|                                                                                      |
|        +--------------------------------------------------------------+              |
|        | BACK FACE: COLLECTOR CARDBACK (after 3D rotateY(180deg))     |              |
|        |--------------------------------------------------------------|              |
|        | COLLECTOR DOSSIER  •  RARITY SCORE: 94/100  •  POP: 96/100   |              |
|        | ------------------------------------------------------------ |              |
|        | ★ SPECIAL FEATURE                                            |              |
|        |   Spectraflame antifreeze green paint + raised front axle    |              |
|        |                                                              |              |
|        | ℹ FUN FACT & HISTORY                                         |              |
|        |   Modeled after classic 1960s straight-axle dragsters...     |              |
|        |                                                              |              |
|        | 💡 PRO COLLECTOR TIP                                         |              |
|        |   Inspect the cardback for the hidden gold flame logo...     |              |
|        |                                                              |              |
|        | ╔══════════════════════════════════════════════════════════╗ |              |
|        | ║ BARCODE: HW-55GASSER-2024   ERA: 2020s   LINE: STH       ║ |              |
|        | ╚══════════════════════════════════════════════════════════╝ |              |
|        | [← Flip to Front]   [☆ Wishlist]   [✓ Owned]   [RACE CAR ▶] |              |
|        +--------------------------------------------------------------+              |
+--------------------------------------------------------------------------------------+
```

#### Mobile (`360px`)
```text
+-----------------------------------+
|         (  ===  )    [↻ Flip] [×] |
+-----------------------------------+
| [STH] • 2024                      |
| '55 CHEVY BEL AIR GASSER          |
| +-------------------------------+ |
| |   BLISTER CAVITY (SVG Car)    | |
| +-------------------------------+ |
| EST. VALUE: $85–$160  (94/100)    |
| --------------------------------- |
| Speed        [████████░]  88      |
| Acceleration [█████████]  94      |
| Handling     [██████░░░]  68      |
| Boost        [█████████]  92      |
| --------------------------------- |
| Designer: Brendon Vetuskey        |
| Body: Metal/Metal • Real Riders   |
| --------------------------------- |
| [↻ Flip for Story & Tip]          |
| +---------------+---------------+ |
| |  [✓ Owned]    | [☆ Wishlist]  | |
| +---------------+---------------+ |
| |     [ ▶ RACE THIS CAR ]       | |
| +-------------------------------+ |
+-----------------------------------+
```

**UX Details:**
- Mobile switches smoothly to a full-height bottom-sheet / full-screen card (`max-height: 92dvh`, internal scroll) with **sticky bottom action bar** so **Owned / Wishlist / Race This Car** stay under the user's thumb.
- Under `prefers-reduced-motion: reduce`, the 3D `rotateY(180deg)` flip gracefully degrades to an instant `120ms` cross-fade between Front and Back faces.

---

### 4.4 Market Insights & Data Visualizations

#### Desktop (`1280px+`)
```text
+--------------------------------------------------------------------------------------+
| MARKET & ANALYTICS LAB                            [Illustrative Modeled Estimates ⓘ] |
| Die-cast scarcity drivers, secondary-market bands, and 58 years of casting growth.   |
+--------------------------------------------------------------------------------------+
| +--------------------------------------+  +----------------------------------------+ |
| | 1. RARITY DISTRIBUTION (Donut + Key) |  | 2. EST. VALUE BAND BY PRODUCT LINE     | |
| |      .----.                          |  | (Horizontal Range Dumbbell / Bar Chart)| |
| |    .'  42  '.   ■ Common     (36%)   |  | Mainline     |▪| $1–$5                 | |
| |   | CASTINGS |  ■ Uncommon   (17%)   |  | Car Culture  |███| $8–$30              | |
| |    '.      .'   ■ Rare       (21%)   |  | Boulevard    |████| $10–$35            | |
| |      '----'     ■ TH / STH   (14%)   |  | Team Trans.  |█████| $18–$65           | |
| |                 ■ Chase/RLC  (12%)   |  | STH          |██████████| $45–$220     | |
| |  Interactive hover highlights tier   |  | RLC Excl.    |████████████| $50–$350+  | |
| +--------------------------------------+  +----------------------------------------+ |
|                                                                                      |
| +--------------------------------------+  +----------------------------------------+ |
| | 3. ERA CASTING OUTPUT (Bar / Line)   |  | 4. COLLECTOR DEMOGRAPHICS (Stacked Bar)| |
| |   ▲                                  |  | Kids & Play     [█████████░░░░░░] 42%  | |
| |   |                  █   █           |  | Casual Adults   [███████░░░░░░░░] 34%  | |
| |   |          █   █   █   █           |  | Serious Hunters [█████░░░░░░░░░░] 24%  | |
| |   |  █   █   █   █   █   █           |  |                                        | |
| |   +----------------------------►     |  | Note: Hover any bar/slice for exact    | |
| |     '68 '70 '80 '90 '00 '10 '20s     |  | context & source methodology tooltip.  | |
| +--------------------------------------+  +----------------------------------------+ |
|                                                                                      |
| +----------------------------------------------------------------------------------+ |
| | COMPETITOR LANDSCAPE MATRIX (Clean Horizontal Scroll Table)                      | |
| | Platform             | Database | Values | Garage | Playable Game | Modern UI    | |
| | Hot Wheels Hub (Us)  |    ✓     |   ✓    |   ✓    |       ✓       |      ✓       | |
| | HW Wiki (Fandom)     |    ✓     |   –    |   –    |       –       |      –       | |
| | HobbyDB / CollectHW  |    ✓     |   ✓    |   ✓    |       –       |   Partial    | |
| +----------------------------------------------------------------------------------+ |
+--------------------------------------------------------------------------------------+
```

#### Mobile (`360px`)
```text
+-----------------------------------+
| MARKET & ANALYTICS LAB            |
| [ⓘ Illustrative Estimates Notice] |
+-----------------------------------+
| [1. Rarity Distribution Card]     |
|   Centered Donut + 2-col legend   |
+-----------------------------------+
| [2. Value Band by Line Card]      |
|   Horizontal bars scaled cleanly  |
+-----------------------------------+
| [3. Era Output Trend Card]        |
|   Compact SVG bar chart w/ labels |
+-----------------------------------+
| [4. Collector Demographics Card]  |
|   Stacked bar + percentage list   |
+-----------------------------------+
| [Competitor Matrix (scroll x→)]   |
+-----------------------------------+
```

**Data-Viz Color Discipline:** Use strictly our brand heritage palette (`#0052CC` Cobalt, `#FF5500` Racing Orange, `#D91E36` Spectraflame Crimson, `#047857`/`#34D399` Emerald, `#FBBF24` Gold, `#64748B` Brushed Slate)—zero default rainbow palettes. Every chart renders crisp inline `<svg>` with accessible `<title>`, `<desc>`, and hover/focus tooltip readouts.

---

### 4.5 Arcade Game View ("Hot Wheels Track Rush" & "Collector Showdown")

#### Desktop (`1280px+`)
```text
+--------------------------------------------------------------------------------------+
| ARCADE GAME HUB          [ 🏎 TRACK RUSH (Canvas) ]  [ 🧠 COLLECTOR SHOWDOWN (Quiz) ] |
+--------------------------------------------------------------------------------------+
| +---------------------------------------------------------+ +----------------------+ |
| |  PIT-BOARD LIVE HUD                                     | | SELECTED RACE CAR    | |
| |  SCORE: 04,280   DIST: 1,420m   ♥ ♥ ♥   BEST: 08,950   | | [SVG: Skyline GT-R]  | |
| |  NITRO: [████████████░░] READY   [🔊 Audio] [⏸ Pause]  | | Speed    [████░] 92  | |
| +---------------------------------------------------------+ | Accel    [████░] 90  | |
| |                                                         | | Handling [█████] 94  | |
| |               \    |    |    |    /                     | | Boost    [████░] 88  | |
| |                \   |  ⚡ |    |   /   <- Orange Track   | | [Change Car →]       | |
| |                 \  |    | ◈  |  /       Perspective     | +----------------------+ |
| |                  \ | 🚗 |    | /        3–4 Lanes       | | CONTROLS             | |
| |                   \|    |    |/                         | | [← / A]  Left Lane   | |
| |                 [  PLAYER CAR  ]                        | | [→ / D]  Right Lane  | |
| |                 🔥 Boost Trail                          | | [SPACE]  Nitro Boost | |
| |                                                         | | [P]      Pause       | |
| |    (Canvas Overlay States: Start / Paused / Game Over)  | +----------------------+ |
| |                                                         | | UNLOCKABLE BADGES    | |
| |                                                         | | [✓] First Launch     | |
| |                                                         | | [ ] Flame Hunter 10  | |
| |                                                         | | [ ] Speed Demon 2km  | |
| +---------------------------------------------------------+ +----------------------+ |
+--------------------------------------------------------------------------------------+
```

#### Collector Showdown (Trivia Mode Tab)
```text
+--------------------------------------------------------------------------------------+
| COLLECTOR SHOWDOWN  •  Q 04 / 15      STREAK: 3x 🔥      SCORE: 450     TIME: [14s]  |
| Progress: [███████░░░░░░░░░░░░░░░░░]                                                 |
|--------------------------------------------------------------------------------------|
|  [MEDIUM]                                                                            |
|  Which original 1968 "Sweet 16" casting featured surfboards in the rear bed?         |
|                                                                                      |
|  +-------------------------------+  +-------------------------------+                |
|  | [A]  Twin Mill                |  | [B]  Custom Deora ✓ CORRECT   |                |
|  +-------------------------------+  +-------------------------------+                |
|  +-------------------------------+  +-------------------------------+                |
|  | [C]  Bone Shaker              |  | [D]  Silhouette               |                |
|  +-------------------------------+  +-------------------------------+                |
|                                                                                      |
|  ┌────────────────────────────────────────────────────────────────────────────────┐  |
|  │ ✓ Spot on! Designed by Harry Bentley Bradley, Deora carried twin removable     │  |
|  │   surfboards tucked inside the rear bed.                      [Next Q →]       │  |
|  └────────────────────────────────────────────────────────────────────────────────┘  |
+--------------------------------------------------------------------------------------+
```

#### Mobile (`360px`) — Track Rush
```text
+-----------------------------------+
| [TRACK RUSH]  [SHOWDOWN QUIZ]     |
+-----------------------------------+
| SCR 04,280 | ♥♥♥ | [🔊] [⏸]       |
| NITRO [████████░░]                |
+-----------------------------------+
|                                   |
|     \   |   ⚡   |   ◈   /        |
|      \  |       |       /         |
|       \ |  🚗   |      /          |
|        \|       |     /           |
|        [ PLAYER CAR ]             |
|        (Canvas 340×400)           |
+-----------------------------------+
| +----------+ +--------+ +-------+ |
| |   ◀ L    | | 🔥 BST | |  R ▶  | |  <- Thumb-friendly 56px tall touch controls
| +----------+ +--------+ +-------+ |
| Active: '55 Gasser [Swap Car]     |
+-----------------------------------+
```

---

### 4.6 Personal Garage / Checklist Drawer

Slide-over panel anchored to the right edge (`width: 420px` desktop, `100%` max-width mobile).

```text
+-------------------------------------------+
| MY GARAGE & WISHLIST             [× Close]|
| Saved locally in your browser             |
+-------------------------------------------+
| COLLECTION PROGRESS                       |
| ████████░░░░░░░░░░░░░░░░  14% (6 / 42)    |
| +-------------------+-------------------+ |
| | OWNED: 6 Cars     | WISHLIST: 4 Cars  | |
| | Est. $245–$480    | Target $120–$210  | |
| +-------------------+-------------------+ |
|                                           |
| [ Owned (6) ] [ Wishlist (4) ] [ Badges ] |
+-------------------------------------------+
| +---------------------------------------+ |
| | [SVG] '55 Bel Air Gasser       [STH]  | |
| |       $85–$160  •  2024    [Inspect][×]| |
| +---------------------------------------+ |
| +---------------------------------------+ |
| | [SVG] Nissan Skyline GT-R   [COMMON]  | |
| |       $2–$5     •  2023    [Inspect][×]| |
| +---------------------------------------+ |
| ...                                       |
+-------------------------------------------+
| COLLECTOR DATA & BACKUP                   |
| [⬇ Export JSON] [⬆ Import JSON] [Reset]   |
+-------------------------------------------+
```

**Export / Import Behavior:**
- **Export JSON** downloads `hotwheels-garage-YYYY-MM-DD.json` containing `{ ownedIds, wishlistIds, unlockedBadges, trackRushBest, quizBest, updatedAt }`.
- **Import JSON** validates schema, previews merged/replaced count, and shows an instant success or error banner—never crashes on malformed input.
- **Reset** requires an inline two-step confirmation (`"Click again to confirm reset"`) instead of a harsh native `window.confirm` alert.

---

## 5. Component Specifications & Interactive States

| Component | Default State | Hover / Focus | Active / Selected | Disabled |
|---|---|---|---|---|
| **Primary Button** (`Play Track Rush`, `Race This Car`) | `#FF5500` bg, `#111317` bold text, `1px solid #CC4400` bottom bevel | `#E04A00` bg, `-1px` lift, `2px solid #0052CC` focus ring offset `2px` | `translateY(1px)`, bevel flattens | `45%` opacity, `cursor: not-allowed` |
| **Secondary Button** (`Inspect`, `Flip Card`) | Transparent/surface bg, `1px solid var(--border-strong)`, `--text-primary` | `--bg-surface-alt` bg, orange/cobalt border | Pressed scale `0.98` | `45%` opacity |
| **Category Filter Pill** | `--bg-surface` bg, `1px solid var(--border-subtle)`, `--text-secondary` | Border `--brand-orange`, text `--text-primary` | `#14181F` bg / `#FFFFFF` text (light) or `#FF5500` bg / `#111317` text (dark) | N/A |
| **Currency Toggle (`USD \| INR`)** | Segmented pill container (`--bg-surface-alt`) | Subtle text highlight | Solid sliding pill (`--bg-surface` + crisp shadow) | N/A |
| **Garage Toggle (`+ Garage` / `✓ Owned`)** | Neutral ghost outline with `+` icon | Emerald border + tint | Solid `#047857` (light) / `#065F46` (dark) with white `#FFFFFF` check icon | N/A |
| **Telemetry Stat Bar** | Track `--bg-surface-alt`, rounded `4px`, height `8px` | N/A | Animated fill left-to-right; high stats (`>=88`) turn `--brand-orange`, mid (`70–87`) `--brand-cobalt`, baseline `--text-secondary` | N/A |
| **Toast Notification** | Fixed bottom-center (mobile) / bottom-left (desktop) compact pill with orange left stripe | Pause auto-dismiss on hover | Slide up `220ms`, auto-dismiss `3200ms` | N/A |

---

## 6. Micro-Interactions & Animation Spec

All transitions share a calibrated **automotive physics curve**—snappy acceleration, crisp mechanical detent, zero sluggish floatiness.

```css
--ease-mechanical: cubic-bezier(0.22, 1, 0.36, 1);  /* Snap-into-detent deceleration */
--ease-spring:     cubic-bezier(0.34, 1.36, 0.64, 1); /* Tactile badge pop */
```

| Interaction | Trigger | Exact Motion Spec | Duration / Easing | Reduced Motion Fallback |
|---|---|---|---|---|
| **Blister Card Hover Tilt** | Mouse hover (desktop `@media (hover: hover)` only) | Slight lift `translateY(-4px)` + subtle 3D tilt (`max ±3.5deg` `rotateX/Y` tracking pointer) + shadow deepens | `220ms` `--ease-mechanical` | Lift removed; crisp border color shift only |
| **Earned Foil Shimmer** *(TH / STH / Chase / RLC ONLY)* | Card hover, keyboard focus, or Inspector open | Diagonal translucent prism sweep (`linear-gradient(115deg, transparent 20%, rgba(255,215,100,0.28) 45%, rgba(255,255,255,0.45) 50%, rgba(217,30,54,0.2) 55%, transparent 80%)`) sweeping `background-position: -150% → 250%` | `900ms` `ease-in-out` (single pass on hover, no chaotic infinite loop) | Static subtle metallic sheen gradient |
| **Blister-Card 3D Flip** | Click `[↻ Flip]` or press `F` inside modal | `transform-style: preserve-3d`; front/back `backface-visibility: hidden`; rotate `rotateY(0deg ↔ 180deg)` with slight `scale(0.96 → 1.0)` peak at mid-turn | `520ms` `--ease-mechanical` | `140ms` opacity cross-fade |
| **Stat / Speed Gauge Fill** | Inspector modal open / Race car switch | Width `0% → target%` staggered `40ms` per stat row (`Speed → Accel → Handling → Boost → Weight`) | `460ms` `--ease-mechanical` | Instant final width |
| **Garage Drawer Slide** | Click `[Garage (N)]` | `translateX(100% → 0%)` + backdrop opacity `0 → 1` | `280ms` `--ease-mechanical` | `100ms` opacity fade |
| **Garage Counter Pop** | Add/Remove Owned car | Badge scales `1 → 1.24 → 1` | `260ms` `--ease-spring` | Instant number update |
| **Modal Entry / Exit** | Open/close Inspector | `opacity: 0→1` + `translateY(14px→0) scale(0.98→1)` | `220ms` `--ease-mechanical` | `100ms` opacity fade |
| **Track Rush Boost Particles** | Nitro boost active (`Space` / button) | Canvas amber/orange/white exhaust sparks + subtle radial speed lines along track edges + slight FOV line stretch | `60fps` `requestAnimationFrame` | Solid orange exhaust cone; speed lines dimmed/disabled |
| **Loop / Ramp Jump Zone** | Car hits yellow/orange jump chevron pad | Car scales `1.0 → 1.38 → 1.0` over `~0.75s`, elliptical ground shadow detaches downward & softens, brief immunity over ground hazards | Driven by physics parabola | Scale capped at `1.12` + clear `"AIRBORNE"` HUD pill |
| **Flame Coin Collect** | Car intersects golden token | 6–8 crisp radial gold spark particles + floating `+100` canvas readout drifting upward | `420ms` canvas decay | Floating `+100` text only |

### Global Reduced-Motion Guard
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Additionally, JavaScript checks `window.matchMedia('(prefers-reduced-motion: reduce)').matches` to tone down camera shake, canvas screen-flash, and 3D tilt inside the game loop and card hover handlers.

---

## 7. Arcade Game UX Loop

Both **Track Rush** (canvas stunt racer) and **Collector Showdown** (15-question trivia) share one cohesive loop tied directly to the user's **Garage & Badge System**.

```mermaid
flowchart LR
    Encyc["Encyclopedia / Inspector<br/>Click 'Race This Car'"] --> PreRace["Pre-Race Pit Board<br/>Car SVG + 4 Stat Bars + Best Score"]
    PreRace -->|"START RACE (Enter/Tap)"| Active["Active Gameplay (Track Rush)<br/>3-4 Lanes • Coins • Boost • Ramps • Rivals"]
    Active -->|"Pause (P / Esc)"| Paused["Paused Overlay<br/>Resume / Restart / Audio"]
    Paused --> Active
    Active -->|"3 Lives Depleted"| PostRace["Post-Race Finish Card<br/>Score • Distance • Coins • New Best?"]
    PostRace --> Rewards["Badge & Garage Check<br/>Unlocks Collector Badges (localStorage)"]
    Rewards -->|"PLAY AGAIN (instant)"| Active
    Rewards -->|"Swap Car"| PreRace
    Rewards -->|"View Garage Badges"| Garage["My Garage Drawer"]
```

### 7.1 Encyclopedia → Track Rush Stat Mapping
Every casting's JSON `stats` genuinely alters how the car feels on the track:
- **`speed` (1–100):** Raises cruising & peak velocity multiplier (`0.85x` to `1.25x`), slightly boosting distance score rate.
- **`acceleration` (1–100):** Controls recovery speed after hitting a rival/oil slick and how fast nitro reaches top speed.
- **`handling` (1–100):** Controls lane-change snap responsiveness (`tween duration` between lanes).
- **`boost` (1–100):** Extends Nitro duration and reduces boost charge cost per Flame Coin.
- **`weight` (1–100):** Slightly widens brief post-hit shield knockback forgiveness for heavy Monster Trucks / Transports.

### 7.2 Controls Specification
| Action | Desktop Keyboard | Mobile Touch (`360px–768px`) |
|---|---|---|
| Lane Left | `ArrowLeft` or `A` | Left thumb button `◀` **or** swipe left on canvas |
| Lane Right | `ArrowRight` or `D` | Right thumb button `▶` **or** swipe right on canvas |
| Nitro Boost | `Space` (hold or press when ≥ 25% charged) | Center thumb button `🔥 BOOST` |
| Pause / Resume | `P` or `Escape` | Top HUD `⏸` button |
| Quick Restart (Game Over) | `Enter` or `Space` | Prominent `[RACE AGAIN]` button |
| Audio Mute Toggle | Click `[🔊]` HUD button | Tap `[🔊]` HUD button |

### 7.3 Post-Race Reward & Replay Loop
- **Zero-Friction Restart:** Game Over displays **final score, max distance, coins collected, top speed reached, and personal best comparison** inside a crisp checkered-flag finish card with a single primary `[RACE AGAIN ▶]` CTA (focused automatically for instant `Enter` replay).
- **Unlockable Badges (Persisted to `localStorage` & displayed in Garage):**
  - **First Launch:** Complete your first Track Rush run.
  - **Flame Hunter:** Collect 10+ Flame Tokens in a single run.
  - **Track Legend:** Reach `2,000m` or score `5,000+` points.
  - **Pit Crew Quizzer / STH Legend / RLC Master:** Earn tiered ranks inside *Collector Showdown* (`0–4`, `5–9`, `10–12`, `13–15` correct).

---

## 8. Accessibility (WCAG 2.1 AA) Specification

### 8.1 Verified Contrast Matrix
All core combinations were calculated mathematically against WCAG 2.1 relative luminance formulas (`>= 4.5:1` for normal text, `>= 3.0:1` for large display text/UI components):

| Theme | Foreground | Background | Ratio | Compliance |
|---|---|---|---|---|
| Light | Ink `#14181F` | Canvas `#F8F5F0` | **16.36:1** | AAA |
| Light | Ink `#14181F` | Card `#FFFFFF` | **17.79:1** | AAA |
| Light | Muted `#4B5563` | Card `#FFFFFF` | **7.56:1** | AAA |
| Light | Muted `#4B5563` | Canvas `#F8F5F0` | **6.95:1** | AAA |
| Light | Cobalt `#0052CC` | Card `#FFFFFF` | **6.82:1** | AA+ |
| Light | Crimson `#D91E36` | Card `#FFFFFF` | **5.01:1** | AA |
| Light | Deep Orange `#C94100` | Card `#FFFFFF` | **4.95:1** | AA |
| Light | Ink `#111317` | Primary Orange Btn `#FF5500` | **5.80:1** | AA |
| Light | White `#FFFFFF` | Cobalt Btn `#0052CC` | **6.82:1** | AA+ |
| Light | White `#FFFFFF` | Crimson Btn `#D91E36` | **5.01:1** | AA |
| Light | Emerald `#047857` | Card `#FFFFFF` | **5.48:1** | AA |
| Light | Brass Gold `#92400E` | Card `#FFFFFF` | **7.09:1** | AAA |
| Dark | Ivory `#F4F1EB` | Canvas `#111317` | **16.49:1** | AAA |
| Dark | Ivory `#F4F1EB` | Card `#181C23` | **15.15:1** | AAA |
| Dark | Muted `#A8B0BC` | Card `#181C23` | **7.81:1** | AAA |
| Dark | Orange `#FF6B1A` | Card `#181C23` | **6.00:1** | AA+ |
| Dark | Sky Cobalt `#5BA0FF` | Card `#181C23` | **6.44:1** | AA+ |
| Dark | Ruby `#FF5C72` | Card `#181C23` | **5.72:1** | AA |
| Dark | Chrome `#CBD5E1` | Card `#181C23` | **11.51:1** | AAA |
| Dark | Emerald `#34D399` | Canvas `#111317` | **9.67:1** | AAA |
| Dark | Gold `#FBBF24` | Card `#181C23` | **10.23:1** | AAA |

### 8.2 Keyboard Navigation & Focus Management
- **Skip Link:** Hidden `"Skip to main content"` link visible on first `Tab` press.
- **Focus Ring:** Visible high-contrast `2px solid #0052CC` (light) / `2px solid #FF6B1A` (dark) with `outline-offset: 2px` on `:focus-visible`. Never suppress outlines without replacement.
- **Inspector Modal & Garage Drawer:** Implement strict **focus trapping**, save `previousActiveElement` on open, restore focus cleanly on close, and bind `Escape` to dismiss immediately.
- **Interactive Blister Cards:** Use proper `<button>` or `role="button"` semantics for Inspect triggers (avoid non-focusable `<div onclick>`).
- **Canvas Game Shortcut Guard:** `Space`, `ArrowLeft`, and `ArrowRight` only call `event.preventDefault()` when the user is actively focused inside the Track Rush view/playing state—never hijack page scrolling while browsing the Encyclopedia!

### 8.3 ARIA & Screen-Reader Announcements
- Single `<h1>` in the Hero; strict `<h2>` → `<h3>` nesting without skipped heading levels.
- Decorative SVG flourishes/tracks marked `aria-hidden="true"`; vehicle SVGs carry descriptive `role="img" aria-label="1:64 die-cast illustration of '55 Chevy Bel Air Gasser in Spectraflame Green"`.
- Live filter result count, Garage add/remove feedback, quiz correctness, and game-over scores announce through a polite live region (`<div class="sr-only" aria-live="polite" aria-atomic="true">`).
- All icon-only controls (`Theme toggle`, `Close modal`, `Mute audio`, `Mobile menu`) require explicit `aria-label` attributes.
- Toggle buttons (`Owned`, `Wishlist`, `USD/INR`, `Mute`, `Theme`) expose `aria-pressed="true|false"` or `role="tablist" / aria-selected="true|false"`.
- Rarity, quiz answers, and market trends NEVER rely on color alone: every status pairs color with an icon (`✓`, `✕`, `★`) and clear text label.

---

## 9. Responsive Breakpoints & Layout Grid

| Breakpoint | Range | Container Max Width | Gutter | Catalog Grid | Key Layout Shifts |
|---|---|---|---|---|---|
| **Mobile** | `360px – 767px` | `100%` | `16px` | `1 col` (≥500px optional `2 col` compact) | Compact `56px` top bar + menu trigger; full-width sticky bottom actions in modal; swipe + `56px` tall touch buttons under canvas; collapsible secondary filters; horizontally snap-scrolling category pills. |
| **Tablet** | `768px – 1279px` | `100%` | `24px` | `2 col` (≥1024px `3 col`) | Full inline nav links or condensed nav; 2-column Market Lab charts; side-by-side Track Rush canvas + slim bottom car stat strip. |
| **Desktop** | `1280px+` | `1320px` centered | `32px` | `3 col` (≥1440px `4 col`) | Asymmetric Hero (copy left, tilted featured STH card right); sticky filter strip; spacious side-by-side Inspector Blister Card; 2-column Market Lab grid; Arcade Canvas + right-hand Pit-Board sidebar; `420px` slide-over Garage Drawer. |

### Mobile Hard Constraints (`360px` Minimum)
- **Zero horizontal overflow:** `overflow-x: clip` on root wrapper; wide comparison tables live inside an internal `.table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }` container.
- **Touch targets:** Every button, pill, close icon, garage toggle, and mobile game pad button maintains a minimum hit area of `44px × 44px`.
- **Viewport safe sizing:** Game canvas scales proportionally (`aspect-ratio: 4/5` on mobile, `max-width: 100%`) so score HUD + canvas + touch controls fit simultaneously without vertical scrolling on modern phones.
- **Form zoom safety:** Search `<input>` and `<select>` fields use `font-size: 16px` (`1rem`) on mobile to prevent iOS Safari auto-zooming on focus.

---

## 10. Engineering Handoff Token Reference

Copy-ready CSS custom property baseline for `styles.css`:

```css
:root,
[data-theme="light"] {
  --font-display: 'Barlow Condensed', 'Oswald', 'Impact', 'Arial Narrow', sans-serif;
  --font-body: 'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', 'IBM Plex Mono', 'SFMono-Regular', Menlo, monospace;

  --brand-orange: #FF5500;
  --brand-orange-hover: #E04A00;
  --brand-cobalt: #0052CC;
  --brand-crimson: #D91E36;
  --brand-chrome: #CBD5E1;
  --brand-gold: #FBBF24;

  --bg-canvas: #F8F5F0;
  --bg-surface: #FFFFFF;
  --bg-surface-alt: #EFEAE2;
  --bg-elevated: #FFFFFF;
  --bg-nav: rgba(248, 245, 240, 0.92);

  --border-subtle: #E4DFD6;
  --border-strong: #C7C0B4;

  --text-primary: #14181F;
  --text-secondary: #4B5563;
  --text-tertiary: #6B7280;

  --accent-orange-fg: #C94100;
  --accent-cobalt-fg: #0052CC;
  --accent-crimson-fg: #D91E36;
  --accent-success-fg: #047857;
  --accent-gold-fg: #92400E;

  --on-orange: #111317; /* 5.80:1 AA contrast */
  --on-cobalt: #FFFFFF; /* 6.82:1 AA contrast */
  --on-crimson: #FFFFFF; /* 5.01:1 AA contrast */

  --shadow-card: 0 1px 2px rgba(20, 24, 31, 0.06), 0 6px 16px -6px rgba(20, 24, 31, 0.08);
  --shadow-card-hover: 0 4px 10px rgba(20, 24, 31, 0.09), 0 18px 34px -10px rgba(20, 24, 31, 0.16);
  --shadow-blister: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -10px 18px rgba(20, 24, 31, 0.05);

  --ease-mechanical: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.36, 0.64, 1);
}

[data-theme="dark"] {
  --bg-canvas: #111317;
  --bg-surface: #181C23;
  --bg-surface-alt: #202630;
  --bg-elevated: #262D38;
  --bg-nav: rgba(17, 19, 23, 0.92);

  --border-subtle: #2A313D;
  --border-strong: #3D4655;

  --text-primary: #F4F1EB;
  --text-secondary: #A8B0BC;
  --text-tertiary: #848E9D;

  --accent-orange-fg: #FF6B1A;
  --accent-cobalt-fg: #5BA0FF;
  --accent-crimson-fg: #FF5C72;
  --accent-success-fg: #34D399;
  --accent-gold-fg: #FBBF24;

  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.45), 0 8px 20px -6px rgba(0, 0, 0, 0.55);
  --shadow-card-hover: 0 6px 14px rgba(0, 0, 0, 0.55), 0 20px 38px -10px rgba(0, 0, 0, 0.72);
  --shadow-blister: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -12px 22px rgba(0, 0, 0, 0.42);
}
```

### Design QA Sign-Off Checklist
- [ ] Default theme renders warm Showroom Light (`#F8F5F0`), toggleable cleanly to Pit Asphalt Dark (`#111317`) with persisted preference.
- [ ] No `#FFFFFF` text on `#FF5500` orange buttons—always use `#111317` dark ink (`5.80:1`).
- [ ] Foil shimmer CSS class applies **exclusively** to `Treasure Hunt`, `Super Treasure Hunt`, `Chase`, and `RLC Exclusive` cards.
- [ ] Every blister card includes the J-hook punch accent, custom colored SVG vehicle silhouette, wheel-type fidelity, tabular monospace valuation, and Garage toggle.
- [ ] Inspector modal supports 3D Front/Back blister-card flip, keyboard `Escape` close, focus trap, and direct **"Race This Car"** launch into Track Rush.
- [ ] Track Rush displays mobile touch controls on `<768px`, desktop keyboard hints on `≥768px`, live pit-board HUD, and unlocks badges saved in `localStorage`.
- [ ] All layouts render cleanly at `360px`, `768px`, and `1280px+` with zero horizontal page overflow.
