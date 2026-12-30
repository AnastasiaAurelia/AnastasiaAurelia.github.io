import { describe, expect, it } from 'vitest'
import { BASE_DIS, BASE_HOLD, PANEL_A, PANEL_B, SCENARIOS, correlation, cycleSeries, disinflation, exactZero, exactSurprise, flooredPhillips, holdClosedForm, holdLimit, holdPath, linearSurprise, linearZero, longRunSlope, phillips, pushOf, signedBands } from '../uc18/math-ch11'

describe('UC18 ch11 — f11-1 exact vs linear surprise', () => {
  const { m, z, alpha } = PANEL_A
  it('panel A endpoints', () => {
    expect(linearSurprise(0, m, z, alpha) * 100).toBeCloseTo(2.5, 9)
    expect(linearSurprise(0.1, m, z, alpha) * 100).toBeCloseTo(-2.5, 9)
    expect(exactSurprise(0, 0.02, m, z, alpha) * 100).toBeCloseTo(2.5653, 4)
    expect(exactSurprise(0.1, 0.02, m, z, alpha) * 100).toBeCloseTo(-2.5857, 4)
    expect(exactSurprise(0, 0.5, m, z, alpha) * 100).toBeCloseTo(3.7725, 4)
    expect(exactSurprise(0.1, 0.5, m, z, alpha) * 100).toBeCloseTo(-3.8025, 4)
  })
  it('panel A marked point at 4%', () => {
    expect(linearSurprise(0.04, m, z, alpha) * 100).toBeCloseTo(0.5, 9)
    expect(exactSurprise(0.04, 0.02, m, z, alpha) * 100).toBeCloseTo(0.5049, 4)
    expect(exactSurprise(0.04, 0.5, m, z, alpha) * 100).toBeCloseTo(0.7425, 4)
  })
  it('zero crossings', () => {
    expect(exactZero(m, z, alpha) * 100).toBeCloseTo(4.9802, 4)
    expect(linearZero(m, z, alpha)).toBeCloseTo(0.05, 12)
    expect(exactSurprise(exactZero(m, z, alpha), 0.5, m, z, alpha)).toBeCloseTo(0, 12)
  })
  it('panel B', () => {
    const b = PANEL_B
    expect(linearSurprise(0, b.m, b.z, b.alpha) * 100).toBeCloseTo(40, 9)
    expect(linearSurprise(0.1, b.m, b.z, b.alpha) * 100).toBeCloseTo(-40, 9)
    expect(exactSurprise(0, 0.02, b.m, b.z, b.alpha) * 100).toBeCloseTo(44.625, 9)
    expect(exactSurprise(0.1, 0.02, b.m, b.z, b.alpha) * 100).toBeCloseTo(-57.375, 9)
    expect(linearZero(b.m, b.z, b.alpha) * 100).toBeCloseTo(5, 9)
    expect(exactZero(b.m, b.z, b.alpha) * 100).toBeCloseTo(4.375, 9)
    expect(linearSurprise(0.04, b.m, b.z, b.alpha) * 100).toBeCloseTo(8, 9)
    expect(exactSurprise(0.04, 0.03, b.m, b.z, b.alpha) * 100).toBeCloseTo(3.8625, 9)
  })
})

describe('UC18 ch11 — f11-2 lines', () => {
  it('A, B, C', () => {
    expect(phillips(0, 0.5, 5, 0) - 0).toBeCloseTo(2.5, 12)
    expect(phillips(0, 0.5, 5, 10)).toBeCloseTo(-2.5, 12)
    expect(phillips(0, 0.5, 4, 10)).toBeCloseTo(-3, 12)
    expect(phillips(2, 0.5, 5, 0)).toBeCloseTo(4.5, 12)
    expect(phillips(2, 0.5, 5, 10)).toBeCloseTo(-0.5, 12)
  })
})

describe('UC18 ch11 — i11-1 hold path', () => {
  it('default θ = 1: π_10 = π_20 = 10, push 1', () => {
    const i = BASE_HOLD
    const p = holdPath(i)
    expect(pushOf(i)).toBeCloseTo(1, 12)
    expect(p.pi[10]).toBeCloseTo(10, 12)
    expect(p.pi[20]).toBeCloseTo(10, 12)
    expect(holdLimit(i)).toBeNull()
    expect(longRunSlope(i)).toBeNull()
  })
  it('θ = 0.5 and 0.9 reference values', () => {
    const a = { ...BASE_HOLD, theta: 0.5 }
    expect(holdPath(a).pi[10]).toBeCloseTo(1.998, 3)
    expect(holdLimit(a)).toBeCloseTo(2, 12)
    expect(longRunSlope(a)).toBeCloseTo(-1, 12)
    const b = { ...BASE_HOLD, theta: 0.9 }
    expect(holdPath(b).pi[10]).toBeCloseTo(6.513, 3)
    expect(holdLimit(b)).toBeCloseTo(10, 9)
  })
  it('recursion equals the closed form during the hold', () => {
    for (const theta of [0, 0.3, 0.9, 1]) {
      const i = { ...BASE_HOLD, theta, pi0: 2 }
      const p = holdPath(i)
      for (let t = 0; t <= i.H; t++) expect(p.pi[t]).toBeCloseTo(holdClosedForm(i, t), 9)
    }
  })
  it('θ = 0: points lie on the Phillips line', () => {
    const i = { ...BASE_HOLD, theta: 0 }
    const p = holdPath(i)
    for (let t = 1; t <= 20; t++) expect(p.pi[t]).toBeCloseTo(-i.alpha * (p.u[t] - i.un), 12)
  })
  it('edge cases stay finite', () => {
    expect(holdPath({ ...BASE_HOLD, H: 0, theta: 0.5, pi0: 4 }).pi[3]).toBeCloseTo(0.5, 12)
    const flat = holdPath({ ...BASE_HOLD, ubar: 5 })
    expect(pushOf({ ...BASE_HOLD, ubar: 5 })).toBe(0)
    expect(flat.pi.every((x) => x === 0)).toBe(true)
    expect(pushOf({ ...BASE_HOLD, ubar: 7 })).toBeLessThan(0)
    expect(holdPath({ ...BASE_HOLD, alpha: 1.5, ubar: 1, un: 10 }).pi.every(Number.isFinite)).toBe(true)
  })
})

