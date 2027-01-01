# Business Requirements Document (BRD)
## Hot Wheels Hub & Collector Arcade

| Metadata | Details |
| :--- | :--- |
| **Project Name** | Hot Wheels Hub & Collector Arcade |
| **Project Path** | `/home/antigravity/hot-wheels-hub/` |
| **Document Version** | 1.0 (MVP Baseline) |
| **Status** | Approved for Implementation |
| **Owner** | Content Writer / Multi-Role Product Team |
| **Last Updated** | January 1, 2027 |
| **Disclaimer** | Independent, non-commercial fan reference & arcade project; **not affiliated with, endorsed by, or sponsored by Mattel, Inc.** |

---

## 1. Prompt Optimization: Original Input vs. Business Requirements

The table below maps the stakeholder's original raw prompt to structured, measurable business requirements so every intent is preserved, sharpened, and made engineering-ready.

| Original Prompt Statement | Optimized Business Requirement | Linked ID(s) |
| :--- | :--- | :--- |
| *"Create a new project"* | Initialize a modular, static-first web application repository (`/home/antigravity/hot-wheels-hub/`) with clear documentation, structured JSON data, responsive UI, and zero-friction local/cloud deployability. | `FR-01`, `NFR-01` |
| *"I want to create a web page where all different types of hot wheels details are available."* | Deliver a searchable, filterable **Die-Cast Encyclopedia & Line Taxonomy** covering 12 major Hot Wheels lines (Mainline, Treasure Hunt, Super Treasure Hunt, Car Culture, Boulevard, Team Transport, RLC, Monster Trucks, Fast & Furious, Pop Culture / Entertainment, Track Stars / Stunt, and Collector Sets / 5-Packs), historical eras (1968 Redline–Present), 42+ iconic castings with authentic specs, and a Collector Glossary. | `FR-02`–`FR-06` |
| *"Can you do the market research"* | Produce a source-cited **Market Research Report** (`docs/market-research.md`) analyzing global and India die-cast market sizing, brand scale, collector vs. toy demographics, competitive gaps (Hot Wheels Wiki, HobbyDB, CollectHW, etc.), monetization paths, and embed visual **Market Insights** charts directly in the web app. | `FR-07`, `FR-08` |
| *"Suggest an interactable design"* | Produce a collector-grade **UI/UX Design Specification** (`docs/ui-ux-design-spec.md`) and implement tactile showroom interactions: blistering-card flip inspector modal, rarity-tier foil shimmer, live search/facet pills, era timeline scrubber, theme polish, and a `localStorage`-backed **My Garage / Collector Checklist** with progress tracking and JSON export/import. | `FR-09`–`FR-13` |
| *"and Add a fun game in it."* | Build an integrated **Arcade Hub** featuring two playable modes synced with the catalog: (1) **"Track Rush"** — a responsive HTML5 Canvas lane-racing mini-game using real casting stats (`speed`, `acceleration`, `handling`, `boost`, `weight`) with keyboard & touch controls and high-score persistence; and (2) **"Collector Showdown"** — a 15-question timed Hot Wheels trivia challenge with explanations and streak scoring. | `FR-14`–`FR-17` |
| *"This is my business requirements. You can optimise these sentences and create md file for it."* | Publish this executive-ready BRD (`BUSINESS_REQUIREMENTS.md`) translating informal ideas into objectives, KPIs, personas, scope boundaries, numbered functional/non-functional requirements, and acceptance criteria. | `FR-18`, Sec. 9 |
| *"Act as a Market researcher, Content writer, Data analyst, Senior UI UX designer, Senior Product Engineer."* | Execute delivery through a **5-role charter** producing coordinated artifacts: Market Research (`docs/market-research.md`), Content & Brand Voice Guide (`docs/content-guide.md`), Validated Catalog & Data Analysis (`data/hotwheels-catalog.json`, `docs/data-analysis.md`), UI/UX Design Spec (`docs/ui-ux-design-spec.md`), and the runnable web application. | Sec. 8 |

---

## 2. Executive Summary & Product Vision

### Executive Summary
Hot Wheels is one of the world's highest-volume toy and die-cast collectible franchises, bridging nostalgic adult collectors, motorsport enthusiasts, and young track-builders alike. Yet existing web resources are fragmented: wikis are text-heavy and cluttered, price trackers lack engaging discovery, and official brand portals separate collector lore from casual arcade play.

