// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { justBeforeEach } from 'penultimate'
import { lookup, lookupLink, normalizeStreet, parseAddress, start, suggest } from '../../src/main.ts'
import type { Address, Answer, Index, Shapes, Source, Streets } from '../../src/main.ts'

const drawn = vi.hoisted(() => ({ maps: 0, outlines: [] as unknown[], removed: 0, fitted: 0, loading: false, zoom: '', level: 0, center: [] as unknown }))
vi.mock('leaflet', () => {
  const layer = { addTo: () => layer, isLoading: () => drawn.loading, once: (_event: string, loaded: () => void) => { setTimeout(loaded) } }
  return {
    map: (_element: unknown, opening: { center: unknown, zoom: number }) => {
      drawn.maps++
      drawn.center = opening.center
      drawn.level = opening.zoom
      return {
        attributionControl: { setPrefix: () => {} },
        zoomControl: { setPosition: (corner: string) => { drawn.zoom = corner } },
        createPane: () => ({ style: {} }),
        invalidateSize: () => {},
        getBoundsZoom: () => 16,
        setView: (center: unknown, level: number) => { drawn.fitted++; drawn.center = center; drawn.level = level }
      }
    },
    point: (x: number, y: number) => ({ x, y }),
    tileLayer: () => layer,
    svg: () => ({}),
    geoJSON: (shape: unknown) => {
      drawn.outlines.push(shape)
      const outline = { addTo: () => outline, getBounds: () => ({ getCenter: () => 'the precinct' }), remove: () => { drawn.removed++ } }
      return outline
    }
  }
})

const MENLO_PARK: Streets = {
  'OCONNOR ST': [[1, 233, '4144007'], [2, 498, '4144007'], [235, 483, '4144031'], [485, 499, '4144043']],
  'E OKEEFE ST': [[2, 200, '4144007']],
  'WOODLAND AVE': [[301, 899, '4144009'], [500, 898, '4144009']],
  'CAMPO BELLO': [[2, 10, '4134009']],
  'CAMPO BELLO CT': [[1, 99, '4134009'], [2, 98, '4134009']],
  'CIVIC CENTER DR W': [[100, 198, '4144009']]
}
const DALY_CITY: Streets = {
  'N LYCETT ST': [[101, 199, '4156060']],
  'S LYCETT ST': [[101, 199, '4156050']]
}
const SAN_JOSE: Streets = { 'BAMBI LN': [[2301, 2699, '430007904'], [2530, 2698, '430007904']] }
const NORTH_BEACH: Streets = { 'VALLEJO ST': [[801, 1085, '387309'], [806, 1070, '387309']] }
const EAST_PALO_ALTO: Streets = {
  'NEWELL RD': [[2, 198, '4140010']],
  'W BAYSHORE RD': [[2400, 2598, '4140010']]
}
const PALO_ALTO: Streets = {
  'NEWELL RD': [[900, 1398, '430002075']],
  'W BAYSHORE RD': [[2450, 2586, '430002102']]
}

const NAMES: Record<string, string> = { 38: 'San Francisco County', 41: 'San Mateo County', 43: 'Santa Clara County' }
const indexOf = (paths: string[]): Index => Object.fromEntries(Object.keys(NAMES).map((county) => [county, {
  name: NAMES[county],
  zipcodes: paths.filter((path) => path.startsWith(`${county}/`)).map((path) => path.slice(3))
}]))
const sourceFor = (files: Record<string, Streets>): Source => ({
  index: async () => indexOf(Object.keys(files)),
  file: async (county, zip) => files[`${county}/${zip}`],
  mapIndex: async () => ({}),
  maps: async () => ({ type: 'FeatureCollection', features: [] })
})
const shape = (id: string) => ({ type: 'Feature' as const, id, properties: {}, geometry: { type: 'Polygon' as const, coordinates: [[[-121.8, 37.3], [-121.79, 37.3], [-121.79, 37.31], [-121.8, 37.3]]] } })
const SHAPES: Shapes = { type: 'FeatureCollection', features: [shape('7904'), shape('A101'), shape('10-0512'), shape('510100.01')] }
const settled = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('normalizeStreet', () => {
  let typed: string
  let street: string

  justBeforeEach(() => { street = normalizeStreet(typed) })

  context('when the street type is spelled out', () => {
    beforeEach(() => { typed = 'Woodland Avenue' })

    it('abbreviates it', () => {
      expect(street).toBe('WOODLAND AVE')
    })
  })

  context('when a county abbreviates the type its own way', () => {
    beforeEach(() => { typed = 'Sunset Wy' })

    it('uses the usual abbreviation', () => {
      expect(street).toBe('SUNSET WAY')
    })
  })

  context('when the street type is one San Francisco abbreviates', () => {
    beforeEach(() => { typed = 'Clarion Alley' })

    it('abbreviates it', () => {
      expect(street).toBe('CLARION ALY')
    })
  })

  context('when the type word starts the name', () => {
    beforeEach(() => { typed = 'Hill Rd' })

    it('keeps the name', () => {
      expect(street).toBe('HILL RD')
    })
  })

  context('when the type word is the whole name', () => {
    beforeEach(() => { typed = 'Plaza' })

    it('keeps the name', () => {
      expect(street).toBe('PLAZA')
    })
  })

  context('when the direction and number are spelled out', () => {
    beforeEach(() => { typed = 'West Third Street' })

    it('abbreviates both', () => {
      expect(street).toBe('W 3RD ST')
    })
  })

  context('when the name has an apostrophe', () => {
    beforeEach(() => { typed = "O'Connor St" })

    it('removes it', () => {
      expect(street).toBe('OCONNOR ST')
    })
  })

  context('when a unit follows the street', () => {
    beforeEach(() => { typed = 'E Okeefe St Apt 4' })

    it('removes the unit', () => {
      expect(street).toBe('E OKEEFE ST')
    })
  })

  context('when the unit is a pound sign', () => {
    beforeEach(() => { typed = 'E Okeefe St #4' })

    it('removes the unit', () => {
      expect(street).toBe('E OKEEFE ST')
    })
  })

  context('when the name starts with Saint', () => {
    beforeEach(() => { typed = 'Saint Francis St' })

    it('uses the county\'s St', () => {
      expect(street).toBe('ST FRANCIS ST')
    })
  })

  context('when it is a numbered county road', () => {
    beforeEach(() => { typed = 'County Road 98' })

    it('uses Census\'s Co Rd and keeps the number', () => {
      expect(street).toBe('CO RD 98')
    })
  })

  context('when it is Alameda de las Pulgas', () => {
    beforeEach(() => { typed = 'Alameda de las Pulgas' })

    it('uses the county\'s shorter name', () => {
      expect(street).toBe('ALAMEDA')
    })
  })
})

