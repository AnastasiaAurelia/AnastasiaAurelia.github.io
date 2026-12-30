import { describe, expect, it } from 'vitest'
import { CB_BASE, GUIDANCE, QE, TAYLOR_BASE, actual, bankRatios, bestResponse, bestResponseLoss, bestResponseOutput, cbSolutions, contraction, isoLoss, lossAt, phillips, prescribed, reInflation, staircase, taTotals, taylorSummary, yieldCurve } from '../uc18/math-ch15'

describe('UC18 ch15 — f15-1 baseline', () => {
  it('discretion, RE and commitment', () => {
    expect(bestResponse(CB_BASE, 0)).toBe(2)
    expect(bestResponseOutput(CB_BASE, 0)).toBe(102)
    expect(bestResponseLoss(CB_BASE, 0)).toBe(12)
    const s = cbSolutions(CB_BASE)
    expect(s.piRE).toBe(3)
    expect(s.LD).toBe(12)
    expect(s.LC).toBe(18)
    expect(s.LRE).toBe(27)
    expect(lossAt(CB_BASE, 100, 0)).toBe(18)
    expect(lossAt(CB_BASE, 102, 2)).toBe(12)
    expect(lossAt(CB_BASE, 100, 3)).toBe(27)
  })
  it('ellipse half-axes and tangencies', () => {
    const e = isoLoss(CB_BASE, 12)
    expect(Math.max(...e.map((p) => p[0])) - 106).toBeCloseTo(Math.sqrt(24), 9)
    expect(Math.max(...e.map((p) => p[1]))).toBeCloseTo(Math.sqrt(12), 3)
    for (const [y, pi] of isoLoss(CB_BASE, 27)) expect(lossAt(CB_BASE, y, pi)).toBeCloseTo(27, 9)
    expect(phillips(CB_BASE, 0, 102)).toBe(2)
    expect(phillips(CB_BASE, 3, 100)).toBe(3)
    // slope of the ellipse −(y − 106)/(2π) equals 1 at D and at RE
    expect(-(102 - 106) / (2 * 2)).toBe(1)
    expect(-(100 - 106) / (2 * 3)).toBe(1)
  })
})

describe('UC18 ch15 — f15-2 staircase', () => {
  it('landing points and contraction 1/3', () => {
    const s = staircase(CB_BASE, 0, 4)
    expect(s[1]).toBeCloseTo(2, 12)
    expect(s[2]).toBeCloseTo(8 / 3, 12)
    expect(s[3]).toBeCloseTo(26 / 9, 12)
    expect(s[4]).toBeCloseTo(80 / 27, 12)
    expect(contraction(CB_BASE)).toBeCloseTo(1 / 3, 12)
    expect(3 - s[2]).toBeCloseTo((3 - s[1]) / 3, 12)
  })
})

describe('UC18 ch15 — i15-1 reference values', () => {
  it('π^e = 3: expectations confirmed', () => {
    expect(bestResponse(CB_BASE, 3)).toBe(3)
    expect(bestResponseOutput(CB_BASE, 3)).toBe(100)
    expect(bestResponseLoss(CB_BASE, 3)).toBe(27)
  })
  it('a = 8', () => {
    const p = { ...CB_BASE, a: 8 }
    const s = cbSolutions(p)
    expect(s.piRE).toBe(0.75)
    expect(s.LD).toBe(16)
    expect(s.LRE).toBe(20.25)
  })
  it('a = 1, b = 2, K = 5', () => {
    const p = { a: 1, b: 2, K: 5 }
    const s = cbSolutions(p)
    expect(bestResponse(p, 0)).toBe(2)
    expect(bestResponseOutput(p, 0)).toBe(104)
    expect(s.piRE).toBe(10)
    expect(s.LD).toBe(2.5)
    expect(s.LC).toBe(12.5)
    expect(s.LRE).toBe(62.5)
  })
  it('defaults: temptation 6, cost 9; L^D < L^C < L^RE; K = 0 collapses', () => {
    const s = cbSolutions(CB_BASE)
    expect(s.temptation).toBe(6)
    expect(s.cost).toBe(9)
    expect(s.LC - s.LD).toBe(s.temptation)
    expect(s.LRE - s.LC).toBe(s.cost)
    const z = cbSolutions({ ...CB_BASE, K: 0 })
    expect([z.piRE, z.LD, z.LC, z.LRE, z.temptation, z.cost]).toEqual([0, 0, 0, 0, 0, 0])
    expect(reInflation({ a: 0.25, b: 3, K: 10 })).toBe(120)
  })
})