**Hot Wheels Hub & Collector Arcade** unifies three high-value experiences into a single, blazing-fast web application:
1. **Encyclopedia & Collector Field Guide** — Every major product line, rarity tier, historical era, decoding rule, and curated casting catalog in one scannable hub.
2. **Market Intelligence & Collection Lab** — Visual charts explaining rarity distribution, era trends, and illustrative secondary-market values in both USD and INR, paired with a personal checklist ("My Garage").
3. **Playable Die-Cast Arcade** — Instant browser-based racing (**Track Rush**) and trivia (**Collector Showdown**) where every car you inspect can immediately hit the orange track.

### Product Vision
> *To become the fastest, most visually authentic independent web destination where fans discover every corner of Hot Wheels die-cast culture, track their personal garage, explore collector market trends, and race iconic castings straight in the browser.*

---

## 3. Business Objectives & Measurable KPIs

| Objective | Description | Target KPI (Illustrative MVP Benchmarks) | Measurement Method |
| :--- | :--- | :--- | :--- |
| **O1: Unified Knowledge Discovery** | Consolidate product lines, eras, terminology, and castings into a single intuitive hub. | ≥ 12 product lines, ≥ 42 castings, ≥ 15 glossary terms; search-to-card-open ≤ 3 clicks. | Catalog schema validation + funnel analytics |
| **O2: High Engagement & Session Depth** | Turn passive reading into tactile exploration and replayable gameplay. | Avg. session duration ≥ 4.0 min; ≥ 35% of visitors interact with ≥ 1 game mode (`Track Rush` or `Collector Showdown`). | Telemetry events (`game_start`, `card_flip`) |
| **O3: Repeat Collector Retention** | Give users a reason to return to manage their collection and chase high scores. | ≥ 25% Day-7 return rate among users who add ≥ 1 car to **My Garage** or log a high score. | Local/opt-in analytics cohorts (`garage_add`, `score_submit`) |
| **O4: Market Literacy & Trust** | Present clear, dual-currency (`USD`/`INR`) market estimates and transparent disclaimers. | 100% of secondary-market charts & values clearly labeled as illustrative estimates; zero misleading affiliation claims. | Content QA & compliance audit |
| **O5: Performance & Accessibility Excellence** | Deliver a crisp experience across mobile phones in emerging markets (e.g., India) and desktop monitors. | Lighthouse Performance ≥ 90, Accessibility ≥ 95, responsive layout with zero horizontal overflow at `360px`, `768px`, and `1280px+`. | Automated audit & cross-viewport QA |

---

## 4. Target Audience & User Personas

### Persona 1: The Kid / Parent Explorer ("Aarav & Priya")
- **Profile:** Ages 7–12 browsing with a parent (ages 32–42) on a tablet or mid-range Android phone. Looking for cool cars, monster trucks, Track Stars that handle loops, and safe browser fun.
- **Needs:** Colorful, easy-to-understand vehicle cards, fun facts, big tap targets, and instant racing games without sign-ups, ads, or paywalls.
- **Key Features Used:** Category quick-filters (`Monster Trucks`, `Track Stars`), Blister-Card Flip facts, **Track Rush** touch controls, **Collector Showdown** Easy trivia.

### Persona 2: The Casual Fan / Nostalgia Browser ("Rohan")
- **Profile:** Ages 20–35 who grew up with orange tracks and returned via JDM hype, *Fast & Furious*, or Formula 1® collaborations. Browses on mobile or laptop during breaks.
- **Needs:** Fast visual browsing of iconic cars (R34 Skyline, Twin Mill, DeLorean, Supra), crisp historical timeline, and snackable market context without drowning in jargon.
- **Key Features Used:** Era Timeline, Search & Sort by Popularity, Market Insights charts, Casual Garage wishlist, **Track Rush** quick races.

### Persona 3: The Serious Collector / Peg Hunter ("Vikram")
- **Profile:** Ages 25–50 actively hunting Treasure Hunts, Super Treasure Hunts, Car Culture `0/5` Chases, Boulevard, Team Transport, and RLC drops. Compares USD & INR secondary-market spreads.
- **Needs:** Accurate line taxonomy (Metal/Metal vs. Metal/Plastic, Real Riders, base codes), quick rarity cues, glossary reference (ZAMAC, Short Card, Tampo, Error Car), and a portable checklist with JSON backup.
- **Key Features Used:** Rarity & Era filters, Collector Tips & Base-Code Decoder reference, **My Garage** checklist with completion %, JSON export/import, Hard-mode trivia.

