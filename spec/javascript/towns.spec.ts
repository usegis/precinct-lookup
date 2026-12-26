import { beforeEach, describe, expect, it } from 'vitest'
import { justBeforeEach } from 'penultimate'
import { lookup, suggest } from '../../src/lookup.ts'
import type { Answer, Index, Source, Streets } from '../../src/lookup.ts'

const PALOS_VERDES: Streets = {
  'PALOS VERDES DR N': {
    'Palos Verdes Estates': [[2901, 3721, '195050012D'], [4001, 4099, '195730001A']],
    'Rolling Hills Estates': [[2721, 3799, '195730001A'], [4001, 4099, '195730001A']]
  },
  'PALOS VERDES DR W': [[2701, 3799, '195050010E']]
}
const TORRANCE: Streets = { 'PALOS VERDES DR N': [[3717, 3717, '207000001']] }
const context = describe

function sourceOf (files: Record<string, Streets>): Source {
  const index: Index = Object.fromEntries(Object.keys(files).map((county) => [county, { name: county === '19' ? 'Los Angeles County' : 'Next County', zipcodes: ['90274'] }]))
  return {
    index: async () => index,
    file: async (county) => files[county],
    mapIndex: async () => ({}),
    maps: async () => ({ type: 'FeatureCollection', features: [] })
  }
}

describe('a street in two towns', () => {
  let source: Source
  let text: string

  beforeEach(() => { source = sourceOf({ 19: PALOS_VERDES }) })

  describe('lookup', () => {
    let answer: Answer

    justBeforeEach(async () => { answer = await lookup(text, source) })

    context('when both towns have the number', () => {
      beforeEach(() => { text = '3717 Palos Verdes Dr N 90274' })

      it('says which precinct is in which town', () => {
        expect(answer.text).toBe('This address may be in 5050012D (Palos Verdes Estates) or 5730001A (Rolling Hills Estates): Los Angeles County')
      })

      it('lists the towns, for an app to offer', () => {
        expect(answer.found?.towns).toEqual([
          { town: 'Palos Verdes Estates', number: '5050012D' },
          { town: 'Rolling Hills Estates', number: '5730001A' }
        ])
      })

      it('gives both precincts as a split address does', () => {
        expect(answer.found).toMatchObject({ number: '5050012D', other: '5730001A' })
      })
    })

    context('when the town is typed', () => {
      beforeEach(() => { text = '3717 Palos Verdes Dr N, Rolling Hills Estates, CA 90274' })

      it("answers with that town's precinct", () => {
        expect(answer).toEqual({ text: '5730001A: Los Angeles County', found: { county: '19', number: '5730001A', zip: '90274' } })
      })
    })

    context('when the town is typed without commas', () => {
      beforeEach(() => { text = '3717 Palos Verdes Dr N Palos Verdes Estates CA 90274' })

      it("answers with that town's precinct", () => {
        expect(answer.text).toBe('5050012D: Los Angeles County')
      })
    })

    context("when the town typed isn't one of the two", () => {
      beforeEach(() => { text = '3717 Palos Verdes Dr N, Rolling Hills, CA 90274' })

      it('names both', () => {
        expect(answer.found?.towns).toHaveLength(2)
      })
    })

    context('when only one town has the number', () => {
      beforeEach(() => { text = '2721 Palos Verdes Dr N, Palos Verdes Estates, CA 90274' })

      it('answers with it, whichever town is typed', () => {
        expect(answer.text).toBe('5730001A: Los Angeles County')
      })
    })

    context('when neither town has the number', () => {
      beforeEach(() => { text = '9 Palos Verdes Dr N 90274' })

      it("says it isn't in the ranges", () => {
        expect(answer.text).toBe("Sorry, that address isn't in the street ranges.")
      })
    })

    context('when both towns are in one precinct', () => {
      beforeEach(() => { text = '4001 Palos Verdes Dr N 90274' })

      it('answers with one precinct', () => {
        expect(answer.text).toBe('5730001A: Los Angeles County')
      })
    })

    context('when the next county has the address too', () => {
      beforeEach(() => {
        source = sourceOf({ 19: PALOS_VERDES, 20: TORRANCE })
        text = '3717 Palos Verdes Dr N 90274'
      })

      it('asks for more, as for any two matches', () => {
        expect(answer.text).toMatch(/^There's more than one match/)
      })
    })
  })

  describe('suggest', () => {
    let suggested: string[]

    justBeforeEach(async () => { suggested = await suggest(text, source) })

    context('when both towns have the number', () => {
      beforeEach(() => { text = '3717 Palos Verdes Dr N 90274' })

      it('offers the address in each town', () => {
        expect(suggested).toEqual([
          '3717 Palos Verdes Dr N, Palos Verdes Estates 90274',
          '3717 Palos Verdes Dr N, Rolling Hills Estates 90274'
        ])
      })
    })

    context('when the street is partly typed', () => {
      beforeEach(() => { text = '3717 Palos 90274' })

      it('lists the towns among the other streets', () => {
        expect(suggested).toEqual([
          '3717 Palos Verdes Dr N, Palos Verdes Estates 90274',
          '3717 Palos Verdes Dr N, Rolling Hills Estates 90274',
          '3717 Palos Verdes Dr W 90274'
        ])
      })
    })

    context('when one was picked', () => {
      beforeEach(() => { text = '3717 Palos Verdes Dr N, Rolling Hills Estates 90274' })

      it('has nothing more to offer', () => {
        expect(suggested).toEqual([])
      })
    })

    context('when both towns are in one precinct', () => {
      beforeEach(() => { text = '4001 Palos Verdes Dr N 90274' })

      it('has no choice to offer', () => {
        expect(suggested).toEqual([])
      })
    })
  })
})
