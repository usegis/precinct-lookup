# precinct-lookup - working notes

The npm package `precinct-lookup`: an address in, a precinct and its outline out, read from static street-range files.
This repo is public, so these notes cover only what it does today. `docs/DEVELOPER.md` has the file format.

Since 2026-12-21 (ca-lookup#50) this repo is the package only. The lookup page moved to usegis/lookup
(lookup.usegis.org), the data to usegis/data (a zip per county in each release), and the old Pages site here is off.
Git history still holds `counties/`, `public/` and the page's code.

## Where things stand (2026-12-29)

- 0.8.1 (2027-01-02): the same code as 0.8.0, and the first release from GitHub. npm drops a new trusted publisher that
  hasn't published within two days, and keeps it after that.
- 0.8.0 (2026-12-29): more ways of writing a road, only when nothing else matches: other spacing, county road numbers, and
  another zipcode for six-digit rural numbers. A name a letter or two off is suggested.
- 0.7.0: two towns with the same address, with ranges inside each town's name, `found.towns`, and a suggestion for each.
- 0.6.0 (2026-12-21): two- or three-digit county keys, `statesSource()` for more than one state (`nv-031`), and
  `parseLink()`. 0.5.0 (2026-12-19): `suggest()`, half numbers (1206 1/2), streets typed without their St or Ave, and
  names ending in CA. 0.4.1: a street as typed beats a near match in the next county. 0.4.0: both precincts of a split
  address (`found.other`). 0.3.0: `npx precinct-lookup fetch <county>`. 0.2.1: aliases, hyphenated house numbers,
  highway names and county abbreviations. 0.2.0 is deprecated.

## The package

- `src/lookup.ts` is the whole package: parse, match, `remoteSource()` for the published files, `outline()`,
  `suggest()`, `statesSource()` and `parseLink()`. No map, districts or races.
- `bin/precinct-lookup.js` is `npx precinct-lookup fetch <county>`: plain Node with no dependencies. It copies a
  county's files from lookup.usegis.org into a local `counties/` folder, in the same layout, removes zipcodes the site
  dropped, and adds the county to the local `index.json`.
- `make check` lints, type-checks, runs the specs at 100% coverage and builds `dist/` (not committed). Run it before
  every commit that touches `src/` or `bin/`.
- A `v*` tag publishes: `ci.yml`'s publish job runs `npm publish` with npm trusted publishing (no token), after
  checking the tag matches `package.json`'s version. Woodie pushes the tag, or says yes first. Keep code comments to
  one line.

## Matching

- A place name before the house number is skipped (as Google Maps copies addresses); a missing St/Ave, a different
  street type (Ln for Rd) and either spelling of a direction (W Civic Center Dr, Civic Center Dr W) are tried in turn.
  A zipcode in no county says "Invalid address".
- `716-498`, `651-25` and `73-580` are one house number, then the first number is tried; any other hyphenated number,
  like `1-49` or `1234-1236`, is its first number. County abbreviations such as `WY` and `TERR` read as `WAY` and
  `TER`, the same as the build.
- Only when nothing else matches: other spacing or a short word (Stone Wall Rd, Stonewall Rd), a county road by its letter
  and number (County B-7 Rd, Co Rd B7), then, for house numbers of six digits, the same road in the county's other zipcodes.
  Those numbers are map coordinates, so it's the same place; a short number can be another town.
- A name a letter or two off is only suggested, never answered, since it can be another street.
- Unit numbers are ignored, and so is a unit letter before the street, as in 514 A McCloud Ave (#17); A St keeps its
  letter.
- Near a county line, a street as typed beats a near match in the next county (#9).
- An address in two towns (#26) isn't a split one: a split address is one place in two precincts, and this is two places.
  Its street's ranges are inside each town's name, and `suggest()` offers each. Release the package, then update the
  lookup page, before any published file uses the shape: 0.6.2 throws on it.
- No other zipcode fallback: an address the ranges miss says so, rather than guessing from its zipcode.

## The README's Sources section

Older county `DISCLAIMER.txt` files link to `https://github.com/usegis/precinct-lookup#sources`, so the README keeps
a section with that heading, pointing to usegis.org/data.