describe('parseAddress', () => {
  let text: string
  let address: Address | null

  justBeforeEach(() => { address = parseAddress(text) })

  context('with a city, state and zip code', () => {
    beforeEach(() => { text = '353 Tennyson Ave, Palo Alto, CA 94301' })

    it('finds the number, street and zip code', () => {
      expect(address).toEqual({ number: 353, street: 'TENNYSON AVE', zip: '94301' })
    })
  })

  context('with a place name first, as Google Maps copies it', () => {
    beforeEach(() => { text = 'Modoc Medical Center, 1111 N Nagle St, Alturas, CA 96101' })

    it('reads the address after it', () => {
      expect(address).toEqual({ number: 1111, street: 'N NAGLE ST', zip: '96101' })
    })
  })

  context('with a zip+4', () => {
    beforeEach(() => { text = '1350 W Bayshore Rd 94303-1234' })

    it('keeps the first five digits', () => {
      expect(address?.zip).toBe('94303')
    })
  })

  context('with a street that ends in the letters of the state', () => {
    beforeEach(() => { text = '16600 Via Pacifica, Pacific Palisades,CA 90272' })

    it('drops only the state', () => {
      expect(address?.street).toBe('VIA PACIFICA')
    })

    it('keeps the street when no state follows', () => {
      expect(parseAddress('16600 Via Pacifica 90272')?.street).toBe('VIA PACIFICA')
    })
  })

  context('with a house number suffix', () => {
    beforeEach(() => { text = '238B Oconnor St 94025' })

    it('keeps the digits', () => {
      expect(address?.number).toBe(238)
    })
  })

  context('with a half after the house number', () => {
    beforeEach(() => { text = '1206 1/2 1st St, Corning, CA 96021' })

    it('keeps the whole number', () => {
      expect(address?.number).toBe(1206)
    })

    it('leaves the half out of the street', () => {
      expect(address?.street).toBe('1ST ST')
    })
  })

  context('with the half as one character', () => {
    beforeEach(() => { text = '1206 ½ 1st St, Corning, CA 96021' })

    it('leaves the half out of the street', () => {
      expect(address?.street).toBe('1ST ST')
    })
  })

  context('with a hyphen in the house number', () => {
    beforeEach(() => { text = '716-498 Hyatt Ln, Janesville, CA 96114' })

    it('reads one number, not a range', () => {
      expect(address?.number).toBe(716498)
    })
  })

  context('with a short part after the hyphen', () => {
    beforeEach(() => { text = '651-25 Foothill Rd 96114' })

    it('pads it to three digits', () => {
      expect(address?.number).toBe(651025)
    })
  })

  context('without a zip code', () => {
    beforeEach(() => { text = '238 Oconnor St' })

    it('has no zip code', () => {
      expect(address?.zip).toBeNull()
    })
  })

  context('without a house number', () => {
    beforeEach(() => { text = 'Oconnor St 94025' })

    it('is not an address', () => {
      expect(address).toBeNull()
    })
  })
})

