'use client';

/**
 * The Watch Next section of /platforms with a platform filter. Starts on the
 * subscribed services; any platform (subscribed or not) can be toggled, and the
 * list + Waiting panel are recomputed with the same watchNext()/waitingRows()
 * rules from src/lib/platforms.ts. The selection lives in ?platforms=a,b so a
 * reload keeps it; the default selection keeps the URL clean.
 */
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { watchNext, waitingRows, type PlatformShowRow } from '@/lib/platforms';
import { FALLBACK_NAMES, NextCard, WaitingRow } from './parts';

interface Props {
  /** Rows that pass the quality/status test (isWorthIt), Max alias removed. */
  rows: PlatformShowRow[];
  /** Every platform to offer, in display order. */
  platforms: string[];
  subscribed: string[];
  names: Record<string, string>;
  /** From ?platforms= on the server; null = the subscribed default. */
  initialSelected: string[] | null;
}

const LIMIT = 6;

export default function WatchNext({ rows, platforms, subscribed, names, initialSelected }: Props) {
  const [selected, setSelected] = useState<string[]>(initialSelected ?? subscribed);
  const [showAll, setShowAll] = useState(false);
  const name = (slug: string) => names[slug] || FALLBACK_NAMES[slug] || slug;

  const subscribedSet = useMemo(() => new Set(subscribed), [subscribed]);
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const isDefault = selected.length === subscribed.length && subscribed.every((p) => selectedSet.has(p));

  const apply = (next: string[]) => {
    const ordered = platforms.filter((p) => next.includes(p));
    setSelected(ordered);
    const url = new URL(window.location.href);
    const same = ordered.length === subscribed.length && ordered.every((p) => subscribedSet.has(p));
    if (same) url.searchParams.delete('platforms');
    else url.searchParams.set('platforms', ordered.join(',') || 'none');
    window.history.replaceState(null, '', url);
  };
  const toggle = (p: string, only: boolean) => {
    if (only) apply([p]);
    else apply(selectedSet.has(p) ? selected.filter((x) => x !== p) : [...selected, p]);
  };

  const next = useMemo(() => watchNext(rows, selectedSet), [rows, selectedSet]);
  const waiting = useMemo(() => waitingRows(rows, selectedSet), [rows, selectedSet]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of rows) if (r.worthIt4plus) c[r.platform] = (c[r.platform] || 0) + 1;
    return c;
  }, [rows]);
  // tmdbId → every selected platform that carries the season needed next
  const onSelected = useMemo(() => {
    const m: Record<number, string[]> = {};
    for (const r of rows) if (r.worthIt4plus && selectedSet.has(r.platform)) (m[r.tmdbId] ??= []).push(r.platform);
    return m;
  }, [rows, selectedSet]);

  const cut = <T,>(list: T[], n: number) => (showAll ? list : list.slice(0, n));
  const soloAll = next.filter((r) => r.watchMode === 'solo');
  const togetherAll = next.filter((r) => r.watchMode === 'together');
  const unassignedAll = next.filter((r) => !r.watchMode);
  const hiddenCount = Math.max(0, soloAll.length - LIMIT) + Math.max(0, togetherAll.length - LIMIT) + Math.max(0, unassignedAll.length - 4);

  const mine = platforms.filter((p) => subscribedSet.has(p));
  const others = platforms.filter((p) => !subscribedSet.has(p));
  const heading = isDefault ? 'on your services' : selected.length ? `on ${selected.map(name).join(', ')}` : '';

  const chip = (p: string) => {
    const active = selectedSet.has(p);
    const sub = subscribedSet.has(p);
    return (
      <button
        key={p}
        type="button"
        aria-pressed={active}
        title={`${active ? 'Hide' : 'Show'} ${name(p)} · Alt-click for only ${name(p)}`}
        onClick={(e) => toggle(p, e.altKey)}
        className={`px-2 py-1 rounded text-xs cursor-pointer transition-colors ${
          active
            ? sub ? 'bg-emerald-700 text-white ring-1 ring-emerald-400' : 'bg-sky-700 text-white ring-1 ring-sky-400'
            : sub ? 'bg-gray-800 text-gray-400 ring-1 ring-gray-600 hover:bg-gray-700' : 'bg-gray-800/50 text-gray-500 ring-1 ring-gray-700 hover:bg-gray-700 hover:text-gray-300'
        }`}
      >
        {name(p)} <span className={active ? 'opacity-80' : 'opacity-60'}>{counts[p] || 0}</span>
      </button>
    );
  };
  const preset = (label: string, on: boolean, set: string[], title: string) => (
    <button
      type="button"
      title={title}
      onClick={() => apply(set)}
      className={`px-2 py-1 rounded text-xs cursor-pointer ${on ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}`}
    >
      {label}
    </button>
  );

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-2">Watch next <span className="text-sm font-normal text-gray-400">{heading}</span></h2>

      <div className="mb-4 space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {preset('My services', isDefault, subscribed, 'Everything you are subscribed to')}
          {preset('All', selected.length === platforms.length, platforms, 'Every platform, subscribed or not')}
          {preset('None', selected.length === 0, [], 'Clear, then pick platforms one at a time')}
          <span className="w-px h-5 bg-gray-700 mx-1" />
          {mine.map(chip)}
        </div>
        {others.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] uppercase tracking-wide text-gray-500 mr-1">Not subscribed</span>
            {others.map(chip)}
          </div>
        )}
        <p className="text-[11px] text-gray-500">Click a platform to switch it on or off; Alt-click to see only that one. The number is its 4★+ shelf.</p>
      </div>

      {selected.length === 0 ? (
        <p className="text-sm text-gray-500">No platform selected. Pick one above.</p>
      ) : next.length === 0 ? (
        <p className="text-sm text-gray-500">Nothing at 4★+ on {isDefault ? 'a subscribed service' : 'the selected platforms'}. Check the grades below for where the shelf is.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-purple-300 mb-2">Solo <span className="text-gray-500">({soloAll.length})</span></h3>
            <div className="space-y-2">{cut(soloAll, LIMIT).map((r) => <NextCard key={r.tmdbId} r={r} name={name} platforms={onSelected[r.tmdbId]} />)}</div>
            {soloAll.length === 0 && <p className="text-sm text-gray-500">Nothing solo at 4★+.</p>}
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wide text-pink-300 mb-2">Together <span className="text-gray-500">({togetherAll.length})</span></h3>
            <div className="space-y-2">{cut(togetherAll, LIMIT).map((r) => <NextCard key={r.tmdbId} r={r} name={name} platforms={onSelected[r.tmdbId]} />)}</div>
            {togetherAll.length === 0 && <p className="text-sm text-gray-500">Nothing together at 4★+.</p>}
          </div>
          {unassignedAll.length > 0 && (
            <div className="md:col-span-2">
              <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-2">No watch mode set <span className="text-gray-500">({unassignedAll.length})</span></h3>
              <div className="grid gap-2 md:grid-cols-2">{cut(unassignedAll, 4).map((r) => <NextCard key={r.tmdbId} r={r} name={name} platforms={onSelected[r.tmdbId]} />)}</div>
            </div>
          )}
        </div>
      )}
      {selected.length > 0 && (hiddenCount > 0 || showAll) && (
        <button type="button" onClick={() => setShowAll(!showAll)} className="mt-3 text-xs text-blue-400 hover:underline cursor-pointer">
          {showAll ? 'Show fewer' : `Show all ${next.length} (${hiddenCount} more)`}
        </button>
      )}

      {waiting.length > 0 && (
        <details className="mt-4 rounded-lg ring-1 ring-gray-700 bg-gray-800/40">
          <summary className="cursor-pointer select-none px-3 py-2 text-sm text-gray-300">
            Waiting <span className="text-gray-500">({waiting.length}) — 4★+ on {isDefault ? 'your services' : 'the selected platforms'}, but the next season isn&rsquo;t</span>
          </summary>
          <ul className="px-3 pb-2">{waiting.map((w) => <WaitingRow key={w.row.tmdbId} w={w} name={name} />)}</ul>
        </details>
      )}
      <p className="text-xs text-gray-500 mt-2">
        Live shows first, then by score. <Link href="/shows?status=watchlist&unrated=true&sort=predicted" className="text-blue-400 hover:underline">Open the full watchlist →</Link>
      </p>
    </section>
  );
}
