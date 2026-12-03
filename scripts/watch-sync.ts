// @ts-nocheck
/**
 * Plan a two-way, ADD-ONLY watched-episode sync between Trakt and JustWatch.
 * Read-only: it writes local files, never the DB and never either service.
 * The pushes happen in the browser via the generated snippets (/sync-watches).
 *
 * Rules (decided with the user 2026-11-12):
 *  - An episode watched in either app gets marked watched in the other.
 *    Nothing is ever un-marked.
 *  - Shows tracked on JustWatch sync both ways, whatever their list.
 *  - A Trakt show NOT tracked on JustWatch is added there only when it is IN
 *    PROGRESS on Trakt (0 < completed < aired), not dropped locally, and not in
 *    data/stalled-shows.json. Finished back-catalogue stays off JustWatch.
 *    `--no-backfill` turns this off.
 *  - The JustWatch capture only reads the tracking lists, and the lookup this
 *    script does for an untracked show is anonymous, so it cannot see which of
 *    that show's episodes are already seen. When there are untracked candidates
 *    the planner stops with RESULT: CHECK-JUSTWATCH and writes
 *    .watch-sync-check-justwatch.js, a read-only snippet that reads their seen
 *    episodes with the user's login. Save its output to
 *    .justwatch-untracked-<date>.json and re-run. (Found 2026-12-01: JustWatch
 *    kept Cunk on... off every tracking list after a clean push, so each run
 *    re-planned the five episodes it had already marked seen.)
 *  - Episodes are matched on season/episode NUMBER. A show is SKIPPED (no ops in
 *    either direction) when the numbering does not line up: an episode to push
 *    is missing on the other side, or an earlier (non-latest) season has a
 *    different episode count. Bluey, Lupin and Survivor are the known cases.
 *    For shows with no Trakt plays, TMDB's season counts stand in for Trakt's.
 *  - Specials (season 0) are ignored.
 *
 * Inputs (newest by default, from the repo root):
 *   .justwatch-episodes-<date>.json  scripts/browser/justwatch-episodes-capture.js
 *   .trakt-episodes-<date>.json      scripts/browser/trakt-episodes-capture.js
 * Both must be under 3 hours old (`--allow-stale` overrides): a stale Trakt
 * capture is how a duplicate play gets pushed.
 *
 * Optional input: .justwatch-untracked-<date>.json (the check snippet's output,
 * same 3-hour limit; a stale one is ignored and the check is asked for again).
 *
 * Outputs (gitignored):
 *   .watch-sync-check-justwatch.js    only with RESULT: CHECK-JUSTWATCH; read-only,
 *                                     run on the justwatch.com tab
 *   .watch-sync-plan-<date>.json      the full plan
 *   .watch-sync-push-justwatch.js     run on the justwatch.com tab
 *   .watch-sync-push-trakt.js         run on the app.trakt.tv tab (re-checks live
 *                                     Trakt progress first, so it never adds a
 *                                     second play of an episode already watched)
 * A push file is deleted when its side has nothing to do, so a stale one can
 * never be re-run.
 *
 * Run: npx tsx scripts/watch-sync.ts [--jw file] [--trakt file] [--jw-untracked file] [--no-backfill] [--allow-stale]
 */
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import fs from 'fs';
const { db, shows } = require('../src/lib/db');

const MAX_AGE_H = 3;
const JW_GQL = 'https://apis.justwatch.com/graphql';
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
const d = new Date();
const TODAY = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function fail(msg) { console.log(`RESULT: FAIL — ${msg}`); process.exit(1); }

function newest(re) { return fs.readdirSync('.').filter((f) => re.test(f)).sort().pop() || null; }

