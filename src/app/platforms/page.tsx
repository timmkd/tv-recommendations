import { Fragment } from 'react';
import { getPlatformReport } from '@/lib/platforms-report';
import { FREE_PLATFORMS, MAX_ALIAS, isWorthIt, worthItRows, tier35Rows, type Grade, type PlatformShowRow, type PlatformSummary } from '@/lib/platforms';
import { ShowModalProvider, ShowRow, ShowTitle } from '@/components/ShowModalProvider';
import { FALLBACK_NAMES, Score, Binge, ModeBadge, isLive } from './parts';
import WatchNext from './WatchNext';
import CollapseAll from './CollapseAll';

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

const CARD_GRID = 'grid grid-cols-[minmax(10rem,1fr)_4rem_7.5rem_5.5rem_5.5rem_9.5rem_5.5rem_7.5rem] items-center';

/** One report-card row; expands to that platform's shelf. */
function PlatformRow({ s, rows, alsoOnMap, name }: { s: PlatformSummary; rows: PlatformShowRow[]; alsoOnMap: AlsoOn; name: (slug: string) => string }) {
  const worth = worthItRows(rows);
  const live = worth.filter(isLive);
  const cold = worth.filter((r) => !isLive(r));
  const tail = tier35Rows(rows);
  const free = FREE_PLATFORMS.has(s.platform);
  return (
    <details id={s.platform} className={`group border-t border-gray-800 last:rounded-b-lg ${s.subscribed ? 'bg-emerald-950/40' : ''}`}>
      <summary className={`${CARD_GRID} cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden hover:bg-gray-700/40 text-sm`}>
        <span className="px-3 py-2 flex items-center gap-2 text-white min-w-0">
          <span className="text-gray-500 text-xs transition-transform group-open:rotate-90">▶</span>
          <span className="truncate font-medium">{name(s.platform)}</span>
        </span>
        <span className="px-2 py-2"><span className={`inline-block px-2 py-0.5 rounded font-bold text-white ${GRADE_COLORS[s.grade]}`} title={s.gradeReason}>{s.grade}</span></span>
        <span className="px-2 py-2 text-right text-white">{s.worthIt4plus}</span>
        <span className="px-2 py-2 text-right text-gray-300">{s.worthItExclusive}</span>
        <span className="px-2 py-2 text-right text-gray-300">{s.worthItLive}</span>
        <span className="px-2 py-2 text-right text-gray-300">{s.worthItSolo} / {s.worthItTogether}</span>
        <span className="px-2 py-2 text-right text-gray-500">{s.tier35}</span>
        <span className={`px-3 py-2 text-xs ${s.subscribed ? 'text-emerald-300' : free ? 'text-sky-300' : 'text-gray-400'}`}>
          {s.subscribed ? 'Subscribed' : free ? 'Free' : 'Not subscribed'}
        </span>
      </summary>
      <div className="px-3 pt-1 pb-4 pl-8 space-y-3 bg-gray-900/40">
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
        <h2 className="text-lg font-semibold text-white mb-2">Report card <span className="text-sm font-normal text-gray-400">click a platform to open its shelf</span></h2>
        {/* The header sticks under the nav bar. Sticky cannot work inside a scroll container, so horizontal scroll is for narrow screens only. */}
        <div className="overflow-x-auto lg:overflow-visible rounded-lg ring-1 ring-gray-700">
          <div className="min-w-[52rem]" data-report-card>
            <div className={`${CARD_GRID} lg:sticky lg:top-[57px] z-30 rounded-t-lg shadow-md shadow-black/40 bg-gray-800 text-gray-300 text-xs uppercase tracking-wide whitespace-nowrap`}>
              <span className="px-3 py-2 pl-8">Platform<CollapseAll /></span>
              <span className="px-2 py-2">Grade</span>
              <span className="px-2 py-2 text-right">4★+ worth it</span>
              <span className="px-2 py-2 text-right">Exclusive</span>
              <span className="px-2 py-2 text-right">Live now</span>
              <span className="px-2 py-2 text-right">Solo / Together</span>
              <span className="px-2 py-2 text-right">3.5★ tail</span>
              <span className="px-3 py-2">Status</span>
            </div>
            {report.summary.map((s) => (
              <PlatformRow key={s.platform} s={s} rows={report.rows.filter((r) => r.platform === s.platform)} alsoOnMap={report.alsoOn} name={name} />
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Grade starts from the 4★+ count (20+ A, 15 A-, 11 B+, 8 B, 6 C+, 4 C, 2 D+), then moves one step: down when under 30% is exclusive, up when half or more is live, down when subscribed with nothing live. Hover a grade for the reason.
          {' '}Unstarted scores are predictions (MAE about 0.5★). Grades resting on rated, in-progress shows are firmer than grades resting on cold starts.
        </p>
      </section>
    </main>
    </div>
    </ShowModalProvider>
  );
}
