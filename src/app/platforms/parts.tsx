/**
 * Small display pieces shared by the server-rendered /platforms page and its
 * client-side Watch Next section. No hooks here, so both sides can import it.
 */
import { LIVE_CATEGORIES, type PlatformShowRow, type WaitingShow } from '@/lib/platforms';
import { ShowRow, ShowTitle } from '@/components/ShowModalProvider';

export type NameFn = (slug: string) => string;

export const FALLBACK_NAMES: Record<string, string> = {
  'netflix': 'Netflix', 'stan': 'Stan', 'binge': 'Binge', 'disney-plus': 'Disney+', 'prime-video': 'Prime Video',
  'paramount-plus': 'Paramount+', 'apple-tv-plus': 'Apple TV+', 'max': 'Max', 'foxtel-now': 'Foxtel Now',
  'britbox': 'BritBox', 'abc-iview': 'ABC iview', 'sbs-on-demand': 'SBS On Demand', 'ten-play': '10 Play', 'amc-plus': 'AMC+',
  '7plus': '7plus', '9now': '9Now',
};

export function isLive(r: PlatformShowRow) { return LIVE_CATEGORIES.includes(r.watchCategory); }

export function Score({ r }: { r: PlatformShowRow }) {
  if (r.qualityScore == null) return <span className="text-gray-500">—</span>;
  const rated = r.rating != null;
  return (
    <span className={rated ? 'text-yellow-300' : 'text-gray-300'} title={rated ? 'Your rating' : 'Predicted'}>
      {rated ? '' : '~'}{r.qualityScore}★
    </span>
  );
}

export function Binge({ r }: { r: PlatformShowRow }) {
  const own = r.bingeability;
  const value = own ?? r.predictedBingeability;
  if (value == null) return null;
  const tip = `${own != null ? 'Your bingeability' : 'Predicted bingeability'}${r.bingeRamp ? ` — ${r.bingeRamp}` : ''}`;
  return (
    <span className={own != null ? 'text-teal-300' : 'text-teal-500'} title={tip}>
      {own != null ? '' : '~'}{value}/5 binge
    </span>
  );
}

export function ModeBadge({ mode }: { mode: PlatformShowRow['watchMode'] }) {
  if (!mode) return <span className="px-1.5 py-0.5 rounded text-[10px] bg-gray-700 text-gray-400">no mode</span>;
  return (
    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${mode === 'solo' ? 'bg-purple-800 text-purple-100' : 'bg-pink-800 text-pink-100'}`}>
      {mode}
    </span>
  );
}

export function LiveBadge({ r }: { r: PlatformShowRow }) {
  if (r.watchCategory === 'new-season-waiting') return <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-700 text-blue-100">new season</span>;
  if (isLive(r)) return <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-700 text-blue-100">in progress</span>;
  return <span className="px-1.5 py-0.5 rounded text-[10px] bg-gray-700 text-gray-300">start</span>;
}

/** `platforms` = every selected platform carrying the season needed next (defaults to the row's own). */
export function NextCard({ r, name, platforms }: { r: PlatformShowRow; name: NameFn; platforms?: string[] }) {
  const on = platforms?.length ? platforms : [r.platform];
  return (
    <ShowRow tmdbId={r.tmdbId} className="flex gap-3 bg-gray-800 rounded-lg p-2 ring-1 ring-gray-700 hover:bg-gray-700/70 hover:ring-gray-500 transition-colors">
      <ShowTitle tmdbId={r.tmdbId} className="w-14 h-20 shrink-0 rounded overflow-hidden bg-gray-700">
        {r.posterPath && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://image.tmdb.org/t/p/w185${r.posterPath}`} alt="" className="w-full h-full object-cover" />
        )}
      </ShowTitle>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1.5 min-w-0">
          <ShowTitle tmdbId={r.tmdbId} className="font-medium text-white truncate min-w-0">{r.title}</ShowTitle>
          <span className="text-gray-500 shrink-0">{r.year}</span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
          <Score r={r} />
          <Binge r={r} />
          <LiveBadge r={r} />
          <span className="text-gray-400">{on.map(name).join(', ')}</span>
          {r.traktNextEpisode && isLive(r) && <span className="text-gray-500">next {r.traktNextEpisode}</span>}
        </div>
        <div className="mt-1 text-[11px] text-gray-500">
          {r.numberOfSeasons ? `${r.numberOfSeasons} season${r.numberOfSeasons === 1 ? '' : 's'}` : ''}
          {r.showStatus ? ` · ${r.showStatus}` : ''}
        </div>
      </div>
    </ShowRow>
  );
}

export function WaitingRow({ w, name }: { w: WaitingShow; name: NameFn }) {
  const r = w.row;
  const where = w.reason === 'caught-up'
    ? 'caught up — waiting on a new season'
    : w.reason === 'not-in-au'
      ? `S${r.nextSeason} not streaming in Australia yet`
      : `S${r.nextSeason} only on ${w.nextSeasonOn.map(name).join(', ')}`;
  return (
    <ShowRow as="li" tmdbId={r.tmdbId} className="flex items-center gap-2 py-1.5 px-1 -mx-1 rounded border-b border-gray-800 last:border-0 text-sm hover:bg-gray-700/50">
      <Score r={r} />
      <span className="text-xs"><Binge r={r} /></span>
      <ShowTitle tmdbId={r.tmdbId} className="text-white truncate min-w-0">{r.title}</ShowTitle>
      <ModeBadge mode={r.watchMode} />
      {r.traktNextEpisode && <span className="text-[11px] text-gray-500">next {r.traktNextEpisode}</span>}
      <span className="ml-auto text-[11px] text-gray-400 text-right">{where}</span>
    </ShowRow>
  );
}