// `optional`: a missing or stale file returns null instead of failing.
function load(file, kind, optional = false) {
  if (optional && (!file || !fs.existsSync(file))) return null;
  if (!file || !fs.existsSync(file)) fail(`missing ${kind} capture (expected .${kind}-<date>.json in the repo root)`);
  const raw = fs.readFileSync(file, 'utf8');
  let c;
  try { c = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)); } catch (e) { fail(`${file} is not JSON: ${raw.slice(0, 200)}`); }
  for (let i = 0; i < 3 && c && !c.kind && !c.error; i++) c = c.result ?? c.data ?? c.value ?? c;
  if (c.error) fail(`${file} holds an error: ${c.error}`);
  if (c.kind !== kind) fail(`${file} is not a ${kind} capture (kind=${c.kind})`);
  const ageH = (Date.now() - Date.parse(c.capturedAt)) / 36e5;
  console.log(`${kind}: ${file} (${c.shows.length} shows, ${c.errs.length} errors, captured ${ageH.toFixed(1)}h ago)`);
  if (optional && ageH > MAX_AGE_H && !flag('--allow-stale')) { console.log(`NOTE: ignoring ${file}: ${ageH.toFixed(1)}h old (max ${MAX_AGE_H}h)`); return null; }
  if (ageH > MAX_AGE_H && !flag('--allow-stale')) fail(`${file} is ${ageH.toFixed(1)}h old (max ${MAX_AGE_H}h): re-capture both sides`);
  return c;
}

const key = (s, e) => `${s}x${e}`;
const byNum = (a, b) => { const [s1, e1] = a.split('x').map(Number); const [s2, e2] = b.split('x').map(Number); return s1 - s2 || e1 - e2; };
function span(keys) {
  if (!keys.length) return '';
  const k = [...keys].sort(byNum);
  return k.length === 1 ? `S${k[0].replace('x', 'E')}` : `S${k[0].replace('x', 'E')}–S${k[k.length - 1].replace('x', 'E')}`;
}

async function jwPublic(query, variables) {
  const r = await fetch(JW_GQL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ query, variables }) });
  if (!r.ok) throw new Error(`JustWatch ${r.status}`);
  const j = await r.json();
  if (j.errors) throw new Error(JSON.stringify(j.errors[0]).slice(0, 200));
  return j.data;
}

// A Trakt show that is not tracked on JustWatch: find it by title, match on TMDB id.
async function jwLookup(title, tmdb) {
  const found = await jwPublic(
    `query S($f: TitleFilter!) { popularTitles(country: AU, filter: $f, first: 15) { edges { node { id content(country: AU, language: "en") { title externalIds { tmdbId } } } } } }`,
    { f: { searchQuery: title, objectTypes: ['SHOW'] } });
  const hit = found.popularTitles.edges.map((e) => e.node).find((n) => Number(n.content.externalIds?.tmdbId) === tmdb);
  if (!hit) return null;
  const node = (await jwPublic(
    `query N($id: ID!) { node(id: $id) { ... on Show { seasons { id content(country: AU, language: "en") { seasonNumber } episodes { id content(country: AU, language: "en") { episodeNumber isReleased } } } } } }`,
    { id: hit.id })).node;
  return {
    jwId: hit.id, tmdb, title: hit.content.title, list: '(not tracked)', watchlist: false,
    seasons: (node?.seasons || []).map((se) => ({ jwId: se.id, n: se.content.seasonNumber, eps: (se.episodes || []).map((ep) => [ep.id, ep.content.episodeNumber, ep.content.isReleased ? 1 : 0, null]) })),
  };
}

// Season episode counts from TMDB: the numbering stand-in for shows with no Trakt plays.
async function tmdbSeasons(tmdb) {
  const r = await fetch(`https://api.themoviedb.org/3/tv/${tmdb}?api_key=${process.env.TMDB_API_KEY}`);
  if (!r.ok) throw new Error(`TMDB ${r.status}`);
  const j = await r.json();
  return (j.seasons || []).filter((s) => s.season_number > 0).map((s) => ({ n: s.season_number, aired: s.episode_count }));
}

