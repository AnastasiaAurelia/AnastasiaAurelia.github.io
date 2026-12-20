import { describe, expect, it } from 'vitest'
import fixture from './wealth-math.fixture.json'
import returns from '@/content/articles/data/us-returns-1928-2025.json'
import {
  clamp,
  feeDragShare,
  firstYearReaching,
  fvGrowingAnnuity,
  fvLevelAnnuity,
  geometricFromArithmetic,
  historicalReplay,
  monteCarloReal,
  mulberry32,
  pvGrowingAnnuity,
  quantile,
  realRate,
  simulatePath,
  yearsToIndependence,
  yearsToTargetLevel,
} from '../wealth-math'

const close = (a: number, b: number, rel = 1e-9) => expect(Math.abs(a - b)).toBeLessThanOrEqual(rel * Math.max(1, Math.abs(b)))

describe('parity with the Python reference model', () => {
  it('annuities', () => {
    for (const [c, r, g, n, want] of fixture.fvGrowingAnnuity) close(fvGrowingAnnuity(c, r, g, n), want)
    for (const [c, r, n, want] of fixture.fvLevelAnnuity) close(fvLevelAnnuity(c, r, n), want)
  })
  it('time to target and to independence', () => {
    for (const [c, r, t, s, want] of fixture.yearsToTargetLevel) close(yearsToTargetLevel(c, r, t, s), want)
    for (const [s, r, w, want] of fixture.yearsToIndependence) close(yearsToIndependence(s, r, w), want)
  })
  it('fees, volatility, human capital', () => {
    for (const [r, f, n, g, want] of fixture.feeDragShare) close(feeDragShare(r, f, n, g), want)
    for (const [mu, s, want] of fixture.geometricFromArithmetic) close(geometricFromArithmetic(mu, s), want)
    for (const [c, d, g, n, want] of fixture.pvGrowingAnnuity) close(pvGrowingAnnuity(c, d, g, n), want)
  })
  it('PRNG is bit-identical', () => {
    const rnd = mulberry32(7)
    for (const want of fixture.mulberry32_first5_seed7) expect(rnd()).toBe(want)
  })
  it('salary path', () => {
    const [salary0, years, saveRate, rNominal, raiseNominal, inflation, fee, startBalance, matchRate, matchCap] =
      fixture.simulatePath.inputs
    const rows = simulatePath({ salary0, years, saveRate, rNominal, raiseNominal, inflation, fee, startBalance, matchRate, matchCap })
    for (const [t, bal, real, cc, cs] of fixture.simulatePath.rows) {
      const row = rows[t - 1]
      close(row.balance, bal)
      close(row.balanceReal, real)
      close(row.cumContrib, cc)
      close(row.cumSalary, cs)
    }
  })
  it('Monte Carlo percentiles match', () => {
    const [salary0Real, years, saveRate, realRaise, muReal, sigma, fee, trials, seed] = fixture.monteCarloReal.inputs
    const paths = monteCarloReal({ salary0Real, years, saveRate, realRaise, muReal, sigma, fee, trials, seed })
    const finals = paths.map((p) => p[years - 1])
    close(quantile(finals, 0.1), fixture.monteCarloReal.p10, 1e-9)
    close(quantile(finals, 0.5), fixture.monteCarloReal.p50, 1e-9)
    close(quantile(finals, 0.9), fixture.monteCarloReal.p90, 1e-9)
  })
})

describe('boundary conditions', () => {
  it('zero rates and zero saving', () => {
    expect(fvLevelAnnuity(100, 0, 10)).toBe(1000)
    expect(fvGrowingAnnuity(100, 0.05, 0.05, 1)).toBeCloseTo(100, 10)
    expect(yearsToIndependence(0, 0.05, 0.04)).toBe(Number.POSITIVE_INFINITY)
    expect(yearsToIndependence(1, 0.05, 0.04)).toBe(0)
    expect(yearsToTargetLevel(0, 0, 100)).toBe(Number.POSITIVE_INFINITY)
    expect(yearsToTargetLevel(100, 0.05, 50, 60)).toBe(0)
    const rows = simulatePath({ salary0: 50000, years: 5, saveRate: 0, rNominal: 0.07, raiseNominal: 0, inflation: 0 })
    expect(rows.every((r) => r.balance === 0)).toBe(true)
    expect(firstYearReaching(rows, 1, false)).toBeNull()
  })
  it('real rate is the Fisher relation, not subtraction', () => {
    close(realRate(0.07, 0.03), 1.07 / 1.03 - 1)
    expect(realRate(0.07, 0.03)).not.toBeCloseTo(0.04, 4)
  })
  it('a fee never increases wealth and grows with time', () => {
    expect(feeDragShare(0.07, 0, 30)).toBeCloseTo(0, 12)
    expect(feeDragShare(0.07, 0.01, 40)).toBeGreaterThan(feeDragShare(0.07, 0.01, 20))
  })
  it('clamp rejects non-finite input', () => {
    expect(clamp(Number.NaN, 0, 1)).toBe(0)
    expect(clamp(5, 0, 1)).toBe(1)
  })
})

describe('historical replay', () => {
  it('reproduces the article numbers for 40-year careers (15% saved, all stocks)', () => {
    const finals = returns.years
      .filter((y) => y + 39 <= 2025)
      .map((y) => historicalReplay(returns, y, 40, 0.15, 1).at(-1)!.wealth)
    expect(finals).toHaveLength(59)
    // The bundled series is rounded to 6 decimals, so allow 1e-5 relative drift
    // from the full-precision Python run (verification/historical.py).
    close(Math.min(...finals), 18.431448791575647, 1e-5)
    close(Math.max(...finals), 53.7126283213212, 1e-5)
  })
})
