# Reskin plan: Light / Dark / Glass

Status: **PLAN ONLY — nothing implemented.** Written 2026-12-12 against commit `ef9e30c`.
Line numbers below are from that commit; re-grep before editing.

## Goal

Reskin the app with no functional change. Two user settings, on the Settings page:

| Setting | Values | Default |
|---|---|---|
| Appearance | `system` / `light` / `dark` | `system` (follows the OS, live) |
| Glass | on / off | off |

That gives four looks: Light ("Daylight"), Dark ("Screening Room"), Glass-light, Glass-dark.
Mockups: https://claude.ai/artifact/Vh1LNpBt7vRwCAV2ZtVqUm

**Hard rule:** only `className` strings, `globals.css`, `layout.tsx`, `NavBar.tsx`, the Settings
page (one new card) and two new files may change. No logic, props, data flow, routes or API
changes. If a step seems to need one, STOP and ask.

## How it works (the one idea)

Tailwind v4 compiles `bg-gray-800` to `background-color: var(--color-gray-800)` and
`rounded-lg` to `var(--radius-lg)`. So the skin is a set of CSS variable overrides keyed on
two attributes of `<html>`: `data-mode="light|dark"` and `data-glass`. Unlayered CSS in
`globals.css` beats Tailwind's `@layer theme`, so no `!important` is needed.

The app was authored dark-only, so three class families are ambiguous and must be split
with mechanical renames first:

| Today | Means | Becomes |
|---|---|---|
| `bg-/border-/ring-/divide-gray-N` | surfaces and lines | unchanged — gray scale is remapped per mode |
| `text-gray-N` | text strength | `text-ink-N` (new scale) |
| `text-white` | primary text, or text on a coloured fill | `text-ink`, or stays `text-white` (list below) |
| `bg-blue-600` | primary action/active filter, or "solo"/brand blue | `bg-accent text-on-accent`, or stays (list below) |

## Step 1 — Mechanical renames

Run from the repo root. macOS `sed`.

```bash
F=$(grep -rlE 'gray-|text-white|ring-white' src --include='*.tsx')
# 1a. dark text on amber (2 uses) must not follow the ink scale
sed -i '' 's/text-gray-900/text-black/g' $F
# 1b. text scale
sed -i '' -E 's/(text|placeholder)-gray-([0-9]+)/\1-ink-\2/g' $F
# 1c. page wrappers
sed -i '' 's/min-h-screen bg-gray-900 text-white/min-h-screen bg-page text-ink/g' $F
# 1d. dividers that vanish on white cards
sed -i '' 's/border-gray-800/border-gray-700/g' $F
sed -i '' 's/ring-white/ring-ink/g' $F
```

Check: `grep -rnE 'text-gray-|placeholder-gray-' src` prints nothing.
`grep -rn 'min-h-screen' src --include='*.tsx'` — every hit has `bg-page text-ink`; fix any stragglers by hand.

### 1e. `text-white` → `text-ink` everywhere EXCEPT these (they sit on coloured fills and stay white)

- `app/platforms/page.tsx:52` (grade chip)
- `app/platforms/WatchNext.tsx:87`, `:100`
- `app/recommendations/page.tsx:159` (pink)
- `components/ShowEditModal.tsx:46`, `:692`, and `:691` (solo blue)
- `app/shows/page.tsx:1426`, `:1454`, `:1455` (solo blue / together pink)

Also `hover:text-white` → `hover:text-ink` everywhere (all 13 uses are on neutral surfaces).
Accent lines are handled in 1f. After 1e+1f, `grep -rn 'text-white' src` should list only the
lines above.

### 1f. Accent: primary buttons and active filters

On each line below: `bg-blue-600` → `bg-accent text-on-accent`; `hover:bg-blue-500` →
`hover:bg-accent-hover`; remove any `text-white` on that line; if the line has
`disabled:bg-gray-*`, add `disabled:text-ink-500` unless a `disabled:text-*` is already there.

- `app/settings/page.tsx:130`
- `app/recommendations/RecommendationCard.tsx:150`
- `app/add/page.tsx:106`, `:222`
- `components/ShowEditModal.tsx:859`
- `app/shows/page.tsx:759`, `:804`, `:890`, `:904`, `:1149`, `:1160`, `:1535`

**Leave as blue** (semantic, not accent): service colour maps (`shows/page.tsx:31-42`,
`recommendations/page.tsx:46-55`), the `watching` status colour (`shows/page.tsx:12`), and
every solo-vs-together pair (`shows/page.tsx:1113`, `:1364`, `:1426`, `:1454`;
`ShowEditModal.tsx:691`; `recommendations/page.tsx:149`). On `shows/page.tsx:1113` and `:1364`
add `text-white` next to the `bg-blue-600` / `bg-pink-600` so the label stays white in light mode.

