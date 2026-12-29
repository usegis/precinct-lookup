// Address to precinct: parse an address, match it against a county's street ranges, and answer with the precinct.
import type { Feature, FeatureCollection, Polygon } from 'geojson'

// An address the county lists in two precincts has a range of its own, with the other precinct last.
export type Range = [low: number, high: number, precinct: string, other?: string]
// Where two towns in a zipcode have the same address, a street's ranges are inside each town's name.
export type Towns = Record<string, Range[]>
export type Streets = Record<string, Range[] | Towns>
export type Index = Record<string, { name: string, zipcodes: string[], aliases?: Record<string, string> }>
export type Shapes = FeatureCollection<Polygon>
export interface Source {
  index: () => Promise<Index>
  file: (county: string, zip: string) => Promise<Streets>
  mapIndex: (county: string) => Promise<Record<string, string>>
  maps: (county: string, zip: string) => Promise<Shapes>
}
export interface Found {
  county: string
  number: string
  zip: string
  other?: string
  // An address in more than one town: each one, with its precinct.
  towns?: { town: string, number: string }[]
}
export interface Answer { text: string, found?: Found }
export interface Address { number: number, fallback?: number, street: string, zip: string | null }

const STREET_WORDS: Record<string, string> = {
  STREET: 'ST',
  AVENUE: 'AVE',
  AV: 'AVE',
  ROAD: 'RD',
  DRIVE: 'DR',
  LANE: 'LN',
  COURT: 'CT',
  PLACE: 'PL',
  CIRCLE: 'CIR',
  BOULEVARD: 'BLVD',
  TERRACE: 'TER',
  PARKWAY: 'PKWY',
  HIGHWAY: 'HWY',
  TRAIL: 'TRL',
  NORTH: 'N',
  SOUTH: 'S',
  EAST: 'E',
  WEST: 'W',
  FIRST: '1ST',
  SECOND: '2ND',
  THIRD: '3RD',
  FOURTH: '4TH',
  FIFTH: '5TH',
  SIXTH: '6TH',
  SEVENTH: '7TH',
  EIGHTH: '8TH',
  NINTH: '9TH',
  TENTH: '10TH',
  ELEVENTH: '11TH',
  TWELFTH: '12TH'
}

// Street types only as the last word, so HILL RD and PLAZA N keep their names.
const LAST_WORDS: Record<string, string> = {
  ALLEY: 'ALY',
  PLAZA: 'PLZ',
  HILL: 'HL',
  SQUARE: 'SQ',
  CROSSING: 'XING',
  LP: 'LOOP',
  TERR: 'TER',
  // County abbreviations, as Los Angeles writes WY for Way
  WY: 'WAY',
  BL: 'BLVD',
  CI: 'CIR',
  CR: 'CIR',
  CM: 'CMN',
  TL: 'TRL',
  TE: 'TER',
  WK: 'WALK',
  AL: 'ALY',
  GL: 'GLN',
  PY: 'PKWY',
  HY: 'HWY'
}

