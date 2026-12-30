import { describe, expect, it } from 'vitest'
import { COMPS_DEFAULT, F82, TURBO_CFS, TURBO_RATE, comparables, discounted, freeCashFlow, I81_DEFAULT, irrRoots, npv, npv1, npv2, profile, signChanges } from '../uc13/math-ch08'

describe('UC13 ch8 f8-1 land projects', () => {
  it('key points', () => {
    expect(npv1(0)).toBeCloseTo(10, 9)
    expect(npv2(0)).toBeCloseTo(15, 9)
    expect(npv1(0.5)).toBeCloseTo(10 / 3, 9)
    expect(npv2(0.5)).toBeCloseTo(10 / 3, 9)
    expect(npv1(0.1)).toBeCloseTo(8.182, 3)
    expect(npv2(0.1)).toBeCloseTo(11.818, 3)
    expect(npv1(1)).toBeCloseTo(0, 9)
    expect(npv2(0.75)).toBeCloseTo(0, 9)
    expect(npv2(0.1) - npv1(0.1)).toBeCloseTo(3.636, 3)
  })
})

describe('UC13 ch8 i8-1 NPV and IRR', () => {
  it('two IRRs for the default stream', () => {
    const r = irrRoots(I81_DEFAULT)
    expect(r).toHaveLength(2)
    expect(r[0]).toBeCloseTo(0.1, 7)
    expect(r[1]).toBeCloseTo(0.2, 7)
    expect(npv(I81_DEFAULT, 0.15)).toBeCloseTo(0.19, 2)
    const p = profile(I81_DEFAULT, 0.15)
    expect(p.state).toBe('ok')
    expect(p.irrRule).toBeNull()
    expect(p.npvRule).toBe('accept')
    expect(p.betweenSign).toBe(1)
  })
  it('ordinary stream has one decreasing root; rule reliable', () => {
    const cfs = [-100, 60, 60, 0, 0, 0]
    const r = irrRoots(cfs)
    expect(r).toHaveLength(1)
    expect(npv(cfs, r[0])).toBeCloseTo(0, 6)
    expect(profile(cfs, 0.1).irrRule).toBe('accept')
    expect(profile(cfs, 0.5).irrRule).toBe('reject')
  })
  it('loan stream reverses the rule', () => {
    const cfs = [100, -120, 0, 0, 0, 0]
    expect(irrRoots(cfs)[0]).toBeCloseTo(0.2, 7)
    expect(profile(cfs, 0.1).irrRule).toBeNull()
  })
  it('land projects have IRR 100 % and 75 %', () => {
    expect(irrRoots([-10, 20, 0, 0, 0, 0])[0]).toBeCloseTo(1, 7)
    expect(irrRoots([-20, 35, 0, 0, 0, 0])[0]).toBeCloseTo(0.75, 7)
  })
  it('edge states', () => {
    expect(profile([0, 0, 0, 0, 0, 0], 0.1).state).toBe('empty')
    expect(profile([100, 50, 0, 0, 0, 0], 0.1).state).toBe('nosign')
    expect(signChanges([100, 50, 0])).toBe(0)
    expect(profile([-1, 0, 0, 0, 0, 10000], 0.1).state).toBe('noroot')
    const p = profile(I81_DEFAULT, 0.1)
    expect(Number.isFinite(p.npvAt)).toBe(true)
  })
  it('root exactly on a grid point is reported once', () => {
    expect(irrRoots([-100, 110, 0, 0, 0, 0])).toHaveLength(1)
  })
})

describe('UC13 ch8 f8-2 free cash flow', () => {
  it('Worked example 8.4', () => {
    const o = freeCashFlow(F82)
    expect(o.ebit).toBe(315)
    expect(o.tax).toBeCloseTo(119.7, 9)
    expect(o.nopat).toBeCloseTo(195.3, 9)
    expect(o.afterDep).toBeCloseTo(230.3, 9)
    expect(o.afterCapex).toBeCloseTo(190.3, 9)
    expect(o.fcf).toBeCloseTo(175.3, 9)
  })
})

describe('UC13 ch8 f8-3 Turbo Widgets', () => {
  it('discounted bars and sum', () => {
    const d = discounted(TURBO_CFS, TURBO_RATE)
    expect(d[1]).toBeCloseTo(23.914, 3)
    expect(d[5]).toBeCloseTo(15.198, 3)
    expect(d[6]).toBeCloseTo(12.84, 2)
    expect(d[9]).toBeCloseTo(9.139, 3)
    expect(d[10]).toBeCloseTo(9.834, 3)
    expect(d.reduce((a, b) => a + b, 0)).toBeCloseTo(128.064, 1)
  })
})

describe('UC13 ch8 i8-2 comparables', () => {
  it('defaults', () => {
    const o = comparables(COMPS_DEFAULT, 0.04, 0.05, false)
    expect(o.rows[0].assetBeta).toBeCloseTo(1.24, 9)
    expect(o.rows[1].assetBeta).toBeCloseTo(1.0, 9)
    expect(o.rows[2].assetBeta).toBeCloseTo(0.75, 9)
    expect(o.avg).toBeCloseTo(1.12, 9)
    expect(o.rA).toBeCloseTo(0.096, 9)
    expect(o.avgEquity).toBeCloseTo(1.65, 9)
    expect(o.rEquity).toBeCloseTo(0.1225, 9)
  })
  it('zero debt betas', () => {
    const o = comparables(COMPS_DEFAULT, 0.04, 0.05, true)
    expect(o.avg).toBeCloseTo(1.05, 9)
    expect(o.rA).toBeCloseTo(0.0925, 9)
  })
  it('third firm included', () => {
    const c = COMPS_DEFAULT.map((x, i) => (i === 2 ? { ...x, include: true } : x))
    const o = comparables(c, 0.04, 0.05, false)
    expect(o.avg).toBeCloseTo(0.9967, 4)
    expect(o.rA).toBeCloseTo(0.0898, 4)
  })
  it('edge cases', () => {
    expect(comparables(COMPS_DEFAULT.map((x) => ({ ...x, include: false })), 0.04, 0.05, false).avg).toBeNull()
    const zero = COMPS_DEFAULT.map((x, i) => (i === 3 ? { ...x, include: true } : x))
    const o = comparables(zero, 0.04, 0.05, false)
    expect(o.rows[3].invalid).toBe(true)
    expect(o.avg).toBeCloseTo(1.12, 9)
    const unusual = comparables([{ include: true, d: 100, e: 100, bd: 0.8, be: 0.5 }], 0.04, 0.05, false)
    expect(unusual.rows[0].unusual).toBe(true)
  })
})
