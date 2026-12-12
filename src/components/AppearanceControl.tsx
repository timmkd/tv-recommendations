'use client';

import { useSyncExternalStore } from 'react';
import {
  type Appearance,
  applyAppearance,
  readAppearance,
  readGlass,
  writeAppearance,
  writeGlass,
} from '@/lib/appearance';

const OPTIONS: { value: Appearance; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

// localStorage is the store. The server snapshot is the defaults, and React swaps in the stored
// values after hydration, so there is no hydration mismatch (the <html> attributes are already
// set by the inline script in layout.tsx).
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
function changed() {
  applyAppearance();
  listeners.forEach((cb) => cb());
}

export default function AppearanceControl() {
  const appearance = useSyncExternalStore(subscribe, readAppearance, () => 'system' as Appearance);
  const glass = useSyncExternalStore(subscribe, readGlass, () => false);

  function chooseAppearance(a: Appearance) {
    writeAppearance(a);
    changed();
  }

  function toggleGlass() {
    writeGlass(!glass);
    changed();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-ink-300">Appearance</span>
        <div className="inline-flex bg-gray-700 rounded-lg p-0.5" role="radiogroup" aria-label="Appearance">
          {OPTIONS.map((o) => {
            const active = appearance === o.value;
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => chooseAppearance(o.value)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  active ? 'bg-gray-800 text-ink shadow-sm' : 'text-ink-400 hover:text-ink'
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex items-center justify-between gap-3 cursor-pointer">
        <span className="text-sm text-ink-300">
          Glass
          <span className="block text-xs text-ink-500">Translucent panels over a soft colour backdrop</span>
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={glass}
          onClick={toggleGlass}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
            glass ? 'bg-accent' : 'bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-3 w-3 transform rounded-full transition-transform ${
              glass ? 'translate-x-5 bg-on-accent' : 'translate-x-1 bg-white'
            }`}
          />
        </button>
      </label>
    </div>
  );
}