describe('lookup', () => {
  let text: string
  let files: Record<string, Streets>
  let answer: Answer

  beforeEach(() => {
    files = {
      '38/94133': NORTH_BEACH,
      '41/94025': MENLO_PARK,
      '41/94015': DALY_CITY,
      '43/95116': SAN_JOSE,
      '41/94303': EAST_PALO_ALTO,
      '43/94303': PALO_ALTO
    }
  })

  justBeforeEach(async () => { answer = await lookup(text, sourceFor(files)) })

  context('with a San Mateo address', () => {
    beforeEach(() => { text = "238 O'Connor Street, Menlo Park, CA 94025" })

    it('gives the short precinct and county', () => {
      expect(answer.text).toBe('44007: San Mateo County')
    })
  })

  context('with a San Francisco address', () => {
    beforeEach(() => { text = '977 Vallejo St, San Francisco, CA 94133' })

    it('gives the precinct and county', () => {
      expect(answer.text).toBe('7309: San Francisco County')
    })
  })

  context('with a Santa Clara address', () => {
    beforeEach(() => { text = '2501 Bambi Ln, San Jose 95116' })

    it('drops the zeros from the precinct', () => {
      expect(answer.text).toBe('7904: Santa Clara County')
    })
  })

  context('when the precinct changes partway along a side', () => {
    beforeEach(() => { text = '359 Oconnor St 94025' })

    it('uses the range holding that number', () => {
      expect(answer.text).toBe('44031: San Mateo County')
    })
  })

  context('when the number is only in a range on the other side', () => {
    beforeEach(() => { text = '101 E Okeefe St 94025' })

    it('finds no range', () => {
      expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
    })
  })

  context('when the number is past every range', () => {
    beforeEach(() => { text = '202 E Okeefe St 94025' })

    it('finds no range', () => {
      expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
    })
  })

  context('when the street is not listed', () => {
    beforeEach(() => { text = '100 Nowhere Ln 94025' })

    it('finds no range', () => {
      expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
    })
  })

  context('when the county lists the address in two precincts', () => {
    beforeEach(() => {
      files['43/95116'] = { 'BAMBI LN': [[2301, 2499, '430007904'], [2501, 2501, '430007904', '430007905'], [2503, 2699, '430007904']] }
    })

    context('and the address has no unit', () => {
      beforeEach(() => { text = '2501 Bambi Ln 95116' })

      it('names both precincts', () => {
        expect(answer.text).toBe('This address may be in 7904 or 7905: Santa Clara County')
      })

      it('gives the app both precincts', () => {
        expect(answer.found).toEqual({ county: '43', number: '7904', zip: '95116', other: '7905' })
      })
    })

    context('and the address has a unit', () => {
      beforeEach(() => { text = '2501 Bambi Ln Unit 107, San Jose, CA 95116' })

      it('still names both precincts', () => {
        expect(answer.text).toBe('This address may be in 7904 or 7905: Santa Clara County')
      })
    })

    context('and the address is next door', () => {
      beforeEach(() => { text = '2503 Bambi Ln 95116' })

      it('gives its one precinct', () => {
        expect(answer.text).toBe('7904: Santa Clara County')
      })
    })
  })

  context('when the zip code crosses the county line', () => {
    context('and only San Mateo has the number', () => {
      beforeEach(() => { text = '104 Newell Rd 94303' })

      it('answers from San Mateo', () => {
        expect(answer.text).toBe('40010: San Mateo County')
      })
    })

    context('and only Santa Clara has the number', () => {
      beforeEach(() => { text = '1158 Newell Rd 94303' })

      it('answers from Santa Clara', () => {
        expect(answer.text).toBe('2075: Santa Clara County')
      })
    })

    context('and the street as typed is in one, and a near match in the other', () => {
      beforeEach(() => {
        files['41/94303'] = { 'WILLOW WAY': [[1, 99, '4140010']] }
        files['43/94303'] = { 'WILLOW DR': [[1, 99, '430002075']] }
        text = '17 Willow Way 94303'
      })

      it('answers with the street as typed', () => {
        expect(answer.text).toBe('40010: San Mateo County')
      })
    })

    context('and both counties have the number', () => {
      beforeEach(() => { text = '2526 W Bayshore Rd 94303' })

      it('asks for more detail', () => {
        expect(answer.text).toBe("There's more than one match. Please add St, Ave, etc.")
      })
    })
  })

  context('when the typed direction comes first but the county puts it last', () => {
    beforeEach(() => { text = '150 W Civic Center Dr, Menlo Park, CA 94025' })

    it('finds the street', () => {
      expect(answer.text).toBe('44009: San Mateo County')
    })
  })

  context('when the data has the street under both direction spellings', () => {
    beforeEach(() => {
      files['41/94401'] = { 'CIVIC CENTER DR W': [[400, 698, '4168841']], 'W CIVIC CENTER DR': [[120, 700, '4168841']] }
      text = '700 Civic Center Drive West, San Mateo, CA 94401'
    })

    it('uses the spelling whose range holds the number', () => {
      expect(answer.text).toBe('68841: San Mateo County')
    })
  })

  context('when the typed direction comes last but the county puts it first', () => {
    beforeEach(() => { text = '151 Lycett St N, Daly City, CA 94015' })

    it('finds the street', () => {
      expect(answer.text).toBe('56060: San Mateo County')
    })
  })

  context('when the typed street is missing its direction', () => {
    context('and one street fits', () => {
      beforeEach(() => {
        files['41/94015'] = { 'N LYCETT ST': DALY_CITY['N LYCETT ST'] }
        text = '151 Lycett St 94015'
      })

      it('uses that street', () => {
        expect(answer.text).toBe('56060: San Mateo County')
      })
    })

    context('and two streets fit', () => {
      beforeEach(() => { text = '151 Lycett St 94015' })

      it('asks for more detail', () => {
        expect(answer.text).toBe("There's more than one match. Please add St, Ave, etc.")
      })
    })

    context('and the bare name is a street too', () => {
      beforeEach(() => {
        files['41/94015'] = { ...DALY_CITY, 'LYCETT ST': [[1, 99, '4156070']] }
      })

      context('whose range holds the number', () => {
        beforeEach(() => { text = '51 Lycett St 94015' })

        it('uses the bare name', () => {
          expect(answer.text).toBe('56070: San Mateo County')
        })
      })

      context('without a range for the number', () => {
        context('and one street with a direction fits', () => {
          beforeEach(() => {
            delete files['41/94015']['S LYCETT ST']
            text = '151 Lycett St 94015'
          })

          it('uses that street', () => {
            expect(answer.text).toBe('56060: San Mateo County')
          })
        })

        context('and two streets with a direction fit', () => {
          beforeEach(() => { text = '151 Lycett St 94015' })

          it('asks for more detail', () => {
            expect(answer.text).toBe("There's more than one match. Please add St, Ave, etc.")
          })
        })
      })
    })
  })

  context('when a city follows the street without a comma', () => {
    beforeEach(() => { text = '53 Campo Bello Ct Menlo Park 94025' })

    it('uses the longest street that fits', () => {
      expect(answer.text).toBe('34009: San Mateo County')
    })
  })

  context('when the typed street is missing its type', () => {
    beforeEach(() => { text = '703 Woodland 94025' })

    it('finds the street', () => {
      expect(answer.text).toBe('44009: San Mateo County')
    })

    context('and the bare name is a street without the number', () => {
      beforeEach(() => { files['41/94025'] = { ...files['41/94025'], WOODLAND: [[1, 99, '4144010']] } })

      it('finds the street with the type', () => {
        expect(answer.text).toBe('44009: San Mateo County')
      })
    })

    context('and the bare name with a direction is a street without the number', () => {
      beforeEach(() => { files['41/94025'] = { ...files['41/94025'], 'S WOODLAND': [[1, 99, '4144010']] } })

      it('finds the street with the type', () => {
        expect(answer.text).toBe('44009: San Mateo County')
      })
    })
  })

  context('when a unit letter comes before the street', () => {
    beforeEach(() => { text = '703 A Woodland Avenue 94025' })

    it('reads the building', () => {
      expect(answer.text).toBe('44009: San Mateo County')
    })

    context('and a street starts with that letter', () => {
      beforeEach(() => { files['41/94025'] = { ...files['41/94025'], 'A WOODLAND AVE': [[701, 799, '4144010']] } })

      it('keeps the street as typed', () => {
        expect(answer.text).toBe('44010: San Mateo County')
      })
    })
  })

  context('when the street is named with a letter', () => {
    beforeEach(() => { files['41/94025'] = { ...files['41/94025'], 'A ST': [[1, 99, '4144010']], 'N ST': [[1, 999, '4144011']], 'S ST': [[1, 999, '4144011']] } })

    context('and has the number', () => {
      beforeEach(() => { text = '51 A St 94025' })

      it('finds the street', () => {
        expect(answer.text).toBe('44010: San Mateo County')
      })
    })

    context("and doesn't have the number", () => {
      it.each(['703 A St 94025', '703 A Street 94025', '703 A St S 94025'])('is not in the ranges: %s', async (address) => {
        expect((await lookup(address, sourceFor(files))).found).toBeUndefined()
      })
    })
  })

  context('when the typed street has another type than the data', () => {
    beforeEach(() => { text = '703 Woodland Rd 94025' })

    it('finds the street', () => {
      expect(answer.text).toBe('44009: San Mateo County')
    })
  })

  context('when the typed street has no type and matches nothing', () => {
    beforeEach(() => { text = '703 Nowhere 94025' })

    it('is not in the ranges', () => {
      expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
    })
  })

  context("with a county-only zip code the county's index aliases", () => {
    it('reads the zip code around it', async () => {
      const source = sourceFor(files)
      const index = await source.index()
      index[41].aliases = { 94026: '94025' }
      const found = await lookup('238 Oconnor St 94026', { ...source, index: async () => index })
      expect([found.text, found.found?.zip]).toEqual(['44007: San Mateo County', '94025'])
    })
  })

  context('without a zip code', () => {
    beforeEach(() => { text = '238 Oconnor St' })

    it('asks for one', () => {
      expect(answer.text).toBe('Please include the zip code.')
    })
  })

  context('without a house number', () => {
    beforeEach(() => { text = 'Oconnor St 94025' })

    it('asks for an address', () => {
      expect(answer.text).toBe('Please enter a street address, starting with the house number.')
    })
  })

  context('with a zip code in neither county', () => {
    beforeEach(() => { text = '99 Nowhere Ln 90210' })

    it('says so', () => {
      expect(answer.text).toBe('Invalid address')
    })
  })
})

