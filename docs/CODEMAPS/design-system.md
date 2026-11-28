# Design System Codemap

**Last Updated:** 2026-11-28
**Source of truth:** `src/app/globals.css` (`@theme` block), `src/app/fonts.ts`
**Stack:** Tailwind CSS v4 (`@import "tailwindcss"`, `@tailwindcss/postcss`), Motion (`motion/react`)

## Architecture

```
src/app/fonts.ts ──► CSS variables on <html>: --font-inter, --font-space-grotesk, --font-jetbrains-mono
                            │
src/app/globals.css ◄───────┘ referenced by @theme font stacks
  ├─ @theme          colors, font stacks, text scale, radii, easing, durations
  ├─ @layer base     color-scheme, body, selection, focus ring, .grid-overlay
  ├─ @layer components  .mono, .rule, .rule-strong, .crosshair, .tick-rule
  └─ @media reduced-motion   collapses CSS animation and transition durations
```

## Color Tokens (`@theme`)

| Token | Value | Used for |
|-------|-------|----------|
| `--color-ink` | `#0A0B0D` | Page background, modal panel, header bg on scroll. Also the `themeColor` in `layout.tsx` |
| `--color-vellum` | `#0F1114` | Raised panels: Hero figure, spec sheet, placeholder, row hover (at 40–60% opacity) |
| `--color-line` | `#1C1F24` | Hairline borders and dividers (`border-t`, table rules) |
| `--color-line-strong` | `#2A2E35` | Crosshair marks, ghost-button borders, inactive chips, dashed placeholder border |
| `--color-text` | `#E6E8EC` | Primary text |
| `--color-muted` | `#7B8390` | Secondary text, mono labels |
| `--color-signal` | `#D7FF3E` | Primary accent: primary CTA, focus ring, selection, live dots, progress bar, active tab |
| `--color-signal-dim` | `rgba(215,255,62,0.14)` | **Defined, not referenced in `src/`** |
| `--color-data` | `#4FC3FF` | Secondary accent: `in-development` status, "Awaiting notes" placeholder label |
| `--color-data-dim` | `rgba(79,195,255,0.12)` | **Defined, not referenced in `src/`** |

Usage convention: components use arbitrary-value syntax, e.g. `text-[color:var(--color-muted)]`, not generated utilities like `text-muted`. Opacity modifiers are applied with `/`, e.g. `bg-[color:var(--color-ink)]/80`.

## Typography

### Font loading (`src/app/fonts.ts`)

| Export | Google font | CSS variable | Subsets | Display |
|--------|-------------|--------------|---------|---------|
| `inter` | Inter | `--font-inter` | latin | swap |
| `spaceGrotesk` | Space Grotesk | `--font-space-grotesk` | latin | swap |
| `jetbrainsMono` | JetBrains Mono | `--font-jetbrains-mono` | latin | swap |

`layout.tsx` applies all three `variable` classes to `<html>`. Nothing else loads fonts.

### Font stacks (`@theme`)

| Token | Stack | Role |
|-------|-------|------|
| `--font-sans` | Inter, then system UI | Body text (set on `body`) and SVG labels |
| `--font-display` | Space Grotesk, Inter, system UI | Headings, via `font-[family-name:var(--font-display)]` |
| `--font-mono` | JetBrains Mono, then ui-monospace | `.mono` class: labels, indices, buttons, chips |

### Type scale

`--text-xs` 11px, `--text-sm` 13px, `--text-base` 15px (body), `--text-lg` 18px, `--text-xl` 22px, `--text-2xl` 28px, `--text-3xl` 36px, `--text-4xl` 48px, `--text-5xl` 64px, `--text-6xl` 88px, `--text-7xl` 128px.

These are named like Tailwind's defaults, so `text-xl` etc. resolve to these values. Several headings bypass the scale with arbitrary `clamp()` sizes, e.g. the Hero `h1` (`text-[clamp(2.5rem,7vw,5.5rem)]`) and `CaseStudyHeader` title.

## Radius, Shape, and Other Tokens

- `--radius-xs` 2px, `--radius-sm` 4px, `--radius-md` 8px: **defined, not referenced in `src/`**. The only rounded utility used is `rounded-full` (status dots, pulses). Focus outline uses a hardcoded `border-radius: 2px`.
- `--ease-signal`: `cubic-bezier(0.22, 1, 0.36, 1)`. **Defined, not referenced in `src/`.** Components hardcode the same curve (see Motion).
- `--duration-micro` 180ms, `--duration-std` 320ms, `--duration-enter` 560ms, `--duration-cine` 900ms: **defined, not referenced in `src/`.**

Result: shapes are square, with 1px hairline borders, except the status and pulse dots.

## Base Layer (`@layer base`)