const UNIT = /\s+(?:(?:APT|UNIT|STE|SUITE|SPC|OFC|BLDG|RM|FL|LOT|TRLR|LOWR|UPPR|REAR|FRNT|BSMT|PH)\b|#).*$/

export function normalizeStreet (street: string): string {
  const words = street.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[.'’]/g, '').replace(UNIT, '')
    .split(/\s+/).filter(Boolean).map((word) => STREET_WORDS[word] ?? word)
  if (words[0] === 'SAINT') words[0] = 'ST'
  if (words.length > 1) words[words.length - 1] = LAST_WORDS[words[words.length - 1]] ?? words[words.length - 1]
  return words.join(' ').replace(/^COUNTY RD\b/, 'CO RD').replace(/^ALAMEDA DE LAS PULGAS$/, 'ALAMEDA')
}

// Lassen's 716-498 and 651-25 and Riverside's 73-580 are one number, else the first: 1-49, 1234-1236.
function houseNumbers (first: string, after = ''): Pick<Address, 'number' | 'fallback'> {
  const joined = (first.length === 3 && after.length >= 1 && after.length <= 3) || (first.length === 2 && after.length === 3)
  return joined ? { number: parseInt(first + after.padStart(3, '0'), 10), fallback: parseInt(first, 10) } : { number: parseInt(first, 10) }
}

// The house number as typed, its one or two parts, the street, and the zipcode.
function splitAddress (text: string) {
  let rest = text.toUpperCase().replace(/\s+/g, ' ').trim()
  const zipMatch = rest.match(/\b(\d{5})(-\d{4})?$/)
  if (zipMatch) rest = rest.slice(0, zipMatch.index).trim()
  rest = rest.replace(/[\s,]+(CA|CALIFORNIA)$/, '').trim()
  // A place name first, as Google Maps copies it ("Modoc Medical Center, 1111 N Nagle St"), is skipped.
  const pieces = rest.split(',').map((piece) => piece.trim())
  const at = pieces.findIndex((piece) => /^\d/.test(piece))
  const part = pieces[at] ?? ''
  const match = part.match(/^((\d+)(?:-(\d+))?\S*(?:\s+(?:1\/2|½))?)\s+(.+)$/)
  return match && { typed: match[1], first: match[2], after: match[3], street: match[4], places: pieces.slice(at + 1), zip: zipMatch && zipMatch[1] }
}

export function parseAddress (text: string): Address | null {
  const parts = splitAddress(text)
  return parts && { ...houseNumbers(parts.first, parts.after), street: normalizeStreet(parts.street), zip: parts.zip }
}

// Both spellings of a direction count, as data can hold W CIVIC CENTER DR and CIVIC CENTER DR W side by side.
function sameStreet (names: string[], typed: string): string[] {
  const moved = /^[NSEW] /.test(typed) ? `${typed.slice(2)} ${typed[0]}` : typed.replace(/^(.+) ([NSEW])$/, '$2 $1')
  return names.filter((name) => name === typed || name === moved)
}

// Exact, or missing its N/S/E/W; then a known street followed by a city; then missing its St/Ave.
function matchingStreets (names: string[], typed: string): string[] {
  const exact = sameStreet(names, typed)
  if (!exact.length) exact.push(...withDirection(names, typed))
  if (exact.length) return exact
  const withCity = names.filter((name) => typed.startsWith(`${name} `))
  if (withCity.length) {
    const longest = Math.max(...withCity.map((name) => name.length))
    return withCity.filter((name) => name.length === longest)
  }
  const untyped = withType(names, typed)
  return untyped.length ? untyped : otherType(names, typed)
}

function withDirection (names: string[], typed: string): string[] {
  return names.filter((name) => /^[NSEW] /.test(name) && name.slice(2) === typed)
}

function withType (names: string[], typed: string): string[] {
  return names.filter((name) => name.startsWith(`${typed} `))
}

// The same street with another type, as Sheriff Cady Ln for the Census's Sheriff Cady Rd.
const TYPES = /^(?:ST|AVE|RD|LN|DR|CT|WAY|PL|BLVD|CIR|TER|PKWY|HWY|TRL|LOOP|ALY|PLZ|SQ|XING|HL|RUN|PATH|ROW|WALK)$/
function otherType (names: string[], typed: string): string[] {
  const base = (name: string): string | null => {
    const words = name.split(' ')
    return words.length > 1 && TYPES.test(words[words.length - 1]) ? words.slice(0, -1).join(' ') : null
  }
  const typedBase = base(typed)
  return typedBase ? names.filter((name) => base(name) === typedBase) : []
}

// The street after a unit letter, as 514 A McCloud Ave. A direction stays, and so does the letter of A St.
function withoutUnit (street: string): string | undefined {
  const rest = street.match(/^[A-DF-MO-RT-VX-Z] (.+)$/)?.[1]
  return rest && !TYPES.test(normalizeStreet(street).slice(2).replace(/ [NSEW]$/, '')) ? rest : undefined
}

// A state or US highway by any of its names: Hwy 139, CA-139, State Rte 139. Not Old Hwy 49 or Co Hwy 20.
const HIGHWAY = /^(?:([NSEW]) )?(?:(?:(?:STATE|ST|CA|CALIFORNIA|US) )?(?:HWY|RTE|RT|ROUTE) |(?:STATE|CALIFORNIA) |(?:SR|CA|US)[ -])(\d+[A-Z]?)(?: (?:HWY|RD|ST|AVE))?(?: ([NSEW]))?$/
function sameHighway (names: string[], typed: string): string[] {
  const wanted = typed.match(HIGHWAY)
  if (!wanted) return []
  const side = (match: RegExpMatchArray) => match[1] ?? match[3]
  return names.filter((name) => {
    const highway = name.match(HIGHWAY)
    return highway?.[2] === wanted[2] && (!side(wanted) || !side(highway) || side(highway) === side(wanted))
  })
}

const SHORT_WORDS: Record<string, string> = { CREEK: 'CRK', HEIGHTS: 'HTS', MOUNTAIN: 'MTN', RANCH: 'RNCH', SERVICE: 'SVC' }

// The same letters however they're spaced or shortened: Stone Wall Rd for Stonewall Rd, Oak Heights Dr for Oak Hts Dr.
function sameLetters (names: string[], typed: string): string[] {
  const letters = (name: string) => name.split(' ').map((word) => SHORT_WORDS[word] ?? word).join('').replace(/[^A-Z0-9]/g, '')
  return names.filter((name) => letters(name) === letters(typed))
}

// A county road by its letter and number: County B-7 Rd, Co Rd B7, Co Hwy B-7.
function sameCountyRoad (names: string[], typed: string): string[] {
  const road = (name: string) => name.match(/^(?:COUNTY|CO) (?:.* )?([A-Z])-?(\d+)\b/)?.slice(1).join('')
  return road(typed) ? names.filter((name) => road(name) === road(typed)) : []
}

function edits (a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) next.push(Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)))
    row = next
  }
  return row[b.length]
}

