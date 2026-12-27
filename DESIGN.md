# Portfolio Design System

Reference document for future design iterations, refactors, or agent-assisted work on this codebase.

**Last updated:** August 2026  
**Stack:** Next.js 16 (App Router) · React 19 · SCSS Modules · No animation libraries

---

## Design Direction

**Warm editorial minimalism** — a single-page scroll portfolio that reads like a print editorial piece translated to the web. The aesthetic is content-first: serif typography, stone-beige neutrals, a single brown accent, and restrained motion that clarifies narrative rather than decorating.

The site previously used a dark theme with neon-lime accent and heavy borders/cards. It was refactored to the current light editorial direction: borderless layout, flat surfaces, accent used functionally (links, CTAs, active states), and atmospheric depth via gradients, grain, and section rhythm instead of card chrome.

### Design principles (when extending)

1. **One confident move per area** — avoid piling gradients, shadows, and borders.
2. **Motion with purpose** — animate to guide attention or show progression; respect `prefers-reduced-motion`.
3. **Sticky reveals** — once an entrance animation completes, it must not reset when the user scrolls away.
4. **Tokens first** — use `_variables.scss`; do not hardcode colors or spacing in components.
5. **No animation libraries** — pure CSS + IntersectionObserver hooks only.

---

## Color Palette

All tokens live in [`src/styles/_variables.scss`](src/styles/_variables.scss).

| Token | Value | Usage |
|-------|-------|-------|
| `$color-bg` | `#e8e4dc` | Base page background (stone) |
| `$color-bg-gradient-top` | `#ede9e1` | Body gradient start |
| `$color-bg-gradient-bottom` | `#e3dfd7` | Body gradient end |
| `$color-bg-elevated` | `#f3f0eb` | Alternating section surfaces (Experience, Projects) |
| `$color-surface` | `#eeeae3` | Contact form panel |
| `$color-border` | `#d9d4cb` | Form underlines, structural lines |
| `$color-border-subtle` | `#e3ded6` | Grid accents, timeline rail |
| `$color-text` | `#1c1b18` | Primary text |
| `$color-text-muted` | `#6b6661` | Body copy, labels |
| `$color-text-faint` | `#9c9893` | Eyebrows, metadata, index numbers |
| `$color-accent` | `#7a5c3e` | Links, CTAs, active nav, timeline markers |
| `$color-accent-dim` | `rgba(122, 92, 62, 0.1)` | Selection highlight, portrait placeholder |
| `$color-accent-hover` | `#956f4a` | Hover on accent elements |
| `$color-on-accent` | `#ffffff` | Text on solid accent buttons |

**Do not use:** saturated purple/blue mesh gradients, neon accents, heavy box-shadows, or bordered card grids — these clash with the warm editorial palette.

---

## Typography

Fonts loaded in [`src/app/layout.tsx`](src/app/layout.tsx) via `next/font/google`:

| Role | Font | CSS variable | Weight | Used for |
|------|------|--------------|--------|----------|
| Display | Instrument Serif | `--font-instrument-serif` | 400 | Names, section titles, project names, mobile nav links |
| Body | Literata | `--font-literata` | 400, 500 | Paragraphs, form inputs |
| Mono | JetBrains Mono | `--font-jetbrains-mono` | 400, 500 | Labels, nav, dates, CTAs, metadata |

### Type scale

| Token | Size | Typical use |
|-------|------|-------------|
| `$font-size-xs` | 0.75rem | Mono labels, tech tags, footer |
| `$font-size-sm` | 0.875rem | Nav links, timeline dates, CTAs |
| `$font-size-base` | 1rem | Body default |
| `$font-size-lg` | 1.125rem | Hero bio, contact lead |
| `$font-size-xl` | 1.25rem | Timeline titles |
| `$font-size-2xl` | 1.5rem | Project names |
| `$font-size-3xl` | 2rem | Mobile nav links |
| `$font-size-4xl` | 2.75rem | Section headings (upper bound) |
| `$font-size-5xl` | `clamp(2.5rem, 6vw, 4.5rem)` | Hero name |

### Hierarchy pattern (repeat everywhere)

```
mono uppercase label  →  serif heading  →  muted body
```

Example: `"02 — Experience"` → `"What I've built"` → timeline description.

