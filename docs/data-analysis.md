# Data Analysis & Catalog Architecture — Hot Wheels Hub & Collector Arcade

**Document Owner:** Data Analyst  
**Dataset:** [`hotwheels-catalog.json`](../data/hotwheels-catalog.json)  
**Schema Version:** `1.0.0`  
**Last Updated:** `2027-01-01`  
**Currency Reference:** Illustrative ~₹85 INR per $1 USD (rounded to practical market bands; actual Indian prices vary by BIS availability, import duty, and hobby-shop premiums).

> **Disclaimer:** Hot Wheels and all related vehicle names/trademarks belong to Mattel, Inc. This is an unofficial fan-curated dataset. Secondary-market value bands, rarity scores, arcade gameplay stats, and historical/demographic estimates inside `marketStats` are illustrative models for educational and entertainment use—not guaranteed appraisals.

---

## 1. Data Architecture & JSON Schema

[`data/hotwheels-catalog.json`](../data/hotwheels-catalog.json) is a self-contained relational JSON document optimized for zero-build static web apps (and mirrored into `data-bundle.js` for `file://` compatibility). Its 6 top-level keys separate reference taxonomies, core catalog records, pre-aggregated chart arrays, and trivia content:

```text
hotwheels-catalog.json (92 KB)
├── meta             → schemaVersion, title, lastUpdated, currencyBasis, disclaimer, counts
├── categories[12]   → Product line definitions & retail price bands (USD/INR)
├── eras[6]          → Chronological history (1968–Present) & innovations
├── cars[42]         → Core die-cast casting records linked via categoryId & eraId
├── marketStats      → Chart-ready aggregates (rarity, line value, era trend, demographics)
└── quizQuestions[15]→ Timed trivia bank for Collector Showdown arcade mode
```

### Entity-Relationship Overview

- `cars[].categoryId` → foreign key to `categories[].id` (strict 12/12 coverage; ≥2 cars per category)
- `cars[].eraId` → foreign key to `eras[].id` (strict 6/6 coverage)
- `marketStats.valueTiersByLine[].categoryId` → foreign key to `categories[].id`
- `marketStats.eraOutputTrend[].eraId` → foreign key to `eras[].id`

### Schema Field Reference

#### `categories[]` (12 records)
| Field | Type | Notes |
| --- | --- | --- |
| `id`, `name`, `badge` | `string` | Kebab-case PK, display label, compact card badge (`ML`, `TH`, `STH`, `CC`, `BLV`, `TT`, `RLC`, `MT`, `F&F`, `POP`, `TRK`, `SET`) |
| `priceBandUSD`, `priceBandINR` | `{ min, max }` | Typical retail price range |
| `rarityLevel` | `integer (1–5)` | Ordinal collectibility tier (1 = everyday retail, 5 = apex chase/exclusive) |
| `releaseFrequency` | `string` | Annual wave cadence |
| `bodyMaterial`, `wheels` | `string` | Construction spec (e.g., `Metal/Metal`, `Real Riders`) |
| `description`, `typicalValueRange` | `string` | UI copy and broad secondary-market guidance |

#### `eras[]` (6 records)
`id`, `name`, `period`, `startYear`, `endYear`, `summary`, `keyInnovations[]`, `iconicReleases[]`, `annualCastingVolumeNote`, `avgRetailUSD`, `estCollectorSharePct`.

#### `cars[]` (42 records)
| Field Group | Fields & Constraints |
| --- | --- |
| **Identity** | `id` (unique kebab-case), `name`, `categoryId`, `series`, `year` (1968–2024), `debutYear` (1968–2020), `eraId`, `designer`, `country` |
| **Visuals & Silhouette** | `color`, `hexColor`, `accentColor`, `scale` (`"1:64"`), `silhouetteType` (enum: `muscle`, `supercar`, `jdm`, `truck`, `monster`, `futuristic`, `classic`, `popculture`, `transport`, `track`) |
| **Specs & Collectibility** | `bodyType` (`Metal/Metal` or `Metal/Plastic`), `wheelType`, `rarity` (enum: `Common`, `Uncommon`, `Rare`, `Treasure Hunt`, `Super Treasure Hunt`, `Chase`, `RLC Exclusive`), `rarityScore` (`1–100`), `popularityScore` (`1–100`), `tags[]` |
| **Market Valuation** | `estValueUSD` (`{ min, max }`), `estValueINR` (`{ min, max }`) — illustrative secondary-market estimates |
| **Track Rush Stats** | `stats`: `{ speed, acceleration, handling, boost, weight }`, each bounded `1–100` |
| **Editorial** | `specialFeature`, `funFact`, `collectorTip` |

