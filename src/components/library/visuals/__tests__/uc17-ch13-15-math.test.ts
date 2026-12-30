import { describe, expect, it } from 'vitest'
import * as m13 from '../uc17/math-ch13'
import * as m14 from '../uc17/math-ch14'
import * as m15 from '../uc17/math-ch15'

const r2 = (v: number) => Number(v.toFixed(2))
const r4 = (v: number) => Number(v.toFixed(4))

describe('UC17 ch13 — oligopoly', () => {
  it('i13-1 defaults: guess panel, Cournot, cartel, Stackelberg', () => {
    const g = m13.guessPanel(130, 10, 50)
    expect([r2(g.r), r2(g.P), r2(g.profit)]).toEqual([35, 45, 1225])
    const e = m13.cournot(130, 10, 10)
    expect([e.kind, r2(e.qA), r2(e.qB), r2(e.P), r2(e.piA), r2(e.piB), r2(e.Q)]).toEqual(['interior', 40, 40, 50, 1600, 1600, 80])
    expect(Number((e.share * 100).toFixed(1))).toBe(66.7)
    const c = m13.cartel(130, 10, 10)
    expect([c.Qm, c.Pm, c.joint, c.each, c.equalCost]).toEqual([60, 70, 3600, 1800, true])
    const s = m13.stackelberg(130, 10, 10)
    expect([s.shown, s.qA, s.qB, s.P, s.piA, s.piB]).toEqual([true, 60, 30, 40, 1800, 900])
  })
  it('raising c_B to 25 gives 45, 30, P = 55, profits 2025 and 900', () => {
    const e = m13.cournot(130, 10, 25)
    expect([e.qA, e.qB, e.P, e.piA, e.piB]).toEqual([45, 30, 55, 2025, 900])
  })
  it('corner and no-production cases', () => {
    const b = m13.cournot(130, 10, 70)
    expect(b.kind).toBe('cornerBeta')
    expect([b.qA, b.qB, b.P, b.piA]).toEqual([60, 0, 70, 3600])
    const a = m13.cournot(130, 80, 10)
    expect(a.kind).toBe('cornerAlpha')
    expect(a.qA).toBe(0)
    expect(m13.cournot(130, 130, 140).kind).toBe('none')
    expect(m13.cournot(130, 140, 100).kind).toBe('cornerAlpha')
  })
  it('best response never negative; zero when g >= a - c_A', () => {
    expect(m13.bestResponse(130, 10, 120)).toBe(0)
    expect(m13.bestResponse(130, 10, 200)).toBe(0)
    expect(m13.guessPanel(130, 10, 120).zero).toBe(true)
    expect(m13.guessPanel(130, 10, 119).zero).toBe(false)
  })
  it('cartel with unequal costs: all output from the low-cost firm', () => {
    const c = m13.cartel(130, 10, 25)
    expect([c.equalCost, c.Qm, c.Pm, c.joint]).toEqual([false, 60, 70, 3600])
    expect(m13.cartel(130, 40, 25).Qm).toBe(52.5)
    expect(m13.cartel(130, 130, 140).none).toBe(true)
  })
  it('Stackelberg hidden when a follower quantity is not positive', () => {
    expect(m13.stackelberg(130, 10, 70).shown).toBe(false)
    expect(m13.stackelberg(130, 80, 10).shown).toBe(false)
  })
  it('adjustment path is the chapter zig-zag from Beta responding to 60', () => {
    const path = m13.adjustmentPath(130, 10, 10, 0, 0)
    expect(path[0]).toEqual([60, 0])
    const p = m13.adjustmentPath(130, 10, 10, 0, 5)
    expect(p).toEqual(m13.F133.path)
    const long = m13.adjustmentPath(130, 10, 10, 50, 40)
    const last = long[long.length - 1]
    expect(Math.hypot(last[0] - 40, last[1] - 40)).toBeLessThan(1e-6)
  })
  it('axis ticks every a/13 rounded to a multiple of 5', () => {
    expect([m13.qTickStep(130), m13.qTickStep(60), m13.qTickStep(200)]).toEqual([10, 5, 15])
    expect(m13.qTickList(130).length).toBe(14)
  })
  it('i13-2 defaults and checks', () => {
    const m = m13.nFirms(2, 130, 10)
    expect([m.q, m.Q, m.P, m.profitFirm, m.profitIndustry, m.CS, m.DWL, m.maxSurplus]).toEqual([40, 80, 50, 1600, 3200, 3200, 800, 7200])
    expect(r2(m.dwlPct)).toBe(11.11)
    expect([r4(m.lerner), r4(m.eps), r4(m.check), m.bertrand]).toEqual([0.8, -0.625, 0.8, 10])
    const five = m13.nFirms(5, 130, 10)
    expect([five.P, r4(five.lerner), r4(five.eps)]).toEqual([30, 0.6667, -0.3])
    const eleven = m13.nFirms(11, 130, 10)
    expect([eleven.P, eleven.DWL]).toEqual([20, 50])
    const one = m13.nFirms(1, 130, 10)
    expect([one.P, one.DWL, one.bertrand]).toEqual([70, 1800, 70])
  })
  it('Lerner index equals −1/(nε) for every n', () => {
    for (let n = 1; n <= 50; n++) {
      const m = m13.nFirms(n, 130, 10)
      expect(r4(m.check)).toBe(r4(m.lerner))
    }
  })
  it('c ≥ a is no trade', () => {
    expect(m13.nFirms(3, 60, 60).noTrade).toBe(true)
    expect(m13.nFirms(3, 60, 80).noTrade).toBe(true)
  })
})

