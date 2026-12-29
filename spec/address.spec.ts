import { beforeEach, describe, expect, it, vi } from 'vitest'
import { justBeforeEach } from 'penultimate'
import { lookup, normalizeStreet, parseAddress, suggest } from '../src/lookup.ts'
import type { Address, Answer, Index, Source, Streets } from '../src/lookup.ts'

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

  context('when the name has accents', () => {
    beforeEach(() => { typed = 'Vía del Viñedo' })

    it('drops them, as the ranges do', () => {
      expect(street).toBe('VIA DEL VINEDO')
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

  context('when the street is listed with other spacing or a short word', () => {
    beforeEach(() => { files['41/94025'] = { 'STONEWALL HTS RD': [[2, 98, '4144007']] } })

    context('and one street fits', () => {
      beforeEach(() => { text = '10 Stone Wall Heights Rd 94025' })

      it('gives its precinct', () => {
        expect(answer.text).toBe('44007: San Mateo County')
      })
    })

    context('and two streets fit', () => {
      beforeEach(() => {
        files['41/94025'] = { 'STONEWALL HTS RD': [[2, 98, '4144007']], 'STONE WALLHTS RD': [[2, 98, '4144007']] }
        text = '10 Stone Wall Heights Rd 94025'
      })

      it('finds no range', () => {
        expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
      })
    })
  })

  context('when a county road is written another way', () => {
    beforeEach(() => {
      files['41/94025'] = { 'CO RD B7': [[2, 98, '4144007']], 'CO RD B70': [[2, 98, '4144009']] }
      text = '10 County B-7 Rd 94025'
    })

    it('matches its letter and number', () => {
      expect(answer.text).toBe('44007: San Mateo County')
    })
  })

  context('when the street is spelled one letter off', () => {
    beforeEach(() => { text = '301 Woodlend Ave 94025' })

    it('finds no range, as it may be another street', () => {
      expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
    })
  })

  context('when the road is listed in another of the county zipcodes', () => {
    beforeEach(() => {
      files['41/94025'] = {}
      files['41/94015'] = { 'RURAL RD': [[10, 98, '4156060'], [716400, 716598, '4156060']] }
    })

    context('and the number is a rural one', () => {
      beforeEach(() => { text = '716-498 Rural Rd 94025' })

      it('gives its precinct', () => {
        expect(answer.text).toBe('56060: San Mateo County')
      })
    })

    context('and the number is a short one', () => {
      beforeEach(() => { text = '20 Rural Rd 94025' })

      it('finds no range, as it may be another town', () => {
        expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
      })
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
    ['a unit letter before the street', '322 A Oak C 94025', ['322 Oak Ct 94025']],
    ['a name one letter off', '322 Woodlend Ave 94025', ['322 Woodland Ave 94025']],
    ['a long name two letters off', '322 Menla Oakes Dr 94025', ['322 Menlo Oaks Dr 94025']]
  ])('reads %s', async (_, text, addresses) => {
    expect(await suggested(text)).toEqual(addresses)
  })

  it.each([
    ['the street is complete', '322 Oak Ct 94025'],
    ['a short name is one letter off', '322 Oat Ct 94025'],
    ['a name with a number is one off', '322 21st St 94025'],
    ['a name one letter off has another type', '322 Woodlend Ln 94025'],
    ['a name one letter off has no such number', '901 Woodlend Ave 94025'],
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