describe('UC18 ch15 — i15-2 Taylor rule', () => {
  it('defaults', () => {
    const s = taylorSummary(TAYLOR_BASE)
    expect(s.neutral).toBe(4)
    expect(s.iP).toBeCloseTo(5, 12)
    expect(s.iA).toBeCloseTo(5, 12)
    expect(s.shortfall).toBe(0)
    expect(s.rP).toBeCloseTo(2, 12)
    expect(s.rMin).toBe(-3)
    expect(s.g0).toBeCloseTo(-11, 12)
    expect(s.principle).toBe('above')
  })
  it('reference values', () => {
    const a = taylorSummary({ ...TAYLOR_BASE, pe: 1, g: -6 })
    expect(a.iP).toBeCloseTo(-0.5, 12)
    expect(a.iA).toBe(0)
    expect(a.shortfall).toBeCloseTo(0.5, 12)
    expect(a.rA).toBeCloseTo(-1, 12)
    const b = taylorSummary({ ...TAYLOR_BASE, pe: 2, g: -10 })
    expect(b.iP).toBeCloseTo(-1, 12)
    expect(b.shortfall).toBeCloseTo(1, 12)
    const c = taylorSummary({ ...TAYLOR_BASE, piStar: 4, pe: 4, g: -10 })
    expect(c.iP).toBeCloseTo(1, 12)
    expect(c.shortfall).toBe(0)
    expect(c.rA).toBeCloseTo(-3, 12)
    const d = taylorSummary({ ...TAYLOR_BASE, pe: 4, g: 2 })
    expect(d.iP).toBeCloseTo(8, 12)
    expect(d.rA).toBeCloseTo(4, 12)
  })
  it('edge cases: delta = 0, gamma, exactly at the floor', () => {
    expect(taylorSummary({ ...TAYLOR_BASE, delta: 0 }).g0).toBeNull()
    expect(taylorSummary({ ...TAYLOR_BASE, delta: 0 }).floor).toBe('never')
    expect(taylorSummary({ ...TAYLOR_BASE, delta: 0, rStar: -1, piStar: 0, gamma: 0, pe: -2 }).floor).toBe('always')
    expect(taylorSummary({ ...TAYLOR_BASE, gamma: 1 }).principle).toBe('equal')
    expect(taylorSummary({ ...TAYLOR_BASE, gamma: 0.5 }).principle).toBe('below')
    expect(taylorSummary({ ...TAYLOR_BASE, rStar: 0, piStar: 0, gamma: 0, delta: 0, pe: 0, g: 0 }).atFloor).toBe(true)
    expect(prescribed(TAYLOR_BASE, -10)).toBeCloseTo(2 + 2 + 1.5 - 5, 12)
    expect(actual(TAYLOR_BASE, -20)).toBe(0)
  })
})

describe('UC18 ch15 — f15-3 T-accounts', () => {
  it('totals and ratios', () => {
    expect(taTotals(QE.centralBefore)).toEqual({ assets: 170, liabilities: 170 })
    expect(taTotals(QE.centralAfter)).toEqual({ assets: 230, liabilities: 230 })
    expect(taTotals(QE.bankBefore)).toEqual({ assets: 200, liabilities: 200 })
    expect(taTotals(QE.bankAfter)).toEqual({ assets: 200, liabilities: 200 })
    expect(bankRatios(QE.bankBefore).equityToAssets).toBe(10)
    expect(bankRatios(QE.bankAfter).equityToAssets).toBe(10)
    expect(bankRatios(QE.bankBefore).equityToRisky).toBeCloseTo(11.1, 1)
    expect(bankRatios(QE.bankAfter).equityToRisky).toBeCloseTo(16.7, 1)
  })
})

describe('UC18 ch15 — f15-4 forward guidance', () => {
  it('yields and changes', () => {
    const b = yieldCurve(GUIDANCE.before)
    const a = yieldCurve(GUIDANCE.after)
    expect(b[0]).toBe(0.25)
    expect(b[1]).toBeCloseTo(0.625, 12)
    expect(b[2]).toBeCloseTo(1.0833, 4)
    expect(a[1]).toBeCloseTo(0.25, 12)
    expect(a[2]).toBeCloseTo(0.8333, 4)
    expect(a[1] - b[1]).toBeCloseTo(-0.375, 12)
    expect(a[2] - b[2]).toBeCloseTo(-0.25, 12)
  })
})
