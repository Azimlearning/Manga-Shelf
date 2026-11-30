# Pre-ship checklist

## Every change
- [ ] It was actually run, and the result observed
- [ ] `npm run build`
- [ ] `npm run test`
- [ ] `npx tsc --noEmit -p tsconfig.app.json`
- [ ] `npm run lint` adds no new errors (it did not pass on 2026-11-30)
- [ ] No secrets or debug output in the diff
- [ ] CHANGELOG and STATUS updated

## New source or image host
- [ ] Host added to `ALLOWED_HOSTS` in `api/proxy-image.ts`
- [ ] Adapter registered in `src/lib/sources/index.ts`
- [ ] Function and `vercel.json` rewrite added if it needs a relay
- [ ] Search, chapters and pages checked on a deployment

## New dependency
- [ ] Recorded in `refdocs/mangashelf-sources.md`

## Before deploy

Pushing to `main` deploys the live site.

- [ ] The checks above pass
- [ ] After deploy: search, open a chapter, and confirm `/api/proxy-image?url=https://example.com/` returns 403
