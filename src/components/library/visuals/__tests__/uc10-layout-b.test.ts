import { describe, expect, it } from 'vitest'
import { CLOSED_LOOPS, CLOSED_LOOPS_NARROW, LEARNING_LOOP, LEARNING_LOOP_NARROW } from '../uc10/cld-data-b'
import { PEOPLE_EXPRESS_NARROW } from '../uc10/cld-data-c'
import { layoutProblems } from '../uc10/cld-geom'

describe('UC10 ch11-12 node-and-arrow layouts have no collisions', () => {
  for (const [name, L] of Object.entries({ LEARNING_LOOP, CLOSED_LOOPS, LEARNING_LOOP_NARROW, CLOSED_LOOPS_NARROW, PEOPLE_EXPRESS_NARROW })) {
    it(name, () => {
      expect(layoutProblems(L.nodes, L.links, { bounds: { w: L.w, h: L.h } })).toEqual([])
    })
  }
})
