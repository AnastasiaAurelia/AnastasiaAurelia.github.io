import { describe, expect, it } from 'vitest'
import {
  FISHER_DEFAULTS,
  MAX_SUM_POINT,
  U_ENDOWMENT,
  U_EQUILIBRIUM,
  U_MAX_SUM,
  aCurve,
  bCurve,
  boxCosts,
  boxDemands,
  boxStatus,
  clampBoxPoint,
  contractY,
  dominatingRegion,
  f34Budget,
  f34Curve,
  fisher,
  frontierPoint,
  lensPolygon,
  LENS_CORNER,
  markets,
  muA,
  muB,
  realRateCurve,
  sumUtility,
  utilitiesAt,
} from '../uc12/math-ch03'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch3 — f3-1 quasi-linear', () => {
  it('equilibrium at x^A = 77, price 23, S = 10921', () => {
    close(muA(77), 23, 1e-12)
    close(muB(77), 23, 1e-12)
    close(sumUtility(77), 10921, 1e-9)
    close(sumUtility(0), 4992, 1e-9)
    close(sumUtility(84), 10872, 1e-9)
    // maximum on a fine grid
    let best = 0
    for (let x = 0; x <= 84; x += 0.5) if (sumUtility(x) > sumUtility(best)) best = x
    expect(best).toBe(77)
  })
  it('MU_B endpoints', () => {
    close(muB(44), -10, 1e-12)
    close(muB(84), 30, 1e-12)
    close(muA(84), 16, 1e-12)
  })
  it('S slope equals the gap of marginal utilities', () => {
    const h = 1e-6
    for (const x of [10, 40, 77, 80]) close((sumUtility(x + h) - sumUtility(x - h)) / (2 * h), muA(x) - muB(x), 1e-3)
  })
})

describe('UC12 ch3 — f3-2 frontier', () => {
  it('sample values from the spec', () => {
    const s: [number, number, number][] = [
      [0.6, -0.5949, 0.8985],
      [1.0, -0.0719, 0.7324],
      [1.5, 0.3497, 0.4662],
      [2.0, 0.6546, 0.0838],
      [2.5, 0.8963, -0.5847],
    ]
    for (const [x, a, b] of s) {
      const [wa, wb] = frontierPoint(x)
      close(wa, a)
      close(wb, b)
    }
  })
  it('E, Q, M', () => {
    close(U_ENDOWMENT[0], 0.5199)
    close(U_ENDOWMENT[1], 0.231)
    close(U_EQUILIBRIUM[0], 0.5422)
    close(U_EQUILIBRIUM[1], 0.2567)
    close(U_MAX_SUM[0], 0.4098)
    close(U_MAX_SUM[1], 0.4096)
    close(MAX_SUM_POINT[0], 27 / 17, 1e-12)
    close(MAX_SUM_POINT[1], 9 / 7, 1e-12)
    close(U_EQUILIBRIUM[0] + U_EQUILIBRIUM[1], 0.7989)
    close(U_MAX_SUM[0] + U_MAX_SUM[1], 0.8194)
  })
  it('Q lies on the frontier (x = 1.8)', () => {
    const [wa, wb] = frontierPoint(1.8)
    close(wa, U_EQUILIBRIUM[0], 1e-9)
    close(wb, U_EQUILIBRIUM[1], 1e-9)
  })
  it('M maximises the sum on the contract curve', () => {
    let best = 0.6
    let bs = -Infinity
    for (let x = 0.6; x <= 2.5; x += 0.001) {
      const [a, b] = frontierPoint(x)
      if (a + b > bs) {
        bs = a + b
        best = x
      }
    }
    close(best, 27 / 17, 2e-3)
  })
  it('dominating region sits inside the north-east quarter-plane and below the frontier', () => {
    const poly = dominatingRegion()
    for (const [a, b] of poly) {
      expect(a).toBeGreaterThanOrEqual(U_ENDOWMENT[0] - 1e-9)
      expect(b).toBeGreaterThanOrEqual(U_ENDOWMENT[1] - 1e-9)
    }
    expect(poly[0]).toEqual(U_ENDOWMENT)
  })
})

