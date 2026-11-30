# Environment setup

Last updated: 2026-11-30

## Required variables

None: no API keys are needed. Add the first one here and to a new `.env.example` in the same commit. `.env*` is git-ignored.

## Setup

```bash
npm ci
npm run test
npm run build
```

`npm run dev` starts the UI, but `/api/*` does not work under it (see [STATUS.md](../STATUS.md)). Fixing that is P0 task 1.

Anything built into the browser bundle is public, so a secret must stay in a function under `api/`.