The `@mixin mono-label` in [`src/styles/_mixins.scss`](src/styles/_mixins.scss) standardizes eyebrow/label styling.

---

## Spacing & Layout

| Token | Value |
|-------|-------|
| `$max-width` | `72rem` (1152px) |
| `$header-height` | `4rem` |
| `$mobile-nav-height` | `3.25rem` |
| `$section-padding-y` | `clamp(4rem, 10vw, 6rem)` |
| `$mobile-nav-bottom-space` | dock height + float gap + safe-area |

### Breakpoints (`@mixin respond-to`)

| Name | Min-width |
|------|-----------|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

Mobile-first: base styles target mobile; `md+` shows desktop header nav, `lg+` enables hero two-column grid.

### Z-index stack

| Token | Value | Element |
|-------|-------|---------|
| `$z-header` | 100 | Fixed header, floating dock |
| `$z-overlay` | 200 | (reserved) |
| `$z-menu` | 250 | Mobile menu overlay (portaled to body) |
| `$z-menu + 1` | 251 | Header bar when menu open |
| `$z-skip` | 300 | Skip link |

---

## Page Structure

Single-page app in [`src/app/page.tsx`](src/app/page.tsx):

```
ScrollProgress (fixed left edge)
Skip link
Header (fixed)
main
  Hero          #bio
  Experience    #experience
  Employment    #work
  ProjectList   #projects
  Contact       #contact
Footer
  MobileSectionNav (fixed floating dock, mobile only)
  Copyright + back to top
```

Content sourced from [`src/data/portfolio.ts`](src/data/portfolio.ts). Types in [`src/types/portfolio.ts`](src/types/portfolio.ts).

Navigation config (shared): [`src/constants/navigation.ts`](src/constants/navigation.ts)

---

## Section-by-Section Design

### Hero (`#bio`)

**Story:** Identity and presence — who you are, available now.

| Element | Treatment |
|---------|-----------|
| Background | Radial accent wash, dot-matrix fade, grid accent behind portrait column, drifting mesh blobs |
| Name | Staggered word reveal animation on first view |
| Location dot | Soft pulse loop (`◎` marker) |
| Portrait | 4:5 aspect, slight desaturation, accent halo + box-shadow |
| CTAs | Solid accent primary + underlined secondary link |

**Files:** `src/components/Hero/`, `src/components/BackgroundAmbience/`

### Experience (`#experience`)

**Story:** Growth and achievements over time.

| Element | Treatment |
|---------|-----------|
| Surface | `$color-bg-elevated` |
| Heading | Watermark number `"02"` behind title |
| Timeline | `variant="experience"` — content slides from right, line draws down, marker pulses when active, highlight bullets cascade in |

**Files:** `src/components/Experience/`, `src/components/Timeline/`

### Employment (`#work`)

**Story:** Career milestones and roles.

| Element | Treatment |
|---------|-----------|
| Surface | Base gradient (not elevated) |
| Heading | Watermark `"03"` |
| Timeline | `variant="employment"` — content slides from left, role subtitle gets underline draw-on-reveal |

### Projects (`#projects`)

**Story:** Proof of work — draw eye to clickable items.

| Element | Treatment |
|---------|-----------|
| Surface | Elevated + subtle accent wash |
| Heading | Watermark `"04"` |
| Layout | Borderless cards in a sideways scroller with snap points and previous/next buttons; subgrid lines rows up across cards |
| Cards | Lead with the visual, then name, summary, languages and links. No numbering, all-caps labels or link arrows |
| Last card | Points to the full GitHub repository list |
| No pinned repos | A single message linking to the GitHub repository list |
| Explainer | Optional per-repo visual showing the project's real output in that project's own colours, the one exception to the palette rules above. Plays once while the card is active, then rests; visitors can pick a step or replay. Rests on its last step under reduced motion |

**Files:** `src/components/Projects/ProjectList.tsx`, `ProjectScroller.tsx` and `ProjectCard.tsx` (client components), `explainers/`

Cards come from the pinned GitHub repos, except this website's own repo, which the sync script always skips. Run `/refresh-projects` in Claude Code to update them; nothing syncs on the deployed site.

### Contact (`#contact`)

**Story:** Open for conversation.

