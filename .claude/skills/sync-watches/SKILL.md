---
name: sync-watches
description: Two-way, add-only sync of watched EPISODES between the user's Trakt account and their JustWatch TV Show Tracking, through logged-in Chrome tabs. Anything marked watched in one gets marked in the other; nothing is ever un-marked. Use when the user asks to sync Trakt and JustWatch, says their JustWatch tracking is behind or out of date, or wants their watches in both apps without managing them twice.
---

# Sync Watches (Trakt ⇄ JustWatch)

The user logs episodes in both Trakt and JustWatch's TV Show Tracking. This skill
makes them agree, episode by episode. Neither app has a usable API key: both are
read and written through the user's logged-in browser sessions.

## Rules (settled with the user 2026-11-12, do not re-ask)

- **Two-way, add only.** An episode watched in either app gets marked watched in
  the other. Never un-mark anything, in either app.
- **Backfill: in-progress only.** A Trakt show not tracked on JustWatch is added
  only when it is part-watched, not dropped, and not in `data/stalled-shows.json`.
  Finished back-catalogue stays off JustWatch. The planner applies this.
- **Never improvise around a skipped show.** The planner skips shows whose episode
  numbering differs between the apps (Bluey, Lupin, Survivor). List them for the
  user. Do not hand-map episodes.
- This skill never touches the local DB. `/sync-library` reads Trakt progress
  into the DB; run it afterwards if the user wants `/platforms` updated.
- If any step prints `RESULT: FAIL` or a snippet returns `{error}`, STOP and show
  the user the exact output.

## Preflight

1. `TODAY=$(date +%F)` and `REPO=$(pwd)` (the repo root; DevTools paths must be
   absolute and inside the repo, because the scratchpad is refused).
2. `mcp__chrome-devtools__list_pages`. You need two tabs: one on `justwatch.com`
   and one on `app.trakt.tv`. Open any that is missing with `new_page`. If the
   DevTools tools error with "browser is already running", another Claude session
   holds Chrome. STOP and tell the user to finish or close that session.

## Step 1 — JustWatch capture (read-only)

On the justwatch.com tab: `navigate_page` with `type: reload` first (the login
token lasts about an hour and only refreshes on page load). Then `evaluate_script`:

- `sourcePath`: `$REPO/scripts/browser/justwatch-episodes-capture.js`
- `filePath`: `$REPO/.justwatch-episodes-$TODAY.json`

Check the saved file's head (`head -c 300`). If it holds `{"error": ...}`:
"not logged in" → STOP and ask the user to log in to justwatch.com in that tab.
"token rejected" → reload once and retry, then STOP.

## Step 2 — Trakt capture (read-only)

On the app.trakt.tv tab, `evaluate_script`:

- `sourcePath`: `$REPO/scripts/browser/trakt-episodes-capture.js`
- `filePath`: `$REPO/.trakt-episodes-$TODAY.json`

An `{error}` means the session expired → STOP and ask the user to log in again.
It takes about 1–2 minutes (one request per watched show).

## Step 3 — Plan

```
npx tsx scripts/watch-sync.ts
```

It refuses captures older than 3 hours. Re-capture rather than pass
`--allow-stale`: a stale Trakt capture is how a duplicate play gets pushed.

**If it prints `RESULT: CHECK-JUSTWATCH`:** some shows in progress on Trakt are on no
JustWatch tracking list, and reading their seen episodes needs the login. On the
justwatch.com tab, `evaluate_script` with:

- `sourcePath`: `$REPO/.watch-sync-check-justwatch.js` (read-only)
- `filePath`: `$REPO/.justwatch-untracked-$TODAY.json`

`{"error": "token rejected…"}` → reload the tab once and retry, then STOP. Then re-run
`npx tsx scripts/watch-sync.ts`. It must now print `RESULT: OK`; a second
`CHECK-JUSTWATCH` → STOP and show the output. This happens on most runs (every new
backfill candidate needs it), so it is not an error.

