import { describe, expect, it } from 'vitest'
import { DENMARK, RICARDO_BASE, annuityFactor, debtAt, debtFactor, debtPath, debtSummary, discount, f142, f145, F144, rateForRevenue, revenue, solveRicardo, steadyState } from '../uc18/math-ch14'

describe('UC18 ch14 — f14-1 discounting', () => {
  it('values at i = 30 and the annuity factor', () => {
    expect(discount(0.02, 30)).toBeCloseTo(0.552, 3)
    expect(discount(0.04, 30)).toBeCloseTo(0.308, 3)
    expect(discount(0.08, 30)).toBeCloseTo(0.099, 3)
    expect(discount(0.04, 0)).toBe(1)
    expect(annuityFactor(0.04, 30)).toBeCloseTo(17.29, 2)
    let s = 0
    for (let i = 1; i <= 30; i++) s += discount(0.04, i)
    expect(s).toBeCloseTo(annuityFactor(0.04, 30), 9)
    expect(annuityFactor(0, 30)).toBe(30)
  })
})

describe('UC18 ch14 — f14-2 budget line', () => {
  it('endowment points are on C2 = 1.05 (290 − C1); chosen 148.54', () => {
    const f = f142()
    expect(f.H).toBeCloseTo(290, 9)
    expect(f.intercept2).toBeCloseTo(304.5, 9)
    for (const p of Object.values(f.plans)) expect(p.y).toBeCloseTo(1.05 * (290 - p.x), 9)
    expect(f.plans.A).toMatchObject({ x: 150, y: 147 })
    expect(f.plans.B).toMatchObject({ x: 170, y: 126 })
    expect(f.plans.C).toMatchObject({ x: 130, y: 168 })
    expect(f.chosen).toBeCloseTo(148.54, 2)
    expect(f.save).toBeCloseTo(21.46, 2)
    expect(f.borrow).toBeCloseTo(18.54, 2)
  })
})

describe('UC18 ch14 — i14-1 Ricardian lab', () => {
  it('defaults', () => {
    const s = solveRicardo(RICARDO_BASE)
    expect(s.pdvG).toBeCloseTo(110, 9)
    expect(s.B1).toBe(0)
    expect(s.T2).toBe(63)
    expect(s.pdvTaxes).toBeCloseTo(110, 9)
    expect(s.H).toBeCloseTo(290, 9)
    expect(s.Cstar).toBeCloseTo(148.54, 2)
    expect(s.S1).toBeCloseTo(1.46, 2)
    expect(s.identity).toBeCloseTo(0, 9)
  })
  it('consumption independent of T1 without constraint', () => {
    for (const T1 of [0, 30, 70, 120]) {
      const s = solveRicardo({ ...RICARDO_BASE, T1 })
      expect(s.C1).toBeCloseTo(148.54, 2)
      expect(s.H).toBeCloseTo(290, 9)
      expect(s.identity).toBeCloseTo(0, 9)
    }
  })
  it('constraint binds above T1 = 51.46; T1 = 60 gives C1 = 140, C2 = 157.5', () => {
    expect(solveRicardo({ ...RICARDO_BASE, constraint: true, T1: 51 }).binds).toBe(false)
    expect(solveRicardo({ ...RICARDO_BASE, constraint: true, T1: 52 }).binds).toBe(true)
    const s = solveRicardo({ ...RICARDO_BASE, constraint: true, T1: 60 })
    expect(s.T2).toBeCloseTo(52.5, 9)
    expect(s.Yd2).toBeCloseTo(157.5, 9)
    expect(s.C1).toBe(140)
    expect(s.C2).toBeCloseTo(157.5, 9)
    expect(s.S1).toBe(0)
  })
  it('short horizon: T2 = G2, T3 = (1 + r)^2 B1', () => {
    const s = solveRicardo({ ...RICARDO_BASE, short: true, T1: 30 })
    expect(s.B1).toBe(20)
    expect(s.T2).toBe(63)
    expect(s.T3).toBeCloseTo(1.05 ** 2 * 20, 9)
    expect(s.H).toBeCloseTo(170 + 147 / 1.05, 9)
    expect(s.pdvTaxes).toBeCloseTo(30 + 63 / 1.05, 9)
  })
  it('r = 0 uses the formulas directly; negative B1 allowed; infeasible plans flagged', () => {
    const z = solveRicardo({ ...RICARDO_BASE, r: 0 })
    expect(z.H).toBe(297)
    expect(z.Cstar).toBe(148.5)
    expect(solveRicardo({ ...RICARDO_BASE, T1: 100 }).B1).toBe(-50)
    expect(solveRicardo({ ...RICARDO_BASE, Y1: 100, Y2: 100, T1: 120, G1: 100, G2: 100 }).infeasible).toBe('wealth')
    expect(solveRicardo({ ...RICARDO_BASE, constraint: true, Y2: 100, G1: 0, G2: 100, T1: 0, r: 20 }).infeasible).toBeNull()
  })
})

