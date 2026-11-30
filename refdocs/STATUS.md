# MangaShelf: Build Status

> Read this first. Update it at the end of every build session. Phases come from [mangashelf-PRD.md](mangashelf-PRD.md) section 6.

**Right now:** parked since 2026-11-30. The live app can search MangaDex and read a chapter. Cover images do not load and the other sources are unusable. Next action when resuming: [the P0 plan](plans/2026-11-30-p0-restore.md).

## Phase checklist

| Phase | Scope | Status |
|---|---|---|
| Prototype | Screens, six source adapters, downloads, backup (March 2026) | 🔶 Built; partly working, see below |
| P0 | Restore a working baseline | ⬜ Not started |
| P1 | Trim dead code and dependencies | ⬜ Not started |
| P2 | Real offline support | ⬜ Not started |
| P3 | Reading experience gaps | ⬜ Not started |

Status words: ⬜ Not started, 🔶 In progress or partial, ✅ Built and verified, ⛔ Blocked.

## What works (checked 2026-11-30)

| Area | State |
|---|---|
| MangaDex search and chapter list | Works live |
| Reader | Works live (one chapter, 7 of 7 pages) |
| Add to library, library screen | Works live |
| Cover images (MangaDex) | **Broken:** the image proxy gets HTTP 403 from upstream. Cause not diagnosed |
| Comick | **Broken:** relay returns 502 `fetch failed` |
| Mangakakalot | **Broken:** 502, Cloudflare challenge |
| MangaReader | **Broken:** 502, upstream status 522 |
| MangaPlus | **Broken:** the browser request fails |
| Bato.to | **Broken:** the relay answers with the text `errors` |
| Local development (`npm run dev`) | **Broken:** `/api/*` returns function source code, not data |
| Chapter download | Not re-tested |
| Offline use | No service worker exists, so the app needs a connection to open |

## Verification ledger

| Date | What was verified | How | Result |
|---|---|---|---|
| 2026-11-30 | Unit tests | `npx vitest run` | 13 passed |
| 2026-11-30 | Build | `npx vite build` | Succeeds; one 530 kB JS chunk |
| 2026-11-30 | App type check | `npx tsc --noEmit -p tsconfig.app.json` | Clean |
| 2026-11-30 | Lint | `npm run lint` | Fails: 69 errors, 9 warnings |
| 2026-11-30 | Dependencies | `npm audit` | 34 findings (21 in production dependencies) |
| 2026-11-30 | Live sources and reader | `curl` and headless Chromium against the Vercel site | Table above |
| 2026-11-30 | Local API under Vite | `curl localhost/api/mangadex` | Returned JavaScript source |
| 2026-11-30 | Image proxy fix, after deploy of `339efc2` | `curl` and headless Chromium against the live site | `example.com` gets 403; a chapter page returns `image/jpeg`; reader loads 7 of 7 pages |
| 2026-11-30 | Clean install | `npm ci`, then test, build and type check | All pass |

## Known gaps

- The only tests are a placeholder and the image proxy tests. No screen or source adapter is tested.
- `api/` is not type-checked: `@vercel/node` is not installed.
- No licence.
- No file-structure doc; the layout is in [README.md](../README.md).
- Full list: [tech-debt.md](tech-debt.md).
