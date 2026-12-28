import { describe, expect, it } from 'vitest'
import {
  E_STAR,
  F61_CHECKS,
  F62_BOUNDARY_MEAN,
  F62_BOUNDARY_VAR,
  F62_CUBIC_PEAK_AT,
  U_STAR,
  efficiency,
  errRange,
  f62Cubic,
  f62Regular,
  f63Intervals,
  fisher,
  fisherBernoulli,
  fmtEff,
  histogram,
  info,
  klBer,
  quadBer,
  simulate,
  summarise,
  uniformNVar,
} from '../uc03/math-ch06'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch06 math — parity with the chapter checks', () => {
  it('f6-1 Fisher information and the KL check points', () => {
    near(fisherBernoulli(0.5), 4, 9)
    near(fisherBernoulli(0.1), 11.111, 3)
    const expected = [[0.020411, 0.02], [0.020411, 0.02], [0.010896, 0.013889], [0.020654, 0.013889]]
    F61_CHECKS.forEach((c, i) => {
      near(klBer(c.ps, c.p), expected[i][0], 6)
      near(quadBer(c.ps, c.p), expected[i][1], 6)
    })
    expect(klBer(0.5, 0.5)).toBe(0)
  })
  it('i6-1 predicted values at the defaults', () => {
    near(1 / (fisher('bernoulli', 0.3) as number), 0.21)
    near(1 / (fisher('poisson', 4) as number), 4)
    near(1 / (fisher('exponential', 0.4) as number), 0.16)
    expect(fisher('uniform', 1)).toBeNull()
    const s = summarise(simulate('bernoulli', 0.3, 50, 1))
    near(s.predictedSd as number, 0.0648)
    expect(Math.abs((s.empiricalVar as number) - 0.21)).toBeLessThan(0.03)
    expect(s.coverage as number).toBeGreaterThan(0.9)
    expect(s.coverage as number).toBeLessThan(0.99)
  })
  it('i6-1 simulations are seeded and agree with theory for each model', () => {
    expect(Array.from(simulate('poisson', 4, 50, 1).hat.slice(0, 5))).toEqual(Array.from(simulate('poisson', 4, 50, 1).hat.slice(0, 5)))
    expect(simulate('poisson', 4, 50, 2).hat[0]).not.toBe(simulate('poisson', 4, 50, 1).hat[0])
    for (const [m, th, tol] of [['poisson', 4, 0.6], ['exponential', 0.4, 0.03], ['bernoulli', 0.3, 0.03]] as const) {
      const s = summarise(simulate(m, th, 400, 3))
      expect(Math.abs((s.ratio as number) - 1)).toBeLessThan(tol / (s.predictedVar as number) + 0.12)
    }
    const big = summarise(simulate('exponential', 0.4, 2000, 1))
    expect(Math.abs((big.ratio as number) - 1)).toBeLessThan(0.1)
  })
  it('i6-1 uniform model: n times the variance shrinks to 0', () => {
    near(uniformNVar(50, 1), 0.0185, 4)
    const s50 = summarise(simulate('uniform', 1, 50, 1))
    const s2000 = summarise(simulate('uniform', 1, 2000, 1))
    expect(s50.predictedVar).toBeNull()
    expect(s50.coverage).toBeNull()
    expect(Math.abs(s50.nVarEmpirical - 0.0185)).toBeLessThan(0.004)
    expect(s2000.nVarEmpirical).toBeLessThan(s50.nVarEmpirical)
    const r = errRange('uniform', 1, 50)
    expect(r[1]).toBeGreaterThan(0)
    expect(Math.max(...simulate('uniform', 1, 50, 1).err)).toBeLessThanOrEqual(0)
  })
  it('i6-1 degenerate plug-in intervals are counted and never covered', () => {
    const s = summarise(simulate('bernoulli', 0.02, 5, 1))
    expect(s.degenerate).toBeGreaterThan(3000)
    expect(s.coverage as number).toBeLessThan(0.1)
    expect(Number.isFinite(s.empiricalVar)).toBe(true)
    const p = summarise(simulate('poisson', 0.2, 5, 1))
    expect(p.degenerate).toBeGreaterThan(0)
  })
  it('i6-1 histogram integrates to the fraction inside the window', () => {
    for (const [m, th, n] of [['bernoulli', 0.3, 50], ['bernoulli', 0.3, 5], ['poisson', 4, 200], ['exponential', 0.4, 50], ['uniform', 1, 50]] as const) {
      const sim = simulate(m, th, n, 1)
      const h = histogram(sim)
      const area = h.h.reduce((a, b) => a + b, 0) * h.width
      expect(area).toBeGreaterThan(0.95)
      expect(area).toBeLessThanOrEqual(1 + 1e-9)
    }
  })
  it('f6-2 limit laws', () => {
    near(f62Regular(0), 0.8706)
    near(F62_BOUNDARY_MEAN, 0.3989)
    near(F62_BOUNDARY_VAR, 0.3408)
    near(F62_CUBIC_PEAK_AT, 0.9347)
    near(f62Cubic(F62_CUBIC_PEAK_AT), 0.7492, 3)
    expect(f62Cubic(0)).toBe(0)
  })
  it('f6-3 log-odds interval', () => {
    const f = f63Intervals()
    near(f.a, -0.8473)
    near(f.se, 0.1091)
    near(f.aLo, -1.0612)
    near(f.aHi, -0.6334)
    near(f.pLo, 0.2571)
    near(f.pHi, 0.3467)
    near(f.directLo, 0.2551)
    near(f.directHi, 0.3449)
    near(0.3 - f.pLo, 0.0429)
    near(f.pHi - 0.3, 0.0467)
  })
  it('i6-2 information kept', () => {
    near(U_STAR, 1.593624, 6)
    near(E_STAR, 0.64761, 5)
    const d = info(1, 1)
    near(d.p, 0.3679)
    near(d.iX, 0.582)
    near(d.eff, 0.582)
    near(d.v, 1.7183)
    near(d.per100, 58.2, 1)
    near(info(1, U_STAR).v, 1.544139, 5)
    near(info(2, 1).eff, 0.582)
    near(info(2, 1).zStar, U_STAR / 2, 9)
    expect(efficiency(0.01)).toBeGreaterThan(0)
    expect(Number.isFinite(efficiency(1e-12))).toBe(true)
    expect(fmtEff(1e-12)).toBe('< 1e-9')
    expect(fmtEff(0.58198)).toBe('0.5820')
  })
})
