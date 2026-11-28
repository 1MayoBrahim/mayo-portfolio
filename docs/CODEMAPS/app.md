# App Router Codemap

**Last Updated:** 2026-11-28
**Entry Points:** `src/app/layout.tsx` (root layout), `src/app/page.tsx` (`/`), `src/app/work/[slug]/page.tsx` (`/work/[slug]`)
**Framework:** Next.js ^15.1.0 (App Router), React ^19.0.0

## Architecture

```
src/app/
├── layout.tsx              RootLayout: fonts, metadata, viewport, Nav, <main>, Footer, Person JSON-LD
│   ├── fonts.ts            next/font/google: Inter, Space Grotesk, JetBrains Mono (CSS variables)
│   └── globals.css         Tailwind v4 entry, @theme tokens, base/component layers
├── page.tsx                "/"  Hero, SectionTransition, SelectedWork, 4 stub sections
├── not-found.tsx           global 404 ("Signal lost.")
├── sitemap.ts              /sitemap.xml  (home + one entry per project slug)
├── robots.ts               /robots.txt   (allow all, points at sitemap)
└── work/[slug]/
    ├── page.tsx            "/work/:slug" case study (generateStaticParams, generateMetadata)
    └── not-found.tsx       404 shown when notFound() fires for an unknown slug
```

## Key Modules

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `layout.tsx` | Root shell: html/body, skip link, Nav, Footer, JSON-LD | `metadata`, `viewport`, default `RootLayout` | Next.js file convention |
| `page.tsx` | Home route composition | default `HomePage` | Next.js file convention |
| `fonts.ts` | Font loading (3 Google fonts, `display: swap`) | `inter`, `spaceGrotesk`, `jetbrainsMono` | `layout.tsx` |
| `globals.css` | Design tokens and global styles | none (CSS) | `layout.tsx` (`import "./globals.css"`) |
| `work/[slug]/page.tsx` | Case study page | `generateStaticParams`, `generateMetadata`, default `CaseStudyPage` | Next.js file convention |
| `work/[slug]/not-found.tsx` | Case-study 404 | default `NotFound` | Next.js file convention |
| `not-found.tsx` | Site 404 | default `NotFound` | Next.js file convention |
| `sitemap.ts` | Sitemap generation | default `sitemap` | Next.js file convention |
| `robots.ts` | Robots rules | default `robots` | Next.js file convention |

Files marked "Next.js file convention" are never imported by app code; the framework loads them by path.

## Data Flow

**Home (`/`)** — `page.tsx` renders, in order:
1. `Hero` (`components/sections/Hero.tsx`)
2. `SectionTransition` with `nextIndex="02"`, `nextLabel="Selected Work"`
3. `SelectedWork` (`#work`, reads `projects` from `data/projects.ts`)
4. Four stub `<section>` blocks with ids `systems`, `lab`, `approach`, `contact`. Each contains only a hardcoded mono caption ("Phase 5 — ...", "Phase 6 — Contact pipeline.").

**Case study (`/work/[slug]`)**
- Build time: `generateStaticParams` returns `projectSlugs()` (5 slugs).
- `generateMetadata` calls `getProject(slug)`; unknown slug returns title "Not found".
- Render: `getProject(slug)`; calls `notFound()` if missing. Then `otherProjects` = other projects, first 3.
- Sections: `CaseStudyHeader`, `project.summary`, `SpecSheet`, seven `NarrativeBlock`s (Context, Problem, Architecture, Decisions, Challenges, Outcome, What I'd build next), `PlaceholderBlock` if `needsInput` is non-empty, and a "Also →" related-work nav.

**Layout (every route)** — `metadata = baseMetadata` (`lib/metadata.ts`), `viewport` sets `themeColor` `#0A0B0D`. `<html>` receives the three font CSS variables and `lang="en"`. A "Skip to content" link targets `#top`. `<main>` wraps `children`. `personJsonLd()` is injected as `application/ld+json`.

**Sitemap / robots** — `siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://brahim-mayo.dev"`. Sitemap has the root (priority 1) and each `/work/<slug>` (priority 0.8, monthly). Robots allows `*` and references `${siteUrl}/sitemap.xml`.

## External Dependencies

- `next` ^15.1.0 - App Router, `next/font/google`, `next/navigation` (`notFound`), `next/link`
- `react` / `react-dom` ^19.0.0 - server and client components
- `motion` ^11.15.0 - page-level motion (imported as `motion/react` in client components)
- `lucide-react` ^0.468.0 - icons used in 404 pages and CTAs

## Related Areas

- [components.md](./components.md) - everything rendered by these pages
- [data-and-types.md](./data-and-types.md) - `projects`, `getProject`, `projectSlugs`, `profile`
- [lib-and-hooks.md](./lib-and-hooks.md) - `baseMetadata`, `personJsonLd`
- [design-system.md](./design-system.md) - tokens and styles from `globals.css`
