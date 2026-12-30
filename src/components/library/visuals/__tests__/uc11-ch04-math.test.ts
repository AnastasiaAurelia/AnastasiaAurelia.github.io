import { describe, expect, it } from 'vitest'
import {
  F43,
  analyzeClt,
  analyzeI41,
  bandProbability,
  callByIntegral,
  chebyshevBound,
  cltYMax,
  exactMiss,
  expZDensity,
  f42Percentiles,
  f43Areas,
  f43Density,
  f43Survival,
  lognormalPdf,
  lognormalStats,
  normPdf,
} from '../uc11/math-ch04'

describe('UC11 ch4 — f4-1 normal bands', () => {
  it('density check values and band areas', () => {
    expect(normPdf(0)).toBeCloseTo(0.398942, 6)
    expect(normPdf(1)).toBeCloseTo(0.241971, 6)
    expect(normPdf(2)).toBeCloseTo(0.053991, 6)
    expect(normPdf(3)).toBeCloseTo(0.004432, 6)
    expect(bandProbability(1)).toBeCloseTo(0.6827, 4)
    expect(bandProbability(2)).toBeCloseTo(0.9545, 4)
    expect(bandProbability(3)).toBeCloseTo(0.9973, 4)
    expect(1 - bandProbability(3)).toBeCloseTo(0.0027, 4)
  })
})

describe('UC11 ch4 — f4-2 lognormal(0.2, 0.4²)', () => {
  it('percentiles and densities', () => {
    const want = [
      [0.6326, 0.4076],
      [0.9326, 0.8519],
      [1.2214, 0.8166],
      [1.5997, 0.4966],
      [2.3583, 0.1093],
    ]
    f42Percentiles().forEach((r, i) => {
      expect(r.y).toBeCloseTo(want[i][0], 4)
      expect(r.density).toBeCloseTo(want[i][1], 4)
    })
  })
  it('mode, mean and edge density', () => {
    const s = lognormalStats(0.2, 0.4)
    expect(s.mode).toBeCloseTo(1.0408, 4)
    expect(s.mean).toBeCloseTo(1.3231, 4)
    expect(lognormalPdf(s.mode, 0.2, 0.4)).toBeCloseTo(0.8846, 4)
    expect(lognormalPdf(s.mean, 0.2, 0.4)).toBeCloseTo(0.7389, 4)
    expect(lognormalPdf(3, 0.2, 0.4)).toBeCloseTo(0.0267, 4)
    expect(lognormalPdf(0, 0.2, 0.4)).toBe(0)
    const p = f42Percentiles()
    expect(p[4].y - p[2].y).toBeCloseTo(1.137, 3)
    expect(p[2].y - p[0].y).toBeCloseTo(0.589, 3)
  })
})

describe('UC11 ch4 — f4-3 call as area under the survival function', () => {
  it('check values', () => {
    expect(F43.mu).toBeCloseTo(4.62517, 5)
    expect(f43Density(110)).toBeCloseTo(0.021315, 6)
    expect(f43Density(99.7503)).toBeCloseTo(0.026364, 6)
    expect(f43Density(180)).toBeCloseTo(1.1e-5, 6)
    expect(f43Survival(50)).toBeCloseTo(0.999999, 6)
    expect(f43Survival(110)).toBeCloseTo(0.30781, 5)
    expect(f43Survival(130)).toBeCloseTo(0.053073, 6)
    expect(f43Survival(150)).toBeCloseTo(0.005088, 6)
    expect(f43Survival(180)).toBeCloseTo(0.000077, 6)
  })
  it('areas', () => {
    const a = f43Areas()
    expect(a.shaded).toBeCloseTo(3.530135, 5)
    expect(a.tail).toBeCloseTo(0.000506, 5)
    expect(a.full).toBeCloseTo(3.530641, 5)
  })
})

