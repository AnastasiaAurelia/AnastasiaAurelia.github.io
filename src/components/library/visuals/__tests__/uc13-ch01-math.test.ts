import { describe, expect, it } from 'vitest'
import { APEX, APEX_PRINTED_GROWTH, F11_BARS, F11_RAW, F13, I11_DEFAULT, I12_APEX, I12_MARLOW, INDUSTRIES, apexAssetGrowth, apexGStar, cobweb, fixedPoint, forecast, growth, isoRoaCurve, iterate, pct, roaPct } from '../uc13/math-ch01'

describe('UC13 ch1 f1-1 common-size bars', () => {
  it('every bar sums to 100 and rounds to the printed percentages', () => {
    for (const b of F11_BARS) {
      expect(b.assets.reduce((a, v) => a + v, 0)).toBeCloseTo(100, 9)
      expect(b.funding.reduce((a, v) => a + v, 0)).toBeCloseTo(100, 9)
    }
    const r1 = (v: number[]) => v.map((x) => Number(x.toFixed(1)))
    expect(r1(F11_BARS[0].assets)).toEqual([35.4, 39.3, 25.3])
    expect(r1(F11_BARS[0].funding)).toEqual([33.5, 28.9, 37.5])
    expect(r1(F11_BARS[1].assets)).toEqual([38.6, 35.7, 25.7])
    expect(r1(F11_BARS[1].funding)).toEqual([28.3, 34.4, 37.3])
  })
  it('raw items add to the printed totals', () => {
    for (const s of [F11_RAW.pg, F11_RAW.sector]) {
      expect(s.assets.reduce((a, v) => a + v, 0)).toBe(s.total)
      expect(s.funding.reduce((a, v) => a + v, 0)).toBe(s.total)
    }
  })
  it('percent helper reproduces the totals', () => {
    expect(pct([32113], F11_RAW.pg.total)[0]).toBeCloseTo(100, 9)
    expect(pct([4404], F11_RAW.sector.total)[0]).toBeCloseTo(100, 9)
  })
})

describe('UC13 ch1 f1-2 ROA map', () => {
  it('has eleven industries and ROA is margin x turnover', () => {
    expect(INDUSTRIES).toHaveLength(11)
    const k = INDUSTRIES.find((i) => i.letter === 'K')!
    expect(roaPct(k.margin, k.turnover)).toBeCloseTo(6.8158, 4)
  })
  it('iso-ROA curves keep ROA constant and are cut at turnover 7', () => {
    for (const roa of [2.5, 5, 10, 20]) {
      const curve = isoRoaCurve(roa)
      for (const [x, y] of curve) {
        expect(y).toBeLessThanOrEqual(7 + 1e-9)
        expect(roaPct(x, y)).toBeCloseTo(roa, 9)
      }
      expect(curve[curve.length - 1][0]).toBe(28)
    }
    expect(isoRoaCurve(2.5)[0][0]).toBeCloseTo(0.8, 9)
    expect(isoRoaCurve(20)[0][0]).toBeCloseTo(20 / 7, 9)
  })
})