#### `quizQuestions[]` (15 records)
`id` (`q1`–`q15`), `question`, `options` (exact length 4), `correctIndex` (`0–3`), `explanation`, `difficulty` (`Easy` = 6, `Medium` = 6, `Hard` = 3).

---

## 2. Computed Catalog Summary Statistics

All figures below are computed directly from the 42 validated records in [`data/hotwheels-catalog.json`](../data/hotwheels-catalog.json).

### Portfolio Headline Metrics
- **Total Catalog Records:** `42` iconic real-world castings (`12` categories, `6` eras, `15` trivia questions)
- **Release Year Span:** `1968` to `2024` (casting debut years: `1968` to `2020`)
- **Total Catalog Estimated Value Sum:**
  - **USD:** `$2,266 – $5,116` (midpoint sum: **`$3,691.00`**)
  - **INR:** `₹1,92,788 – ₹4,35,150` (midpoint sum: **`₹3,13,969`**)
- **Valuation Distribution Skew:** Mean midpoint **`$87.88`** (`₹7,475`) vs. exact **median midpoint `$39.75`** (`₹3,369`). The mean is **2.21× the median**, reflecting classic collectible power-law skew driven by low-run grails (`'67 Camaro 1995 TH`, `2019 RLC BNR34`, `1968 Custom Camaro`).
- **Average Popularity / Rarity Scores:** Popularity **`90.8 / 100`** | Rarity Score **`70.5 / 100`**
- **Construction Split:** **`27` Metal/Metal** (`64.3%`) vs. **`15` Metal/Plastic** (`35.7%`)

### Breakdown by Product Line (`categories`)
| Category | Badge | Cars | Avg Rarity Score | Avg Popularity | Avg Est. Value (USD) | Avg Est. Value (INR) |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Mainline | `ML` | 7 | 64.3 | 90.4 | $35.4 – $138.7 | ₹3,004 – ₹11,807 |
| Treasure Hunt | `TH` | 3 | 82.0 | 90.0 | $197.0 – $351.0 | ₹16,750 – ₹29,850 |
| Super Treasure Hunt | `STH` | 4 | 94.2 | 95.0 | $110.0 – $222.5 | ₹9,362 – ₹18,925 |
| Car Culture | `CC` | 5 | 78.0 | 92.0 | $31.4 – $70.4 | ₹2,670 – ₹5,990 |
| Boulevard | `BLV` | 3 | 68.0 | 90.3 | $17.7 – $41.7 | ₹1,492 – ₹3,550 |
| Team Transport | `TT` | 3 | 80.3 | 91.7 | $33.7 – $75.0 | ₹2,883 – ₹6,383 |
| Red Line Club (RLC) | `RLC` | 4 | 94.2 | 92.5 | $130.0 – $273.8 | ₹11,056 – ₹23,262 |
| Monster Trucks | `MT` | 3 | 37.0 | 86.3 | $6.0 – $19.3 | ₹510 – ₹1,633 |
| Fast & Furious | `F&F` | 3 | 74.3 | 96.0 | $21.7 – $52.7 | ₹1,848 – ₹4,483 |
| Pop Culture / Entertainment | `POP` | 3 | 67.0 | 92.0 | $15.7 – $40.7 | ₹1,342 – ₹3,467 |
| Track Stars / Stunt | `TRK` | 2 | 21.0 | 77.5 | $2.0 – $6.5 | ₹179 – ₹555 |
| Collector Sets / 5-Packs | `SET` | 2 | 48.5 | 87.5 | $11.0 – $27.0 | ₹950 – ₹2,295 |

