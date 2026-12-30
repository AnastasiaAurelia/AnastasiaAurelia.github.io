import { describe, expect, it } from 'vitest'
import * as m from '../uc17/math-ch19'

const r = (v: number, d: number) => Number(v.toFixed(d))

describe('UC17 ch19 — social insurance maths', () => {
  it('f19-1 revenue, claims and the shortfall', () => {
    expect(m.F191.a.premiums.map((p) => m.revenue19(100, p))).toEqual([10000, 11000])
    expect(m.F191.b.premiums.map((p) => m.revenue19(50, p))).toEqual([5500, 10000, 10500])
    expect(m.shortfall19(50, 110)).toBe(4500)
  })
  it('f19-2 equilibrium, mandate point and deadweight loss', () => {
    const x = m.shareNone19(0.2)
    expect(r(x, 4)).toBe(0.2857)
    expect(r(m.demand19(m.F192, x), 2)).toBe(171.43)
    expect(r(m.avgCost19(m.F192, x), 2)).toBe(171.43)
    expect(r(m.margCost19(m.F192, x), 2)).toBe(142.86)
    expect(m.avgCost19(m.F192, 1)).toBe(100)
    expect(r(m.dwlFrom19(m.F192, x), 2)).toBe(10.2)
  })
  it('i19-1 defaults for none, mandate and subsidy', () => {
    const n = m.market191(0.2, 0.2, 1000, 'none', 50)
    expect([r(n.premium, 2), r(n.qStar, 4), r(n.share * 100, 1), r(n.Smax, 2), r(n.surplus, 2), r(n.dwl, 2)]).toEqual([171.43, 0.1429, 28.6, 20, 9.8, 10.2])
    const d = m.market191(0.2, 0.2, 1000, 'mandate', 50)
    expect([d.premium, d.share, r(d.worseOff * 100, 1), d.avgGain]).toEqual([100, 1, 41.7, 20])
    const s = m.market191(0.2, 0.2, 1000, 'subsidy', 50)
    expect([r(s.premium, 2), r(s.customerPays, 2), r(s.qStar, 4), r(s.share * 100, 1), r(s.taxpayer, 2)]).toEqual([135.71, 85.71, 0.0714, 64.3, 32.14])
  })
  it('i19-1 edge cases: rho = 0, capped subsidy, axis', () => {
    const z = m.market191(0, 0.2, 1000, 'none', 0)
    expect([z.unraveled, z.share, z.Smax, z.surplus, z.dwl]).toEqual([true, 0, 0, 0, 0])
    const c = m.market191(0.2, 0.2, 1000, 'subsidy', 300)
    expect([c.capped, c.sEff, r(c.premium, 2), c.customerPays, c.qStar, c.share]).toEqual([true, 100, 100, 0, 0, 1])
    expect(m.yMax191(0.2, 0.2, 1000)).toBe(320)
    for (const o of [z, c]) expect(Object.values(o).every((v) => typeof v !== 'number' || Number.isFinite(v))).toBe(true)
  })
  it('f19-3 uniform leisure model', () => {
    const { w, r: rr, vMax } = m.F193
    expect(m.privateCutoff(w, rr)).toBe(10)
    expect(m.bandShares(w, rr, vMax)).toEqual({ work: 0.25, wrong: 0.25, efficient: 0.5 })
    expect(m.avgLoss(w, rr, vMax)).toBe(1.25)
  })
  it('i19-2 defaults and kappa = 0', () => {
    const o = m.model192(0.05, 0.1, 0.3)
    const c = o.chosen!
    expect([r(c.pi, 4), r(c.b, 2), r(c.tau, 2), r(c.cEmployed, 2), r(c.EU, 4)]).toEqual([0.115, 30, 3.9, 96.1, 9.3057])
    expect([r(o.best.r, 2), r(o.best.EU, 4), r(o.gap, 4), r(o.euZero, 4)]).toEqual([0.45, 9.3167, 0.011, 9])
    const k0 = m.model192(0, 0.1, 0.3)
    expect([r(k0.best.r, 2), r(k0.best.EU, 4), k0.capped]).toEqual([0.9, 9.4868, false])
  })
  it('i19-2 feasibility everywhere in the control ranges', () => {
    for (const kappa of [0, 0.1, 0.2]) for (const pi0 of [0.02, 0.3]) for (const rate of m.R_GRID) expect(m.eu19(rate, pi0, kappa)).not.toBeNull()
    expect(m.eu19(0.5, 1, 0)).toBeNull()
    const rng = m.autoRange(9.3, 9.31)
    expect(rng.hi - rng.lo).toBeGreaterThanOrEqual(0.5)
  })
  it('f19-4 copayment deadweight loss', () => {
    expect([m.qStar194(), m.qPrivate194(), m.dwl194(), m.demand194(10), m.demand194(28)]).toEqual([10, 28, 810, 100, 10])
  })
  it('f19-5 flu shots', () => {
    expect([m.qMarket195(), m.qOptimum195(), m.dwl195(), m.subsidy195()]).toEqual([10000, 20000, 12500, 5])
    expect(m.msb195(10000)).toBe(10.5)
    expect(m.demand195(20000)).toBe(3)
  })
})