describe('UC18 ch14 — f14-3 data', () => {
  it('eight categories as printed', () => {
    expect(DENMARK).toHaveLength(8)
    expect(DENMARK.find((d) => d.label === 'I')).toMatchObject({ a: -2.9, b: 12.7 })
  })
})

describe('UC18 ch14 — f14-4, i14-2 debt dynamics', () => {
  it('steady states and 60-year values', () => {
    const l = F144.left
    const aL = debtFactor(l.r, l.g, true)
    expect(aL).toBeCloseTo(0.96226, 5)
    const bL = steadyState(aL, l.d)!
    expect(bL).toBeCloseTo(0.795, 3)
    expect(debtAt(0.3, bL, aL, 60)).toBeCloseTo(0.746, 3)
    expect(debtAt(1.5, bL, aL, 60)).toBeCloseTo(0.865, 3)
    const r = F144.right
    const aR = debtFactor(r.r, r.g, true)
    expect(aR).toBeCloseTo(1.03922, 5)
    const bR = steadyState(aR, r.d)!
    expect(bR).toBeCloseTo(0.765, 3)
    expect(debtAt(0.83, bR, aR, 60)).toBeCloseTo(1.4185, 4)
    expect(debtAt(0.7, bR, aR, 60)).toBeCloseTo(0.1115, 4) // spec prints 0.112 (rounded b*)
    expect(debtPath(0.3, l.d, aL, 60)[60]).toBeCloseTo(debtAt(0.3, bL, aL, 60), 9)
  })
  it('simulator defaults', () => {
    const s = debtSummary(80, 3, 3, 2, 10, true)
    expect(s.a).toBeCloseTo(1.0098, 5)
    expect(s.bN).toBeCloseTo(119.6, 1)
    expect(s.bN - 80).toBeCloseTo(39.6, 1)
    expect(s.bStar).toBeCloseTo(-306, 0)
    expect(s.verdict).toBe('runaway')
    expect(s.dStab).toBeCloseTo(-0.78, 2)
  })
  it('exercise check values', () => {
    expect(debtSummary(40, 4, 3, 3, 10, true).bN).toBeCloseTo(80, 6)
    expect(debtSummary(40, 4, 5, 3, 10, true).bN).toBeCloseTo(92.2, 1)
    expect(debtSummary(40, 4, 3, 1, 10, true).bN).toBeCloseTo(92.4, 1)
    expect(debtSummary(40, 1, 3, 3, 10, true).bN).toBeCloseTo(50, 6)
    expect(debtSummary(40, 4, 3, 3, 10, true).verdict).toBe('unit')
  })
  it('verdicts, approximate mode and explosion', () => {
    expect(debtSummary(80, 3, 2, 3, 10, true).verdict).toBe('stable')
    expect(debtSummary(80, -3, 6, 2, 10, true).verdict).toBe('tipping')
    expect(debtFactor(0.03, 0.02, false)).toBeCloseTo(1.01, 12)
    expect(debtSummary(250, 10, 15, -5, 60, true).explodesAt).not.toBeNull()
    expect(debtSummary(80, 3, 3, 2, 10, true).explodesAt).toBeNull()
  })
})

describe('UC18 ch14 — f14-5 tax smoothing', () => {
  it('numbers', () => {
    const f = f145()
    expect(f.t1).toBeCloseTo(0.3814, 4)
    expect(f.t2).toBeCloseTo(0.1641, 4)
    expect(f.L1).toBeCloseTo(21.35, 2)
    expect(f.L2).toBeCloseTo(8.57, 2)
    expect(f.chordMid).toBeCloseTo(10.68, 2)
    expect(f.gap).toBeCloseTo(2.11, 2)
    expect(f.saving).toBeCloseTo(4.21, 2)
    expect(f.maxR).toBeCloseTo(38.49, 2)
    expect(f.maxLoss).toBeCloseTo(42.26, 2)
    expect(revenue(f.t1)).toBeCloseTo(30, 9)
    expect(rateForRevenue(50)).toBeNull()
  })
})
