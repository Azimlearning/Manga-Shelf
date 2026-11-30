<div align="center">

<img src="docs/readme/logo.png" width="140" alt="MangaShelf logo">

# MangaShelf

**Your manga shelf, in the browser.**<br>
A personal manga reader web app for iPhone Safari, inspired by Mihon and Tachiyomi, which cannot be installed on iOS.

<p>
  <a href="https://manga-shelf-sigma.vercel.app"><img src="https://img.shields.io/badge/Live_demo-manga--shelf--sigma.vercel.app-22c980?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo manga-shelf-sigma.vercel.app"></a>
  <img src="https://img.shields.io/badge/Status-Parked_prototype-d29922?style=for-the-badge" alt="Status: parked prototype">
  <img src="https://img.shields.io/badge/Tests-13_passing-2ea44f?style=for-the-badge" alt="Tests 13 passing">
</p>

<sub>built with</sub>

<p>
  <img src="https://img.shields.io/badge/React_18-20232a?style=flat&logo=react&logoColor=61dafb" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-3178c6?style=flat&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite_5-646cff?style=flat&logo=vite&logoColor=white" alt="Vite 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS_3-06b6d4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/TanStack_Query-ff4154?style=flat&logo=reactquery&logoColor=white" alt="TanStack Query">
</p>

<p>
  <img src="https://img.shields.io/badge/shadcn%2Fui-000000?style=flat&logo=shadcnui&logoColor=white" alt="shadcn/ui">
  <img src="https://img.shields.io/badge/Vitest-6e9f18?style=flat&logo=vitest&logoColor=white" alt="Vitest">
  <img src="https://img.shields.io/badge/Vercel_Functions-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel Functions">
</p>

<sub>Personal project · Fakhrul Azim · parked since 30 November 2026</sub>

</div>

---

MangaShelf lets one reader search for manga, keep a library, read chapters in the browser and save chapters on the device. There are no accounts: everything is stored in the browser.

**Try it: [manga-shelf-sigma.vercel.app](https://manga-shelf-sigma.vercel.app)**. As of 30 November 2026, MangaDex search and reading work; cover images and the other sources do not.

> This project is parked. [refdocs/STATUS.md](refdocs/STATUS.md) says exactly what works, and [the first plan](refdocs/plans/2026-11-30-p0-restore.md) says where to start again. MangaShelf hosts no manga; content comes from third-party sources.

## What it does

| | |
|---|---|
| **Browse and search** | Search a source and open a title to see its chapters. |
| **Library** | Add titles, set a reading status, and see recently read chapters and a day streak. |
| **Reader** | Vertical scroll or page by page, right-to-left or left-to-right, on a dark, light or sepia background. |
| **Downloads** | Save a chapter's pages on the device (not re-tested; see limits below). |
| **Backup** | Export and import the library, history and settings as a JSON file. |

## Architecture

```mermaid
flowchart LR
    subgraph web["Browser · React + Vite"]
        pages["src/pages<br/>screens"]
        sources["src/lib/sources<br/>one adapter per source"]
        store[("localStorage<br/>+ IndexedDB")]
    end
    subgraph fn["Vercel functions · api/"]
        relay["mangadex · comick · bato · consumet<br/>request relays"]
        img["proxy-image<br/>allowlisted hosts only"]
    end
    ext["Manga sources"]
    pages --> sources
    pages --> store
    sources -- "/api" --> relay
    pages -- "images" --> img
    relay --> ext
    img --> ext
    sources -- "MangaPlus: direct" --> ext
```

Browsers block direct calls to most sources, so small functions relay them. The image relay fetches only known image hosts and returns only images.

## Measured results

Checked on 30 November 2026.

| What | Result |
|---|---|
| Unit tests (`npm run test`) | 13 pass (12 cover the image proxy, 1 is a placeholder) |
| Production build | Succeeds; one 530 kB JavaScript chunk (169 kB gzipped) |
| Lint (`npm run lint`) | Fails: 69 errors, 9 warnings |
| `npm audit` | 34 findings, 2 critical |
| Live sources | 1 of 6 working (MangaDex) |

## Honest limits

- Covers fail on the live site: the image proxy gets HTTP 403 from MangaDex. The cause is not diagnosed.
- Comick, Bato.to, Mangakakalot, MangaReader and MangaPlus were all failing.
- It is not a full offline app: there is no service worker.
- `npm run dev` shows the screens but cannot reach any source, because `/api` only runs on Vercel.
- No screen or source adapter has a test.
- The full list is in [refdocs/tech-debt.md](refdocs/tech-debt.md).

## Run it locally

Requirements: Node.js (checked with 24) and npm. No API keys are needed.

```bash
git clone https://github.com/Azimlearning/Manga-Shelf && cd Manga-Shelf
npm ci
npm run dev      # screens only, on http://localhost:8080
```

For working data locally the `api/` functions have to run too. `vercel dev` is the likely route but has not been tried; it is the first task of the [restore plan](refdocs/execution/2026-11-30-p0-restore.md).

## Tests

| What | Command |
|---|---|
| Unit | `npm run test` |
| Type check (app only) | `npx tsc --noEmit -p tsconfig.app.json` |
| Build | `npm run build` |
| Lint | `npm run lint` |

## Deployment

Hosted on Vercel. A push to `main` deploys the live site; [vercel.json](vercel.json) routes `/api/*` to the functions and everything else to the app.

## Repository layout

```text
api/            Vercel functions (request relays and image proxy)
src/pages/      screens
src/lib/        source adapters, library, offline storage
src/components/ shared UI
tests/          tests for the functions
refdocs/        status, plans, decisions, research
docs/readme/    pictures for this README
```

## Documentation

| Doc | What's in it |
|---|---|
| [`refdocs/STATUS.md`](refdocs/STATUS.md) | What works today |
| [`refdocs/mangashelf-PRD.md`](refdocs/mangashelf-PRD.md) | Scope, architecture, roadmap |
| [`refdocs/tech-debt.md`](refdocs/tech-debt.md) | Problems, improvements and best practices, ranked |
| [`refdocs/plans/`](refdocs/plans/README.md) | What to do next |
| [`refdocs/changelog/CHANGELOG.md`](refdocs/changelog/CHANGELOG.md) | Session log |
| [`CLAUDE.md`](CLAUDE.md) | Rules for AI-assisted sessions |

## Screens

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/readme/settings.jpg" width="300" alt="Settings screen with reading mode, direction, background, downloads and backup"><br><sub><b>Settings.</b> Reader options, downloads and backup. Browse and library shots are left out while covers are broken.</sub></td>
  </tr>
</table>

## Author

**Fakhrul Azim** · [@Azimlearning](https://github.com/Azimlearning)

## Licence

No open-source licence has been chosen yet, so all rights are reserved: © 2026 Fakhrul Azim.
