# Preflight: MangaShelf

1. **Where are we?** Open `refdocs/STATUS.md`. Sources change on their own, so re-check live behaviour before trusting the table.
2. **What am I touching?** `src/pages` (screens), `src/lib/sources` (adapters), `api/` (relays), `vercel.json` (routing).
3. **Is there a plan?** Non-trivial work needs a plan and an execution doc (`/plan-feature`).
4. **Already decided?** Read `refdocs/changelog/DECISIONS.md`.
5. **Did I add or change a source or image host?** Then also update `ALLOWED_HOSTS` in `api/proxy-image.ts`, the registry in `src/lib/sources/index.ts`, and `vercel.json` if it needs a function. A missing host shows up only as broken images after deploy.
6. **Will I close properly?** Run `/session-end`.
