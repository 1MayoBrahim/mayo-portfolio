# Components Codemap

**Last Updated:** 2026-11-28
**Entry Points:** `src/components/layout/Nav.tsx`, `src/components/sections/Hero.tsx`, `src/components/sections/SelectedWork.tsx`, `src/components/projects/ProjectRow.tsx`
**Client marker:** `[C]` = file starts with `"use client"`. Unmarked files render on the server.

## Architecture

```
app/layout.tsx ──► layout/Nav [C] ──────────────► ui/CoordLabel
               ├─► layout/Footer

app/page.tsx ──► sections/Hero [C] ──────────────► ui/Button, ui/CoordLabel, ui/TickerChips [C],
              │                                    visualizations/SystemTopology [C]
              ├─► sections/SectionTransition [C] ─► ui/CoordLabel
              └─► sections/SelectedWork [C] ──────► ui/CoordLabel
                     ├─► projects/ProjectRow [C] ───────┐
                     └─► projects/ProjectPreviewModal [C]┤
                                                         ├─► projects/StatusChip
                                                         └─► projects/ProjectSignature [C]

app/work/[slug]/page.tsx ──► projects/CaseStudyHeader ──► StatusChip
                         ├─► projects/SpecSheet
                         └─► projects/NarrativeBlock ──► PlaceholderBlock (same file)
```

## layout/

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `Nav.tsx` [C] | Fixed top header: brand mark, primary links from `navItems.slice(1)`, "Get in touch" anchor, scroll progress bar | `Nav` | `app/layout.tsx` |
| `Footer.tsx` | Footer: name, location and coordinates, email, GitHub, LinkedIn, copyright year, "v0.1 · prototype" | `Footer` | `app/layout.tsx` |

## sections/

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `Hero.tsx` [C] | Landing hero: staggered headline, rotating disciplines, two CTAs, stack facts, topology figure | `Hero` | `app/page.tsx` |
| `SectionTransition.tsx` [C] | Scroll-linked divider with a growing signal line and a "Next" heading (props `nextIndex`, `nextLabel`, `nextSub?`) | `SectionTransition` | `app/page.tsx` |
| `SelectedWork.tsx` [C] | `#work` section: category filter tabs, animated project list, empty state, hosts the preview modal | `SelectedWork` | `app/page.tsx` |

## projects/

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `CaseStudyHeader.tsx` | Case-study header: breadcrumb to `/#work`, status, period, role, title, tagline, optional "Visit live" link | `CaseStudyHeader` | `app/work/[slug]/page.tsx` |
| `NarrativeBlock.tsx` | Numbered narrative section (body text and/or bullets). Falls back to a placeholder when empty | `NarrativeBlock`, `PlaceholderBlock` | `app/work/[slug]/page.tsx` (both); `NarrativeBlock` uses `PlaceholderBlock` internally |
| `ProjectPreviewModal.tsx` [C] | Dialog with signature, stack chips, summary, metadata grid, links to case study and live site. Escape closes and body scroll is locked while open | `ProjectPreviewModal` | `sections/SelectedWork.tsx` |
| `ProjectRow.tsx` [C] | Full-width clickable row linking to `/work/<slug>`, with signature, name, tagline, status, stack chips, Preview button | `ProjectRow` | `sections/SelectedWork.tsx` |
| `ProjectSignature.tsx` [C] | Decorative inline SVG keyed by slug (`switch` over the five slugs; default ring for others) | `ProjectSignature` | `ProjectRow.tsx`, `ProjectPreviewModal.tsx` |
| `SpecSheet.tsx` | Technical spec table: role, period, sectors, disciplines, then stack grouped by category | `SpecSheet` | `app/work/[slug]/page.tsx` |
| `StatusChip.tsx` | Bordered status label; toned per `ProjectStatus`, pulsing dot for production, ongoing, in-development | `StatusChip` | `CaseStudyHeader.tsx`, `ProjectRow.tsx`, `ProjectPreviewModal.tsx` |

Note: `ProjectSignature.tsx` has no `"use client"` directive, but it is imported from client components, so it is bundled into the client.

## ui/

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `Button.tsx` | Anchor styled as `primary` or `ghost` with optional arrow icon (`withArrow`, default true) | `Button` | `sections/Hero.tsx` |
| `CoordLabel.tsx` | Uppercase mono label with optional index and hairline; `tone` is `default`, `signal`, or `muted` | `CoordLabel` | `layout/Nav.tsx`, `sections/Hero.tsx`, `sections/SectionTransition.tsx`, `sections/SelectedWork.tsx` |
| `TickerChips.tsx` [C] | Cycles through a list of strings every `intervalMs` (default 2200). Does not rotate when reduced motion is set | `TickerChips` | `sections/Hero.tsx` |

## visualizations/

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `SystemTopology.tsx` [C] | SVG architecture diagram: 9 nodes, 9 edges, animated edge dots. Hover or focus on a node highlights its edges | `SystemTopology` | `sections/Hero.tsx` |

## Unused Components

None. Every file in `components/` has at least one importer.

## Related Areas

- [app.md](./app.md) - the routes that render these components
- [data-and-types.md](./data-and-types.md) - data passed as props (`Project`, `navItems`, `profile`)
- [lib-and-hooks.md](./lib-and-hooks.md) - `cn()` and `usePrefersReducedMotion`
- [design-system.md](./design-system.md) - the `crosshair`, `tick-rule`, and `mono` vocabulary these components use