async function main() {
  const jw = load(opt('--jw') || newest(/^\.justwatch-episodes-.*\.json$/), 'justwatch-episodes');
  const tr = load(opt('--trakt') || newest(/^\.trakt-episodes-.*\.json$/), 'trakt-episodes');
  const backfill = !flag('--no-backfill');
  // Seen state for untracked shows, keyed by JustWatch show id: the show, or { err }.
  const untracked = new Map();
  const unt = load(opt('--jw-untracked') || newest(/^\.justwatch-untracked-.*\.json$/), 'justwatch-untracked', true);
  if (unt) {
    for (const s of unt.shows) untracked.set(s.jwId, s);
    for (const e of unt.errs) untracked.set(e.jwId, { err: e.err });
  }
  const needCheck = [];

  const local = await db.select({ tmdbId: shows.tmdbId, title: shows.title, dropped: shows.dropped }).from(shows);
  const localBy = new Map(local.map((s) => [s.tmdbId, s]));
  const stalled = new Set((JSON.parse(fs.readFileSync('data/stalled-shows.json', 'utf8')).titles || []).map((t) => t.toLowerCase()));

  const jwErr = new Set(jw.errs.map((e) => e.jwId));
  // A failed progress fetch leaves the show out of tr.shows; without this it would look
  // like a show with no Trakt plays.
  const trErr = new Set(tr.errs.map((e) => e.tmdb).filter((t) => t != null));
  const jwBy = new Map();
  const warnings = [];
  for (const s of jw.shows) {
    if (s.tmdb == null) { warnings.push(`JustWatch show without a TMDB id, skipped: ${s.title}`); continue; }
    if (jwBy.has(s.tmdb)) { warnings.push(`two JustWatch entries for TMDB ${s.tmdb} (${s.title}); using the first`); continue; }
    jwBy.set(s.tmdb, s);
  }
  const trBy = new Map(tr.shows.filter((s) => s.tmdb != null).map((s) => [s.tmdb, s]));
  for (const e of tr.errs) warnings.push(`Trakt progress fetch failed for ${e.slug}: ${e.err} (show skipped)`);
  for (const e of jw.errs) warnings.push(`JustWatch episode fetch failed for ${e.title}: ${e.err} (show skipped)`);

  const toJustWatch = [], toTrakt = [], skipped = [], notOnJustWatch = [], table = [];

  const candidates = new Set([...jwBy.keys()]);
  if (backfill) {
    for (const t of trBy.values()) {
      if (jwBy.has(t.tmdb)) continue;
      const inProgress = t.completed > 0 && t.completed < t.aired;
      const loc = localBy.get(t.tmdb);
      if (inProgress && !loc?.dropped && !stalled.has(t.title.toLowerCase()) && !(loc && stalled.has(loc.title.toLowerCase()))) candidates.add(t.tmdb);
    }
  }

  for (const tmdb of candidates) {
    let J = jwBy.get(tmdb);
    const T = trBy.get(tmdb);
    const title = J?.title || T?.title;
    if (J && jwErr.has(J.jwId)) continue;
    if (trErr.has(tmdb)) continue;
    if (!J && !T) continue;
    if (!J) {
      try { J = await jwLookup(T.title, tmdb); } catch (e) { warnings.push(`JustWatch lookup failed for ${T.title}: ${e.message}`); continue; }
      if (!J) { notOnJustWatch.push({ tmdb, title }); continue; }
      // The anonymous lookup has no seen state: take the episodes from the check.
      const checked = untracked.get(J.jwId);
      if (!checked) { needCheck.push({ tmdb, title: J.title, jwId: J.jwId }); continue; }
      if (checked.err) { warnings.push(`JustWatch seen-state check failed for ${J.title}: ${checked.err} (show skipped)`); continue; }
      J = { ...J, seasons: checked.seasons };
    }

    // JustWatch side
    const jAll = new Map();     // key -> episode jwId
    const jSeen = new Map();    // key -> seenAt
    const jReleased = new Map(); // season -> released count
    const jSeasons = new Map(); // season -> {jwId, eps}
    for (const se of J.seasons) {
      if (!(se.n > 0)) continue;
      jSeasons.set(se.n, se);
      jReleased.set(se.n, se.eps.filter((e) => e[2]).length);
      for (const [id, num, released, seenAt] of se.eps) {
        if (num == null) continue;
        jAll.set(key(se.n, num), id);
        if (seenAt) jSeen.set(key(se.n, num), seenAt);
      }
    }

    // Trakt side (or TMDB numbering when Trakt has no plays)
    const tAll = new Set(), tWatched = new Map(), tAired = new Map();
    let numberingSource = 'Trakt';
    if (T) {
      for (const se of T.seasons) {
        if (!(se.n > 0)) continue;
        tAired.set(se.n, se.aired);
        for (const [num, done, at] of se.eps) { tAll.add(key(se.n, num)); if (done) tWatched.set(key(se.n, num), at); }
      }
    } else {
      numberingSource = 'TMDB';
      if (!jSeen.size) continue; // nothing watched anywhere
      let seasons;
      try { seasons = await tmdbSeasons(tmdb); } catch (e) { warnings.push(`TMDB season lookup failed for ${title}: ${e.message}`); continue; }
      for (const se of seasons) { tAired.set(se.n, se.aired); for (let e = 1; e <= se.aired; e++) tAll.add(key(se.n, e)); }
    }

    const jwNeeds = [...tWatched.keys()].filter((k) => !jSeen.has(k));
    const traktNeeds = [...jSeen.keys()].filter((k) => !tWatched.has(k) && jAll.has(k));
    if (!jwNeeds.length && !traktNeeds.length) continue;

    // Numbering guard
    const problems = [];
    const latest = Math.max(0, ...jSeasons.keys(), ...tAired.keys());
    const involved = new Set([...jwNeeds, ...traktNeeds].map((k) => Number(k.split('x')[0])));
    for (const s of involved) {
      const jc = jReleased.get(s) ?? 0, tc = tAired.get(s) ?? 0;
      if (s < latest && jc !== tc) problems.push(`S${s} has ${jc} eps on JustWatch vs ${tc} on ${numberingSource}`);
    }
    const missingOnJw = jwNeeds.filter((k) => !jAll.has(k));
    const missingOnTrakt = traktNeeds.filter((k) => !tAll.has(k));
    if (missingOnJw.length) problems.push(`JustWatch has no ${span(missingOnJw)} (${missingOnJw.length} eps)`);
    if (missingOnTrakt.length) problems.push(`${numberingSource} has no ${span(missingOnTrakt)} (${missingOnTrakt.length} eps)`);
    if (problems.length) {
      skipped.push({ tmdb, title, jwNeeds: jwNeeds.length, traktNeeds: traktNeeds.length, reasons: problems });
      continue;
    }

    const newlyTracked = !jwBy.has(tmdb);
    if (jwNeeds.length) {
      // Whole-season mark when every episode of the JW season is released, unseen, and needed.
      const need = new Set(jwNeeds);
      const ids = [];
      const covered = new Set();
      for (const [n, se] of jSeasons) {
        const keys = se.eps.filter((e) => e[1] != null).map((e) => key(n, e[1]));
        if (keys.length && se.eps.every((e) => e[2] && !e[3]) && keys.every((k) => need.has(k))) { ids.push(se.jwId); keys.forEach((k) => covered.add(k)); }
      }
      for (const k of [...need].sort(byNum)) if (!covered.has(k)) ids.push(jAll.get(k));
      toJustWatch.push({ tmdb, title, track: newlyTracked ? J.jwId : null, ids, episodes: jwNeeds.length, span: span(jwNeeds) });
    }
    if (traktNeeds.length) {
      toTrakt.push({ tmdb, trakt: T?.trakt ?? null, title, eps: traktNeeds.sort(byNum).map((k) => { const [s, e] = k.split('x').map(Number); return [s, e, jSeen.get(k)]; }), span: span(traktNeeds) });
    }
    table.push(`| ${title} | ${J.list}${newlyTracked ? ' → add' : ''} | ${jwNeeds.length ? `+${jwNeeds.length} (${span(jwNeeds)})` : ''} | ${traktNeeds.length ? `+${traktNeeds.length} (${span(traktNeeds)})` : ''} |`);
  }

  const jwFile = '.watch-sync-push-justwatch.js', trFile = '.watch-sync-push-trakt.js', checkFile = '.watch-sync-check-justwatch.js';

  // ---- untracked shows whose seen episodes are unknown: no plan until they are read
  if (needCheck.length) {
    for (const f of [jwFile, trFile]) if (fs.existsSync(f)) fs.unlinkSync(f); // never leave an older plan's push runnable
    fs.writeFileSync(checkFile, justwatchCheckSource(needCheck));
    for (const w of warnings) console.log(`WARNING: ${w}`);
    console.log(`\nNEEDS A JUSTWATCH CHECK (in progress on Trakt, not on a JustWatch tracking list; reading their seen episodes needs the login):`);
    for (const s of needCheck) console.log(`  ${s.title} [${s.tmdb}] ${s.jwId}`);
    console.log(`\nCHECK_FILE: ${checkFile}`);
    console.log(`SUMMARY: needCheck=${needCheck.length} warnings=${warnings.length}`);
    console.log(`RESULT: CHECK-JUSTWATCH — run ${checkFile} on the justwatch.com tab, save it to .justwatch-untracked-${TODAY}.json, then re-run this planner`);
    process.exit(0);
  }
  if (fs.existsSync(checkFile)) fs.unlinkSync(checkFile);

  // ---- report
  for (const w of warnings) console.log(`WARNING: ${w}`);
  console.log(`\n| Show | JustWatch list | → JustWatch | → Trakt |\n|---|---|---|---|`);
  console.log(table.sort().join('\n') || '| (nothing to sync) | | | |');
  if (skipped.length) {
    console.log(`\nSKIPPED (episode numbering does not line up; fix these by hand):`);
    for (const s of skipped) console.log(`  ${s.title} [${s.tmdb}]: would be +${s.jwNeeds} → JustWatch, +${s.traktNeeds} → Trakt — ${s.reasons.join('; ')}`);
  }
  if (notOnJustWatch.length) console.log(`\nNOT ON JUSTWATCH (in progress on Trakt, no JustWatch title with that TMDB id): ${notOnJustWatch.map((s) => s.title).join(', ')}`);

  const plan = { plannedAt: new Date().toISOString(), justwatchCapture: jw.capturedAt, traktCapture: tr.capturedAt, toJustWatch, toTrakt, skipped, notOnJustWatch, warnings };
  const planFile = `.watch-sync-plan-${TODAY}.json`;
  fs.writeFileSync(planFile, JSON.stringify(plan, null, 2));

  const pushFiles = [];
  if (toJustWatch.length) {
    fs.writeFileSync(jwFile, justwatchPushSource(toJustWatch.map(({ tmdb, title, track, ids }) => ({ tmdb, title, track, ids })), planFile));
    pushFiles.push(jwFile);
  } else if (fs.existsSync(jwFile)) fs.unlinkSync(jwFile);
  if (toTrakt.length) {
    fs.writeFileSync(trFile, traktPushSource(toTrakt.map(({ tmdb, trakt, title, eps }) => ({ tmdb, trakt, title, eps })), planFile));
    pushFiles.push(trFile);
  } else if (fs.existsSync(trFile)) fs.unlinkSync(trFile);

  const jwEps = toJustWatch.reduce((n, s) => n + s.episodes, 0);
  const trEps = toTrakt.reduce((n, s) => n + s.eps.length, 0);
  const added = toJustWatch.filter((s) => s.track).length;
  console.log(`\nPLAN_FILE: ${planFile}`);
  console.log(`PUSH_FILES: ${pushFiles.join(' ') || '(none)'}`);
  console.log(`SUMMARY: toJustWatch=${jwEps} eps/${toJustWatch.length} shows (${added} newly tracked, ${toJustWatch.reduce((n, s) => n + s.ids.length, 0)} calls) toTrakt=${trEps} eps/${toTrakt.length} shows skipped=${skipped.length} notOnJustWatch=${notOnJustWatch.length} warnings=${warnings.length}`);
  console.log('RESULT: OK');
  process.exit(0);
}