describe('suggest', () => {
  const OAKS: Streets = {
    'MENLO OAKS DR': [[200, 998, '4147480']],
    'OAK GROVE AVE': [[200, 598, '4144014']],
    'OAK CT': [[100, 498, '4144007']],
    'OAK AVE': [[1600, 1998, '4144020']],
    'OAK HILL RD': [[301, 399, '4144021']],
    'N OAK ST': [[300, 398, '4144022']],
    'WOODLAND AVE': [[300, 398, '4144009']],
    'W OAK ST': [[300, 398, '4144009']],
    '1ST ST': [[300, 398, '4144009']],
    '11TH ST': [[300, 398, '4144009']],
    '2ND ST': [[300, 398, '4144009']],
    'US HWY 101': [[300, 398, '4144009']],
    'S JACKSON ST': [[1, 99, '4144009']],
    'SO JACKSON ST': [[1, 199, '4144009']],
    'JACKSON ST': [[1, 99, '4144010']],
    "O'BRIEN DR": [[1, 99, '4144010']]
  }
  const suggested = (text: string) => suggest(text, sourceFor({ '41/94025': OAKS }))

  it('lists the streets with the house number, those that start with the name first', async () => {
    expect(await suggested('322 OAK 94025')).toEqual([
      '322 Oak Ct 94025', '322 Oak Grove Ave 94025', '322 N Oak St 94025', '322 W Oak St 94025', '322 Menlo Oaks Dr 94025'
    ])
  })

  it.each([
    ['part of a word', '322 Oak G 94025', ['322 Oak Grove Ave 94025']],
    ['an odd house number', '321 Oak 94025', ['321 Oak Hill Rd 94025']],
    ['a word the data abbreviates', '322 First 94025', ['322 1st St 94025']],
    ['a direction spelled out', '322 West 94025', ['322 W Oak St 94025']],
    ['a half number', '322 1/2 Oak C 94025', ['322 1/2 Oak Ct 94025']],
    ['a city before the zipcode', '322 oak c, Menlo Park, CA 94025', ['322 Oak Ct 94025']],
    ['a US highway', '322 us 94025', ['322 US Hwy 101 94025']],
    ['two spellings of one street', '51 S Jack 94025', ['51 S Jackson St 94025']],
    ['only the other spelling has the number', '151 Jackson 94025', ['151 So Jackson St 94025']],
    ['a whole street that is also part of another', '51 Jackson St 94025', ['51 Jackson St 94025', '51 S Jackson St 94025']],
    ['a hyphenated number', '322-326 Oak C 94025', ['322-326 Oak Ct 94025']],
    ['a unit letter before the street', '322 A Oak C 94025', ['322 Oak Ct 94025']]
  ])('reads %s', async (_, text, addresses) => {
    expect(await suggested(text)).toEqual(addresses)
  })

  it.each([
    ['the street is complete', '322 Oak Ct 94025'],
    ['no street has the house number', '5000 Oak 94025'],
    ['no street fits', '322 Nowhere 94025'],
    ['a street named with a letter lacks the number', '322 A St 94025'],
    ['the zipcode is in no county', '322 Oak 90210'],
    ['there is no street yet', '322 94025']
  ])('lists nothing when %s', async (_, text) => {
    expect(await suggested(text)).toEqual([])
  })

  it('reads nothing before there is a zipcode', async () => {
    const index = vi.fn(async () => ({}))
    expect(await suggest('322 Oak', { ...sourceFor({}), index })).toEqual([])
    expect(index).not.toHaveBeenCalled()
  })
})

describe('the page before anything is typed', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = readFileSync('public/index.html', 'utf8')
  })

  it('starts with Apply disabled', () => {
    expect(document.querySelector<HTMLButtonElement>('button[type=submit]')?.disabled).toBe(true)
  })

  it('starts with no reset', () => {
    expect(document.querySelector<HTMLButtonElement>('button[type=reset]')?.hidden).toBe(true)
  })
})