describe('UC13 ch1 f1-3 / i1-1 bank-loan plug (Worked example 1.4)', () => {
  it('defaults', () => {
    const f = forecast(I11_DEFAULT)
    expect(f.a1).toBeCloseTo(2980, 9)
    expect(f.sl1).toBeCloseTo(600, 9)
    expect(f.k).toBeCloseTo(0.42, 12)
    expect(f.bStar).toBeCloseTo(804.636, 3)
    expect(f.need).toBeCloseTo(104.636, 3)
    expect(f.ni).toBeCloseTo(458.94, 2)
    expect(f.nw1).toBeCloseTo(1575.36, 2)
    expect(f.leverage).toBeCloseTo(1.89, 2)
    expect(f.gStar).toBeCloseTo(0.17575, 4)
    expect(f.check).toBeCloseTo(0, 9)
    expect(f.iterates.map((v) => Number(v.toFixed(2)))).toEqual([801.12, 804.52, 804.63, 804.64])
    expect(f.changes[0]).toBeCloseTo(101.12, 2)
    expect(f.note).toBeNull()
  })
  it('cobweb matches the chapter', () => {
    expect(F13.c).toBeCloseTo(777.6, 9)
    expect(F13.slope).toBeCloseTo(0.0336, 12)
    expect(fixedPoint(F13.c, F13.slope)).toBeCloseTo(804.636, 3)
    const pts = cobweb(F13.c, F13.slope, F13.b0, 690, 3)
    expect(pts[1][1]).toBeCloseTo(801.12, 2)
    expect(pts[2]).toEqual([pts[1][1], pts[1][1]])
    expect(pts[3][1]).toBeCloseTo(804.5176, 3)
    expect(pts[pts.length - 1][1]).toBeCloseTo(804.632, 3)
    expect(iterate(1080, 0.42, 720, 0.08, 700, 1)[0]).toBeCloseTo(801.12, 9)
  })
  it('negative plug: surplus, loan floored at 0, identity still holds', () => {
    const f = forecast({ g: 0, d: 0, m: 0.25, r: 0.08, p: 0.2 })
    expect(f.bStar!).toBeLessThan(0)
    expect(f.loan).toBe(0)
    expect(f.surplus).toBeCloseTo(-f.bStar!, 9)
    expect(f.check).toBeCloseTo(0, 9)
  })
  it('growth well above g* is flagged; no NaN anywhere in the ranges', () => {
    expect(forecast({ ...I11_DEFAULT, g: 0.6, d: 1 }).note).toBe('growth-above')
    for (const g of [0, 0.3, 0.6]) for (const d of [0, 0.5, 1]) for (const m of [0.05, 0.25]) for (const r of [0, 0.2]) for (const p of [0, 0.2]) {
      const f = forecast({ g, d, m, r, p })
      expect(Number.isFinite(f.bStar!)).toBe(true)
      expect(Number.isFinite(f.nw1)).toBe(true)
      expect(f.check).toBeCloseTo(0, 6)
    }
  })
})

describe('UC13 ch1 i1-2 sustainable growth', () => {
  it('Apex 1992 preset', () => {
    const g = growth(I12_APEX)
    expect(g.roe).toBeCloseTo(0.3374, 3)
    expect(g.gStar).toBeCloseTo(0.1349, 3)
    expect(g.q!).toBeCloseTo(0.52, 2)
    expect(g.status).toBe('cash-cow-like')
    expect(g.gap).toBeCloseTo(-4.1, 1)
  })
  it('Marlow preset', () => {
    const g = growth(I12_MARLOW)
    expect(g.roe).toBeCloseTo(0.2929, 3)
    expect(g.gStar).toBeCloseTo(0.1757, 3)
    expect(g.q!).toBeCloseTo(1.14, 2)
    expect(g.status).toBe('close to sustainable')
  })
  it('band edges and g* = 0', () => {
    const base = { m: 0.1, t: 1, lam: 2, d: 0.5, g: 0 }
    const gs = growth(base).gStar
    expect(growth({ ...base, g: 0.75 * gs }).status).toBe('close to sustainable')
    expect(growth({ ...base, g: 1.25 * gs }).status).toBe('close to sustainable')
    expect(growth({ ...base, g: 1.26 * gs }).status).toBe('finance-junkie-like')
    const none = growth({ ...base, d: 1, g: 0.05 })
    expect(none.q).toBeNull()
    expect(none.status).toBe('finance-junkie-like')
    expect(none.logs[0]).toBeNull()
  })
})

describe('UC13 ch1 f1-4 Apex', () => {
  it('asset growth and g* as printed', () => {
    // 1989: 1,611.3 / 1,510.9 - 1 = 6.645 %, printed as 6.7 in the chapter (the figure shows the printed value).
    expect(apexAssetGrowth().map((v) => Number(v.toFixed(1)))).toEqual([6.6, 15.6, 12.3, 13.4])
    apexAssetGrowth().forEach((v, i) => expect(Math.abs(v - APEX_PRINTED_GROWTH[i])).toBeLessThan(0.06))
    expect(apexGStar().map((v) => Number(v.toFixed(1)))).toEqual([12.6, 13.4, 13.5, 13.5])
    const above = apexAssetGrowth().map((v, i) => v > apexGStar()[i])
    expect(above).toEqual([false, true, false, false])
    expect(APEX.years).toHaveLength(4)
  })
})
