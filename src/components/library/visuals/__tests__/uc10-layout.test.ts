import { describe, expect, it } from 'vitest'
import { BASS_NARROW, CHICKENS, CHICKENS_NARROW, DELAY_LOOP, FACEBOOK, FACEBOOK_NARROW, HOUSING_BUBBLE, HOUSING_BUBBLE_NARROW, HOUSING_MARKET, HOUSING_MARKET_NARROW, PUMP_LAYOUT, PUMP_NARROW } from '../uc10/cld-data'
import { layoutProblems } from '../uc10/cld-geom'

describe('UC10 node-and-arrow layouts have no collisions', () => {
  for (const [name, L] of Object.entries({ BASS_NARROW, PUMP_NARROW, HOUSING_BUBBLE_NARROW, FACEBOOK, FACEBOOK_NARROW, CHICKENS_NARROW, HOUSING_MARKET, HOUSING_MARKET_NARROW, HOUSING_BUBBLE, PUMP_LAYOUT, CHICKENS, DELAY_LOOP })) {
    it(name, () => {
      expect(layoutProblems(L.nodes, L.links, { bounds: { w: L.w, h: L.h } })).toEqual([])
    })
  }
})
