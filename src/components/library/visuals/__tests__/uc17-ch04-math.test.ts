import { describe, expect, it } from 'vitest'
import { F41, F42, F44, F45_PANELS, I42_DEFAULT, chordSlope, curveY, f41Utility, f43Marginal, f43Utility, indifference, mrsCD, ordinal, rankValues, tangentSegment } from '../uc17/math-ch04'

const r3 = (v: number) => Number(v.toFixed(3))

describe('UC17 ch4 — f4-1 / f4-2', () => {
  it('bundle utilities and curve levels', () => {
    expect(r3(f41Utility(F41.A))).toBe(1.414)
    expect(r3(f41Utility(F41.B))).toBe(1.414)
    expect(f41Utility(F41.C)).toBe(2)
    expect(F41.A[0] * F41.A[1]).toBe(F41.lower)
    expect(F41.C[0] * F41.C[1]).toBe(F41.upper)
  })
  it('crossing lines meet at X and B, C are on I1, I2', () => {
    expect(F42.i1(F42.X[0])).toBeCloseTo(F42.X[1], 12)
    expect(F42.i2(F42.X[0])).toBeCloseTo(F42.X[1], 12)
    expect(F42.i1(F42.B[0])).toBeCloseTo(F42.B[1], 12)
    expect(F42.i2(F42.C[0])).toBeCloseTo(F42.C[1], 12)
  })
})

describe('UC17 ch4 — f4-3 diminishing marginal utility', () => {
  it('utilities and steps', () => {
    expect([0, 1, 2, 3, 4].map((x) => r3(f43Utility(x)))).toEqual([0, 1.414, 2, 2.449, 2.828])
    expect([1, 2, 3, 4].map((n) => r3(f43Marginal(n)))).toEqual([1.414, 0.586, 0.449, 0.379])
  })
})

describe('UC17 ch4 — f4-4 chords and tangents', () => {
  it('chord slopes −2 and −1/2, MRS −4, −1, −1/4', () => {
    const [p1, p2, p3] = F44.P
    expect(chordSlope(p1, p2)).toBe(-2)
    expect(chordSlope(p2, p3)).toBe(-0.5)
    expect(F44.P.map((p) => mrsCD(p[0], p[1]))).toEqual([-4, -1, -0.25])
    const [a, b] = tangentSegment(2, 2, -1)
    expect(b[0] - a[0]).toBeCloseTo(1.2, 12)
    expect(chordSlope(a, b)).toBeCloseTo(-1, 12)
  })
})

describe('UC17 ch4 — f4-5 panels', () => {
  it('six panels, three curves each', () => {
    expect(F45_PANELS).toHaveLength(6)
    expect(F45_PANELS.every((p) => p.curves.length === 3)).toBe(true)
  })
  it('complement corners lie on y = x/3', () => {
    const comp = F45_PANELS.find((p) => p.key === 'comp')!
    expect(comp.curves.map((c) => c[1])).toEqual([[1.5, 0.5], [3, 1], [6, 2]])
  })
  it('the printed MRS notes never contain infinity', () => {
    expect(F45_PANELS.map((p) => p.mrs).join(' ')).not.toMatch(/Infinity|∞/)
    expect(F45_PANELS[1].mrs).toBe('MRS not defined at the corner')
    expect(F45_PANELS[4].mrs).toBe('vertical (MRS not defined)')
  })
})

describe('UC17 ch4 — i4-1 indifference and MRS', () => {
  it('defaults: y = 2, MU = 0.5, MRS −1, trade 0.095 vs 0.100', () => {
    const r = indifference(0.5, 2, 2)
    expect(r.y).toBeCloseTo(2, 12)
    expect(r.muX).toBeCloseTo(0.5, 12)
    expect(r.muY).toBeCloseTo(0.5, 12)
    expect(r.mrs).toBeCloseTo(-1, 12)
    expect(r.mrsCheck).toBeCloseTo(-1, 12)
    expect(r3(r.trade!)).toBe(0.095)
    expect(r3(r.firstOrder)).toBe(0.1)
    expect(r.offPlot).toBe(false)
  })
  it('the point stays on the level set and the formula check always agrees', () => {
    for (const a of [0.1, 0.35, 0.5, 0.9])
      for (const U of [0.5, 2, 4])
        for (const x of [0.5, 1, 3.7, 7.9]) {
          const r = indifference(a, U, x)
          expect(Math.pow(x, a) * Math.pow(r.y, 1 - a)).toBeCloseTo(U, 6)
          expect(Math.abs(r.mrs - r.mrsCheck)).toBeLessThanOrEqual(1e-9 * Math.max(1, Math.abs(r.mrsCheck)))
          expect(Number.isFinite(r.muX) && Number.isFinite(r.muY) && Number.isFinite(r.trade!)).toBe(true)
        }
  })
  it('edge of the domain and off-plot warnings', () => {
    expect(indifference(0.5, 2, 8).trade).toBeNull()
    expect(indifference(0.5, 2, 7.95).atEdge).toBe(true)
    expect(indifference(0.9, 4, 0.5).offPlot).toBe(true)
    expect(Number.isFinite(indifference(0.9, 4, 0.5).y)).toBe(true)
    expect(curveY(2, 0.5, 2)).toBeCloseTo(2, 12)
  })
})

describe('UC17 ch4 — i4-2 ordinal utility', () => {
  const rows = (key: Parameters<typeof ordinal>[1]) => ordinal(I42_DEFAULT.bundles, key)
  it('none, square, ln, linear (parity with the chapter numbers)', () => {
    expect(rows('none').rows.map((r) => r3(r.fu))).toEqual([1.414, 1.414, 2])
    expect(rows('square').rows.map((r) => r3(r.fu))).toEqual([2, 2, 4])
    expect(rows('ln').rows.map((r) => r3(r.fu))).toEqual([0.347, 0.347, 0.693])
    expect(rows('linear').rows.map((r) => r3(r.fu))).toEqual([9.243, 9.243, 11])
  })
  it('ranking text and ties', () => {
    for (const k of ['none', 'square', 'ln', 'linear'] as const) {
      expect(rows(k).ranking).toBe('C best, A and B tied')
      expect(rows(k).increasing).toBe(true)
      expect(rows(k).rows.map((r) => r.rank)).toEqual([2, 2, 1])
    }
  })
  it('decreasing transformations reverse the ranking', () => {
    for (const k of ['reciprocal', 'negative'] as const) {
      const o = rows(k)
      expect(o.increasing).toBe(false)
      expect(o.ranking).toBe('A and B tied, C worst')
      expect(o.rows.map((r) => r.rank)).toEqual([1, 1, 3])
    }
    expect(r3(rows('reciprocal').rows[2].fu)).toBe(0.5)
    expect(rows('negative').rows[2].fu).toBe(-2)
  })
  it('values within 0.0005 are tied, others are ranked', () => {
    expect(rankValues([1, 1.0004, 2]).map((r) => r.tied)).toEqual([true, true, false])
    expect(rankValues([1, 1.001, 2]).map((r) => r.rank)).toEqual([3, 2, 1])
  })
  it('all-distinct ranking text', () => {
    expect(ordinal([[1, 1], [2, 2], [3, 3]], 'none').ranking).toBe('C best, B next, A worst')
  })
  it('ln and 1/u are defined at the minimum coordinate', () => {
    const o = ordinal([[0.5, 0.5], [0.5, 0.5], [0.5, 0.5]], 'ln')
    expect(o.rows.every((r) => Number.isFinite(r.fu))).toBe(true)
    expect(o.ranking).toBe('A, B and C all tied')
  })
})