| Element | Treatment |
|---------|-----------|
| Surface | Base gradient |
| Heading | Watermark `"05"` |
| Form | `$color-surface` panel, underline-only inputs with focus grow animation |
| Submit | One-shot pulse when section enters view |
| Email copy | Accent flash on "Copied!" |
| Social links | Staggered ScrollReveal entrance |

**Files:** `src/components/Contact/`

---

## Background & Atmospheric Layers

Global layers (bottom to top):

1. **Body gradient** — vertical warm shift (`globals.scss`)
2. **Noise grain** — fixed SVG fractal noise at 7% opacity (`body::before`)
3. **Section surfaces** — alternating elevated backgrounds
4. **Section washes** — `@mixin atmospheric-bg` on Hero, Projects
5. **Hero decorations** — grid accent, dot matrix, `BackgroundAmbience` blobs
6. **Section watermarks** — oversized faint mono numbers in `SectionHeading`

### BackgroundAmbience (Hero only)

Three warm-toned blurred blobs with slow drift animation (28–32s loops). Fades out via CSS `animation-timeline: view()` as hero exits viewport (progressive enhancement). Disabled under `prefers-reduced-motion`.

---

## Motion & Animation System

No Framer Motion, Lottie, or GSAP. All motion is CSS + small React hooks.

### Core primitives

| Primitive | File | Purpose |
|-----------|------|---------|
| `ScrollReveal` | `src/components/ScrollReveal/` | One-shot entrance on scroll; variants: `fadeUp`, `fadeLeft`, `fadeRight`, `scaleIn` |
| `useInViewOnce` | `src/hooks/useInViewOnce.ts` | IntersectionObserver; returns `{ ref, inView, hasBeenInView }`. **`hasBeenInView` is sticky** — use for reveals that must not reset |
| `useActiveSection` | `src/hooks/useActiveSection.ts` | Tracks which `#section` is in viewport center for nav highlighting |
| `useScrollProgress` | `src/hooks/useScrollProgress.ts` | Drives fixed left-edge scroll progress bar |

### Animation mixins (`_mixins.scss`)

- `pulse-soft` — location dot, timeline markers
- `submit-ready-pulse` — contact submit button one-shot

### Global keyframes (`globals.scss`)

`pulseSoft`, `submitReadyPulse`, `nameReveal`, `markerPulse`

### Reduced motion

Always wrap looping/triggered animations:

```scss
@include reduced-motion {
  animation: none;
}
```

`ScrollReveal` sets `opacity: 1; transform: none` under reduced motion.

### Sticky reveal rule (critical)

Timeline items and similar entrance states use **`hasBeenInView` or a only-grow Set** — never toggle visibility off when scrolling away. Live indicators (marker pulse) may follow scroll; one-time reveals must persist.

---

## Navigation

### Desktop (`md+`)

- Fixed header with logo + horizontal mono nav
- Sliding accent underline indicator tracks active section
- Backdrop blur when scrolled

### Mobile menu (`< md`)

- Hamburger/close SVG icon in header (not animated bars)
- Full-screen overlay **portaled to `document.body`** at `z-index: 250`
- Header bar rises to `z-index: 251` when open
- `body.menu-open` hides `main`, skip link, and scroll progress (`visibility: hidden`)
- Body scroll locked; floating dock hidden
- Nav links: large serif, mono index prefix (`01`, `02`…), slide-in animation

### Mobile floating dock (`< md`)

iPhone-style glass pill fixed above bottom safe area:

- `backdrop-filter: blur(24px) saturate(1.45)`
- Semi-transparent elevated background, rounded pill, soft shadow
- Five short-label shortcuts from `NAV_ITEMS`
- Active section highlighted with accent color + subtle pill background
- Hidden when `body.menu-open`

**Files:** `src/components/Footer/MobileSectionNav.tsx`

---

## Component Map