function justwatchCheckSource(list) {
  return `// GENERATED by scripts/watch-sync.ts — do not edit, re-run the planner.
// Run on a logged-in justwatch.com tab. READ-ONLY. Reads the seen episodes of shows
// that are not on any TV Show Tracking list, which the capture cannot see.
// Save the output to <repo root>/.justwatch-untracked-<YYYY-MM-DD>.json.
async () => {
  const SHOWS = ${JSON.stringify(list)};
  let u = null; try { u = JSON.parse(localStorage['jw/user'] || 'null'); } catch (e) {}
  const token = u && (u.accessToken || (u.user && u.user.accessToken));
  if (!token) return { error: 'no jw/user accessToken: not logged in to justwatch.com' };
  const H = { 'content-type': 'application/json', authorization: 'Bearer ' + token, 'app-version': '4.1.0-web-web', 'device-id': u.jwId || '' };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const gql = async (query, variables) => {
    for (let a = 0; a < 4; a++) {
      const r = await fetch('https://apis.justwatch.com/graphql', { method: 'POST', headers: H, body: JSON.stringify({ query, variables }) });
      if (r.status === 401 || r.status === 403) throw new Error('AUTH ' + r.status);
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (a + 1)); continue; }
      const j = await r.json();
      if (j.errors) throw new Error(JSON.stringify(j.errors[0]).slice(0, 300));
      return j.data;
    }
    throw new Error('retries exhausted');
  };
  const EPQ = 'query E($id: ID!) { node(id: $id) { ... on Show { seasons { id content(country: AU, language: "en") { seasonNumber } episodes { id seenlistEntry { createdAt } content(country: AU, language: "en") { episodeNumber isReleased } } } } } }';
  const shows = [], errs = [];
  for (const s of SHOWS) {
    try {
      const node = (await gql(EPQ, { id: s.jwId })).node;
      shows.push({ jwId: s.jwId, tmdb: s.tmdb, title: s.title, seasons: (node && node.seasons || []).map((se) => ({
        jwId: se.id, n: se.content.seasonNumber,
        eps: (se.episodes || []).map((ep) => [ep.id, ep.content.episodeNumber, ep.content.isReleased ? 1 : 0, ep.seenlistEntry ? ep.seenlistEntry.createdAt : null]),
      })) });
    } catch (e) {
      const msg = String(e && e.message || e);
      if (msg.startsWith('AUTH')) return { error: 'token rejected (' + msg + '): reload the justwatch.com tab and run again' };
      errs.push({ jwId: s.jwId, title: s.title, err: msg });
    }
  }
  return { kind: 'justwatch-untracked', capturedAt: new Date().toISOString(), country: 'AU', shows, errs };
}
`;
}

