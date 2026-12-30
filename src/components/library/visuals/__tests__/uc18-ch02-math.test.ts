import { describe, expect, it } from 'vitest'
import { HT_DEFAULT, abarBank, abarDirect, abarSlope, bandWidth, contractOf, holmstromTirole, regimeOf, splitBars } from '../uc18/math-ch02'

const base = holmstromTirole(HT_DEFAULT)

describe('UC18 ch2 — Holmstrom–Tirole thresholds', () => {
  it('cold-store baseline', () => {
    expect(base.problem).toBeNull()
    expect(base.dp).toBeCloseTo(0.3, 12)
    expect(base.BoverDp).toBeCloseTo(50, 9)
    expect(base.P0).toBeCloseTo(100, 9)
    expect(base.Abar).toBeCloseTo(20, 9)
    expect(base.boverDp).toBeCloseTo(30, 9)
    expect(base.coverDp).toBeCloseTo(10, 9)
    expect(base.Pm).toBeCloseTo(110, 9)
    expect(base.IB).toBeCloseTo(5, 9)
    expect(base.AbarBank).toBeCloseTo(7, 9)
    expect(base.gap).toBeCloseTo(13, 9)
    expect(base.checks).toEqual({ npv: true, lowEffort: true, monitoringPays: true })
    expect(base.checkNumbers.pHR).toBeCloseTo(135, 9)
    expect(base.checkNumbers.gI).toBeCloseTo(112.5, 9)
    expect(base.checkNumbers.pLRB).toBeCloseTo(105, 9)
  })
  it('f2-2 crossings and sample points', () => {
    expect(0.9 * 50).toBeCloseTo(0.6 * 50 + 15, 9)
    expect(0.9 * 30).toBeCloseTo(0.6 * 30 + 9, 9)
    expect([0.9 * 40, 0.6 * 40 + 15, 0.9 * 60, 0.6 * 60 + 15].map((v) => +v.toFixed(9))).toEqual([36, 39, 54, 51])
  })
  it('f2-3 bars', () => {
    const s = splitBars(HT_DEFAULT)
    expect(s.direct.RE).toBeCloseTo(50, 9)
    expect(s.direct.small).toBeCloseTo(100, 9)
    expect(s.monitored.RE).toBeCloseTo(30, 9)
    expect(s.monitored.RB).toBeCloseTo(10, 9)
    expect(s.monitored.small).toBeCloseTo(110, 9)
    expect(s.extra).toBeCloseTo(10, 9)
  })
  it('regimes and worked example 2.5 (A = 12)', () => {
    expect(regimeOf(HT_DEFAULT, base, 12)).toBe('bank')
    expect(regimeOf(HT_DEFAULT, base, 25)).toBe('direct')
    expect(regimeOf(HT_DEFAULT, base, 15)).toBe('bank')
    expect(regimeOf(HT_DEFAULT, base, 5)).toBe('none')
    const c = contractOf(HT_DEFAULT, base, 'bank', 12)!
    expect(c.small).toBeCloseTo(83, 9)
    expect(c.RS).toBeCloseTo(103.75, 9)
    expect(c.RB).toBeCloseTo(10, 9)
    expect(c.RE).toBeCloseTo(36.25, 9)
    expect(c.gain!).toBeCloseTo(19.125, 9)
    const d = contractOf(HT_DEFAULT, base, 'direct', 25)!
    expect(d.RS).toBeCloseTo((1.125 * 75) / 0.9, 9)
    expect(d.RE).toBeCloseTo(150 - d.RS, 9)
  })
  it('edge cases', () => {
    expect(holmstromTirole({ ...HT_DEFAULT, pL: 0.9 }).problem).toBe('effort')
    expect(holmstromTirole({ ...HT_DEFAULT, b: 15 }).problem).toBe('monitoring')
    expect(holmstromTirole({ ...HT_DEFAULT, c: 0 }).IB).toBe(0)
    expect(holmstromTirole({ ...HT_DEFAULT, B: 40, R: 100 }).noDirect).toBe(true)
    expect(holmstromTirole({ ...HT_DEFAULT, R: 50, b: 20, c: 5 }).noBank).toBe(true)
    const wide = { ...HT_DEFAULT, R: 80, I: 30, c: 13, beta: 1 }
    const r = holmstromTirole(wide)
    expect(regimeOf(wide, r, 5)).toBe('bankOnly')
    expect(regimeOf({ ...HT_DEFAULT, pL: 0.95 }, holmstromTirole({ ...HT_DEFAULT, pL: 0.95 }), 10)).toBe('none')
    const bad = holmstromTirole({ ...HT_DEFAULT, pL: 0.95 })
    expect(Number.isFinite(bad.Abar)).toBe(false)
  })
})

describe('UC18 ch2 — f2-5 comparative statics in γ', () => {
  it('curve values', () => {
    expect(abarDirect(1.06)).toBeCloseTo(15.094, 3)
    expect(abarDirect(1.125)).toBeCloseTo(20, 9)
    expect(abarDirect(1.25)).toBeCloseTo(28, 9)
    expect(abarDirect(1.3)).toBeCloseTo(30.769, 3)
    expect(abarBank(1.06)).toBeCloseTo(1.604, 3)
    expect(abarBank(1.125)).toBeCloseTo(7, 9)
    expect(abarBank(1.25)).toBeCloseTo(15.8, 9)
    expect(abarBank(1.3)).toBeCloseTo(18.846, 3)
    expect(bandWidth(1.06)).toBeCloseTo(13.491, 3)
    expect(bandWidth(1.25)).toBeCloseTo(12.2, 9)
    expect(bandWidth(1.3)).toBeCloseTo(11.923, 3)
    expect(abarSlope(1.125)).toBeCloseTo(640 / 9, 9)
  })
  it('agrees with the general model', () => {
    for (const g of [1.06, 1.125, 1.25, 1.3]) {
      const r = holmstromTirole({ ...HT_DEFAULT, gamma: g })
      expect(r.Abar).toBeCloseTo(abarDirect(g), 9)
      expect(r.AbarBank).toBeCloseTo(abarBank(g), 9)
    }
  })
})