describe('UC17 ch14 — factor markets', () => {
  it('f14-1 numbers', () => {
    expect(m14.vmp(25)).toBe(8)
    expect(m14.vmp(16)).toBe(10)
    expect(m14.bakeryQ(25)).toBe(100)
    expect(r2(m14.marginalHour(25))).toBe(8.08)
    expect(r2(m14.marginalHour(26))).toBe(7.92)
  })
  it('f14-2 numbers', () => {
    expect([r2(m14.shortRunL(3)), r2(m14.shortRunL(6)), r2(m14.longRunL(3)), r2(m14.longRunL(6))]).toEqual([28.44, 7.11, 37.93, 4.74])
    expect(Number(m14.F142.shortFall.toFixed(1))).toBe(-55.6)
    expect(Number(m14.F142.longFall.toFixed(1))).toBe(-70.4)
  })
  it('i14-1 defaults', () => {
    const m = m14.laborMarket(m14.I141_DEFAULT)
    expect([m.Lc, m.wc, m.Lm, m.wm, m.mrpM, m.eps, m.wMax]).toEqual([48, 12, 36, 9, 18, 1, 18])
    expect(m.markdownPct).toBe(100)
    expect([m.comp.L, m.comp.w, m.comp.U, m.comp.ES, m.comp.WS, m.comp.DWL]).toEqual([44, 14, 12, 484, 374, 6])
    expect([m.mono.L, m.mono.w, m.mono.regime, m.dL, m.mono.ES, m.mono.WS, m.mono.DWL]).toEqual([44, 14, 'demand-limited', 8, 484, 374, 6])
  })
  it('i14-1 floor 10.5 and no floor', () => {
    const m = m14.laborMarket({ ...m14.I141_DEFAULT, wbar: 10.5 })
    expect([m.mono.L, m.mono.regime, m.comp.L, m.comp.regime, m.mono.ES, m.mono.WS, m.mono.DWL]).toEqual([42, 'supply-limited', 48, 'not binding', 630, 220.5, 13.5])
    const z = m14.laborMarket({ ...m14.I141_DEFAULT, wbar: 0 })
    expect([z.mono.ES, z.mono.WS, z.mono.DWL]).toEqual([648, 162, 54])
  })
  it('i14-1 with c = 6', () => {
    const m = m14.laborMarket({ ...m14.I141_DEFAULT, c: 6 })
    expect([m.Lm, m.wm, m.eps, m.wMax, m.Lc, m.wc]).toEqual([30, 13.5, 1.8, 21, 40, 16])
    expect(Number(m.markdownPct.toFixed(1))).toBe(55.6)
  })
  it('i14-1 edge cases: no trade, floor at or above a, harmless range', () => {
    expect(m14.laborMarket({ ...m14.I141_DEFAULT, a: 20, c: 20 }).noTrade).toBe(true)
    const hi = m14.laborMarket({ ...m14.I141_DEFAULT, wbar: 36 })
    expect([hi.floorAboveA, hi.comp.L, hi.mono.L, hi.mono.ES, hi.mono.WS]).toEqual([true, 0, 0, 0, 0])
    expect(hi.comp.U).toBe(144)
    expect(m14.laborMarket({ ...m14.I141_DEFAULT, wbar: 20 }).aboveHarmless).toBe(true)
    expect(m14.laborMarket({ ...m14.I141_DEFAULT, wbar: 18 }).aboveHarmless).toBe(false)
    expect(m14.laborMarket({ ...m14.I141_DEFAULT, wbar: 9 }).monoBinds).toBe(false)
  })
  it('employment never negative or NaN over a grid of floors', () => {
    for (let w = 0; w <= 80; w += 0.5) {
      const e = m14.employmentCurves(m14.I141_DEFAULT, w)
      expect(e.comp).toBeGreaterThanOrEqual(0)
      expect(e.mono).toBeGreaterThanOrEqual(0)
      expect(Number.isFinite(e.comp + e.mono)).toBe(true)
    }
  })
  it('monopsony employment rises up to the competitive wage then falls', () => {
    const p = m14.I141_DEFAULT
    expect(m14.employmentCurves(p, 12).mono).toBe(48)
    expect(m14.employmentCurves(p, 10).mono).toBe(40)
    expect(m14.employmentCurves(p, 14).mono).toBe(44)
  })
  it('marginal expenditure with the floor jumps from 14 to 28 at L = 56', () => {
    expect(m14.meWithFloor(m14.I141_DEFAULT, 72)).toEqual([[0, 14], [56, 14], [56, 28], [72, 36]])
  })
  it('left axis maximum', () => {
    expect(m14.leftAxisMax(m14.I141_DEFAULT)).toBe(70)
  })
})