---

## 5. Product Scope

### 5.1 In-Scope (MVP — v1.0)
- **Catalog & Encyclopedia:** 12 Hot Wheels product lines/categories, chronological history timeline (1968–Modern Era), 42+ curated real castings from `data/hotwheels-catalog.json`, Collector Glossary, and base-code guide.
- **Search, Filter & Sort:** Instant text search, category pills, rarity tier filter, era filter, and sort controls (Popularity, Rarity Score, Year, Value).
- **Interactive Car Inspector:** Blister-card flip modal displaying front visual/specs, rear collector card (history, fun fact, collector tip, USD/INR estimated value range), performance stat bars, **Add to Garage** toggle, and **Race This Car** launcher.
- **Market Insights Lab:** Interactive data visualizations summarizing rarity distribution, value tiers by line, era output trends, and illustrative collector demographics.
- **Personal Garage / Checklist:** Drawer/panel tracking owned cars & wishlist, completion percentage meter, `localStorage` persistence, and JSON export/import.
- **Arcade Game Hub:**
  - **Track Rush** — Playable HTML5 Canvas endless/checkpoint lane-racer with keyboard (`←/→` or `A/D`, `Space` boost) and mobile touch controls, obstacles, boost pads, coins/flames, dynamic HUD, and local leaderboard.
  - **Collector Showdown** — 15-question multiple-choice Hot Wheels trivia quiz with difficulty tags, instant explanations, streak multiplier, and high-score tracking.
- **Documentation Suite:** BRD (`BUSINESS_REQUIREMENTS.md`), Market Research (`docs/market-research.md`), Content Guide (`docs/content-guide.md`), Data Analysis (`docs/data-analysis.md`), and UI/UX Design Spec (`docs/ui-ux-design-spec.md`).
- **Legal & Accessibility Baseline:** Non-affiliated Mattel fan disclaimer, WCAG AA contrast, keyboard navigation, and `prefers-reduced-motion` support.

### 5.2 Phase 2 Roadmap (Future Enhancements)
- Live community-submitted sighting logs & peg-hunt heatmaps (region-filtered, including India retail drops).
- Cloud-synced user accounts with shareable public Garage showcase URLs.
- Interactive **Base Code & Case Code Decoder** widget (e.g., entering `U38A` outputs manufacturing year/week/plant).
- Multi-car head-to-head ghost racing & daily Track Rush track seeds.
- Verified marketplace API integrations for live sold-comp price ranges (replacing illustrative estimates).
- Affiliate retail lookup links (Amazon, specialty die-cast shops, collector conventions).

### 5.3 Out-of-Scope (MVP)
- Direct e-commerce checkout, payment processing, or peer-to-peer escrow trading.
- User authentication, backend database servers, or real-time multiplayer networking.
- Official Mattel trademark assets, proprietary licensed photography, or scraped copyrighted catalog imagery (MVP uses custom vector/canvas silhouettes & stylized blister-card graphics).
- Financial/investment advice or guaranteed secondary-market appraisal guarantees.

---

## 6. Functional Requirements

### A. Catalog & Encyclopedia
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-01** | The system **shall** load catalog, category, era, market stats, and trivia data dynamically from `data/hotwheels-catalog.json` with graceful error handling. | P0 |
| **FR-02** | The app **shall** present a dedicated **Lines & Types Guide** detailing all 12 categories (price bands in USD & INR, rarity level 1–5, body material, wheel type, release frequency, and typical value range). | P0 |
| **FR-03** | The app **shall** display a chronological **History Timeline** spanning 1968 (*Sweet 16 / Redline Era*) through the modern collector era (including Treasure Hunts 1995, RLC 2002, STH 2007, Car Culture 2016, Chase `0/5` 2022, and Formula 1® 2024–2026). | P0 |
| **FR-04** | The app **shall** include a searchable **Collector Glossary** explaining core hobby terminology (`ZAMAC`, `Spectraflame`, `Real Riders`, `Blister Card`, `Tampo`, `Short Card`, `Chase`, `Error Car`, `Casting`, `Base Code`, `Circle Flame Logo`, etc.). | P1 |