function justwatchPushSource(ops, planFile) {
  return `// GENERATED by scripts/watch-sync.ts from ${planFile} — do not edit, re-run the planner.
// Run on a logged-in justwatch.com tab (reload it first). WRITES to the user's JustWatch account.
async () => {
  const OPS = ${JSON.stringify(ops)};
  let u = null; try { u = JSON.parse(localStorage['jw/user'] || 'null'); } catch (e) {}
  const token = u && (u.accessToken || (u.user && u.user.accessToken));
  if (!token) return { error: 'no jw/user accessToken: not logged in to justwatch.com' };
  const H = { 'content-type': 'application/json', authorization: 'Bearer ' + token, 'app-version': '4.1.0-web-web', 'device-id': u.jwId || '' };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const gql = async (query, variables) => {
    for (let a = 0; a < 4; a++) {
      const r = await fetch('https://apis.justwatch.com/graphql', { method: 'POST', headers: H, body: JSON.stringify({ query, variables }) });
      if (r.status === 401 || r.status === 403) throw new Error('AUTH ' + r.status);
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (a + 1)); continue; }
      const j = await r.json();
      if (j.errors) throw new Error(JSON.stringify(j.errors[0]).slice(0, 200));
      return j.data;
    }
    throw new Error('retries exhausted');
  };
  const TRACK = 'mutation T($input: SetInTitleListInput!) { setInTvShowTracking(input: $input) { title { id } } }';
  const SEEN = 'mutation S($input: SetInSeenlistInput!) { setInSeenlist(input: $input) { title { id } } }';
  const shows = []; let ok = 0, failed = 0;
  for (const op of OPS) {
    const res = { tmdb: op.tmdb, title: op.title, ok: 0, failed: [] };
    try { if (op.track) await gql(TRACK, { input: { id: op.track, state: true } }); }
    catch (e) { if (String(e.message).startsWith('AUTH')) return { error: 'token rejected: reload the justwatch.com tab and run again', partial: shows }; res.failed.push({ id: op.track, err: 'track: ' + e.message }); }
    let i = 0;
    const worker = async () => { while (i < op.ids.length) { const id = op.ids[i++]; try { await gql(SEEN, { input: { id, state: true, country: 'AU' } }); res.ok++; } catch (e) { res.failed.push({ id, err: String(e.message) }); } } };
    await Promise.all([worker(), worker(), worker()]);
    ok += res.ok; failed += res.failed.length; shows.push(res);
    if (res.failed.some((f) => String(f.err).startsWith('AUTH'))) return { error: 'token rejected mid-run: reload the justwatch.com tab, re-capture, re-plan', partial: shows };
  }
  return { kind: 'justwatch-push', pushedAt: new Date().toISOString(), plan: ${JSON.stringify(planFile)}, ok, failed, shows };
}
`;
}

