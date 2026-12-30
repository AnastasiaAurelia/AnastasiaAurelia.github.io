import { describe, expect, it } from 'vitest'
import {
  SEQUEL_LOWER,
  SEQUEL_PVX,
  TV_DEFAULT,
  ZIZ_CFS,
  ZIZ_COMPONENTS,
  ZIZ_DEFAULT,
  componentSum,
  decide,
  highlightRates,
  npvCurve,
  sequelCall,
  sequelCurve,
  terminalGrowth,
  tvAt,
  tvCurve,
  tvGMax,
  tvTooClose,
  uniqueIrr,
  zizNpv,
  zizanic,
} from '../uc13/math-ch13'

describe('UC13 ch13 f13-2 free cash flow components', () => {
  it('components sum to the net free cash flows', () => {
    ZIZ_CFS.forEach((cf, i) => expect(componentSum(i)).toBeCloseTo(cf, 9))
    expect(17.94 + 16.6 + 0.3 - 0.1).toBeCloseTo(34.74, 9)
    expect(ZIZ_COMPONENTS).toHaveLength(6)
  })
})

describe('UC13 ch13 f13-3 NPV profile', () => {
  it('reference points', () => {
    const ref: [number, number][] = [
      [0, 8.02],
      [0.05, 3.715],
      [0.0721, 1.999],
      [0.08, 1.41],
      [0.095, 0.326],
      [0.1, -0.025],
      [0.15, -3.302],
      [0.2, -6.192],
    ]
    for (const [r, v] of ref) expect(zizNpv(r)).toBeCloseTo(v, 2)
  })
  it('IRR is 9.96 % and unique', () => {
    expect((uniqueIrr(ZIZ_CFS) as number) * 100).toBeCloseTo(9.96, 2)
  })
  it('highlighted points', () => {
    const h = highlightRates()
    const v = h.map((p) => zizNpv(p.rate / 100))
    expect(v[0]).toBeCloseTo(2.0, 2)
    expect(v[1]).toBeCloseTo(0.33, 2)
    expect(v[2]).toBeCloseTo(0, 6)
    expect(zizNpv(0.11011)).toBeCloseTo(-0.72, 2)
    expect(v[4]).toBeCloseTo(-1.22, 2)
  })
  it('curve has 81 points and one sign change', () => {
    const c = npvCurve()
    expect(c).toHaveLength(81)
    let flips = 0
    for (let i = 1; i < c.length; i++) if (Math.sign(c[i][1]) !== Math.sign(c[i - 1][1])) flips++
    expect(flips).toBe(1)
  })
})

describe('UC13 ch13 f13-4 sequel option', () => {
  it('lower bound and reference points', () => {
    expect(SEQUEL_PVX).toBeCloseTo(1.8846, 4)
    expect(SEQUEL_LOWER).toBeCloseTo(0.0654, 4)
    const ref: [number, number][] = [
      [1, 0.0657],
      [10, 0.1675],
      [20, 0.2976],
      [30, 0.4265],
      [40, 0.5528],
      [50, 0.6754],
      [60, 0.7936],
      [70, 0.9066],
      [80, 1.0138],
      [100, 1.2092],
    ]
    for (const [s, c] of ref) expect(sequelCall(s / 100)).toBeCloseTo(c, 3)
  })
  it('curve is increasing and never below the lower bound', () => {
    const c = sequelCurve()
    expect(c).toHaveLength(100)
    for (let i = 0; i < c.length; i++) {
      expect(c[i][1]).toBeGreaterThanOrEqual(SEQUEL_LOWER - 1e-9)
      if (i) expect(c[i][1]).toBeGreaterThan(c[i - 1][1])
    }
  })
})