Read the table, the `SKIPPED` and `NOT ON JUSTWATCH` sections, and the `SUMMARY:`
line. If `toJustWatch=0` and `toTrakt=0`, report "already in sync" (plus any skipped
shows) and stop here.

## Step 4 — Confirm (STOP gate)

These are writes to the user's real accounts. Show the user the table and the
SUMMARY line, then ask once: "Push this?" WAIT for a yes. (Skip the question only
if the user already said in this conversation to push without asking.)

## Step 5 — Push

Run each push file the planner listed on `PUSH_FILES:`, on its own tab:

| File | Tab | Save result to (`filePath`) |
|------|-----|-----------------------------|
| `$REPO/.watch-sync-push-justwatch.js` | justwatch.com (**reload first**) | `$REPO/.watch-sync-result-justwatch-$TODAY.json` |
| `$REPO/.watch-sync-push-trakt.js` | app.trakt.tv | `$REPO/.watch-sync-result-trakt-$TODAY.json` |

Pass the file as `sourcePath`. Read each result:
- JustWatch: `ok` and `failed` counts. Any `failed` entries go in the report.
- Trakt: `added` should equal `sent`. `alreadyWatched` means the live re-check
  dropped episodes already on Trakt, which is fine. `notFound`, `lookupFailed` and
  `errors` go in the report.

## Step 6 — Verify

Repeat Steps 1–3. Expect `SUMMARY: toJustWatch=0 … toTrakt=0` apart from shows that
were skipped. Anything still pending after a clean push is a bug in the planner or
the snippets. Report it with the show names; do NOT push a second time.

**Expected, not a bug: finished shows leave JustWatch tracking.** When a push makes
every episode of an *ended* show seen, JustWatch takes the show off all three tracking
lists by itself (first run 2026-11-12: Veep, Parenthood, The Bear). Its episodes stay
seen (`seenState.progress` 100). So the re-capture can hold fewer new shows than the
push tracked. Only returning series stay on CAUGHT_UP. A part-watched ended show can
drop off too (Cunk on..., 2026-12-01: S2 seen, S1 not, tracked by the push, on no list
afterwards). The planner's `CHECK-JUSTWATCH` step reads such shows' seen episodes, so
they verify as in sync rather than being re-planned every run.

**Expected: a single show's episode read can fail on JustWatch's side**, e.g.
`resolver.findMergedTitle: no merge target found for tss…` (True Detective,
2026-11-12). The planner skips that show with a `WARNING:` line. If the show was not
in this run's plan, just mention it.

**Knock-on for `/sync-library`:** shows pushed to Trakt that the local DB has never
seen (most JustWatch-only shows) now appear on Trakt as watched. The next
`/sync-library` diff will list them as missing locally and offer them for import and
prediction. Tell the user this in the report.

## Report

```
JustWatch: +<eps> episodes on <shows> shows (<n> newly tracked), <failed> failed
Trakt:     +<added> episodes on <shows> shows (<alreadyWatched> already there)
Skipped (numbering differs, fix by hand): <titles>
Not on JustWatch: <titles>
Verify: <in sync | what is still pending>
```

## API notes (for when something breaks)

- JustWatch: `apis.justwatch.com/graphql` with `authorization: Bearer
  <localStorage['jw/user'].accessToken>` (Firebase, about 1h). Introspection is off;
  operation names come from the site's JS bundles. `setInSeenlist(input:{id, state,
  country})` takes an Episode (`tse…`), Season (`tss…`) or Show (`ts…`) id, and
  **`country` is required**. `setInTvShowTracking(input:{id, state})` adds a show.
  Lists: `tvShowTracking(viewType: CONTINUE_WATCHING|NOT_STARTED|CAUGHT_UP)`.
  `seenlistEntry` on an episode needs the login: the planner's own lookup of an
  untracked show is anonymous, which is why it hands seen state to the check snippet.
- Trakt: the same `apiz.trakt.tv` session as `/sync-library`. Writes go to
  `POST /sync/history`. History is a **play log**, so the push snippet re-reads live
  progress and drops any episode already watched before posting.
