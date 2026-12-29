import { describe, expect, it } from 'vitest'
import { F63_POINTS, I61_DEFAULT, f61, f62, f63Bands, fitBeer, fmtP, i61, marginOf } from '../uc09/math-ch06'

describe('UC09 ch06 — i6-1 slope interval', () => {
  it('defaults', () => {
    const r = i61(I61_DEFAULT.n, I61_DEFAULT.s, I61_DEFAULT.sdx, I61_DEFAULT.conf)
    expect(r.sxx).toBeCloseTo(24.0, 2)
    expect(r.se).toBeCloseTo(202.1, 1)
    expect(r.df).toBe(48)
    expect(r.tStar).toBeCloseTo(2.0106, 4)
    expect(r.margin).toBeCloseTo(406.35, 1)
    expect(r.lo).toBeCloseTo(1258.6, 0)
    expect(r.hi).toBeCloseTo(2071.4, 0)
    expect(r.excludesZero).toBe(true)
    expect(r.ratio).toBeCloseTo(1, 12)
  })
  it('n = 190 roughly halves the margin; higher confidence widens; large noise includes 0', () => {
    expect(marginOf(190, 990.1, 0.69985, 0.95).margin).toBeCloseTo(203.0, 0)
    expect(marginOf(50, 990.1, 0.69985, 0.99).margin).toBeGreaterThan(marginOf(50, 990.1, 0.69985, 0.95).margin)
    expect(marginOf(50, 990.1, 0.69985, 0.9).margin).toBeLessThan(marginOf(50, 990.1, 0.69985, 0.95).margin)
    expect(i61(50, 2000, 0.1, 0.95).excludesZero).toBe(false)
  })
})

describe('UC09 ch06 — beer regressions', () => {
  it('full model (i6-2 defaults)', () => {
    const f = fitBeer(['hops', 'malt', 'advertising', 'bitterness', 'investment']) as NonNullable<ReturnType<typeof fitBeer>>
    expect(f.r2).toBeCloseTo(0.879, 3)
    expect(f.adjR2).toBeCloseTo(0.8652, 4)
    expect(f.s).toBeCloseTo(558.94, 2)
    expect(f.df).toBe(44)
    expect(f.tStar).toBeCloseTo(2.0154, 4)
    const t = (v: string) => f.terms.find((x) => x.variable === v) as (typeof f.terms)[number]
    expect(t('malt').b).toBeCloseTo(1319.27, 1)
    expect(t('malt').se).toBeCloseTo(161.08, 1)
    expect(t('malt').lo).toBeCloseTo(994.64, 1)
    expect(t('malt').hi).toBeCloseTo(1643.9, 1)
    expect(t('advertising').b).toBeCloseTo(0.04931, 5)
    expect(t('advertising').se).toBeCloseTo(0.00483, 5)
    expect(t('hops').b).toBeCloseTo(37.344, 2)
    expect(t('hops').p).toBeCloseTo(0.3843, 4)
    expect(t('bitterness').b).toBeCloseTo(-63.168, 2)
    expect(t('bitterness').p).toBeCloseTo(0.4513, 4)
    expect(t('investment').b).toBeCloseTo(53.23, 2)
    expect(t('investment').p).toBeCloseTo(0.6912, 4)
  })
  it('presets: malt + advertising; bitterness only; empty', () => {
    const m = fitBeer(['advertising', 'malt']) as NonNullable<ReturnType<typeof fitBeer>>
    expect(m.r2).toBeCloseTo(0.8766, 4)
    expect(m.adjR2).toBeCloseTo(0.8713, 4)
    expect(m.s).toBeCloseTo(546.16, 2)
    expect(m.df).toBe(47)
    expect(m.terms[0].b).toBeCloseTo(-14161.98, 1)
    expect(m.terms[1].b).toBeCloseTo(1401.13, 1)
    expect(m.terms[1].lo).toBeCloseTo(1171.25, 1)
    expect(m.terms[1].hi).toBeCloseTo(1631.01, 1)
    expect(m.terms[2].lo).toBeCloseTo(0.04002, 5)
    expect(m.terms[2].hi).toBeCloseTo(0.05893, 5)
    const b = fitBeer(['bitterness']) as NonNullable<ReturnType<typeof fitBeer>>
    expect(b.r2).toBeCloseTo(0.1961, 4)
    expect(b.adjR2).toBeCloseTo(0.1793, 4)
    expect(b.s).toBeCloseTo(1379.27, 2)
    expect(b.terms[1].b).toBeCloseTo(-369.67, 2)
    expect(b.terms[1].lo).toBeCloseTo(-586.9, 1)
    expect(fitBeer([])).toBeNull()
    expect(fmtP(0.00001)).toBe('< 0.0001')
    expect(fmtP(0.38432)).toBe('0.3843')
  })
  it('f6-1 per-sd intervals', () => {
    const rows = f61()
    expect(rows.map((r) => r.variable)).toEqual(['malt', 'advertising', 'hops', 'bitterness', 'investment'])
    const by = Object.fromEntries(rows.map((r) => [r.variable, r]))
    expect(by.malt.c).toBeCloseTo(923.3, 1)
    expect(by.malt.lo).toBeCloseTo(696.1, 1)
    expect(by.malt.hi).toBeCloseTo(1150.5, 1)
    expect(by.advertising.c).toBeCloseTo(838.8, 1)
    expect(by.hops.c).toBeCloseTo(111.5, 1)
    expect(by.hops.lo).toBeCloseTo(-144.2, 1)
    expect(by.bitterness.c).toBeCloseTo(-115.2, 1)
    expect(by.investment.hi).toBeCloseTo(195.0, 1)
    expect(rows.filter((r) => r.excludesZero).map((r) => r.variable)).toEqual(['malt', 'advertising'])
  })
  it('f6-2 bitterness in five models', () => {
    const r = f62()
    const exp = [
      [-369.67, -586.9, -152.44, 48],
      [-641.94, -914.81, -369.06, 47],
      [-63.17, -230.66, 104.33, 44],
      [-59.18, -223.8, 105.44, 45],
      [-5.65, -109.7, 98.4, 46],
    ]
    r.forEach((m, i) => {
      expect(m.b).toBeCloseTo(exp[i][0], 1)
      expect(m.lo).toBeCloseTo(exp[i][1], 1)
      expect(m.hi).toBeCloseTo(exp[i][2], 1)
      expect(m.df).toBe(exp[i][3])
    })
    expect(r.map((m) => m.significant)).toEqual([true, true, false, false, false])
  })
  it('f6-3 bands', () => {
    expect(F63_POINTS).toHaveLength(24)
    const a = f63Bands(130000)
    const b = f63Bands(190000)
    expect(a.fit).toBeCloseTo(2077.8, 0)
    expect(b.fit).toBeCloseTo(5046.3, 0)
    const mid = f63Bands(170000)
    expect(mid.pred).toBeGreaterThan(mid.conf * 3)
    expect(f63Bands(130000).conf).toBeGreaterThan(f63Bands(160000).conf)
    expect(f63Bands(190000).conf).toBeGreaterThan(f63Bands(160000).conf)
  })
})