> *Analytical Note:* Mainline and Treasure Hunt averages are elevated by legacy vintage benchmarks (`1968 Custom Camaro` at $120–$480, `1969 Twin Mill` at $65–$260, and the `1995 TH '67 Camaro` at $550–$950). Modern mainline/TH releases typically trade under $20.

### Breakdown by Rarity Tier
| Rarity Tier | Count | Share | Avg Rarity Score | Midpoint USD (Min / Median / Mean / Max) |
| --- | :---: | :---: | :---: | :---: |
| Common | 7 | 16.7% | 27.9 | $4.0 / $8.0 / $7.6 / $13.0 |
| Uncommon | 10 | 23.8% | 62.5 | $17.0 / $25.2 / $27.7 / $60.0 |
| Rare | 13 | 31.0% | 80.5 | $30.0 / $48.0 / $74.3 / $300.0 |
| Treasure Hunt | 3 | 7.1% | 82.0 | $12.0 / $60.0 / $274.0 / $750.0 |
| Super Treasure Hunt | 4 | 9.5% | 94.2 | $130.0 / $162.5 / $166.2 / $210.0 |
| Chase (`0/5`) | 1 | 2.4% | 93.0 | $100.0 / $100.0 / $100.0 / $100.0 |
| RLC Exclusive | 4 | 9.5% | 94.2 | $87.5 / $152.5 / $201.9 / $415.0 |

### Breakdown by Era
| Era | Period | Cars | Share | Modeled Collector Share % |
| --- | :---: | :---: | :---: | :---: |
| Redline Era | 1968–1977 | 3 | 7.1% | 15% |
| Blackwall & Hot Ones Era | 1977–1994 | 2 | 4.8% | 22% |
| Treasure Hunt & First Editions Era | 1995–2004 | 4 | 9.5% | 30% |
| Super Treasure Hunt & Modern Chase Era | 2005–2012 | 3 | 7.1% | 36% |
| Car Culture & JDM Renaissance | 2013–2019 | 13 | 31.0% | 44% |
| Modern Collector & Global Era | 2020–Present | 17 | 40.5% | 50% |

*`30` of `42` entries (`71.4%`) represent post-2013 releases, mirroring the modern surge in adult-focused premium lines (`Car Culture`, `Team Transport`, `Boulevard`, `F&F Premium`).*

### Distribution by Silhouette, Country & Performance Stats
- **Silhouettes (`silhouetteType`):** `jdm` (10), `supercar` (7), `muscle` (6), `classic` (4), `transport` (3), `monster` (3), `popculture` (3), `futuristic` (2), `truck` (2), `track` (2).
- **Avg Midpoint USD by Silhouette:** `muscle` (`$194.8`), `classic` (`$130.5`), `truck` (`$116.2`), `jdm` (`$90.4`), `futuristic` (`$86.8`), `supercar` (`$56.6`), `transport` (`$54.3`), `popculture` (`$28.2`), `monster` (`$12.7`), `track` (`$4.2`).
- **Country of Real-World Origin / Design:** USA (`22`), Japan (`13`), Germany (`4`), Italy (`2`), Sweden (`1`).
- **Arcade Stat Averages (1–100):**
  - `speed`: avg **`86.5`** (range `62–99`)
  - `acceleration`: avg **`86.9`** (range `74–97`)
  - `handling`: avg **`79.9`** (range `58–97`)
  - `boost`: avg **`87.3`** (range `72–99`)
  - `weight`: avg **`67.8`** (range `48–99`)
- **Top 5 Highest Estimated Max Value (USD):**
  1. `'67 Camaro (1995 TH)` — `$550 – $950` (`₹46,750 – ₹80,750`, rarity `98`)
  2. `Nissan Skyline GT-R (BNR34) RLC` — `$280 – $550` (`₹23,800 – ₹46,750`, rarity `99`)
  3. `Custom Camaro (1968)` — `$120 – $480` (`₹10,200 – ₹40,800`, rarity `91`)
  4. `'55 Chevy Bel Air Gasser (STH)` — `$140 – $280` (`₹11,900 – ₹23,800`, rarity `96`)
  5. `Twin Mill (1969)` — `$65 – $260` (`₹5,500 – ₹22,100`, rarity `86`)
