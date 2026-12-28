import { describe, expect, it } from 'vitest'
import {
  F32_CONSTANT_LAW,
  F32_FIRST_LAW,
  F32_MEAN_LAW,
  F33_CROSS,
  F33_LAPLACE_ROOTS,
  I31_DEFAULT,
  densityHistogram,
  empirical,
  poissonPmf,
  riskConstant,
  riskFirst,
  riskLaplace,
  riskMean,
  siblingsFreq,
  siblingsMean,
  signProb,
  signRatio,
  simulateUniform,
  twinPoint,
  uniformExact,
} from '../uc03/math-ch03'

describe('UC03 ch03 math — parity with the chapter checks', () => {
  it('f3-1: Poisson(1.2) pmf and the tally', () => {
    const want = [0.3012, 0.3614, 0.2169, 0.0867, 0.026, 0.0062, 0.0012, 0.0002, 0.00003]
    want.forEach((v, k) => expect(poissonPmf(k, 1.2)).toBeCloseTo(v, 4))
    expect(siblingsMean).toBeCloseTo(1.2, 12)
    expect(siblingsFreq.slice(0, 5)).toEqual([0.275, 0.375, 0.25, 0.075, 0.025])
    expect(poissonPmf(8, 0.5)).toBeGreaterThan(0)
  })
  it('i3-1: ratio, sign probability and the twin point', () => {
    const { mu, sigma, k } = I31_DEFAULT
    expect(signRatio(mu, sigma)).toBeCloseTo(0.5, 12)
    expect(signProb(mu, sigma)).toBeCloseTo(0.6915, 4)
    const tw = twinPoint(mu, sigma, k)
    expect(tw.mu).toBeCloseTo(3, 12)
    expect(tw.sigma).toBeCloseTo(6, 12)
    expect(tw.p).toBeCloseTo(0.6915, 4)
    expect(tw.p - signProb(mu, sigma)).toBeCloseTo(0, 12)
    expect(tw.inside).toBe(true)
    expect(twinPoint(2, 3, 3).inside).toBe(false)
    expect(signProb(0, 4)).toBe(0.5)
  })
  it('f3-2: means, sds, bias, variance and risk', () => {
    expect(F32_MEAN_LAW.mean).toBeCloseTo(0.3, 12)
    expect(F32_MEAN_LAW.sd).toBeCloseTo(0.1449, 4)
    expect(F32_MEAN_LAW.mse).toBeCloseTo(0.021, 12)
    ;[0.0282, 0.1211, 0.2335, 0.2668, 0.2001, 0.1029, 0.0368, 0.009, 0.0014, 0.0001, 0].forEach((v, j) => expect(F32_MEAN_LAW.prob[j]).toBeCloseTo(v, 4))
    expect(F32_CONSTANT_LAW.bias).toBeCloseTo(0.2, 12)
    expect(F32_CONSTANT_LAW.sd).toBe(0)
    expect(F32_CONSTANT_LAW.mse).toBeCloseTo(0.04, 12)
    expect(F32_FIRST_LAW.mean).toBeCloseTo(0.3, 12)
    expect(F32_FIRST_LAW.sd).toBeCloseTo(0.4583, 4)
    expect(F32_FIRST_LAW.mse).toBeCloseTo(0.21, 12)
  })
  it('i3-2: exact moments at n = 10, θ = 1 and the edge cases', () => {
    const e = uniformExact(10, 1)
    expect(e.max.bias).toBeCloseTo(-0.0909, 4)
    expect(e.max.variance).toBeCloseTo(0.0069, 4)
    expect(e.max.risk).toBeCloseTo(0.0152, 4)
    expect(e.corrected.variance).toBeCloseTo(0.0083, 4)
    expect(e.corrected.risk).toBeCloseTo(0.0083, 4)
    expect(e.twiceMean.risk).toBeCloseTo(0.0333, 4)
    const two = uniformExact(2, 1)
    expect(two.max.risk).toBeCloseTo(1 / 6, 12)
    expect(two.twiceMean.risk).toBeCloseTo(1 / 6, 12)
    const one = uniformExact(1, 1)
    expect(one.max.risk).toBeCloseTo(1 / 3, 12)
    expect(one.twiceMean.risk).toBeCloseTo(1 / 3, 12)
    expect(one.corrected.risk).toBeCloseTo(one.twiceMean.risk, 12)
  })
  it('i3-2: seeded simulation matches the exact risks', () => {
    const a = simulateUniform(10, 1, 5000, 1)
    const b = simulateUniform(10, 1, 5000, 1)
    expect(Array.from(a.m)).toEqual(Array.from(b.m))
    const e = uniformExact(10, 1)
    expect(empirical(a.m, 1).risk).toBeCloseTo(e.max.risk, 2)
    expect(empirical(a.mt, 1).risk).toBeCloseTo(e.corrected.risk, 2)
    expect(empirical(a.t, 1).risk).toBeCloseTo(e.twiceMean.risk, 2)
    // n = 1: the corrected maximum equals twice the mean
    const s = simulateUniform(1, 2, 300, 4)
    for (let i = 0; i < 300; i++) expect(s.mt[i]).toBeCloseTo(s.t[i], 12)
    // scaling θ scales the picture
    const c = simulateUniform(10, 3, 5000, 1)
    expect(c.m[7]).toBeCloseTo(a.m[7] * 3, 12)
  })
  it('i3-2: histogram has area 1 (overflow goes to the last bin)', () => {
    const s = simulateUniform(1, 1, 3000, 2)
    const h = densityHistogram(s.t, 1)
    expect(h.heights.reduce((x, y) => x + y, 0) * h.width).toBeCloseTo(1, 10)
    expect(h.overflow).toBeGreaterThan(0)
  })
  it('f3-3: risks, crossings and key values (n = 25)', () => {
    expect(riskMean(0.5)).toBeCloseTo(0.01, 12)
    expect(riskConstant(0.5)).toBe(0)
    expect(riskLaplace(0.5)).toBeCloseTo(0.0086, 4)
    expect(riskMean(0.1)).toBeCloseTo(0.0036, 12)
    expect(riskConstant(0.1)).toBeCloseTo(0.16, 12)
    expect(riskLaplace(0.1)).toBeCloseTo(0.004, 4)
    expect(riskFirst(0.3)).toBeCloseTo(0.21, 12)
    expect(F33_CROSS[0]).toBeCloseTo(0.4019, 4)
    expect(F33_CROSS[1]).toBeCloseTo(0.5981, 4)
    expect(riskMean(F33_CROSS[0])).toBeCloseTo(riskConstant(F33_CROSS[0]), 12)
    expect(F33_LAPLACE_ROOTS[0]).toBeCloseTo(0.143, 4)
    expect(F33_LAPLACE_ROOTS[1]).toBeCloseTo(0.857, 4)
    expect(riskLaplace(F33_LAPLACE_ROOTS[0])).toBeCloseTo(riskMean(F33_LAPLACE_ROOTS[0]), 12)
  })
})