- `:root { color-scheme: dark; }`
- `html`: antialiased font smoothing, `text-rendering: optimizeLegibility`
- `body`: `--color-ink` background, `--color-text` text, `--font-sans`, `font-feature-settings: "ss01", "cv11"`, `--text-base`, line-height 1.55, `overflow-x: hidden`
- `::selection`: signal background, ink text
- `:focus-visible`: 2px signal outline, 3px offset, 2px radius. Applies to every focusable element.
- `.grid-overlay::before`: fixed full-viewport 32px grid at 2% white, radially masked. Applied to `<body>` in `layout.tsx`.

## Component Layer (`@layer components`)

| Class | What it does | Used in |
|-------|--------------|---------|
| `.mono` | JetBrains Mono, ss01/ss02/zero/calt features, letter-spacing 0.02em. Paired with `uppercase tracking-[0.18em–0.22em]` | `CoordLabel`, `Button`, `StatusChip`, `TickerChips`, `SystemTopology` labels, most labels |
| `.rule`, `.rule-strong` | 1px horizontal rules | **Defined, not used in `src/`.** Components use `border-t border-[color:var(--color-line)]` instead |
| `.crosshair` | Relative container. Draws four 12px corner marks: `::before` (top-left), `::after` (top-right), `> .ch-tl` (bottom-left), `> .ch-br` (bottom-right). Child spans `<span className="ch-tl" />` and `<span className="ch-br" />` are required for the bottom corners | `SystemTopology`, `SpecSheet`, `NarrativeBlock` (`PlaceholderBlock`), `ProjectPreviewModal`, work-page related cards |
| `.tick-rule` | 10px tall strip of 1px vertical lines every 8px, at 60% opacity | Hero (bottom), `CaseStudyHeader` (bottom), work page (bottom) |

## Motion

### Easing and durations

- Easing: the `--ease-signal` curve `[0.22, 1, 0.36, 1]` is written out as a literal in five files: `Hero.tsx`, `TickerChips.tsx`, `SystemTopology.tsx`, `ProjectRow.tsx`, `ProjectPreviewModal.tsx`.
- Durations: hardcoded per component, not from `--duration-*`. Examples: Hero entrance 0.5 to 0.7s; `ProjectRow` 0.6s with stagger `min(order * 0.06, 0.3)`; `SelectedWork` list 0.25s; `TickerChips` 0.32s; modal 0.2s (backdrop) and 0.3s (panel); `SystemTopology` 0.5s nodes and 0.8s edges.

### Reduced motion (two layers)

1. **CSS** (`globals.css`, `@media (prefers-reduced-motion: reduce)`): all animation durations become `0.01ms` with one iteration. Transition durations become 150ms. `scroll-behavior` is `auto`.
2. **JS** (`usePrefersReducedMotion`): `TickerChips` stops rotating. `SystemTopology` shortens entrance transitions and drops the moving edge dots.

No `MotionConfig` is present in `src/`, so Motion components are not configured globally. Reduced motion for them depends on the JS hook above.

### Continuous animations

- `animate-ping`: Hero status dot
- `animate-pulse`: `StatusChip` dots, `TickerChips` dot, `SystemTopology` "Live" dot, `PlaceholderBlock` dot
- SMIL `<animateMotion>`: edge packets in `SystemTopology`
- SMIL `<animate>`: scan line in `ProjectSignature` (`medscanplus`) and queue dot in `ProjectSignature` (`bramaflow`)

## Visual Vocabulary

The site's look comes from a small set of repeated devices. The names below are used in the code and comments.

- **Crosshair**: corner marks on boxed panels (see `.crosshair` above).
- **Tick-rule**: a 10px strip of 1px vertical hairlines spaced 8px apart, used as a section closer.
- **Mono labels**: uppercase, tracked, small JetBrains Mono text for metadata. Examples: "FIG · 01 — Production topology", "SPEC SHEET · R-01", "PREVIEW · 01", "Awaiting notes — placeholder".
- **CoordLabel**: the standard section opener. Index, short hairline, then label (`02 — SELECTED WORK · CASE STUDIES`).
- **Coordinates**: `profile.coordinates` ("N 45°30′ · W 73°33′") is printed in the Hero and Footer.
- **Signal green**: the primary accent (CTAs, active states, live indicators).
- **Data blue**: used for the `in-development` status chip, the placeholder notice label, and the Cloud node in `SystemTopology`.
- **Dashed border**: the `PlaceholderBlock` container.
- **Index numbers**: two-digit indices (`01`, `02`, ...) prefix sections, nav items, projects, and narrative blocks.
- **Hairline grid background**: `.grid-overlay` on the body.

Motion primitives in use: `whileInView` with `once` (`ProjectRow`), `useScroll`/`useTransform` (`Nav`, `SectionTransition`), and `AnimatePresence` (`SelectedWork`, `TickerChips`, `ProjectPreviewModal`).

## Related Areas

- [components.md](./components.md) - components that use these classes and tokens
- [app.md](./app.md) - `layout.tsx` wires fonts, theme color, and the grid overlay
- [lib-and-hooks.md](./lib-and-hooks.md) - `usePrefersReducedMotion`, the JS half of reduced-motion support
