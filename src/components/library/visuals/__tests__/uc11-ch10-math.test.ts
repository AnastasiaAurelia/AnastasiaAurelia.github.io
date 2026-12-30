import { describe, expect, it } from 'vitest'
import {
  F105,
  LIMIT_HALF_WIDTH,
  acfBand,
  ar1Path,
  ar1Shocks,
  ar1Stats,
  ar2AcfBars,
  ar2Stationary,
  arma11AcfBars,
  armaPath,
  armaState,
  armaTheory,
  arRoots,
  f101Data,
  f101Drift,
  f102Data,
  firstEscape,
  forecast,
  halfWidth,
  hasCommonFactor,
  ma1AcfBars,
  modulus,
  mse,
  pacfFromAcf,
  pseudoPeriod,
  sampleAcf,
  woldWeights,
} from '../uc11/math-ch10'

describe('f10-1', () => {
  it('drift line endpoints and visible growth', () => {
    expect(f101Drift(0)).toBeCloseTo(4.6052, 4)
    expect(f101Drift(240)).toBeCloseTo(6.5252, 4)
    const d = f101Data()
    expect(d.y.length).toBe(241)
    expect(d.x.length).toBe(240)
    expect(Math.max(...d.y)).toBeGreaterThanOrEqual(150)
    expect(d.logY[240] - d.logY[0]).toBeCloseTo(d.x.reduce((a, b) => a + b, 0), 9)
  })
})

describe('f10-2', () => {
  it('band half-widths', () => {
    expect(acfBand(200, 1)).toBeCloseTo(0.13894, 5)
    expect(acfBand(200, 20)).toBeCloseTo(0.14609, 5)
  })
  it('sample ACF of white noise stays small and is bounded by 1', () => {
    const { r, outside } = f102Data()
    expect(r.length).toBe(20)
    expect(Math.max(...r.map(Math.abs))).toBeLessThan(0.3)
    expect(outside.length).toBeLessThanOrEqual(4)
  })
  it('sample ACF of an alternating sequence is negative at lag 1', () => {
    expect(sampleAcf([1, -1, 1, -1, 1, -1, 1, -1], 2)[0]).toBeLessThan(-0.7)
  })
})

describe('i10-1', () => {
  it('default readouts', () => {
    const s = ar1Stats(0.9, 1)
    expect(s.root).toBeCloseTo(1.1111, 4)
    expect(s.gamma0).toBeCloseTo(5.2632, 4)
    expect(s.sigmaX).toBeCloseTo(2.2942, 4)
    expect(s.rho).toEqual([0.9, 0.81, 0.9 ** 3])
    expect(s.halfLife).toBeCloseTo(6.58, 2)
    expect(s.status).toBe('mean-reverting')
  })
  it('status classes and non-stationary edge cases', () => {
    expect(ar1Stats(-0.5, 1).status).toBe('oscillating')
    expect(ar1Stats(0, 1).halfLife).toBe(0)
    expect(ar1Stats(0, 1).root).toBeNull()
    for (const phi of [1, -1, 1.2]) {
      const s = ar1Stats(phi, 1)
      expect(s.stationary).toBe(false)
      expect(s.gamma0).toBeNull()
      expect(s.halfLife).toBeNull()
    }
    expect(ar1Stats(1, 1).status).toBe('unit')
    expect(ar1Stats(-1.2, 1).status).toBe('explosive')
  })
  it('path uses the same shocks for every φ', () => {
    const eta = ar1Shocks(30303)
    const a = ar1Path(0.5, 0, 1, eta)
    const b = ar1Path(0.9, 0, 1, eta)
    expect(a.length).toBe(201)
    expect(a[1]).toBeCloseTo(b[1], 12)
    expect(ar1Path(0, 3, 2, eta)[5]).toBeCloseTo(3 + 2 * eta[4], 12)
  })
  it('first escape of an explosive path', () => {
    const x = ar1Path(1.2, 0, 1, ar1Shocks(30303))
    const t = firstEscape(x, 0, 1)
    expect(t).not.toBeNull()
    expect(Math.abs(x[t!])).toBeGreaterThan(50)
    expect(firstEscape(ar1Path(0.5, 0, 1, ar1Shocks(30303)), 0, 1)).toBeNull()
  })
})