describe('UC11 ch4 — i4-1 defaults', () => {
  const r = analyzeI41(0.2, 0.4, 1.5)
  it('moments', () => {
    expect(r.stats.median).toBeCloseTo(1.221403, 6)
    expect(r.stats.mode).toBeCloseTo(1.040811, 6)
    expect(r.stats.mean).toBeCloseTo(1.32313, 6)
    expect(r.stats.sd).toBeCloseTo(0.551145, 6)
    expect(r.stats.skewness).toBeCloseTo(1.321914, 6)
    expect(r.stats.kurtosis).toBeCloseTo(6.260013, 6)
  })
  it('call values', () => {
    expect(r.pExceed).toBeCloseTo(0.303744, 6)
    expect(r.C).toBeCloseTo(0.146081, 6)
    expect(r.Cnum).toBeCloseTo(0.146081, 6)
    expect(r.diff).toBeLessThan(1e-9)
    expect(r.CN).toBeCloseTo(0.142666, 6)
    expect(r.pNegative).toBeCloseTo(0.008182, 6)
    expect(r.xMax).toBeCloseTo(3.4224, 4)
    expect(r.converged).toBe(true)
    expect(r.capped).toBe(false)
  })
  it('agrees over the whole parameter grid', () => {
    for (const mu of [-0.5, 0.2, 0.8]) {
      for (const sigma of [0.05, 0.4, 1]) {
        for (const K of [0.1, 1.5, 5]) {
          const q = analyzeI41(mu, sigma, K)
          expect(q.converged).toBe(true)
          expect(Number.isFinite(q.CN)).toBe(true)
        }
      }
    }
  })
  it('far out of the money and the 60 cap', () => {
    expect(analyzeI41(-0.5, 0.05, 5).farOutOfTheMoney).toBe(true)
    expect(callByIntegral(-0.5, 0.05, 5)).toBe(0)
    expect(analyzeI41(0.8, 1, 5).capped).toBe(false)
  })
})

describe('UC11 ch4 — f4-4 Chebyshev vs exact', () => {
  it('check values', () => {
    expect(exactMiss(10)).toBeCloseTo(0.34375, 6)
    expect(exactMiss(25)).toBeCloseTo(0.229523, 6)
    expect(exactMiss(50)).toBeCloseTo(0.11892, 6)
    expect(exactMiss(100)).toBeCloseTo(0.0352, 6)
    expect(exactMiss(200)).toBeCloseTo(0.003635, 6)
    expect(exactMiss(400)).toBeCloseTo(0.000048, 6)
    expect(exactMiss(1000) / 1.8e-10).toBeGreaterThan(0.99)
    expect(exactMiss(1000) / 1.8e-10).toBeLessThan(1.01)
    expect(chebyshevBound(10)).toBe(2.5)
    expect(chebyshevBound(1000)).toBe(0.025)
  })
})

describe('UC11 ch4 — i4-2 central limit theorem', () => {
  it('exponential check values', () => {
    const r = analyzeClt('exponential', 10, 0.3)
    expect(r.exactCdf).toBeCloseTo(0.844642, 6)
    expect(r.skewness).toBeCloseTo(0.632456, 6)
    expect(r.excessKurtosis).toBeCloseTo(0.6, 9)
    expect(analyzeClt('exponential', 1, 0.3).exactCdf).toBeCloseTo(0.864665, 6)
    expect(analyzeClt('exponential', 100, 0.3).exactCdf).toBeCloseTo(0.841721, 6)
    expect(analyzeClt('exponential', 200, 0.3).exactCdf).toBeGreaterThan(0.84)
  })
  it('exponential n = 1: jump at z = −1, no density below', () => {
    expect(expZDensity(1, -1.5)).toBe(0)
    expect(expZDensity(1, -1)).toBeCloseTo(1, 12)
    expect(expZDensity(1, 0)).toBeCloseTo(Math.exp(-1), 12)
    const c = analyzeClt('exponential', 1, 0.3).curve!
    expect(c[0][0]).toBeCloseTo(-1, 12)
  })
  it('Bernoulli(0.3), n = 20', () => {
    const r = analyzeClt('bernoulli', 20, 0.3)
    expect(r.exactCdf).toBeCloseTo(0.886669, 6)
    expect(r.skewness).toBeCloseTo(0.19518, 5)
    expect(r.excessKurtosis).toBeCloseTo(-0.061905, 6)
    expect(r.npq).toBeCloseTo(4.2, 9)
    expect(r.fewTrials).toBe(true)
    const area = r.bars.reduce((s, b) => s + b.prob, 0) + r.outside
    expect(area).toBeCloseTo(1, 9)
  })
  it('few effective trials and outside-window mass', () => {
    const r = analyzeClt('bernoulli', 20, 0.01)
    expect(r.npq).toBeCloseTo(0.198, 9)
    expect(r.fewTrials).toBe(true)
    expect(r.outside).toBeGreaterThan(0)
    expect(analyzeClt('bernoulli', 200, 0.5).fewTrials).toBe(false)
  })
  it('never NaN for n = 200', () => {
    for (const k of ['exponential', 'bernoulli'] as const) {
      const r = analyzeClt(k, 200, 0.99)
      expect(Number.isFinite(r.exactCdf)).toBe(true)
      expect(Number.isFinite(cltYMax(r))).toBe(true)
    }
  })
})