- **Top 5 Fastest (Track Rush `speed`):** `Koenigsegg Jesko` (`99`), `Mazda 787B (STH)` (`97`), `24 Ours` (`96`), `Nissan GT-R (R35) NISMO` (`96`), `Ferrari F40` (`95`).

---

## 3. Rarity & Secondary-Market Value Analysis

Why do select 1:64 castings selling for `$1.18–$25` at retail routinely trade at **10×–500×** retail? Four compounding drivers explain the spread inside our dataset:

1. **Asymmetric Supply Mechanics (STH, Chase `0/5`, RLC):**  
   - **Super Treasure Hunts** maintain a median midpoint of **`$162.50`** in our catalog versus **`$8.00`** for Common castings (**~20.3× multiple**). Because STHs replace random mainline units at retail for standard peg price, the instant arbitrage gap drives aggressive hunting and aftermarket pricing.
   - **RLC Exclusives** post a median midpoint of **`$152.50`** (mean `$201.90`, peaking at `$280–$550` for the numbered `/12,500` 2019 Bayside Blue BNR34). Numbered holograms, opening hoods, and multi-stage Spectraflame finishes anchor long-term collector floors.
   - **Car Culture `0/5` Chase editions** (represented by the stealth-black Porsche 911 GT3 RS at `$65–$135`) replicate STH scarcity inside the Premium line.

2. **Casting Cult Status (JDM, Gasser & Squarebody Trucks):**  
   - Modern JDM icons (`Nissan Skyline GT-R BNR34`, `'71 Datsun 510 Wagon`, `Toyota Supra MK4`, `Mazda 787B`) sit at the intersection of 1990s–2000s motorsport nostalgia, *Fast & Furious* pop culture, and customizer wheel-swap demand—giving JDM **`10` catalog entries** and an avg midpoint of **`$90.40`** despite mostly recent release dates.
   - Brendon Vetuskey's **`'55 Chevy Bel Air Gasser`** and Jun Imai's **`'83 Chevy Silverado`** bridge traditional American drag/truck enthusiasts with modern Hot Wheels hunters, elevating even modern reissues into blue-chip trading fodder.

3. **Vintage Survival Bias & Discontinued Licenses:**  
   - 1968–1974 Redlines (`Custom Camaro`, `Twin Mill`) command steep premiums due to age, fragile Spectraflame toning, and missing intact hoods/engines.
   - Similarly, early Treasure Hunts (`1995 '67 Camaro`, limited to `10,000` units with Real Riders) and paused-license castings (`Ferrari F40`) show permanent supply ceilings.

4. **India & APAC Import Premium:**  
   - While global Mainline retail anchors near `$1.18–$1.99`, Indian collectors face fluctuating BIS certification windows, import freight, and customs duties on Premium/RLC drops—pushing realistic secondary-market prices in INR slightly above pure FX parity on high-demand JDM and F&F castings.

---

## 4. Analytics & Telemetry Event Tracking Plan

When deploying **Hot Wheels Hub & Collector Arcade** with privacy-conscious telemetry (e.g., Plausible, PostHog, or GA4 without PII), implement the following event taxonomy to track discovery, collector retention, and arcade engagement:

| Category | Event Name | Trigger | Key Properties | Primary KPI |
| --- | --- | --- | --- | --- |
| **Navigation** | `page_view` | Initial load / hash section jump | `section`, `theme_mode`, `currency_mode`, `viewport_bucket` | Landing bounce rate, section depth |
| **Discovery** | `catalog_search` | Debounced search submit (≥2 chars) | `query_length`, `result_count`, `has_zero_results` | Zero-result search rate (<5% target) |
| **Filtering** | `catalog_filter_change` | Category pill, rarity, era, or sort change | `filter_type`, `filter_value`, `active_filter_count`, `result_count` | Filter adoption rate, top explored lines |
| **Inspection** | `car_modal_open` / `car_card_flip` | Open Car Inspector or flip blister front/back | `car_id`, `category_id`, `rarity`, `side` | Card-flip engagement rate |
| **Garage** | `garage_item_toggle` | Add/remove Owned or Wishlist item | `car_id`, `list_type` (`owned`/`wishlist`), `action`, `garage_size` | Garage activation % (≥25% target) |
| **Garage** | `garage_export` / `garage_reset` | JSON backup download or reset confirm | `owned_count`, `wishlist_count`, `est_portfolio_usd` | Power-user retention signal |
| **Market Lab** | `currency_toggle` / `timeline_era_select` | Switch USD↔INR or click Era node | `currency`, `era_id` | Global vs. India audience split |
| **Arcade (Track Rush)** | `game_start` | Start/restart race | `car_id`, `silhouette_type`, `muted`, `device_type` | Arcade start rate, car pick diversity |
| **Arcade (Track Rush)** | `game_end` | Lives reach 0 or manual quit | `car_id`, `score`, `distance`, `coins`, `duration_sec`, `is_new_pb` | Avg session duration, replay rate |
| **Arcade (Quiz)** | `quiz_complete` | Finish 15-question Collector Showdown | `score`, `correct_count`, `max_streak`, `rank_badge`, `duration_sec` | Completion %, difficulty balance |
| **Badges** | `badge_unlocked` | First-time milestone achievement | `badge_id`, `trigger_source` | Gamified progression rate |

### Recommended Dashboards & Retention Cohorts
1. **Score & Difficulty Distribution (Arcade):** Histogram of `game_end.score` and `quiz_complete.correct_count` segmented by `device_type` (mobile touch vs. desktop keyboard) to verify fair lane-swap physics and quiz difficulty balance (`Easy`/`Medium`/`Hard`).
2. **Retention Cohorts (D1 / D7 / D30):** Group users by first-visit week and compare repeat return rates across three behavioral segments: *Browse-Only*, *Garage Builders* (≥3 saved items), and *Arcade Players* (≥1 completed race/quiz). Track whether gamification drives the expected session-time and repeat-visit lift.
3. **Garage Portfolio Analytics:** Aggregate anonymized `garage_item_toggle` counts by `categoryId` and `silhouetteType` to spotlight the hottest community-wanted castings for future catalog expansions.

---

## 5. Data Quality & Validation Results

Validation executed against `/home/antigravity/hot-wheels-hub/data/hotwheels-catalog.json` using Python 3 and Node.js:

| Check | Command / Rule | Result |
| --- | --- | :---: |
| **JSON Syntax (Python)** | `python3 -m json.tool data/hotwheels-catalog.json > /dev/null` | **PASS** (exit 0) |
| **JSON Parse (Node.js)** | `node -e "require('./data/hotwheels-catalog.json')"` | **PASS** (`cars=42, cats=12, eras=6, quiz=15`) |
| **Primary Key Uniqueness** | Unique IDs across `cars` (42), `categories` (12), `eras` (6) | **PASS** (0 duplicates) |
| **Referential Integrity** | All `categoryId` ∈ `categories`, all `eraId` ∈ `eras`, ≥2 cars/category | **PASS** (12/12 categories, 6/6 eras) |
| **Enum & Bounds Validation** | `silhouetteType`, `rarity`, `rarityScore` (1–100), `popularityScore` (1–100), `stats.*` (1–100), `min ≤ max` valuations | **PASS** (0 violations) |
| **Null / Empty Check** | No `null`, `""`, or empty arrays across all 42 car objects | **PASS** (`BAD_FIELDS: []`) |
| **Aggregate Reconciliation** | `valueTiersByLine`, `rarityDistribution`, `eraOutputTrend` sums = `42`; `collectorDemographics` shares = `100%` | **PASS** |
| **Quiz Integrity** | 15 questions, exactly 4 options each, `correctIndex ∈ [0..3]` | **PASS** |