### 1g. Small hand edits (light-mode legibility)

| File | Change |
|---|---|
| `app/platforms/parts.tsx:44` | `bg-purple-800 text-purple-100` → `bg-purple-900/60 text-purple-200`; `bg-pink-800 text-pink-100` → `bg-pink-900/60 text-pink-200` |
| `app/platforms/parts.tsx:51-52` | `bg-blue-700 text-blue-100` → `bg-blue-900/60 text-blue-200` |
| `app/platforms/page.tsx:12-13` | grades: A `emerald-600`, A- `emerald-700`, B+ `lime-600`, B `lime-700`, C+ `amber-600`, C `amber-700`, D+ `red-600`, D `red-700` (all keep white text) |
| `app/shows/page.tsx:23` | `bg-emerald-800` → `bg-emerald-700`, add `text-white` |
| `components/Tooltip.tsx:25,27` | `bg-gray-950 text-ink-200` → `bg-tooltip text-on-tooltip`; `border-t-gray-950` → `border-t-tooltip` |
| all | `text-teal-500` → `text-teal-400/70`; `text-green-500` → `text-green-400`; `text-yellow-500` → `text-yellow-400` |
| `app/shows/page.tsx:1378` | grid `gap-2 sm:gap-4` → `gap-3 sm:gap-5` (tiles were too tight) |
| `app/layout.tsx` body | remove `bg-gray-900` |

## Step 2 — `src/app/globals.css` (replace the whole file)

```css
@import "tailwindcss";

@theme inline {
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "Segoe UI", Roboto, sans-serif;
  --font-mono: var(--font-geist-mono);
  --color-page: var(--tv-page);
  --color-nav: var(--tv-nav);
  --color-ink: var(--tv-ink);
  --color-ink-200: var(--tv-ink-200);
  --color-ink-300: var(--tv-ink-300);
  --color-ink-400: var(--tv-ink-400);
  --color-ink-500: var(--tv-ink-500);
  --color-ink-600: var(--tv-ink-600);
  --color-accent: var(--tv-accent);
  --color-accent-hover: var(--tv-accent-hover);
  --color-on-accent: var(--tv-on-accent);
  --color-tooltip: #2c2c2e;
  --color-on-tooltip: #f5f5f7;
}

/* ---- Light ("Daylight"). Also the no-JS fallback. ---- */
html, html[data-mode="light"] {
  color-scheme: light;
  --tv-page: #f5f5f7; --tv-backdrop: #f5f5f7; --tv-nav: rgba(255,255,255,.8);
  --tv-ink: #1d1d1f; --tv-ink-200: #1d1d1f; --tv-ink-300: #424245; --tv-ink-400: #6e6e73; --tv-ink-500: #76767b; --tv-ink-600: #a1a1a6;
  --tv-accent: #0071e3; --tv-accent-hover: #0077ed; --tv-on-accent: #fff;
  --color-gray-950: #e8e8ed; --color-gray-900: #f5f5f7; --color-gray-800: #ffffff;
  --color-gray-700: #e8e8ed; --color-gray-600: #d2d2d7; --color-gray-500: #c7c7cc;
  --radius-md: 10px; --radius-lg: 14px; --tv-radius: 8px;
  /* PASTE the generated chromatic block here (Step 2a) */
}

/* ---- Dark ("Screening Room") ---- */
html[data-mode="dark"] {
  color-scheme: dark;
  --tv-page: #000; --tv-backdrop: #000; --tv-nav: rgba(28,28,30,.72);
  --tv-ink: #fff; --tv-ink-200: #ebebf0; --tv-ink-300: #d1d1d6; --tv-ink-400: #a1a1a6; --tv-ink-500: #8e8e93; --tv-ink-600: #636366;
  --tv-accent: #fff; --tv-accent-hover: #d1d1d6; --tv-on-accent: #000;
  --color-gray-950: #2c2c2e; --color-gray-900: #141416; --color-gray-800: #1c1c1e;
  --color-gray-700: #2c2c2e; --color-gray-600: #3a3a3c; --color-gray-500: #48484a;
  /* chromatic colours: Tailwind defaults (the app was authored against them). To restore
     them after the light block, Step 2a's generator also prints a dark reset block. */
}

/* ---- Glass: surfaces go translucent over an ambient backdrop ---- */
html[data-glass][data-mode="dark"] {
  --tv-page: transparent; --tv-nav: rgba(20,22,26,.55); --tv-glass-edge: rgba(255,255,255,.17);
  --tv-backdrop:
    radial-gradient(60% 55% at 12% 18%, #1f5a52 0%, transparent 70%),
    radial-gradient(55% 50% at 92% 30%, #7a4a1c 0%, transparent 70%),
    radial-gradient(60% 50% at 55% 105%, #6a2f48 0%, transparent 70%), #0c0e11;
  --tv-accent: rgba(255,255,255,.92); --tv-accent-hover: #fff; --tv-on-accent: #14161a;
  --color-gray-900: rgba(22,24,28,.78); --color-gray-800: rgba(255,255,255,.09);
  --color-gray-700: rgba(255,255,255,.14); --color-gray-600: rgba(255,255,255,.22); --color-gray-500: rgba(255,255,255,.3);
}
html[data-glass][data-mode="light"] {
  --tv-page: transparent; --tv-nav: rgba(255,255,255,.55); --tv-glass-edge: rgba(255,255,255,.7);
  --tv-backdrop:
    radial-gradient(60% 55% at 10% 15%, #bfe3dc 0%, transparent 70%),
    radial-gradient(55% 50% at 92% 28%, #f3d9b8 0%, transparent 70%),
    radial-gradient(60% 50% at 55% 105%, #ecc9d8 0%, transparent 70%), #eef1f5;
  --color-gray-900: rgba(245,245,247,.8); --color-gray-800: rgba(255,255,255,.55);
  --color-gray-700: rgba(60,60,67,.10); --color-gray-600: rgba(60,60,67,.18); --color-gray-500: rgba(60,60,67,.28);
}
html[data-glass] { --radius-md: 14px; --radius-lg: 20px; --tv-radius: 12px; }

body {
  background: var(--tv-backdrop);
  background-attachment: fixed;
  color: var(--tv-ink);
  font-family: var(--font-sans);
}
html[data-glass] body { font-family: ui-rounded, "SF Pro Rounded", var(--font-sans); }

/* Tailwind's bare `rounded` is a literal 0.25rem, so it needs a rule, not a variable. */
.rounded { border-radius: var(--tv-radius, 0.25rem); }

/* Glass edge on panels. Outline, not box-shadow: ring-* utilities own box-shadow. */
html[data-glass] .bg-gray-800 { outline: 1px solid var(--tv-glass-edge); outline-offset: -1px; }

/* Blur ONLY where content scrolls underneath (nav, modal, toast). Never on grid tiles:
   ~400 backdrop-filters on /shows would be slow, and over a smooth backdrop blur shows nothing. */
.glass-blur { -webkit-backdrop-filter: blur(24px) saturate(1.6); backdrop-filter: blur(24px) saturate(1.6); }
```

