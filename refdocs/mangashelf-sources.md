# Sources and references

Last updated: 2026-11-30

## Founding documents
- [reference/original-PRD.docx](reference/original-PRD.docx): March 2026 PRD
- [reference/technical-research-report.md](reference/technical-research-report.md): March 2026 research on Mihon, self-hosted servers and manga APIs
- [archive/2026-03-23-improvements-report.md](archive/2026-03-23-improvements-report.md): history only. **Do not trust it as a description of the code:** it names `*-v2` files and parallel downloads that are not in the repo

## Main libraries
React, Vite, React Router, TanStack Query, Tailwind CSS, shadcn/ui (Radix), Framer Motion, date-fns, `@consumet/extensions` (Mangakakalot and MangaReader scraping).

## Services

| Service | Used for | Key | State on 2026-11-30 |
|---|---|---|---|
| MangaDex API v5 | Main source | none | API works; covers get 403 through the proxy |
| Comick API | Source | none | Failing |
| Bato.to | Source | none | Failing |
| Mangakakalot, MangaReader | Sources through consumet | none | Failing |
| MangaPlus | Source, called from the browser | none | Failing |
| Vercel | Hosting and functions | account | Live |

## Considered and not used

| Option | Note |
|---|---|
| Next.js, Zustand, Firebase, next-pwa | Named in the March PRD; the code uses none of them |
| Komga, Kavita, Jikan, AniList | Studied in the research report |
