import { describe, expect, it } from 'vitest'
import {
  corrModel,
  decompose,
  F71_LEFT,
  F71_RIGHT,
  F74_MEAN,
  F74_VAR,
  f74Total,
  i71YRange,
  I71_N,
  I71_U,
  I71_Z,
  knownBiasVar,
  mixtureMax,
  mulberry32,
  normalStream,
  pointStats,
  randomBiasVar,
  sampleCorr,
  samplePairs,
  sections,
  stickBand,
  varDiff,
  varSum,
} from '../uc02/math-ch07'

describe('UC02 ch7 — f7-1 covariance quadrants', () => {
  it('left panel: cov 13/12, rho 0.458, 8 positive / 4 negative', () => {
    const s = pointStats(F71_LEFT)
    expect(s.meanX).toBeCloseTo(3.5, 12)
    expect(s.meanY).toBeCloseTo(3.5, 12)
    expect(s.varX).toBeCloseTo(35 / 12, 12)
    expect(s.varY).toBeCloseTo(23 / 12, 12)
    expect(s.cov).toBeCloseTo(13 / 12, 12)
    expect(s.rho!).toBeCloseTo(13 / Math.sqrt(805), 12)
    expect(s.rho!).toBeCloseTo(0.458, 3)
    expect([s.positive, s.negative, s.onLine]).toEqual([8, 4, 0])
  })
  it('right panel: reflected, cov −13/12, 4 positive / 8 negative', () => {
    const s = pointStats(F71_RIGHT)
    expect(s.cov).toBeCloseTo(-13 / 12, 12)
    expect(s.rho!).toBeCloseTo(-0.458, 3)
    expect([s.positive, s.negative, s.onLine]).toEqual([4, 8, 0])
    expect(F71_RIGHT[0]).toEqual([1, 5])
    expect(F71_RIGHT[11]).toEqual([6, 2])
  })
})

describe('UC02 ch7 — i7-1 correlation model', () => {
  it('defaults: cov 1, var(Y) 2, rho 0.707', () => {
    const m = corrModel(1, 1, 'linear')
    expect(m.cov).toBe(1)
    expect(m.varY).toBe(2)
    expect(m.rho!).toBeCloseTo(0.7071, 4)
  })
  it('nonlinear beta=1 s=1: cov 0, var 3, rho 0', () => {
    const m = corrModel(1, 1, 'nonlinear')
    expect([m.cov, m.varY, m.rho]).toEqual([0, 3, 0])
  })
  it('reference values from the spec', () => {
    expect(corrModel(2, 1, 'linear').rho!).toBeCloseTo(0.894, 3)
    expect(corrModel(0.1, 0.01, 'linear').rho!).toBeCloseTo(0.995, 3)
    expect(corrModel(1, 2, 'linear').rho!).toBeCloseTo(0.447, 3)
    expect(corrModel(-1, 1, 'linear').rho!).toBeCloseTo(-0.707, 3)
  })
  it('s = 0: rho is exactly ±1; beta = 0, s > 0: rho = 0', () => {
    expect(corrModel(2.3, 0, 'linear').rho).toBe(1)
    expect(corrModel(-0.7, 0, 'linear').rho).toBe(-1)
    expect(corrModel(0, 1.5, 'linear').rho).toBe(0)
  })
  it('beta = 0 and s = 0: constant, rho not defined in both modes', () => {
    for (const mode of ['linear', 'nonlinear'] as const) {
      const m = corrModel(0, 0, mode)
      expect(m.constant).toBe(true)
      expect(m.rho).toBeNull()
      expect(m.varY).toBe(0)
      expect(m.cov).toBe(0)
      expect(sampleCorr(samplePairs(0, 0, mode))).toBeNull()
    }
  })
  it('sample stream is deterministic and well-formed', () => {
    expect(I71_Z).toHaveLength(I71_N)
    expect(I71_U).toHaveLength(I71_N)
    expect(normalStream(5, 3)).toEqual(normalStream(5, 3))
    expect(mulberry32(1)()).toBe(mulberry32(1)())
    const mean = I71_Z.reduce((a, b) => a + b, 0) / I71_N
    const v = I71_Z.reduce((a, b) => a + (b - mean) ** 2, 0) / I71_N
    expect(Math.abs(mean)).toBeLessThan(0.2)
    expect(v).toBeGreaterThan(0.8)
    expect(v).toBeLessThan(1.2)
  })
  it('sample r is near theory (within 0.15) at the linear defaults and exact at s = 0', () => {
    const r = sampleCorr(samplePairs(1, 1, 'linear'))!
    expect(Math.abs(r - 0.7071)).toBeLessThan(0.15)
    expect(sampleCorr(samplePairs(2, 0, 'linear'))!).toBeCloseTo(1, 10)
    expect(sampleCorr(samplePairs(-2, 0, 'linear'))!).toBeCloseTo(-1, 10)
    const rn = sampleCorr(samplePairs(1, 1, 'nonlinear'))!
    expect(Math.abs(rn)).toBeLessThan(0.6)
    expect(Number.isFinite(sampleCorr(samplePairs(0, 2, 'linear'))!)).toBe(true)
  })
  it('axis ranges follow the spec rounding', () => {
    expect(i71YRange(1, 1, 'linear')).toEqual([-4.5, 4.5]) // 3·sqrt(2) = 4.24 → 4.5
    expect(i71YRange(0.5, 0.5, 'linear')).toEqual([-3.5, 3.5])
    expect(i71YRange(3, 3, 'linear')).toEqual([-13, 13]) // 3·sqrt(18) = 12.73 → 13
    const [lo, hi] = i71YRange(1, 1, 'nonlinear') // beta ± 3 sqrt(3) = 1 ± 5.196
    expect(lo).toBe(-4.5)
    expect(hi).toBe(6.5)
  })
})

