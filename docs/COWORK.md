# precinct-lookup - working notes

The public address-to-precinct lookup at https://lookup.usegis.org/ and the data behind it:
street ranges and precinct outlines for all 58 California counties. This repo is public, so
these notes cover only what it does today: how `counties/` is filled and how the page is
published. `docs/DEVELOPER.md` has the file format. What each county publishes, its page with each precinct, and
Sources (the approach) moved to usegis.org/data on 2026-12-21; the README's Sources section points there, and stays,
since older data releases' disclaimers link to it.

## Where things stand (2026-11-18)

- All 58 counties are live, since 2026-11-13; the whole of `counties/` was refreshed on 2026-11-17 (street initials and
  county street-type abbreviations kept, Lassen's rural ranges, Trinity, Butte).
- The page reads `716-498`, `651-25` and `73-580` as one house number, then tries the first number; any other hyphenated
  number, like `1-49` or `1234-1236`, is its first number. County abbreviations such as `WY`
  and `TERR` as `WAY` and `TER`, the same as the build.
- Tehama is built from its own attributed addresses and 2025 precincts.
- `precinct-lookup` 0.5.0 is on npm (2026-12-19): `suggest()`, half numbers (1206 1/2), streets typed without their St or Ave,
  and names ending in CA. 0.4.1 (2026-12-18): a street as typed beats a near match in the next county. 0.4.0
  (2026-12-18) names both precincts of a split address (`found.other`); 0.3.0 (2026-11-21) added `npx precinct-lookup fetch <county>`; 0.2.1 (2026-11-20)
  brought aliases, hyphenated house numbers, highway names and the abbreviations; 0.2.0 is deprecated.
- The page is on GitHub Pages at lookup.usegis.org (a CNAME at Network Solutions), since 2026-11-20, when the repo
  moved from woodie/street-ranges to usegis/precinct-lookup; precinct.netpress.com redirects there
  (woodie/precinct-netpress-redirect).
- Open: confirm Esri's terms allow its basemap tiles on a public page without an API key.

## Filling `counties/`

`counties/` is built outside this repo, by the same build that serves other applications of
the data, and copied here whole; build tools and downloads stay out of this repo. Committing
the copy shows each update as a diff.

- `counties/index.json`: each county's name and zipcodes, and its `source` when it isn't
  address points (`census` or `street`), and `aliases` from a county-only zipcode to the one
  around it (San Bernardino's 92415, Ventura's 93009). The page reads the names and zipcodes from here, not
  from code.
- `counties/<county>/streets/<zip>.json`: `{street: [[low, high, precinct], ...]}`. Precinct
  numbers start with the two-digit county number; the page shows them without it.
- `counties/<county>/shapes/<zip>.json`: precinct outlines as GeoJSON, the precinct number as
  each feature's `id`, simplified to about 2 meters and rounded to 5 decimals. A precinct in two
  zipcodes is in both files.
- `counties/<county>/shapes/index.json`: one zipcode for each precinct, for links.

After a copy:

1. `npm run civic` tries every address in `spec/civic/addresses.txt` (county elections
   offices, and the largest counties' courthouses and jails) against the new files. It isn't
   part of `npm test`, since some miss until the data improves; compare its misses with the
   last run's.
2. Spot-check a few addresses in each changed county on a local preview (below).
3. Commit the copy on its own, then ask Woodie to push.

## Publishing the page

- `public/` is the page; `public/main.js` is built from `src/main.ts` with `npm run build` and
  committed.
- `make check` (or `npm run check`) lints, type-checks, runs the specs at 100% coverage and
  confirms `main.js` matches `src/`. Run it before every commit that touches `src/` or
  `public/`.
- A push to `main` that touches `public/`, `counties/` or the workflow runs
  `.github/workflows/pages.yml`, which copies `counties/` into `public/counties/` and deploys.
  Those public URLs should stay put.
- Woodie pushes, or says yes first. Keep code comments to one line.

## The npm package

`src/lookup.ts` is the npm package `precinct-lookup`: parse, match, `remoteSource()` for the published
files and `outline()` for a precinct's shape. No map, districts or races. `src/main.ts` is the
page, built on it. `npm run package` builds `dist/` (not committed); publishing runs the full
check first. Woodie publishes, or says yes first. A 404 from `npm publish` means the Mac isn't signed in: `npm login` as `johnwoodell`.

`bin/precinct-lookup.js` is `npx precinct-lookup fetch <county>`: plain Node with no dependencies. It
copies a county's published files from lookup.usegis.org into a local `counties/` folder, in the same
layout, removes zipcodes the site dropped, and adds the county to the local `index.json`. It
reads only the static files, never the build in ca-lookup.

## The page

- One input and one answer: the precinct, with its map when there is an outline. Races and
  districts stay out.
- The address never leaves the browser: it fetches only `counties/index.json` and the typed
  zipcode's files. Esri's tiles show which blocks are on screen; `privacy.html` says so.
- Matching: a place name before the house number is skipped (as Google Maps copies
  addresses); a missing St/Ave, a different street type (Ln for Rd) and either spelling of a
  direction (W Civic Center Dr, Civic Center Dr W) are tried in turn. A zipcode in no county
  says "Invalid address".
- An address the county's records put in two precincts (28 in the nine counties that list each address) names both, with
  both outlined on the map and no Copy link (usegis/precinct-lookup#6). Unit numbers are ignored, and so is a
  unit letter before the street, as in 514 A McCloud Ave (usegis/precinct-lookup#17); A St keeps its letter.
- Near a county line, the build leaves each house number to the county with a record of the address, and a street as typed
  beats a near match in the next county (usegis/precinct-lookup#9). 169 addresses, most on record in both, still ask for more.
- Suggestions (usegis/precinct-lookup#13): once there is a house number, part of a street and a valid zipcode, the page lists up to
  eight streets with a range for that number. Two spellings of one street are listed once; a street and the same name with a
  direction are both listed. `suggest()` is in `src/lookup.ts`, part of the npm package since 0.5.0.
- No zipcode fallback: an address the ranges miss says so, rather than guessing from its
  zipcode. Other applications of the data may choose their own fallback; this page answers a
  precinct or nothing.
- The Data link opens `disclaimer.html#41-44007`, which lays out that county's `DISCLAIMER.txt` under "Disclaimer", like the privacy page,
  and returns to the precinct; the raw file stays published for anyone browsing `counties/`. The map layout applies only to `body.lookup`.
- Copy link gives `#41-44007`, county and precinct; it never names an address and clears when
  the box changes.
- On screen the map fills the window: the search floats over it in a centered panel (the "California Precinct Lookup" title holds the answer row's place until a precinct shows, so the panel keeps its height), the
  links stay along the bottom, and an empty page is #f4f4f4. Printing keeps the page layout, from the Print pill or the
  browser's menu: the address as plain text, the map snug to the page, and a line with the date, site and the precinct's disclaimer page.
- The map is Esri's World Street Map under Leaflet (bundled into `main.js`): north up, zoom buttons bottom right,
  opening at the zoom that fits the precinct, no deeper than 18. Four panes from the one
  outline gray and lighten the world outside, brighten the inside, and draw a 1px border.

## Known gaps

- 39 Santa Clara precincts have ranges but no outline, so they answer without a map.
- `spec/civic/addresses.txt` has courthouses and jails only for the eight largest counties.

## Showing pages

Open local pages in Woodie's regular Chrome: `open -a "Google Chrome" URL`. Never use Claude's
embedded browser. To preview, serve a folder holding links to `public/*` and `counties/` with
`python3 -m http.server`. README screenshots come from headless Chrome at
`--window-size=600,800 --force-device-scale-factor=2`, cropped with
`sips -c 914 1120 --cropOffset 490 40`.
