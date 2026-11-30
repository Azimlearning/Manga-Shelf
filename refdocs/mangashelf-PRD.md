# MangaShelf: Product Requirements Document

> A personal manga reader that runs in the browser, built for iPhone Safari as a stand-in for Android readers such as Mihon, which cannot be installed on iOS.

- **Owner:** Fakhrul Azim
- **Users:** one person (the owner)
- **Status:** Parked on 2026-11-30. Partly working; see [STATUS.md](STATUS.md)
- **Last updated:** 2026-11-30
- **Source of record:** [mangashelf-sources.md](mangashelf-sources.md)
- **Founding context:** [original PRD (March 2026)](reference/original-PRD.docx), [technical research report](reference/technical-research-report.md), [improvements report](archive/2026-03-23-improvements-report.md)

This file describes the project as it stands in the code. Where the March 2026 PRD planned something else, the difference is listed in section 7.

## 1. Context and hard constraints

| Constraint | Value | Consequence |
|---|---|---|
| Platform | iPhone, Safari, added to home screen | Mobile-first layout; no App Store |
| Audience | Single user | No accounts, no multi-user features |
| Cost | Free tiers (original PRD) | Vercel serverless functions; no paid services |
| Content | Third-party sources only; nothing is hosted | Sources can break or block at any time |
| MangaDex policy | No ads or paid services; credit scanlation groups | See the research report, section 4.1 |

## 2. Product principles

- Reading comes first: few taps from library to page.
- Data stays on the device; backup is a JSON file the user exports.
- A broken source must not break the app.

## 3. Architecture

A Vite + React single-page app. Browsers cannot call most sources directly (CORS), so Vercel functions in `api/` relay the requests.

### 3.1 Components

| Part | Where | Job |
|---|---|---|
| Screens | `src/pages/` | Library, Browse, Manga detail, Reader, Settings |
| Source adapters | `src/lib/sources/` | One file per source, registered in `index.ts` |
| Relay functions | `api/` | `mangadex`, `comick`, `bato`, `consumet`, `proxy-image` |
| Routing | `vercel.json` | Sends `/api/*` to functions, everything else to the app |

### 3.2 Data and state

| Store | Key | Holds |
|---|---|---|
| localStorage | `mangashelf_library` | Library entries and read chapter ids |
| localStorage | `mangashelf_library_v2` | Reading status per title |
| localStorage | `mangashelf_reading_history` | Recent reading sessions |
| localStorage | `mangashelf_settings` | Reader mode, direction, background |
| localStorage | `downloaded_chapters` | Which chapters are saved |
| IndexedDB | `mangashelf_offline` | Saved page images |

## 4. Feature areas

Library, Browse and search, Manga detail and chapter list, Reader, Chapter downloads, Settings and backup.

## 5. Non-goals

- Social features, accounts, multi-user hosting.
- A native iOS or Android app.
- A Mihon-style plugin system.

## 6. Build roadmap

| Phase | Scope | Exit criteria |
|---|---|---|
| P0 Restore | Local dev, covers, dead sources, reader errors | A new clone can browse and read, locally and live |
| P1 Trim | Dead code, unused dependencies, lint, CI | Lint clean, no unused packages |
| P2 Offline | Service worker, install flow | A saved chapter opens in airplane mode |
| P3 Reading | Resume at page, swipe, per-source library keys | March 2026 user stories US-06, US-08 and US-12 re-checked and met |

## 7. Decision log

| # | Decision | Why |
|---|---|---|
| D-01 | Vite + React SPA (the March PRD planned Next.js 14) | Reason not recorded; the repo began from a Vite template |
| D-02 | Browser storage only (the PRD planned Firebase) | Reason not recorded |
| D-03 | Vercel functions as CORS relays | Browsers block direct calls to most sources |
| D-04 | Several sources (the PRD listed this as a v1 non-goal) | Reason not recorded |
| D-05 | Image proxy limited to an allowlist of hosts | It fetched any URL |
| D-06 | npm is the only package manager | The bun lockfile had drifted from the npm one |
| D-07 | Removed the copied agent-skill pack and the unused Express server | Neither was part of the running app |

## 8. Open questions

- `ASSUMED:` the project stays a single-user PWA when picked up again.
- `ASSUMED:` Vercel stays the host; the VPS and Render options in the March PRD are dropped.
- `ASSUMED:` cross-device sync (Firebase) is not needed.
- Which sources are worth keeping, given most were failing on 2026-11-30?
- Should the repository get a licence?

## 9. Glossary

- **Source:** a site or API that supplies manga, wrapped by an adapter.
- **Relay / proxy:** a function in `api/` that fetches on the browser's behalf.
- **PWA:** a web app that can be installed to the home screen.