describe('UC02 ch7 — f7-2 variance of sum and difference', () => {
  it('endpoints and crossing', () => {
    expect(varSum(-1)).toBe(1)
    expect(varSum(1)).toBe(49)
    expect(varSum(0)).toBe(25)
    expect(varDiff(-1)).toBe(49)
    expect(varDiff(1)).toBe(1)
    expect(varSum(-0.5)).toBe(13)
    expect(varDiff(-0.5)).toBe(37)
  })
})

describe('UC02 ch7 — f7-3 stick breaking band', () => {
  it('band edges 0.2113 y and 0.7887 y', () => {
    const [lo, hi] = stickBand(1)
    expect(lo).toBeCloseTo(0.2113, 4)
    expect(hi).toBeCloseTo(0.7887, 4)
  })
})

describe('UC02 ch7 — i7-2 law of total variance', () => {
  it('defaults: mean 74, within 40, between 60, total 100, sd 10, 60 %', () => {
    const d = decompose(0.375, 84, 5, 68, 7)
    expect(d.mu).toBeCloseTo(74, 12)
    expect(d.within).toBeCloseTo(40, 12)
    expect(d.between).toBeCloseTo(60, 12)
    expect(d.total).toBeCloseTo(100, 12)
    expect(d.sd).toBeCloseTo(10, 12)
    expect(d.share!).toBeCloseTo(0.6, 12)
  })
  it('between = p(1−p)(μ1−μ2)² equals the definition', () => {
    const p = 0.3
    const d = decompose(p, 90, 4, 55, 9)
    expect(d.between).toBeCloseTo(p * (90 - d.mu) ** 2 + (1 - p) * (55 - d.mu) ** 2, 9)
  })
  it('p = 0 or 1: between 0, only one section', () => {
    expect(decompose(0, 84, 5, 68, 7).between).toBe(0)
    expect(decompose(1, 84, 5, 68, 7).between).toBe(0)
    const cs = sections(1, 84, 5, 68, 7)
    expect(cs[0].present).toBe(true)
    expect(cs[1].present).toBe(false)
  })
  it('total 0: no share, no NaN', () => {
    const d = decompose(0.5, 70, 0, 70, 0)
    expect(d.total).toBe(0)
    expect(d.sd).toBe(0)
    expect(d.share).toBeNull()
    const one = decompose(1, 80, 0, 50, 3)
    expect(one.total).toBe(0)
    expect(one.share).toBeNull()
  })
  it('sd = 0 section is a point mass and is left out of the mixture', () => {
    const cs = sections(0.375, 84, 0, 68, 7)
    expect(cs[0].pointMass).toBe(true)
    expect(Number.isFinite(mixtureMax(cs))).toBe(true)
    expect(mixtureMax(sections(0.5, 70, 0, 70, 0))).toBe(0)
  })
})

describe('UC02 ch7 — f7-4 mixture of binomials', () => {
  it('PMF totals', () => {
    expect(f74Total(0)).toBeCloseTo(65 / 162, 12)
    expect(f74Total(1)).toBeCloseTo(131 / 324, 12)
    expect(f74Total(2)).toBeCloseTo(17 / 108, 12)
    expect(f74Total(3)).toBeCloseTo(11 / 324, 12)
    expect(f74Total(4)).toBeCloseTo(1 / 324, 12)
    expect([0, 1, 2, 3, 4].reduce((s, k) => s + f74Total(k), 0)).toBeCloseTo(1, 12)
  })
  it('mean 5/6 and var 25/36', () => {
    const mean = [0, 1, 2, 3, 4].reduce((s, k) => s + k * f74Total(k), 0)
    const ex2 = [0, 1, 2, 3, 4].reduce((s, k) => s + k * k * f74Total(k), 0)
    expect(mean).toBeCloseTo(F74_MEAN, 12)
    expect(ex2 - mean * mean).toBeCloseTo(25 / 36, 12)
    expect(F74_VAR).toBeCloseTo(25 / 36, 12)
  })
})

describe('UC02 ch7 — f7-5 fraction of heads', () => {
  it('series values', () => {
    expect(knownBiasVar(1)).toBe(0.25)
    expect(knownBiasVar(10)).toBeCloseTo(0.025, 12)
    expect(knownBiasVar(50)).toBeCloseTo(0.005, 12)
    expect(randomBiasVar(1)).toBeCloseTo(0.25, 12)
    expect(randomBiasVar(10)).toBeCloseTo(0.1, 12)
    expect(randomBiasVar(50)).toBeCloseTo(0.086667, 6)
    expect(randomBiasVar(1e9)).toBeCloseTo(1 / 12, 8)
  })
})
