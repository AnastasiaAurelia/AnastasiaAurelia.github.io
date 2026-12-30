import { describe, expect, it } from 'vitest'
import {
  BASELINE_VOL,
  F151,
  F152,
  F154,
  I151_DEFAULT,
  LADDER,
  bestEfficiency,
  bestWeight,
  chi2Density,
  combinedVariance,
  daysMatched,
  diffAcf,
  driftDensity,
  efficiency,
  halfLife,
  ohlcOffsets,
  rollingAcf,
  rollingSim,
  sampleAcf,
  sci,
  shockJumps,
  varianceDensity,
  varianceMean,
  varianceMode,
  varianceSd,
  volSeries,
} from '../uc11/math-ch15'

const area = (f: (x: number) => number, a: number, b: number, n = 20000) => {
  const h = (b - a) / n
  let s = 0.5 * (f(a) + f(b))
  for (let i = 1; i < n; i++) s += f(a + i * h)
  return s * h
}

describe('UC11 ch15 math (parity with ch15_verify.py)', () => {
  it('i15-1: moving average and EMA', () => {
    const { m, beta, s, ts } = I151_DEFAULT
    const v = volSeries(m, beta, s, ts)
    expect(BASELINE_VOL).toBeCloseTo(0.1587, 4)
    expect(v.sma[109]).toBeCloseTo(0.2324, 4)
    expect(v.ema[109]).toBeCloseTo(0.2115, 4)
    expect(v.sma[99]).toBeCloseTo(0.2324, 4)
    expect(v.ema[99]).toBeCloseTo(0.248, 4)
    expect(v.sma[119]).toBeCloseTo(0.2324, 4)
    expect(v.ema[119]).toBeCloseTo(0.189, 4)
    expect(v.sma[120]).toBeCloseTo(0.1587, 4)
    expect(v.ema[120]).toBeCloseTo(0.1873, 4)
    expect(v.sma[m - 2]).toBeNull()
    expect(v.sma[m - 1]).not.toBeNull()
    expect(halfLife(0.94)).toBeCloseTo(11.2, 1)
    expect(halfLife(0.99)).toBeCloseTo(69.0, 1)
    const j = shockJumps(21, 0.94, -0.05)
    expect(sci(j.sma)).toBe('1.14e−4')
    expect(sci(j.ema)).toBe('1.44e−4')
    // a shock equal to a normal day changes nothing
    const flat = volSeries(21, 0.94, 0.01, 100)
    expect(flat.sma[110]).toBeCloseTo(BASELINE_VOL, 12)
    expect(flat.ema[110]).toBeCloseTo(BASELINE_VOL, 12)
    // a quiet day lowers the estimates
    expect(volSeries(21, 0.94, 0, 100).sma[105]).toBeLessThan(BASELINE_VOL)
  })
  it('f15-1: sampling distributions', () => {
    expect(chi2Density(2, 0)).toBe(0.5)
    expect(area((y) => chi2Density(5, y), 0, 60)).toBeCloseTo(1, 4)
    const means = [0.03, 0.0375, 0.039375, 0.039844]
    const sds = [0.024495, 0.013693, 0.0070156, 0.0035286]
    F151.ns.forEach((n, i) => {
      expect(varianceMean(n)).toBeCloseTo(means[i], 6)
      expect(varianceSd(n)).toBeCloseTo(sds[i], 6)
      expect(area((x) => varianceDensity(n, x), 0, 0.4, 40000)).toBeCloseTo(1, 4)
      expect(area((x) => x * varianceDensity(n, x), 0, 0.4, 40000)).toBeCloseTo(means[i], 5)
    })
    expect(varianceMode(256)).toBeCloseTo(0.039531, 6)
    expect(varianceDensity(256, varianceMode(256))).toBeGreaterThan(113)
    expect(varianceDensity(256, varianceMode(256))).toBeLessThan(114)
    expect(varianceDensity(256, 0)).toBe(0)
    expect(driftDensity(0.075)).toBeCloseTo(1.9947, 4)
    expect(area((x) => driftDensity(x), -3, 3)).toBeCloseTo(1, 6)
  })
  it('f15-2: OHLC offsets', () => {
    const { u, d, c } = ohlcOffsets()
    expect(u).toBeCloseTo(0.011881, 6)
    expect(d).toBeCloseTo(-0.009005, 6)
    expect(c).toBeCloseTo(0.005958, 6)
    const ys = F152.path.map((p) => p[1])
    expect(Math.max(...ys)).toBe(F152.H)
    expect(Math.min(...ys)).toBe(F152.L)
  })
  it('i15-2: combined efficiency', () => {
    expect(efficiency(0.5, 1, 5.2)).toBeCloseTo(3.3548, 4)
    expect(combinedVariance(0.5, 1, 5.2)).toBeCloseTo(0.59615, 5)
    expect(bestWeight(1, 5.2)).toBeCloseTo(0.1613, 4)
    expect(efficiency(bestWeight(1, 5.2), 1, 5.2)).toBeCloseTo(6.2, 9)
    expect(bestEfficiency(1, 5.2)).toBeCloseTo(6.2, 9)
    expect(efficiency(0, 1, 5.2)).toBeCloseTo(5.2, 9)
    expect(efficiency(1, 1, 5.2)).toBeCloseTo(1, 9)
    expect(bestWeight(1, 1)).toBe(0.5)
    expect(efficiency(0.5, 1, 1)).toBeCloseTo(2, 9)
    expect(bestWeight(1, 4.91)).toBeCloseTo(0.1692, 4)
    expect(bestEfficiency(1, 4.91)).toBeCloseTo(5.91, 9)
    expect(bestWeight(1, 7.4)).toBeCloseTo(0.119, 4)
    expect(bestEfficiency(1, 7.4)).toBeCloseTo(8.4, 9)
    expect(daysMatched(efficiency(0.5, 1, 5.2))).toBeCloseTo(6.26, 2)
    // the optimum is the maximum over a fine grid
    const best = Math.max(...Array.from({ length: 1001 }, (_, i) => efficiency(i / 1000, 1, 5.2)))
    expect(best).toBeCloseTo(6.2, 5)
  })
  it('f15-3: the ladder', () => {
    expect(LADDER.map((r) => r.eff)).toEqual([1, 2, 5.2, 6.2, 7.4, 8, 8.4])
    const days = [21, 10.5, 4.04, 3.39, 2.84, 2.63, 2.5]
    LADDER.forEach((r, i) => expect(daysMatched(r.eff)).toBeCloseTo(days[i], 2))
  })
  it('f15-4: rolling-window ACF and the simulation', () => {
    expect(rollingAcf(0)).toBe(1)
    expect(rollingAcf(1)).toBeCloseTo(0.9524, 4)
    expect(rollingAcf(10)).toBeCloseTo(0.5238, 4)
    expect(rollingAcf(21)).toBe(0)
    expect(rollingAcf(40)).toBe(0)
    expect(diffAcf(0)).toBe(1)
    expect(diffAcf(21)).toBe(-0.5)
    expect(diffAcf(5)).toBe(0)
    expect(F154.bound).toBeCloseTo(0.0914, 4)
    expect(sampleAcf([1, 2, 3, 4, 5, 6], 1)[0]).toBe(1)
    const sim = rollingSim()
    for (let k = 0; k <= F154.maxLag; k++) {
      expect(Math.abs(sim.v[k] - rollingAcf(k))).toBeLessThan(0.04)
      expect(Math.abs(sim.dv[k] - diffAcf(k))).toBeLessThan(0.04)
    }
  })
})