// A name one letter off, or two in a long name, with the same first letter and type: Woodlend Ave for Woodland Ave. Only suggested, as it can be another street.
function nearSpelling (names: string[], typed: string): string[] {
  const parts = (name: string) => { const at = name.lastIndexOf(' '); return TYPES.test(name.slice(at + 1)) ? [name.slice(0, at), name.slice(at + 1)] : [name, ''] }
  const [base, type] = parts(typed)
  const most = base.length > 8 ? 2 : base.length > 4 ? 1 : 0
  if (!most || /\d|^CO /.test(base)) return [] // CO RD P and CO RD PP are two roads
  return names.filter((name) => {
    const [other, otherType] = parts(name)
    return otherType === type && other[0] === base[0] && !/\d/.test(other) && edits(base, other) <= most
  })
}

function rangeAt (ranges: Range[], number: number): Range | undefined {
  return ranges.find(([low, high]) => low % 2 === number % 2 && low <= number && number <= high)
}

// The range with a house number, or one for each town that has it, unless a town's whole name is typed.
function rangesAt (ranges: Range[] | Towns, number: number, places: string[]): { range: Range, town?: string }[] {
  if (Array.isArray(ranges)) return [rangeAt(ranges, number)].flatMap((range) => range ? [{ range }] : [])
  const found = Object.entries(ranges).flatMap(([town, inside]) => [rangeAt(inside, number)].flatMap((range) => range ? [{ range, town }] : []))
  const named = found.filter(({ town }) => places.includes(town.toUpperCase()))
  return named.length ? named : found
}

interface CountyStreets { county: string, streets: Streets }
interface Match { county: string, name: string, range: Range, town?: string }

type Matcher = (names: string[], typed: string) => string[]
// The street as typed beats a neighboring county's near match, and a street without the number gives way: 11TH AVE to S 11TH AVE, JACKSON to JACKSON ST.
const MATCHERS: Matcher[] = [sameStreet, matchingStreets, withDirection, withType, sameHighway]
// Another spelling counts only when nothing above matches, and only one street fits.
const SPELLINGS: Matcher[] = [sameCountyRoad, sameLetters]

function rangesWith (files: CountyStreets[], { number, street }: Address, places: string[], matchers = MATCHERS): Match[] {
  for (const match of matchers) {
    const found = files.flatMap(({ county, streets }) => match(Object.keys(streets), street).flatMap((name) => {
      // The town can follow with no comma: "220 Highland Ave Middletown Township".
      const after = street.startsWith(`${name} `) ? [street.slice(name.length + 1)] : []
      return rangesAt(streets[name], number, [...places, ...after]).map((found) => ({ county, name, ...found }))
    }))
    if (found.length) return matchers === SPELLINGS && new Set(found.map(({ name }) => name)).size > 1 ? [] : found
  }
  return []
}

// The street files for a zipcode, from each county that has it.
async function filesFor (typed: string, source: Source) {
  const counties = await source.index()
  // A county-only zipcode (92415, 93009) is read as the one around it.
  const zip = Object.values(counties).map((c) => c.aliases?.[typed]).find(Boolean) ?? typed
  const listed = Object.keys(counties).filter((county) => counties[county].zipcodes.includes(zip))
  return { counties, zip, files: await Promise.all(listed.map(async (county) => ({ county, streets: await source.file(county, zip) }))) }
}

async function otherZipcodes (files: CountyStreets[], counties: Index, zip: string, source: Source): Promise<CountyStreets[]> {
  return Promise.all(files.flatMap(({ county }) => counties[county].zipcodes.filter((other) => other !== zip)
    .map(async (other) => ({ county, streets: await source.file(county, other) }))))
}

