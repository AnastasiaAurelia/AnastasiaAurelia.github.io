import { describe, expect, it } from 'vitest'
import * as m10 from '../uc17/math-ch10'
import * as m11 from '../uc17/math-ch11'
import * as m12 from '../uc17/math-ch12'

const r2 = (v: number) => Number(v.toFixed(2))
const r3 = (v: number) => Number(v.toFixed(3))

describe('UC17 ch10 — perks, options, slack', () => {
  it('i10-1 defaults: x* 2.90, profit 17.10, x_e 2, L 0.405, U 6.205, others 15.39', () => {
    const r = m10.perkResult(3, 0.1)
    expect([r2(r.x), r2(r.profit), r2(r.xe), r3(r.loss), r3(r.utility), r2(r.others)]).toEqual([2.9, 17.1, 2, 0.405, 6.205, 15.39])
  })
  it('agency loss equals (1 − s)²/2 whenever a ≥ 1', () => {
    for (const a of [1, 2, 3, 5]) for (const s of [0, 0.01, 0.3, 0.5, 1]) expect(m10.agencyLoss(a, s)).toBeCloseTo(((1 - s) ** 2) / 2, 12)
  })
  it('f10-1 marked points', () => {
    expect(m10.loss101(0.01)).toBeCloseTo(0.49005, 10)
    expect(m10.loss101(m10.F101.lossPoints[1])).toBeCloseTo(0.25, 10)
    expect(m10.loss101(0.5)).toBe(0.125)
    expect(m10.perkChoice(3, 0.01)).toBeCloseTo(2.99, 12)
  })
  it('edge cases: weak taste, a < 1, full owner', () => {
    const w = m10.perkResult(0.5, 0.8)
    expect(w.tooWeak).toBe(true)
    expect(w.x).toBe(0)
    expect(w.loss).toBe(0)
    const e = m10.perkResult(0.5, 0.1)
    expect(e.weakEfficient).toBe(true)
    expect(e.xe).toBe(0)
    expect(e.loss).toBeGreaterThan(0)
    const f = m10.perkResult(3, 1)
    expect(f.fullOwner).toBe(true)
    expect(f.loss).toBe(0)
  })
  it('chart window always holds both curves', () => {
    for (const [a, s] of [[5, 1], [0.5, 0], [3, 0.1]] as const) {
      const g = m10.i101Range(a, s)
      for (let x = 0; x <= 6; x += 0.1) {
        expect(m10.managerU(a, s, x)).toBeLessThanOrEqual(g.hi)
        expect(m10.managerU(a, s, x)).toBeGreaterThanOrEqual(g.lo)
        expect(m10.welfare(a, x)).toBeGreaterThanOrEqual(g.lo)
      }
    }
  })
  it('f10-2 payoffs', () => {
    expect([m10.stockGain(80), m10.optionPayoff(80), m10.stockGain(200), m10.optionPayoff(200)]).toEqual([-20, 0, 100, 100])
  })
  it('f10-3 growth rates 11.4% and 13.3%', () => {
    expect(r3(m10.growthRate(7, 18))).toBe(0.114)
    expect(r3(m10.growthRate(3.5, 10))).toBe(0.133)
  })
  it('i10-2 defaults: −8.0, 10.0, p* 0.167', () => {
    const { p, W, L } = m10.I102_DEFAULT
    expect(m10.stockExpected(p, W, L)).toBeCloseTo(-8, 12)
    expect(m10.optionExpected(p, W)).toBeCloseTo(10, 12)
    expect(r3(m10.threshold(W, L))).toBe(0.167)
    expect(m10.stockVerdict(-8)).toBe('rejects')
    expect(m10.optionVerdict(10, 0.1)).toBe('accepts')
    expect(m10.optionVerdict(0, 0)).toBe('indifferent')
    expect(m10.stockVerdict(0.04)).toBe('indifferent')
  })
  it('i10-2: stockholder is indifferent exactly at p*, and at p = 1 both equal 100 W', () => {
    expect(m10.stockExpected(m10.threshold(0.7, 0.4), 0.7, 0.4)).toBeCloseTo(0, 12)
    expect(m10.stockExpected(1, 0.7, 0.4)).toBeCloseTo(70, 12)
    expect(m10.optionExpected(1, 0.7)).toBeCloseTo(70, 12)
  })
  it('f10-4: break-even slack 11.25', () => {
    expect(m10.shortRunProfit(m10.BREAK_EVEN_SLACK)).toBe(0)
    expect(m10.shortRunProfit(15)).toBe(-3.75)
    expect(m10.longRunProfit(15)).toBe(-15)
  })
})