describe('UC13 ch13 i13-1 whole decision', () => {
  it('default readouts', () => {
    const z = zizanic(ZIZ_DEFAULT)
    expect(z.rA * 100).toBeCloseTo(11.75, 2)
    expect(z.kE * 100).toBeCloseTo(14.53, 2)
    expect(z.wacc * 100).toBeCloseTo(11.01, 2)
    expect(z.npvA).toBeCloseTo(-1.22, 2)
    expect(z.npvW).toBeCloseTo(-0.72, 2)
    expect(z.newDebt).toBeCloseTo(15.96, 2)
    expect(z.pvTs).toBeCloseTo(1.07, 2)
    expect(z.apv).toBeCloseTo(-0.15, 2)
    expect(z.option).toBeCloseTo(0.68, 2)
    expect(z.totals[0]).toBeCloseTo(-0.545, 2)
    expect(z.totals[1]).toBeCloseTo(-0.05, 2)
    expect(z.totals[2]).toBeCloseTo(0.52, 2)
    expect(z.decisions).toEqual(['reject', 'reject', 'accept'])
    expect((z.irr as number) * 100).toBeCloseTo(9.96, 2)
    expect(z.npvZero).toBeCloseTo(8.02, 2)
  })
  it('WACC identity', () => {
    const z = zizanic(ZIZ_DEFAULT)
    const p = ZIZ_DEFAULT
    expect(z.wacc).toBeCloseTo(p.w * p.kD * 0.6 + (1 - p.w) * z.kE, 12)
  })
  it('taxing the salvage', () => {
    const z = zizanic({ ...ZIZ_DEFAULT, taxSalvage: true })
    expect(z.npvA).toBeCloseTo(-1.51, 2)
  })
  it('no extra debt: APV equals NPV', () => {
    const z = zizanic({ ...ZIZ_DEFAULT, w: 0 })
    expect(z.noExtraDebt).toBe(true)
    expect(z.wacc).toBeCloseTo(z.rA, 12)
    expect(z.newDebt).toBe(0)
    expect(z.pvTs).toBe(0)
    expect(z.apv).toBeCloseTo(z.npvA, 12)
  })
  it('asset beta below about 1.06 makes the all-equity NPV positive; volatility ~54 % flips the WACC total', () => {
    expect(zizanic({ ...ZIZ_DEFAULT, beta: 1.05 }).npvA).toBeGreaterThan(0)
    expect(zizanic({ ...ZIZ_DEFAULT, beta: 1.07 }).npvA).toBeLessThan(0)
    expect(zizanic({ ...ZIZ_DEFAULT, sigma: 0.53 }).totals[1]).toBeLessThan(0)
    expect(zizanic({ ...ZIZ_DEFAULT, sigma: 0.55 }).totals[1]).toBeGreaterThan(0)
  })
  it('indifferent at zero to two decimals', () => {
    expect(decide(0.004)).toBe('indifferent')
    expect(decide(-0.004)).toBe('indifferent')
    expect(decide(0.006)).toBe('accept')
  })
  it('all outputs finite across the control ranges', () => {
    for (const beta of [0.4, 1.6])
      for (const w of [0, 0.4])
        for (const sigma of [0.2, 0.8]) {
          const z = zizanic({ ...ZIZ_DEFAULT, beta, w, sigma })
          for (const v of [z.rA, z.kE, z.wacc, z.npvA, z.npvW, z.apv, z.option, ...z.totals]) expect(Number.isFinite(v)).toBe(true)
        }
  })
})

describe('UC13 ch13 i13-2 terminal value and growth', () => {
  it('default readouts', () => {
    const r = terminalGrowth(TV_DEFAULT)
    if (!r.ok) throw new Error('expected ok')
    expect(r.tv).toBeCloseTo(668.57, 2)
    expect(r.flat).toBeCloseTo(600, 9)
    expect(r.change).toBeCloseTo(68.57, 2)
    expect(r.roa * 100).toBeCloseTo(12, 9)
    expect(r.eva).toBeCloseTo(10, 9)
    expect(r.tvOverEbit).toBeCloseTo(6.69, 2)
    expect(r.tvOverNa).toBeCloseTo(1.34, 2)
    expect(r.nStar).toBeCloseTo(660, 6)
    expect(r.pv).toBeCloseTo(415.13, 2)
    expect(r.status).toBe('adds')
  })
  it('threshold: TV is the same for every g at NA = N*', () => {
    for (const g of [0, 0.03, 0.07]) expect(tvAt(60, 660, 0.1, g)).toBeCloseTo(600, 9)
    const r = terminalGrowth({ ...TV_DEFAULT, na: 660 })
    expect(r.ok && r.status).toBe('neutral')
  })
  it('status between x/k and N*, and above N*', () => {
    const t = terminalGrowth({ ...TV_DEFAULT, na: 630 })
    expect(t.ok && t.eva).toBeLessThan(0)
    expect(t.ok && t.status).toBe('timing')
    const d = terminalGrowth({ ...TV_DEFAULT, na: 700 })
    expect(d.ok && d.status).toBe('destroys')
    expect(d.ok && d.change).toBeLessThan(0)
  })
  it('Exercise 4: EBIT 80, NA 300, t 40 %, k 9 %, g 2 %', () => {
    const r = terminalGrowth({ k: 0.09, g: 0.02, t: 0.4, ebit: 80, na: 300, horizon: 4 })
    if (!r.ok) throw new Error('expected ok')
    expect(r.flat).toBeCloseTo(48 / 0.09, 6)
    expect(r.tv).toBeCloseTo(((1.02 * 48 - 6) / 0.07), 6)
  })
  it('g too close to k hides the numbers', () => {
    expect(tvTooClose(0.1, 0.0975)).toBe(true)
    expect(tvTooClose(0.1, 0.097)).toBe(false)
    expect(terminalGrowth({ ...TV_DEFAULT, g: 0.0975 }).ok).toBe(false)
    expect(terminalGrowth({ ...TV_DEFAULT, k: 0.06, g: 0.08 }).ok).toBe(false)
    expect(tvAt(60, 500, 0.06, 0.06)).toBeNull()
  })
  it('chart range', () => {
    expect(tvGMax(0.1, 0.03)).toBeCloseTo(0.08, 12)
    expect(tvGMax(0.06, 0.03)).toBeCloseTo(0.055, 12)
    const c = tvCurve(60, 500, 0.1, 0.08)
    expect(c).toHaveLength(81)
    expect(c[0]).toEqual([0, 600])
    for (const [, v] of c) expect(Number.isFinite(v)).toBe(true)
  })
})