export async function lookup (text: string, source: Source): Promise<Answer> {
  const address = parseAddress(text)
  if (!address) return { text: 'Please enter a street address, starting with the house number.' }
  if (!address.zip) return { text: 'Please include the zip code.' }
  const { counties, zip, files } = await filesFor(address.zip, source)
  if (!files.length) return { text: 'Invalid address' }
  const places = splitAddress(text)!.places
  const at = (number: number, street = address.street, matchers = MATCHERS, from = files) => new Map(rangesWith(from, { ...address, number, street }, places, matchers).map((found) => [found.range[2], found]))
  let found = at(address.number)
  if (!found.size && address.fallback !== undefined) found = at(address.fallback)
  const street = withoutUnit(address.street)
  if (!found.size && street) found = at(address.number, street)
  if (!found.size) found = at(address.number, address.street, SPELLINGS)
  // Six-digit rural numbers are map coordinates, so the same road in a neighboring zipcode is the same place.
  if (!found.size && address.number >= 100000) found = at(address.number, address.street, [sameStreet], await otherZipcodes(files, counties, zip, source))
  const [first, ...rest] = found.values()
  if (!first) return { text: "Sorry, that address isn't in the street ranges." }
  const { county, range } = first
  if (rest.some(({ town, name, county: other }) => !town || name !== first.name || other !== county)) return { text: "There's more than one match. Please add St, Ave, etc." }
  // Each precinct number starts with its county's code, two digits or three: 41 in 4144007, 031 in 0318110.
  const code = county.replace(/^[a-z]+-/, '')
  const plain = (precinct?: string | number) => String(precinct).slice(code.length).replace(/^0+/, '')
  if (rest.length) {
    const towns = [first, ...rest].map(({ range, town }) => ({ town: town!, number: plain(range[2]) }))
    const text = towns.map(({ town, number }) => `${number} (${town})`).join(' or ')
    return { text: `This address may be in ${text}: ${counties[county].name}`, found: { county, number: towns[0].number, zip, other: towns[1].number, towns } }
  }
  const [number, other] = range.slice(2).map(plain)
  if (other) return { text: `This address may be in ${number} or ${other}: ${counties[county].name}`, found: { county, number, zip, other } }
  return { text: `${number}: ${counties[county].name}`, found: { county, number, zip } }
}

// S JACKSON ST for SO JACKSON ST and JACKSON ST S, so one street is suggested once.
function oneSpelling (name: string): string {
  return name.replace(/^([NS])O /, '$1 ').replace(/^(.+) ([NSEW])$/, '$2 $1')
}

