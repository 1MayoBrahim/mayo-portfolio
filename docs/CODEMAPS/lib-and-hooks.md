# Lib and Hooks Codemap

**Last Updated:** 2026-11-28
**Entry Points:** `src/lib/metadata.ts`, `src/lib/utils.ts`, `src/hooks/useReducedMotion.ts`

Three modules total: two in `lib/`, one in `hooks/`.

## Architecture

```
lib/utils.ts ─────────► cn()  ──────────────► layout/Nav, ui/Button, ui/CoordLabel, projects/StatusChip

lib/metadata.ts ──────► baseMetadata ───────► app/layout.tsx (metadata)
     │                  personJsonLd() ─────► app/layout.tsx (<script type="application/ld+json">)
     └─► data/profile.ts

hooks/useReducedMotion.ts ─► usePrefersReducedMotion() ─► ui/TickerChips, visualizations/SystemTopology
```

Site URL env var: `NEXT_PUBLIC_SITE_URL` is read in three places, each with the same fallback `"https://brahim-mayo.dev"`:
- `src/lib/metadata.ts`
- `src/app/sitemap.ts`
- `src/app/robots.ts`

## Key Modules

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `src/lib/metadata.ts` | Site-wide Next.js `Metadata` object and Person JSON-LD | `baseMetadata`, `personJsonLd` | `src/app/layout.tsx` |
| `src/lib/utils.ts` | Class-name merge helper | `cn` | `components/layout/Nav.tsx`, `components/ui/Button.tsx`, `components/ui/CoordLabel.tsx`, `components/projects/StatusChip.tsx` |
| `src/hooks/useReducedMotion.ts` | Tracks `prefers-reduced-motion` | `usePrefersReducedMotion` | `components/ui/TickerChips.tsx`, `components/visualizations/SystemTopology.tsx` |

## lib/metadata.ts

**`baseMetadata: Metadata`**
- `metadataBase`: `new URL(siteUrl)`
- `title`: default `"<name> — <role>"`, template `"%s · <name>"`
- `description`: `profile.tagline`
- `applicationName`, `authors`, `creator`: profile name
- `keywords`: 9 terms (includes "Montréal" and the profile name)
- `openGraph`: `type: "website"`, `locale: "en_CA"`, `siteName`, title, description, `url`
- `twitter`: `card: "summary_large_image"`
- `robots`: index and follow
- `icons`: `/favicon.svg` (file present at `public/favicon.svg`)
- `alternates.canonical`: `siteUrl`

Note: `app/work/[slug]/page.tsx` sets its own `generateMetadata` (title, description, `openGraph` with `type: "article"`). It does not import `baseMetadata`, but the root `title.template` still applies to its title string.

**`personJsonLd()`** returns a schema.org `Person` object: `name`, `jobTitle` (profile role), `url`, a `PostalAddress` (Montréal, QC, CA), and a `knowsAbout` list of six strings.

## lib/utils.ts

**`cn(...inputs: ClassValue[]): string`** - `twMerge(clsx(inputs))`. Combines conditional class names and resolves Tailwind conflicts. Dependencies: `clsx` ^2.1.1, `tailwind-merge` ^2.5.5.

## hooks/useReducedMotion.ts

**`usePrefersReducedMotion(): boolean`** (`"use client"`)
- Initial state is `false`. The real value is set in an effect, so the server render and first client render both use `false`.
- Reads `matchMedia("(prefers-reduced-motion: reduce)")` on mount and listens for `change` events. The listener is removed on unmount.

Consumers:
- `TickerChips`: when `true`, the rotation interval is not started.
- `SystemTopology`: when `true`, entry transitions are shortened (0 to 0.15s) and the moving edge-dot `animateMotion` is not rendered.

The hook is the only JS-side reduced-motion handling in `src/`. See [design-system.md](./design-system.md) for the CSS-side rule.

## External Dependencies

- `clsx` ^2.1.1 - used by `cn`
- `tailwind-merge` ^2.5.5 - used by `cn`

## Related Areas

- [app.md](./app.md) - `layout.tsx` consumes `baseMetadata` and `personJsonLd`; `sitemap.ts` and `robots.ts` read the same env var
- [data-and-types.md](./data-and-types.md) - `profile` is the input to `metadata.ts`
- [components.md](./components.md) - components that call `cn` and the reduced-motion hook
