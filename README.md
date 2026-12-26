# Precinct lookup

[![npm](https://img.shields.io/npm/v/precinct-lookup.svg)](https://www.npmjs.com/package/precinct-lookup)
[![CI](https://github.com/usegis/precinct-lookup/actions/workflows/ci.yml/badge.svg)](https://github.com/usegis/precinct-lookup/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/usegis/precinct-lookup.svg)](LICENSE)

Finding a voter's precinct from an address usually means sending the address to an API.
Counties already publish the required information.

The `precinct-lookup` package turns a street address into a precinct, and the precinct's shape for a map, right
in the browser. It reads small static files of street ranges, built for all 58 California counties
from each county's public data.

- **Data:** [usegis/data](https://github.com/usegis/data) publishes each county's files, as a zip in each release.
- **Sample app:** [lookup.usegis.org](https://lookup.usegis.org/) shows each precinct on a map; its code is
  [usegis/lookup](https://github.com/usegis/lookup).
- **Simple counties:** [usegis/street-ranges](https://github.com/usegis/street-ranges) builds ranges from a county's
  public layers.

- **Compact data:** a zipcode's ranges are one small JSON file, on any static host. No database,
  no server.
- **Privacy:** the address never leaves the device. Only that zipcode's files are fetched, and the
  ranges hold no voter data.
- **Forgiving input:** addresses can be typed or pasted the way people write them. `12 Oak Court, Apt 3`
  finds `OAK CT`, `100 West Main St` finds `MAIN ST W`, `Hwy 1` and `CA-1` are the same road, and a
  place name copied from Google Maps is skipped.
- **Data compliance:** each county's `DISCLAIMER.txt` carries the county's own words, its sources
  and how current they are, and any license, linked with each answer.
- **Small counties:** a county that keeps its precinct map and addresses as public layers can run
  its own lookup on a free host, with whatever it wants to show for each precinct.

## Use it in your app

```bash
npm install precinct-lookup
```

```js
import { lookup, outline, remoteSource } from 'precinct-lookup'

const source = remoteSource()  // the California files, or remoteSource('https://your.copy/counties/')
const answer = await lookup('701 Laurel St, Menlo Park, CA 94025', source)
answer.text                    // '44013: San Mateo County'
answer.found                   // { county: '41', number: '44013', zip: '94025' }
const shape = await outline(answer.found, source)  // GeoJSON
```

A few addresses, such as a mobile home park on a precinct line, are in two precincts in the county's own records.
The answer's text then names both, and `answer.found.other` holds the second:

```js
const { found } = await lookup('2395 Delaware Ave, Santa Cruz, CA 95060', source)
found.number                   // '31613'
found.other                    // '31631'
const second = await outline({ ...found, number: found.other }, source)
```

### The same address in two towns

Two towns can share a zipcode and each have the same street, with the same house numbers. In 90274, there's a 3717
Palos Verdes Dr N in Palos Verdes Estates and another in Rolling Hills Estates. Where a county's files list the towns,
the answer says which is which, and `found.towns` has each one with its precinct, so an app can ask:

```js
const { text, found } = await lookup('3717 Palos Verdes Dr N 90274', source)
// text: 'This address may be in 5050012D (Palos Verdes Estates) or 5730001A (Rolling Hills Estates): Los Angeles County'
// found.towns: [{ town: 'Palos Verdes Estates', number: '5050012D' }, { town: 'Rolling Hills Estates', number: '5730001A' }]
```

With the town typed, as `3717 Palos Verdes Dr N, Rolling Hills Estates 90274`, it answers from that one. `suggest`,
below, lists the address once for each town. The published California files don't list towns yet: they give both
precincts, as for a split address.

### Suggest streets

To suggest streets as someone types, call `suggest` with what's in the box. It lists the addresses that fit once there
is a house number, part of a street and a zipcode, and an empty list before that:

```js
import { suggest } from 'precinct-lookup'

await suggest('322 Oak 94025', source)
// ['322 Oak Ct 94025', '322 Oak Grove Ave 94025', '322 Oakhurst Pl 94025', '322 Oakwood Pl 94025', '322 Menlo Oaks Dr 94025']
```

### More than one state

Each state's files are their own folder, with their own county numbers, so California's 31 (Placer) and Nevada's 031
(Washoe) don't collide. To look up addresses in several states, give `statesSource` a source for each one, and say which
is home. The home state's counties keep their plain numbers; every other state's start with the state:

```js
import { lookup, lookupLink, parseLink, remoteSource, statesSource } from 'precinct-lookup'

const source = statesSource({
  ca: remoteSource('https://your.copy/ca/counties/'),
  nv: remoteSource('https://your.copy/nv/counties/'),
  az: remoteSource('https://your.copy/az/counties/')
}, 'ca')
const { found } = await lookup('5 State Route 28, Crystal Bay, NV 89402', source)
found.county                   // 'nv-031'
```

The zipcode says which state an address is in, so nobody picks one. Links work the same way: `parseLink` reads
`41-44007` as a home-state precinct, and `nv-031-8110` as one in Nevada, for `lookupLink`. Given the home state, it
also reads `ca-41-44007` as `41-44007`, so links can always name their state:

```js
const { county, number } = parseLink('nv-031-8110', 'ca')
const answer = await lookupLink(county, number, source)
```

A county's number can be two digits or three; each precinct number in its files starts with it.

A page without a build step can load it from a CDN:
`import { lookup, remoteSource } from 'https://cdn.jsdelivr.net/npm/precinct-lookup/+esm'`.
What a precinct means (its districts, representatives or polling place) is left to your app;
[Your own county lookup](docs/COUNTY_LOOKUP.md) shows one way.

## Host a county's files

To serve the files yourself, copy a county's from lookup.usegis.org into `counties/`, and run it
again to update them:

```bash
npx precinct-lookup fetch "San Mateo"
```

A county is its number (`41`) or its name; name several to copy each, and add `--dir` for
another folder. Then use `remoteSource('https://your.site/counties/')`, and keep each
county's `DISCLAIMER.txt` with its files.

## Sources

Each county's ranges come from the best it publishes: each address with its precinct, address
points or parcels placed on its precinct map, or Census TIGER where there's nothing else.
[UseGIS data](https://usegis.org/data/) has a page for each county, saying where its data comes from, and
[Sources](https://usegis.org/data/ca/sources) explains the approach and what a county can share. The file layout, build
rules and how to make ranges for your own area are in [Developer notes](docs/DEVELOPER.md).

The code is MIT. The data is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), crediting each county's
sources, unless a county's `DISCLAIMER.txt` lists its own license; its home is
[usegis/data](https://github.com/usegis/data).
