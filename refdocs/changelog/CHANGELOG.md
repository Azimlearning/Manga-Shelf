# MangaShelf: Changelog

Add an entry after every session that changed code, made a decision or changed a plan. Newest first.

```
### YYYY-MM-DD: summary
- **Changed:**
- **Decided:**
- **Deviations:**
- **Verified:** commands actually run and their results
- **Known issues / next steps:**
```

---

### 2026-11-30: cleanup, security fix, docs, project parked
- **Changed:** Restricted `api/proxy-image.ts` to allowlisted hosts and image responses, with tests. Removed `.agents/`, `server.js` and the `start` script, two stray docx scripts, a broken Playwright config, both bun lockfiles and two stale agent worktrees. Moved `Refrence/` into `refdocs/reference/` and the March improvements report into `refdocs/archive/`. Added the doc system, README and `.claude/` config.
- **Decided:** D-05, D-06, D-07.
- **Deviations:** the project scaffold was done without an interview; unknowns are marked `ASSUMED:`.
- **Verified:** `npx vitest run` 13 passed; app type check clean; `npx vite build` succeeds. Live checks are in STATUS.md.
- **Noted, not changed:** a removed agent worktree had an uncommitted Comick pagination edit that `main` already contains. The archived improvements report describes `*-v2` files that are not in the repo.
- **Known issues / next steps:** covers, sources and local development are broken. Start at [the P0 plan](../plans/2026-11-30-p0-restore.md).