describe('start', () => {
  let fetchFile: ReturnType<typeof vi.fn>
  let typed: string

  const reply = (body: unknown) => ({ ok: body !== null, status: body === null ? 404 : 200, json: async () => body })
  const result = () => document.getElementById('result')?.textContent
  const applyButton = () => document.querySelector<HTMLButtonElement>('button[type=submit]')!
  const resetButton = () => document.querySelector<HTMLButtonElement>('button[type=reset]')!
  const map = () => document.querySelector<HTMLElement>('#map')!
  const countyData = () => document.querySelector<HTMLElement>('#county-data')!
  const copy = () => document.querySelector<HTMLAnchorElement>('#copy')!
  const box = () => document.querySelector('input')!
  const retype = (text: string) => {
    document.querySelector('input')!.value = text
    document.querySelector('input')!.dispatchEvent(new Event('input'))
  }

  // Each test starts the page again on the same window, so its listeners go when the test ends.
  const listening: Array<[string, EventListenerOrEventListenerObject]> = []
  afterEach(() => {
    vi.restoreAllMocks()
    listening.splice(0).forEach(([type, listener]) => { window.removeEventListener(type, listener) })
  })

  beforeEach(() => {
    const listen = window.addEventListener.bind(window)
    vi.spyOn(window, 'addEventListener').mockImplementation((type: string, listener: EventListenerOrEventListenerObject) => {
      listening.push([type, listener])
      listen(type, listener)
    })
    document.documentElement.innerHTML = readFileSync('public/index.html', 'utf8')
    Object.assign(drawn, { maps: 0, outlines: [], removed: 0, fitted: 0, loading: false, zoom: '', level: 0, center: [] })
    document.documentElement.className = ''
    fetchFile = vi.fn(async (url: string) => reply(
      ({
        'counties/index.json': indexOf(['43/95116', '43/95117']),
        'counties/43/streets/95116.json': SAN_JOSE,
        'counties/43/shapes/index.json': { 7904: '95116', A101: '95116', '10-0512': '95116', 510100.01: '95116' },
        'counties/43/shapes/95116.json': SHAPES
      } as Record<string, unknown>)[url] ?? null))
    typed = '2501 Bambi Ln 95116'
    history.replaceState(null, '', '/')
  })

  justBeforeEach(async () => {
    start({ document, fetch: fetchFile as unknown as typeof fetch })
    if (typed) {
      retype(typed)
      document.querySelector('form')!.requestSubmit()
    }
    await settled()
  })

  context('when the page opens', () => {
    beforeEach(() => { typed = '' })

    it('shows the State Capitol', () => {
      expect(drawn.center).toEqual([38.5767, -121.4934])
      expect(drawn.level).toBe(16)
    })

    it('names it for screen readers', () => {
      expect(map().ariaLabel).toBe('Map of the California State Capitol')
    })
  })

  context('when the street ranges load', () => {
    it('disables Apply', () => {
      expect(applyButton().disabled).toBe(true)
    })

    it('offers a reset', () => {
      expect(resetButton().hidden).toBe(false)
    })

    it('shows the precinct', () => {
      expect(result()).toBe('7904: Santa Clara County')
    })

    it('asks for the index, then only the file for that zip code', () => {
      expect(fetchFile.mock.calls.map(([url]) => url)).toEqual(['counties/index.json', 'counties/43/streets/95116.json', 'counties/43/shapes/95116.json'])
    })

    it('never sends the street or house number', () => {
      expect(JSON.stringify(fetchFile.mock.calls)).not.toMatch(/BAMBI|2501/i)
    })

    it("links to the county's data disclaimer", () => {
      expect(document.querySelector('#disclaimer')!.getAttribute('href')).toBe('disclaimer.html#43-7904')
    })

    it('shows the data links', () => {
      expect(countyData().hidden).toBe(false)
    })
  })

  context('when the typed street could be several', () => {
    const list = () => document.querySelector<HTMLElement>('#suggestions')!
    const options = () => [...list().querySelectorAll('li')]
    const listed = () => options().map((option) => option.textContent)
    const chosen = () => options().findIndex((option) => option.ariaSelected === 'true')
    const press = (key: string) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true })
      box().dispatchEvent(event)
      return event
    }
    let streets: Streets

    beforeEach(() => {
      typed = ''
      streets = { 'BAMBI LN': [[2301, 2699, '430007904']], 'BAMBOO CT': [[2501, 2599, '430007904']] }
      const others = fetchFile.getMockImplementation() as (url: string) => Promise<unknown>
      fetchFile = vi.fn(async (url: string) => url === 'counties/43/streets/95116.json' ? reply(streets) : others(url))
    })

    justBeforeEach(async () => {
      retype('2501 Bamb 95116')
      await settled()
    })

    it('lists them', () => {
      expect(listed()).toEqual(['2501 Bambi Ln 95116', '2501 Bamboo Ct 95116'])
    })

    it('tells screen readers the list is open', () => {
      expect([list().hidden, box().getAttribute('aria-expanded')]).toEqual([false, 'true'])
    })

    it('fetches only the index and the file for that zip code', () => {
      expect(fetchFile.mock.calls.map(([url]) => url)).toEqual(['counties/index.json', 'counties/43/streets/95116.json'])
    })

    it('keeps the cursor in the box when the list is pressed', () => {
      const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
      options()[0].dispatchEvent(event)
      expect(event.defaultPrevented).toBe(true)
    })

    context('and more is typed', () => {
      justBeforeEach(async () => {
        retype('2501 Bambo 95116')
        await settled()
      })

      it('lists only what still fits', () => {
        expect(listed()).toEqual(['2501 Bamboo Ct 95116'])
      })

      it('fetches nothing again', () => {
        expect(fetchFile).toHaveBeenCalledTimes(2)
      })
    })

    context('and the box changes before the list is ready', () => {
      justBeforeEach(async () => {
        retype('2501 Bambo 95116')
        retype('2501 Bambi 95116')
        await settled()
      })

      it('lists only the latest', () => {
        expect(listed()).toEqual(['2501 Bambi Ln 95116'])
      })
    })

    context('and one is clicked', () => {
      justBeforeEach(async () => {
        options()[1].click()
        await settled()
      })

      it('fills in the address', () => {
        expect(box().value).toBe('2501 Bamboo Ct 95116')
      })

      it('looks it up', () => {
        expect(result()).toBe('7904: Santa Clara County')
      })

      it('closes the list', () => {
        expect([list().hidden, box().getAttribute('aria-expanded')]).toEqual([true, 'false'])
      })
    })

    context('and the space around them is clicked', () => {
      justBeforeEach(() => { list().click() })

      it('keeps the list open', () => {
        expect(list().hidden).toBe(false)
      })
    })

    context('and the arrow keys are pressed', () => {
      it('moves down, then around to the first', () => {
        expect(['ArrowDown', 'ArrowDown', 'ArrowDown'].map((key) => { press(key); return chosen() })).toEqual([0, 1, 0])
      })

      it('moves up from the last', () => {
        expect(['ArrowUp', 'ArrowUp', 'ArrowUp'].map((key) => { press(key); return chosen() })).toEqual([1, 0, 1])
      })

      it('names the one chosen for screen readers', () => {
        press('ArrowDown')
        expect(box().getAttribute('aria-activedescendant')).toBe(options()[0].id)
      })
    })

    context('and Enter is pressed on one', () => {
      justBeforeEach(async () => {
        press('ArrowDown')
        press('Enter')
        await settled()
      })

      it('looks it up', () => {
        expect([box().value, result()]).toEqual(['2501 Bambi Ln 95116', '7904: Santa Clara County'])
      })
    })

    context('and Enter is pressed before choosing', () => {
      it('leaves the key to the form', () => {
        expect(press('Enter').defaultPrevented).toBe(false)
      })
    })

    context('and the address is looked up before choosing', () => {
      beforeEach(() => { streets['BAMBOO CT'] = [[2501, 2599, '430007905']] })

      justBeforeEach(async () => {
        document.querySelector('form')!.requestSubmit()
        await settled()
      })

      it('lists them again', () => {
        expect(listed()).toEqual(['2501 Bambi Ln 95116', '2501 Bamboo Ct 95116'])
      })
    })

    context('and Escape is pressed', () => {
      justBeforeEach(() => { press('Escape') })

      it('closes the list', () => {
        expect(list().hidden).toBe(true)
      })

      it('leaves the arrow keys alone', () => {
        expect(press('ArrowDown').defaultPrevented).toBe(false)
      })
    })

    context('and the visitor leaves the box', () => {
      justBeforeEach(() => { box().dispatchEvent(new Event('blur')) })

      it('closes the list', () => {
        expect(list().hidden).toBe(true)
      })
    })

    context('and the visitor resets', () => {
      justBeforeEach(() => { resetButton().click() })

      it('closes the list', () => {
        expect(list().hidden).toBe(true)
      })
    })

    context('and more streets fit than the list holds', () => {
      beforeEach(() => {
        streets = Object.fromEntries('ABCDEFGHIJ'.split('').map((letter) => [`BAMB${letter} ST`, [[2501, 2599, '430007904']]]))
      })

      it('lists the first eight', () => {
        expect(listed()).toHaveLength(8)
      })
    })
  })

  context('when the street ranges fail to load while typing', () => {
    beforeEach(() => {
      typed = ''
      const others = fetchFile
      fetchFile = vi.fn(others).mockRejectedValueOnce(new Error('offline'))
    })

    justBeforeEach(async () => {
      retype('2501 Bamb 95116')
      await settled()
    })

    it('lists nothing', () => {
      expect(document.querySelector<HTMLElement>('#suggestions')!.hidden).toBe(true)
    })

    it('tries again with the next letter', async () => {
      retype('2501 Bambi 95116')
      await settled()
      expect(document.querySelector('#suggestions')!.textContent).toBe('2501 Bambi Ln 95116')
    })
  })

  context('when the visitor edits the address', () => {
    justBeforeEach(() => { retype('2503 Bambi Ln 95116') })

    it('enables Apply', () => {
      expect(applyButton().disabled).toBe(false)
    })
  })

  context('when the visitor retypes the same address', () => {
    justBeforeEach(() => { retype(typed) })

    it('keeps Apply disabled', () => {
      expect(applyButton().disabled).toBe(true)
    })
  })

  context('when the visitor empties the box', () => {
    justBeforeEach(() => { retype('') })

    it('keeps Apply disabled', () => {
      expect(applyButton().disabled).toBe(true)
    })
  })

  context('when the visitor resets', () => {
    justBeforeEach(() => { resetButton().click() })

    it('clears the address', () => {
      expect(document.querySelector('input')?.value).toBe('')
    })

    it('clears the precinct', () => {
      expect(result()).toBe('')
    })

    it('leaves Apply disabled until something is typed', () => {
      expect(applyButton().disabled).toBe(true)
    })

    it('hides the button again', () => {
      expect(resetButton().hidden).toBe(true)
    })

    it('puts the cursor back in the box', () => {
      expect(document.activeElement).toBe(document.querySelector('input'))
    })

    it('hides the data links', () => {
      expect(countyData().hidden).toBe(true)
    })
  })

  context('when the address has no precinct', () => {
    beforeEach(() => { typed = '99 Nowhere Ln 95116' })

    it('says so', () => {
      expect(result()).toBe("Sorry, that address isn't in the street ranges.")
    })

    it('shows no data links', () => {
      expect(countyData().hidden).toBe(true)
    })

    it('leaves Apply enabled to try again', () => {
      expect(applyButton().disabled).toBe(false)
    })

    it('offers a reset', () => {
      expect(resetButton().hidden).toBe(false)
    })

    context("and the visitor prints from the browser's menu", () => {
      justBeforeEach(() => { window.dispatchEvent(new Event('beforeprint')) })

      it('leaves the page as it is', () => {
        expect(document.documentElement.classList.contains('printing')).toBe(false)
      })
    })
  })

  context('when the zip code is in the index but its file is missing', () => {
    beforeEach(() => { typed = '100 Nowhere Ln 95117' })

    it('asks to try again', () => {
      expect(result()).toBe("Sorry, the street ranges couldn't be loaded. Please try again.")
    })
  })

  context('when the zip code is in no county', () => {
    beforeEach(() => { typed = '99 Nowhere Ln 90210' })

    it('says the address is invalid', () => {
      expect(result()).toBe('Invalid address')
    })

    it('never asks for a file', () => {
      expect(fetchFile.mock.calls.map(([url]) => url)).toEqual(['counties/index.json'])
    })
  })

  context('when the zip code is missing', () => {
    beforeEach(() => { typed = '2501 Bambi Ln' })

    it('leaves Apply enabled to try again', () => {
      expect(applyButton().disabled).toBe(false)
    })
  })

  context('when the street ranges fail to load', () => {
    beforeEach(() => { fetchFile.mockRejectedValue(new Error('offline')) })

    it('asks to try again', () => {
      expect(result()).toBe("Sorry, the street ranges couldn't be loaded. Please try again.")
    })

    it('leaves Apply enabled to try again', () => {
      expect(applyButton().disabled).toBe(false)
    })
  })

  context('when the precinct has a map', () => {
    it('shows it on the map', () => {
      expect(map().classList).toContain('precinct')
    })

    it('outlines the precinct from the file', () => {
      expect(drawn.outlines.at(-1)).toEqual({ type: 'FeatureCollection', features: [shape('7904')] })
    })

    it('fades everything outside it', () => {
      const [world, ...rings] = (drawn.outlines[0] as ReturnType<typeof shape>).geometry.coordinates
      expect(world).toContainEqual([180, 85])
      expect(rings).toEqual(shape('7904').geometry.coordinates)
    })

    it('fits the map to it, one step out so it has room', () => {
      expect(drawn.fitted).toBe(1)
      expect(drawn.level).toBe(15)
    })

    it('offers to print it', () => {
      expect(document.querySelector<HTMLAnchorElement>('#print')!.hidden).toBe(false)
    })

    context('when the visitor prints it', () => {
      let printed: ReturnType<typeof vi.fn>

      beforeEach(() => {
        printed = vi.fn()
        window.print = printed as typeof window.print
      })

      justBeforeEach(async () => {
        document.querySelector<HTMLAnchorElement>('#print')!.click()
        await settled()
      })

      it('sizes the map to the page, refits it snugly and prints', () => {
        expect(document.documentElement.classList.contains('printing')).toBe(true)
        expect(drawn.fitted).toBe(2)
        expect(drawn.level).toBe(16)
        expect(printed).toHaveBeenCalled()
      })

      context('while tiles are still loading', () => {
        beforeEach(() => { drawn.loading = true })

        it('prints once they load', () => {
          expect(printed).toHaveBeenCalled()
        })
      })

      it('names the address as plain text', () => {
        expect(document.getElementById('address-line')!.textContent).toBe('2501 Bambi Ln 95116')
      })

      it('notes the date, the site and the county disclaimer', () => {
        expect(document.getElementById('print-note')!.textContent).toMatch(
          /^Printed \d{4}-\d\d-\d\d from \S+ · County data and disclaimer: \S+\/disclaimer\.html#43-7904 · Precincts change/)
      })

      context('from a precinct link', () => {
        beforeEach(() => { typed = '43-7904' })

        it('leaves the address line out', () => {
          expect(document.getElementById('address-line')!.textContent).toBe('')
        })
      })

      context('and the print dialog opens', () => {
        justBeforeEach(() => { window.dispatchEvent(new Event('beforeprint')) })

        it("doesn't refit again", () => {
          expect(drawn.fitted).toBe(2)
        })
      })

      context('and the print dialog closes', () => {
        justBeforeEach(() => { window.dispatchEvent(new Event('afterprint')) })

        it('puts the map back', () => {
          expect(document.documentElement.classList.contains('printing')).toBe(false)
          expect(drawn.fitted).toBe(3)
        })
      })
    })

    context("when the visitor prints from the browser's menu", () => {
      justBeforeEach(() => { window.dispatchEvent(new Event('beforeprint')) })

      it('sizes the map to the page, refits it snugly and notes the print', () => {
        expect(document.documentElement.classList.contains('printing')).toBe(true)
        expect(drawn.fitted).toBe(2)
        expect(drawn.level).toBe(16)
        expect(document.getElementById('print-note')!.textContent).toMatch(/^Printed /)
      })

      context('and the print dialog closes', () => {
        justBeforeEach(() => { window.dispatchEvent(new Event('afterprint')) })

        it('puts the map back', () => {
          expect(document.documentElement.classList.contains('printing')).toBe(false)
          expect(drawn.fitted).toBe(3)
        })
      })
    })

    it('puts the zoom buttons in the corner away from the search', () => {
      expect(drawn.zoom).toBe('bottomright')
    })

    context("when a print dialog closes that the page didn't size", () => {
      justBeforeEach(() => { window.dispatchEvent(new Event('afterprint')) })

      it('leaves the map alone', () => {
        expect(drawn.fitted).toBe(1)
      })
    })

    it('names it for screen readers', () => {
      expect(map().ariaLabel).toBe('Map of precinct 7904')
    })

    context('when the visitor looks up another precinct', () => {
      justBeforeEach(async () => {
        retype('43-A101')
        document.querySelector('form')!.requestSubmit()
        await settled()
      })

      it('keeps the one map', () => {
        expect(drawn.maps).toBe(1)
      })

      it('swaps the outline and every layer around it', () => {
        expect(drawn.removed).toBe(4)
        expect(drawn.outlines.at(-1)).toEqual({ type: 'FeatureCollection', features: [shape('A101')] })
      })
    })

    it('offers a link to the precinct, without the address', () => {
      expect(copy().getAttribute('href')).toBe('/#43-7904')
    })

    it('shows the link', () => {
      expect(copy().hidden).toBe(false)
    })

    it('keeps the address out of the URL', () => {
      expect(location.hash).toBe('')
    })
  })

  context('when the address may be in two precincts', () => {
    beforeEach(() => {
      const files: Record<string, unknown> = {
        'counties/index.json': indexOf(['43/95116']),
        'counties/43/streets/95116.json': { 'BAMBI LN': [[2501, 2501, '430007904', '4300A101']] },
        'counties/43/shapes/95116.json': SHAPES
      }
      fetchFile = vi.fn(async (url: string) => reply(files[url] ?? null))
    })

    it('names both', () => {
      expect(result()).toBe('This address may be in 7904 or A101: Santa Clara County')
    })

    it('outlines both on the map', () => {
      expect(drawn.outlines.at(-1)).toEqual({ type: 'FeatureCollection', features: [shape('7904'), shape('A101')] })
    })

    it('names both for screen readers', () => {
      expect(map().ariaLabel).toBe('Map of precincts 7904 and A101')
    })

    it('offers no link, as a link names only one', () => {
      expect(document.querySelector<HTMLAnchorElement>('#copy')!.hidden).toBe(true)
    })

    it('still offers to print it', () => {
      expect(document.querySelector<HTMLAnchorElement>('#print')!.hidden).toBe(false)
    })
  })

  context('when the visitor resets after a map', () => {
    justBeforeEach(() => { resetButton().click() })

    it('takes the precinct off the map', () => {
      expect(map().classList).not.toContain('precinct')
    })

    it('leaves the map where it was', () => {
      expect(drawn.center).toBe('the precinct')
      expect(drawn.level).toBe(15)
    })

    it('hides the link', () => {
      expect(copy().hidden).toBe(true)
    })
  })

  context('when the visitor copies the link', () => {
    let writeText: ReturnType<typeof vi.fn>

    beforeEach(() => {
      writeText = vi.fn(async () => {})
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    })

    justBeforeEach(async () => {
      copy().click()
      await settled()
    })

    it('copies the whole URL', () => {
      expect(writeText).toHaveBeenCalledWith(`${location.origin}/#43-7904`)
    })

    it('says so', () => {
      expect(copy().textContent).toBe('Copied')
    })

    context('when the browser refuses', () => {
      beforeEach(() => { writeText.mockRejectedValue(new Error('denied')) })

      it('suggests copying by hand', () => {
        expect(copy().textContent).toBe('Press and hold to copy')
      })
    })
  })

  context('when the precinct has no map', () => {
    beforeEach(() => { fetchFile.mockImplementation(async (url: string) => reply(url.includes('/shapes/') ? null : url.endsWith('index.json') ? indexOf(['43/95116']) : SAN_JOSE)) })

    it('still shows the precinct', () => {
      expect(result()).toBe('7904: Santa Clara County')
    })

    it('shows no precinct on the map', () => {
      expect(map().classList).not.toContain('precinct')
    })

    it('offers no link', () => {
      expect(copy().hidden).toBe(true)
    })
  })

  context('when the map fails to load', () => {
    beforeEach(() => {
      fetchFile.mockImplementation(async (url: string) => {
        if (url.includes('/shapes/')) throw new Error('offline')
        return reply(url.endsWith('index.json') ? indexOf(['43/95116']) : SAN_JOSE)
      })
    })

    it('still shows the precinct', () => {
      expect(result()).toBe('7904: Santa Clara County')
    })

    it('shows no precinct on the map', () => {
      expect(map().classList).not.toContain('precinct')
    })
  })

  context('when the visitor resets before the answer arrives', () => {
    beforeEach(() => {
      const button = resetButton()
      fetchFile.mockImplementation(async (url: string) => {
        button.click()
        return reply(url.endsWith('index.json') ? indexOf(['43/95116']) : SAN_JOSE)
      })
    })

    it('shows nothing', () => {
      expect(result()).toBe('')
    })
  })

  context('when the visitor resets before the map arrives', () => {
    beforeEach(() => {
      const button = resetButton()
      fetchFile.mockImplementation(async (url: string) => {
        if (url.includes('/shapes/')) button.click()
        return reply(url.includes('/shapes/') ? SHAPES : url.endsWith('index.json') ? indexOf(['43/95116']) : SAN_JOSE)
      })
    })

    it('shows no precinct on the map', () => {
      expect(map().classList).not.toContain('precinct')
    })
  })

  context('when the page opens with a link', () => {
    beforeEach(() => {
      typed = ''
      history.replaceState(null, '', '/#43-7904')
    })

    it('fills in the box', () => {
      expect(box().value).toBe('43-7904')
    })

    it('shows the precinct', () => {
      expect(result()).toBe('7904: Santa Clara County')
    })

    it('shows it on the map', () => {
      expect(map().classList).toContain('precinct')
    })

    it('disables Apply', () => {
      expect(applyButton().disabled).toBe(true)
    })

    it('offers a reset', () => {
      expect(resetButton().hidden).toBe(false)
    })

    it('never asks for the street ranges', () => {
      expect(fetchFile.mock.calls.map(([url]) => url)).toEqual(['counties/index.json', 'counties/43/shapes/index.json', 'counties/43/shapes/95116.json'])
    })

    context('when the visitor resets', () => {
      justBeforeEach(() => { resetButton().click() })

      it('clears the URL', () => {
        expect(location.hash).toBe('')
      })
    })

    context('when the visitor types something else', () => {
      justBeforeEach(() => { retype('2501 Bambi') })

      it('clears the URL', () => {
        expect(location.hash).toBe('')
      })
    })

    context('when the visitor retypes the same link', () => {
      justBeforeEach(() => { retype('43-7904') })

      it('keeps the URL', () => {
        expect(location.hash).toBe('#43-7904')
      })
    })
  })

  context('when the link has leading zeros', () => {
    beforeEach(() => {
      typed = ''
      history.replaceState(null, '', '/#43-0007904')
    })

    it('shortens the box', () => {
      expect(box().value).toBe('43-7904')
    })

    it('shortens the URL', () => {
      expect(location.hash).toBe('#43-7904')
    })
  })

  context('when the URL has something else after the hash', () => {
    beforeEach(() => {
      typed = ''
      history.replaceState(null, '', '/#foo')
    })

    it('ignores it', () => {
      expect(result()).toBe('')
    })
  })

  context('when a link is pasted into an open page', () => {
    beforeEach(() => { typed = '' })

    justBeforeEach(async () => {
      location.hash = '#43-7904'
      await settled()
      await settled()
    })

    it('shows the precinct', () => {
      expect(result()).toBe('7904: Santa Clara County')
    })
  })

  context('when the visitor types a link', () => {
    beforeEach(() => { typed = '43-7904' })

    it('shows the precinct', () => {
      expect(result()).toBe('7904: Santa Clara County')
    })

    it('puts it in the URL', () => {
      expect(location.hash).toBe('#43-7904')
    })
  })

  context('when the visitor types a link with letters', () => {
    beforeEach(() => { typed = '43-a101' })

    it('shows the precinct', () => {
      expect(result()).toBe('A101: Santa Clara County')
    })

    it('puts it in the URL', () => {
      expect(location.hash).toBe('#43-A101')
    })
  })

  context('when the page opens with a hyphenated precinct', () => {
    beforeEach(() => {
      typed = ''
      history.replaceState(null, '', '/#43-10-0512')
    })

    it('shows the precinct', () => {
      expect(result()).toBe('10-0512: Santa Clara County')
    })

    it('keeps the URL', () => {
      expect(location.hash).toBe('#43-10-0512')
    })
  })

  context('when the precinct number has a decimal', () => {
    beforeEach(() => {
      typed = ''
      history.replaceState(null, '', '/#43-510100.01')
    })

    it('shows the precinct', () => {
      expect(result()).toBe('510100.01: Santa Clara County')
    })

    it('keeps the URL', () => {
      expect(location.hash).toBe('#43-510100.01')
    })
  })

  context('when the visitor types a link with no map', () => {
    beforeEach(() => { typed = '41-99999' })

    it('says so', () => {
      expect(result()).toBe("Sorry, there's no map for 41-99999.")
    })

    it('leaves Apply enabled to try again', () => {
      expect(applyButton().disabled).toBe(false)
    })

    it('keeps it out of the URL', () => {
      expect(location.hash).toBe('')
    })
  })

  context('when an address follows a link', () => {
    beforeEach(() => {
      typed = '2501 Bambi Ln 95116'
      history.replaceState(null, '', '/#43-7904')
    })

    it('clears the URL', () => {
      expect(location.hash).toBe('')
    })
  })
})

