import { describe, expect, it } from 'vitest'
import { F81_EPS, ar1Series, coverageText, exampleOls, iterationPath, lag1Autocorr, rhoGrid, ratioVerdict, sideRuns, slopeError, durbinWatson } from '../uc19/math-ch08'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC19 ch8 f8-1', () => {
  const u = ar1Series(F81_EPS, 0.8)
  it('AR(1) values and autocorrelations', () => {
    expect(F81_EPS).toHaveLength(30)
    ;[0.8, 1.74, 1.39, -0.19, 0.65, 0.92].forEach((v, i) => close(u[i], v, 0.006))
    close(u[29], 1.39, 0.006)
    close(lag1Autocorr(F81_EPS), 0.024, 5e-4)
    close(lag1Autocorr(u), 0.745, 1e-3)
  })
  it('runs of five or more on one side of zero', () => {
    expect(sideRuns(u)).toEqual([
      { from: 5, to: 11, sign: 1 },
      { from: 12, to: 17, sign: -1 },
      { from: 18, to: 30, sign: 1 },
    ])
  })
})

describe('UC19 ch8 i8-1 exact slope SD', () => {
  it('defaults: trend, n = 30, rho = 0.7', () => {
    const s = slopeError(30, 0.7, 'trend')
    close(s.trueSd, 0.0603, 5e-5)
    close(s.reportedSe, 0.0254, 5e-5)
    close(s.ratio, 2.37, 5e-3)
    expect(coverageText(s.coverage)).toBe('59.1%')
    expect(ratioVerdict(s.ratio)).toBe('small')
  })
  it('alternating design reverses the direction', () => {
    const s = slopeError(30, 0.7, 'alternating')
    close(s.trueSd, 0.1122, 5e-5)
    close(s.reportedSe, 0.2399, 5e-5)
    close(s.ratio, 0.47, 5e-3)
    expect(coverageText(s.coverage)).toBe('>99.9%')
    expect(ratioVerdict(s.ratio)).toBe('large')
  })
  it('rho = 0: ratio 1 and 95 % coverage for both designs', () => {
    for (const d of ['trend', 'alternating'] as const) {
      const s = slopeError(30, 0, d)
      close(s.ratio, 1, 1e-9)
      expect(coverageText(s.coverage)).toBe('95.0%')
    }
  })
  it('finite across the whole grid and sample sizes', () => {
    for (const n of [10, 11, 200]) for (const d of ['trend', 'alternating'] as const) for (const r of rhoGrid()) expect(Number.isFinite(slopeError(n, r, d).coverage)).toBe(true)
  })
})

describe('UC19 ch8 i8-2 / f8-3 fifteen-observation example', () => {
  it('OLS, rho_0 and Durbin–Watson', () => {
    const o = exampleOls()
    close(o.alpha, 1.2523, 5e-5)
    close(o.beta, 0.7172, 5e-5)
    close(o.se, 0.0595, 5e-5)
    close(o.rho, 0.5629, 5e-5)
    close(o.dw, 0.748, 5e-4)
    close(durbinWatson(o.resid), o.dw, 1e-12)
    close(2 * (1 - o.rho), 0.874, 5e-4)
  })
  it('Cochrane–Orcutt round 1 and convergence', () => {
    const p = iterationPath('co')
    const r1 = p.rounds[1]
    close(r1.alpha, 3.3841, 5e-4)
    close(r1.beta, 0.6013, 5e-5)
    close(r1.se, 0.0938, 5e-5)
    close(r1.rhoNew, 0.5534, 5e-5)
    const last = p.rounds[p.converged as number]
    close(last.rhoNew, 0.5521, 1e-4)
    close(last.alpha, 3.355, 1e-3)
    close(last.beta, 0.6026, 1e-4)
    close(last.se, 0.0926, 1e-4)
  })
  it('Prais–Winsten round 1 and convergence', () => {
    const p = iterationPath('pw')
    const r1 = p.rounds[1]
    close(r1.alpha, 1.0822, 5e-4)
    close(r1.beta, 0.7187, 5e-5)
    close(r1.se, 0.0776, 5e-5)
    close(r1.rhoNew, 0.5922, 5e-5)
    const last = p.rounds[p.converged as number]
    close(last.rhoNew, 0.5967, 1e-4)
    close(last.alpha, 1.0772, 1e-3)
    close(last.beta, 0.7179, 1e-4)
    close(last.se, 0.0797, 1e-4)
    expect(p.invalidAt).toBeNull()
  })
})
