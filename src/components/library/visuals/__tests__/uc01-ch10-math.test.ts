import { describe, expect, it } from 'vitest'
import {
  A103,
  cramer,
  det2,
  eliminationShears,
  footOnLine,
  inversions,
  I101_PRESETS,
  orientationMessage,
  permutationTerms,
  placeColumn,
  shoelace,
  signedArea,
  tridiagonalDeterminants,
} from '../uc01/math-ch10'

describe('UC01 ch10 — f10-1 permutation terms', () => {
  it('counts inversions and signs', () => {
    expect([[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]].map(inversions)).toEqual([0, 1, 1, 2, 2, 3])
  })
  it('matches the six values of Worked example 10.3 and det A = 37', () => {
    const { terms, det } = permutationTerms(A103)
    expect(terms.map((t) => t.value)).toEqual([40, -4, -5, 0, 6, -0])
    expect(terms.map((t) => t.sign)).toEqual([1, -1, -1, 1, 1, -1])
    expect(terms[4].entries).toEqual([3, 1, 2])
    expect(det).toBe(37)
  })
})

describe('UC01 ch10 — f10-2 tridiagonal recurrences', () => {
  it('all ones cycles with period 6', () => {
    expect(tridiagonalDeterminants(1, 1, 12)).toEqual([1, 0, -1, -1, 0, 1, 1, 0, -1, -1, 0, 1])
  })
  it('K gives n + 1', () => {
    expect(tridiagonalDeterminants(2, 1, 12)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])
  })
  it('Fibonacci family', () => {
    expect(tridiagonalDeterminants(1, -1, 12)).toEqual([1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233])
  })
})

describe('UC01 ch10 — f10-3 Cramer areas', () => {
  const c = cramer()
  it('determinants and solution', () => {
    expect([c.detA, c.detB1, c.detB2]).toEqual([5, 10, 5])
    expect([c.x1, c.x2]).toEqual([2, 1])
  })
  it('parallelogram vertices and areas', () => {
    expect(c.PA).toEqual([[0, 0], [2, 1], [3, 4], [1, 3]])
    expect(c.P2).toEqual([[0, 0], [4, 2], [5, 5], [1, 3]])
    expect(c.PB).toEqual([[0, 0], [5, 5], [6, 8], [1, 3]])
    expect([c.areaPA, c.areaP2, c.areaPB]).toEqual([5, 10, 10])
    expect(c.areaPB / c.areaPA).toBe(c.x1)
  })
})

describe('UC01 ch10 — f10-4 elimination shears', () => {
  const e = eliminationShears()
  it('rows after each shear', () => {
    expect(e.r2b[0]).toBeCloseTo(0, 12)
    expect(e.r2b[1]).toBeCloseTo(5 / 3, 12)
    expect(e.mult2).toBeCloseTo(3 / 5, 12)
    expect(e.r1b[0]).toBeCloseTo(3, 12)
    expect(e.r1b[1]).toBeCloseTo(0, 12)
  })
  it('area stays 5 through every step', () => {
    e.areas.forEach((a) => expect(a).toBeCloseTo(5, 12))
    expect(e.P2[2][1]).toBeCloseTo(8 / 3, 12)
  })
  it('base, height and foot', () => {
    expect(e.baseLen).toBeCloseTo(Math.sqrt(10), 12)
    expect(e.baseLen).toBeCloseTo(3.162, 3)
    expect(e.height).toBeCloseTo(1.581, 3)
    expect(e.foot[0]).toBeCloseTo(1.5, 12)
    expect(e.foot[1]).toBeCloseTo(0.5, 12)
    expect(e.heightCheck).toBeCloseTo(e.height, 12)
    expect(e.heightCheck).toBeCloseTo(Math.sqrt(2.5), 12)
  })
})

describe('UC01 ch10 — i10-1 signed area', () => {
  it('default readouts', () => {
    const m = signedArea([3, 1], [1, 2])
    expect(m.det).toBe(5)
    expect(m.area).toBe(5)
    expect(m.base).toBeCloseTo(3.16, 2)
    expect(m.height).toBeCloseTo(1.58, 2)
    expect(m.angleDeg).toBeCloseTo(45, 9)
    expect(m.orientation).toBe('ccw')
    expect(m.rowArea).toBeCloseTo(5, 12)
    expect(m.base * (m.height as number)).toBeCloseTo(m.area, 12)
  })
  it('swap columns flips the sign and the turn', () => {
    const m = signedArea([1, 2], [3, 1])
    expect(m.det).toBe(-5)
    expect(m.angleDeg).toBeCloseTo(-45, 9)
    expect(m.orientation).toBe('cw')
    expect(orientationMessage(m.orientation)).toContain('clockwise (det < 0)')
  })
  it('parallel columns are singular', () => {
    const m = signedArea([2, 1], [4, 2])
    expect(m.det).toBe(0)
    expect(m.orientation).toBe('parallel')
    expect(m.rowArea).toBe(0)
    expect(orientationMessage(m.orientation)).toContain('A is singular')
  })
  it('Section 10.10 example and the row parallelogram', () => {
    const m = signedArea([2, 0], [1, 3])
    expect(m.det).toBe(6)
    expect(m.rowParallelogram).toEqual([[0, 0], [2, 1], [2, 4], [0, 3]])
    expect(m.rowArea).toBeCloseTo(6, 12)
    expect(I101_PRESETS.find((p) => p.id === 'sec1010')?.rows).toBe(true)
  })
  it('anti-parallel columns: angle 180°, det 0', () => {
    const m = signedArea([1, 0], [-2, 0])
    expect(m.det).toBe(0)
    expect(m.angleDeg).toBeCloseTo(180, 9)
  })
  it('zero vectors never divide or produce NaN', () => {
    const z1 = signedArea([0, 0], [1, 2])
    expect(z1.height).toBeNull()
    expect(z1.angleDeg).toBeNull()
    expect(z1.orientation).toBe('a1-zero')
    expect(z1.det).toBe(0)
    const z2 = signedArea([1, 2], [0, 0])
    expect(z2.angleDeg).toBeNull()
    expect(z2.orientation).toBe('a2-zero')
    expect(z2.height).toBe(0)
    for (const v of [z1.det, z1.area, z1.base, z1.rowArea, z2.det, z2.area, z2.rowArea]) expect(Number.isFinite(v)).toBe(true)
  })
  it('|det| below 1e-9 reads as exactly 0', () => {
    expect(signedArea([1, 1], [1, 1 + 1e-12]).det).toBe(0)
  })
  it('foot of the perpendicular and snapping', () => {
    const f = footOnLine([3, 1], [1, 2]) as [number, number]
    expect(f[0]).toBeCloseTo(1.5, 12)
    expect(f[1]).toBeCloseTo(0.5, 12)
    expect(footOnLine([0, 0], [1, 2])).toBeNull()
    expect(placeColumn([1.26, -2.74], true)).toEqual([1.5, -2.5])
    expect(placeColumn([1.2649, -2.7449], false)).toEqual([1.26, -2.74])
  })
  it('shoelace and det2 agree', () => {
    expect(shoelace([[0, 0], [3, 1], [4, 3], [1, 2]])).toBe(5)
    expect(det2([3, 1], [1, 2])).toBe(5)
  })
})
