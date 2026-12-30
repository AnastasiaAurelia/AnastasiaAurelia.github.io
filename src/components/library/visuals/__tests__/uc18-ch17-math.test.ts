import { describe, expect, it } from 'vitest'
import { GOLDEN_CASES, SOLOW_BASE, cStar, cStarOfS, investment, kPath, kStar, nextK, periodsToCloseGap, required, solveSwitch, yGrowth, yStar } from '../uc18/math-ch17'

const P = SOLOW_BASE

describe('UC18 ch17 — steady state (f17-1, i17-1)', () => {
  it('k*, y*, c*', () => {
    expect(kStar(P)).toBeCloseTo(4, 12)
    expect(yStar(P)).toBeCloseTo(2, 12)
    expect(cStar(P)).toBeCloseTo(1.6, 12)
    expect(required(P, kStar(P))).toBeCloseTo(0.4, 12)
    expect(investment(P, 4)).toBeCloseTo(0.4, 12)
  })
  it('gap check values', () => {
    expect(investment(P, 1)).toBeCloseTo(0.2, 12)
    expect(required(P, 1)).toBeCloseTo(0.1, 12)
    expect(investment(P, 9) - required(P, 9)).toBeCloseTo(-0.3, 12)
  })
})

describe('UC18 ch17 — paths (f17-2)', () => {
  it('from k0 = 1', () => {
    const k = kPath(P, 1, 50)
    const at = [0, 1, 2, 3, 5, 10, 25, 50]
    const exp = [1, 1.098, 1.196, 1.293, 1.484, 1.932, 2.929, 3.677]
    at.forEach((t, i) => expect(k[t]).toBeCloseTo(exp[i], 3))
  })
  it('from k0 = 9', () => {
    const k = kPath(P, 9, 50)
    const at = [0, 1, 2, 3, 5, 10, 25, 50]
    const exp = [9, 8.706, 8.431, 8.174, 7.707, 6.774, 5.21, 4.327]
    at.forEach((t, i) => expect(k[t]).toBeCloseTo(exp[i], 3))
  })
  it('growth rates in percent', () => {
    const k = kPath(P, 1, 10)
    const exp = [4.79, 4.36, 3.98, 3.65, 3.36, 3.1, 2.86, 2.65, 2.46, 2.29]
    exp.forEach((v, t) => expect(100 * yGrowth(P, k[t])).toBeCloseTo(v, 2))
    expect(100 * yGrowth(P, 2)).toBeCloseTo(2.01, 2)
  })
  it('monotone without crossing', () => {
    const a = kPath(P, 1, 200)
    const b = kPath(P, 9, 200)
    for (let t = 1; t < a.length; t++) {
      expect(a[t]).toBeGreaterThan(a[t - 1])
      expect(a[t]).toBeLessThan(4)
      expect(b[t]).toBeLessThan(b[t - 1])
      expect(b[t]).toBeGreaterThan(4)
    }
  })
})

describe('UC18 ch17 — 90 % of the gap (i17-1)', () => {
  it('default horizon', () => {
    expect(periodsToCloseGap(P, 1)).toBe(52)
  })
  it('edge cases', () => {
    expect(periodsToCloseGap(P, 4.0004)).toBe(0)
    expect(periodsToCloseGap({ ...P, delta: 0.01, g: 0, alpha: 0.9, s: 0.5 }, 0.1)).toBeNull()
    expect(Number.isFinite(kStar({ alpha: 0.9, s: 0.99, delta: 0.01, g: 0 }))).toBe(true)
  })
})