describe('f10-3 / i10-2', () => {
  it('triangle membership', () => {
    expect(ar2Stationary(1.2, -0.5)).toBe(true)
    expect(ar2Stationary(0.5, 0.6)).toBe(false)
    expect(ar2Stationary(0, 1)).toBe(false)
    expect(ar2Stationary(2, -1)).toBe(false)
  })
  it('default roots, modulus and discriminant', () => {
    const [r] = arRoots(1.2, -0.5)
    expect(r.re).toBeCloseTo(1.2, 4)
    expect(Math.abs(r.im)).toBeCloseTo(0.7483, 4)
    expect(modulus(r)).toBeCloseTo(1.4142, 4)
    expect(arRoots(0.8, 0)).toEqual([{ re: 1.25, im: 0 }])
    expect(arRoots(0, 0)).toEqual([])
  })
  it('pseudo-periods of the chapter examples', () => {
    expect(pseudoPeriod(1.2, -0.5)).toBeCloseTo(11.27, 2)
    expect(pseudoPeriod(-0.4, -0.8)).toBeCloseTo(3.5, 2)
    expect(pseudoPeriod(0.5, 0.3)).toBeNull()
  })
  it('default ACF, PACF, γ(0)', () => {
    const t = armaTheory(1.2, -0.5, 0)
    expect(t.gamma0).toBeCloseTo(3.7037, 4)
    const want = [0.8, 0.46, 0.152, -0.0476, -0.13312]
    want.forEach((v, i) => expect(t.rho[i + 1]).toBeCloseTo(v, 4))
    expect(t.rho[10]).toBeCloseTo(0.012903, 6)
    expect(t.pacf[0]).toBeCloseTo(0.8, 4)
    expect(t.pacf[1]).toBeCloseTo(-0.5, 4)
    expect(Math.abs(t.pacf[2])).toBeLessThan(1e-9)
  })
  it('ARMA(1,1) of WE 10.10, MA(1) and AR(1) presets', () => {
    const t = armaTheory(0.8, 0, -0.5)
    expect(t.rho[1]).toBeCloseTo(0.4, 6)
    expect(t.rho[3]).toBeCloseTo(0.256, 6)
    const m = armaTheory(0, 0, 0.8)
    expect(m.rho[1]).toBeCloseTo(0.487805, 6)
    expect(Math.abs(m.rho[2])).toBeLessThan(1e-12)
    const a = armaTheory(0.8, 0, 0)
    expect(a.gamma0).toBeCloseTo(1 / 0.36, 8)
    expect(Math.abs(a.pacf[1])).toBeLessThan(1e-9)
  })
  it('Wold weights', () => {
    expect(woldWeights(0.8, 0, -0.5, 4)).toEqual([1, 0.3, 0.3 * 0.8, 0.3 * 0.64].map((v, i) => (i === 0 ? 1 : expect.closeTo(v, 12))))
  })
  it('PACF by Durbin–Levinson matches AR(2) closed form', () => {
    const rho = ar2AcfBars(0.5, 0.3)
    const p = pacfFromAcf(rho, 5)
    expect(p[1]).toBeCloseTo(0.3, 10)
    expect(Math.abs(p[2])).toBeLessThan(1e-10)
  })
  it('state flags', () => {
    const s = armaState(1.2, -0.5, 0)
    expect(s.stationary && s.invertible).toBe(true)
    expect(s.kind).toBe('complex')
    expect(s.maRoot).toBeNull()
    expect(s.discriminant).toBeCloseTo(-0.56, 10)
    const u = armaState(1.5, -0.5, 1.2)
    expect(u.stationary).toBe(false)
    expect(u.theory).toBeNull()
    expect(u.invertible).toBe(false)
    expect(armaState(0.6, 0, -1).maOnUnit).toBe(true)
    expect(armaState(1, -0.25, 0).kind).toBe('repeated')
    expect(armaState(0.5, 0.3, 0).kind).toBe('real')
  })
  it('common factor (cancellation)', () => {
    expect(hasCommonFactor(0.8, 0, -0.8)).toBe(true)
    expect(hasCommonFactor(0.8, 0, -0.5)).toBe(false)
    expect(hasCommonFactor(0, 0, 0)).toBe(false)
  })
  it('simulated path: 200 values, clipped when explosive', () => {
    expect(armaPath(1.2, -0.5, 0).x.length).toBe(200)
    expect(armaPath(1.2, -0.5, 0).clipped).toBe(false)
    const e = armaPath(1.5, 0.5, 0)
    expect(e.clipped).toBe(true)
    expect(Math.max(...e.x.map(Math.abs))).toBeLessThanOrEqual(1000)
  })
})

describe('f10-4', () => {
  it('four theoretical ACF patterns', () => {
    expect(ma1AcfBars(0.8)[1]).toBeCloseTo(0.487805, 6)
    expect(ma1AcfBars(0.8)[2]).toBe(0)
    expect(arma11AcfBars(0.8, -0.5).slice(1, 4)).toEqual([expect.closeTo(0.4, 12), expect.closeTo(0.32, 12), expect.closeTo(0.256, 12)])
    const a2 = ar2AcfBars(1.2, -0.5)
    expect(a2[1]).toBeCloseTo(0.8, 12)
    expect(a2[5]).toBeCloseTo(-0.13312, 6)
    expect(a2[6]).toBeCloseTo(-0.135944, 6)
    expect(a2[10]).toBeCloseTo(0.012903, 6)
    expect(a2[9]).toBeLessThan(0)
  })
})

describe('f10-5', () => {
  it('forecasts, MSE and band', () => {
    expect(forecast(1)).toBeCloseTo(2.25, 12)
    expect(forecast(2)).toBeCloseTo(2.2, 12)
    expect(forecast(3)).toBeCloseTo(2.16, 12)
    expect(forecast(4)).toBeCloseTo(2.128, 12)
    expect(mse(1)).toBe(1)
    expect(mse(2)).toBeCloseTo(1.09, 12)
    expect(mse(3)).toBeCloseTo(1.1476, 12)
    expect(halfWidth(1)).toBeCloseTo(1.96, 12)
    expect(halfWidth(2)).toBeCloseTo(2.0463, 4)
    expect(halfWidth(3)).toBeCloseTo(2.0997, 4)
    expect(LIMIT_HALF_WIDTH).toBeCloseTo(2.1913, 4)
    expect(halfWidth(12)).toBeLessThan(LIMIT_HALF_WIDTH)
    expect(F105.history.length).toBe(24)
  })
})