describe('lookupLink', () => {
  const source: Source = {
    index: async () => indexOf(['43/95116']),
    file: async () => ({}),
    mapIndex: async (county) => (county === '43' ? { 7904: '95116' } : {}) as Record<string, string>,
    maps: async () => SHAPES
  }

  it('finds a precinct with a map', async () => {
    expect(await lookupLink('43', '7904', source)).toEqual({
      text: '7904: Santa Clara County',
      found: { county: '43', number: '7904', zip: '95116' }
    })
  })

  it('says so for an unknown number', async () => {
    expect((await lookupLink('43', '1', source)).text).toBe("Sorry, there's no map for 43-1.")
  })

  it('says so for an unknown county', async () => {
    expect((await lookupLink('99', '1', source)).text).toBe("Sorry, there's no map for 99-1.")
  })
})

describe('lookup on a highway', () => {
  const HIGHWAYS: Streets = {
    'STATE RTE 139': [[480201, 480231, '430000139']],
    'HWY 99 E': [[1, 99, '430000991']],
    'W HWY 99': [[1, 99, '430000992']],
    'HWY 1': [[1, 9, '430000011']],
    'STATE RTE 1': [[1, 9, '430000012'], [11, 19, '430000013']],
    'OLD HWY 49': [[1, 99, '430000049']]
  }
  const answer = async (text: string) => (await lookup(text, sourceFor({ '43/95116': HIGHWAYS }))).text

  it.each(['Hwy 139', 'Highway 139', 'CA-139', 'CA 139', 'SR-139', 'State Route 139', 'California 139', 'Hwy 139 N'])('reads %s as the state route', async (road) => {
    expect(await answer(`480-201 ${road} 95116`)).toBe('139: Santa Clara County')
  })

  it('keeps to the direction typed after the number', async () => {
    expect(await answer('5 State Rte 99 E 95116')).toBe('991: Santa Clara County')
  })

  it('keeps to the direction typed before the number', async () => {
    expect(await answer('5 W State Rte 99 95116')).toBe('992: Santa Clara County')
  })

  it('asks for more when the direction is missing', async () => {
    expect(await answer('5 State Rte 99 95116')).toBe("There's more than one match. Please add St, Ave, etc.")
  })

  it('answers with the exact name first', async () => {
    expect(await answer('5 Hwy 1 95116')).toBe('11: Santa Clara County')
  })

  it('tries the other names when the exact name has no such number', async () => {
    expect(await answer('15 Hwy 1 95116')).toBe('13: Santa Clara County')
  })

  it('never reads another highway number', async () => {
    expect(await answer('480-201 Hwy 140 95116')).toBe("Sorry, that address isn't in the street ranges.")
  })

  it('never reads an old highway as the highway', async () => {
    expect(await answer('5 Hwy 49 95116')).toBe("Sorry, that address isn't in the street ranges.")
  })
})