describe('UC18 ch17 — population growth (f17-3)', () => {
  const Q = { ...P, g: 0.04 }
  it('new steady state', () => {
    expect(kStar(Q)).toBeCloseTo(25 / 9, 12)
    expect(investment(Q, 25 / 9)).toBeCloseTo(1 / 3, 12)
    expect(0.8 * Math.sqrt(kStar(Q))).toBeCloseTo(4 / 3, 12)
  })
  it('transition of consumption from k(0) = 4', () => {
    const k = kPath(Q, 4, 40)
    expect(nextK(Q, 4)).toBeCloseTo((0.2 * 2 + 0.92 * 4) / 1.04, 12)
    const c = k.map((v) => 0.8 * Math.sqrt(v))
    expect(c[0]).toBeCloseTo(1.6, 12)
    expect(c[1]).toBeCloseTo(1.585, 3)
    expect(c[2]).toBeCloseTo(1.57, 3)
    expect(c[3]).toBeCloseTo(1.556, 3)
  })
})

describe('UC18 ch17 — golden rule (f17-4, i17-2)', () => {
  it('maxima', () => {
    const [a, b, c] = GOLDEN_CASES
    expect(cStarOfS(a.alpha, 0.05, 0.04, 1 / 3)).toBeCloseTo(1.283, 3)
    expect(cStarOfS(b.alpha, 0.08, 0.02, 0.5)).toBeCloseTo(2.5, 9)
    expect(cStarOfS(b.alpha, 0.08, 0.02, 0.2)).toBeCloseTo(1.6, 9)
    expect(cStarOfS(b.alpha, 0.08, 0.02, 0.8)).toBeCloseTo(1.6, 9)
    expect(cStarOfS(c.alpha, 0.08, 0.02, 2 / 3)).toBeCloseTo(14.81, 2)
    expect(cStarOfS(c.alpha, 0.08, 0.02, 0.5)).toBeCloseTo(12.5, 9)
    expect(cStarOfS(c.alpha, 0.08, 0.02, 0.8)).toBeCloseTo(12.8, 1)
  })
  it('peak at s = alpha', () => {
    for (const { alpha, dg } of GOLDEN_CASES) {
      const peak = cStarOfS(alpha, dg, 0, alpha)
      for (const s of [alpha - 0.05, alpha + 0.05]) expect(cStarOfS(alpha, dg, 0, s)).toBeLessThan(peak)
    }
    expect(cStarOfS(0.5, 0.1, 0, 0)).toBe(0)
    expect(cStarOfS(0.5, 0.1, 0, 1)).toBe(0)
  })
  it('switch defaults', () => {
    const r = solveSwitch({ sOld: 0.2, sNew: 0.5, alpha: 0.5, delta: 0.08, g: 0.02 })
    expect(r.cOld).toBeCloseTo(1.6, 9)
    expect(r.cNew).toBeCloseTo(2.5, 9)
    expect(r.c0).toBeCloseTo(1.0, 9)
    expect(r.first).toBe(11)
    expect(r.firstKind).toBe('at')
    expect(r.minC).toBeCloseTo(1.0, 9)
  })
  it('from above', () => {
    const r = solveSwitch({ sOld: 0.8, sNew: 0.5, alpha: 0.5, delta: 0.08, g: 0.02 })
    expect(r.c0).toBeCloseTo(4, 9)
    expect(r.cNew).toBeCloseTo(2.5, 9)
    expect(r.cOld).toBeCloseTo(1.6, 9)
    expect(r.firstKind).toBe('from0')
  })
  it('edge cases', () => {
    expect(solveSwitch({ sOld: 0.5, sNew: 0.5, alpha: 0.5, delta: 0.08, g: 0.02 }).same).toBe(true)
    expect(solveSwitch({ sOld: 0.5, sNew: 0.9, alpha: 0.5, delta: 0.08, g: 0.02 }).firstKind).toBe('never')
    // from above the golden rule with a transient jump: c(0) exceeds the old level but c*(new) does not
    const down = solveSwitch({ sOld: 0.5, sNew: 0.2, alpha: 0.5, delta: 0.08, g: 0.02 })
    expect(down.firstKind).toBe('never')
    expect(down.c0).toBeGreaterThan(down.cOld)
    expect(solveSwitch({ sOld: 0.5, sNew: 0.55, alpha: 0.8, delta: 0.01, g: 0 }).firstKind).toBe('later')
  })
})