### B. Search, Filter & Discovery
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-05** | Users **shall** filter castings instantly via free-text search (name, designer, series, tags), category pills, rarity tier, and historical era — combinable simultaneously. | P0 |
| **FR-06** | Users **shall** sort visible castings by Popularity, Rarity Score, Release/Debut Year, Estimated Value, or Alphabetical name, with a visible result counter and one-click "Clear Filters" reset. | P0 |

### C. Market Research & Analytics Insights
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-07** | The app **shall** display interactive visual charts derived from `marketStats` covering: (a) rarity distribution, (b) estimated value tiers by line, (c) era output trends, and (d) illustrative collector demographics. | P0 |
| **FR-08** | Every market figure and secondary-market price estimate (`USD` / `INR`) **shall** display a clear inline note stating that values are illustrative/modeled estimates rather than live quotes or financial advice. | P0 |

### D. Interactive UI/UX & Personal Garage Tracker
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-09** | Clicking any casting card **shall** open an interactive **Car Inspector Modal** featuring a flippable Blister-Card view (front specs & stylized vehicle artwork; back history, fun fact, collector tip, and value estimates) plus normalized 1–100 stat bars. | P0 |
| **FR-10** | High-rarity cards (`Treasure Hunt`, `Super Treasure Hunt`, `Chase`, `RLC Exclusive`) **shall** display restrained, collector-authentic foil/metallic accent shimmer (disabled automatically when `prefers-reduced-motion` is enabled). | P1 |
| **FR-11** | Users **shall** add/remove any casting to **My Garage** (Owned) or Wishlist from either the catalog card or the Car Inspector Modal, with visual ownership badges. | P0 |
| **FR-12** | The **My Garage Drawer** **shall** persist all state in browser `localStorage`, display completion progress (`owned / total` and `%`), and show estimated aggregate collection value range. | P0 |
| **FR-13** | Users **shall** export their Garage state as a downloadable `.json` file and import a previously exported `.json` backup with schema validation and user feedback. | P1 |

### E. Playable Arcade Game Hub
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-14** | **Track Rush (Canvas Mini-Game)** **shall** allow players to select any casting from the catalog (or launch directly via **"Race This Car"** in the Inspector) so the car's `stats` (`speed`, `acceleration`, `handling`, `boost`, `weight`) meaningfully affect gameplay feel. | P0 |
| **FR-15** | **Track Rush** **shall** support responsive 60fps-targeted HTML5 Canvas rendering, lane switching via keyboard (`ArrowLeft`/`ArrowRight`, `A`/`D`), boost activation (`Space`/`Shift`/`ArrowUp`), pause/mute toggles, and on-screen mobile touch controls. | P0 |
| **FR-16** | **Track Rush** **shall** track score, distance, speed, boost meter, and local personal best in `localStorage`, displaying distinct win/crash/high-score feedback and one-click instant replay. | P0 |
| **FR-17** | **Collector Showdown (Trivia Quiz)** **shall** present questions from `quizQuestions` with 4 choices, optional difficulty filter, streak tracking, immediate factual explanation after each answer, final rank badge, and replay option. | P0 |

### F. Accessibility, SEO & Legal
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-18** | The HTML document **shall** include semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), descriptive `<title>`, Open Graph/meta description tags, and a persistent non-affiliated fan-project disclaimer in the footer. | P0 |

---

## 7. Non-Functional Requirements

| Category | ID | Specification |
| :--- | :--- | :--- |
| **Performance** | **NFR-01** | Initial page render (LCP) ≤ 2.5 s on simulated 4G; zero heavy external build step or bloated runtime frameworks required to run; local assets cached cleanly. |
| **Responsiveness** | **NFR-02** | Fluid, touch-friendly layout validated across `360px` (mobile), `768px` (tablet), and `1280px+` (desktop) with no clipped cards, overflowing tables, or unplayable canvas dimensions. |
| **Accessibility** | **NFR-03** | WCAG 2.1 AA minimum color contrast (`≥ 4.5:1` for body text), full keyboard operability (including `Escape` to close modals/drawers and visible focus rings), descriptive `aria-label` attributes, live status updates, and `@media (prefers-reduced-motion: reduce)` compliance. |
| **Data Integrity** | **NFR-04** | `data/hotwheels-catalog.json` must pass strict JSON validation (`python3 -m json.tool`) and conform to the schema documented in `docs/data-analysis.md`. |
| **Browser Support** | **NFR-05** | Full functionality on the latest 2 versions of Chrome, Edge, Firefox, and Safari (desktop & mobile). |
| **Privacy & Safety** | **NFR-06** | Zero forced account creation, zero PII collection, and 100% client-side `localStorage` persistence suitable for family-friendly browsing. |
| **Trademark & Legal** | **NFR-07** | Prominent fan-project disclaimer clarifying that *Hot Wheels*, *Red Line Club*, *Spectraflame*, *Real Riders*, *Treasure Hunt*, *Monster Trucks*, and related names are trademarks of **Mattel, Inc.** (and third-party automotive/entertainment marks belong to their respective owners). No unauthorized official logos or copyrighted packaging scans. |