function readable (name: string): string {
  return name.toLowerCase().replace(/(^|[^a-z0-9'])([a-z])/g, (_, before, letter) => before + letter.toUpperCase()).replace(/^Us\b/, 'US')
}

// How well a street fits what's typed so far: 0 starts with it, 1 after a direction, 2 at a later word; undefined doesn't.
function fit (name: string, typed: string): number | undefined {
  const street = normalizeStreet(typed)
  const whole = street.split(' ').at(-1) !== typed.split(' ').at(-1)// WEST, now W, is a whole word, not the start of WOODLAND
  const starts = (text: string) => text.startsWith(typed) || (whole ? `${text} `.startsWith(`${street} `) : text.startsWith(street))
  const words = name.split(' ')
  const at = words.findIndex((_, i) => starts(words.slice(i).join(' ')))
  if (at < 0) return undefined
  return at === 1 && /^(?:[NSEW]|NO|SO)$/.test(words[0]) ? 1 : Math.min(at * 2, 2)
}

// The towns to choose between, when an address is in more than one precinct across them.
function townsApart (found: { range: Range, town?: string }[]): string[] {
  return new Set(found.map(({ range }) => range[2])).size > 1 ? found.map(({ town }) => town!) : []
}

// Whole addresses for a house number, the start of a street and a zipcode: 322 Oak 94025 could be 322 Oak Ct 94025, listed once for each town that has it.
export async function suggest (text: string, source: Source): Promise<string[]> {
  const parts = splitAddress(text)
  if (!parts?.zip) return []
  const typed = parts.street.replace(/[.'’]/g, '').replace(UNIT, '')
  const { number, fallback } = houseNumbers(parts.first, parts.after)
  const { files } = await filesFor(parts.zip, source)
  const tries: [number | undefined, string | undefined][] = [[number, typed], [fallback, typed], [number, withoutUnit(typed)]]
  const ranks = new Map<string, { name: string, rank: number, towns: string[] }>()
  for (const [at, street] of tries) {
    if (at === undefined || street === undefined || ranks.size) continue
    const matches = files.flatMap(({ streets }) => Object.keys(streets).map((name) => ({ name, found: rangesAt(streets[name], at, parts.places) })))
    for (const { name, found } of matches.filter(({ found }) => found.length)) {
      const [rank, key] = [fit(name, street), oneSpelling(name)]
      if (rank !== undefined && (!ranks.has(key) || name === key)) ranks.set(key, { name, rank, towns: townsApart(found) })
    }
  }
  if (!ranks.size) {
    for (const { streets } of files) {
      for (const name of nearSpelling(Object.keys(streets), normalizeStreet(typed))) {
        const found = rangesAt(streets[name], number, parts.places)
        if (found.length) ranks.set(oneSpelling(name), { name, rank: 2, towns: townsApart(found) })
      }
    }
  }
  const streets = [...ranks.values()].sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name, 'en', { numeric: true }))
  if (streets.length === 1 && !streets[0].towns.length && oneSpelling(streets[0].name) === oneSpelling(normalizeStreet(typed))) return []
  return streets.flatMap(({ name, towns }) => (towns.length ? towns.map((town) => `, ${town}`) : ['']).map((town) => `${parts.typed} ${readable(name)}${town} ${parts.zip}`))
}

// A link to a precinct: 41-44007, 42-10-0512, or another state's county with its state first, as nv-031-8110.
const LINK = /^((?:[a-z]{2}-)?\d{2,3})-0*([0-9a-z][0-9a-z.-]*)$/i

// A link with the home state first, as ca-41-44007, names the same precinct as 41-44007.
export function parseLink (text: string, home?: string): { county: string, number: string } | null {
  const match = text.trim().match(LINK)
  if (!match) return null
  const county = match[1].toLowerCase()
  return { county: home && county.startsWith(`${home}-`) ? county.slice(home.length + 1) : county, number: match[2].toUpperCase() }
}

export async function lookupLink (county: string, number: string, source: Source): Promise<Answer> {
  const name = (await source.index())[county]?.name
  const zip = (await source.mapIndex(county))[number]
  if (!name || !zip) return { text: `Sorry, there's no map for ${county}-${number}.` }
  return { text: `${number}: ${name}`, found: { county, number, zip } }
}

// The files published at lookup.usegis.org, which allow any site to fetch them.
export const DATA = 'https://lookup.usegis.org/counties/'
const NO_SHAPES: Shapes = { type: 'FeatureCollection', features: [] }

// The published files, or a copy at another address; a file that isn't there reads as empty.
export function remoteSource (base: string = DATA, fetcher: (url: string) => Promise<Response> = (url) => fetch(url)): Source {
  const get = <T>(path: string, none: T): Promise<T> => fetcher(`${base}${path}.json`).then((reply) => reply.ok ? reply.json() : none)
  return {
    index: () => get('index', {}),
    file: (county, zip) => get(`${county}/streets/${zip}`, {}),
    mapIndex: (county) => get(`${county}/shapes/index`, {}),
    maps: (county, zip) => get(`${county}/shapes/${zip}`, NO_SHAPES)
  }
}

// Several states' sources as one: the home state's counties keep their keys (41), and another state's start with it (nv-031).
export function statesSource (states: Record<string, Source>, home: string): Source {
  const named = (state: string, county: string) => state === home ? county : `${state}-${county}`
  const split = (county: string): [Source, string] => {
    const state = Object.keys(states).find((name) => name !== home && county.startsWith(`${name}-`))
    return state ? [states[state], county.slice(state.length + 1)] : [states[home], county]
  }
  return {
    index: async () => {
      const indexes = await Promise.all(Object.entries(states).map(async ([state, source]) =>
        Object.entries(await source.index()).map(([county, entry]) => [named(state, county), entry] as const)))
      return Object.fromEntries(indexes.flat())
    },
    file: (county, zip) => { const [source, key] = split(county); return source.file(key, zip) },
    mapIndex: (county) => { const [source, key] = split(county); return source.mapIndex(key) },
    maps: (county, zip) => { const [source, key] = split(county); return source.maps(key, zip) }
  }
}

// The found precinct's outline, for a map; a county without outlines has none.
export async function outline ({ county, number, zip }: Found, source: Source): Promise<Feature<Polygon> | undefined> {
  return (await source.maps(county, zip)).features.find((feature) => feature.id === number)
}
