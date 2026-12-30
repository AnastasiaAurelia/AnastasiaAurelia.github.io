import { describe, expect, it } from 'vitest'
import { BASE_FLOWS, BASE_WSPS, gapForm, naturalEmployment, naturalRate, pricePressure, psWage, shrinkFactor, steadyState, unemploymentPath, us2010Derived, wsWage } from '../uc18/math-ch09'

describe('UC18 ch9 — 2010 US figures', () => {
  it('derived numbers', () => {
    const d = us2010Derived()
    expect(d.unemploymentRate * 100).toBeCloseTo(9.62, 2)
    expect(d.participation * 100).toBeCloseTo(64.68, 2)
    expect(d.employmentPopulation * 100).toBeCloseTo(58.45, 2)
    expect(d.notSurveyed).toBeCloseTo(70.9, 9)
  })
})

describe('UC18 ch9 — flows', () => {
  it('defaults', () => {
    const { s, f } = BASE_FLOWS
    expect(steadyState(s, f) * 100).toBeCloseTo(7.4074, 4)
    expect(shrinkFactor(s, f)).toBeCloseTo(0.73, 12)
    const p = unemploymentPath(BASE_FLOWS)
    expect(p).toHaveLength(25)
    expect(p[3] * 100).toBeCloseTo(6.47, 2)
    expect(p[6] * 100).toBeCloseTo(7.04, 2)
  })
  it('recursion equals the closed form', () => {
    const fl = { s: 0.07, f: 0.4, u0: 0.18 }
    unemploymentPath(fl).forEach((u, t) => expect(u).toBeCloseTo(gapForm(fl, t), 12))
  })
  it('s + f >= 1 stays finite', () => {
    const p = unemploymentPath({ s: 0.1, f: 0.95, u0: 0.2 })
    expect(p.every(Number.isFinite)).toBe(true)
  })
})

describe('UC18 ch9 — WS-PS', () => {
  it('baseline', () => {
    expect(naturalRate(BASE_WSPS)).toBeCloseTo(0.0625, 12)
    expect(psWage(BASE_WSPS)).toBeCloseTo(0.8, 12)
    expect(naturalEmployment(BASE_WSPS)).toBeCloseTo(140.625, 9)
    expect(pricePressure(BASE_WSPS, 0.04)).toBeCloseTo(1.5625, 12)
    expect(pricePressure(BASE_WSPS, 0.1)).toBeCloseTo(0.625, 12)
  })
  it('WS points of f9-2', () => {
    expect(wsWage(0.05, 0.04)).toBeCloseTo(1.25, 12)
    expect(wsWage(0.05, 0.12)).toBeCloseTo(0.41667, 5)
  })
  it('f9-3 panels', () => {
    expect(naturalRate({ ...BASE_WSPS, z: 0.06 })).toBeCloseTo(0.075, 12)
    expect(psWage({ ...BASE_WSPS, z: 0.06 })).toBeCloseTo(0.8, 12)
    // markup panel: the chapter's closed form uses PS = 1/(1+m) (q = 1)
    expect(psWage({ ...BASE_WSPS, m: 0.4 })).toBeCloseTo(0.7143, 4)
    expect(naturalRate({ ...BASE_WSPS, m: 0.4 })).toBeCloseTo(0.07, 12)
    expect((0.7143 / 0.8 - 1) * 100).toBeCloseTo(-10.7, 1)
  })
  it('energy price raises u_n and cuts the wage', () => {
    const p = { ...BASE_WSPS, q: 2 }
    expect(naturalRate(p)).toBeGreaterThan(0.0625)
    expect(psWage(p)).toBeLessThan(0.8)
  })
})
