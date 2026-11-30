# MangaShelf: Claude context

> Personal manga reader web app for iPhone Safari. Parked on 2026-11-30. Start with `refdocs/STATUS.md`, then run through `.claude/memory/preflight.md`.

## Order of authority (surface conflicts; do not resolve them silently)
1. `refdocs/STATUS.md`: where we are
2. `refdocs/mangashelf-PRD.md`: what and why
3. `refdocs/changelog/DECISIONS.md`: settled calls
4. `refdocs/plans/`, then `refdocs/execution/`
5. `refdocs/tech-debt.md`, `refdocs/guides/`, `refdocs/mangashelf-sources.md`

`refdocs/archive/` is history, not fact.

## Mandatory rules
1. Add a changelog entry after any session that changed code or a decision.
2. Non-trivial feature: plan doc and execution doc before code.
3. New design decision: add it to DECISIONS.md. Mark guesses `ASSUMED:`.
4. If work differs from the plan, edit the execution doc.
5. Commit or push only when asked. Pushing to `main` deploys the live site.

## Hard constraints
- The image proxy fetches only hosts in `ALLOWED_HOSTS` and returns only raster images. Never widen it to any URL.
- No manga content is stored in the repo or on a server.
- No ads or paid features (MangaDex policy).
- Free tiers only. Single user, no accounts.

## Stack
Vite, React 18, TypeScript, Tailwind, shadcn/ui, TanStack Query, Vitest, npm. Vercel functions in `api/`. A single app.

## Running it

| What | Command | Notes |
|---|---|---|
| Install | `npm ci` | |
| UI only | `npm run dev` | port 8080; `/api` does not work |
| Test | `npm run test` | |
| Type check | `npx tsc --noEmit -p tsconfig.app.json` | does not cover `api/` |
| Build | `npm run build` | |
| Lint | `npm run lint` | had errors on 2026-11-30 |

## Build sequence
P0 restore, P1 trim, P2 offline, P3 reading gaps. Do not start a phase until the one before works end to end.

## When blocked
Check the PRD's open questions. Otherwise record an `ASSUMED:`, take the simpler and cheaper option, and raise it.