describe('UC18 ch11 — f11-3 synthetic cycle', () => {
  const s = cycleSeries()
  it('panel A is exactly linear', () => {
    expect(correlation(s.u, s.piA)).toBeCloseTo(-1, 12)
  })
  it('panel B: period 8, range, correlation −0.383', () => {
    s.piB.slice(8).forEach((v, k) => expect(v).toBeCloseTo(s.piB[k], 12))
    expect(Math.max(...s.piB) * 100).toBeCloseTo(2, 9)
    expect(Math.min(...s.piB) * 100).toBeCloseTo(-0.4142, 3)
    expect(correlation(s.u, s.piB)).toBeCloseTo(-0.383, 3)
  })
  it('panel C: Δπ against u is exactly linear and equals the π differences', () => {
    expect(correlation(s.u, s.dPi)).toBeCloseTo(-1, 12)
    for (let t = 1; t < s.piB.length; t++) expect(s.piB[t] - s.piB[t - 1]).toBeCloseTo(s.dPi[t], 12)
    expect(s.piB[0] - 0.02).toBeCloseTo(s.dPi[0], 12)
  })
})

describe('UC18 ch11 — i11-2 disinflation', () => {
  it('default scenario (unannounced stop)', () => {
    const r = disinflation(BASE_DIS)
    expect(r.piE1).toBeCloseTo(10, 12)
    expect(r.pi[1]).toBeCloseTo(8, 12)
    expect(r.u[1]).toBeCloseTo(9, 12)
    expect(r.cost).toBeCloseTo(9.92, 2)
    expect(r.predicted).toBeCloseTo(r.cost, 9)
    expect(r.longRun).toBeCloseTo(10, 12)
    expect(r.outOfRange).toBe(false)
    expect(r.notReached).toBe(false)
  })
  it('scenario (iii) costs nothing', () => {
    const [, , iii] = SCENARIOS
    const r = disinflation({ ...BASE_DIS, ...iii })
    expect(r.pi[1]).toBeCloseTo(0, 12)
    expect(r.u[1]).toBeCloseTo(7, 12)
    expect(r.cost).toBeCloseTo(0, 9)
  })
  it('scenario (iv): boom then return to 10%', () => {
    const [, , , iv] = SCENARIOS
    const r = disinflation({ ...BASE_DIS, ...iv })
    expect(r.pi[1]).toBeCloseTo(2, 12)
    expect(r.u[1]).toBeCloseTo(5, 12)
    expect(r.pi[2]).toBeCloseTo(5.2, 12)
    expect(r.u[2]).toBeCloseTo(3.8, 12)
    expect(r.pi[3]).toBeCloseTo(8.72, 2)
    expect(Math.min(...r.u)).toBeGreaterThan(3.4 - 1e-9)
    expect(Math.max(...r.u)).toBeLessThan(10.6)
  })
  it('c = 0.5 halves the long-run bill', () => {
    const r = disinflation({ ...BASE_DIS, c: 0.5 })
    expect(r.piE1).toBeCloseTo(5, 12)
    expect(r.longRun).toBeCloseTo(5, 12)
  })
  it('Theorem 11.5 holds for arbitrary inputs', () => {
    for (const alpha of [0.2, 0.7, 1.5])
      for (const beta of [0.1, 0.35, 0.6])
        for (const c of [0, 0.5, 1]) {
          const r = disinflation({ gAnn: 3, c, gAct: 5, alpha, beta })
          expect(r.cost).toBeCloseTo(r.predicted, 6)
          expect(Number.isFinite(r.cost)).toBe(true)
        }
  })
})

describe('UC18 ch11 — f11-4 floor', () => {
  it('kinks at 9% and at u_n', () => {
    expect(flooredPhillips(2, 0.5, 5, 2)).toBeCloseTo(3.5, 12)
    expect(flooredPhillips(2, 0.5, 5, 9)).toBeCloseTo(0, 12)
    expect(flooredPhillips(2, 0.5, 5, 12)).toBe(0)
    expect(flooredPhillips(0, 0.5, 5, 2)).toBeCloseTo(1.5, 12)
    expect(flooredPhillips(0, 0.5, 5, 12)).toBe(0)
    expect(phillips(2, 0.5, 5, 12)).toBeCloseTo(-1.5, 12)
    expect(phillips(0, 0.5, 5, 12)).toBeCloseTo(-3.5, 12)
  })
})

describe('UC18 — signedBands', () => {
  it('splits at the crossing', () => {
    const { above, below } = signedBands([[0, 1], [2, -1]], 0)
    expect(above).toHaveLength(1)
    expect(below).toHaveLength(1)
    expect(above[0].some(([x, y]) => x === 1 && y === 0)).toBe(true)
  })
  it('all one side → one polygon', () => {
    const { above, below } = signedBands([[0, 1], [1, 2], [2, 1]], 0)
    expect(above).toHaveLength(1)
    expect(below).toHaveLength(0)
  })
})
