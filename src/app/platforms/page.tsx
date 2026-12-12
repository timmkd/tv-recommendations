import { Fragment } from 'react';
import { getPlatformReport } from '@/lib/platforms-report';
import { FREE_PLATFORMS, MAX_ALIAS, isWorthIt, worthItRows, tier35Rows, type Grade, type PlatformShowRow, type PlatformSummary } from '@/lib/platforms';
import { ShowModalProvider, ShowRow, ShowTitle } from '@/components/ShowModalProvider';
import { FALLBACK_NAMES, Score, Binge, ModeBadge, isLive } from './parts';
import WatchNext from './WatchNext';

export const dynamic = 'force-dynamic';

const GRADE_COLORS: Record<Grade, string> = {
  'A': 'bg-emerald-600', 'A-': 'bg-emerald-700', 'B+': 'bg-lime-700', 'B': 'bg-lime-800',
  'C+': 'bg-amber-700', 'C': 'bg-amber-800', 'D+': 'bg-red-800', 'D': 'bg-red-900',
};

type AlsoOn = Record<number, string[]>;

function ShelfRow({ r, alsoOnMap, name }: { r: PlatformShowRow; alsoOnMap: AlsoOn; name: (slug: string) => string }) {
  const alsoOn = (alsoOnMap[r.tmdbId] || []).filter((p) => p !== r.platform);
  return (
    <ShowRow as="li" tmdbId={r.tmdbId} className="flex items-center gap-2 py-1.5 px-1 -mx-1 rounded border-b border-gray-800 last:border-0 text-sm hover:bg-gray-700/50">
      <Score r={r} />
      <span className="text-xs"><Binge r={r} /></span>
      <ShowTitle tmdbId={r.tmdbId} className="text-white truncate min-w-0">{r.title}</ShowTitle>
      <span className="text-gray-500 text-xs">{r.year}</span>
      <ModeBadge mode={r.watchMode} />
      {r.exclusiveToPlatform && <span className="px-1.5 py-0.5 rounded text-[10px] bg-gray-700 text-gray-300">exclusive</span>}
      <span className="ml-auto text-[11px] text-gray-500 whitespace-nowrap">
        {r.numberOfSeasons ? `${r.numberOfSeasons}s` : ''}
        {alsoOn.length ? ` · also ${alsoOn.map(name).join(', ')}` : ''}
      </span>
    </ShowRow>
  );
}

function PlatformSection({ s, rows, alsoOnMap, name }: { s: PlatformSummary; rows: PlatformShowRow[]; alsoOnMap: AlsoOn; name: (slug: string) => string }) {
  const worth = worthItRows(rows);
  const live = worth.filter(isLive);
  const cold = worth.filter((r) => !isLive(r));
  const tail = tier35Rows(rows);
  const status = s.subscribed ? 'Subscribed' : FREE_PLATFORMS.has(s.platform) ? 'Free' : 'Not subscribed';
  return (
    <details id={s.platform} open={s.subscribed} className={`rounded-lg ring-1 ${s.subscribed ? 'ring-emerald-700/60 bg-gray-800/80' : 'ring-gray-700 bg-gray-800/40'}`}>
      <summary className="cursor-pointer select-none px-3 py-2.5 flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center justify-center w-9 h-7 rounded font-bold text-white text-sm ${GRADE_COLORS[s.grade]}`}>{s.grade}</span>
        <span className="font-semibold text-white">{name(s.platform)}</span>
        <span className={`text-xs px-1.5 py-0.5 rounded ${s.subscribed ? 'bg-emerald-800 text-emerald-100' : 'bg-gray-700 text-gray-300'}`}>{status}</span>
        <span className="text-xs text-gray-400 ml-auto">
          {s.worthIt4plus} worth it · {s.worthItExclusive} exclusive · {s.worthItLive} live · {s.worthItSolo}/{s.worthItTogether} solo/together · {s.tier35} at 3.5★
        </span>
      </summary>
      <div className="px-3 pb-3 space-y-3">
        <p className="text-xs text-gray-400">{s.gradeReason}. {s.worthIt45plus} at 4.5★+, {s.worthItSingleSeason} single-season, {s.worthItSeasonsTotal} seasons in total.</p>
        {live.length > 0 && (
          <div>
            <h4 className="text-xs uppercase tracking-wide text-blue-300 mb-1">In progress ({live.length})</h4>
            <ul>{live.map((r) => <ShelfRow key={r.tmdbId} r={r} alsoOnMap={alsoOnMap} name={name} />)}</ul>
          </div>
        )}
        {cold.length > 0 && (
          <div>
            <h4 className="text-xs uppercase tracking-wide text-gray-300 mb-1">Cold starts ({cold.length})</h4>
            <ul>{cold.map((r) => <ShelfRow key={r.tmdbId} r={r} alsoOnMap={alsoOnMap} name={name} />)}</ul>
          </div>
        )}
        {worth.length === 0 && <p className="text-sm text-gray-500">Nothing at 4★ or better left to watch here.</p>}
        {tail.length > 0 && (
          <p className="text-xs text-gray-500">
            <span className="text-gray-400">3.5★ tail:</span> {tail.map((r, i) => (
              <Fragment key={r.tmdbId}>{i > 0 && ', '}<ShowTitle tmdbId={r.tmdbId}>{r.title}</ShowTitle></Fragment>
            ))}
          </p>
        )}
      </div>
    </details>
  );
}