### 2a. Generate the chromatic blocks

In light mode pale text shades (200/300/400) must become dark and dark tint fills (800/900/950)
must become pale. Generate the overrides rather than typing them:

```bash
node -e '
const c=require("tailwindcss/colors");
const hues=["red","orange","amber","yellow","lime","green","emerald","teal","cyan","sky","blue","indigo","purple","pink"];
const map={200:900,300:800,400:700,800:200,900:100,950:50};
const out=(m)=>hues.map(h=>Object.entries(m).map(([k,v])=>`--color-${h}-${k}: ${c[h][v]};`).join(" ")).join("\n  ");
console.log("/* LIGHT */\n  "+out(map));
console.log("/* DARK RESET */\n  "+out({200:200,300:300,400:400,800:800,900:900,950:950}));
'
```

Paste the LIGHT lines into the light block and the DARK RESET lines into the dark block
(needed because `html` and `html[data-mode="light"]` share the light rule, and so that dark
always wins explicitly). If `require("tailwindcss/colors")` fails, STOP and report — do not
hand-type the palette.

## Step 3 — Appearance mechanics

**New `src/lib/appearance.ts`** — constants and a pure helper, no React:
- keys `tv-appearance` (`'system' | 'light' | 'dark'`) and `tv-glass` (`'1' | '0'`), in `localStorage`
- `readAppearance()`, `writeAppearance(a)`, `readGlass()`, `writeGlass(b)` — every storage call in try/catch
- `applyAppearance()` — resolves `system` via `matchMedia('(prefers-color-scheme: dark)')`, sets
  `document.documentElement.dataset.mode`, and sets/removes the `data-glass` attribute

Stored per browser on purpose (phone and Mac can differ); it is not written to the DB.

