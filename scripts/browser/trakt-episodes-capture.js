// Trakt episode-level capture for /sync-watches. READ-ONLY.
//
// Run with mcp__chrome-devtools__evaluate_script on an app.trakt.tv tab where the
// user is logged in (the same session /sync-library uses).
//   sourcePath: <repo root>/scripts/browser/trakt-episodes-capture.js
//   filePath:   <repo root>/.trakt-episodes-<YYYY-MM-DD>.json   (gitignored)
//
// Every show with plays, plus per-episode watched flags from
// /shows/{id}/progress/watched (which lists aired episodes only). Output:
//   { kind:'trakt-episodes', capturedAt, watchedCount,
//     shows:[{ tmdb, trakt, slug, title, last, aired, completed,
//              seasons:[{ n, aired, eps:[[number, completed 1|0, lastWatchedAt|null]] }] }],
//     errs:[{ slug, err }] }
// or { error } when not logged in.
async () => {
  const k = Object.keys(localStorage).find((x) => x.startsWith('oidc.user:'));
  if (!k) return { error: 'no oidc.user key: not logged in to app.trakt.tv' };
  const clientId = k.split('oidc.user:https://auth.trakt.tv:')[1];
  const token = JSON.parse(localStorage[k]).access_token;
  const H = { Authorization: 'Bearer ' + token, 'trakt-api-key': clientId, 'trakt-api-version': '2' };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const get = async (p) => {
    for (let attempt = 0; attempt < 4; attempt++) {
      const r = await fetch('https://apiz.trakt.tv' + p, { headers: H });
      if (r.status === 429) { await sleep(1000 * (+(r.headers.get('retry-after') || 2) + attempt)); continue; }
      if (!r.ok) throw new Error(p + ' ' + r.status);
      return { body: await r.json(), pages: +(r.headers.get('x-pagination-page-count') || 1) };
    }
    throw new Error(p + ' 429 retries exhausted');
  };

  // Paginates at 100 by default (see CLAUDE.md): always pass limit and follow the page count.
  let watched;
  try {
    const w1 = await get('/users/me/watched/shows?page=1&limit=250');
    watched = w1.body;
    for (let p = 2; p <= w1.pages; p++) watched = watched.concat((await get('/users/me/watched/shows?page=' + p + '&limit=250')).body);
  } catch (e) { return { error: 'watched read failed (session expired?): ' + String(e && e.message || e) }; }

  const shows = [];
  const errs = [];
  let next = 0;
  const worker = async () => {
    while (next < watched.length) {
      const w = watched[next++];
      const ids = w.show.ids;
      try {
        const pr = (await get('/shows/' + ids.trakt + '/progress/watched?hidden=false&specials=false')).body;
        shows.push({
          tmdb: ids.tmdb, trakt: ids.trakt, slug: ids.slug, title: w.show.title, last: w.last_watched_at,
          aired: pr.aired, completed: pr.completed,
          seasons: (pr.seasons || []).map((s) => ({ n: s.number, aired: s.aired, eps: (s.episodes || []).map((e) => [e.number, e.completed ? 1 : 0, e.last_watched_at || null]) })),
        });
      } catch (e) { errs.push({ tmdb: ids.tmdb, slug: ids.slug, err: String(e && e.message || e) }); }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  return { kind: 'trakt-episodes', capturedAt: new Date().toISOString(), watchedCount: watched.length, shows, errs };
}
