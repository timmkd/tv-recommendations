// Appearance settings (Light / Dark / Glass). Stored per browser in localStorage on purpose,
// so phone and Mac can differ; never written to the DB.
//
// The inline script in src/app/layout.tsx applies these before first paint and cannot import
// this file. Keep the key names and values there identical to the ones here.

export type Appearance = 'system' | 'light' | 'dark';

export const APPEARANCE_KEY = 'tv-appearance';
export const GLASS_KEY = 'tv-glass';

const APPEARANCES: readonly Appearance[] = ['system', 'light', 'dark'];

export function readAppearance(): Appearance {
  try {
    const v = localStorage.getItem(APPEARANCE_KEY);
    return APPEARANCES.includes(v as Appearance) ? (v as Appearance) : 'system';
  } catch {
    return 'system';
  }
}

export function writeAppearance(a: Appearance): void {
  try {
    localStorage.setItem(APPEARANCE_KEY, a);
  } catch {
    // storage unavailable (private mode, blocked): the change still applies for this page view
  }
}

export function readGlass(): boolean {
  try {
    return localStorage.getItem(GLASS_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeGlass(on: boolean): void {
  try {
    localStorage.setItem(GLASS_KEY, on ? '1' : '0');
  } catch {
    // storage unavailable: see writeAppearance
  }
}

/** Resolve `system` against the OS setting and set `data-mode` / `data-glass` on <html>. */
export function applyAppearance(): void {
  const appearance = readAppearance();
  let dark = appearance === 'dark';
  if (appearance === 'system') {
    try {
      dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      dark = false;
    }
  }
  const root = document.documentElement;
  root.dataset.mode = dark ? 'dark' : 'light';
  if (readGlass()) root.setAttribute('data-glass', '');
  else root.removeAttribute('data-glass');
}