describe('UC12 ch3 — f3-3 / i3-1 Edgeworth box', () => {
  it('curves pass through E and Q', () => {
    close(aCurve(8)(2), 1, 1e-12)
    close(aCurve(8.748)(1.8), 1.5, 1e-12)
    close(bCurve(2)(2), 1, 1e-12)
    close(bCurve(2.16)(1.8), 1.5, 1e-12)
  })
  it('budget line y = 6 − 2.5x passes through E and Q; contract curve through Q and E-origin', () => {
    close(6 - 2.5 * 2, 1, 1e-12)
    close(6 - 2.5 * 1.8, 1.5, 1e-12)
    close(contractY(1.8), 1.5, 1e-12)
    close(contractY(0), 0, 1e-12)
    close(contractY(3), 3, 1e-12)
  })
  it('lens corner near (1.59, 1.99) and polygon within its bounds', () => {
    close(LENS_CORNER[0], 1.59, 0.01)
    close(LENS_CORNER[1], 1.99, 0.01)
    for (const [x, y] of lensPolygon()) {
      expect(x).toBeGreaterThanOrEqual(LENS_CORNER[0] - 1e-9)
      expect(x).toBeLessThanOrEqual(2 + 1e-9)
      expect(y).toBeGreaterThanOrEqual(1 - 1e-9)
      expect(y).toBeLessThanOrEqual(LENS_CORNER[1] + 1e-9)
    }
  })
  it('demands at the equilibrium price coincide', () => {
    const d = boxDemands(2.5)
    close(d.xA, 1.8, 1e-12)
    close(d.yA, 1.5, 1e-12)
    close(d.xB, 1.2, 1e-12)
    close(d.yB, 1.5, 1e-12)
    close(d.bBox[0], 1.8, 1e-12)
    close(d.bBox[1], 1.5, 1e-12)
    close(d.zx, 0, 1e-12)
    expect(markets(d.zx)).toBe('markets clear')
  })
  it('price 2: A wants 1.875, B wants 1.333, z = 0.208', () => {
    const d = boxDemands(2)
    close(d.xA, 1.875, 1e-3)
    close(d.xB, 1.333, 1e-3)
    close(d.zx, 0.2083, 1e-3)
    expect(markets(d.zx)).toBe('X too cheap')
    expect(markets(boxDemands(3).zx)).toBe('X too expensive')
  })
  it('excess demand identity z = x_A + x_B − 3', () => {
    for (const p of [0.5, 1, 2.5, 4, 6]) {
      const d = boxDemands(p)
      close(d.zx, d.xA + d.xB - 3, 1e-9)
    }
  })
  it('default dragged point (1.5, 2)', () => {
    const [wa, wb] = utilitiesAt(1.5, 2)
    close(wa, 0.4774)
    close(wb, 0.2703)
    const c = boxCosts(2.5, 1.5, 2)
    close(c.costA, 5.75, 1e-9)
    close(c.wealthA, 6, 1e-9)
    close(c.costB, 4.75, 1e-9)
    close(c.wealthB, 4.5, 1e-9)
    expect(boxStatus(1.5, 2)).toBe('Better than equilibrium for B only')
  })
  it('statuses', () => {
    expect(boxStatus(1.8, 1.5)).toBe('At the equilibrium')
    expect(boxStatus(1.8, 1.45)).not.toBe('Pareto dominates the equilibrium')
    expect(boxStatus(1.7, 1.8)).toBe('Dominates the endowment, but not the equilibrium')
    expect(boxStatus(2.9, 0.1)).toBe('Worse than equilibrium for both')
    expect(boxStatus(2.8, 1.5)).toBe('Better than equilibrium for A only')
  })
  it('no allocation in a fine grid Pareto dominates Q', () => {
    for (let x = 0.01; x < 3; x += 0.03) {
      for (let y = 0.01; y < 3; y += 0.03) {
        expect(boxStatus(x, y)).not.toBe('Pareto dominates the equilibrium')
      }
    }
  })
  it('clamps points to [0.01, 2.99]', () => {
    expect(clampBoxPoint([3.2, 0])).toEqual({ point: [2.99, 0.01], clamped: true })
    expect(clampBoxPoint([1.5, 2])).toEqual({ point: [1.5, 2], clamped: false })
  })
})

describe('UC12 ch3 — f3-4 Fisher reduction', () => {
  it('choice is on the budget line and on the chosen indifference curve', () => {
    close(f34Budget(4 / 3), 2, 1e-12)
    close(f34Curve(32 / 9)(4 / 3), 2, 1e-12)
    close(f34Curve(3)(1), 3, 1e-12)
    close(f34Budget(1), 3, 1e-12)
  })
})