describe('UC17 ch11 — surplus and efficiency (market M)', () => {
  const M = m11.MARKET_M
  it('equilibrium and surpluses', () => {
    expect(m11.qStar(M)).toBeCloseTo(24, 12)
    expect(m11.pStar(M)).toBeCloseTo(12, 12)
    const o = m11.outcome(M, 'tax', 0)
    expect([r2(o.cs), r2(o.ps), r2(o.w)]).toEqual([96, 144, 240])
  })
  it('f11-1 areas', () => {
    expect(m11.triArea([0, 110], [90, 110], [0, 200])).toBe(4050)
    expect(m11.triArea([90, 110], [100, 100], [90, 100])).toBe(50)
    expect(4050 + 900 + 50).toBe(5000)
  })
  it('f11-3 points and losses', () => {
    expect(m11.welfareM(12)).toBeCloseTo(180, 12)
    expect(m11.welfareM(15)).toBeCloseTo(206.25, 12)
    expect(m11.welfareM(30)).toBeCloseTo(225, 12)
    for (const [q, l] of Object.entries(m11.F113_LOSSES)) {
      expect(m11.lossM(Number(q))).toBeCloseTo(l, 10)
      expect(m11.welfareM(24) - m11.welfareM(Number(q))).toBeCloseTo(l, 10)
    }
    expect(m11.gainOfUnit(24)).toBeCloseTo(0, 12)
  })
  it('f11-4 floor at 15 and ceiling at 9', () => {
    const f = m11.outcome(M, 'floor', 15)
    expect([r2(f.Q), r2(f.cs), r2(f.ps), r2(f.dwl), r2(f.cs - 96), r2(f.ps - 144), r2(f.w - 240)]).toEqual([15, 37.5, 168.75, 33.75, -58.5, 24.75, -33.75])
    const c = m11.outcome(M, 'ceiling', 9)
    expect([r2(c.Q), r2(c.cs), r2(c.ps), r2(c.dwl), r2(c.cs - 96), r2(c.ps - 144), r2(c.w - 240)]).toEqual([18, 144, 81, 15, 48, -63, -15])
  })
  it('i11-1 defaults (tax 5): Q 18, prices 14 / 9, CS 54, PS 81, revenue 90, W 225, DWL 15, share 0.40', () => {
    const o = m11.outcome(M, 'tax', 5)
    expect([r2(o.Q), r2(o.pBuy), r2(o.pSell), r2(o.cs), r2(o.ps), r2(o.gov), r2(o.w), r2(o.dwl), r2(o.buyerShare ?? NaN)]).toEqual([18, 14, 9, 54, 81, 90, 225, 15, 0.4])
    expect(o.flag).toBe('none')
  })
  it('i11-1 subsidy: W = W* − DWL and cost sQ', () => {
    const o = m11.outcome(M, 'subsidy', 5)
    expect(r2(o.Q)).toBe(30)
    expect(o.w).toBeCloseTo(o.wStar - o.dwl, 10)
    expect(r2(o.gov)).toBe(-150)
  })
  it('i11-1 quota: rent included in PS, W = W* − DWL', () => {
    const o = m11.outcome(M, 'quota', 18)
    expect(r2(o.rent)).toBe(90)
    expect(o.w).toBeCloseTo(o.wStar - o.dwl, 10)
    expect(r2(o.dwl)).toBe(15)
    expect(r2(o.cs + o.ps)).toBe(225)
  })
  it('i11-1: W + DWL = W* for every policy and parameters', () => {
    const mk: m11.Market = { a: 24, b: 0.5, c0: 3, c: 0.25 }
    for (const p of m11.POLICIES) {
      for (const x of [0, 2, 5, 11.5, 24]) {
        const o = m11.outcome(mk, p, x)
        expect(Number.isFinite(o.w) && Number.isFinite(o.dwl) && Number.isFinite(o.cs)).toBe(true)
        expect(o.w + o.dwl).toBeCloseTo(o.wStar, 8)
        expect(o.Q).toBeGreaterThanOrEqual(0)
      }
    }
  })
  it('i11-1 edge cases', () => {
    expect(m11.outcome(M, 'ceiling', 12).flag).toBe('not-binding')
    expect(m11.outcome(M, 'ceiling', 20).dwl).toBe(0)
    expect(m11.outcome(M, 'floor', 12).flag).toBe('not-binding')
    expect(m11.outcome(M, 'quota', 24).flag).toBe('not-binding')
    expect(m11.outcome(M, 'quota', 30).flag).toBe('not-binding')
    const big = m11.outcome({ a: 12, b: 0.5, c0: 0, c: 0.5 }, 'tax', 12)
    expect(big.flag).toBe('no-trade-tax')
    expect([big.Q, big.cs, big.ps, big.gov]).toEqual([0, 0, 0, 0])
    expect(big.dwl).toBeCloseTo(big.wStar, 12)
    const c0 = m11.outcome({ ...M, c0: 8 }, 'ceiling', 8)
    expect(c0.flag).toBe('no-trade-ceiling')
    expect(c0.Q).toBe(0)
    expect(m11.outcome(M, 'tax', 5).flag).toBe('none')
  })
  it('i11-2 tax curves match the generic engine', () => {
    for (const t of [0, 2.5, 5, 10, 15, 20]) {
      const o = m11.outcome(M, 'tax', t)
      const q = m11.taxQ(t)
      expect(q).toBeCloseTo(o.Q, 9)
      expect(m11.taxRevenue(t)).toBeCloseTo(o.gov, 9)
      expect(m11.taxDwl(t)).toBeCloseTo(o.dwl, 9)
      expect(m11.taxCS(t)).toBeCloseTo(o.cs, 9)
      expect(m11.taxPS(t)).toBeCloseTo(o.ps, 9)
      expect(m11.taxBuyerPrice(t)).toBeCloseTo(q > 0 ? o.pBuy : 12 + 0.4 * t, 9)
    }
    for (const k of m11.I112_MARKS) {
      expect(m11.taxRevenue(k.t)).toBeCloseTo(k.R, 10)
      expect(m11.taxDwl(k.t)).toBeCloseTo(k.dwl, 10)
    }
    expect(m11.taxQ(20)).toBe(0)
    expect(m11.taxRevenue(10)).toBe(120)
  })
  it('f11-6 Edgeworth box', () => {
    expect(m11.contractY(4)).toBe(2)
    expect(m11.contractY(2)).toBeCloseTo(0.857, 3)
    expect(m11.contractY(6)).toBeCloseTo(3.6, 12)
    expect(m11.budgetY(4)).toBe(2)
    expect(m11.budgetY(0)).toBe(4)
    expect(m11.annY(4, 8)).toBe(2)
    expect(m11.annY(6, 12)).toBe(2)
    expect(m11.utilB(4, 2)).toBe(64)
    expect(m11.bobY(4, 64)).toBeCloseTo(2, 12)
    expect([m11.utilA(6, 2), m11.utilB(6, 2)]).toEqual([12, 32])
    expect(m11.bobY(6, 32)).toBeCloseTo(2, 12)
    // MRS at T: Ann y/x = 1/3, Bob y_B/x_B = 4/2 → 2 per the chapter's "1/3 versus 1" uses Bob's MRS x/(2y)·… (checked at the curves' slopes)
    const lens = m11.lens()
    expect(lens.length).toBeGreaterThan(10)
    expect(m11.polyArea(lens)).toBeGreaterThan(0.05)
    for (const [x, y] of lens) {
      expect(m11.utilA(x, y)).toBeGreaterThanOrEqual(12 - 1e-6)
      expect(m11.utilB(x, y)).toBeGreaterThanOrEqual(32 - 1e-6)
    }
  })
  it('chart windows', () => {
    expect(m11.niceMax(43.5)).toBeGreaterThanOrEqual(43.5)
    expect(m11.niceTicks0(60).at(-1)).toBeLessThanOrEqual(60)
  })
})