---

## 8. Multi-Role Delivery Charter

| Role | Agent / Owner | Core Deliverables | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| **Market Researcher** | `@market-researcher` | `docs/market-research.md` | Global & India die-cast sizing, Mattel/Hot Wheels brand positioning, product taxonomy, competitor teardown, retention & monetization strategy with cited sources. |
| **Content Writer** | `@content-writer` | `BUSINESS_REQUIREMENTS.md`, `docs/content-guide.md` | Polished BRD, brand voice rules, hero/section copy, 12-line descriptions, 1968–modern history timeline, collector glossary, game UI copy, legal disclaimers. |
| **Data Analyst** | `@data-analyst` | `data/hotwheels-catalog.json`, `docs/data-analysis.md` | Validated 42-casting structured dataset, market chart summaries, 15 trivia questions, descriptive stats, rarity/value drivers, and telemetry event tracking plan. |
| **Senior UI/UX Designer** | `@uiux-designer` | `docs/ui-ux-design-spec.md` | Authentic die-cast design system & color tokens, IA sitemap, desktop/mobile wireframes, micro-interaction spec, game UX loop, and WCAG/breakpoint rules. |
| **Senior Product Engineer** | `@product-engineer` | Web app (`index.html`, `styles/`, `js/`, etc.) | Production-quality responsive frontend integrating the catalog JSON, charts, Blister-Card modal, My Garage persistence, **Track Rush** canvas game, and **Collector Showdown** quiz. |

---

## 9. Acceptance Criteria Checklist

The MVP release is considered **Done** when all criteria below pass verification:

- [ ] **BRD & Prompt Traceability:** `BUSINESS_REQUIREMENTS.md` includes the side-by-side Original vs. Optimized prompt table, KPIs, personas, FR-01..FR-18, NFR-01..NFR-07, and role charter.
- [ ] **Editorial Readiness:** `docs/content-guide.md` delivers ready-to-paste copy for Hero, all major Hot Wheels lines, 1968–modern timeline, Collector Glossary, both arcade modes, and legal disclaimer.
- [ ] **Market Research Grounding:** `docs/market-research.md` cites real sources/URLs, covers Global + India context, competitors, and marks modeled estimates clearly.
- [ ] **Data Validity:** `data/hotwheels-catalog.json` parses cleanly without errors, includes 10–12 categories, 42 castings, `marketStats`, and 15 trivia questions; `docs/data-analysis.md` documents schema, stats, and telemetry plan.
- [ ] **UI/UX Spec Completeness:** `docs/ui-ux-design-spec.md` defines non-cliché die-cast design tokens, Mermaid sitemap, desktop/mobile wireframes, animation/reduced-motion spec, game UX loop, and WCAG AA accessibility targets.
- [ ] **Catalog & Filtering Live:** Users can search, filter by category/rarity/era, sort castings, and inspect any car via the Blister-Card Flip modal with stat bars.
- [ ] **Garage Persistence Live:** Users can add/remove cars to My Garage, see live completion %, refresh the browser without losing data, and export/import JSON cleanly.
- [ ] **Market Visuals Live:** At least 3–4 data visualizations render from `marketStats` with clear "illustrative estimate" labels and dual USD/INR context.
- [ ] **Arcade Playable:** **Track Rush** runs smoothly with keyboard & touch controls, reflects selected car stats, awards high scores; **Collector Showdown** trivia scores answers, displays explanations, and supports replay.
- [ ] **Responsive & Legal Check:** Clean layout at `360px`, `768px`, and `1280px+`; zero console errors; visible non-affiliated Mattel fan-project disclaimer in footer.