export default async function PlatformsPage({ searchParams }: { searchParams: Promise<{ platforms?: string }> }) {
  const report = await getPlatformReport();
  const name = (slug: string) => report.names[slug] || FALLBACK_NAMES[slug] || slug;
  const subscribedNames = report.subscribed.map(name).join(', ') || 'none';

  // Watch Next filter: subscribed platforms first, then the rest in report-card order.
  const inLibrary = report.summary.map((s) => s.platform);
  const subscribed = report.subscribed.filter((p) => p !== MAX_ALIAS).sort((a, b) => name(a).localeCompare(name(b)));
  const filterPlatforms = [...subscribed, ...inLibrary.filter((p) => !subscribed.includes(p))];
  const param = (await searchParams).platforms;
  const initialSelected = param == null ? null : param.split(',').filter((p) => filterPlatforms.includes(p));
  const nextRows = report.rows.filter((r) => r.platform !== MAX_ALIAS && isWorthIt(r.watchCategory, r.qualityScore));
  const streamingAge = report.streamingAgeDays;

  return (
    <ShowModalProvider>
    <div className="min-h-screen bg-gray-900 text-white p-3 sm:p-8">
    <main className="max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">Platforms</h1>
        <p className="text-sm text-gray-400 mt-1">
          Subscribed: <span className="text-gray-200">{subscribedNames}</span>.
          {' '}&ldquo;Worth it&rdquo; = unfinished, not stalled, and 4★ or better (your rating if rated, otherwise the prediction, shown with ~).
          {' '}A show only counts where the season you need next is actually streaming: season 1 for a cold start, the next episode&rsquo;s season when in progress.
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {report.showCount} shows · episode progress {report.progressAt ? `from the ${report.progressAt.slice(0, 10)} Trakt capture` : 'never synced'} · streaming availability {streamingAge == null ? 'never refreshed' : `refreshed ${streamingAge} day${streamingAge === 1 ? '' : 's'} ago`}
          {streamingAge != null && streamingAge > 14 ? ' — run /sync-library' : ''}
          {' '}· Foxtel Now is left out: JustWatch still lists it for HBO titles that are on Max, and it is not a service you would subscribe to.
        </p>
      </header>

      <WatchNext rows={nextRows} platforms={filterPlatforms} subscribed={subscribed} names={report.names} initialSelected={initialSelected} />

      <section>
        <h2 className="text-lg font-semibold text-white mb-2">Report card</h2>
        <div className="overflow-x-auto rounded-lg ring-1 ring-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-800 text-gray-300 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-3 py-2">Platform</th>
                <th className="text-left px-2 py-2">Grade</th>
                <th className="text-right px-2 py-2">4★+ worth it</th>
                <th className="text-right px-2 py-2">Exclusive</th>
                <th className="text-right px-2 py-2">Live now</th>
                <th className="text-right px-2 py-2">Solo / Together</th>
                <th className="text-right px-2 py-2">3.5★ tail</th>
                <th className="text-left px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {report.summary.map((s) => (
                <tr key={s.platform} className={`border-t border-gray-800 ${s.subscribed ? 'bg-emerald-950/40' : ''}`}>
                  <td className="px-3 py-2"><a href={`#${s.platform}`} className="text-white hover:underline">{name(s.platform)}</a></td>
                  <td className="px-2 py-2"><span className={`inline-block px-2 py-0.5 rounded font-bold text-white ${GRADE_COLORS[s.grade]}`} title={s.gradeReason}>{s.grade}</span></td>
                  <td className="px-2 py-2 text-right text-white">{s.worthIt4plus}</td>
                  <td className="px-2 py-2 text-right text-gray-300">{s.worthItExclusive}</td>
                  <td className="px-2 py-2 text-right text-gray-300">{s.worthItLive}</td>
                  <td className="px-2 py-2 text-right text-gray-300">{s.worthItSolo} / {s.worthItTogether}</td>
                  <td className="px-2 py-2 text-right text-gray-500">{s.tier35}</td>
                  <td className="px-3 py-2 text-xs">
                    <span className={s.subscribed ? 'text-emerald-300' : FREE_PLATFORMS.has(s.platform) ? 'text-sky-300' : 'text-gray-400'}>
                      {s.subscribed ? 'Subscribed' : FREE_PLATFORMS.has(s.platform) ? 'Free' : 'Not subscribed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Grade starts from the 4★+ count (20+ A, 15 A-, 11 B+, 8 B, 6 C+, 4 C, 2 D+), then moves one step: down when under 30% is exclusive, up when half or more is live, down when subscribed with nothing live. Hover a grade for the reason.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white mb-2">Shelves</h2>
        <div className="space-y-2">
          {report.summary.map((s) => (
            <PlatformSection key={s.platform} s={s} rows={report.rows.filter((r) => r.platform === s.platform)} alsoOnMap={report.alsoOn} name={name} />
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Unstarted scores are predictions (MAE about 0.5★). Grades resting on rated, in-progress shows are firmer than grades resting on cold starts.
        </p>
      </section>
    </main>
    </div>
    </ShowModalProvider>
  );
}