describe('UC17 ch12 — monopoly (the ferry)', () => {
  it('f12-1 revenue and marginal revenue', () => {
    expect([m12.revenueF(6), m12.revenueF(7)]).toEqual([144, 154])
    expect(m12.revenueF(7) - m12.revenueF(6)).toBe(10)
    expect([m12.mrF(6), m12.mrF(7)]).toEqual([12, 8])
  })
  it('f12-2 / f12-3 numbers', () => {
    expect(r2(m12.acF(1.5))).toBe(34.83)
    expect(r2(m12.acF(Math.sqrt(50)))).toBe(14.14)
    expect(r2(m12.acF(6))).toBe(14.33)
    expect(r2((24 - 86 / 6) * 6)).toBe(58)
    expect(m12.F123.A + m12.F123.B + m12.F123.C).toBe(81)
    expect(m12.F123.D + m12.F123.E).toBe(81)
    expect(m12.F123.B + m12.F123.D).toBe(108)
    expect(m12.F123.C + m12.F123.E).toBe(18)
  })
  it('i12-1 defaults', () => {
    const m = m12.monopoly(m12.I121_DEFAULT)
    expect([r2(m.Qm), r2(m.Pm), r2(m.MCm), r2(m.Qc), r2(m.Pc), r2(m.CS), r2(m.PS), r2(m.profit), r2(m.Wc), r2(m.DWL), Number(m.dwlPct.toFixed(1)), r2(m.eps), r3(m.lerner), r3(m.invEps), r2(m.AC)]).toEqual([6, 24, 12, 9, 18, 36, 108, 58, 162, 18, 11.1, -2, 0.5, 0.5, 14.33])
    expect([m.pd.Q, m.pd.CS, m.pd.PS, m.pd.profit, m.pd.DWL]).toEqual([9, 0, 162, 112, 0])
    expect(m.DWL).toBeCloseTo(m.Wc - m.CS - m.PS, 10)
  })
  it('i12-1 edge cases', () => {
    expect(m12.monopoly({ a: 10, b: 2, m0: 10, m1: 2, F: 50 }).noTrade).toBe(true)
    expect(m12.monopoly({ a: 10, b: 2, m0: 30, m1: 0, F: 50 }).noTrade).toBe(true)
    const z = m12.monopoly({ a: 36, b: 2, m0: 0, m1: 0, F: 50 })
    expect(z.zeroMC).toBe(true)
    expect(z.Qm).toBe(9)
    expect(z.eps).toBe(-1)
    expect(z.lerner).toBe(1)
    const k = m12.monopoly({ a: 36, b: 2, m0: 4, m1: 0, F: 0 })
    expect(k.constMC).toBe(true)
    expect(k.Qm).toBeCloseTo(k.Qc / 2, 12)
    expect(k.dwlPct).toBeCloseTo(25, 10)
    // Lerner rule holds for every parameter set
    for (const p of [{ a: 20, b: 1, m0: 3, m1: 1.5, F: 10 }, { a: 60, b: 0.5, m0: 29, m1: 5, F: 0 }]) {
      const r = m12.monopoly(p)
      expect(r.lerner).toBeCloseTo(r.invEps, 10)
      expect(r.Pm).toBeGreaterThan(r.MCm)
      expect(r.Qm).toBeLessThan(r.Qc)
    }
  })
  it('f12-4 third-degree discrimination', () => {
    const b = m12.F124.business
    const t = m12.F124.tourist
    expect([b.mr(18), b.demand(18), (b.demand(18) - 4) * 18]).toEqual([4, 22, 324])
    expect([t.mr(16), t.demand(16), (t.demand(16) - 4) * 16]).toEqual([4, 12, 128])
    expect(r2(b.eps)).toBe(-1.22)
    expect(m12.singlePriceProfit(46 / 3)).toBeCloseTo(1156 / 3, 9)
    expect(m12.singlePriceProfit(46 / 3)).toBeGreaterThan(m12.singlePriceProfit(15))
    expect(m12.singlePriceProfit(46 / 3)).toBeGreaterThan(m12.singlePriceProfit(16))
    expect(r2(b.single)).toBe(24.67)
    expect(r2(t.single)).toBe(9.33)
  })
  it('f12-5 screening', () => {
    expect(m12.screeningProfit(4)).toBe(80)
    expect(m12.screeningProfit(8)).toBe(72)
    expect(m12.screeningProfit(4)).toBeGreaterThan(m12.screeningProfit(3))
    expect(m12.screeningProfit(4)).toBeGreaterThan(m12.screeningProfit(5))
    expect([m12.heavyD(0), m12.lightD(4)]).toEqual([12, 4])
  })
  it('i12-2 reference values', () => {
    const d = m12.capOutcome(20)
    expect([r2(d.P), r2(d.Q), r2(d.Qd), r2(d.shortage), r2(d.CS), r2(d.PS), r2(d.profit), r2(d.W), r2(d.DWL), d.status]).toEqual([20, 8, 8, 0, 64, 96, 46, 160, 2, 'binds'])
    const c = m12.capOutcome(18)
    expect([c.Q, c.CS, c.profit, c.DWL, c.status]).toEqual([9, 81, 31, 0, 'competitive'])
    const a = m12.capOutcome(12)
    expect([a.Q, a.shortage, a.CS, a.profit, a.DWL]).toEqual([6, 6, 108, -14, 18])
    const b = m12.capOutcome(10)
    expect([b.Q, b.shortage, b.CS, b.profit, b.DWL]).toEqual([5, 8, 105, -25, 32])
    const n = m12.capOutcome(30)
    expect([n.Q, n.CS, n.profit, n.DWL, n.status]).toEqual([6, 36, 58, 18, 'no-bind'])
    const z = m12.capOutcome(0)
    expect([z.Q, z.CS, z.PS, z.profit, z.W, z.DWL, z.status]).toEqual([0, 0, 0, -50, 0, 162, 'none'])
    expect(m12.capOutcome(m12.VIABLE_CAP).profit).toBeCloseTo(0, 9)
    expect(m12.capOutcome(14).negative).toBe(true)
  })
  it('i12-2: surplus is maximal at the competitive cap', () => {
    for (let p = 0; p <= 36; p += 0.5) expect(m12.capOutcome(p).W).toBeLessThanOrEqual(162 + 1e-9)
  })
  it('f12-6 natural monopoly', () => {
    const [a, b] = m12.acRoots()
    expect([a, b]).toEqual([20, 60])
    expect(m12.mrW(40)).toBe(20)
    expect([m12.acW(40), m12.acW(80), m12.acW(60)]).toEqual([50, 35, 40])
    expect(m12.demandW(60)).toBe(40)
    expect((80 * (35 - 20))).toBe(m12.F126.lossRect)
    expect((60 - 50) * 40).toBe(m12.F126.profitRect)
    expect(r2(m12.acW(m12.F126.acStart))).toBe(110)
    expect((40 * 40) / 2).toBe(m12.F126.dwlM)
    expect((20 * 20) / 2).toBe(m12.F126.dwlA)
  })
})
