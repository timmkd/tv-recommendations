// JustWatch episode-level capture for /sync-watches. READ-ONLY.
//
// Run with mcp__chrome-devtools__evaluate_script on a justwatch.com tab where the
// user is logged in. RELOAD the tab first: the Firebase token in localStorage
// expires after ~1 hour and is only refreshed on page load.
//   sourcePath: <repo root>/scripts/browser/justwatch-episodes-capture.js
//   filePath:   <repo root>/.justwatch-episodes-<YYYY-MM-DD>.json   (gitignored)
//
// Reads all three TV Show Tracking lists, then every tracked show's episodes with
// their seen state. Output:
//   { kind:'justwatch-episodes', capturedAt, country, listCounts,
//     shows:[{ jwId, tmdb, title, list, watchlist,
//              seasons:[{ jwId, n, eps:[[episodeJwId, number, released 1|0, seenAt|null]] }] }],
//     errs:[{ jwId, title, err }] }
// or { error } when not logged in / token expired.
async () => {
  const COUNTRY = 'AU';
  let u = null;
  try { u = JSON.parse(localStorage['jw/user'] || 'null'); } catch (e) { /* fall through */ }
  const token = u && (u.accessToken || (u.user && u.user.accessToken));
  if (!token) return { error: 'no jw/user accessToken: not logged in to justwatch.com' };
  const H = { 'content-type': 'application/json', authorization: 'Bearer ' + token, 'app-version': '4.1.0-web-web', 'device-id': u.jwId || '' };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const gql = async (query, variables) => {
    for (let attempt = 0; attempt < 4; attempt++) {
      const r = await fetch('https://apis.justwatch.com/graphql', { method: 'POST', headers: H, body: JSON.stringify({ query, variables }) });
      if (r.status === 401 || r.status === 403) throw new Error('AUTH ' + r.status);
      if (r.status === 429 || r.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
      const j = await r.json();
      if (j.errors) throw new Error(JSON.stringify(j.errors[0]).slice(0, 300));
      return j.data;
    }
    throw new Error('retries exhausted');
  };

  const LISTQ = `query L($viewType: TvShowTrackingType!, $cursor: String) {
    tvShowTracking(after: $cursor, country: ${COUNTRY}, first: 100, viewType: $viewType, sortBy: LAST_ADDED) {
      pageInfo { endCursor hasNextPage }
      edges { node { id content(country: ${COUNTRY}, language: "en") { title externalIds { tmdbId } } watchlistEntryV2 { createdAt } } }
    } }`;
  const shows = [];
  const listCounts = {};
  try {
    for (const viewType of ['CONTINUE_WATCHING', 'NOT_STARTED', 'CAUGHT_UP']) {
      let cursor = null; listCounts[viewType] = 0;
      for (let page = 0; page < 50; page++) {
        const t = (await gql(LISTQ, { viewType, cursor })).tvShowTracking;
        for (const e of t.edges) {
          const n = e.node; listCounts[viewType]++;
          const tmdb = n.content.externalIds && n.content.externalIds.tmdbId ? Number(n.content.externalIds.tmdbId) : null;
          shows.push({ jwId: n.id, tmdb, title: n.content.title, list: viewType, watchlist: !!n.watchlistEntryV2, seasons: [] });
        }
        if (!t.pageInfo.hasNextPage) break;
        cursor = t.pageInfo.endCursor;
      }
    }
  } catch (e) {
    const msg = String(e && e.message || e);
    return { error: msg.startsWith('AUTH') ? 'token rejected (' + msg + '): reload the justwatch.com tab and run again' : 'list read failed: ' + msg };
  }

  const EPQ = `query E($id: ID!) { node(id: $id) { ... on Show { seasons {
      id content(country: ${COUNTRY}, language: "en") { seasonNumber }
      episodes { id seenlistEntry { createdAt } content(country: ${COUNTRY}, language: "en") { episodeNumber isReleased } } } } } }`;
  const errs = [];
  let next = 0;
  const worker = async () => {
    while (next < shows.length) {
      const s = shows[next++];
      try {
        const node = (await gql(EPQ, { id: s.jwId })).node;
        s.seasons = (node && node.seasons || []).map((se) => ({
          jwId: se.id,
          n: se.content.seasonNumber,
          eps: (se.episodes || []).map((ep) => [ep.id, ep.content.episodeNumber, ep.content.isReleased ? 1 : 0, ep.seenlistEntry ? ep.seenlistEntry.createdAt : null]),
        }));
      } catch (e) { errs.push({ jwId: s.jwId, title: s.title, err: String(e && e.message || e) }); }
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  return { kind: 'justwatch-episodes', capturedAt: new Date().toISOString(), country: COUNTRY, listCounts, shows, errs };
}
