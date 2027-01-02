/* ============================================================================
   Showroom Theme, Header & Subtle Scroll Controller
   - Heritage Motorsport 4-Accent Switcher (Carmine, Racing Blue, Racing Green, Ochre)
   - Transparent-to-Frosted Floating Header & Active Section Spy
   - Subtle GPU-only Parallax Fade on Hero Backdrop Title + Section Reveals
   - Fully respects prefers-reduced-motion
   ============================================================================ */
(function () {
  'use strict';

  const ACCENT_KEY = 'hw-accent-theme';
  const ACCENTS = [
    { id: 'vermilion', label: 'Signal Carmine', swatch: '#D93838' },
    { id: 'cobalt', label: 'Racing Blue', swatch: '#5B9BF0' },
    { id: 'emerald', label: 'Racing Green', swatch: '#4AB586' },
    { id: 'amber', label: 'Carrera Ochre', swatch: '#E0A443' },
  ];

  const isReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initAccentSwitcher() {
    const toggle = document.getElementById('accent-toggle');
    const popover = document.getElementById('accent-popover');
    const dot = document.getElementById('accent-swatch-dot');
    if (!toggle || !popover) return;

    function applyAccent(id, persist) {
      const match = ACCENTS.find((a) => a.id === id) || ACCENTS[0];
      document.documentElement.setAttribute('data-accent', match.id);
      if (dot) dot.style.backgroundColor = match.swatch;
      toggle.setAttribute('aria-label', `Change accent color (current: ${match.label})`);

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', '#08090B');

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

  function initHeaderAndSpy() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (!isReducedMotion()) {
        const backdrop = document.querySelector('.showroom-backdrop-type');
        if (backdrop && y < window.innerHeight * 1.1) {
          const shift = Math.min(54, y * 0.14);
          const fade = Math.max(0.25, 1 - y / 760);
          backdrop.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
          backdrop.style.opacity = fade.toFixed(3);
        }
      }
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
      }, { rootMargin: '-28% 0px -58% 0px', threshold: 0.01 });
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function initSubtleReveals() {
    const targets = document.querySelectorAll(
      '.section-header, .timeline-detail-card, .kpi-strip, .charts-grid, .arcade-panel'
    );
    if (!targets.length) return;

    if (isReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }

    targets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    targets.forEach((el) => observer.observe(el));
  }

  function boot() {
    initAccentSwitcher();
    initHeaderAndSpy();
    initSubtleReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
