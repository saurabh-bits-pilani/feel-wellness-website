# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**NOCTURNE** — A luxury spa/wellness landing page for a North East Indian heritage ritual spa. Pure static site (HTML + CSS + JS, no build step, no framework).

## Running the Project

Open `index.html` in a browser, or serve with any static file server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

No install step required.

## File Structure

```
Feel-wellness-website/
├── index.html        # Single-page site, all sections
├── css/
│   └── styles.css    # All custom styles (animations, cursor, reveal)
└── js/
    └── main.js       # All runtime behavior
```

## Design System

All design tokens are defined in the Tailwind config block inside `index.html` (`#tailwind-config` script tag). Do not add a `tailwind.config.js` file — the CDN config is the single source of truth.

**Color palette** (Material Design 3 dark scheme, gold primary):
- `primary` / `#e6c364` — gold, used for accents, active states, CTAs
- `primary-container` / `#c9a84c` — gold-dim, used for gradients
- `surface` / `#131313` — main background
- `surface-container-lowest` / `#0e0e0e` — deepest background
- `on-surface-variant` / `#d0c5b2` — muted body text
- `outline-variant` / `#4d4637` — dividers, borders

**Typography:**
- Headlines / display: `Noto Serif` (`font-serif` / `font-headline`)
- Body / UI: `Manrope` (`font-body` / `font-label`)
- `font-size` for nav labels and eyebrows: `0.7rem`, `tracking-[0.12–0.3rem]`, `uppercase`

**Geometry:** Zero border-radius everywhere. `full` (9999px) exists only for pill shapes if ever needed.

## CSS Architecture (`css/styles.css`)

- **Scroll reveal** — add `data-reveal` (default: fade+up), `data-reveal="left"`, `data-reveal="right"`, or `data-reveal="scale"` to any element. Add `data-delay="N"` (100–600, ms) for stagger.
- **`divider-gold`** — a `<div class="divider-gold">` animates its width to full when `is-visible` is added via IntersectionObserver.
- **Cursor** — `.cursor > .cursor__ring + .cursor__dot`. Hidden on mobile via media query. Blend mode: `difference`.
- **Loading screen** — `.loader` must exist in the DOM. JS adds `is-done` after 1.8 s, triggering fade-out animation.
- **Marquee** — `.marquee-track` children must be duplicated (2×) in markup for seamless loop.

## JS Architecture (`js/main.js`)

All functions are pure, self-contained, and initialized from a single `DOMContentLoaded` listener. No external dependencies.

| Function | Purpose |
|---|---|
| `initLoader()` | Removes loading screen, triggers hero reveal class |
| `initCursor()` | Tracks mouse with rAF lag on ring, adds hover/click states |
| `initScrollProgress()` | Updates `scaleX` on `.scroll-progress` bar |
| `initNavScroll()` | Adds `.is-scrolled` to `.nav` after 60px scroll |
| `initHeroParallax()` | Shifts `.hero` `background-position-y` on scroll |
| `initScrollReveal()` | IntersectionObserver adds `.is-visible` to `[data-reveal]` and `.divider-gold` |
| `initCounters()` | Animates `[data-count]` from 0 to value with easeOut cubic |
| `initMobileMenu()` | Toggles `.is-open` on `.mobile-menu` and `.mobile-menu-overlay` |
| `initAccessibility()` | Skips all animations when `prefers-reduced-motion: reduce` |

## Stat Counter Usage

```html
<span data-count="98" data-suffix="%">0%</span>
```

The element's text content is overwritten by the counter animation. The initial text (`0%`) is the no-JS fallback.

## Section IDs (for anchor navigation)

- `#top` — hero
- `#treatments` — services grid
- `#sanctuary` — philosophy / about
- `#rituals` — testimonials
- `#gallery` — image strip
- `#membership` — membership CTA

## Key Conventions

- **Immutability in JS:** State is never mutated in place; classes are toggled on DOM elements.
- **No inline JS:** All behavior lives in `js/main.js`.
- **No hardcoded pixel values in HTML:** Use Tailwind utilities or CSS custom properties.
- **`loading="lazy"`** on all images below the fold.
- **`aria-hidden="true"`** on all decorative elements (cursor, grain, quote marks, rule lines).
- **`data-alt` attributes** in original design are unused — actual `alt` text is written directly on `<img>` tags.
