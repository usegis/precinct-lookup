import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { justBeforeEach } from 'penultimate'
import { DATA, lookup, lookupLink, outline, parseLink, remoteSource, statesSource } from '../../src/lookup.ts'
import type { Answer, Found, Index, Source, Streets } from '../../src/lookup.ts'

const SHAPE = { type: 'Feature', id: '44007', properties: {}, geometry: { type: 'Polygon', coordinates: [] } }
const FILES: Record<string, unknown> = {
  'https://example.org/data/index.json': { 41: { name: 'San Mateo County', zipcodes: ['94025'] } },
  'https://example.org/data/41/shapes/94025.json': { type: 'FeatureCollection', features: [SHAPE] }
}
const fetcher = async (url: string) => ({ ok: url in FILES, json: async () => FILES[url] }) as Response
const FOUND: Found = { county: '41', number: '44007', zip: '94025' }
const context = describe

// A state's files in memory: its index, and streets and shapes index by county.
function stateSource (index: Index, streets: Record<string, Streets>, shapes: Record<string, Record<string, string>> = {}): Source {
  return {
    index: async () => index,
    file: async (county, zip) => streets[`${county}/${zip}`] ?? {},
    mapIndex: async (county) => shapes[county] ?? {},
    maps: async () => ({ type: 'FeatureCollection', features: [] })
  }
}

const CALIFORNIA = stateSource(
  { 31: { name: 'Placer County', zipcodes: ['96143'] }, 41: { name: 'San Mateo County', zipcodes: ['94025'] } },
  { '31/96143': { 'N LAKE BLVD': [[8001, 8099, '311234']] }, '41/94025': { 'OCONNOR ST': [[1, 233, '4144007']] } },
  { 41: { 44007: '94025' } }
)
const NEVADA = stateSource(
  { '031': { name: 'Washoe County', zipcodes: ['89402'] } },
  { '031/89402': { 'STATE ROUTE 28': [[1, 99, '0318110']] } },
  { '031': { 8110: '89402' } }
)
const ARIZONA = stateSource(
  { 27: { name: 'Yuma County', zipcodes: ['85364'] } },
  { '27/85364': { 'S CORTEZ ST': [[11821, 11821, '27044']] } }
)

describe('remoteSource', () => {
  afterEach(() => { vi.unstubAllGlobals() })

  it('reads the files at the address given', async () => {
    expect(await remoteSource('https://example.org/data/', fetcher).index()).toEqual(FILES['https://example.org/data/index.json'])
  })

  it('reads a missing file as empty', async () => {
    const source = remoteSource('https://example.org/data/', fetcher)
    expect(await source.file('41', '99999')).toEqual({})
    expect(await source.mapIndex('41')).toEqual({})
    expect(await source.maps('41', '99999')).toEqual({ type: 'FeatureCollection', features: [] })
  })

  it('reads the published files by default', async () => {
    const fetched = vi.fn(async () => ({ ok: true, json: async () => ({}) }))
    vi.stubGlobal('fetch', fetched)
    await remoteSource().index()
    expect(fetched).toHaveBeenCalledWith(`${DATA}index.json`)
  })
})

describe('outline', () => {
  const source = remoteSource('https://example.org/data/', fetcher)

  it('gives the precinct found', async () => {
    expect(await outline(FOUND, source)).toEqual(SHAPE)
  })

  it('gives nothing when the county has no outline for it', async () => {
    expect(await outline({ ...FOUND, number: '44008' }, source)).toBeUndefined()
  })
})

describe('lookup', () => {
  let source: Source
  let text: string
  let answer: Answer

  justBeforeEach(async () => { answer = await lookup(text, source) })

  context('when the county has a three-digit code', () => {
    beforeEach(() => {
      source = NEVADA
      text = '5 State Route 28, Crystal Bay, NV 89402'
    })

    it('leaves all three digits off the precinct', () => {
      expect(answer.text).toBe('8110: Washoe County')
    })

    it('names the county by its three digits', () => {
      expect(answer.found).toEqual({ county: '031', number: '8110', zip: '89402' })
    })
  })
})

describe('parseLink', () => {
  it('reads a county and precinct', () => {
    expect(parseLink('41-44007')).toEqual({ county: '41', number: '44007' })
  })

  it('reads a precinct with hyphens in it', () => {
    expect(parseLink('42-10-0512')).toEqual({ county: '42', number: '10-0512' })
  })

  it('reads another state first, and a three-digit county', () => {
    expect(parseLink('NV-031-8110')).toEqual({ county: 'nv-031', number: '8110' })
  })

  it('reads the home state first as no state at all', () => {
    expect(parseLink('ca-10-3-B', 'ca')).toEqual({ county: '10', number: '3-B' })
  })

  it('keeps another state when the home state is given', () => {
    expect(parseLink('nv-031-8110', 'ca')).toEqual({ county: 'nv-031', number: '8110' })
  })

  it('reads an address as no link', () => {
    expect(parseLink('238 OConnor St 94025')).toBeNull()
  })
})

describe('statesSource', () => {
  let source: Source
  let text: string
  let answer: Answer

  beforeEach(() => { source = statesSource({ ca: CALIFORNIA, nv: NEVADA, az: ARIZONA }, 'ca') })

  it("keeps the home state's county keys, and puts each other state first", async () => {
    expect(Object.keys(await source.index())).toEqual(['31', '41', 'nv-031', 'az-27'])
  })

  context('with an address in the home state', () => {
    beforeEach(() => { text = "201 O'Connor St, Menlo Park, CA 94025" })
    justBeforeEach(async () => { answer = await lookup(text, source) })

    it('finds the precinct as one state alone would', () => {
      expect(answer.found).toEqual({ county: '41', number: '44007', zip: '94025' })
    })
  })

  context('with an address in another state', () => {
    beforeEach(() => { text = '5 State Route 28, Crystal Bay, NV 89402' })
    justBeforeEach(async () => { answer = await lookup(text, source) })

    it('names the county with its state', () => {
      expect(answer.found).toEqual({ county: 'nv-031', number: '8110', zip: '89402' })
    })

    it('gives the county name', () => {
      expect(answer.text).toBe('8110: Washoe County')
    })
  })

  context('with a county number the states share', () => {
    beforeEach(() => { text = '8011 N Lake Blvd, Kings Beach, CA 96143' })
    justBeforeEach(async () => { answer = await lookup(text, source) })

    it("reads the home state's county", () => {
      expect(answer.text).toBe('1234: Placer County')
    })
  })

  context("with a link to another state's precinct", () => {
    beforeEach(() => { text = 'nv-031-8110' })
    justBeforeEach(async () => {
      const link = parseLink(text)!
      answer = await lookupLink(link.county, link.number, source)
    })

    it('opens its precinct', () => {
      expect(answer.found).toEqual({ county: 'nv-031', number: '8110', zip: '89402' })
    })
  })

  context('with a link to a state it does not have', () => {
    beforeEach(() => { text = 'or-031-8110' })
    justBeforeEach(async () => {
      const link = parseLink(text)!
      answer = await lookupLink(link.county, link.number, source)
    })

    it('says there is no map', () => {
      expect(answer.text).toBe("Sorry, there's no map for or-031-8110.")
    })
  })

  it("reads another state's shapes", async () => {
    expect(await source.maps('az-27', '85364')).toEqual({ type: 'FeatureCollection', features: [] })
  })
})
