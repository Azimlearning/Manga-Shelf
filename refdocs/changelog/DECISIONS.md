# Architectural decisions

Format: **Decision**, **Why**, **Trade-off**. Ids match section 7 of the PRD. D-01 to D-04 were read from the code on 2026-11-30; D-01, D-02 and D-04 have no recorded reason.

## D-03: Vercel functions relay source requests
**Why:** browsers block cross-origin calls to most sources. **Trade-off:** local development needs a way to run the functions, and sites may block Vercel's servers.

## D-05: the image proxy accepts only allowlisted hosts
**Why:** it fetched any URL and returned it with the upstream content type, so anyone could serve HTML from the app's domain. **Trade-off:** a source with a new image host gets 403 until the host is added to `ALLOWED_HOSTS`. Mangakakalot and MangaReader image hosts are not listed; both sources were already failing.

## D-06: npm only
**Why:** `bun.lock` did not include `@consumet/extensions` while `package-lock.json` did. **Trade-off:** none known.

## D-07: removed `.agents/` and `server.js`
**Why:** `.agents/` was a copy of a separate personal skill pack; `server.js` imported packages missing from `package.json`, so it could not run. **Trade-off:** no self-hosted server path. Both can be restored from commit `09ac6ec`, for example `git checkout 09ac6ec -- .agents`.

## Working assumptions (`ASSUMED:`)

- A single-user PWA remains the goal.
- Vercel remains the host.
- No cross-device sync is needed.