**`src/app/layout.tsx`**
- `<html lang="en" suppressHydrationWarning>`
- drop the `Geist` import (system font now); keep `Geist_Mono`
- add `<head>` with one inline `<script dangerouslySetInnerHTML>` that runs before paint: reads the
  two keys (try/catch, defaults `system` / off), sets `data-mode` and `data-glass`, and registers a
  `matchMedia` `change` listener that re-applies when the stored appearance is `system`. Keep it
  self-contained (it cannot import `appearance.ts`); keep the key names identical.

**New `src/components/AppearanceControl.tsx`** (`'use client'`)
- segmented control System / Light / Dark, and a Glass switch
- initial state read in `useEffect` (avoid hydration mismatch); on change: write, then `applyAppearance()`
- style: container `bg-gray-700 rounded-lg p-0.5`, active segment `bg-gray-800 text-ink shadow-sm`,
  inactive `text-ink-400 hover:text-ink`; reuse the existing toggle markup from `ShowEditModal.tsx:777`
  for the switch, with `bg-accent` when on

**`src/app/settings/page.tsx`** — add an "Appearance" card (`bg-gray-800 rounded-lg p-6 mb-8`)
as the first card, above Streaming Services, containing `<AppearanceControl />`.

## Step 4 — Nav bar (`src/components/NavBar.tsx`)

- `<nav>`: `bg-gray-800 border-b border-gray-700` → `bg-nav glass-blur border-b border-gray-700`
- active link: `bg-gray-900 text-ink` → `bg-gray-700 text-ink font-semibold`
- inactive hover: `hover:bg-gray-700` → `hover:bg-gray-700/60`
- replace the six emoji in `NAV_ITEMS` with small inline stroke SVGs (16px, `currentColor`,
  `strokeWidth 1.75`): tv, signal/broadcast, sparkle, sliders, plus, gear. `icon` becomes a
  `ReactNode`; nothing else about the nav changes.

Also add `glass-blur` to: the modal panel (`ShowEditModal.tsx:494`), the sync toast
(`shows/page.tsx:698`), and the sticky report-card header (`platforms/page.tsx:128`).

## Step 5 — Verify (do not skip)

1. `npm run lint` and `npm run build` both pass.
2. `git diff --stat` touches only the files named in this plan; skim the diff for anything that
   is not a class string, CSS, or the appearance wiring.
3. `/dev-up`, then with Chrome DevTools screenshot **each of the four looks** (set
   `localStorage` keys and reload) on: `/shows` grid, `/shows` list, the show edit modal,
   `/platforms` (expand one shelf), `/recommendations`, `/settings`. Also at 400px width.
4. In each, look for: unreadable text (pale on pale / dark on dark), a surface that vanished,
   white text on a white pill, focus rings, the amber bookmark chip, grade chips, star colour.
   Fix by adjusting **token values in `globals.css`** first; change a class only if a token can't fix it.
5. With appearance = System, flip the OS light/dark setting: the page follows without reload.
6. Functional smoke test, **read-only** (the dev server talks to the real database, and `rating`
   is a user-only field): filter the library, sort the list, open a show overlay and close it
   WITHOUT saving, toggle a Watch Next platform, expand a shelf. Never click Save, Delete, Sync
   or a subscription toggle.

Report results with screenshots. **Do not commit, push or deploy** until the user says so.

## Known trade-offs (already accepted)

- Dark mode's accent is white, so primary buttons and active filters are white pills. Solo
  (blue) and together (pink) keep their colours in every mode.
- Glass has no blur on cards/tiles by design (performance); only nav, modal and toast blur.
- Appearance is per browser, not synced.

## Harness

Three roles, run by the orchestrating session, at least two rounds, no user input between them.

| Role | Model | Job | Output |
|---|---|---|---|
| Planner | Fable (the orchestrating session) | Owns this file. After each QA report, decides what changes and appends a `## Round N fixes` section | Plan edits |
| Builder | Opus | Implements the plan (round 1: Steps 1-4; later rounds: only the newest fixes section). Runs lint + build | Code on branch `reskin`, uncommitted; a short report of what was done and anything skipped |
| QA | Sonnet | Runs Step 5 against the dev server with Chrome DevTools. Read-only: edits no code, saves nothing in the app | `PASS`/`FAIL` per check with a screenshot path, and a final `RESULT: PASS` or `RESULT: FAIL` |

