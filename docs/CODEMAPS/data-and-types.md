# Data and Types Codemap

**Last Updated:** 2026-11-28
**Entry Points:** `src/data/projects.ts`, `src/data/profile.ts`, `src/data/nav.ts`, `src/types/project.ts`

All content is hardcoded TypeScript. There is no CMS, database, or fetch call.

## Architecture

```
src/types/project.ts            types: ProjectStatus, ProjectCategory, ProjectVerification,
        │                              ProjectStack, Project
        ▼
src/data/projects.ts            projects[] (5 entries), getProject(), projectSlugs()
        │
        ├─► app/work/[slug]/page.tsx    getProject, projectSlugs, projects
        ├─► app/sitemap.ts              projectSlugs
        └─► sections/SelectedWork.tsx   projects

src/data/profile.ts             profile (const), Profile (type)
        ├─► app/work/[slug]/page.tsx    profile.name
        ├─► lib/metadata.ts             profile.name, role, tagline
        ├─► layout/Nav.tsx              profile.name, profile.role
        ├─► layout/Footer.tsx           name, location, coordinates, contact
        └─► sections/Hero.tsx           name, location, coordinates, disciplines

src/data/nav.ts                 navItems (readonly tuple), NavItem (type)
        └─► layout/Nav.tsx              navItems.slice(1)
```

## Key Modules

| File | Purpose | Exports | Imported by |
|------|---------|---------|-------------|
| `src/data/projects.ts` | Case-study catalogue and lookup helpers | `projects`, `getProject`, `projectSlugs` | `app/work/[slug]/page.tsx`, `app/sitemap.ts`, `components/sections/SelectedWork.tsx` |
| `src/data/profile.ts` | Owner identity, disciplines, contact | `profile`, `Profile` | `app/work/[slug]/page.tsx`, `lib/metadata.ts`, `components/layout/Nav.tsx`, `components/layout/Footer.tsx`, `components/sections/Hero.tsx` |
| `src/data/nav.ts` | Section links for the header | `navItems`, `NavItem` | `components/layout/Nav.tsx` (`NavItem` is unused) |
| `src/types/project.ts` | Project domain types | `ProjectStatus`, `ProjectCategory`, `ProjectVerification`, `ProjectStack`, `Project` | see table below |

Type importers:

| Type | Imported by |
|------|-------------|
| `Project` | `data/projects.ts`, `SelectedWork.tsx`, `CaseStudyHeader.tsx`, `ProjectRow.tsx`, `ProjectPreviewModal.tsx`, `SpecSheet.tsx` |
| `ProjectCategory` | `SelectedWork.tsx` |
| `ProjectStack` | `SpecSheet.tsx` |
| `ProjectStatus` | `StatusChip.tsx` |
| `ProjectVerification` | Not imported. Used only as the type of `Project.verifiedBy` inside `types/project.ts` |

## Field Reference: `Project`

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `slug` | string | yes | Route segment `/work/<slug>`; key for `ProjectSignature` |
| `index` | string | yes | Display index, e.g. `"01"` |
| `name`, `tagline`, `role`, `period` | string | yes | `period` and `role` may be `"To confirm"` |
| `status` | `ProjectStatus` | yes | `production`, `in-development`, `concept`, `ongoing`, `archived` |
| `category` | `ProjectCategory` | yes | `product`, `public-sector`, `client`, `experiment` |
| `url` | string | no | Enables "Visit live" buttons |
| `sectors`, `disciplines` | readonly string[] | yes | |
| `stack` | `ProjectStack` | yes | Keys: `frontend`, `backend`, `data`, `cloud`, `ai`, `cms`, `other` (all optional) |
| `highlightStack` | readonly string[] | yes | Chips on rows and modal |
| `summary` | string | yes | Shown on case study and modal |
| `context`, `problem`, `architecture`, `challenges`, `outcome`, `next` | string | no | Missing values render a placeholder |
| `decisions` | readonly string[] | no | Rendered as bullets |
| `verifiedBy` | `ProjectVerification` | yes | `public-site`, `founder-brief`, `placeholder` |
| `needsInput` | readonly string[] | no | Renders `PlaceholderBlock` list on case study |

## Current Entries (`projects` array order)

| # | slug | Status | Category | verifiedBy | Narrative fields set | Notes |
|---|------|--------|----------|------------|----------------------|-------|
| 01 | `bramasoft-technologies` | production | product | public-site | context, problem, architecture, decisions | Only entry with `url` and long-form fields |
| 02 | `medscanplus` | in-development | product | placeholder | none | `role`/`period` "To confirm"; stack marked TBD |
| 03 | `bramaflow` | concept | product | founder-brief | none | Stack marked TBD |
| 04 | `tchad-services` | concept | public-sector | founder-brief | none | Named "Tchad Services — E-Government" |
| 05 | `community-platforms` | ongoing | client | founder-brief | none | No client named |

No entry uses `category: "experiment"`, so the "Experiments" tab in `SelectedWork` is disabled.
No entry sets `challenges`, `outcome`, or `next`, so those case-study sections always show a placeholder.

## Other Data Notes

- `profile.capabilities` is defined but not referenced anywhere in `src/`.
- `profile.contact.github` and `profile.contact.linkedin` are base URLs (`https://github.com/`, `https://www.linkedin.com/in/`) with no handle.
- `navItems` includes an "Index" entry (`#top`) that the header skips via `slice(1)`. Its `#systems`, `#lab`, `#approach`, `#contact` targets are stub sections (see `app.md`).

## Add a New Project

1. **Open `src/data/projects.ts`** and append an object to the `projects` array. Follow the `Project` type. Required fields: `slug`, `index`, `name`, `tagline`, `role`, `period`, `status`, `category`, `sectors`, `disciplines`, `stack`, `highlightStack`, `summary`, `verifiedBy`.
2. **Pick a unique `slug`.** It becomes `/work/<slug>`, a sitemap entry, and a static page (`generateStaticParams` reads `projectSlugs()`). No other file needs editing for routing.
3. **Set `index`** to the next two-digit string (e.g. `"06"`). The list renders in array order; there is no sort.
4. **Optional: custom thumbnail.** `ProjectSignature.tsx` switches on `slug`. Without a matching `case`, the default ring is shown. To add one, add a `case "<slug>":` returning a `<Frame label="...">`.
5. **New category values** need two edits: add the value to the `ProjectCategory` union in `src/types/project.ts`, and add a tab to `FILTERS` in `src/components/sections/SelectedWork.tsx`. Without the tab, the category is not filterable.
6. **Follow the placeholder convention.** Unverified facts use `"To confirm"`, `verifiedBy: "placeholder"`, and `needsInput` items. This matches the existing entries and the comment in `PlaceholderBlock` ("this portfolio does not fabricate").
7. **Verify:** run `npm run typecheck` and `npm run build`. The new page, sitemap entry, related-work card, and "Showing X of Y" counts update automatically.

## Related Areas

- [app.md](./app.md) - routes that consume `projects` and `profile`
- [components.md](./components.md) - components that render these types
- [lib-and-hooks.md](./lib-and-hooks.md) - `lib/metadata.ts` reads `profile`
