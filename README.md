# Precinct lookup

[![npm](https://img.shields.io/npm/v/precinct-lookup.svg)](https://www.npmjs.com/package/precinct-lookup)
[![CI](https://github.com/usegis/precinct-lookup/actions/workflows/ci.yml/badge.svg)](https://github.com/usegis/precinct-lookup/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/usegis/precinct-lookup.svg)](LICENSE)

Finding a voter's precinct from an address usually means sending the address to an API.
Counties already publish the required information.

`precinct-lookup` turns a street address into a precinct, and the precinct's shape for a map, right
in the browser. It reads small static files of street ranges, built for all 58 California counties
from each county's public data. The [sample app](https://lookup.usegis.org/) shows each
precinct on a map.

<p>
  <img align="top" src="docs/41-46126.png" alt="Redwood City City Hall in San Mateo County precinct 46126" width="49%">
  <img align="top" src="docs/43-7461.png" alt="San Jose City Hall in Santa Clara County precinct 7461" width="49%">
</p>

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
`41-44007` as a home-state precinct, and `nv-031-8110` as one in Nevada, for `lookupLink`:

```js
const { county, number } = parseLink('nv-031-8110')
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

This repo shares the finished street ranges and outlines. The tools that build them aren't here yet,
while we're still working out the best way to handle each county's data.

The code is MIT; the data in `counties/` is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
crediting each county's sources, unless a county's `DISCLAIMER.txt` lists its own license.
