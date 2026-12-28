import { describe, expect, it } from 'vitest'
import {
  EXP_CDF_AT_MEAN,
  F54_MEAN,
  MIXED_LEFT_LIMIT_4,
  area51,
  cdfDiscrete,
  cdfMixed,
  cdfTriangle,
  dens51,
  expCdf,
  expMean,
  expMedian,
  memoryCompute,
  mixedMean,
  normalCompute,
  pdfTriangle,
  probText,
  stripExact,
  stripRect,
  tail,
  windowSide,
} from '../uc02/math-ch05'
import { trapezoid } from '../uc02/math-ch06'

describe('UC02 ch5 — f5-1 density as area', () => {
  it('7/27, strip 0.0467 versus rectangle 0.0444, total area 1', () => {
    expect(area51(1, 2)).toBeCloseTo(7 / 27, 12)
    expect(stripExact()).toBeCloseTo(0.0467, 4)
    expect(stripRect()).toBeCloseTo(0.0444, 4)
    expect(dens51(3)).toBe(1)
    expect(dens51(3.1)).toBe(0)
    expect(area51(-5, 10)).toBeCloseTo(1, 12)
    expect(trapezoid(dens51, 0, 3, 4000)).toBeCloseTo(1, 5)
  })
})

describe('UC02 ch5 — f5-2 PMF / PDF / CDF', () => {
  it('discrete staircase takes the upper value at jumps', () => {
    expect([0.99, 1, 1.5, 2, 3.99, 4, 9].map(cdfDiscrete)).toEqual([0, 0.25, 0.25, 0.75, 0.75, 1, 1])
  })
  it('triangular CDF values 1/8, 1/2, 7/8 (the spec says 3/4 at x = 3: wrong, the exact value is 7/8) and total mass', () => {
    expect(cdfTriangle(1)).toBeCloseTo(1 / 8, 12)
    expect(cdfTriangle(2)).toBe(0.5)
    expect(cdfTriangle(3)).toBeCloseTo(7 / 8, 12)
    expect(trapezoid(pdfTriangle, 0, 3, 3001)).toBeCloseTo(7 / 8, 6)
    expect(cdfTriangle(-1)).toBe(0)
    expect(cdfTriangle(5)).toBe(1)
    expect(pdfTriangle(2)).toBe(0.5)
    expect(trapezoid(pdfTriangle, 0, 4, 4001)).toBeCloseTo(1, 6)
  })
  it('mixed CDF: jump 1/2 at 0, left limit 2/3 at 4, jump to 1', () => {
    expect(cdfMixed(-0.001)).toBe(0)
    expect(cdfMixed(0)).toBe(0.5)
    expect(cdfMixed(3.999999)).toBeCloseTo(2 / 3, 5)
    expect(MIXED_LEFT_LIMIT_4).toBeCloseTo(2 / 3, 12)
    expect(cdfMixed(4)).toBe(1)
    expect(mixedMean()).toBeCloseTo(5 / 3, 12)
    expect(F54_MEAN).toBeCloseTo(mixedMean(), 12)
  })
})

describe('UC02 ch5 — f5-3 exponential', () => {
  it('means, medians and F at the mean', () => {
    expect([0.5, 1, 2].map(expMean)).toEqual([2, 1, 0.5])
    expect(expMedian(0.5)).toBeCloseTo(1.386, 3)
    expect(expMedian(1)).toBeCloseTo(0.693, 3)
    expect(expMedian(2)).toBeCloseTo(0.347, 3)
    for (const l of [0.5, 1, 2]) {
      expect(expCdf(l, 1 / l)).toBeCloseTo(0.632, 3)
      expect(expCdf(l, expMedian(l))).toBeCloseTo(0.5, 12)
    }
    expect(EXP_CDF_AT_MEAN).toBeCloseTo(0.6321205588, 9)
  })
})

describe('UC02 ch5 — i5-1 memorylessness', () => {
  it('exponential defaults: both exp(−1.5) = 0.2231, difference 0', () => {
    const r = memoryCompute('exponential', 0.5, 10, 2, 3)
    expect(r.tailT).toBeCloseTo(0.2231, 4)
    expect(r.cond).toBeCloseTo(0.2231, 4)
    expect(r.diff!).toBeCloseTo(0, 12)
  })
  it('uniform b = 10, s = 2, t = 3: 0.7000 versus 0.6250, difference 0.0750', () => {
    const r = memoryCompute('uniform', 0.5, 10, 2, 3)
    expect(r.tailT).toBeCloseTo(0.7, 12)
    expect(r.cond).toBeCloseTo(0.625, 12)
    expect(r.diff!).toBeCloseTo(0.075, 12)
  })
  it('edge cases: S(s) = 0 is undefined, s + t beyond b gives 0', () => {
    const a = memoryCompute('uniform', 0.5, 10, 12, 1)
    expect(a.impossible).toBe(true)
    expect(a.cond).toBeNull()
    expect(a.diff).toBeNull()
    expect(memoryCompute('uniform', 0.5, 10, 2, 9).cond).toBe(0)
    expect(memoryCompute('uniform', 0.5, 10, 10, 0).impossible).toBe(true)
    expect(tail('uniform', 0.5, 4, -1)).toBe(1)
    const e = memoryCompute('exponential', 2, 10, 15, 12)
    expect(Number.isFinite(e.cond!)).toBe(true)
  })
  it('memorylessness holds for every s and t', () => {
    for (const s of [0, 0.5, 4, 15]) for (const t of [0, 1, 12]) expect(memoryCompute('exponential', 0.35, 10, s, t).diff!).toBeCloseTo(0, 12)
  })
})

describe('UC02 ch5 — i5-2 normal probabilities', () => {
  it('defaults: za = −1, zb = 1, Φ = 0.1587 / 0.8413, P = 0.6827', () => {
    const r = normalCompute(70, 10, 60, 80)
    expect(r.za).toBeCloseTo(-1, 12)
    expect(r.zb).toBeCloseTo(1, 12)
    expect(r.phiA).toBeCloseTo(0.1587, 4)
    expect(r.phiB).toBeCloseTo(0.8413, 4)
    expect(r.prob).toBeCloseTo(0.6826894921, 9)
    expect(probText(r)).toBe('0.6827')
  })
  it('a = −50, b = 85 gives Φ(1.5) = 0.9332', () => {
    const r = normalCompute(70, 10, -50, 85)
    expect(r.zb).toBeCloseTo(1.5, 12)
    expect(r.prob).toBeCloseTo(0.9332, 4)
  })
  it('swaps a > b, single point, and far intervals', () => {
    const r = normalCompute(70, 10, 80, 60)
    expect(r.swapped).toBe(true)
    expect(r.lo).toBe(60)
    expect(r.prob).toBeCloseTo(0.6826894921, 9)
    const s = normalCompute(70, 10, 70, 70)
    expect(s.single).toBe(true)
    expect(probText(s)).toBe('0.0000')
    const far = normalCompute(0, 1, 7, 9)
    expect(far.far).toBe(true)
    expect(probText(far)).toBe('< 0.0001')
    expect(far.prob).toBeGreaterThanOrEqual(0)
    expect(probText(normalCompute(0, 1, 4, 5))).toBe('< 0.0001')
  })
  it('window side of an out-of-window limit', () => {
    expect(windowSide(-50, 30, 110)).toBe('left')
    expect(windowSide(150, 30, 110)).toBe('right')
    expect(windowSide(60, 30, 110)).toBe('in')
  })
})