Loop: Builder -> QA -> Planner. A QA `FAIL` goes back to the Planner, never straight to the
Builder: the Planner decides whether the fix is a token value, a class, or a change to the plan
itself. Round 2 always runs, even after a round-1 PASS, as a regression pass at phone width and
on the pages round 1 covered least. Stop after the first round >= 2 that ends `RESULT: PASS`,
or after round 3 regardless, and report what is still open.

## Round 2 fixes

Round 1 QA: `RESULT: FAIL`. Dark and glass-dark were clean; light and glass-light failed on one
root cause, plus four smaller items. Everything else in Step 5 passed (appearance control,
OS-follow, read-only smoke test, phone width).

**Root cause (planner error in Step 1e).** Many coloured fills never had a text colour of their
own; they inherited white from the page wrapper. Renaming the wrapper to `text-ink` made their
labels dark in the light looks. Fixing the reported lines one by one would miss others, so the
fix is a rule:

### R2-1. Every solid coloured fill carries its own text colour

Find every class string (including values in colour maps such as `STATUS_LABELS`, the service
colour maps in `shows/page.tsx` and `recommendations/page.tsx`, and both arms of ternaries) that
contains a solid chromatic fill — `bg-<hue>-500`, `-600` or `-700` with no `/opacity` and no
`hover:`/`disabled:` prefix, hue = any of red orange amber yellow lime green emerald teal cyan
sky blue indigo purple pink:

```bash
grep -rnE "(^|[\"'\` ])bg-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|purple|pink)-(500|600|700)([\"'\` ]|$)" src --include='*.tsx'
```

For each hit, if the same class string (or, for a colour map, the element that consumes the map
value) has no `text-*` colour, add `text-white`. Exceptions: `bg-amber-500` keeps `text-black`;
toggle tracks and progress-bar fills that contain no text need nothing. Where a map value is
used as an *inactive tint* elsewhere (the `bg:` half of the service map), leave that half alone.
Known hits from QA (not exhaustive): the four action buttons at the top of `/shows` and their
compact variants, the purple platform "All" chip, the `Watching` status badge and `Watch` label,
the service badges on `/recommendations`, `Import` on `/import`, `Save Changes` on `/settings`.

Check afterwards: re-run the grep and confirm by eye that every remaining hit has a text colour
or holds no text. Report the count fixed.

### R2-2. Settings: sub-label on a subscribed tile (`settings/page.tsx`, the tile at ~:130)

The "Subscribed" sub-label is `text-ink-300` on a `bg-accent` tile: unreadable in all four looks.
Make its colour conditional the same way the tile's fill is: `text-on-accent/80` when subscribed,
`text-ink-300` otherwise. Class change only.

### R2-3. Faint predicted-binge teal

`text-teal-400/70` → `text-teal-400` everywhere (the `~` prefix already marks a prediction).

### R2-4. Token tweaks in `globals.css`

- Light block: `--tv-ink-400: #636366; --tv-ink-500: #6e6e73;` (secondary text was 4.2:1 at 10-12px).
- Glass-light block: `--color-gray-900: rgba(250,250,252,.92);` (the overlay panel read as muddy grey over the scrim).

### R2-5. Hydration error on `/platforms` with Glass on — investigate, time-boxed

QA saw `Hydration failed ... + <main className="max-w-6xl mx-auto space-y-8"> - <header>` on
fresh loads of `/platforms` with `tv-glass=1` only (3 of 3), never with glass off, never on
`/shows` or `/settings`. Nothing visibly breaks. Steps:

1. `npm run build`, then `npx next start -p 3010` (the dev server on 3000 belongs to the user —
   never stop or restart it). Load `http://localhost:3010/platforms` with `tv-glass=1` in a new
   Chrome DevTools page and read the console. Production is what ships.
2. If production is clean and only dev reproduces: record that here-and-now in the report and
   stop; do not chase it.
3. If production reproduces: find the cause. Likely suspects are the `<head>` inline script in
   `layout.tsx` and anything that renders differently once `data-glass` is on `<html>`. Fix it
   within the Hard rule (no logic changes outside the appearance wiring). If the fix would need
   more than that, stop and report.
4. Stop the server on 3010 when done.

### Accepted, not fixing

White text on mid-tone fills (grade chips, `Completed`, `Watchlist`, some service badges)
measures 2.9-3.7:1. These are unchanged from the original dark design; out of scope for a reskin.

### Round 2 QA scope

Re-test every round-1 FAIL in light and glass-light; then a regression pass of dark and
glass-dark on `/shows`, `/platforms`, `/settings`; then the pages round 1 covered least —
glass-light `/shows` list, `/add`, `/preferences`, `/import` — and phone width in dark and
glass-light.
