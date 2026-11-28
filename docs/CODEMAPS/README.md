# Codemaps

**Last Updated:** 2026-11-28
**Scope:** `src/` of the Next.js 15 portfolio (`brahim-mayo-portfolio`)

These maps describe the code as it exists in `src/`. They were written by reading each source file. No generator script is present in this repo (`scripts/codemaps/` does not exist), so regenerate them by hand when `src/` changes.

## Index

| Map | Covers | Source |
|-----|--------|--------|
| [app.md](./app.md) | App Router: root layout, `/`, `/work/[slug]`, 404s, sitemap, robots, fonts, global CSS | `src/app/` |
| [components.md](./components.md) | Components by folder: `layout/`, `sections/`, `projects/`, `ui/`, `visualizations/` | `src/components/` |
| [data-and-types.md](./data-and-types.md) | Hardcoded content (`projects`, `profile`, `navItems`), domain types, and how to add a project | `src/data/`, `src/types/` |
| [lib-and-hooks.md](./lib-and-hooks.md) | Metadata and JSON-LD helpers, `cn()`, `usePrefersReducedMotion` | `src/lib/`, `src/hooks/` |
| [design-system.md](./design-system.md) | `@theme` tokens, font loading, base and component CSS, motion rules, visual vocabulary | `src/app/globals.css`, `src/app/fonts.ts` |

## Quick Reference

- **Routes:** `/` (home), `/work/<slug>` for each of the 5 projects, plus `/sitemap.xml`, `/robots.txt`, and 404 pages.
- **Content:** all copy is in `src/data/`. There is no CMS or external data source.
- **Path alias:** `@/*` maps to `src/*` (`tsconfig.json`).
- **Scripts** (`package.json`): `dev`, `build`, `start`, `lint`, `typecheck`.
- **Env var:** `NEXT_PUBLIC_SITE_URL` (see `.env.example`). Default `https://brahim-mayo.dev`.

## Known Gaps Visible in Source

These are facts from the code, not recommendations:

- Home sections `#systems`, `#lab`, `#approach`, `#contact` are stubs containing only a placeholder caption.
- The GitHub and LinkedIn URLs in `src/data/profile.ts` are base URLs with no handle.
- `--color-signal-dim`, `--color-data-dim`, `--radius-*`, `--ease-signal`, and `--duration-*` are defined in `globals.css` but not referenced in `src/`.
- `profile.capabilities`, `NavItem`, and `ProjectVerification` (as an import) are not used outside their definitions.
- No project sets `challenges`, `outcome`, or `next`, so those case-study sections always show placeholders.

## Maintenance

When `src/` changes, update the affected map and the "Last Updated" date. Each map lists its importers, so a change to one file points to the maps that need review.