function traktPushSource(ops, planFile) {
  return `// GENERATED by scripts/watch-sync.ts from ${planFile} — do not edit, re-run the planner.
// Run on a logged-in app.trakt.tv tab. WRITES watch history to the user's Trakt account.
// Re-reads live progress first and drops any episode already watched: Trakt history
// is a play log, so re-adding a watched episode would record a second play.
async () => {
  const OPS = ${JSON.stringify(ops)};
  const k = Object.keys(localStorage).find((x) => x.startsWith('oidc.user:'));
  if (!k) return { error: 'no oidc.user key: not logged in to app.trakt.tv' };
  const clientId = k.split('oidc.user:https://auth.trakt.tv:')[1];
  const token = JSON.parse(localStorage[k]).access_token;
  const H = { Authorization: 'Bearer ' + token, 'trakt-api-key': clientId, 'trakt-api-version': '2', 'content-type': 'application/json' };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const call = async (method, p, body) => {
    for (let a = 0; a < 4; a++) {
      const r = await fetch('https://apiz.trakt.tv' + p, { method, headers: H, body: body ? JSON.stringify(body) : undefined });
      if (r.status === 429) { await sleep(1000 * (+(r.headers.get('retry-after') || 2) + a)); continue; }
      if (!r.ok) throw new Error(method + ' ' + p + ' ' + r.status);
      return r.json();
    }
    throw new Error(method + ' ' + p + ' 429 retries exhausted');
  };
  const items = [], alreadyWatched = [], lookupFailed = [], errors = [];
  for (const op of OPS) {
    try {
      let trakt = op.trakt;
      if (!trakt) { const hits = await call('GET', '/search/tmdb/' + op.tmdb + '?type=show'); trakt = hits[0] && hits[0].show.ids.trakt; }
      if (!trakt) { lookupFailed.push(op.title); continue; }
      const live = await call('GET', '/shows/' + trakt + '/progress/watched?hidden=false&specials=false');
      const done = new Set();
      for (const s of live.seasons || []) for (const e of s.episodes || []) if (e.completed) done.add(s.number + 'x' + e.number);
      const eps = op.eps.filter(([s, e]) => !done.has(s + 'x' + e));
      if (eps.length < op.eps.length) alreadyWatched.push(op.title + ' (' + (op.eps.length - eps.length) + ')');
      if (!eps.length) continue;
      const seasons = {};
      for (const [s, e, at] of eps) (seasons[s] = seasons[s] || []).push(at ? { number: e, watched_at: at } : { number: e });
      items.push({ title: op.title, count: eps.length, body: { ids: { trakt }, seasons: Object.entries(seasons).map(([n, episodes]) => ({ number: +n, episodes })) } });
    } catch (e) { errors.push(op.title + ': ' + e.message); }
  }
  let added = 0; const notFound = [];
  for (let i = 0; i < items.length; i += 20) {
    const chunk = items.slice(i, i + 20);
    try {
      const r = await call('POST', '/sync/history', { shows: chunk.map((c) => c.body) });
      added += (r.added && r.added.episodes) || 0;
      const nf = r.not_found || {};
      for (const kind of ['shows', 'seasons', 'episodes']) for (const x of nf[kind] || []) notFound.push(kind + ': ' + JSON.stringify(x).slice(0, 160));
    } catch (e) { errors.push('POST chunk ' + (i / 20) + ': ' + e.message + ' [' + chunk.map((c) => c.title).join(', ') + ']'); }
  }
  return { kind: 'trakt-push', pushedAt: new Date().toISOString(), plan: ${JSON.stringify(planFile)}, planned: OPS.reduce((n, o) => n + o.eps.length, 0), sent: items.reduce((n, c) => n + c.count, 0), added, alreadyWatched, lookupFailed, notFound, errors };
}
`;
}

main().catch((e) => fail(e.stack || e.message));
