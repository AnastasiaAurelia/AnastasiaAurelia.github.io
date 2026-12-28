import { describe, expect, it } from 'vitest'
import {
  F11,
  F12_ALL,
  F12_CONSTANT,
  F12_FIRST_TWO,
  SCORES,
  WAITS,
  binomPmfArray,
  expMedian,
  expTailProb,
  exactEstimate,
  fmtProb4,
  gaussPdf,
  normCdf,
  plugInGaussian,
  proportionLaw,
  rateMean,
  rateSd,
  simulateCounts,
  simulateRates,
  upperTail,
  waitRate,
  waldInterval,
} from '../uc03/math-ch01'

describe('UC03 ch01 math — parity with the chapter checks', () => {
  it('f1-1: P(X ≥ 65) and the Wald interval', () => {
    const pmf = binomPmfArray(F11.n, F11.p)
    expect(upperTail(pmf, 65)).toBeCloseTo(0.99985, 5)
    const w = waldInterval(56, 100)
    expect(w.lo).toBeCloseTo(0.4627, 4)
    expect(w.hi).toBeCloseTo(0.6573, 4)
    expect(w.centre).toBeCloseTo(0.56, 12)
  })
  it('f1-2: mean, sd and MSE of the three estimators', () => {
    expect(F12_ALL.mean).toBeCloseTo(0.6, 12)
    expect(F12_ALL.sd).toBeCloseTo(0.044, 3)
    expect(F12_ALL.mse).toBeCloseTo(0.00194, 5)
    expect(F12_FIRST_TWO.mean).toBeCloseTo(0.6, 12)
    expect(F12_FIRST_TWO.sd).toBeCloseTo(0.346, 3)
    expect(F12_FIRST_TWO.mse).toBeCloseTo(0.12, 12)
    expect(F12_CONSTANT.bias).toBeCloseTo(0.12, 12)
    expect(F12_CONSTANT.sd).toBe(0)
    expect(F12_CONSTANT.mse).toBeCloseTo(0.0144, 12)
    expect(proportionLaw(124, 0.6).prob.reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
  })
  it('i1-1: exact readouts', () => {
    const d = exactEstimate(124, 0.6)
    expect(d.sd).toBeCloseTo(0.044, 3)
    expect(d.worst).toBeCloseTo(0.0449, 4)
    expect(d.within).toBeCloseTo(0.7287, 4)
    expect(exactEstimate(10, 0.6).within).toBeCloseTo(0.2508, 4)
    expect(exactEstimate(2, 0.5).pmf).toHaveLength(3)
    expect(fmtProb4(0.00001)).toBe('< 0.0001')
    expect(fmtProb4(NaN)).toBe('—')
  })
  it('i1-1: seeded simulation is reproducible and centred', () => {
    const a = simulateCounts(124, 0.6, 20000, 1)
    const b = simulateCounts(124, 0.6, 20000, 1)
    expect(a.counts).toEqual(b.counts)
    expect(a.counts.reduce((s, c) => s + c, 0)).toBe(20000)
    expect(a.mean).toBeCloseTo(0.6, 2)
    expect(a.sd).toBeCloseTo(0.044, 2)
    expect(simulateCounts(124, 0.6, 2000, 2).counts).not.toEqual(simulateCounts(124, 0.6, 2000, 1).counts)
  })
  it('f1-3: plug-in Gaussians with and without 134', () => {
    const all = plugInGaussian(SCORES)
    expect(all.mean).toBeCloseTo(73.87, 2)
    expect(all.sd).toBeCloseTo(21.12, 2)
    const w = plugInGaussian(SCORES.filter((v) => v !== 134))
    expect(w.mean).toBeCloseTo(69.57, 2)
    expect(w.sd).toBeCloseTo(14.18, 2)
    expect(normCdf(-all.mean / all.sd)).toBeCloseTo(2.3e-4, 5)
    expect(gaussPdf(0, 0, 1)).toBeCloseTo(0.3989423, 6)
  })
  it('f1-4: fitted exponential', () => {
    const rate = waitRate(WAITS)
    expect(rate).toBeCloseTo(0.5556, 4)
    expect(expMedian(rate)).toBeCloseTo(1.248, 3)
    expect(expTailProb(3, rate)).toBeCloseTo(0.189, 3)
  })
  it('i1-2: theoretical moments and simulation', () => {
    expect(rateMean(8, 0.5)).toBeCloseTo(0.5714, 4)
    expect(rateSd(8, 0.5)).toBeCloseTo(0.2333, 4)
    expect(rateSd(2, 0.5)).toBeNull()
    const s = simulateRates(0.5, 8, 20000, 1)
    expect(s.bins.reduce((a, c) => a + c, 0)).toBe(20000)
    expect(s.mean).toBeCloseTo(0.5714, 1)
    expect(Number.isFinite(simulateRates(0.5, 2, 5000, 3).sd)).toBe(true)
  })
})