describe('UC17 ch15 — capital markets', () => {
  it('f15-1 loanable funds', () => {
    expect(m15.demandFunds(4)).toBe(80)
    expect(m15.supplyFunds(4)).toBe(80)
    expect([m15.demandFunds(8), m15.supplyFunds(8), m15.demandFunds(2), m15.supplyFunds(2)]).toEqual([40, 160, 100, 40])
  })
  it('f15-5 crowding out: E1 = (90, 4.5), F = (75, 4.5)', () => {
    expect([m15.totalDemandFunds(4.5), m15.supplyFunds(4.5), m15.demandFunds(4.5)]).toEqual([90, 90, 75])
  })
  it('i15-1 defaults', () => {
    const r = m15.savers(m15.I151_DEFAULT)
    expect([r.contribEarly, r.contribLate]).toEqual([20000, 60000])
    expect([r2(r.finalEarly), r2(r.finalLate), r2(r.diff)]).toEqual([210348.65, 188921.57, 21427.08])
    expect(r2(m15.earlyBalance(2000, 0.07, 10, 10))).toBe(27632.9)
    expect(r.breakeven.reason).toBe('found')
    expect(r2(r.breakeven.rate ?? NaN)).toBe(6.28)
  })
  it('i15-1 check values at 6% and 8%', () => {
    const a = m15.savers({ ...m15.I151_DEFAULT, rate: 6 })
    expect([r2(a.finalEarly), r2(a.finalLate)]).toEqual([151407.56, 158116.37])
    const b = m15.savers({ ...m15.I151_DEFAULT, rate: 8 })
    expect([r2(b.finalEarly), r2(b.finalLate)]).toEqual([291546.62, 226566.42])
  })
  it('i15-1 i = 0 uses the limits; no break-even when E ≥ H − E', () => {
    const z = m15.savers({ ...m15.I151_DEFAULT, rate: 0 })
    expect([z.finalEarly, z.finalLate]).toEqual([20000, 60000])
    expect(m15.breakeven(2000, 20, 40)).toEqual({ rate: null, reason: 'early-wins' })
    expect(m15.breakeven(2000, 25, 40).reason).toBe('early-wins')
  })
  it('i15-1 balances are continuous in the rate near zero', () => {
    expect(m15.earlyBalance(2000, 1e-9, 10, 40)).toBeCloseTo(20000, 1)
    expect(m15.lateBalance(2000, 1e-9, 10, 40)).toBeCloseTo(60000, 1)
  })
  it('i15-1 constraint and axis', () => {
    expect(m15.constrainEarly(10, 8)).toEqual({ E: 7, reduced: true })
    expect(m15.constrainEarly(10, 40)).toEqual({ E: 10, reduced: false })
    const ax = m15.balanceAxis(210348.65)
    expect(ax.max).toBeGreaterThanOrEqual(210348.65 * 1.1)
    expect(ax.ticks[0]).toBe(0)
  })
  it('f15-2 marked values and half-value crossings', () => {
    for (const [t, vals] of Object.entries(m15.F152.marks)) m15.F152.rates.forEach((i, k) => expect(r2(m15.pv100(i, Number(t)))).toBe(vals[k]))
    expect(m15.F152.rates.map((i) => Number(m15.halfValueYears(i).toFixed(1)))).toEqual([35, 14.2, 7.3])
  })
  it('f15-3 NPV marks and IRR', () => {
    const marks: [number, number][] = [[0, 5000], [4, 2999.32], [6, 2131.61], [8, 1339.3], [10, 614.2], [12, -50.82], [14, -662.02], [20, -2224.41]]
    for (const [i, v] of marks) expect(r2(m15.npv(i / 100))).toBe(v)
    expect(r2(m15.irr() * 100)).toBe(11.84)
  })
  it('f15-4 present values, break-even and spot values', () => {
    const a = m15.collegePV(0.05)
    expect([r2(a.costs), r2(a.benefits), r2(a.npv)]).toEqual([-111697.44, 156157.29, 44459.85])
    const b = m15.collegePV(0.08)
    expect([r2(b.costs), r2(b.benefits), r2(b.npv)]).toEqual([-107312.91, 96761.3, -10551.61])
    expect(r2(m15.collegeBreakeven())).toBe(7.22)
    expect([r2(m15.discountedDiff(0.05, 22)), r2(m15.discountedDiff(0.08, 22))]).toEqual([3418.5, 1839.41])
  })
  it('i15-2 defaults (sigma = 1)', () => {
    const r = m15.twoPeriod(m15.I152_DEFAULT)
    expect([r2(r.W0), r2(r.W1)]).toEqual([60000, 60000])
    expect([r2(r.A.c1), r2(r.A.c2), r2(r.A.saving)]).toEqual([30000, 33000, 30000])
    expect([r2(r.B.c1), r2(r.B.c2)]).toEqual([30000, 36300])
    expect([r2(r.C.c1), r2(r.C.c2), r2(r.U0)]).toEqual([28603.88, 34610.69, 31464.27])
    expect([r2(r.substitution), r2(r.income), r2(r.dSaving)]).toEqual([-1396.12, 1396.12, 0])
    expect([r.status, r.verdict]).toEqual(['saver', 'cancel'])
  })
  it('i15-2 presets', () => {
    const s2 = m15.twoPeriod({ ...m15.I152_DEFAULT, sigma: 2 })
    expect([r2(s2.A.c1), r2(s2.A.c2), r2(s2.B.c1), r2(s2.B.c2), r2(s2.C.c1)]).toEqual([28571.43, 34571.43, 27149.32, 39749.32, 25798])
    expect([r2(s2.substitution), r2(s2.income)]).toEqual([-2773.43, 1351.32])
    expect(s2.verdict).toBe('substitution')
    const s05 = m15.twoPeriod({ ...m15.I152_DEFAULT, sigma: 0.5 })
    expect([r2(s05.A.c1), r2(s05.A.c2), r2(s05.B.c1), r2(s05.B.c2), r2(s05.C.c1)]).toEqual([30714.69, 32213.84, 31428.57, 34571.43, 30017.03])
    expect([r2(s05.substitution), r2(s05.income)]).toEqual([-697.66, 1411.55])
    expect(s05.verdict).toBe('income')
  })
  it('i15-2 edge cases: no income, equal rates, borrower, sigma near 1', () => {
    expect(m15.twoPeriod({ ...m15.I152_DEFAULT, y1: 0, y2: 0 }).noIncome).toBe(true)
    const eq = m15.twoPeriod({ ...m15.I152_DEFAULT, i1: 10 })
    expect(eq.equalRates).toBe(true)
    expect(Math.abs(eq.substitution)).toBeLessThan(1e-6)
    expect(Math.abs(eq.income)).toBeLessThan(1e-6)
    const bo = m15.twoPeriod({ ...m15.I152_DEFAULT, y1: 0, y2: 60000 })
    expect(bo.status).toBe('borrower')
    expect(bo.substitution).toBeLessThan(0)
    expect(bo.income).toBeLessThan(0)
    const near = m15.twoPeriod({ ...m15.I152_DEFAULT, sigma: 1 + 1e-10 })
    expect(r2(near.C.c1)).toBe(28603.88)
    for (const sigma of [0.2, 0.5, 1, 2, 3]) {
      const t = m15.twoPeriod({ ...m15.I152_DEFAULT, sigma, y2: 20000 })
      for (const v of [t.A.c1, t.A.c2, t.B.c1, t.B.c2, t.C.c1, t.C.c2, t.substitution, t.income]) expect(Number.isFinite(v)).toBe(true)
    }
  })
  it('indifference curves pass through their bundle and stay finite', () => {
    for (const sigma of [0.5, 1, 2]) {
      const r = m15.twoPeriod({ ...m15.I152_DEFAULT, sigma })
      const pts = m15.indifferenceCurve(r.A.c1, r.A.c2, sigma, 1000, 60000)
      expect(pts.length).toBeGreaterThan(10)
      for (const [x, y] of pts) expect(Number.isFinite(x) && Number.isFinite(y) && y > 0).toBe(true)
      const k = m15.utilityCES(r.A.c1, r.A.c2, sigma)
      for (const [x, y] of pts.filter((_, n) => n % 20 === 0)) expect(m15.utilityCES(x, y, sigma)).toBeCloseTo(k, 4)
    }
  })
})