describe('UC12 ch3 — i3-2 Fisher calculator', () => {
  const r = fisher(FISHER_DEFAULTS)
  it('defaults', () => {
    expect(r.problem).toBeNull()
    expect(r.ehatA).toEqual([1, 3])
    expect(r.ehatB).toEqual([1, 1])
    close(r.P2!, 1 / 3, 1e-12)
    close(r.oneR!, 3, 1e-12)
    close(r.r!, 2, 1e-12)
    close(r.piAlpha!, 1 / 3, 1e-12)
    close(r.piBeta!, 2 / 3, 1e-12)
    const [a1, a2, b1, b2] = r.cons!
    close(a1, 4 / 3, 1e-12)
    close(a2, 2, 1e-12)
    close(b1, 2 / 3, 1e-12)
    close(b2, 2, 1e-12)
    expect([r.borrowA, r.borrowB]).toEqual(['borrows', 'lends'])
    close(r.bond!, 1 / 3, 1e-12)
    close(r.nominal!, 2, 1e-12)
    close(r.clearing!.date1[0], r.clearing!.date1[1], 1e-12)
    close(r.clearing!.date1[0], 2, 1e-12)
    close(r.clearing!.date2[0], 4, 1e-12)
  })
  it('inflation moves only the nominal quantities', () => {
    const h = fisher({ ...FISHER_DEFAULTS, q: 1.5 })
    close(h.P2!, r.P2!, 1e-12)
    close(h.r!, r.r!, 1e-12)
    close(h.bond!, (1 / 3) / 1.5, 1e-12)
    close((1 + h.nominal!) / 1.5, h.oneR!, 1e-12)
  })
  it('markets clear for random parameters', () => {
    for (let i = 0; i < 100; i++) {
      const p = { ...FISHER_DEFAULTS, deltaA: 0.1 + 0.05 * (i % 39), deltaB: 0.1 + 0.05 * ((i * 7) % 39), eA1: (i % 7) * 0.5, eB2: (i % 5) * 0.5, Dalpha: 0.5 + (i % 4) * 0.5, sAlpha: (i % 21) / 20 }
      const f = fisher(p)
      if (f.problem) continue
      close(f.clearing!.date1[0], f.clearing!.date1[1], 1e-9)
      close(f.clearing!.date2[0], f.clearing!.date2[1], 1e-9)
    }
  })
  it('edge cases', () => {
    expect(fisher({ ...FISHER_DEFAULTS, Dalpha: 0, Dbeta: 0 }).problem).toBe('no-asset')
    const na = fisher({ ...FISHER_DEFAULTS, Dalpha: 0, Dbeta: 0 })
    expect(na.P2).toBeNull()
    expect(na.cons).toEqual([1, 1, 1, 0])
    // nobody has apples today (trees pay only at date 2)
    expect(fisher({ ...FISHER_DEFAULTS, eA1: 0, eB1: 0 }).problem).toBe('no-today')
    // nobody has apples next year (no endowment and no dividends)
    expect(fisher({ ...FISHER_DEFAULTS, eA2: 0, eB2: 0, Dalpha: 0, Dbeta: 0 }).problem).toBe('no-future')
    expect(fisher({ ...FISHER_DEFAULTS, eA1: 0, eA2: 0, sAlpha: 0, sBeta: 0 })).toMatchObject({ problem: 'nothing', agent: 'A', P2: null })
    expect(fisher({ ...FISHER_DEFAULTS, eA1: 0, eB1: 0, eA2: 1, sAlpha: 1, sBeta: 1, Dalpha: 1, Dbeta: 1 }).problem).toBe('no-today')
    expect(fisher({ ...FISHER_DEFAULTS, Dbeta: 0 }).piBeta).toBe(0)
  })
  it('real-rate curve is finite for the defaults and decreasing in δ_A', () => {
    const c = realRateCurve(FISHER_DEFAULTS)
    c.forEach(([, v]) => expect(Number.isFinite(v)).toBe(true))
    expect(c[0][0]).toBeCloseTo(0.1)
    expect(c.at(-1)![0]).toBeCloseTo(2)
    // more patient A (larger δ) → smaller a_A → lower real rate
    expect(c.at(-1)![1]).toBeLessThan(c[0][1])
  })
})
