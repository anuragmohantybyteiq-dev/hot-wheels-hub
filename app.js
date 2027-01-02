/* ============================================================================
   Hot Wheels Hub & Collector Arcade — Main Application Controller
   Vanilla ES2022+ | Zero Dependencies | Dual-mode fetch + data-bundle.js
   ============================================================================ */
(() => {
  'use strict';

  const STORAGE_KEYS = {
    prefs: 'hwh_prefs_v1',
    garage: 'hwh_garage_v1',
    arcade: 'hwh_arcade_v1',
  };

  const FOIL_RARITIES = new Set([
    'Treasure Hunt',
    'Super Treasure Hunt',
    'Chase',
    'RLC Exclusive',
  ]);

  const COLLECTOR_GLOSSARY = [
    { term: 'Base Code', def: 'Stamped underside build code since 2008: Letter = year (A=2008, skipping I/O/Q; U=2025, V=2026, W=2027), digits = week (01–52). Copyright © shows tooling debut, not build year.' },
    { term: 'Blister Card', def: 'Cardboard backing plus clear molded plastic bubble protecting a 1:64 car. Collectors prize crisp corners, unbent J-hooks, and crack-free blisters.' },
    { term: 'Case Code (A–Q)', def: 'Identifies which of the 15 annual Mainline shipping mixes (A–H, J–N, P, Q; I & O skipped) carries a given casting.' },
    { term: 'Casting', def: 'The sculpted metal mold used to produce a vehicle (e.g., \'55 Chevy Bel Air Gasser). One casting spawns dozens of paint/wheel variations.' },
    { term: 'Chase (0/5)', def: 'Ultra-low-production alternate variant hidden inside Car Culture mixes since 2022, usually black or gold and numbered 0/5.' },
    { term: 'Circle Flame Logo', def: 'Small flame-inside-circle mark printed on modern regular Treasure Hunts (2013+) and echoed in silver on the card behind the blister.' },
    { term: 'Error Car', def: 'Factory quirk that slipped past QC: missing tampos, mismatched wheels, unspun rivets, or wrong car on card. Niche collector favorite.' },
    { term: 'Fantasy Casting', def: 'Original in-house Hot Wheels design (Twin Mill, Bone Shaker, Rip Rod) rather than a licensed real-world vehicle.' },
    { term: 'Metal/Metal', def: 'Die-cast metal body AND metal chassis/base. Standard across Car Culture, Boulevard, Team Transport, and RLC lines.' },
    { term: 'Real Riders', def: 'Two-piece collector wheels featuring detailed hubs wrapped in soft rubber tires — found on Premium lines, STH, and RLC.' },
    { term: 'Redline', def: 'Vintage 1968–1977 cars wearing a red pinstripe on the tire sidewall, plus modern tribute wheels honoring the originals.' },
    { term: 'Short Card', def: 'Compact half-height blister card common in Europe, India, and checkout lanes — same 1:64 car, distinct collectible card art.' },
    { term: 'Spectraflame', def: 'Translucent candy-coat lacquer sprayed over polished bare metal for deep jewel shine — used on 1968 Sweet 16, STH, and RLC.' },
    { term: 'Tampo', def: 'Pad-printed racing stripes, sponsor decals, headlights, and emblems stamped cleanly onto die-cast bodies.' },
    { term: 'TH / STH ("Soup")', def: 'Regular Treasure Hunts hide a Circle Flame; Super Treasure Hunts upgrade to Spectraflame paint, Real Riders tires, TH tampo, and gold card flame.' },
    { term: 'ZAMAC', def: 'Zinc-Aluminum-Magnesium-Copper alloy. ZAMAC editions leave bare brushed metal exposed beneath sharp tampos.' },
  ];

  const BADGE_DEFS = [
    { id: 'first-car', icon: '01', name: 'Garage Opener', desc: 'Add your first casting to My Garage.' },
    { id: 'collector-5', icon: '05', name: 'Peg Hunter', desc: 'Own 5 or more castings in your garage.' },
    { id: 'rare-finder', icon: 'TH', name: 'Flame Seeker', desc: 'Add a TH, STH, Chase, or RLC casting.' },
    { id: 'collector-15', icon: '15', name: 'Display Case', desc: 'Own 15 or more castings in your garage.' },
    { id: 'first-launch', icon: 'TR', name: 'First Launch', desc: 'Finish a Track Rush run.' },
    { id: 'coin-hunter', icon: '10', name: 'Token Sweeper', desc: 'Grab 10+ Flame Coins in a single run.' },
    { id: 'track-legend', icon: '3K', name: 'Track Legend', desc: 'Score 3,000+ points or reach 1,500m.' },
    { id: 'quiz-ace', icon: '70', name: 'Showdown Regular', desc: 'Score 70%+ in Collector Showdown.' },
    { id: 'rlc-master', icon: '90', name: 'Archive Master', desc: 'Score 90%+ in Collector Showdown.' },
  ];

  const RARITY_CHART_COLORS = {
    'Common': 'var(--chart-common)',
    'Uncommon': 'var(--chart-uncommon)',
    'Rare': 'var(--chart-rare)',
    'Treasure Hunt': 'var(--chart-th)',
    'Super Treasure Hunt': 'var(--chart-sth)',
    'Chase': 'var(--chart-chase)',
    'RLC Exclusive': 'var(--chart-rlc)',
  };

  const GAME_QUIPS = {
    crash: [
      'Derailed! Even the Sweet 16 needed a second run.',
      'Blister cracked — shake it off and launch again.',
      'Cone strike! Better luck keeping the paint mint.',
      'Spun out on the banked turn. Resetting the launcher!',
    ],
    solid: [
      'Clean apexes! That axle is dialed in.',
      'Smooth rolling — your collector shelf would be proud.',
      'Serious Track Star energy out there.',
    ],
    record: [
      'NEW RECORD! Certified Legend of the Orange Track.',
      'Pure Spectraflame speed — nobody on the pegs is catching that.',
      'Unstoppable! Frame that run in a Kar Keeper.',
    ],
  };

  const reducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    data: null,
    dataSource: 'bundle',
    theme: 'light',
    currency: 'USD',
    muted: false,
    filters: {
      search: '',
      categoryId: 'all',
      rarity: 'all',
      eraId: 'all',
      sort: 'featured',
    },
    selectedEraId: null,
    activeInspectorCarId: null,
    inspectorFlipped: false,
    garageTab: 'owned',
    arcadeMode: 'track-rush',
    selectedRaceCarId: null,
    garage: {
      owned: [],
      wishlist: [],
      unlockedBadges: [],
    },
    arcadeStats: {
      bestScore: 0,
      bestDistance: 0,
      bestCoins: 0,
      racesPlayed: 0,
      totalCoins: 0,
      quizBestScore: 0,
      quizBestStreak: 0,
      quizzesCompleted: 0,
      topRank: 'Peg-Hunt Rookie',
      lastCarId: null,
    },
    lastFocusedEl: null,
  };

  const quizState = {
    difficulty: 'All',
    questions: [],
    index: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    timeLeft: 15,
    timerId: null,
    answered: false,
    phase: 'start', // 'start' | 'active' | 'done'
  };

  /* -------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeStorageGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable (private mode or quota) — fail gracefully
    }
  }

  function announce(msg) {
    const el = $('#sr-announcer');
    if (el) {
      el.textContent = '';
      window.setTimeout(() => { el.textContent = msg; }, 20);
    }
  }

  function showToast(msg) {
    const stack = $('#toast-stack');
    if (!stack) return;
    const existing = Array.from(stack.children);
    if (existing.some((el) => el.textContent === msg)) return;
    while (stack.children.length >= 2) {
      stack.firstElementChild.remove();
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    stack.appendChild(toast);
    announce(msg);
    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 180ms ease';
      window.setTimeout(() => toast.remove(), 200);
    }, 2600);
  }

  function getWheelShortBadge(wheelType) {
    const wt = String(wheelType || '').trim();
    if (!wt) return '5-Spoke';
    if (/real riders/i.test(wt)) return 'Real Riders';
    if (/ultra hots/i.test(wt)) return 'Ultra Hots';
    if (/monster/i.test(wt)) return 'Monster';
    if (/redline/i.test(wt)) return 'Redline';
    if (/blackwall/i.test(wt)) return 'Blackwall';
    if (/oh5/i.test(wt)) return 'OH5';
    if (/pr5/i.test(wt)) return 'PR5';
    if (/10-spoke/i.test(wt)) return '10-Spoke';
    if (/3-spoke/i.test(wt)) return '3-Spoke';
    if (/5-spoke/i.test(wt)) return '5-Spoke';
    return wt;
  }

  function formatMoney(amount, currency = state.currency) {
    const num = Math.round(Number(amount) || 0);
    if (currency === 'INR') {
      return '₹' + num.toLocaleString('en-IN');
    }
    return '$' + num.toLocaleString('en-US');
  }

  function formatMoneyDecimal(amount, currency = state.currency) {
    const n = Number(amount) || 0;
    if (currency === 'INR') {
      return '₹' + Math.round(n).toLocaleString('en-IN');
    }
    return n < 10 && !Number.isInteger(n) ? '$' + n.toFixed(2) : '$' + Math.round(n).toLocaleString('en-US');
  }

  function getValueRange(car, currency = state.currency) {
    return currency === 'INR' ? car.estValueINR : car.estValueUSD;
  }

  function getRarityClass(rarity) {
    switch (rarity) {
      case 'Common': return 'rarity-common';
      case 'Uncommon': return 'rarity-uncommon';
      case 'Rare': return 'rarity-rare';
      case 'Treasure Hunt': return 'rarity-th';
      case 'Super Treasure Hunt': return 'rarity-sth';
      case 'Chase': return 'rarity-chase';
      case 'RLC Exclusive': return 'rarity-rlc';
      default: return 'rarity-common';
    }
  }

  function getRarityShort(rarity) {
    switch (rarity) {
      case 'Super Treasure Hunt': return 'STH';
      case 'Treasure Hunt': return 'TH';
      case 'RLC Exclusive': return 'RLC';
      case 'Chase': return 'CHASE 0/5';
      default: return rarity.toUpperCase();
    }
  }

  function getCarById(id) {
    return state.data.cars.find((c) => c.id === id) || null;
  }

  function getCategoryById(id) {
    return state.data.categories.find((c) => c.id === id) || null;
  }

  function getEraById(id) {
    return state.data.eras.find((e) => e.id === id) || null;
  }

  function getMidValue(car, currency = state.currency) {
    const r = getValueRange(car, currency);
    return (r.min + r.max) / 2;
  }

  function adjustHex(hex, amt) {
    if (!hex || !hex.startsWith('#')) return hex || '#888888';
    const clean = hex.slice(1);
    const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
    const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + amt));
    const b = Math.min(255, Math.max(0, (num & 255) + amt));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* -------------------------------------------------------------------------
     Custom Inline SVG Vehicle Generator (All 10 Silhouette Types)
     ------------------------------------------------------------------------- */
  let svgUid = 0;

  function renderWheelSVG(cx, cy, r, wheelType, accent) {
    const wt = (wheelType || '').toLowerCase();
    if (wt.includes('monster')) {
      return `
        <g>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#14181F"/>
          <circle cx="${cx}" cy="${cy}" r="${r - 2}" fill="none" stroke="#374151" stroke-width="2.5" stroke-dasharray="4 3"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.48}" fill="#94A3B8" stroke="#1E293B" stroke-width="1.5"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.25}" fill="${esc(accent || '#FF5500')}"/>
        </g>`;
    }
    if (wt.includes('redline')) {
      return `
        <g>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#14181F"/>
          <circle cx="${cx}" cy="${cy}" r="${r - 2.6}" fill="none" stroke="#D91E36" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.52}" fill="#CBD5E1"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.2}" fill="#475569"/>
        </g>`;
    }
    if (wt.includes('real riders')) {
      return `
        <g>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#111317"/>
          <circle cx="${cx}" cy="${cy}" r="${r - 1.5}" fill="none" stroke="#2D3748" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>
          <path d="M${cx} ${cy - r * 0.55}v${r * 1.1}M${cx - r * 0.55} ${cy}h${r * 1.1}M${cx - r * 0.4} ${cy - r * 0.4}l${r * 0.8} ${r * 0.8}M${cx + r * 0.4} ${cy - r * 0.4}l-${r * 0.8} ${r * 0.8}" stroke="#334155" stroke-width="1.4"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="#1E293B"/>
        </g>`;
    }
    // 5-Spoke / PR5 / OH5 / Blackwall / Track
    const rimFill = wt.includes('blackwall') ? '#475569' : '#CBD5E1';
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#14181F"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.6}" fill="${rimFill}" stroke="#334155" stroke-width="1"/>
        <path d="M${cx} ${cy - r * 0.52}v${r * 1.04}M${cx - r * 0.5} ${cy - r * 0.16}l${r} ${r * 0.32}M${cx + r * 0.5} ${cy - r * 0.16}l-${r} ${r * 0.32}" stroke="#1E293B" stroke-width="1.4"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="#F8FAFC"/>
      </g>`;
  }

  const CAR_STUDIO_PHOTOS = {
    '55-chevy-bel-air-gasser-sth': './assets/cars/55-chevy-bel-air-gasser-sth.webp',
    '55-chevy-bel-air-gasser-rlc': './assets/cars/55-chevy-bel-air-gasser-rlc.webp',
    'nissan-skyline-gtr-r34-rlc': './assets/cars/nissan-skyline-gtr-r34-rlc.webp',
    'nissan-skyline-gtr-r34-ff': './assets/cars/nissan-skyline-gtr-r34-ff.webp',
    'nissan-skyline-gtr-r34-aero-lift': './assets/cars/nissan-skyline-gtr-r34-aero-lift.webp',
    'nissan-skyline-gtr-r32-cc': './assets/cars/nissan-skyline-gtr-r32-cc.webp',
    'nissan-gt-r-r35-diorama': './assets/cars/nissan-gt-r-r35-diorama.webp',
    'twin-mill-1969': './assets/cars/twin-mill-1969.webp',
    'porsche-911-gt3-rs-cc': './assets/cars/porsche-911-gt3-rs-cc.webp',
    'porsche-356-speedster-tt': './assets/cars/porsche-356-speedster-tt.webp',
    'custom-camaro-1968': './assets/cars/custom-camaro-1968.webp',
    'rodger-dodger-1974': './assets/cars/rodger-dodger-1974.webp',
    'lamborghini-countach-lp5000-qv': './assets/cars/lamborghini-countach-lp5000-qv.webp',
    'ferrari-f40-1989': './assets/cars/ferrari-f40-1989.webp',
    'ford-gt40-cc': './assets/cars/ford-gt40-cc.webp',
    'deora-ii-2000': './assets/cars/deora-ii-2000.webp',
    'koenigsegg-jesko-2020': './assets/cars/koenigsegg-jesko-2020.webp',
    '67-camaro-1995-th': './assets/cars/67-camaro-1995-th.webp',
    '67-camaro-5pack': './assets/cars/67-camaro-5pack.webp',
    'bone-shaker-2024-th': './assets/cars/bone-shaker-2024-th.webp',
    'dodge-viper-rt10-1996-th': './assets/cars/dodge-viper-rt10-1996-th.webp',
    'datsun-510-wagon-sth': './assets/cars/datsun-510-wagon-sth.webp',
    'datsun-510-sedan-cc': './assets/cars/datsun-510-sedan-cc.webp',
    'honda-civic-eg-cc': './assets/cars/honda-civic-eg-cc.webp',
    'mazda-787b-sth': './assets/cars/mazda-787b-sth.webp',
    'mazda-787b-sakura-sprinter': './assets/cars/mazda-787b-sakura-sprinter.webp',
    '83-chevy-silverado-sth': './assets/cars/83-chevy-silverado-sth.webp',
    '83-chevy-silverado-rlc': './assets/cars/83-chevy-silverado-rlc.webp',
    'toyota-supra-mk4-blv': './assets/cars/toyota-supra-mk4-blv.webp',
    'toyota-supra-mk4-ff': './assets/cars/toyota-supra-mk4-ff.webp',
    'dodge-charger-1970-ff': './assets/cars/dodge-charger-1970-ff.webp',
    'subaru-impreza-22b-blv': './assets/cars/subaru-impreza-22b-blv.webp',
    'mercedes-190e-evo2-blv': './assets/cars/mercedes-190e-evo2-blv.webp',
    'volkswagen-drag-bus-rlc': './assets/cars/volkswagen-drag-bus-rlc.webp',
    'batmobile-1989-pop': './assets/cars/batmobile-1989-pop.webp',
    'kitt-knight-rider-pop': './assets/cars/kitt-knight-rider-pop.webp',
    'delorean-time-machine-pop': './assets/cars/delorean-time-machine-pop.webp',
    'grave-digger-mt': './assets/cars/grave-digger-mt.webp',
    'bigfoot-mt': './assets/cars/bigfoot-mt.webp',
    'tiger-shark-mt': './assets/cars/tiger-shark-mt.webp',
    'rip-rod-track': './assets/cars/rip-rod-track.webp',
    '24-ours-track': './assets/cars/24-ours-track.webp',
  };

  const HERO_DARK_PLATES = {
    '55-chevy-bel-air-gasser-sth': './assets/hero/55-chevy-bel-air-gasser-sth.webp',
    'ferrari-f40-1989': './assets/hero/ferrari-f40-1989.webp',
    'rip-rod-track': './assets/hero/rip-rod-track.webp',
    'nissan-skyline-gtr-r34-rlc': './assets/hero/nissan-skyline-gtr-r34-rlc.webp',
    'twin-mill-1969': './assets/hero/twin-mill-1969.webp',
    'porsche-911-gt3-rs-cc': './assets/hero/porsche-911-gt3-rs-cc.webp',
    'delorean-time-machine-pop': './assets/hero/delorean-time-machine-pop.webp',
    'batmobile-1989-pop': './assets/hero/batmobile-1989-pop.webp',
  };

  const HERO_SHOWCASE_IDS = [
    '55-chevy-bel-air-gasser-sth',
    'ferrari-f40-1989',
    'rip-rod-track',
    'nissan-skyline-gtr-r34-rlc',
    'twin-mill-1969',
    'porsche-911-gt3-rs-cc',
    'delorean-time-machine-pop',
    'batmobile-1989-pop',
  ];

  const HERO_AURA_OVERRIDES = {
    '55-chevy-bel-air-gasser-sth': { color: '#4B8CE8', rgb: '75, 140, 232', fg: '#060A12' },
    'ferrari-f40-1989': { color: '#D93848', rgb: '217, 56, 72', fg: '#FFFFFF' },
    'rip-rod-track': { color: '#84CC16', rgb: '132, 204, 22', fg: '#0A1204' },
    'nissan-skyline-gtr-r34-rlc': { color: '#3B82F6', rgb: '59, 130, 246', fg: '#060B14' },
    'twin-mill-1969': { color: '#E0A443', rgb: '224, 164, 67', fg: '#120C03' },
    'porsche-911-gt3-rs-cc': { color: '#D14343', rgb: '209, 67, 67', fg: '#FFFFFF' },
    'delorean-time-machine-pop': { color: '#7DD3FC', rgb: '125, 211, 252', fg: '#06121A' },
    'batmobile-1989-pop': { color: '#94A3B8', rgb: '148, 163, 184', fg: '#090C10' },
  };

  function getHeroAura(car) {
    if (HERO_AURA_OVERRIDES[car.id]) return HERO_AURA_OVERRIDES[car.id];
    const raw = (car.hexColor || '#D93838').replace('#', '');
    const hex = raw.length === 6 ? raw : 'D93838';
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (lum < 0.25) return { color: '#94A3B8', rgb: '148, 163, 184', fg: '#090C10' };
    return {
      color: `#${hex}`,
      rgb: `${r}, ${g}, ${b}`,
      fg: lum > 0.58 ? '#08090B' : '#FFFFFF',
    };
  }

  function getHeroDisplayTitle(car) {
    const map = {
      '55-chevy-bel-air-gasser-sth': { line1: 'BEL AIR', line2: 'GASSER' },
      'ferrari-f40-1989': { line1: 'FERRARI', line2: 'F40' },
      'rip-rod-track': { line1: 'RIP ROD', line2: 'BAJA TRACK' },
      'nissan-skyline-gtr-r34-rlc': { line1: 'SKYLINE', line2: 'GT-R R34' },
      'twin-mill-1969': { line1: 'TWIN MILL', line2: '1969 ICON' },
      'porsche-911-gt3-rs-cc': { line1: '911 GT3 RS', line2: 'CAR CULTURE' },
      'delorean-time-machine-pop': { line1: 'TIME MACHINE', line2: 'DMC-12' },
      'batmobile-1989-pop': { line1: 'BATMOBILE', line2: '1989 FILM' },
    };
    if (map[car.id]) return map[car.id];
    const clean = car.name.replace(/\s*\(.*?\)\s*/g, '').trim();
    const parts = clean.split(' ');
    return parts.length > 2
      ? { line1: parts.slice(0, 2).join(' '), line2: parts.slice(2).join(' ') }
      : { line1: clean, line2: car.series || '' };
  }

  function buildRadialRingSVG(label, value, unit = '%', size = 84) {
    const v = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    const r = 34;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - v / 100);
    return `
      <div class="radial-gauge" title="${esc(label)}: ${v}${esc(unit)}">
        <svg class="radial-ring-svg" viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
          <circle class="radial-track" cx="40" cy="40" r="${r}" fill="none" stroke-width="3.5"></circle>
          <circle class="radial-fill" cx="40" cy="40" r="${r}" fill="none" stroke-width="3.5"
            stroke-dasharray="${circ.toFixed(2)}"
            stroke-dashoffset="${dashOffset.toFixed(2)}"
            transform="rotate(-90 40 40)"></circle>
          <text class="radial-num" x="40" y="44" text-anchor="middle">${v}${esc(unit)}</text>
        </svg>
        <span class="radial-label">${esc(label)}</span>
      </div>`;
  }

  function hasStudioPhoto(carId) {
    return Boolean(CAR_STUDIO_PHOTOS[carId]);
  }

  function renderCarSVG(car, opts = {}) {
    const photo = CAR_STUDIO_PHOTOS[car.id];
    const isDecorative = Boolean(opts.decorative);
    if (photo) {
      const loading = opts.eager ? 'eager' : 'lazy';
      const alt = isDecorative ? '' : `3D studio render of ${car.name} (${car.year}) in ${car.color}`;
      const aria = isDecorative ? 'aria-hidden="true"' : '';
      return `<img class="car-studio-photo" src="${photo}" alt="${esc(alt)}" ${aria} loading="${loading}" decoding="async" width="720" height="405">`;
    }

    const uid = ++svgUid;
    const base = car.hexColor || '#D91E36';
    const hi = adjustHex(base, 48);
    const lo = adjustHex(base, -40);
    const acc = car.accentColor || '#FBBF24';
    const sil = car.silhouetteType || 'muscle';

    const carId = (car.id || '').toLowerCase();
    let bodyMarkup = '';
    let wheels = '';
    let shadowY = 86;
    const edgeStroke = '#0F172A';
    const bodyStroke = `stroke="${lo}" stroke-opacity="0.92" stroke-width="1.6"`;

    if (carId.includes('drag-bus')) {
      // Tall cab-over VW Drag Bus with wheelie bar
      shadowY = 89;
      bodyMarkup = `
        <path d="M40 72 L40 24 Q40 16 50 16 L186 16 Q198 16 200 28 L206 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
        <path d="M40 44 L203 44 L204 52 L40 52 Z" fill="${esc(acc)}" opacity="0.94"/>
        <rect x="48" y="24" width="24" height="16" rx="2" fill="#0F172A" opacity="0.8"/>
        <rect x="78" y="24" width="28" height="16" rx="2" fill="#0F172A" opacity="0.72"/>
        <rect x="112" y="24" width="28" height="16" rx="2" fill="#0F172A" opacity="0.72"/>
        <rect x="146" y="24" width="38" height="16" rx="2" fill="#0F172A" opacity="0.72"/>
        <path d="M204 66 L224 68 L226 63" fill="none" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="226" cy="63" r="3" fill="#FF5500"/>
        <rect x="38" y="54" width="7" height="7" rx="1" fill="#FEF08A"/>`;
      wheels = renderWheelSVG(64, 73, 12, car.wheelType, acc) + renderWheelSVG(174, 71, 17, car.wheelType, acc);
    } else if (carId.includes('civic-eg')) {
      // Compact 3-door JDM hatchback
      bodyMarkup = `
        <path d="M26 70 L32 54 L68 48 L92 31 L162 31 Q174 31 184 48 L194 64 L190 72 L36 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
        <path d="M32 59 L190 59 L190 64 L32 64 Z" fill="${esc(acc)}" opacity="0.92"/>
        <path d="M80 48 L96 35 L130 35 L130 48 Z" fill="#0F172A" opacity="0.76"/>
        <path d="M134 35 L158 35 L171 48 L134 48 Z" fill="#0F172A" opacity="0.76"/>
        <path d="M158 31 L176 28 L178 33 L161 35 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.45" stroke-width="0.9"/>
        <rect x="27" y="55" width="8" height="5" rx="1" fill="#FEF08A"/>
        <rect x="184" y="53" width="7" height="6" rx="1" fill="#EF4444"/>`;
      wheels = renderWheelSVG(66, 72, 13.5, car.wheelType, acc) + renderWheelSVG(160, 72, 13.5, car.wheelType, acc);
    } else if (carId.includes('510-wagon')) {
      // Boxy JDM station wagon roofline
      bodyMarkup = `
        <path d="M26 70 L28 50 L72 48 L88 28 L192 28 L206 48 L210 68 L200 72 L36 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
        <path d="M30 58 L206 58 L206 64 L30 64 Z" fill="${esc(acc)}" opacity="0.94"/>
        <rect x="88" y="33" width="32" height="14" rx="1" fill="#0F172A" opacity="0.76"/>
        <rect x="125" y="33" width="32" height="14" rx="1" fill="#0F172A" opacity="0.76"/>
        <rect x="162" y="33" width="30" height="14" rx="1" fill="#0F172A" opacity="0.72"/>
        <rect x="26" y="54" width="7" height="5" rx="1" fill="#FEF08A"/>
        <rect x="203" y="53" width="6" height="8" rx="1" fill="#EF4444"/>`;
      wheels = renderWheelSVG(66, 72, 14, car.wheelType, acc) + renderWheelSVG(172, 72, 14, car.wheelType, acc);
    } else if (carId.includes('gasser')) {
      // Nose-high straight-axle '55 Chevy Bel Air Gasser with exposed chrome blower
      shadowY = 90;
      bodyMarkup = `
        <path d="M26 60 L34 38 L80 34 L106 18 L156 22 L182 40 L212 46 L214 68 L198 72 L32 68 Z" fill="url(#g-${uid})" ${bodyStroke}/>
        <path d="M34 50 L210 56 L210 62 L34 56 Z" fill="${esc(acc)}" opacity="0.95"/>
        <path d="M90 36 L108 23 L148 25 L166 41 Z" fill="#0F172A" opacity="0.75"/>
        <rect x="46" y="26" width="22" height="13" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
        <rect x="52" y="21" width="12" height="6" rx="1" fill="#EF4444"/>
        <path d="M56 62 L56 75 M46 72 L68 72" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>`;
      wheels = renderWheelSVG(60, 74, 13, car.wheelType, acc) + renderWheelSVG(178, 70, 18, car.wheelType, acc);
    } else if (carId.includes('bone-shaker')) {
      // Open-wheel chopped rat rod with exposed V8 & skull grille
      bodyMarkup = `
        <path d="M74 68 L80 42 L116 40 L122 20 L166 20 L176 42 L206 46 L208 68 Z" fill="url(#g-${uid})" ${bodyStroke}/>
        <path d="M38 56 L82 48 L82 68 L38 68 Z" fill="#334155" stroke="#0F172A" stroke-width="1.2"/>
        <rect x="48" y="34" width="24" height="14" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
        <path d="M48 62 L78 58" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>
        <path d="M126 24 L162 24 L168 40 L122 40 Z" fill="#0F172A" opacity="0.8"/>
        <path d="M84 54 L204 54 L204 59 L84 59 Z" fill="${esc(acc)}" opacity="0.94"/>
        <circle cx="34" cy="59" r="6" fill="#E2E8F0" stroke="#334155" stroke-width="1.2"/>`;
      wheels = renderWheelSVG(48, 72, 14, car.wheelType, acc) + renderWheelSVG(178, 70, 17, car.wheelType, acc);
    } else if (carId.includes('batmobile')) {
      // 1989 Burton Batmobile — ultra-long turbine hood & scalloped bat fins
      bodyMarkup = `
        <path d="M14 70 L20 55 L112 48 L128 32 L158 34 L178 48 L220 34 L214 58 L222 68 L18 72 Z" fill="url(#g-${uid})" stroke="#475569" stroke-width="1.5"/>
        <path d="M124 47 L134 36 L156 37 L168 48 Z" fill="#0EA5E9" opacity="0.35"/>
        <circle cx="24" cy="59" r="6" fill="#FACC15" stroke="#1E293B" stroke-width="1.5"/>
        <path d="M36 60 L204 60" stroke="${esc(acc)}" stroke-width="2" opacity="0.85"/>`;
      wheels = renderWheelSVG(58, 72, 14, car.wheelType, acc) + renderWheelSVG(182, 72, 15, car.wheelType, acc);
    } else if (carId.includes('delorean')) {
      // Angular brushed-steel wedge with flux coils & rear vents
      bodyMarkup = `
        <path d="M22 69 L36 53 L88 45 L114 31 L156 31 L188 46 L216 48 L216 68 L200 72 L30 72 Z" fill="url(#g-${uid})" stroke="#334155" stroke-width="1.6"/>
        <path d="M90 45 L116 34 L152 34 L168 45 Z" fill="#0F172A" opacity="0.78"/>
        <path d="M28 57 L214 55" stroke="#38BDF8" stroke-width="2.5"/>
        <rect x="174" y="34" width="28" height="11" rx="2" fill="#1E293B"/>
        <path d="M180 34 L180 45 M190 34 L190 45" stroke="#38BDF8" stroke-width="2"/>
        <rect x="26" y="59" width="12" height="4" fill="#FEF08A"/>`;
      wheels = renderWheelSVG(64, 72, 13.5, car.wheelType, acc) + renderWheelSVG(176, 72, 14.5, car.wheelType, acc);
    } else if (carId.includes('kitt')) {
      // Sleek black Knight Rider wedge with glowing red scanner
      bodyMarkup = `
        <path d="M18 69 L30 56 L86 48 L116 34 L158 34 L188 48 L216 52 L218 68 L200 72 L30 72 Z" fill="url(#g-${uid})" stroke="#475569" stroke-width="1.5"/>
        <path d="M94 47 L118 37 L154 37 L174 47 Z" fill="#1E293B" stroke="#475569" stroke-width="1"/>
        <rect x="20" y="57" width="18" height="4" rx="2" fill="#EF4444"/>
        <rect x="24" y="58" width="6" height="2" rx="1" fill="#FCA5A5"/>
        <path d="M40 62 L210 62" stroke="#EF4444" stroke-width="1.6" opacity="0.7"/>`;
      wheels = renderWheelSVG(66, 72, 13.5, car.wheelType, acc) + renderWheelSVG(174, 72, 14, car.wheelType, acc);
    } else if (carId.includes('deora')) {
      // Twin-surfboard Deora II concept truck
      bodyMarkup = `
        <path d="M22 69 L28 48 L66 36 L112 38 L138 48 L212 48 L218 64 L208 72 L32 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
        <path d="M36 46 L68 38 L98 40 L98 48 Z" fill="#0F172A" opacity="0.78"/>
        <path d="M114 48 L208 32 L214 38 L120 53 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.45" stroke-width="1"/>
        <path d="M124 44 L200 28 L205 33 L130 48 Z" fill="#FDE047" stroke="${edgeStroke}" stroke-opacity="0.45" stroke-width="1"/>
        <path d="M28 60 L212 60 L212 65 L28 65 Z" fill="${esc(acc)}" opacity="0.9"/>`;
      wheels = renderWheelSVG(64, 72, 14, car.wheelType, acc) + renderWheelSVG(176, 72, 14.5, car.wheelType, acc);
    } else if (carId.includes('charger-1970')) {
      // Dom's '70 Charger with towering chrome blower
      bodyMarkup = `
        <path d="M22 70 L28 50 L82 46 L108 30 L156 30 L188 46 L216 50 L216 68 L202 72 L36 72 Z" fill="url(#g-${uid})" stroke="#475569" stroke-width="1.5"/>
        <path d="M92 46 L110 34 L152 34 L174 46 Z" fill="#1E293B" stroke="#475569" stroke-width="0.9"/>
        <rect x="44" y="33" width="24" height="14" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.3"/>
        <rect x="49" y="29" width="14" height="5" rx="1" fill="#94A3B8"/>
        <path d="M28 60 L212 60 L212 64 L28 64 Z" fill="${esc(acc)}" opacity="0.88"/>
        <rect x="208" y="54" width="8" height="5" rx="1" fill="#EF4444"/>`;
      wheels = renderWheelSVG(66, 72, 14, car.wheelType, acc) + renderWheelSVG(176, 72, 16, car.wheelType, acc);
    } else if (carId.includes('911-gt3')) {
      // Sloping Porsche 911 GT3 RS fastback + swan-neck wing
      bodyMarkup = `
        <path d="M24 70 Q28 54 68 48 Q106 28 144 31 Q174 36 198 50 L214 55 L216 68 L200 72 L36 72 Z" fill="url(#g-${uid})" stroke="#475569" stroke-width="1.5"/>
        <path d="M84 47 Q110 33 142 35 Q162 38 174 48 Z" fill="#1E293B" stroke="#475569" stroke-width="0.9"/>
        <path d="M32 60 L210 60 L212 64 L30 64 Z" fill="${esc(acc)}" opacity="0.92"/>
        <path d="M196 34 L220 31 L218 37 L196 39 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.55" stroke-width="1"/>
        <rect x="202" y="38" width="3" height="14" fill="#475569"/>
        <circle cx="34" cy="54" r="4.5" fill="#FEF08A"/>`;
      wheels = renderWheelSVG(68, 72, 14.5, car.wheelType, acc) + renderWheelSVG(176, 72, 15.5, car.wheelType, acc);
    } else {
      switch (sil) {
        case 'monster':
          shadowY = 92;
          bodyMarkup = `
            <rect x="64" y="42" width="112" height="14" rx="3" fill="#334155"/>
            <path d="M74 44 L88 22 L152 22 L166 44 Z" fill="url(#g-${uid})" stroke="${lo}" stroke-width="1.5"/>
            <path d="M46 46 L52 34 L188 34 L198 48 L194 58 L46 58 Z" fill="url(#g-${uid})" stroke="${lo}" stroke-width="1.5"/>
            <path d="M52 44 L190 44 L186 50 L54 50 Z" fill="${esc(acc)}" opacity="0.92"/>
            <path d="M92 26 L124 26 L124 41 L82 41 Z" fill="#0F172A" opacity="0.72"/>
            <path d="M128 26 L149 26 L157 41 L128 41 Z" fill="#0F172A" opacity="0.72"/>
            <path d="M88 58 L98 70 M152 58 L142 70" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>`;
          wheels = renderWheelSVG(76, 70, 21, 'Monster Oversized', acc) + renderWheelSVG(164, 70, 21, 'Monster Oversized', acc);
          break;

        case 'supercar':
          bodyMarkup = `
            <path d="M22 70 L30 57 L78 48 L112 31 L156 33 L188 47 L216 54 L218 68 L204 72 L34 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M34 60 L210 60 L212 65 L32 65 Z" fill="${esc(acc)}" opacity="0.9"/>
            <path d="M90 49 L116 35 L148 36 L168 49 Z" fill="#0F172A" opacity="0.78"/>
            <path d="M95 47 L116 37 L128 37 L108 47 Z" fill="#FFFFFF" opacity="0.28"/>
            <path d="M194 40 L216 38 L218 46 L200 46 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.5" stroke-width="1"/>
            <rect x="206" y="46" width="3" height="10" fill="#1E293B"/>`;
          wheels = renderWheelSVG(68, 72, 14, car.wheelType, acc) + renderWheelSVG(174, 72, 15, car.wheelType, acc);
          break;

        case 'jdm':
          bodyMarkup = `
            <path d="M26 70 L32 52 L72 48 L96 32 L156 32 L182 48 L212 52 L214 68 L202 72 L36 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M32 59 L210 59 L210 64 L32 64 Z" fill="${esc(acc)}" opacity="0.92"/>
            <path d="M84 48 L102 36 L150 36 L172 48 Z" fill="#0F172A" opacity="0.76"/>
            <path d="M134 36 L137 48" stroke="#1E293B" stroke-width="2"/>
            <path d="M202 37 L218 35 L216 44 L202 44 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.55" stroke-width="1"/>
            <rect x="205" y="44" width="3" height="8" fill="#1E293B"/>
            <rect x="27" y="54" width="8" height="5" rx="1" fill="#FEF08A"/>
            <rect x="207" y="54" width="7" height="5" rx="1" fill="#EF4444"/>`;
          wheels = renderWheelSVG(68, 72, 14, car.wheelType, acc) + renderWheelSVG(174, 72, 14, car.wheelType, acc);
          break;

        case 'truck':
          bodyMarkup = `
            <path d="M26 70 L30 50 L68 48 L80 28 L128 28 L130 48 L210 48 L212 70 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M32 58 L208 58 L208 63 L32 63 Z" fill="${esc(acc)}" opacity="0.92"/>
            <path d="M76 47 L85 32 L123 32 L124 47 Z" fill="#0F172A" opacity="0.76"/>
            <rect x="132" y="45" width="76" height="4" fill="#1E293B"/>
            <rect x="26" y="53" width="7" height="6" rx="1" fill="#FEF08A"/>`;
          wheels = renderWheelSVG(66, 72, 15, car.wheelType, acc) + renderWheelSVG(176, 72, 15, car.wheelType, acc);
          break;

        case 'transport':
          bodyMarkup = `
            <rect x="20" y="57" width="204" height="12" rx="2" fill="#334155"/>
            <path d="M20 57 L24 30 L64 30 L74 44 L74 57 Z" fill="url(#g-${uid})" stroke="${lo}" stroke-width="1.4"/>
            <path d="M30 34 L58 34 L66 44 L30 44 Z" fill="#0F172A" opacity="0.78"/>
            <rect x="86" y="44" width="128" height="13" rx="2" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.35" stroke-width="0.9"/>
            <path d="M98 44 L112 31 L162 31 L182 40 L204 42 L206 50 L98 50 Z" fill="url(#g-${uid})" stroke="${lo}" stroke-width="1.2"/>
            <path d="M118 33 L156 33 L166 40 L114 40 Z" fill="#0F172A" opacity="0.75"/>
            <circle cx="116" cy="52" r="7" fill="#111317"/>
            <circle cx="186" cy="52" r="7" fill="#111317"/>`;
          wheels = renderWheelSVG(46, 72, 12, car.wheelType, acc) + renderWheelSVG(112, 72, 11, car.wheelType, acc) + renderWheelSVG(188, 72, 11, car.wheelType, acc);
          break;

        case 'futuristic':
          bodyMarkup = `
            <path d="M22 68 L36 52 L92 40 L146 38 L194 48 L220 60 L212 72 L30 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M40 58 L206 55 L208 61 L36 64 Z" fill="${esc(acc)}" opacity="0.92"/>
            <path d="M76 47 L110 38 L142 38 L160 47 Z" fill="#0F172A" opacity="0.72"/>
            <rect x="52" y="34" width="24" height="12" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>
            <rect x="136" y="33" width="24" height="12" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>`;
          wheels = renderWheelSVG(64, 72, 14, car.wheelType, acc) + renderWheelSVG(176, 72, 16, car.wheelType, acc);
          break;

        case 'track':
          bodyMarkup = `
            <path d="M20 70 L32 54 L86 46 L116 32 L156 36 L192 46 L216 54 L218 68 L200 72 L32 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M36 56 L202 52 L208 58 L30 63 Z" fill="${esc(acc)}" opacity="0.95"/>
            <path d="M98 46 L118 36 L146 39 L158 46 Z" fill="#0F172A" opacity="0.76"/>
            <path d="M204 34 L222 30 L218 46 L202 46 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.5" stroke-width="1"/>
            <path d="M18 66 L36 66 L36 72 L18 72 Z" fill="#FF5500"/>`;
          wheels = renderWheelSVG(64, 72, 13, car.wheelType, acc) + renderWheelSVG(176, 72, 16, car.wheelType, acc);
          break;

        case 'popculture':
          bodyMarkup = `
            <path d="M22 68 L30 56 L66 50 L98 34 L148 34 L178 46 L216 50 L218 68 L206 72 L34 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M30 59 L212 59 L212 63 L30 63 Z" fill="${esc(acc)}" opacity="0.9"/>
            <path d="M90 48 L106 37 L144 37 L166 47 Z" fill="#0F172A" opacity="0.78"/>
            <path d="M196 36 L220 32 L214 50 L198 48 Z" fill="${esc(acc)}" stroke="${edgeStroke}" stroke-opacity="0.5" stroke-width="1"/>
            <rect x="24" y="55" width="9" height="5" rx="1" fill="#FBBF24"/>`;
          wheels = renderWheelSVG(66, 72, 14, car.wheelType, acc) + renderWheelSVG(176, 72, 15, car.wheelType, acc);
          break;

        case 'classic':
          bodyMarkup = `
            <path d="M28 69 L36 52 L74 47 L98 30 L150 30 L176 47 L210 53 L212 69 L200 72 L38 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M36 58 L206 58 L206 62 L36 62 Z" fill="${esc(acc)}" opacity="0.9"/>
            <path d="M84 47 L102 34 L146 34 L168 47 Z" fill="#0F172A" opacity="0.72"/>
            <path d="M126 34 L128 47" stroke="#CBD5E1" stroke-width="2"/>
            <rect x="24" y="61" width="12" height="6" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="0.9"/>
            <rect x="204" y="61" width="12" height="6" rx="2" fill="#CBD5E1" stroke="#475569" stroke-width="0.9"/>`;
          wheels = renderWheelSVG(68, 72, 14, car.wheelType, acc) + renderWheelSVG(174, 72, 14, car.wheelType, acc);
          break;

        case 'muscle':
        default:
          bodyMarkup = `
            <path d="M26 70 L30 52 L76 48 L100 32 L152 32 L182 48 L212 52 L214 68 L200 72 L38 72 Z" fill="url(#g-${uid})" ${bodyStroke}/>
            <path d="M32 58 L208 58 L208 64 L32 64 Z" fill="${esc(acc)}" opacity="0.92"/>
            <path d="M86 48 L104 36 L146 36 L172 48 Z" fill="#0F172A" opacity="0.75"/>
            <path d="M44 48 L58 39 L74 39 L74 48 Z" fill="#CBD5E1" stroke="#475569" stroke-width="1"/>
            <rect x="26" y="55" width="7" height="5" rx="1" fill="#FEF08A"/>
            <rect x="207" y="55" width="7" height="5" rx="1" fill="#EF4444"/>`;
          wheels = renderWheelSVG(66, 72, 14, car.wheelType, acc) + renderWheelSVG(176, 72, 16, car.wheelType, acc);
          break;
      }
    }

    const a11yAttrs = isDecorative
      ? 'aria-hidden="true"'
      : `role="img" aria-label="1:64 studio blueprint of ${esc(car.name)} in ${esc(car.color)}"`;

    const paintSwatch = esc(car.hexColor || '#FF6B2B');
    return `<svg class="car-blueprint-svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" ${a11yAttrs} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E2430"/>
          <stop offset="55%" stop-color="#12161E"/>
          <stop offset="100%" stop-color="#0B0E14"/>
        </linearGradient>
        <radialGradient id="plinth-${uid}" cx="50%" cy="74%" r="52%">
          <stop offset="0%" stop-color="${paintSwatch}" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="${paintSwatch}" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="gloss-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.09"/>
          <stop offset="42%" stop-color="#FFFFFF" stop-opacity="0.02"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="g-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${esc(hi)}"/>
          <stop offset="44%" stop-color="${esc(base)}"/>
          <stop offset="100%" stop-color="${esc(lo)}"/>
        </linearGradient>
        <pattern id="grid-${uid}" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.11)" stroke-width="0.7"/>
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#bg-${uid})"/>
      <rect width="320" height="180" fill="url(#grid-${uid})"/>
      <rect width="320" height="180" fill="url(#plinth-${uid})"/>
      <line x1="20" y1="138" x2="300" y2="138" stroke="rgba(226,232,240,0.22)" stroke-width="1"/>
      <line x1="20" y1="142" x2="300" y2="142" stroke="${paintSwatch}" stroke-opacity="0.45" stroke-width="1.2"/>
      <g opacity="0.55" font-family="monospace" font-size="8.5" fill="#CBD5E1">
        <text x="16" y="20" letter-spacing="1.4">SPEC &middot; ${esc(String(car.year || ''))}</text>
        <text x="304" y="20" text-anchor="end" letter-spacing="1">${esc((sil || 'GT').toUpperCase())}</text>
      </g>
      <circle cx="20" cy="160" r="4.5" fill="${paintSwatch}" stroke="#E2E8F0" stroke-width="0.9"/>
      <circle cx="34" cy="160" r="4.5" fill="${esc(acc)}" stroke="#E2E8F0" stroke-width="0.9"/>
      <g transform="translate(26, 42) scale(1.12)">
        <ellipse cx="120" cy="${shadowY}" rx="96" ry="5.5" fill="rgba(0,0,0,0.52)"/>
        ${bodyMarkup}
        ${wheels}
      </g>
      <polygon points="0,0 175,0 75,180 0,180" fill="url(#gloss-${uid})"/>
    </svg>`;
  }

  /* -------------------------------------------------------------------------
     Data Loading & State Hydration
     ------------------------------------------------------------------------- */
  async function loadCatalogData() {
    if (window.location.protocol === 'file:') {
      if (window.HOTWHEELS_DATA && Array.isArray(window.HOTWHEELS_DATA.cars)) {
        state.data = window.HOTWHEELS_DATA;
        state.dataSource = 'data-bundle.js (local file)';
        return;
      }
      throw new Error('Could not load bundled Hot Wheels catalog data.');
    }

    try {
      const res = await fetch('./data/hotwheels-catalog.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (!json || !Array.isArray(json.cars)) throw new Error('Invalid schema');
      state.data = json;
      state.dataSource = 'data/hotwheels-catalog.json';
    } catch {
      if (window.HOTWHEELS_DATA && Array.isArray(window.HOTWHEELS_DATA.cars)) {
        state.data = window.HOTWHEELS_DATA;
        state.dataSource = 'data-bundle.js (offline fallback)';
      } else {
        throw new Error('Could not load Hot Wheels catalog data.');
      }
    }
  }

  function hydrateState() {
    const prefs = safeStorageGet(STORAGE_KEYS.prefs, {});
    state.theme = prefs.theme === 'light' ? 'light' : 'dark';
    state.currency = prefs.currency === 'INR' ? 'INR' : 'USD';
    state.muted = Boolean(prefs.muted);

    const garage = safeStorageGet(STORAGE_KEYS.garage, {});
    state.garage = {
      owned: Array.isArray(garage.owned) ? garage.owned : [],
      wishlist: Array.isArray(garage.wishlist) ? garage.wishlist : [],
      unlockedBadges: Array.isArray(garage.unlockedBadges) ? garage.unlockedBadges : [],
    };

    const arcade = safeStorageGet(STORAGE_KEYS.arcade, {});
    state.arcadeStats = {
      ...state.arcadeStats,
      ...arcade,
    };

    const validIds = new Set(state.data.cars.map((c) => c.id));
    state.garage.owned = state.garage.owned.filter((id) => validIds.has(id));
    state.garage.wishlist = state.garage.wishlist.filter((id) => validIds.has(id));

    state.selectedEraId = state.data.eras[0]?.id || null;
    state.selectedRaceCarId =
      (state.arcadeStats.lastCarId && validIds.has(state.arcadeStats.lastCarId) && state.arcadeStats.lastCarId) ||
      state.data.cars.find((c) => c.id.includes('skyline') || c.id.includes('twin-mill'))?.id ||
      state.data.cars[0]?.id;

    applyTheme(state.theme);
    applyCurrency(state.currency, false);
    applyMuteUI();
  }

  function persistPrefs() {
    safeStorageSet(STORAGE_KEYS.prefs, {
      theme: state.theme,
      currency: state.currency,
      muted: state.muted,
    });
  }

  function persistGarage() {
    safeStorageSet(STORAGE_KEYS.garage, {
      version: 1,
      owned: state.garage.owned,
      wishlist: state.garage.wishlist,
      unlockedBadges: state.garage.unlockedBadges,
      updatedAt: new Date().toISOString(),
    });
  }

  function persistArcade() {
    safeStorageSet(STORAGE_KEYS.arcade, {
      version: 1,
      ...state.arcadeStats,
      lastCarId: state.selectedRaceCarId,
    });
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = $('#btn-theme-toggle');
    if (btn) {
      const isDark = state.theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to Showroom Light theme' : 'Switch to Pit Dark theme');
    }
  }

  function applyCurrency(curr, rerender = true) {
    state.currency = curr === 'INR' ? 'INR' : 'USD';
    const usdBtn = $('#btn-currency-usd');
    const inrBtn = $('#btn-currency-inr');
    if (usdBtn) usdBtn.setAttribute('aria-pressed', String(state.currency === 'USD'));
    if (inrBtn) inrBtn.setAttribute('aria-pressed', String(state.currency === 'INR'));
    const marketBadge = $('#market-currency-badge');
    if (marketBadge) marketBadge.textContent = `Values shown in ${state.currency}`;
    const chartCur = $('#chart-val-currency');
    if (chartCur) chartCur.textContent = state.currency;
    if (rerender) {
      renderHeroMetrics();
      renderHeroFeaturedCard();
      renderLinesGuide();
      renderCatalog();
      renderMarketCharts();
      renderGarageDrawer();
      if (state.activeInspectorCarId) renderInspectorContent(state.activeInspectorCarId);
    }
  }

  function applyMuteUI() {
    const btn = $('#btn-game-mute');
    if (btn) {
      btn.setAttribute('aria-pressed', String(state.muted));
      btn.setAttribute('aria-label', state.muted ? 'Unmute sound effects' : 'Mute sound effects');
    }
  }

  /* -------------------------------------------------------------------------
     Badges & Portfolio Calculations
     ------------------------------------------------------------------------- */
  function getPortfolioMetrics() {
    const ownedCars = state.garage.owned.map(getCarById).filter(Boolean);
    let minVal = 0;
    let maxVal = 0;
    for (const c of ownedCars) {
      const r = getValueRange(c);
      minVal += r.min;
      maxVal += r.max;
    }
    const total = state.data.cars.length || 1;
    return {
      ownedCount: ownedCars.length,
      wishlistCount: state.garage.wishlist.length,
      completionPct: Math.round((ownedCars.length / total) * 1000) / 10,
      minVal,
      maxVal,
      midVal: Math.round((minVal + maxVal) / 2),
    };
  }

  function evaluateBadges(notify = true) {
    const ownedCars = state.garage.owned.map(getCarById).filter(Boolean);
    const checks = {
      'first-car': ownedCars.length >= 1,
      'collector-5': ownedCars.length >= 5,
      'rare-finder': ownedCars.some((c) => FOIL_RARITIES.has(c.rarity)),
      'collector-15': ownedCars.length >= 15,
      'first-launch': state.arcadeStats.racesPlayed >= 1,
      'coin-hunter': state.arcadeStats.bestCoins >= 10,
      'track-legend': state.arcadeStats.bestScore >= 3000 || state.arcadeStats.bestDistance >= 1500,
      'quiz-ace': state.arcadeStats.quizBestScore >= 70,
      'rlc-master': state.arcadeStats.quizBestScore >= 90,
    };

    const newlyUnlocked = [];
    for (const def of BADGE_DEFS) {
      if (checks[def.id] && !state.garage.unlockedBadges.includes(def.id)) {
        state.garage.unlockedBadges.push(def.id);
        newlyUnlocked.push(def);
      }
    }
    if (newlyUnlocked.length > 0) {
      persistGarage();
      if (notify) {
        for (const b of newlyUnlocked) {
          showToast(`Badge Unlocked: ${b.name}`);
        }
      }
    }
    return newlyUnlocked;
  }

  function toggleGarageOwned(carId) {
    const idx = state.garage.owned.indexOf(carId);
    const car = getCarById(carId);
    if (idx >= 0) {
      state.garage.owned.splice(idx, 1);
      showToast(`Removed ${car?.name || 'car'} from Garage`);
    } else {
      state.garage.owned.push(carId);
      const wIdx = state.garage.wishlist.indexOf(carId);
      if (wIdx >= 0) state.garage.wishlist.splice(wIdx, 1);
      showToast(`Added ${car?.name || 'car'} to My Garage`);
    }
    persistGarage();
    evaluateBadges(true);
    updateGarageBadge(true);
    renderHeroMetrics();
    renderCatalog();
    renderGarageDrawer();
    if (state.activeInspectorCarId === carId) renderInspectorContent(carId);
  }

  function toggleGarageWishlist(carId) {
    const idx = state.garage.wishlist.indexOf(carId);
    const car = getCarById(carId);
    if (idx >= 0) {
      state.garage.wishlist.splice(idx, 1);
      showToast(`Removed ${car?.name || 'car'} from Wishlist`);
    } else {
      state.garage.wishlist.push(carId);
      showToast(`Saved ${car?.name || 'car'} to Wishlist`);
    }
    persistGarage();
    renderCatalog();
    renderGarageDrawer();
    if (state.activeInspectorCarId === carId) renderInspectorContent(carId);
  }

  function updateGarageBadge(pop = false) {
    const el = $('#header-garage-count');
    if (!el) return;
    el.textContent = String(state.garage.owned.length);
    if (pop) {
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    }
  }

  /* -------------------------------------------------------------------------
     Renderers: Hero, Lines, Catalog, Timeline, Market Lab, Glossary
     ------------------------------------------------------------------------- */
  function renderHeroMetrics() {
    const cars = state.data.cars;
    const rareCount = cars.filter((c) => FOIL_RARITIES.has(c.rarity)).length;
    const pm = getPortfolioMetrics();

    $('#metric-castings').textContent = String(cars.length);
    $('#metric-lines').textContent = String(state.data.categories.length);
    $('#metric-eras').textContent = '1968–2027';
    $('#metric-rare').textContent = String(rareCount);
    $('#metric-portfolio').textContent = pm.ownedCount > 0 ? formatMoney(pm.midVal) : formatMoney(0);
    $('#footer-data-source').textContent = state.dataSource;
  }

  let heroShowcaseIdx = 0;
  let heroChapter = 'overview'; // 'overview' | 'performance' | 'provenance' | 'gallery'

  function renderHeroFeaturedCard() {
    const container = $('#hero-featured-card');
    if (!container) return;
    const pool = HERO_SHOWCASE_IDS
      .map((id) => state.data.cars.find((c) => c.id === id))
      .filter(Boolean);
    const list = pool.length ? pool : state.data.cars;
    if (!list.length) return;
    const idx = ((heroShowcaseIdx % list.length) + list.length) % list.length;
    heroShowcaseIdx = idx;
    const car = list[idx];
    const cat = getCategoryById(car.categoryId);
    const val = getValueRange(car);
    const aura = getHeroAura(car);
    const titleParts = getHeroDisplayTitle(car);
    const heroPhoto = HERO_DARK_PLATES[car.id] || CAR_STUDIO_PHOTOS[car.id] || '';
    const isDarkPlate = Boolean(HERO_DARK_PLATES[car.id]);
    const lotNum = String(idx + 1).padStart(2, '0');
    const totalNum = String(list.length).padStart(2, '0');

    // Sync dynamic car-paint atmosphere site-wide & header breadcrumb
    document.documentElement.style.setProperty('--hero-aura', aura.color);
    document.documentElement.style.setProperty('--hero-aura-rgb', aura.rgb);
    document.documentElement.style.setProperty('--hero-aura-fg', aura.fg);
    const heroSection = $('#top');
    if (heroSection) {
      heroSection.style.setProperty('--hero-aura', aura.color);
      heroSection.style.setProperty('--hero-aura-rgb', aura.rgb);
      heroSection.style.setProperty('--hero-aura-fg', aura.fg);
    }
    const crumb = $('#header-car-crumb');
    if (crumb) {
      crumb.textContent = `/ ${car.name}`;
    }

    const starCount = Math.max(1, Math.min(5, Math.round((car.rarityScore || 70) / 20)));
    const starsHTML = Array.from({ length: 5 }, (_, i) =>
      `<span class="hero-rating-pip${i < starCount ? ' is-on' : ''}" aria-hidden="true"></span>`
    ).join('');

    const chapters = [
      { id: 'overview', label: 'Overview' },
      { id: 'performance', label: 'Performance' },
      { id: 'provenance', label: 'Provenance' },
      { id: 'gallery', label: 'Gallery' },
    ];

    const stepperHTML = chapters.map((ch) => `
      <button type="button" class="hero-step-btn${heroChapter === ch.id ? ' is-active' : ''}"
        data-hero-chapter="${ch.id}" aria-pressed="${heroChapter === ch.id}">
        <span class="hero-step-dash" aria-hidden="true"></span>
        <span>${ch.label}</span>
      </button>`).join('');

    // Dynamic left narrative & right visual telemetry per active chapter
    let leftHeading = `${esc(cat?.badge || car.series)} Overview`;
    let leftBody = esc(car.funFact || `${car.year} release designed by ${car.designer}.`);
    let rightPanelHTML = '';

    if (heroChapter === 'overview') {
      rightPanelHTML = `
        <div class="hero-deck-right-head">
          <span class="hero-deck-kicker">Telemetry Profile</span>
          <span class="hero-deck-sub">${esc(car.wheelType)} &middot; ${esc(car.bodyType)}</span>
        </div>
        <div class="hero-rings-row">
          ${buildRadialRingSVG('Speed', car.stats.speed, '%', 88)}
          ${buildRadialRingSVG('Boost', car.stats.boost, '%', 88)}
          ${buildRadialRingSVG('Rarity', car.rarityScore, '', 88)}
        </div>`;
    } else if (heroChapter === 'performance') {
      leftHeading = 'Chassis & Track Spec';
      leftBody = `${esc(car.specialFeature)}. Tuned for Track Rush with ${esc(car.wheelType)} rolling gear and ${esc(car.bodyType)} construction.`;
      const barItems = [
        ['SPD', car.stats.speed],
        ['ACC', car.stats.acceleration],
        ['HND', car.stats.handling],
        ['BST', car.stats.boost],
        ['WGT', car.stats.weight],
      ];
      rightPanelHTML = `
        <div class="hero-deck-right-head">
          <span class="hero-deck-kicker">Dyno Output</span>
          <span class="hero-deck-sub">Track Rush Physics Index</span>
        </div>
        <div class="hero-bar-chart" role="img" aria-label="Performance bar chart for ${esc(car.name)}">
          ${barItems.map(([lbl, v]) => `
            <div class="hero-bar-col">
              <span class="hero-bar-val">${v}</span>
              <div class="hero-bar-track"><div class="hero-bar-fill" style="height:${v}%"></div></div>
              <span class="hero-bar-lbl">${lbl}</span>
            </div>`).join('')}
        </div>`;
    } else if (heroChapter === 'provenance') {
      leftHeading = 'Collector Provenance';
      leftBody = esc(car.collectorTip || `Tooling debuted in ${car.debutYear}; designed by ${car.designer} (${car.country}).`);
      rightPanelHTML = `
        <div class="hero-deck-right-head">
          <span class="hero-deck-kicker">Estimated Band</span>
          <span class="hero-deck-sub">Plate ${lotNum} / ${totalNum} &middot; ${car.year}</span>
        </div>
        <div class="hero-val-strip">
          <div class="hero-val-cell">
            <span class="hero-val-curr">USD EST.</span>
            <strong class="hero-val-num">${formatMoney(car.estValueUSD.min, 'USD')}–${formatMoney(car.estValueUSD.max, 'USD')}</strong>
          </div>
          <div class="hero-val-cell">
            <span class="hero-val-curr">INR EST.</span>
            <strong class="hero-val-num">${formatMoney(car.estValueINR.min, 'INR')}–${formatMoney(car.estValueINR.max, 'INR')}</strong>
          </div>
        </div>
        <p class="hero-prov-meta">Designer: ${esc(car.designer)} &middot; Origin: ${esc(car.country)} &middot; Debut: ${car.debutYear}</p>`;
    } else {
      leftHeading = 'Showroom Collection';
      leftBody = `Select any of the ${list.length} flagship dark-stage castings to shift the showroom atmosphere, telemetry rings, and valuation.`;
      rightPanelHTML = `
        <div class="hero-deck-right-head">
          <span class="hero-deck-kicker">Flagship Plates</span>
          <span class="hero-deck-sub">${lotNum} / ${totalNum} Active</span>
        </div>
        <div class="hero-gallery-strip" role="list" aria-label="Choose featured showroom casting">
          ${list.map((item, i) => `
            <button type="button" class="hero-thumb-btn${i === idx ? ' is-active' : ''}"
              data-hero-jump="${i}" role="listitem"
              aria-label="Show ${esc(item.name)}" title="${esc(item.name)}">
              <img src="${HERO_DARK_PLATES[item.id] || CAR_STUDIO_PHOTOS[item.id]}" alt="" loading="lazy" width="128" height="72">
              <span>${String(i + 1).padStart(2, '0')}</span>
            </button>`).join('')}
        </div>`;
    }

    container.innerHTML = `
      <div class="showroom-stage">
        <div class="showroom-ambient" aria-hidden="true"></div>
        <div class="showroom-horizon-fade" aria-hidden="true"></div>

        <!-- Edge carousel arrows -->
        <button type="button" class="showroom-edge-nav is-prev" data-hero-nav="-1" aria-label="Previous featured casting">&lsaquo;</button>
        <button type="button" class="showroom-edge-nav is-next" data-hero-nav="1" aria-label="Next featured casting">&rsaquo;</button>

        <!-- Giant layered typography behind the car -->
        <div class="showroom-backdrop-type container" aria-hidden="false">
          <p class="showroom-kicker">${esc(cat?.name || car.series)} &middot; ${esc(getRarityShort(car.rarity))}</p>
          <h1 id="hero-title" class="showroom-mega-title">
            <span class="mega-line-1">${esc(titleParts.line1)}</span>
            <span class="mega-line-2">${esc(titleParts.line2)}</span>
          </h1>
          <span class="showroom-ghost-year" aria-hidden="true">${car.year}</span>
        </div>

        <!-- Hero vehicle render -->
        <div class="showroom-car-layer${isDarkPlate ? ' is-dark-plate' : ' is-fallback-plate'}">
          <img class="showroom-car-img" src="${heroPhoto}" alt="${esc(car.name)} (${car.year}) in ${esc(car.color)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>

        <!-- Mini studio preview card tucked lower-left (echoing 918 Spyder reference) -->
        <button type="button" class="showroom-mini-preview" data-inspect-car="${esc(car.id)}" aria-label="Open full spec sheet for ${esc(car.name)}">
          <img src="${CAR_STUDIO_PHOTOS[car.id]}" alt="" width="144" height="81" loading="eager">
          <span class="mini-preview-cap">
            <strong>PLATE ${lotNum}/${totalNum}</strong>
            <span>${formatMoney(val.min)}–${formatMoney(val.max)}</span>
          </span>
        </button>

        <!-- Lower split telemetry deck -->
        <div class="showroom-deck">
          <div class="container showroom-deck-inner">
            <div class="hero-stepper-col">
              <div class="hero-stepper" role="group" aria-label="Showroom view chapters">
                ${stepperHTML}
              </div>
              <a href="#explore" class="hero-scroll-btn" aria-label="Scroll to full catalog">&darr;</a>
            </div>

            <div class="hero-deck-copy">
              <div class="hero-deck-head-row">
                <h2 class="hero-deck-title">${leftHeading}</h2>
                <span class="hero-rating-row" aria-label="Rarity score ${car.rarityScore} out of 100">
                  ${starsHTML}
                  <span class="hero-rating-score">${car.rarityScore}/100</span>
                </span>
              </div>
              <p class="hero-deck-body">${leftBody} <button type="button" class="hero-read-more" data-inspect-car="${esc(car.id)}">Read more</button></p>
              <div class="hero-deck-ctas">
                <button type="button" class="btn-showroom-primary" data-inspect-car="${esc(car.id)}">
                  Inspect Spec <span aria-hidden="true">&rsaquo;</span>
                </button>
                <button type="button" class="btn-showroom-secondary" data-race-car="${esc(car.id)}">
                  Race Casting <span aria-hidden="true">&rsaquo;</span>
                </button>
              </div>
            </div>

            <div class="hero-deck-telemetry">
              ${rightPanelHTML}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderLinesGuide() {
    const grid = $('#lines-grid');
    if (!grid) return;
    const headerRow = `<div class="ledger-header-row" aria-hidden="true">
      <span>Code</span>
      <span>Product Line</span>
      <span>Tier</span>
      <span>Retail</span>
      <span>Wheels / Build</span>
      <span></span>
    </div>`;
    const rows = state.data.categories.map((cat) => {
      const band = state.currency === 'INR' ? cat.priceBandINR : cat.priceBandUSD;
      const count = state.data.cars.filter((c) => c.categoryId === cat.id).length;
      const pips = Array.from({ length: 5 }, (_, i) =>
        `<span class="rarity-pip${i < cat.rarityLevel ? ' is-filled' : ''}" aria-hidden="true"></span>`
      ).join('');
      const wheelsShort = cat.wheels.split('(')[0].trim();
      const buildShort = cat.bodyMaterial.split(',')[0].split('(')[0].trim();
      return `
        <article class="line-row">
          <div class="line-row-code">
            <span class="line-badge">${esc(cat.badge)}</span>
          </div>
          <div class="line-row-main">
            <h3 class="line-name">${esc(cat.name)}</h3>
            <p class="line-desc">${esc(cat.description)}</p>
          </div>
          <div class="line-row-tier">
            <span class="line-spec-label">Tier</span>
            <span class="line-pips" aria-label="Rarity tier ${cat.rarityLevel} of 5">${pips}</span>
          </div>
          <div class="line-row-retail">
            <span class="line-spec-label">Retail</span>
            <span class="line-spec-val line-price-mono">${formatMoneyDecimal(band.min)}–${formatMoneyDecimal(band.max)}</span>
          </div>
          <div class="line-row-spec">
            <span class="line-spec-label">Build</span>
            <span class="line-spec-val">${esc(wheelsShort)}</span>
            <span class="line-spec-sub">${esc(buildShort)}</span>
          </div>
          <div class="line-row-action">
            <button type="button" class="line-filter-link" data-filter-line="${esc(cat.id)}">
              View ${count} ${count === 1 ? 'casting' : 'castings'} <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </article>`;
    }).join('');
    grid.innerHTML = headerRow + rows;
  }

  function populateFilterControls() {
    const raritySel = $('#filter-rarity');
    const rarities = ['Common', 'Uncommon', 'Rare', 'Treasure Hunt', 'Super Treasure Hunt', 'Chase', 'RLC Exclusive']
      .filter((r) => state.data.cars.some((c) => c.rarity === r));
    raritySel.innerHTML = '<option value="all">All Rarities</option>' +
      rarities.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('');

    const eraSel = $('#filter-era');
    eraSel.innerHTML = '<option value="all">All Eras (1968–2027)</option>' +
      state.data.eras.map((e) => `<option value="${esc(e.id)}">${esc(e.name)} (${esc(e.period)})</option>`).join('');

    const pills = $('#category-pills');
    pills.innerHTML = `<button type="button" class="cat-pill is-active" data-cat-pill="all">All (${state.data.cars.length})</button>` +
      state.data.categories.map((cat) => {
        const cnt = state.data.cars.filter((c) => c.categoryId === cat.id).length;
        return `<button type="button" class="cat-pill" data-cat-pill="${esc(cat.id)}">${esc(cat.name)} <span>${cnt}</span></button>`;
      }).join('');
  }

  function getFilteredCars() {
    const { search, categoryId, rarity, eraId, sort } = state.filters;
    const q = search.trim().toLowerCase();

    const list = state.data.cars.filter((car) => {
      if (categoryId !== 'all' && car.categoryId !== categoryId) return false;
      if (rarity !== 'all' && car.rarity !== rarity) return false;
      if (eraId !== 'all' && car.eraId !== eraId) return false;
      if (q) {
        const haystack = [
          car.name,
          car.series,
          car.designer,
          car.country,
          car.color,
          car.rarity,
          car.wheelType,
          car.bodyType,
          String(car.year),
          ...(car.tags || []),
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      switch (sort) {
        case 'featured':
          return (Number(hasStudioPhoto(b.id)) - Number(hasStudioPhoto(a.id))) || (b.popularityScore - a.popularityScore);
        case 'value-desc': return getMidValue(b) - getMidValue(a);
        case 'value-asc': return getMidValue(a) - getMidValue(b);
        case 'rarity-desc': return b.rarityScore - a.rarityScore;
        case 'year-desc': return b.year - a.year || b.popularityScore - a.popularityScore;
        case 'year-asc': return a.year - b.year || b.popularityScore - a.popularityScore;
        case 'speed-desc': return b.stats.speed - a.stats.speed;
        case 'popularity':
        default: return b.popularityScore - a.popularityScore;
      }
    });

    return list;
  }

  function buildBlisterCardHTML(car, opts = {}) {
    const isFoil = FOIL_RARITIES.has(car.rarity);
    const isOwned = state.garage.owned.includes(car.id);
    const isWish = state.garage.wishlist.includes(car.id);
    const val = getValueRange(car);
    const wheelShort = getWheelShortBadge(car.wheelType);
    const lotLabel = typeof opts.index === 'number' ? `LOT ${String(opts.index + 1).padStart(2, '0')}` : '';

    return `
      <article class="catalog-card${isFoil ? ' is-notable' : ''}" data-rarity="${esc(car.rarity)}" data-car-id="${esc(car.id)}">
        <button type="button" class="catalog-photo-btn" data-inspect-car="${esc(car.id)}" aria-label="Inspect ${esc(car.name)}">
          ${renderCarSVG(car, { eager: opts.eager })}
        </button>

        <div class="catalog-card-body">
          <div class="catalog-card-head">
            <button type="button" class="card-title-btn" data-inspect-car="${esc(car.id)}">${esc(car.name)}</button>
            <span class="card-val">${formatMoney(val.min)}–${formatMoney(val.max)}</span>
          </div>

          <div class="catalog-card-meta">
            ${lotLabel ? `<span class="lot-index">${lotLabel}</span><span class="meta-sep" aria-hidden="true">&middot;</span>` : ''}
            <span>${car.year}</span>
            <span class="meta-sep" aria-hidden="true">&middot;</span>
            <span class="rarity-badge ${getRarityClass(car.rarity)}">${esc(getRarityShort(car.rarity))}</span>
            <span class="meta-sep" aria-hidden="true">&middot;</span>
            <span class="meta-wheel">${esc(wheelShort)}</span>
          </div>

          <div class="catalog-card-actions">
            <button type="button" class="card-text-act" data-inspect-car="${esc(car.id)}">Details</button>
            <div class="card-icon-acts">
              <button type="button" class="card-act-btn card-act-owned" data-toggle-owned="${esc(car.id)}" aria-pressed="${isOwned}" title="${isOwned ? 'Remove from Garage' : 'Add to Garage'}">
                ${isOwned ? 'In Garage' : '+ Garage'}
              </button>
              <button type="button" class="card-act-btn card-act-wish" data-toggle-wish="${esc(car.id)}" aria-pressed="${isWish}" aria-label="${isWish ? 'Remove from Wishlist' : 'Save to Wishlist'}" title="${isWish ? 'Wishlisted' : 'Save to Wishlist'}">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="${isWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5h14z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function syncFilterUI() {
    $('#catalog-search').value = state.filters.search;
    $('#filter-rarity').value = state.filters.rarity;
    $('#filter-era').value = state.filters.eraId;
    $('#filter-sort').value = state.filters.sort;

    $$('[data-cat-pill]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.catPill === state.filters.categoryId);
    });

    const activeChips = [];
    if (state.filters.search) activeChips.push({ key: 'search', label: `"${state.filters.search}"` });
    if (state.filters.categoryId !== 'all') {
      const cat = getCategoryById(state.filters.categoryId);
      activeChips.push({ key: 'categoryId', label: cat?.name || state.filters.categoryId });
    }
    if (state.filters.rarity !== 'all') activeChips.push({ key: 'rarity', label: state.filters.rarity });
    if (state.filters.eraId !== 'all') {
      const era = getEraById(state.filters.eraId);
      activeChips.push({ key: 'eraId', label: era?.name || state.filters.eraId });
    }

    const row = $('#active-filters-row');
    const chipsBox = $('#active-chips');
    if (activeChips.length > 0) {
      row.hidden = false;
      chipsBox.innerHTML = activeChips.map((c) =>
        `<button type="button" class="active-chip" data-clear-filter="${c.key}" aria-label="Remove filter ${esc(c.label)}">${esc(c.label)} &times;</button>`
      ).join('');
    } else {
      row.hidden = true;
      chipsBox.innerHTML = '';
    }
  }

  function renderCatalog() {
    syncFilterUI();
    const filtered = getFilteredCars();
    const grid = $('#catalog-grid');
    const empty = $('#catalog-empty');
    const countEl = $('#catalog-result-count');

    countEl.textContent = `Showing ${filtered.length} of ${state.data.cars.length} castings`;
    if (filtered.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    grid.innerHTML = filtered.map((c, i) => buildBlisterCardHTML(c, { index: i })).join('');
  }

  function resetFilters() {
    state.filters.search = '';
    state.filters.categoryId = 'all';
    state.filters.rarity = 'all';
    state.filters.eraId = 'all';
    state.filters.sort = 'featured';
    renderCatalog();
  }

  /* -------------------------------------------------------------------------
     Era Timeline Renderer
     ------------------------------------------------------------------------- */
  function renderTimeline() {
    const tabs = $('#timeline-tabs');
    const detail = $('#timeline-detail');
    if (!tabs || !detail) return;

    tabs.innerHTML = state.data.eras.map((era) => `
      <button type="button" class="era-tab" role="tab" aria-selected="${era.id === state.selectedEraId}" data-era-tab="${esc(era.id)}">
        <span class="era-tab-period">${esc(era.period)}</span>
        <span class="era-tab-name">${esc(era.name)}</span>
      </button>`).join('');

    const activeEra = getEraById(state.selectedEraId) || state.data.eras[0];
    if (!activeEra) return;
    const eraCars = state.data.cars.filter((c) => c.eraId === activeEra.id);

    const startYear = (activeEra.period.match(/\d{4}/) || ['1968'])[0];

    detail.innerHTML = `
      <div class="timeline-detail-copy">
        <span class="era-ghost-year" aria-hidden="true">${esc(startYear)}</span>
        <p class="timeline-detail-period">${esc(activeEra.period)}</p>
        <h3 class="timeline-detail-title">${esc(activeEra.name)}</h3>
        <p class="timeline-detail-summary">${esc(activeEra.summary)}</p>

        <p class="timeline-list-title">Key Innovations</p>
        <ul class="timeline-innovations">
          ${activeEra.keyInnovations.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>

        <p class="timeline-list-title">Volume &amp; Retail Context</p>
        <p class="timeline-detail-summary" style="margin-bottom:10px; font-size:0.86rem;">${esc(activeEra.annualCastingVolumeNote)}</p>
        <div class="timeline-stats-row">
          <span class="timeline-stat-pill">Avg Launch Retail: ${formatMoneyDecimal(activeEra.avgRetailUSD, 'USD')}</span>
          <span class="timeline-stat-pill">Est. Collector Share: ${activeEra.estCollectorSharePct}%</span>
        </div>
      </div>

      <div class="era-cars-box">
        <div class="line-card-top">
          <p class="timeline-list-title" style="margin:0;">Castings From This Era (${eraCars.length})</p>
          <button type="button" class="btn btn-secondary btn-sm" data-filter-era-btn="${esc(activeEra.id)}">Filter Grid</button>
        </div>
        <div class="era-cars-list">
          ${eraCars.map((car) => `
            <button type="button" class="era-car-chip" data-inspect-car="${esc(car.id)}">
              <div class="era-car-thumb">${renderCarSVG(car, { decorative: true })}</div>
              <div>
                <strong>${esc(car.name)}</strong>
                <span>${car.year} &middot; ${esc(getRarityShort(car.rarity))}</span>
              </div>
            </button>`).join('')}
        </div>
      </div>`;
  }

  /* -------------------------------------------------------------------------
     Market & Rarity Lab Charts (SVG + CSS)
     ------------------------------------------------------------------------- */
  function renderMarketCharts() {
    const ms = state.data.marketStats;
    $('#chart-car-total').textContent = String(state.data.cars.length);
    $('#market-disclaimer').textContent =
      'Methodology: Rarity shares and average value ranges by product line are calculated directly from the 42 curated catalog entries. Annual casting output, collector share percentages, and demographic segments are illustrative hobby estimates for visual reference — not official Mattel disclosures.';

    // 1. Rarity Distribution Donut Chart
    const rarityBox = $('#chart-rarity');
    const dist = ms.rarityDistribution || [];
    const total = dist.reduce((acc, d) => acc + d.count, 0) || 1;
    const radius = 58;
    const circ = 2 * Math.PI * radius;
    let offset = 0;

    const segments = dist.map((d) => {
      const frac = d.count / total;
      const dash = frac * circ;
      const color = RARITY_CHART_COLORS[d.tier] || 'var(--chart-uncommon)';
      const svgSeg = `<circle cx="80" cy="80" r="${radius}" fill="none" stroke="${color}" stroke-width="22"
        stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 80 80)">
        <title>${esc(d.tier)}: ${d.count} cars (${d.sharePct}%)</title>
      </circle>`;
      offset += dash;
      return svgSeg;
    }).join('');

    rarityBox.innerHTML = `
      <div class="donut-wrap">
        <svg viewBox="0 0 160 160" width="164" height="164" role="img" aria-label="Catalog rarity distribution donut chart">
          ${segments}
          <text x="80" y="76" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-price)" font-size="21" font-weight="700">${total}</text>
          <text x="80" y="93" text-anchor="middle" fill="var(--text-tertiary)" font-family="var(--font-rarity)" font-size="9.5" font-weight="700" letter-spacing="1">CASTINGS</text>
        </svg>
        <div class="donut-legend">
          ${dist.map((d) => `
            <div class="legend-row">
              <span class="legend-swatch" style="background:${RARITY_CHART_COLORS[d.tier] || 'var(--chart-uncommon)'}"></span>
              <span>${esc(d.tier)}</span>
              <span class="legend-val">${d.count} (${d.sharePct}%)</span>
            </div>`).join('')}
        </div>
      </div>`;

    // 2. Estimated Value Range by Line (clean full short labels + scale axis)
    const valBox = $('#chart-values');
    const rate = state.currency === 'INR' ? (state.data.meta.currencyBasis?.usdToInrRate || 85) : 1;
    const rows = (ms.valueTiersByLine || []).slice().sort((a, b) => b.avgEstMidUSD - a.avgEstMidUSD);
    const maxVal = Math.max(...rows.map((r) => r.avgEstMaxUSD * rate), 1);

    const shortLineName = (r) => {
      const map = {
        'RLC': 'Red Line Club',
        'STH': 'Super TH',
        'TH': 'Treasure Hunt',
        'CC': 'Car Culture',
        'BLV': 'Boulevard',
        'TT': 'Team Transport',
        'F&F': 'Fast & Furious',
        'POP': 'Pop Culture',
        'MT': 'Monster Trucks',
        'TRK': 'Track Stars',
        'SET': 'Sets & 5-Packs',
        'ML': 'Mainline',
      };
      return map[r.badge] || r.name.replace(/\s*\(.*?\)/g, '');
    };

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((p) => formatMoney(maxVal * p));

    valBox.innerHTML = `<div class="range-bars-list">
      ${rows.map((r) => {
        const minV = r.avgEstMinUSD * rate;
        const maxV = r.avgEstMaxUSD * rate;
        const leftPct = (minV / maxVal) * 100;
        const widthPct = Math.max(((maxV - minV) / maxVal) * 100, 3);
        return `
          <div class="range-row" title="${esc(r.name)}: avg ${formatMoney(minV)}–${formatMoney(maxV)}">
            <span class="range-label">${esc(shortLineName(r))}</span>
            <div class="range-track">
              <div class="range-fill" style="left:${leftPct.toFixed(1)}%; width:${widthPct.toFixed(1)}%"></div>
            </div>
            <span class="range-val">${formatMoney(minV)}–${formatMoney(maxV)}</span>
          </div>`;
      }).join('')}
      <div class="range-axis" aria-hidden="true">
        <span></span>
        <div class="range-axis-ticks">
          <span>${ticks[0]}</span>
          <span>${ticks[2]}</span>
          <span>${ticks[4]}</span>
        </div>
        <span></span>
      </div>
    </div>`;

    // 3. Era Output Trend SVG Bar + Collector Share Line (archival ink + single accent)
    const eraBox = $('#chart-eras');
    const trend = ms.eraOutputTrend || [];
    const maxCast = Math.max(...trend.map((t) => t.approxAnnualCastings), 260);
    const w = 460;
    const h = 224;
    const padL = 28;
    const padR = 38;
    const padT = 26;
    const padB = 34;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const step = innerW / Math.max(trend.length, 1);

    const bars = trend.map((t, i) => {
      const bw = Math.max(step * 0.56, 20);
      const bh = (t.approxAnnualCastings / maxCast) * innerH;
      const x = padL + i * step + (step - bw) / 2;
      const y = padT + innerH - bh;
      const countInside = bh >= 22;
      const countY = countInside ? padT + innerH - 7 : y - 5;
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="0" fill="url(#eraBarGrad)">
            <title>${esc(t.name)} (${esc(t.label)}): ~${t.approxAnnualCastings} castings/yr, ${t.estCollectorSharePct}% collector share</title>
          </rect>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="2" fill="var(--accent)"/>
          <text x="${(x + bw / 2).toFixed(1)}" y="${countY.toFixed(1)}" text-anchor="middle" font-family="var(--font-price)" font-size="8.5" font-weight="700" fill="var(--text-primary)" opacity="0.9">${t.approxAnnualCastings}</text>
          <text x="${(x + bw / 2).toFixed(1)}" y="${h - 14}" text-anchor="middle" font-family="var(--font-price)" font-size="8.5" fill="var(--text-secondary)">${esc(t.label)}</text>
        </g>`;
    }).join('');

    const linePts = trend.map((t, i) => {
      const x = padL + i * step + step / 2;
      const y = padT + innerH - (t.estCollectorSharePct / 65) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

    eraBox.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Era annual casting output bar chart with collector share percentage trend line">
        <defs>
          <linearGradient id="eraBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.14"/>
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT + innerH}" x2="${w - padR}" y2="${padT + innerH}" stroke="var(--border-strong)" stroke-width="1"/>
        ${[0, 30, 60].map((pct) => {
          const gy = padT + innerH - (pct / 65) * innerH;
          return `
            <line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="var(--border-subtle)" stroke-dasharray="2 3" stroke-width="0.9"/>
            <text x="${w - padR + 6}" y="${(gy + 3).toFixed(1)}" font-family="var(--font-price)" font-size="8.5" fill="var(--accent-fg)">${pct}%</text>`;
        }).join('')}
        ${bars}
        <polyline points="${linePts}" fill="none" stroke="var(--text-primary)" stroke-width="1.8" stroke-linejoin="miter" stroke-linecap="butt" opacity="0.88"/>
        ${trend.map((t, i) => {
          const x = padL + i * step + step / 2;
          const y = padT + innerH - (t.estCollectorSharePct / 65) * innerH;
          const labelY = Math.max(12, y - 9);
          return `
            <g>
              <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="var(--accent)" stroke="var(--bg-surface-alt)" stroke-width="1.5">
                <title>${esc(t.label)}: ${t.estCollectorSharePct}% est. collector share</title>
              </circle>
              <text x="${x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-family="var(--font-price)" font-size="8.5" font-weight="700" fill="var(--text-primary)" style="paint-order:stroke; stroke:var(--bg-surface-alt); stroke-width:3.5px; stroke-linejoin:round;">${t.estCollectorSharePct}%</text>
            </g>`;
        }).join('')}
      </svg>
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:16px; font-size:0.74rem; color:var(--text-secondary); margin-top:8px;">
        <span style="display:inline-flex; align-items:center; gap:6px;"><span style="display:inline-block; width:8px; height:8px; background:var(--accent); opacity:0.8;" aria-hidden="true"></span> Approx. castings/year (bars)</span>
        <span style="display:inline-flex; align-items:center; gap:6px;"><span style="display:inline-block; width:10px; height:2px; background:var(--text-primary);" aria-hidden="true"></span> Est. collector share % (right axis)</span>
      </div>`;

    // 4. Collector Demographics (monochrome ink + single signal accent progression)
    const demoBox = $('#chart-demographics');
    const demos = ms.collectorDemographics || [];
    const demoColors = ['var(--text-primary)', 'var(--text-secondary)', 'var(--accent)', 'var(--text-tertiary)'];
    demoBox.innerHTML = `<div class="demo-list">
      ${demos.map((d, i) => `
        <div>
          <div class="demo-item-head">
            <strong>${esc(d.segment)}</strong>
            <span class="line-price-mono">${d.sharePct}%</span>
          </div>
          <div class="demo-bar-track">
            <div class="demo-bar-fill" style="width:${d.sharePct}%; background:${demoColors[i % demoColors.length]}"></div>
          </div>
          <p class="demo-meta">Est. spend: ${formatMoney(d.avgSpendPerYearUSD * rate)}/yr &middot; Focus: ${esc(d.primaryLines.join(', '))}</p>
        </div>`).join('')}
    </div>`;
  }

  /* -------------------------------------------------------------------------
     Collector Glossary
     ------------------------------------------------------------------------- */
  function renderGlossary(query = '') {
    const grid = $('#glossary-grid');
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const list = COLLECTOR_GLOSSARY.filter((item) =>
      !q || item.term.toLowerCase().includes(q) || item.def.toLowerCase().includes(q)
    );
    grid.innerHTML = list.length
      ? list.map((item) => `
          <article class="glossary-card">
            <h3 class="glossary-term">${esc(item.term)}</h3>
            <p class="glossary-def">${esc(item.def)}</p>
          </article>`).join('')
      : `<p class="card-sub-meta">No glossary terms match "${esc(query)}".</p>`;
  }

  /* -------------------------------------------------------------------------
     Stat Bars Helper (Unified Monochrome Ink + Signal Accent Peak)
     ------------------------------------------------------------------------- */
  function buildStatBarsHTML(stats) {
    const rows = [
      ['Speed', stats.speed],
      ['Accel', stats.acceleration],
      ['Handling', stats.handling],
      ['Boost', stats.boost],
      ['Weight', stats.weight],
    ];
    return `<div class="stat-bars-list">
      ${rows.map(([label, val]) => `
        <div class="stat-row">
          <span class="stat-name">${label}</span>
          <div class="stat-track">
            <div class="stat-fill${val >= 90 ? ' is-peak' : ''}" style="width:${val}%; --stat-color:${val >= 90 ? 'var(--accent)' : 'var(--text-primary)'}"></div>
          </div>
          <span class="stat-num">${val}</span>
        </div>`).join('')}
    </div>`;
  }

  /* -------------------------------------------------------------------------
     Car Inspector Modal (3D Blister-Card Flip)
     ------------------------------------------------------------------------- */
  function openInspector(carId) {
    const car = getCarById(carId);
    if (!car) return;
    state.lastFocusedEl = document.activeElement;
    state.activeInspectorCarId = carId;
    state.inspectorFlipped = false;

    const backdrop = $('#inspector-backdrop');
    renderInspectorContent(carId);
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#inspector-modal').focus();
  }

  function closeInspector() {
    const backdrop = $('#inspector-backdrop');
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    state.activeInspectorCarId = null;
    document.body.style.overflow = '';
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function renderInspectorContent(carId) {
    const car = getCarById(carId);
    if (!car) return;
    const cat = getCategoryById(car.categoryId);
    const isOwned = state.garage.owned.includes(car.id);
    const isWish = state.garage.wishlist.includes(car.id);
    const isFoil = FOIL_RARITIES.has(car.rarity);

    $('#inspector-content').innerHTML = `
      <div class="flip-scene">
        <div class="flip-card ${state.inspectorFlipped ? 'is-flipped' : ''}" id="inspector-flip-card">
          <!-- FRONT: Specifications & Telemetry -->
          <div class="flip-face flip-front museum-sheet${isFoil ? ' is-notable' : ''}" data-rarity="${esc(car.rarity)}">
            <div class="inspector-body">
              <div class="inspector-top-meta">
                <span class="card-series-tag">${esc(cat?.name || car.series)} &middot; ${esc(car.series)}</span>
                <span class="rarity-badge ${getRarityClass(car.rarity)}">${esc(car.rarity)} &middot; ${car.rarityScore}/100</span>
              </div>
              <h2 class="inspector-title" id="inspector-title">${esc(car.name)}</h2>
              <p class="inspector-subtitle">${car.year} Release (Tooling ${car.debutYear}) &middot; ${esc(car.designer)} &middot; ${esc(car.country)}</p>

              <div class="inspector-grid">
                <div class="inspector-blister-stage">
                  ${renderCarSVG(car)}
                </div>
                <div class="inspector-telemetry-col">
                  <div class="inspector-rings-row">
                    ${buildRadialRingSVG('Speed', car.stats.speed, '%', 72)}
                    ${buildRadialRingSVG('Boost', car.stats.boost, '%', 72)}
                    ${buildRadialRingSVG('Rarity', car.rarityScore, '', 72)}
                  </div>
                  ${buildStatBarsHTML(car.stats)}
                </div>
              </div>

              <div class="inspector-specs-grid">
                <div class="spec-box"><span class="spec-box-label">Finish</span><span class="spec-box-val">${esc(car.color)}</span></div>
                <div class="spec-box"><span class="spec-box-label">Wheels</span><span class="spec-box-val">${esc(car.wheelType)}</span></div>
                <div class="spec-box"><span class="spec-box-label">Construction</span><span class="spec-box-val">${esc(car.bodyType)}</span></div>
                <div class="spec-box"><span class="spec-box-label">Est. Value (${state.currency})</span><span class="spec-box-val line-price-mono">${formatMoney(getValueRange(car).min)}–${formatMoney(getValueRange(car).max)}</span></div>
              </div>

              <div class="inspector-actions">
                <button type="button" class="btn btn-primary" data-race-car="${esc(car.id)}">Race Casting &rarr;</button>
                <button type="button" class="btn btn-secondary" data-flip-inspector="true">Notes &amp; Provenance</button>
                <button type="button" class="btn btn-secondary" data-compare-car="${esc(car.id)}">Compare</button>
                <button type="button" class="btn btn-secondary" data-toggle-owned="${esc(car.id)}">${isOwned ? 'In Garage' : '+ Garage'}</button>
                <button type="button" class="btn btn-secondary" data-toggle-wish="${esc(car.id)}">${isWish ? 'Wishlisted' : 'Save'}</button>
              </div>
            </div>
          </div>

          <!-- BACK: Provenance, Story & Market Notes -->
          <div class="flip-face flip-back museum-sheet" data-rarity="${esc(car.rarity)}">
            <div class="inspector-body">
              <div class="inspector-top-meta">
                <span class="card-series-tag">PROVENANCE &middot; ${esc(car.scale)}</span>
                <span class="rarity-badge ${getRarityClass(car.rarity)}">Popularity ${car.popularityScore}/100</span>
              </div>
              <h2 class="inspector-title">${esc(car.name)}</h2>
              <p class="inspector-subtitle">Notable Detail: ${esc(car.specialFeature)}</p>

              <div class="inspector-value-pair">
                <div class="val-tile">
                  <span>Estimated Band (USD)</span>
                  <strong>${formatMoney(car.estValueUSD.min, 'USD')} – ${formatMoney(car.estValueUSD.max, 'USD')}</strong>
                </div>
                <div class="val-tile">
                  <span>Estimated Band (INR)</span>
                  <strong>${formatMoney(car.estValueINR.min, 'INR')} – ${formatMoney(car.estValueINR.max, 'INR')}</strong>
                </div>
              </div>

              <div class="inspector-story-block">
                <strong>Casting History</strong>
                ${esc(car.funFact)}
              </div>

              <div class="inspector-story-block story-tip">
                <strong>Collector Note</strong>
                ${esc(car.collectorTip)}
              </div>

              <p class="card-sub-meta" style="margin-bottom:16px;">${(car.tags || []).map((t) => esc(t)).join(' · ')}</p>

              <div class="inspector-actions">
                <button type="button" class="btn btn-secondary" data-flip-inspector="true">&larr; Specifications</button>
                <button type="button" class="btn btn-primary" data-race-car="${esc(car.id)}">Race Casting &rarr;</button>
                <button type="button" class="btn btn-secondary" data-compare-car="${esc(car.id)}">Compare</button>
                <button type="button" class="btn btn-secondary" data-toggle-owned="${esc(car.id)}">${isOwned ? 'In Garage' : '+ Garage'}</button>
              </div>
            </div>
          </div>
        </div>
      </div>`;

    syncFlipAccessibility();
  }

  function syncFlipAccessibility() {
    const front = $('#inspector-content .flip-front');
    const back = $('#inspector-content .flip-back');
    if (!front || !back) return;
    if (state.inspectorFlipped) {
      front.setAttribute('aria-hidden', 'true');
      front.setAttribute('inert', '');
      back.removeAttribute('aria-hidden');
      back.removeAttribute('inert');
    } else {
      back.setAttribute('aria-hidden', 'true');
      back.setAttribute('inert', '');
      front.removeAttribute('aria-hidden');
      front.removeAttribute('inert');
    }
  }

  function flipInspectorCard() {
    state.inspectorFlipped = !state.inspectorFlipped;
    const card = $('#inspector-flip-card');
    if (card) card.classList.toggle('is-flipped', state.inspectorFlipped);
    syncFlipAccessibility();
  }

  /* -------------------------------------------------------------------------
     Side-by-Side Versus Casting Comparator Modal
     ------------------------------------------------------------------------- */
  let compareCarA = null;
  let compareCarB = null;

  function populateCompareSelects() {
    const selA = $('#compare-select-a');
    const selB = $('#compare-select-b');
    if (!selA || !selB || !state.data) return;
    const sorted = state.data.cars.slice().sort((a, b) => a.name.localeCompare(b.name));
    const opts = sorted.map((c) => `<option value="${esc(c.id)}">${esc(c.name)} (${c.year} · ${esc(getRarityShort(c.rarity))})</option>`).join('');
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    if (!compareCarA || !getCarById(compareCarA)) compareCarA = 'nissan-skyline-gtr-r34-rlc';
    if (!compareCarB || !getCarById(compareCarB)) compareCarB = '55-chevy-bel-air-gasser-sth';
    if (!getCarById(compareCarA)) compareCarA = sorted[0]?.id;
    if (!getCarById(compareCarB)) compareCarB = sorted[1]?.id || sorted[0]?.id;
    selA.value = compareCarA;
    selB.value = compareCarB;
  }

  function openCompareModal(preloadId) {
    closeInspector();
    closeGarageDrawer();
    populateCompareSelects();
    if (preloadId && getCarById(preloadId)) {
      compareCarA = preloadId;
      if (compareCarB === preloadId) {
        const alt = state.data.cars.find((c) => c.id !== preloadId);
        if (alt) compareCarB = alt.id;
      }
      $('#compare-select-a').value = compareCarA;
      $('#compare-select-b').value = compareCarB;
    }
    state.lastFocusedEl = document.activeElement;
    renderCompareModal();
    $('#compare-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#compare-modal').focus();
  }

  function closeCompareModal() {
    const backdrop = $('#compare-backdrop');
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function renderCompareModal() {
    const body = $('#compare-body');
    const a = getCarById(compareCarA);
    const b = getCarById(compareCarB);
    if (!body || !a || !b) return;

    const metrics = [
      { label: 'Speed', va: a.stats.speed, vb: b.stats.speed },
      { label: 'Accel', va: a.stats.acceleration, vb: b.stats.acceleration },
      { label: 'Handling', va: a.stats.handling, vb: b.stats.handling },
      { label: 'Boost', va: a.stats.boost, vb: b.stats.boost },
      { label: 'Weight', va: a.stats.weight, vb: b.stats.weight },
      { label: 'Rarity', va: a.rarityScore, vb: b.rarityScore },
    ];

    const perfA = a.stats.speed + a.stats.acceleration + a.stats.handling + a.stats.boost;
    const perfB = b.stats.speed + b.stats.acceleration + b.stats.handling + b.stats.boost;
    const winner = perfA === perfB ? null : (perfA > perfB ? a : b);

    const valA = getValueRange(a);
    const valB = getValueRange(b);
    const midA = (valA.min + valA.max) / 2;
    const midB = (valB.min + valB.max) / 2;
    const valLeader = midA === midB ? 'Tie on est. midpoint' : (midA > midB ? `${a.name} leads by ${formatMoney(midA - midB)}` : `${b.name} leads by ${formatMoney(midB - midA)}`);

    body.innerHTML = `
      <div class="compare-cards-row">
        <div class="compare-car-card is-lane-a">
          <div class="compare-car-stage">${renderCarSVG(a)}</div>
          <span class="rarity-badge ${getRarityClass(a.rarity)}">${esc(getRarityShort(a.rarity))}</span>
          <h3>${esc(a.name)}</h3>
          <p class="compare-car-meta">${a.year} &middot; ${esc(a.wheelType)}<br>${formatMoney(valA.min)}–${formatMoney(valA.max)} est.</p>
        </div>
        <div class="compare-car-card is-lane-b">
          <div class="compare-car-stage">${renderCarSVG(b)}</div>
          <span class="rarity-badge ${getRarityClass(b.rarity)}">${esc(getRarityShort(b.rarity))}</span>
          <h3>${esc(b.name)}</h3>
          <p class="compare-car-meta">${b.year} &middot; ${esc(b.wheelType)}<br>${formatMoney(valB.min)}–${formatMoney(valB.max)} est.</p>
        </div>
      </div>

      <div class="compare-verdict">
        <span>Track Rating: <strong>${winner ? `${esc(winner.name)} (${Math.max(perfA, perfB)} vs ${Math.min(perfA, perfB)})` : `Dead Heat (${perfA} pts each)`}</strong></span>
        <span>Market Value: <strong>${esc(valLeader)}</strong></span>
      </div>

      <div class="versus-bars">
        ${metrics.map((m) => `
          <div class="versus-row">
            <span class="versus-val is-a ${m.va > m.vb ? 'is-winner' : ''}">${m.va}</span>
            <div class="versus-track is-left"><div class="versus-fill-a" style="width:${m.va}%"></div></div>
            <span class="versus-label">${m.label}</span>
            <div class="versus-track is-right"><div class="versus-fill-b" style="width:${m.vb}%"></div></div>
            <span class="versus-val is-b ${m.vb > m.va ? 'is-winner' : ''}">${m.vb}</span>
          </div>`).join('')}
      </div>

      <div class="compare-footer-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-race-car="${esc(a.id)}">Race ${esc(a.name.split(' ').slice(0, 2).join(' '))} &rarr;</button>
        <button type="button" class="btn btn-primary btn-sm" data-race-car="${esc(b.id)}">Race ${esc(b.name.split(' ').slice(0, 2).join(' '))} &rarr;</button>
      </div>`;
  }

  /* -------------------------------------------------------------------------
     My Garage & Checklist Slide-Over Drawer
     ------------------------------------------------------------------------- */
  function openGarageDrawer() {
    state.lastFocusedEl = document.activeElement;
    renderGarageDrawer();
    $('#garage-backdrop').hidden = false;
    const drawer = $('#garage-drawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    $('#btn-open-garage').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawer.focus();
  }

  function closeGarageDrawer() {
    const drawer = $('#garage-drawer');
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    $('#garage-backdrop').hidden = true;
    $('#btn-open-garage').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function renderGarageDrawer() {
    const pm = getPortfolioMetrics();
    const total = state.data.cars.length;

    $('#garage-summary-box').innerHTML = `
      <div class="garage-summary-flex">
        ${buildRadialRingSVG('Complete', pm.completionPct, '%', 72)}
        <div class="garage-metrics-stack">
          <div>
            <span class="gm-label">Owned</span>
            <span class="gm-val">${pm.ownedCount} / ${total}</span>
          </div>
          <div>
            <span class="gm-label">Est. Value</span>
            <span class="gm-val">${formatMoney(pm.midVal)}</span>
          </div>
        </div>
      </div>
      <div class="progress-track" role="progressbar" aria-valuenow="${pm.completionPct}" aria-valuemin="0" aria-valuemax="100" aria-label="Collection completion">
        <div class="progress-fill" style="width:${pm.completionPct}%"></div>
      </div>`;

    $$('[data-garage-tab]').forEach((t) => {
      const active = t.dataset.garageTab === state.garageTab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    const body = $('#garage-drawer-body');
    if (state.garageTab === 'badges') {
      body.innerHTML = BADGE_DEFS.map((b) => {
        const unlocked = state.garage.unlockedBadges.includes(b.id);
        return `
          <div class="badge-card ${unlocked ? 'is-unlocked' : 'is-locked'}">
            <span class="badge-icon" aria-hidden="true">${b.icon}</span>
            <div>
              <p class="badge-title">${esc(b.name)}${unlocked ? ' <span class="badge-state">Unlocked</span>' : ''}</p>
              <p class="badge-desc">${esc(b.desc)}</p>
            </div>
          </div>`;
      }).join('');
      return;
    }

    const ids = state.garageTab === 'owned' ? state.garage.owned : state.garage.wishlist;
    if (ids.length === 0) {
      body.innerHTML = `<div class="empty-state" style="padding:28px 14px;">
        <h3>${state.garageTab === 'owned' ? 'Your garage is empty' : 'No saved castings yet'}</h3>
        <p>${state.garageTab === 'owned'
          ? 'Select "+ Garage" on any casting in the catalog to track completion and estimated value.'
          : 'Use the bookmark icon on any casting you want to track.'}</p>
      </div>`;
      return;
    }

    body.innerHTML = ids.map((id) => {
      const car = getCarById(id);
      if (!car) return '';
      const val = getValueRange(car);
      return `
        <div class="garage-item-row">
          <div class="garage-item-svg">${renderCarSVG(car, { decorative: true })}</div>
          <div>
            <button type="button" class="garage-item-name" data-inspect-car="${esc(car.id)}">${esc(car.name)}</button>
            <div class="garage-item-meta">${car.year} &middot; ${formatMoney(val.min)}–${formatMoney(val.max)}</div>
          </div>
          <button type="button" class="btn btn-danger-ghost btn-sm"
            data-garage-remove="${esc(car.id)}"
            data-garage-list="${state.garageTab}"
            aria-label="Remove ${esc(car.name)}">Remove</button>
        </div>`;
    }).join('');
  }

  function exportGarageJSON() {
    const pm = getPortfolioMetrics();
    const payload = {
      app: 'Hot Wheels Hub & Collector Arcade',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      summary: {
        ownedCount: pm.ownedCount,
        wishlistCount: pm.wishlistCount,
        completionPct: pm.completionPct,
        estPortfolioUSD: { min: getSum('estValueUSD', 'min'), max: getSum('estValueUSD', 'max') },
        estPortfolioINR: { min: getSum('estValueINR', 'min'), max: getSum('estValueINR', 'max') },
      },
      owned: state.garage.owned,
      wishlist: state.garage.wishlist,
      unlockedBadges: state.garage.unlockedBadges,
      arcadeStats: state.arcadeStats,
    };

    function getSum(field, bound) {
      return state.garage.owned
        .map(getCarById)
        .filter(Boolean)
        .reduce((sum, c) => sum + c[field][bound], 0);
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hot-wheels-garage-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Exported garage backup (.json)');
  }

  function importGarageJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const validIds = new Set(state.data.cars.map((c) => c.id));
        if (Array.isArray(parsed.owned)) {
          state.garage.owned = Array.from(new Set(parsed.owned.filter((id) => validIds.has(id))));
        }
        if (Array.isArray(parsed.wishlist)) {
          state.garage.wishlist = Array.from(new Set(parsed.wishlist.filter((id) => validIds.has(id))));
        }
        if (Array.isArray(parsed.unlockedBadges)) {
          const validBadges = new Set(BADGE_DEFS.map((b) => b.id));
          state.garage.unlockedBadges = Array.from(new Set(parsed.unlockedBadges.filter((id) => validBadges.has(id))));
        }
        persistGarage();
        evaluateBadges(false);
        updateGarageBadge(true);
        renderHeroMetrics();
        renderCatalog();
        renderGarageDrawer();
        showToast(`Imported ${state.garage.owned.length} owned castings!`);
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  }

  /* -------------------------------------------------------------------------
     Web Audio Synthesizer (No External Sound Assets)
     ------------------------------------------------------------------------- */
  const Sound = (() => {
    let ctx = null;
    function getCtx() {
      if (state.muted) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, dur, type = 'triangle', gain = 0.08, endFreq = null) {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      g.gain.setValueAtTime(gain, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur);
    }

    return {
      steer: () => tone(240, 0.05, 'sine', 0.04, 310),
      coin: () => {
        tone(660, 0.07, 'triangle', 0.08, 880);
        window.setTimeout(() => tone(990, 0.09, 'triangle', 0.07, 1320), 45);
      },
      boost: () => tone(190, 0.24, 'sawtooth', 0.06, 520),
      jump: () => tone(280, 0.22, 'sine', 0.08, 690),
      shoot: () => {
        tone(920, 0.09, 'sawtooth', 0.06, 260);
        window.setTimeout(() => tone(620, 0.06, 'triangle', 0.04, 180), 25);
      },
      boom: () => {
        tone(150, 0.22, 'sawtooth', 0.1, 38);
        window.setTimeout(() => tone(95, 0.18, 'square', 0.06, 30), 35);
      },
      crash: () => tone(130, 0.28, 'sawtooth', 0.12, 42),
      correct: () => {
        tone(523, 0.08, 'triangle', 0.07);
        window.setTimeout(() => tone(659, 0.1, 'triangle', 0.07), 65);
      },
      wrong: () => tone(210, 0.22, 'sawtooth', 0.07, 140),
    };
  })();

  /* -------------------------------------------------------------------------
     Arcade Mode 1: Track Rush (HTML5 Canvas 4-Lane Stunt Racer)
     ------------------------------------------------------------------------- */
  const TrackRush = (() => {
    const W = 520;
    const H = 540;
    const LANES = 4;
    const TRACK_X = 64;
    const TRACK_W = W - TRACK_X * 2;
    const LANE_W = TRACK_W / LANES;
    const PLAYER_Y = 438;

    let canvas = null;
    let ctx = null;
    let rafId = null;
    let lastTime = 0;

    const g = {
      status: 'idle', // 'idle' | 'playing' | 'paused' | 'gameover'
      lane: 1,
      x: 0,
      targetX: 0,
      y: PLAYER_Y,
      speed: 320,
      baseSpeed: 320,
      maxSpeed: 540,
      accel: 180,
      handling: 14,
      boostMult: 1.55,
      weight: 60,
      score: 0,
      distance: 0,
      coins: 0,
      lives: 3,
      nitro: 50,
      boosting: false,
      boostTimer: 0,
      jumpTimer: 0,
      jumpDuration: 0.72,
      jumpCooldown: 0,
      ammo: 5,
      maxAmmo: 8,
      ammoRechargeTimer: 0,
      fireCooldown: 0,
      projectiles: [],
      maximized: false,
      invulnTimer: 0,
      wobbleTimer: 0,
      shakeTimer: 0,
      scrollOffset: 0,
      spawnTimer: 0.8,
      entities: [],
      particles: [],
      floatingTexts: [],
      touchStartX: null,
    };

    function laneCenterX(idx) {
      return TRACK_X + idx * LANE_W + LANE_W / 2;
    }

    function applyCarPhysics(car) {
      if (!car) return;
      const s = car.stats;
      g.baseSpeed = 300 + (s.speed / 100) * 145;
      g.maxSpeed = 480 + (s.speed / 100) * 240;
      g.accel = 130 + (s.acceleration / 100) * 170;
      g.handling = 10 + (s.handling / 100) * 12;
      g.boostMult = 1.38 + (s.boost / 100) * 0.34;
      g.weight = s.weight || 55;
    }

    function init() {
      canvas = $('#track-rush-canvas');
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      resizeHiDPI();
      populateCarSelector();
      syncRaceSidebar();
      g.x = laneCenterX(g.lane);
      g.targetX = g.x;
      updateHUD();
      draw();
    }

    function resizeHiDPI() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function populateCarSelector() {
      const sel = $('#race-car-select');
      if (!sel) return;
      sel.innerHTML = state.data.cars.map((c) =>
        `<option value="${esc(c.id)}">${esc(c.name)} (${c.year} · SPD ${c.stats.speed})</option>`
      ).join('');
      sel.value = state.selectedRaceCarId;
    }

    function syncRaceSidebar() {
      const car = getCarById(state.selectedRaceCarId) || state.data.cars[0];
      if (!car) return;
      applyCarPhysics(car);
      const sel = $('#race-car-select');
      if (sel) sel.value = car.id;
      $('#race-car-preview').innerHTML = renderCarSVG(car);
      $('#race-car-stats').innerHTML = `
        <div class="sidebar-rings-row">
          ${buildRadialRingSVG('Speed', car.stats.speed, '%', 64)}
          ${buildRadialRingSVG('Boost', car.stats.boost, '%', 64)}
          ${buildRadialRingSVG('Rarity', car.rarityScore, '', 64)}
        </div>
        ${buildStatBarsHTML(car.stats)}`;
      $('#sidebar-best-dist').textContent = `${state.arcadeStats.bestDistance}m`;
      $('#hud-best').textContent = state.arcadeStats.bestScore.toLocaleString();
      $('#overlay-start-car').textContent =
        `Driving ${car.name} (${car.color}). Grab Flame Coins, hit orange Boost Pads, launch off Ramps, and dodge rival cars!`;
    }

    function setOverlay(mode) {
      const wrap = $('#game-overlay');
      const sCard = $('#overlay-start');
      const pCard = $('#overlay-paused');
      const gCard = $('#overlay-gameover');
      if (mode === 'hidden') {
        wrap.hidden = true;
        return;
      }
      wrap.hidden = false;
      sCard.hidden = mode !== 'start';
      pCard.hidden = mode !== 'paused';
      gCard.hidden = mode !== 'gameover';
    }

    function start() {
      const car = getCarById(state.selectedRaceCarId) || state.data.cars[0];
      applyCarPhysics(car);
      g.status = 'playing';
      g.lane = 1;
      g.x = laneCenterX(1);
      g.targetX = g.x;
      g.speed = g.baseSpeed;
      g.score = 0;
      g.distance = 0;
      g.coins = 0;
      g.lives = 3;
      g.nitro = 55;
      g.boosting = false;
      g.boostTimer = 0;
      g.jumpTimer = 0;
      g.jumpCooldown = 0;
      g.ammo = 5;
      g.ammoRechargeTimer = 0;
      g.fireCooldown = 0;
      g.projectiles = [];
      g.invulnTimer = 0;
      g.wobbleTimer = 0;
      g.shakeTimer = 0;
      g.spawnTimer = 0.55;
      g.entities = [];
      g.particles = [];
      g.floatingTexts = [];
      setOverlay('hidden');
      updateHUD();
      canvas?.focus({ preventScroll: true });
      Sound.boost();
      lastTime = performance.now();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    }

    function pauseToggle() {
      if (g.status === 'playing') {
        g.status = 'paused';
        setOverlay('paused');
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (g.status === 'paused') {
        g.status = 'playing';
        setOverlay('hidden');
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }

    function steer(dir) {
      if (g.status !== 'playing') return;
      const next = Math.max(0, Math.min(LANES - 1, g.lane + dir));
      if (next !== g.lane) {
        g.lane = next;
        g.targetX = laneCenterX(next);
        Sound.steer();
      }
    }

    function activateBoost() {
      if (g.status !== 'playing') return;
      if (g.nitro >= 25 && !g.boosting) {
        g.boosting = true;
        g.boostTimer = 1.6;
        g.nitro = Math.max(0, g.nitro - 25);
        Sound.boost();
        spawnBurst(g.x, g.y + 34, '#FF5500', 12);
      }
    }

    function jump() {
      if (g.status !== 'playing') return;
      if (g.jumpTimer > 0 || g.jumpCooldown > 0) return;
      g.jumpTimer = g.jumpDuration;
      g.jumpCooldown = 0.28;
      Sound.jump();
      spawnBurst(g.x, g.y + 22, '#34D399', 10);
      spawnFloat(g.x, g.y - 26, 'JUMP!', '#34D399');
    }

    function shoot() {
      if (g.status !== 'playing') return;
      if (g.fireCooldown > 0 || g.ammo <= 0) {
        if (g.ammo <= 0) spawnFloat(g.x, g.y - 28, 'RELOAD!', '#94A3B8');
        return;
      }
      g.ammo -= 1;
      g.fireCooldown = 0.08;
      g.projectiles.push({
        x: g.x - 10,
        y: g.y - 34,
        vy: -760,
        color: '#FBBF24',
      });
      g.projectiles.push({
        x: g.x + 10,
        y: g.y - 34,
        vy: -760,
        color: '#FF6B2B',
      });
      Sound.shoot();
      spawnBurst(g.x, g.y - 34, '#FBBF24', 5);
      updateHUD();
    }

    let nativeFsActive = false;

    function applyMaximizeUI(active) {
      g.maximized = active;
      const stage = $('#game-stage-wrap');
      const btn = $('#btn-game-maximize');
      if (stage) stage.classList.toggle('is-maximized', active);
      document.body.classList.toggle('game-is-maximized', active);
      if (btn) {
        btn.setAttribute('aria-pressed', String(active));
        btn.setAttribute('aria-label', active ? 'Exit maximized game window' : 'Maximize game window');
        btn.setAttribute('title', active ? 'Exit Fullscreen (M)' : 'Maximize (M)');
      }
    }

    function toggleMaximize() {
      const stage = $('#game-stage-wrap');
      if (!stage) return;
      const next = !g.maximized;
      applyMaximizeUI(next);

      if (next && typeof stage.requestFullscreen === 'function' && !document.fullscreenElement) {
        stage.requestFullscreen()
          .then(() => { nativeFsActive = true; })
          .catch(() => { nativeFsActive = false; });
      } else if (!next && document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        nativeFsActive = false;
        document.exitFullscreen().catch(() => {});
      }
    }

    function onNativeFullscreenChange() {
      if (document.fullscreenElement) {
        nativeFsActive = true;
      } else if (nativeFsActive) {
        nativeFsActive = false;
        if (g.maximized) applyMaximizeUI(false);
      }
    }

    function spawnBurst(x, y, color, count = 8) {
      if (reducedMotion()) return;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        const spd = 70 + Math.random() * 140;
        g.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.4 + Math.random() * 0.25,
          maxLife: 0.65,
          color,
          size: 3 + Math.random() * 3,
        });
      }
    }

    function spawnFloat(x, y, text, color = '#FBBF24') {
      g.floatingTexts.push({ x, y, text, color, life: 0.75 });
    }

    function spawnWave() {
      const difficulty = Math.min(1, g.distance / 2200);
      const laneOrder = [0, 1, 2, 3].sort(() => Math.random() - 0.5);

      // Guarantee at least 1 safe lane on every wave
      const hazardCount = Math.random() < 0.35 + difficulty * 0.35 ? 2 : 1;
      for (let i = 0; i < hazardCount; i++) {
        const l = laneOrder[i];
        const roll = Math.random();
        if (roll < 0.56) {
          const palette = ['#0052CC', '#D91E36', '#047857', '#6D28D9', '#EAB308'];
          g.entities.push({
            type: 'rival',
            lane: l,
            x: laneCenterX(l),
            y: -60 - Math.random() * 40,
            w: 42,
            h: 68,
            relSpeed: 0.32 + Math.random() * 0.2,
            color: palette[Math.floor(Math.random() * palette.length)],
          });
        } else if (roll < 0.8) {
          g.entities.push({ type: 'barrier', lane: l, x: laneCenterX(l), y: -40, w: 50, h: 24 });
        } else {
          g.entities.push({ type: 'oil', lane: l, x: laneCenterX(l), y: -40, w: 48, h: 32 });
        }
      }

      // Bonus item in an open lane
      const bonusLane = laneOrder[hazardCount];
      const bRoll = Math.random();
      if (bRoll < 0.55) {
        for (let k = 0; k < 2; k++) {
          g.entities.push({
            type: 'coin',
            lane: bonusLane,
            x: laneCenterX(bonusLane),
            y: -40 - k * 54,
            w: 28,
            h: 28,
          });
        }
      } else if (bRoll < 0.8) {
        g.entities.push({ type: 'boostPad', lane: bonusLane, x: laneCenterX(bonusLane), y: -50, w: 56, h: 52 });
      } else {
        g.entities.push({ type: 'ramp', lane: bonusLane, x: laneCenterX(bonusLane), y: -50, w: 58, h: 56 });
      }
    }

    function update(dt) {
      const difficulty = Math.min(1, g.distance / 2600);
      const targetSpd = g.boosting
        ? g.maxSpeed * g.boostMult
        : g.baseSpeed + difficulty * (g.maxSpeed - g.baseSpeed) * 0.65;

      if (g.speed < targetSpd) {
        g.speed = Math.min(targetSpd, g.speed + g.accel * dt * (g.boosting ? 2.4 : 1));
      } else {
        g.speed = Math.max(targetSpd, g.speed - 280 * dt);
      }

      g.scrollOffset = (g.scrollOffset + g.speed * dt) % 64;
      g.distance += g.speed * dt * 0.085;
      g.score += g.speed * dt * 0.055 * (g.boosting ? 1.5 : 1);
      g.nitro = Math.min(100, g.nitro + dt * 4.5);

      if (g.boostTimer > 0) {
        g.boostTimer -= dt;
        if (g.boostTimer <= 0) g.boosting = false;
      }
      if (g.jumpTimer > 0) g.jumpTimer = Math.max(0, g.jumpTimer - dt);
      if (g.jumpCooldown > 0 && g.jumpTimer <= 0) g.jumpCooldown = Math.max(0, g.jumpCooldown - dt);
      if (g.fireCooldown > 0) g.fireCooldown = Math.max(0, g.fireCooldown - dt);
      if (g.ammo < g.maxAmmo) {
        g.ammoRechargeTimer += dt;
        if (g.ammoRechargeTimer >= 3.5) {
          g.ammoRechargeTimer = 0;
          g.ammo += 1;
        }
      } else {
        g.ammoRechargeTimer = 0;
      }
      if (g.invulnTimer > 0) g.invulnTimer = Math.max(0, g.invulnTimer - dt);
      if (g.wobbleTimer > 0) g.wobbleTimer = Math.max(0, g.wobbleTimer - dt);
      if (g.shakeTimer > 0) g.shakeTimer = Math.max(0, g.shakeTimer - dt);

      // Lateral spring lane snap
      const dx = g.targetX - g.x;
      g.x += dx * Math.min(1, g.handling * dt);

      // Update blaster projectiles & destroy hazards
      for (let pIdx = g.projectiles.length - 1; pIdx >= 0; pIdx--) {
        const proj = g.projectiles[pIdx];
        proj.y += proj.vy * dt;
        if (proj.y < -40) {
          g.projectiles.splice(pIdx, 1);
          continue;
        }
        let hit = false;
        for (let eIdx = g.entities.length - 1; eIdx >= 0; eIdx--) {
          const e = g.entities[eIdx];
          if (e.type !== 'barrier' && e.type !== 'rival') continue;
          if (Math.abs(proj.x - e.x) < e.w * 0.56 + 6 && Math.abs(proj.y - e.y) < e.h * 0.52 + 12) {
            const pts = e.type === 'rival' ? 120 : 60;
            g.score += pts;
            g.nitro = Math.min(100, g.nitro + 8);
            g.shakeTimer = reducedMotion() ? 0 : 0.14;
            Sound.boom();
            spawnBurst(e.x, e.y, e.type === 'rival' ? '#FF5500' : '#FBBF24', 12);
            spawnFloat(e.x, e.y - 12, e.type === 'rival' ? `KO +${pts}!` : `BLAST +${pts}!`, '#FBBF24');
            g.entities.splice(eIdx, 1);
            hit = true;
            break;
          }
        }
        if (hit) g.projectiles.splice(pIdx, 1);
      }

      // Spawn waves
      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        spawnWave();
        g.spawnTimer = Math.max(0.58, 1.18 - difficulty * 0.45);
      }

      const airborne = g.jumpTimer > 0;
      const pHalfW = 19;
      const pHalfH = 30;

      // Update entities & collisions
      for (let i = g.entities.length - 1; i >= 0; i--) {
        const e = g.entities[i];
        const moveSpd = e.type === 'rival' ? g.speed * (1 - e.relSpeed) : g.speed;
        e.y += moveSpd * dt;

        if (e.y > H + 90) {
          g.entities.splice(i, 1);
          continue;
        }

        const hitX = Math.abs(e.x - g.x) < pHalfW + e.w * 0.42;
        const hitY = Math.abs(e.y - g.y) < pHalfH + e.h * 0.42;
        if (!hitX || !hitY) continue;

        if (e.type === 'coin') {
          g.coins += 1;
          g.score += 100;
          g.nitro = Math.min(100, g.nitro + 12);
          if (g.ammo < g.maxAmmo) g.ammo += 1;
          Sound.coin();
          spawnBurst(e.x, e.y, '#FBBF24', 8);
          spawnFloat(e.x, e.y - 10, '+100 · +1', '#FBBF24');
          g.entities.splice(i, 1);
        } else if (e.type === 'boostPad') {
          g.boosting = true;
          g.boostTimer = Math.max(g.boostTimer, 1.3);
          g.score += 75;
          Sound.boost();
          spawnBurst(e.x, e.y, '#FF5500', 10);
          spawnFloat(e.x, e.y - 10, 'TURBO!', '#FF8A4C');
          g.entities.splice(i, 1);
        } else if (e.type === 'ramp') {
          if (!airborne) {
            g.jumpTimer = g.jumpDuration;
            g.score += 150;
            Sound.jump();
            spawnFloat(e.x, e.y - 16, 'AIRBORNE!', '#34D399');
          }
          g.entities.splice(i, 1);
        } else if (e.type === 'oil') {
          if (!airborne && !g.boosting) {
            g.wobbleTimer = Math.max(0.25, 0.7 - (g.weight / 100) * 0.35);
            g.speed = Math.max(220, g.speed * 0.72);
            spawnFloat(g.x, g.y - 20, 'SLIP!', '#94A3B8');
            g.entities.splice(i, 1);
          }
        } else if (e.type === 'rival' || e.type === 'barrier') {
          if (airborne || g.invulnTimer > 0) continue;
          g.lives -= 1;
          g.invulnTimer = 1.5;
          g.shakeTimer = reducedMotion() ? 0 : 0.32;
          g.speed = Math.max(230, g.speed * 0.55);
          g.boosting = false;
          Sound.crash();
          spawnBurst(g.x, g.y, '#EF4444', 14);
          spawnFloat(g.x, g.y - 18, 'CRASH!', '#FF5C72');
          g.entities.splice(i, 1);

          if (g.lives <= 0) {
            finishRun();
            return;
          }
        }
      }

      // Particles
      for (let i = g.particles.length - 1; i >= 0; i--) {
        const p = g.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) g.particles.splice(i, 1);
      }

      // Floating score text
      for (let i = g.floatingTexts.length - 1; i >= 0; i--) {
        const ft = g.floatingTexts[i];
        ft.y -= 48 * dt;
        ft.life -= dt;
        if (ft.life <= 0) g.floatingTexts.splice(i, 1);
      }

      updateHUD();
    }

    function finishRun() {
      g.status = 'gameover';
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;

      const finalScore = Math.round(g.score);
      const finalDist = Math.round(g.distance);
      const isNewBest = finalScore > state.arcadeStats.bestScore;

      state.arcadeStats.racesPlayed += 1;
      state.arcadeStats.totalCoins += g.coins;
      if (isNewBest) state.arcadeStats.bestScore = finalScore;
      if (finalDist > state.arcadeStats.bestDistance) state.arcadeStats.bestDistance = finalDist;
      if (g.coins > state.arcadeStats.bestCoins) state.arcadeStats.bestCoins = g.coins;
      persistArcade();

      const unlocked = evaluateBadges(true);
      updateHUD();
      syncRaceSidebar();
      renderGarageDrawer();

      const quipPool = isNewBest ? GAME_QUIPS.record : finalScore >= 1200 ? GAME_QUIPS.solid : GAME_QUIPS.crash;
      const quip = quipPool[Math.floor(Math.random() * quipPool.length)];

      $('#gameover-eyebrow').textContent = isNewBest ? 'NEW PERSONAL BEST!' : 'Checkered Flag';
      $('#gameover-title').textContent = isNewBest ? 'Track Legend!' : 'Run Complete';
      $('#gameover-quip').textContent = quip;
      $('#go-score').textContent = finalScore.toLocaleString();
      $('#go-dist').textContent = `${finalDist}m`;
      $('#go-coins').textContent = String(g.coins);
      $('#go-best').textContent = state.arcadeStats.bestScore.toLocaleString();

      const badgeNote = $('#go-badge-note');
      if (unlocked.length > 0) {
        badgeNote.hidden = false;
        badgeNote.textContent = `Unlocked: ${unlocked.map((b) => `${b.icon} ${b.name}`).join(', ')}`;
      } else {
        badgeNote.hidden = true;
      }

      setOverlay('gameover');
      draw();
    }

    function updateHUD() {
      $('#hud-score').textContent = Math.round(g.score).toLocaleString();
      $('#hud-dist').textContent = `${Math.round(g.distance)}m`;
      $('#hud-coins').textContent = String(g.coins);
      const ammoEl = $('#hud-ammo');
      if (ammoEl) ammoEl.textContent = String(g.ammo);
      const shootBadge = $('#btn-shoot-ammo');
      if (shootBadge) shootBadge.textContent = String(g.ammo);
      const shootBtn = $('#btn-touch-shoot');
      if (shootBtn) shootBtn.classList.toggle('is-empty', g.ammo <= 0);
      const jumpBtn = $('#btn-touch-jump');
      if (jumpBtn) jumpBtn.classList.toggle('is-airborne', g.jumpTimer > 0);
      $('#hud-best').textContent = state.arcadeStats.bestScore.toLocaleString();
      $('#hud-lives').textContent = '❤ '.repeat(Math.max(0, g.lives)).trim() || '0';
      $('#hud-lives').setAttribute('aria-label', `${g.lives} lives remaining`);
      $('#nitro-fill').style.width = `${Math.round(g.nitro)}%`;
      $('#nitro-status-label').textContent = g.boosting ? 'NITRO!' : g.nitro >= 25 ? 'READY' : 'BOOST';
      $('#hud-speed').textContent = `${Math.round(g.speed * 0.42)} MPH`;
    }

    function drawTopDownCar(x, y, w, h, color, accent, scale = 1, shadowOffset = 0, wobble = 0) {
      ctx.save();
      ctx.translate(x, y);
      if (wobble) ctx.rotate(Math.sin(performance.now() * 0.03) * wobble * 0.22);

      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.roundRect(-w / 2 + shadowOffset * 0.5, -h / 2 + 6 + shadowOffset, w, h, 9);
      ctx.fill();

      ctx.scale(scale, scale);

      // Tires
      ctx.fillStyle = '#0F172A';
      [[-w / 2 - 2, -h / 2 + 8], [w / 2 - 4, -h / 2 + 8], [-w / 2 - 2, h / 2 - 22], [w / 2 - 4, h / 2 - 22]]
        .forEach(([tx, ty]) => ctx.fillRect(tx, ty, 6, 15));

      // Main painted chassis
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 9);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center racing stripe
      ctx.fillStyle = accent;
      ctx.fillRect(-5, -h / 2 + 2, 10, h - 4);

      // Windshield + rear glass
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.roundRect(-w / 2 + 6, -h / 2 + 16, w - 12, 15, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-w / 2 + 8, h / 2 - 18, w - 16, 10, 3);
      ctx.fill();

      // Headlights
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(-w / 2 + 5, -h / 2 + 1, 7, 4);
      ctx.fillRect(w / 2 - 12, -h / 2 + 1, 7, 4);

      // Rear spoiler
      ctx.fillStyle = accent;
      ctx.fillRect(-w / 2 + 2, h / 2 - 6, w - 4, 4);

      ctx.restore();
    }

    function draw() {
      if (!ctx) return;
      ctx.save();

      if (g.shakeTimer > 0) {
        const mag = g.shakeTimer * 18;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      // Outer paddock asphalt backdrop
      ctx.fillStyle = '#181C23';
      ctx.fillRect(0, 0, W, H);

      // Raised blue/chrome track side rails
      ctx.fillStyle = '#0052CC';
      ctx.fillRect(TRACK_X - 18, 0, 18, H);
      ctx.fillRect(TRACK_X + TRACK_W, 0, 18, H);
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(TRACK_X - 4, 0, 4, H);
      ctx.fillRect(TRACK_X + TRACK_W, 0, 4, H);

      // Iconic vibrant Orange Stunt Track Deck
      const deckGrad = ctx.createLinearGradient(TRACK_X, 0, TRACK_X + TRACK_W, 0);
      deckGrad.addColorStop(0, '#EA580C');
      deckGrad.addColorStop(0.5, '#FF6A1A');
      deckGrad.addColorStop(1, '#EA580C');
      ctx.fillStyle = deckGrad;
      ctx.fillRect(TRACK_X, 0, TRACK_W, H);

      // Scrolling track lane dashes & rail ticks
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      for (let l = 1; l < LANES; l++) {
        const lx = TRACK_X + l * LANE_W;
        for (let y = -64 + g.scrollOffset; y < H + 64; y += 64) {
          ctx.fillRect(lx - 2, y, 4, 30);
        }
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      for (let y = -64 + g.scrollOffset; y < H + 64; y += 64) {
        ctx.fillRect(TRACK_X - 14, y, 7, 18);
        ctx.fillRect(TRACK_X + TRACK_W + 7, y, 7, 18);
      }

      // Draw boost speed lines
      if (g.boosting && !reducedMotion()) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 10; i++) {
          const sx = TRACK_X + ((i * 47 + 17) % TRACK_W);
          const sy = ((i * 83 + performance.now() * 1.1) % H);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, sy + 36);
          ctx.stroke();
        }
      }

      // Entities (draw ground items first, rivals on top)
      const order = { oil: 0, boostPad: 1, ramp: 2, coin: 3, barrier: 4, rival: 5 };
      const sortedEntities = g.entities.slice().sort((a, b) => (order[a.type] || 0) - (order[b.type] || 0));

      for (const e of sortedEntities) {
        if (e.type === 'oil') {
          ctx.fillStyle = 'rgba(17, 24, 39, 0.85)';
          ctx.beginPath();
          ctx.ellipse(e.x, e.y, 24, 15, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(100, 116, 139, 0.35)';
          ctx.beginPath();
          ctx.ellipse(e.x - 6, e.y - 4, 8, 4, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (e.type === 'boostPad') {
          ctx.fillStyle = '#111317';
          ctx.fillRect(e.x - 24, e.y - 24, 48, 48);
          ctx.strokeStyle = '#FBBF24';
          ctx.lineWidth = 3;
          for (let k = -10; k <= 12; k += 11) {
            ctx.beginPath();
            ctx.moveTo(e.x - 14, e.y + k);
            ctx.lineTo(e.x, e.y + k - 10);
            ctx.lineTo(e.x + 14, e.y + k);
            ctx.stroke();
          }
        } else if (e.type === 'ramp') {
          const rGrad = ctx.createLinearGradient(e.x, e.y - 26, e.x, e.y + 26);
          rGrad.addColorStop(0, '#047857');
          rGrad.addColorStop(1, '#34D399');
          ctx.fillStyle = rGrad;
          ctx.beginPath();
          ctx.roundRect(e.x - 26, e.y - 26, 52, 52, 6);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('JUMP', e.x, e.y + 4);
        } else if (e.type === 'coin') {
          ctx.fillStyle = '#FBBF24';
          ctx.beginPath();
          ctx.arc(e.x, e.y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#92400E';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.fillStyle = '#92400E';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('★', e.x, e.y + 4.5);
        } else if (e.type === 'barrier') {
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(e.x - 24, e.y - 10, 48, 20);
          ctx.fillStyle = '#FBBF24';
          for (let s = -20; s < 24; s += 16) {
            ctx.fillRect(e.x + s, e.y - 8, 8, 16);
          }
        } else if (e.type === 'rival') {
          drawTopDownCar(e.x, e.y, 40, 66, e.color, '#F8FAFC', 1, 0, 0);
        }
      }

      // Player car
      const activeCar = getCarById(state.selectedRaceCarId) || state.data.cars[0];
      const flicker = g.invulnTimer > 0 && Math.floor(g.invulnTimer * 16) % 2 === 0;
      if (!flicker && activeCar) {
        let jumpScale = 1;
        let shadowOff = 0;
        if (g.jumpTimer > 0) {
          const prog = 1 - g.jumpTimer / g.jumpDuration;
          const arc = Math.sin(prog * Math.PI);
          jumpScale = reducedMotion() ? 1.12 : 1 + arc * 0.36;
          shadowOff = arc * 20;
        }
        drawTopDownCar(
          g.x,
          g.y,
          42,
          68,
          activeCar.hexColor || '#D91E36',
          activeCar.accentColor || '#FBBF24',
          jumpScale,
          shadowOff,
          g.wobbleTimer > 0 ? 1 : 0
        );

        // Nitro exhaust flame cone
        if (g.boosting) {
          ctx.fillStyle = '#FBBF24';
          ctx.beginPath();
          ctx.moveTo(g.x - 11, g.y + 34);
          ctx.lineTo(g.x, g.y + 62 + Math.random() * 14);
          ctx.lineTo(g.x + 11, g.y + 34);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Blaster projectiles
      for (const proj of g.projectiles) {
        ctx.save();
        ctx.fillStyle = proj.color;
        ctx.shadowColor = proj.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(proj.x - 3, proj.y - 12, 6, 22, 3);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(proj.x - 1.2, proj.y - 10, 2.4, 10);
        ctx.restore();
      }

      // Particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Floating texts
      ctx.textAlign = 'center';
      ctx.font = 'bold 14px monospace';
      for (const ft of g.floatingTexts) {
        ctx.globalAlpha = Math.min(1, ft.life * 1.6);
        ctx.fillStyle = '#111317';
        ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    }

    function loop(now) {
      if (g.status !== 'playing') return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      update(dt);
      if (g.status !== 'playing') return;
      draw();
      rafId = requestAnimationFrame(loop);
    }

    function selectCar(carId, autoScroll = false) {
      if (!getCarById(carId)) return;
      state.selectedRaceCarId = carId;
      persistArcade();
      syncRaceSidebar();
      if (g.status === 'idle') draw();
      if (autoScroll) {
        switchArcadeMode('track-rush');
        $('#arcade').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
        showToast(`Loaded ${getCarById(carId).name} onto the starting gate!`);
      }
    }

    function isPlaying() {
      return g.status === 'playing';
    }

    function pauseIfPlaying() {
      if (g.status === 'playing') pauseToggle();
    }

    return { init, start, pauseToggle, steer, activateBoost, jump, shoot, toggleMaximize, applyMaximizeUI, onNativeFullscreenChange, isMaximized: () => g.maximized, selectCar, isPlaying, pauseIfPlaying, touchStart(x) { g.touchStartX = x; }, touchEnd(x) { if (g.touchStartX === null) return; const dx = x - g.touchStartX; g.touchStartX = null; if (Math.abs(dx) > 28) steer(dx > 0 ? 1 : -1); } };
  })();

  /* -------------------------------------------------------------------------
     Arcade Mode 2: Collector Showdown (15-Question Trivia Quiz)
     ------------------------------------------------------------------------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function clearQuizTimer() {
    if (quizState.timerId) {
      clearInterval(quizState.timerId);
      quizState.timerId = null;
    }
  }

  function startQuiz() {
    clearQuizTimer();
    const pool = state.data.quizQuestions.filter((q) =>
      quizState.difficulty === 'All' || q.difficulty === quizState.difficulty
    );
    quizState.questions = shuffle(pool);
    quizState.index = 0;
    quizState.score = 0;
    quizState.correctCount = 0;
    quizState.streak = 0;
    quizState.bestStreak = 0;
    quizState.answered = false;
    quizState.phase = 'active';
    renderQuiz();
    startQuestionTimer();
  }

  function startQuestionTimer() {
    clearQuizTimer();
    quizState.timeLeft = 15;
    updateQuizTimerUI();
    quizState.timerId = setInterval(() => {
      quizState.timeLeft -= 0.2;
      if (quizState.timeLeft <= 0) {
        quizState.timeLeft = 0;
        clearQuizTimer();
        answerQuiz(-1);
      } else {
        updateQuizTimerUI();
      }
    }, 200);
  }

  function updateQuizTimerUI() {
    const bar = $('#quiz-timer-fill');
    const lbl = $('#quiz-timer-label');
    if (bar) bar.style.width = `${Math.max(0, (quizState.timeLeft / 15) * 100)}%`;
    if (lbl) lbl.textContent = `${Math.ceil(quizState.timeLeft)}s`;
  }

  function answerQuiz(optIndex) {
    if (quizState.answered || quizState.phase !== 'active') return;
    clearQuizTimer();
    quizState.answered = true;

    const q = quizState.questions[quizState.index];
    const isCorrect = optIndex === q.correctIndex;
    if (isCorrect) {
      quizState.correctCount += 1;
      quizState.streak += 1;
      quizState.bestStreak = Math.max(quizState.bestStreak, quizState.streak);
      const mult = Math.min(4, 1 + Math.floor((quizState.streak - 1) / 2));
      const speedBonus = Math.round(quizState.timeLeft * 10);
      quizState.score += (100 + speedBonus) * mult;
      Sound.correct();
    } else {
      quizState.streak = 0;
      Sound.wrong();
    }

    renderQuiz(optIndex);
  }

  function nextQuizQuestion() {
    if (quizState.index + 1 >= quizState.questions.length) {
      finishQuiz();
      return;
    }
    quizState.index += 1;
    quizState.answered = false;
    renderQuiz();
    startQuestionTimer();
  }

  function finishQuiz() {
    clearQuizTimer();
    quizState.phase = 'done';
    const pct = Math.round((quizState.correctCount / Math.max(1, quizState.questions.length)) * 100);
    let rank = 'Peg-Hunt Rookie';
    let msg = 'Great start! Flip a few blister cards in the Showroom and come back stronger.';
    if (pct >= 90) {
      rank = 'RLC Vault Master';
      msg = 'Flawless finish. Hand this collector a Spectraflame trophy.';
    } else if (pct >= 70) {
      rank = 'STH Legend';
      msg = 'Sharp eye! You would spot a Circle Flame from three aisles away.';
    } else if (pct >= 40) {
      rank = 'Mainline Cruiser';
      msg = 'Solid die-cast instincts — you know your loops from your haulers.';
    }

    state.arcadeStats.quizzesCompleted += 1;
    if (pct > state.arcadeStats.quizBestScore) {
      state.arcadeStats.quizBestScore = pct;
      state.arcadeStats.topRank = rank;
    }
    if (quizState.bestStreak > state.arcadeStats.quizBestStreak) {
      state.arcadeStats.quizBestStreak = quizState.bestStreak;
    }
    persistArcade();
    const unlocked = evaluateBadges(true);
    renderGarageDrawer();

    $('#quiz-card').innerHTML = `
      <div class="quiz-rank-box">
        <span class="quiz-rank-badge">${esc(rank)}</span>
        <h3 class="quiz-question-text">${quizState.correctCount} / ${quizState.questions.length} Correct (${pct}%)</h3>
        <p class="quiz-tagline" style="margin-bottom:16px;">${esc(msg)}</p>
        <div class="gameover-stats" style="max-width:420px; margin:0 auto 16px;">
          <div><span class="go-label">SCORE</span><strong>${quizState.score.toLocaleString()}</strong></div>
          <div><span class="go-label">STREAK</span><strong>&times;${quizState.bestStreak}</strong></div>
          <div><span class="go-label">BEST %</span><strong>${state.arcadeStats.quizBestScore}%</strong></div>
          <div><span class="go-label">RUNS</span><strong>${state.arcadeStats.quizzesCompleted}</strong></div>
        </div>
        ${unlocked.length ? `<p class="go-badge-note">Unlocked: ${unlocked.map((b) => `${b.icon} ${b.name}`).join(', ')}</p>` : ''}
        <div class="overlay-btn-row">
          <button type="button" class="btn btn-primary" id="btn-quiz-restart">Play Another Round</button>
          <button type="button" class="btn btn-secondary" id="btn-quiz-to-track">Back to Track Rush</button>
        </div>
      </div>`;
  }

  function renderQuiz(chosenIdx = null) {
    const box = $('#quiz-card');
    if (!box) return;

    if (quizState.phase === 'start') {
      const count = state.data.quizQuestions.filter((q) =>
        quizState.difficulty === 'All' || q.difficulty === quizState.difficulty
      ).length;
      box.innerHTML = `
        <div class="quiz-rank-box">
          <p class="eyebrow">${count} Questions Ready &middot; 15s Timer</p>
          <h3 class="quiz-question-text">Test Your Die-Cast IQ</h3>
          <p class="quiz-tagline" style="margin-bottom:18px;">Answer quickly to build a streak multiplier (up to 4&times;) and climb from <strong>Peg-Hunt Rookie</strong> to <strong>RLC Vault Master</strong>.</p>
          <button type="button" class="btn btn-primary btn-lg" id="btn-quiz-start">Start Showdown &rarr;</button>
        </div>`;
      return;
    }

    const q = quizState.questions[quizState.index];
    const mult = Math.min(4, 1 + Math.floor(quizState.streak / 2));
    const letters = ['A', 'B', 'C', 'D'];

    box.innerHTML = `
      <div class="quiz-hud-row">
        <span>Q ${quizState.index + 1}/${quizState.questions.length} &middot; ${esc(q.difficulty)}</span>
        <span>SCORE ${quizState.score.toLocaleString()} &middot; STREAK ${quizState.streak} (${mult}&times;)</span>
        <span id="quiz-timer-label">${Math.ceil(quizState.timeLeft)}s</span>
      </div>
      <div class="quiz-timer-track"><div class="quiz-timer-fill" id="quiz-timer-fill" style="width:${(quizState.timeLeft / 15) * 100}%"></div></div>
      <h3 class="quiz-question-text">${esc(q.question)}</h3>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => {
          let cls = 'quiz-opt-btn';
          if (quizState.answered) {
            if (idx === q.correctIndex) cls += ' is-correct';
            else if (idx === chosenIdx) cls += ' is-wrong';
          }
          return `<button type="button" class="${cls}" data-quiz-opt="${idx}" ${quizState.answered ? 'disabled' : ''}>
            <span class="quiz-opt-key">${letters[idx]}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join('')}
      </div>
      ${quizState.answered ? `
        <div class="quiz-feedback" aria-live="polite">
          <strong>${chosenIdx === q.correctIndex ? 'Nailed it! ' : chosenIdx === -1 ? "Time's up! " : 'Close call! '}</strong>
          ${esc(q.explanation)}
        </div>
        <button type="button" class="btn btn-primary" id="btn-quiz-next">
          ${quizState.index + 1 >= quizState.questions.length ? 'See Final Rank &rarr;' : 'Next Question &rarr;'}
        </button>` : ''}`;
  }

  function switchArcadeMode(mode) {
    state.arcadeMode = mode;
    const isTrack = mode === 'track-rush';
    $('#tab-track-rush').setAttribute('aria-selected', String(isTrack));
    $('#tab-quiz').setAttribute('aria-selected', String(!isTrack));
    $('#panel-track-rush').hidden = !isTrack;
    $('#panel-quiz').hidden = isTrack;
    if (!isTrack) {
      TrackRush.pauseIfPlaying();
      if (quizState.phase === 'start') renderQuiz();
    } else {
      clearQuizTimer();
    }
  }

  /* -------------------------------------------------------------------------
     Event Binding & Delegation
     ------------------------------------------------------------------------- */
  function bindEvents() {
    // Currency toggle
    $$('.currency-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyCurrency(btn.dataset.currency, true);
        if ($('#compare-backdrop') && !$('#compare-backdrop').hidden) {
          renderCompareModal();
        }
        persistPrefs();
      });
    });

    // Theme toggle
    $('#btn-theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      persistPrefs();
    });

    // Mobile menu
    $('#btn-mobile-menu').addEventListener('click', () => {
      const panel = $('#mobile-nav-panel');
      const open = panel.hidden;
      panel.hidden = !open;
      $('#btn-mobile-menu').setAttribute('aria-expanded', String(open));
    });
    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        $('#mobile-nav-panel').hidden = true;
        $('#btn-mobile-menu').setAttribute('aria-expanded', 'false');
      });
    });

    // Hero search & quick chips
    $('#hero-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.filters.search = $('#hero-search-input').value.trim();
      renderCatalog();
      $('#explore').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
    });
    $$('[data-quick-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const [k, v] = chip.dataset.quickFilter.split(':');
        resetFilters();
        if (k === 'search') state.filters.search = v;
        if (k === 'rarity') state.filters.rarity = v;
        if (k === 'era') state.filters.eraId = v;
        if (k === 'category') state.filters.categoryId = v;
        renderCatalog();
        $('#explore').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
      });
    });

    // Garage open/close buttons
    $('#btn-open-garage').addEventListener('click', openGarageDrawer);
    $('#btn-hero-garage').addEventListener('click', openGarageDrawer);
    $('#btn-close-garage').addEventListener('click', closeGarageDrawer);
    $('#garage-backdrop').addEventListener('click', closeGarageDrawer);

    // Garage tabs & actions
    $$('[data-garage-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.garageTab = tab.dataset.garageTab;
        renderGarageDrawer();
      });
    });
    $('#btn-export-garage').addEventListener('click', exportGarageJSON);
    $('#input-import-garage').addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) importGarageJSON(f);
      e.target.value = '';
    });
    $('#btn-reset-garage').addEventListener('click', () => {
      if (!window.confirm('Reset your owned cars, wishlist, and unlocked badges?')) return;
      state.garage = { owned: [], wishlist: [], unlockedBadges: [] };
      persistGarage();
      updateGarageBadge();
      renderHeroMetrics();
      renderCatalog();
      renderGarageDrawer();
      showToast('Garage cleared.');
    });

    // Catalog filters (debounced search)
    let searchTimer = null;
    $('#catalog-search').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.filters.search = e.target.value;
        renderCatalog();
      }, 80);
    });
    $('#filter-rarity').addEventListener('change', (e) => {
      state.filters.rarity = e.target.value;
      renderCatalog();
    });
    $('#filter-era').addEventListener('change', (e) => {
      state.filters.eraId = e.target.value;
      renderCatalog();
    });
    $('#filter-sort').addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });
    $('#btn-clear-filters').addEventListener('click', resetFilters);
    $('#btn-empty-reset').addEventListener('click', resetFilters);

    // Glossary search
    $('#glossary-search').addEventListener('input', (e) => renderGlossary(e.target.value));

    // Inspector modal close
    $('#btn-close-inspector').addEventListener('click', closeInspector);
    $('#inspector-backdrop').addEventListener('click', (e) => {
      if (e.target === $('#inspector-backdrop')) closeInspector();
    });

    // Versus Comparator modal controls
    $('#btn-open-compare').addEventListener('click', () => openCompareModal());
    $('#btn-close-compare').addEventListener('click', closeCompareModal);
    $('#compare-backdrop').addEventListener('click', (e) => {
      if (e.target === $('#compare-backdrop')) closeCompareModal();
    });
    $('#compare-select-a').addEventListener('change', (e) => {
      compareCarA = e.target.value;
      renderCompareModal();
    });
    $('#compare-select-b').addEventListener('change', (e) => {
      compareCarB = e.target.value;
      renderCompareModal();
    });
    $('#btn-compare-swap').addEventListener('click', () => {
      const tmp = compareCarA;
      compareCarA = compareCarB;
      compareCarB = tmp;
      $('#compare-select-a').value = compareCarA;
      $('#compare-select-b').value = compareCarB;
      renderCompareModal();
    });

    // Arcade mode tabs & Track Rush controls
    $('#tab-track-rush').addEventListener('click', () => switchArcadeMode('track-rush'));
    $('#tab-quiz').addEventListener('click', () => switchArcadeMode('quiz'));
    $('#btn-start-race').addEventListener('click', () => TrackRush.start());
    $('#btn-play-again').addEventListener('click', () => TrackRush.start());
    $('#btn-resume-race').addEventListener('click', () => TrackRush.pauseToggle());
    $('#btn-restart-paused').addEventListener('click', () => TrackRush.start());
    $('#btn-game-pause').addEventListener('click', () => TrackRush.pauseToggle());
    $('#btn-game-maximize').addEventListener('click', () => TrackRush.toggleMaximize());
    document.addEventListener('fullscreenchange', () => TrackRush.onNativeFullscreenChange());
    $('#btn-game-mute').addEventListener('click', () => {
      state.muted = !state.muted;
      applyMuteUI();
      persistPrefs();
    });
    $('#btn-inspect-race-car').addEventListener('click', () => openInspector(state.selectedRaceCarId));
    $('#btn-sidebar-inspect').addEventListener('click', () => openInspector(state.selectedRaceCarId));
    $('#race-car-select').addEventListener('change', (e) => TrackRush.selectCar(e.target.value));

    // Action & mobile touch controls
    $('#btn-touch-left').addEventListener('click', () => TrackRush.steer(-1));
    $('#btn-touch-right').addEventListener('click', () => TrackRush.steer(1));
    $('#btn-touch-boost').addEventListener('click', () => TrackRush.activateBoost());
    $('#btn-touch-jump').addEventListener('click', () => TrackRush.jump());
    $('#btn-touch-shoot').addEventListener('click', () => TrackRush.shoot());

    const canvas = $('#track-rush-canvas');
    canvas.addEventListener('touchstart', (e) => {
      TrackRush.touchStart(e.touches[0].clientX);
    }, { passive: true });
    canvas.addEventListener('touchend', (e) => {
      TrackRush.touchEnd(e.changedTouches[0].clientX);
    }, { passive: true });

    // Quiz difficulty buttons
    $$('[data-quiz-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizState.difficulty = btn.dataset.quizDiff;
        $$('[data-quiz-diff]').forEach((b) => b.classList.toggle('is-active', b === btn));
        clearQuizTimer();
        quizState.phase = 'start';
        renderQuiz();
      });
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const catPill = e.target.closest('[data-cat-pill]');
      if (catPill) {
        state.filters.categoryId = catPill.dataset.catPill;
        renderCatalog();
        return;
      }
      const lineBtn = e.target.closest('[data-filter-line]');
      if (lineBtn) {
        resetFilters();
        state.filters.categoryId = lineBtn.dataset.filterLine;
        renderCatalog();
        $('#explore').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      const clearChip = e.target.closest('[data-clear-filter]');
      if (clearChip) {
        const key = clearChip.dataset.clearFilter;
        state.filters[key] = key === 'search' ? '' : 'all';
        renderCatalog();
        return;
      }
      const eraTab = e.target.closest('[data-era-tab]');
      if (eraTab) {
        state.selectedEraId = eraTab.dataset.eraTab;
        renderTimeline();
        return;
      }
      const eraFilterBtn = e.target.closest('[data-filter-era-btn]');
      if (eraFilterBtn) {
        resetFilters();
        state.filters.eraId = eraFilterBtn.dataset.filterEraBtn;
        renderCatalog();
        $('#explore').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      const inspectBtn = e.target.closest('[data-inspect-car]');
      if (inspectBtn) {
        closeGarageDrawer();
        openInspector(inspectBtn.dataset.inspectCar);
        return;
      }
      const ownedBtn = e.target.closest('[data-toggle-owned]');
      if (ownedBtn) {
        toggleGarageOwned(ownedBtn.dataset.toggleOwned);
        return;
      }
      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        toggleGarageWishlist(wishBtn.dataset.toggleWish);
        return;
      }
      const remBtn = e.target.closest('[data-garage-remove]');
      if (remBtn) {
        const id = remBtn.dataset.garageRemove;
        if (remBtn.dataset.garageList === 'owned') toggleGarageOwned(id);
        else toggleGarageWishlist(id);
        return;
      }
      const heroNavBtn = e.target.closest('[data-hero-nav]');
      if (heroNavBtn) {
        heroShowcaseIdx += Number(heroNavBtn.dataset.heroNav) || 1;
        renderHeroFeaturedCard();
        return;
      }
      const heroChapterBtn = e.target.closest('[data-hero-chapter]');
      if (heroChapterBtn) {
        heroChapter = heroChapterBtn.dataset.heroChapter || 'overview';
        renderHeroFeaturedCard();
        return;
      }
      const heroJumpBtn = e.target.closest('[data-hero-jump]');
      if (heroJumpBtn) {
        heroShowcaseIdx = Number(heroJumpBtn.dataset.heroJump) || 0;
        heroChapter = 'overview';
        renderHeroFeaturedCard();
        return;
      }
      if (e.target.closest('[data-flip-inspector]')) {
        flipInspectorCard();
        return;
      }
      const compareBtn = e.target.closest('[data-compare-car]');
      if (compareBtn) {
        openCompareModal(compareBtn.dataset.compareCar);
        return;
      }
      const raceBtn = e.target.closest('[data-race-car]');
      if (raceBtn) {
        closeInspector();
        closeCompareModal();
        TrackRush.selectCar(raceBtn.dataset.raceCar, true);
        return;
      }
      if (e.target.closest('#btn-quiz-start') || e.target.closest('#btn-quiz-restart')) {
        startQuiz();
        return;
      }
      const quizOpt = e.target.closest('[data-quiz-opt]');
      if (quizOpt) {
        answerQuiz(Number(quizOpt.dataset.quizOpt));
        return;
      }
      if (e.target.closest('#btn-quiz-next')) {
        nextQuizQuestion();
        return;
      }
      if (e.target.closest('#btn-quiz-to-track')) {
        switchArcadeMode('track-rush');
      }
    });

    // Global keyboard handler
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#compare-backdrop') && !$('#compare-backdrop').hidden) {
          closeCompareModal();
          return;
        }
        if (!$('#inspector-backdrop').hidden) {
          closeInspector();
          return;
        }
        if ($('#garage-drawer').classList.contains('is-open')) {
          closeGarageDrawer();
          return;
        }
        if (TrackRush.isPlaying()) {
          TrackRush.pauseToggle();
          return;
        }
        if (TrackRush.isMaximized()) {
          TrackRush.toggleMaximize();
          return;
        }
      }

      if (!$('#inspector-backdrop').hidden && e.key.toLowerCase() === 'f') {
        flipInspectorCard();
        return;
      }

      // Track Rush controls only when actively playing or focused on canvas
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key.toLowerCase() === 'm' && state.arcadeMode === 'track-rush' && $('#inspector-backdrop').hidden && (!$('#compare-backdrop') || $('#compare-backdrop').hidden)) {
        e.preventDefault();
        TrackRush.toggleMaximize();
        return;
      }
      if (TrackRush.isPlaying()) {
        if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
          e.preventDefault();
          TrackRush.steer(-1);
        } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
          e.preventDefault();
          TrackRush.steer(1);
        } else if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
          e.preventDefault();
          TrackRush.jump();
        } else if (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'x' || e.key === 'Shift') {
          e.preventDefault();
          TrackRush.shoot();
        } else if (e.key === ' ') {
          e.preventDefault();
          TrackRush.activateBoost();
        } else if (e.key.toLowerCase() === 'p') {
          TrackRush.pauseToggle();
        }
      }
    });

    // Auto-pause game when tab loses visibility
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) TrackRush.pauseIfPlaying();
    });
  }

  /* -------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------- */
  async function boot() {
    try {
      await loadCatalogData();
      hydrateState();
      populateFilterControls();
      renderHeroMetrics();
      renderHeroFeaturedCard();
      renderLinesGuide();
      renderCatalog();
      renderTimeline();
      renderMarketCharts();
      renderGlossary();
      updateGarageBadge();
      renderGarageDrawer();
      renderQuiz();
      TrackRush.init();
      bindEvents();
    } catch (err) {
      console.error('Boot error:', err);
      const main = $('#main-content');
      if (main) {
        main.innerHTML = `<div class="container" style="padding:80px 20px;text-align:center;">
          <h1>Unable to load catalog</h1>
          <p>${esc(err.message)}</p>
        </div>`;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