describe('a hyphen in the house number', () => {
  it.each([
    ['716-498 Hyatt Ln 96114', 716498, 716],
    ['651-25 Foothill Rd 96114', 651025, 651],
    ['73-580 El Paseo 92260', 73580, 73],
    ['100-105 Main St 94025', 100105, 100],
    ['1-49 Maple St 94063', 1, undefined],
    ['10-12 Main St 94025', 10, undefined],
    ['48-0201 Hwy 139 96130', 48, undefined],
    ['4802-01 Hwy 139 96130', 4802, undefined],
    ['1234-1236 Main St 94025', 1234, undefined]
  ])('reads %s', (text, number, fallback) => {
    const address = parseAddress(text)
    expect([address?.number, address?.fallback]).toEqual([number, fallback])
  })

  const STREETS: Streets = { 'ELM ST': [[100, 198, '430000100'], [100104, 100198, '430000200']], 'OAK ST': [[101, 199, '430000300']] }
  const answer = async (text: string) => (await lookup(text, sourceFor({ '43/95116': STREETS }))).text

  it('takes the joined number when it is on the street', async () => {
    expect(await answer('100-104 Elm St 95116')).toBe('200: Santa Clara County')
  })

  it('falls back to the first number', async () => {
    expect(await answer('101-105 Oak St 95116')).toBe('300: Santa Clara County')
  })

  it('never reads a short first part as a joined number', async () => {
    expect(await answer('1-49 Oak St 95116')).toBe("Sorry, that address isn't in the street ranges.")
  })
})