```
src/
├── app/
│   ├── layout.tsx          # Fonts, metadata, globals import
│   ├── page.tsx            # Single-page composition
│   └── globals.scss        # Reset, body layers, keyframes, menu-open rules
├── styles/
│   ├── _variables.scss     # Design tokens (source of truth)
│   └── _mixins.scss        # Layout, a11y, animation mixins
├── constants/
│   └── navigation.ts       # NAV_ITEMS shared by Header + MobileSectionNav
├── hooks/
│   ├── useActiveSection.ts
│   ├── useInViewOnce.ts
│   └── useScrollProgress.ts
├── data/
│   └── portfolio.ts        # All content (edit here for copy changes)
├── types/
│   └── portfolio.ts
└── components/
    ├── Header/             # Fixed nav, mobile menu (client, portal)
    ├── Hero/               # Full-viewport intro + portrait
    ├── BackgroundAmbience/ # Hero mesh blobs
    ├── SectionHeading/     # Label + title + optional watermark
    ├── ScrollReveal/       # Entrance animation wrapper
    ├── Timeline/           # Shared by Experience + Employment (client)
    ├── Experience/
    ├── Employment/
    ├── Projects/           # ProjectList (server), scroller and cards (client)
    ├── Contact/            # Client — form + copy email
    ├── ScrollProgress/     # Fixed left progress bar
    └── Footer/             # Copyright + MobileSectionNav
```

---

## Styling Conventions

- **SCSS Modules** per component (`Component.module.scss`)
- Import tokens: `@use "../../styles/variables" as *;`
- Import mixins: `@use "../../styles/mixins" as *;`
- **No Tailwind**, no CSS-in-JS
- **No box-shadow** except portrait halo and glass dock
- **No section hairline borders** — rhythm comes from background alternation
- Hover effects gated with `@media (hover: hover)` to avoid sticky touch hovers
- Focus: `@mixin focus-visible` (2px accent outline, 3px offset)
- Decorative layers: `pointer-events: none`, `aria-hidden="true"`

---

## Accessibility

- Semantic HTML: `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`
- Skip link to `#bio`
- `aria-labelledby` on sections, `aria-current` on active nav links
- `aria-expanded` / `aria-controls` on mobile menu button
- Mobile menu `aria-hidden` when closed; link `tabIndex={-1}` when closed
- `prefers-reduced-motion` honored globally
- `scroll-padding-top: $header-height` for anchor links under fixed header
- Theme color: `#e8e4dc` (in metadata — note Next.js 16 prefers `viewport` export)

---

## Content Model

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) for all copy. Structure:

```typescript
Portfolio {
  name, title, bio, location, portrait, portraitAlt
  experiences[]   // period, title, description, highlights[]
  employment[]  // period, company, role, summary
  contact       // email, github, linkedin
}
```

Projects are separate, merged in [`src/data/projects.ts`](src/data/projects.ts):

- `projects.generated.json`: repo facts from GitHub, written by `npm run projects:sync`. Do not edit by hand.
- `project-notes.json`: summary, README hash and explainer flag per repo, written by `/refresh-projects`.

Section heading labels hardcode index numbers (`"02 — Experience"`) — keep in sync with `NAV_ITEMS` order if sections are reordered.

---

## Known Constraints & Gotchas

1. **Node 24** is required (`engines` in `package.json`, which Vercel also follows).
2. **Mobile menu must use portal** — nesting overlay inside header caused page content to stack above it.
3. **`body > * { z-index: 1 }`** in globals affects all direct body children including portaled menu — menu relies on explicit higher z-index class.
4. **`useInViewOnce` with `once: false`** — use `hasBeenInView` for sticky state, `inView` for transient active indicators.
5. **CSS Modules** — global selectors need `:global()` (e.g. `:global(body.menu-open)` in MobileSectionNav).
6. **Tests cover only the sync script** (`npm test`) — verify UI with `npm run build` and manual mobile/desktop check.

---

## Iteration Checklist

When changing design:

- [ ] Update tokens in `_variables.scss` first
- [ ] Check contrast (WCAG AA) on elevated surfaces
- [ ] Test mobile menu open/close — no content bleed-through
- [ ] Test floating dock + menu interaction
- [ ] Test `prefers-reduced-motion: reduce` in DevTools
- [ ] Verify sticky reveals don't reset on scroll-away
- [ ] Run `npm run build` with Node 24
- [ ] Keep `NAV_ITEMS`, section `id`s, and heading labels in sync

---

## Related Files (quick reference)

| Concern | File |
|---------|------|
| Colors, spacing, breakpoints | `src/styles/_variables.scss` |
| Mixins | `src/styles/_mixins.scss` |
| Global reset, grain, keyframes | `src/app/globals.scss` |
| Fonts | `src/app/layout.tsx` |
| Page composition | `src/app/page.tsx` |
| Content | `src/data/portfolio.ts` |
| Nav config | `src/constants/navigation.ts` |
