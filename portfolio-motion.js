/* ============================================================================
   Portfolio-Inspired Design & Motion Engine
   Vanilla JS ports inspired by anuragmohantybyteiq-dev/anurag-portfolio:
   - 4-Accent Live Theme Switcher (Vermilion, Cobalt, Emerald, Amber)
   - SignalField Ambient Canvas (dot grid, wing shards, chromatic bursts)
   - BlurText Hero Heading Reveal + ShinyText Eyebrow Sweep + CountUp Metrics
   - SpotlightCard Pointer Glow + GlareHover Diagonal Sheen + Magnet Spring CTAs
   - Scroll-Triggered Staggered Reveals + Active Section Underline Spy
   All animations gracefully respect prefers-reduced-motion and coarse pointers.
   ============================================================================ */
(function () {
  'use strict';

  const ACCENT_KEY = 'hw-accent-theme';
  const ACCENTS = [
    { id: 'vermilion', label: 'Vermilion', swatch: '#FF6B2B' },
    { id: 'cobalt', label: 'Cobalt', swatch: '#2563EB' },
    { id: 'emerald', label: 'Emerald', swatch: '#059669' },
    { id: 'amber', label: 'Amber', swatch: '#D97706' },
  ];

  const isReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = () =>
    window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  function parseHexToRgb(hex) {
    const clean = (hex || '').trim().replace('#', '');
    if (clean.length === 3) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16),
      ];
    }
    if (clean.length === 6) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16),
      ];
    }
    return [255, 107, 43];
  }

  function getGlitchPalette(accentHex) {
    const lower = (accentHex || '').trim().toLowerCase();
    if (lower === '#2563eb' || lower === '#3b82f6') {
      return { echo: [255, 42, 75], contrast: [56, 189, 248] };
    }
    if (lower === '#059669' || lower === '#10b981') {
      return { echo: [34, 211, 238], contrast: [251, 191, 36] };
    }
    if (lower === '#d97706' || lower === '#f59e0b') {
      return { echo: [14, 165, 233], contrast: [251, 113, 133] };
    }
    return { echo: [0, 229, 255], contrast: [255, 36, 78] };
  }

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  /* -------------------------------------------------------------------------
     1. 4-Accent Live Theme Switcher (Vermilion / Cobalt / Emerald / Amber)
     ------------------------------------------------------------------------- */
  function initAccentSwitcher() {
    const toggle = document.getElementById('accent-toggle');
    const popover = document.getElementById('accent-popover');
    const dot = document.getElementById('accent-swatch-dot');
    if (!toggle || !popover) return;

    function applyAccent(id, persist) {
      const match = ACCENTS.find((a) => a.id === id) || ACCENTS[0];
      document.documentElement.setAttribute('data-accent', match.id);
      if (dot) dot.style.backgroundColor = match.swatch;
      toggle.setAttribute('aria-label', `Change accent theme (current: ${match.label})`);

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', match.swatch);

      popover.querySelectorAll('[data-accent-option]').forEach((btn) => {
        const selected = btn.dataset.accentOption === match.id;
        btn.setAttribute('aria-checked', String(selected));
        btn.classList.toggle('is-selected', selected);
        const tag = btn.querySelector('.accent-on-tag');
        if (tag) tag.hidden = !selected;
      });

      if (persist) {
        try {
          localStorage.setItem(ACCENT_KEY, match.id);
        } catch {
          // ignore storage restrictions
        }
        window.dispatchEvent(new CustomEvent('hub:dimension-shift'));
      }
    }

    function setOpen(open) {
      popover.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(popover.hidden);
    });

    popover.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-accent-option]');
      if (!opt) return;
      applyAccent(opt.dataset.accentOption, true);
      setOpen(false);
    });

    document.addEventListener('mousedown', (e) => {
      if (!popover.hidden && !popover.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    let stored = 'vermilion';
    try {
      const saved = localStorage.getItem(ACCENT_KEY);
      if (ACCENTS.some((a) => a.id === saved)) stored = saved;
    } catch {
      // ignore
    }
    applyAccent(stored, false);
  }

  /* -------------------------------------------------------------------------
     2. SignalField Ambient Canvas (dot grid, outer-wing shards, glitch bursts)
     ------------------------------------------------------------------------- */
  function initSignalField() {
    const canvas = document.getElementById('signal-field');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = isReducedMotion();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let nextAutoBurstAt = 0;
    let accentRgb = [255, 107, 43];
    let echoRgb = [0, 229, 255];
    let contrastRgb = [255, 36, 78];
    let isDark = false;
    let ambientTris = [];
    let activeBursts = [];

    function syncTheme() {
      const root = document.documentElement;
      isDark = root.getAttribute('data-theme') === 'dark';
      const hex = (getComputedStyle(root).getPropertyValue('--theme-accent') || '#FF6B2B').trim();
      accentRgb = parseHexToRgb(hex);
      const pal = getGlitchPalette(hex);
      echoRgb = pal.echo;
      contrastRgb = pal.contrast;
    }

    function traceTriangle(size, stretch) {
      const a0 = -Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * size * stretch, Math.sin(a0) * size);
      ctx.lineTo(Math.cos(a0 + (Math.PI * 2) / 3) * size, Math.sin(a0 + (Math.PI * 2) / 3) * size);
      ctx.lineTo(Math.cos(a0 + (Math.PI * 4) / 3) * size, Math.sin(a0 + (Math.PI * 4) / 3) * size);
      ctx.closePath();
    }

    function drawHalftone(size, color) {
      const step = 6.5;
      const r = Math.max(0.9, size * 0.024);
      ctx.fillStyle = color;
      const bound = size * 1.25;
      for (let y = -bound; y <= bound; y += step) {
        const offset = ((Math.round(y / step) & 1) * step) / 2;
        for (let x = -bound; x <= bound; x += step) {
          ctx.beginPath();
          ctx.arc(x + offset, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function buildAmbient() {
      const count = width < 640 ? 6 : 12;
      const styles = ['wire', 'nested', 'halftone'];
      ambientTris = Array.from({ length: count }, (_, i) => {
        const wing = i % 2 === 0 ? -1 : 1;
        const x = wing === -1
          ? (0.02 + Math.random() * 0.14) * width
          : (0.84 + Math.random() * 0.14) * width;
        const y = ((i + 0.4 + Math.random() * 0.5) / count) * height;
        return {
          x,
          y,
          size: width < 640 ? 12 + Math.random() * 14 : 18 + Math.random() * 28,
          angle: Math.random() * Math.PI * 2,
          stretch: 1.15 + Math.random() * 0.55,
          style: styles[i % styles.length],
          alpha: width < 640 ? 0.11 : 0.16,
        };
      });
    }

    function pickEdgeOrigin() {
      const leftSide = Math.random() < 0.5;
      const x = leftSide
        ? width * (0.04 + Math.random() * 0.13)
        : width * (0.83 + Math.random() * 0.13);
      const y = height * (0.14 + Math.random() * 0.72);
      return [x, y];
    }

    function spawnBurst(cx, cy, intensity = 1) {
      const now = performance.now();
      const shardCount = Math.round((width < 640 ? 6 : 11) * intensity);
      const styles = ['solid', 'solid', 'halftone', 'wire', 'nested'];
      const roles = ['accent', 'echo', 'contrast', 'white'];
      const shards = Array.from({ length: shardCount }, (_, i) => {
        const spread = (width < 640 ? 52 : 102) * intensity;
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.pow(Math.random(), 0.72) * spread;
        return {
          ox: Math.cos(angle) * dist,
          oy: Math.sin(angle) * dist * 0.8,
          size: (width < 640 ? 9 : 12) + Math.random() * (width < 640 ? 18 : 30),
          angle: Math.random() * Math.PI * 2,
          stretch: 1.2 + Math.random() * 0.85,
          style: styles[Math.floor(Math.random() * styles.length)],
          colorRole: roles[i % roles.length === 3 && Math.random() > 0.45 ? 0 : i % roles.length],
          sliceOffsetX: (Math.random() - 0.5) * 32,
          stepSeed: i * 17.3 + Math.random() * 100,
        };
      });
      const sliceCount = Math.round((width < 640 ? 3 : 5) * intensity);
      const sliceRoles = ['accent', 'echo', 'contrast'];
      const slices = Array.from({ length: sliceCount }, (_, i) => ({
        oy: (Math.random() - 0.5) * (width < 640 ? 75 : 120),
        w: (width < 640 ? 52 : 85) + Math.random() * (width < 640 ? 65 : 140),
        h: 2 + Math.random() * 4.5,
        offsetX: (Math.random() - 0.5) * 58,
        colorRole: sliceRoles[i % sliceRoles.length],
      }));
      if (activeBursts.length >= 3) activeBursts.shift();
      activeBursts.push({
        cx,
        cy,
        startTime: now,
        duration: 320 + Math.random() * 150,
        shards,
        slices,
        frameRateMs: 58,
      });
    }

    function rgbForRole(role) {
      if (role === 'echo') return echoRgb;
      if (role === 'contrast') return contrastRgb;
      if (role === 'white') return isDark ? [244, 244, 245] : [24, 24, 27];
      return accentRgb;
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildAmbient();
    }

    function drawDotGrid() {
      const grid = 46;
      const alpha = isDark ? 0.11 : 0.13;
      ctx.fillStyle = isDark ? `rgba(161,161,170,${alpha})` : `rgba(113,113,122,${alpha})`;
      for (let y = grid * 0.5; y < height; y += grid) {
        for (let x = grid * 0.5; x < width; x += grid) {
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
    }

    function drawAmbientTris() {
      const mult = isDark ? 1.12 : 0.85;
      for (const t of ambientTris) {
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.angle);
        const a = t.alpha * mult;

        ctx.save();
        ctx.translate(2.5, -1.5);
        traceTriangle(t.size, t.stretch);
        ctx.strokeStyle = `rgba(${echoRgb[0]},${echoRgb[1]},${echoRgb[2]},${a * 0.52})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        traceTriangle(t.size, t.stretch);
        if (t.style === 'halftone') {
          ctx.save();
          ctx.clip();
          drawHalftone(t.size, `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},${a * 0.8})`);
          ctx.restore();
          traceTriangle(t.size, t.stretch);
        }
        ctx.strokeStyle = `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},${a})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        if (t.style === 'nested') {
          traceTriangle(t.size * 0.54, t.stretch);
          ctx.strokeStyle = `rgba(${contrastRgb[0]},${contrastRgb[1]},${contrastRgb[2]},${a * 0.68})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    function drawBurst(b, now) {
      const elapsed = now - b.startTime;
      const progress = Math.min(1, elapsed / b.duration);
      const step = Math.floor(elapsed / b.frameRateMs);
      const envelope = progress < 0.75 ? 1 : 1 - (progress - 0.75) / 0.25;
      const flicker = hash(step * 13.7 + b.cx) > 0.16 ? 1 : 0.45;
      const masterAlpha = envelope * flicker * (isDark ? 0.75 : 0.48);

      for (let i = 0; i < b.slices.length; i++) {
        const s = b.slices[i];
        if (hash(step * 7.3 + i * 19.1) <= 0.24) continue;
        const jx = (hash(step * 3.1 + i * 11.7) - 0.5) * 40;
        const jy = (hash(step * 5.9 + i * 2.3) - 0.5) * 12;
        const [r, g, bl] = rgbForRole(s.colorRole);
        ctx.fillStyle = `rgba(${r},${g},${bl},${masterAlpha * 0.5})`;
        ctx.fillRect(b.cx + s.offsetX + jx - s.w * 0.5, b.cy + s.oy + jy, s.w, s.h);
      }

      for (let i = 0; i < b.shards.length; i++) {
        const sh = b.shards[i];
        if (hash(step * 11.3 + sh.stepSeed) <= 0.2) continue;
        const snapX = (hash(step * 4.7 + sh.stepSeed) - 0.5) * 20 + sh.sliceOffsetX * progress;
        const snapY = (hash(step * 8.3 + sh.stepSeed) - 0.5) * 16;
        const snapRot = (hash(step * 2.9 + sh.stepSeed) - 0.5) * 0.4;
        const snapScale = 0.8 + hash(step * 6.1 + sh.stepSeed) * 0.42;
        const [r, g, bl] = rgbForRole(sh.colorRole);

        ctx.save();
        ctx.translate(b.cx + sh.ox + snapX, b.cy + sh.oy + snapY);
        ctx.rotate(sh.angle + snapRot);
        ctx.scale(snapScale, snapScale);

        const echoCol = sh.colorRole === 'echo' ? contrastRgb : echoRgb;
        ctx.save();
        ctx.translate(4.5 * (step % 2 === 0 ? 1 : -1), -2);
        traceTriangle(sh.size, sh.stretch);
        ctx.strokeStyle = `rgba(${echoCol[0]},${echoCol[1]},${echoCol[2]},${masterAlpha * 0.65})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        traceTriangle(sh.size, sh.stretch);
        if (sh.style === 'solid') {
          ctx.fillStyle = `rgba(${r},${g},${bl},${masterAlpha * 0.62})`;
          ctx.fill();
        } else if (sh.style === 'halftone') {
          ctx.save();
          ctx.clip();
          drawHalftone(sh.size, `rgba(${r},${g},${bl},${masterAlpha * 0.82})`);
          ctx.restore();
          traceTriangle(sh.size, sh.stretch);
          ctx.strokeStyle = `rgba(${r},${g},${bl},${masterAlpha * 0.85})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else if (sh.style === 'nested') {
          ctx.strokeStyle = `rgba(${r},${g},${bl},${masterAlpha * 0.85})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          traceTriangle(sh.size * 0.5, sh.stretch);
          ctx.fillStyle = `rgba(${echoCol[0]},${echoCol[1]},${echoCol[2]},${masterAlpha * 0.65})`;
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(${r},${g},${bl},${masterAlpha * 0.88})`;
          ctx.lineWidth = 1.7;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    function render(now) {
      ctx.clearRect(0, 0, width, height);
      drawDotGrid();
      drawAmbientTris();
      if (!reducedMotion) {
        if (now >= nextAutoBurstAt) {
          const [x, y] = pickEdgeOrigin();
          spawnBurst(x, y, 0.88 + Math.random() * 0.22);
          if (Math.random() < 0.32) {
            spawnBurst(width - x, Math.min(height * 0.86, Math.max(height * 0.14, y + (Math.random() - 0.5) * 140)), 0.7);
          }
          nextAutoBurstAt = now + 3200 + Math.random() * 2400;
        }
        activeBursts = activeBursts.filter((b) => now - b.startTime < b.duration);
        for (const b of activeBursts) drawBurst(b, now);
      }
    }

    function tick(now) {
      if (document.hidden) return;
      render(now);
      rafId = window.requestAnimationFrame(tick);
    }

    function triggerDimensionShift() {
      syncTheme();
      if (reducedMotion) {
        render(0);
        return;
      }
      const [x1, y1] = pickEdgeOrigin();
      spawnBurst(x1, y1, 1.0);
      spawnBurst(width - x1, height * 0.35 + Math.random() * height * 0.3, 0.78);
    }

    const observer = new MutationObserver(triggerDimensionShift);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-accent'],
    });

    window.addEventListener('hub:dimension-shift', triggerDimensionShift);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointerdown', (e) => {
      if (reducedMotion) return;
      if (e.target.closest('a, button, input, select, textarea, canvas, [role="dialog"]')) return;
      spawnBurst(e.clientX, e.clientY, 0.75);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (reducedMotion) return;
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        syncTheme();
        nextAutoBurstAt = performance.now() + 1000;
        rafId = window.requestAnimationFrame(tick);
      }
    });

    syncTheme();
    resize();
    render(performance.now());

    if (!reducedMotion) {
      const [ix, iy] = pickEdgeOrigin();
      spawnBurst(ix, iy, 0.9);
      nextAutoBurstAt = performance.now() + 2600;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  /* -------------------------------------------------------------------------
     3. BlurText Hero Reveal
     ------------------------------------------------------------------------- */
  function initBlurText() {
    if (isReducedMotion()) return;
    document.querySelectorAll('.blur-text-target').forEach((line, lineIdx) => {
      const raw = (line.textContent || '').trim();
      if (!raw) return;
      const words = raw.split(/\s+/);
      line.setAttribute('aria-label', raw);
      line.textContent = '';
      words.forEach((word, i) => {
        const span = document.createElement('span');
        span.className = 'blur-word';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = word;
        span.style.animationDelay = `${(lineIdx * 160 + i * 55)}ms`;
        line.appendChild(span);
        if (i < words.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });
  }

  /* -------------------------------------------------------------------------
     4. ShinyText Periodic Metallic Sweep
     ------------------------------------------------------------------------- */
  function initShinyText() {
    const els = document.querySelectorAll('.shiny-text');
    if (!els.length || isReducedMotion()) return;

    els.forEach((el) => {
      let rafId = null;
      let timer = null;
      const sweepMs = 3400;
      const pauseMs = 3800;

      function setPos(p) {
        el.style.backgroundPosition = `${(100 - Math.max(0, Math.min(1, p)) * 100).toFixed(2)}% 50%`;
      }

      function runSweep() {
        if (document.hidden) return;
        const start = performance.now();
        function frame(now) {
          const t = Math.min(1, (now - start) / sweepMs);
          setPos(0.5 - Math.cos(t * Math.PI) / 2);
          if (t < 1) {
            rafId = requestAnimationFrame(frame);
          } else {
            rafId = null;
            setPos(0);
            timer = window.setTimeout(runSweep, pauseMs);
          }
        }
        rafId = requestAnimationFrame(frame);
      }

      setPos(0);
      timer = window.setTimeout(runSweep, 900);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (rafId) cancelAnimationFrame(rafId);
          if (timer) clearTimeout(timer);
        } else if (!rafId) {
          timer = window.setTimeout(runSweep, 600);
        }
      });
    });
  }

  /* -------------------------------------------------------------------------
     5. CountUp Hero Metrics
     ------------------------------------------------------------------------- */
  function initCountUp() {
    if (isReducedMotion()) return;
    const targets = [
      document.getElementById('metric-castings'),
      document.getElementById('metric-lines'),
      document.getElementById('metric-rare'),
    ].filter(Boolean);

    targets.forEach((el) => {
      const targetNum = parseInt((el.textContent || '').replace(/[^\d]/g, ''), 10);
      if (!Number.isFinite(targetNum) || targetNum <= 0) return;
      const duration = 950;
      const start = performance.now();
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(targetNum * eased));
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = String(targetNum);
      }
      requestAnimationFrame(step);
    });
  }

  /* -------------------------------------------------------------------------
     6. Magnet Spring Physics for Primary CTAs
     ------------------------------------------------------------------------- */
  function initMagnetButtons() {
    if (isReducedMotion() || isCoarsePointer()) return;
    document.querySelectorAll('.magnet-btn').forEach((el) => {
      let rafId = null;
      let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0;
      let last = performance.now();
      const stiffness = 180, damping = 18, mass = 0.6, maxOffset = 6, pad = 28;

      function tick(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        vx += ((-stiffness * (x - tx) - damping * vx) / mass) * dt;
        vy += ((-stiffness * (y - ty) - damping * vy) / mass) * dt;
        x += vx * dt;
        y += vy * dt;
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        if (Math.abs(x - tx) > 0.05 || Math.abs(y - ty) > 0.05 || Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) {
          rafId = requestAnimationFrame(tick);
        } else {
          x = tx; y = ty;
          el.style.transform = tx === 0 && ty === 0 ? '' : `translate3d(${tx}px, ${ty}px, 0)`;
          rafId = null;
        }
      }

      window.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        if (Math.abs(dx) <= r.width / 2 + pad && Math.abs(dy) <= r.height / 2 + pad) {
          tx = Math.max(-maxOffset, Math.min(maxOffset, dx / 3));
          ty = Math.max(-maxOffset, Math.min(maxOffset, dy / 3));
          if (!rafId) {
            last = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        } else if (tx !== 0 || ty !== 0) {
          tx = 0; ty = 0;
          if (!rafId) {
            last = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        }
      }, { passive: true });
    });
  }

  /* -------------------------------------------------------------------------
     7. SpotlightCard Pointer Radial Glow (Delegated for dynamic cards)
     ------------------------------------------------------------------------- */
  function initSpotlightCards() {
    if (isReducedMotion() || isCoarsePointer()) return;
    const selector = '.blister-card, .line-card, .chart-card, .market-kpi-card, .glossary-card';

    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest(selector);
      if (!card || card.closest('.flip-scene')) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      card.classList.add('is-spot-active');
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest(selector);
      if (card && !card.contains(e.relatedTarget)) {
        card.classList.remove('is-spot-active');
      }
    }, { passive: true });
  }

  /* -------------------------------------------------------------------------
     8. Frosted Sticky Header + Active Section Underline Spy + Scroll Reveals
     ------------------------------------------------------------------------- */
  function initHeaderAndSpy() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (typeof IntersectionObserver !== 'undefined' && sections.length) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('on', link.getAttribute('href') === `#${id}`);
          });
        });
      }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll('.section-header, .lines-notes-grid, .pit-board-strip, .market-kpi-grid, .market-charts-grid, .market-table-card, .arcade-shell, .timeline-track-rail, .timeline-panel');
    targets.forEach((el, idx) => {
      el.classList.add('reveal');
      if (idx % 3 === 1) el.classList.add('d1');
      if (idx % 3 === 2) el.classList.add('d2');
    });

    if (isReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach((el) => observer.observe(el));
  }

  function bootMotion() {
    initAccentSwitcher();
    initSignalField();
    initBlurText();
    initShinyText();
    initCountUp();
    initMagnetButtons();
    initSpotlightCards();
    initHeaderAndSpy();
    initScrollReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMotion);
  } else {
    bootMotion();
  }
})();
