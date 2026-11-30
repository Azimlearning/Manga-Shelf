# Technical debt and improvements

> Analysis of 2026-11-30, using the `codebase-cleanup-tech-debt` skill. Items come from reading the code and checking the live site. Effort is a rough size: S (under an hour), M (an evening), L (several sessions). No cost or ROI figures, because there is no data to base them on.

## Critical and high

| # | Item | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Local development cannot reach any source | `vite.config.ts` has no `/api` handling | Use `vercel dev`, or add a Vite dev proxy that mirrors `api/` | M |
| 2 | Covers return 403 | `/api/proxy-image` on the live site | Compare request headers (`User-Agent`, `Referer`) against MangaDex's rules | S to M |
| 3 | Five of six sources fail | [STATUS.md](STATUS.md) | Keep what can be revived; delete the rest with its adapter and function | M |
| 4 | Reader shows a blank screen when pages fail to load | `src/pages/Reader.tsx`: `if (!pages.length) return null` (the detail page does the same) | Error state with retry and back | S |
| 5 | Vulnerable dependencies | `npm audit`: 34 findings, 2 critical; direct production ones are `react-router-dom`, `postcss`, `zod` | `npm audit fix`, then review the rest; `zod` is unused and can go | S |
| 6 | Relays can be called from any website | `Access-Control-Allow-Origin: *`, no rate or size limit; `api/bato.ts` forwards any POST body to Bato | Limit CORS to the app's origin; remove unused relays | S |

## Medium: behaviour

| # | Item | Evidence | Effort |
|---|---|---|---|
| 7 | Resuming from "Continue Reading" drops the chapter number | `src/pages/Index.tsx` navigates without `&ch=` | S |
| 8 | Page position is not saved | `LibraryEntry` has no page field | M |
| 9 | Library entries, downloads and read marks are keyed by id only | Ids from different sources can collide | M |
| 10 | No service worker; offline reading works only if the app is already open | Nothing registers one | L |
| 11 | Downloads fetch one page at a time, assume JPEG, and blob URLs are never released | `src/lib/offline.ts` | M |
| 12 | Horizontal mode has tap zones but no swipe | `HorizontalReader` | S |
| 13 | Descriptions show raw Markdown | `src/pages/MangaDetail.tsx` | S |
| 14 | "Clear all data" calls `localStorage.clear()` | `src/pages/SettingsPage.tsx`; remove only the app's own keys | S |

## Medium: code health

| # | Item | Evidence | Effort |
|---|---|---|---|
| 15 | Two MangaDex clients | `src/lib/mangadex.ts` (167 lines) is imported only by the unused `MangaGrid`; the live one is `src/lib/sources/mangadex.ts` | S |
| 16 | Unused files | `MangaGrid.tsx`, `NavLink.tsx`, and most of the 49 files in `components/ui/` (screens use alert-dialog, sheet, sonner, toast, tooltip) | S |
| 17 | Unused packages | `zod`, `@hookform/resolvers`, and Radix and other packages used only by unused UI files. `tailwindcss-animate` is used by `tailwind.config.ts`, so keep it. Check `@playwright/test` (no tests use it now) | M |
| 18 | Lint errors | Mostly `no-explicit-any` (64), largely in source adapters | M |
| 19 | Loose TypeScript settings | `strictNullChecks: false`, `noImplicitAny: false` | M |
| 20 | Large screen files with fetching inside | `Reader.tsx` 416 lines, `Browse.tsx` and `Index.tsx` about 355 | M |

## Low

- Package name is still `vite_react_shadcn_ts`, version `0.0.0`.
- The social-card image in `index.html` is an expired signed URL from the template host.
- One 530 kB bundle; split routes with `React.lazy`.
- Browse navigates with `window.location.href`, which reloads the whole app.

## Best practices to put in place

1. CI on push: `npm ci`, lint, test, build.
2. A test per source adapter against a saved sample response, so a change of shape is caught.
3. A script or page that reports which sources respond.
4. Pin the Node version (`engines` in `package.json`); checks here ran on Node 24.
5. Dependabot, or a monthly `npm audit`.

## Order of work

| Phase | Items |
|---|---|
| P0 | 1 to 5 |
| P1 | 6, 15 to 19, CI |
| P2 | 10, 11 |
| P3 | 7 to 9, 12 to 14, 20 |
