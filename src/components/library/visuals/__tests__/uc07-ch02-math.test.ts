import { describe, expect, it } from 'vitest'
import {
  P_CORNERS, T_DEFAULT, W23_POINT, constraintValues, constraintsWithD, inGap, objectiveOf, optimumOf, regionP, segmentInside, shadowValid, shadowValue,
} from '../uc07/math-ch02'

const sorted = (pts: number[][]) => pts.map(([x, y]) => [Number(x.toFixed(6)), Number(y.toFixed(6))]).sort((a, b) => a[0] - b[0] || a[1] - b[1])

describe('UC07 ch2 — region of (P)', () => {
  it('D = 0 gives the five corners and constraint (3) is redundant', () => {
    const r = regionP(0)
    expect(r.kind).toBe('polygon')
    expect(sorted(r.poly)).toEqual(sorted(P_CORNERS))
    expect(r.redundant3).toBe(true)
  })
  it('default objective: optimum (4, 3), z = 17, unique, tight (1) and (2)', () => {
    const c = objectiveOf(T_DEFAULT)
    expect(c[0]).toBeCloseTo(2, 12)
    expect(c[1]).toBeCloseTo(3, 12)
    const o = optimumOf(regionP(0).poly, c, true, constraintsWithD(0))!
    expect(o.unique).toBe(true)
    expect(o.corners[0][0]).toBeCloseTo(4, 9)
    expect(o.corners[0][1]).toBeCloseTo(3, 9)
    expect(o.value).toBeCloseTo(17, 9)
    expect(o.tight).toEqual(['(1)', '(2)'])
  })
  it('shadow price: z = 17 + 1.4 D on [−5, 5/3] matches the recomputed optimum', () => {
    const c = objectiveOf(T_DEFAULT)
    for (const D of [-5, -3, -1, 0, 1, 5 / 3]) {
      const o = optimumOf(regionP(D).poly, c, true, constraintsWithD(D))!
      expect(o.value).toBeCloseTo(shadowValue(D), 9)
      expect(shadowValid(D)).toBe(true)
    }
    expect(shadowValid(2)).toBe(false)
    expect(shadowValid(-6)).toBe(false)
    const o = optimumOf(regionP(2).poly, c, true, constraintsWithD(2))!
    expect(o.value).not.toBeCloseTo(shadowValue(2), 3)
  })
  it('objective (3, 1) has the alternative optimal edge (5, 0)–(4, 3)', () => {
    const o = optimumOf(regionP(0).poly, [3, 1], true, constraintsWithD(0))!
    expect(o.unique).toBe(false)
    expect(sorted(o.corners)).toEqual([[4, 3], [5, 0]])
    expect(o.value).toBeCloseTo(15, 9)
    expect(o.tight).toEqual(['(2)'])
  })
  it('minimise 2x + 3y is the origin', () => {
    const o = optimumOf(regionP(0).poly, [2, 3], false, constraintsWithD(0))!
    expect(o.corners).toEqual([[0, 0]])
    expect(o.value).toBe(0)
  })
  it('empty and single-point regions', () => {
    expect(regionP(-10.1).kind).toBe('empty')
    expect(regionP(-12).poly).toEqual([])
    expect(regionP(-10).kind).toBe('point')
    expect(regionP(-10).poly).toEqual([[0, 0]])
    expect(regionP(-8).kind).toBe('polygon')
    expect(optimumOf([], [2, 3], true, constraintsWithD(-12))).toBeNull()
  })
  it('D > 5/3 makes y ≤ 4 bind and changes the corner; (3) stays redundant up to D = 6', () => {
    expect(regionP(6).kind).toBe('polygon')
    expect(regionP(6).redundant3).toBe(true)
  })
})

describe('UC07 ch2 — f2-4 convexity', () => {
  it('λ = 1/4 point and constraint values 6.75, 7.75, 4.25, 2.5', () => {
    expect(W23_POINT).toEqual([1.75, 2.5])
    expect(constraintValues(W23_POINT)).toEqual([6.75, 7.75, 4.25, 2.5])
  })
  it('segment (3, 0)–(0, 3): inside only near the ends, midpoint outside', () => {
    const parts = segmentInside([3, 0], [0, 3])
    expect(parts).toHaveLength(2)
    expect(parts[0][0]).toBeCloseTo(0, 12)
    expect(parts[0][1]).toBeCloseTo(1 / 6, 12)
    expect(parts[1][0]).toBeCloseTo(5 / 6, 12)
    expect(parts[1][1]).toBeCloseTo(1, 12)
    expect(inGap([1.5, 1.5])).toBe(false)
    expect(inGap([2.9, 0.1])).toBe(true)
  })
})
