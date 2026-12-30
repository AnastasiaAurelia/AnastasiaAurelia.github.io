import { describe, expect, it } from 'vitest'
import { BREAD, EXAMPLE_C, F63, growthFactor, indexes, link, parseEntry, tabletSeries, threeCounts, withConstantRelativePrice } from '../uc18/math-ch06'

describe('UC18 ch6 — three counts', () => {
  it('bread economy', () => {
    const t = threeCounts(BREAD)
    expect(t.valueAdded).toEqual([40, 60, 120])
    expect(t.profit).toEqual([10, 25, 40])
    expect([t.gdpFinal, t.gdpValueAdded, t.gdpIncome]).toEqual([220, 220, 220])
    expect(t.wages).toBe(145)
    expect(t.profits).toBe(75)
    expect(t.sumRevenues).toBe(360)
    expect(t.doubleCounted).toBe(140)
    expect(t.agree).toBe(true)
  })
  it('counts agree with losses and negative value added', () => {
    const t = threeCounts({ R: [40, 30, 220], W: [90, 35, 80] })
    expect(t.profit[0]).toBe(-50)
    expect(t.valueAdded[1]).toBe(-10)
    expect(t.agree).toBe(true)
    expect(t.gdpValueAdded).toBe(220)
  })
})

describe('UC18 ch6 — f6-2 tablets', () => {
  it('series', () => {
    const s = tabletSeries()
    expect(s.nominal).toEqual([50000, 60500, 75900])
    expect(s.real).toEqual([55000, 60500, 72600])
    expect(s.gap).toEqual([-5000, 0, 3300])
    expect(s.deflator[0]).toBeCloseTo(90.91, 2)
    expect(s.deflator[1]).toBeCloseTo(100, 12)
    expect(s.deflator[2]).toBeCloseTo(104.55, 2)
  })
})

describe('UC18 ch6 — f6-3 and i6-2 example C', () => {
  it('growth-factor curve', () => {
    const f = (r: number) => growthFactor(r, F63.A, F63.B)
    expect(f(0)).toBeCloseTo(1.02, 12)
    expect(f(12)).toBeCloseTo(462 / 220, 12)
    expect(f(10)).toBeCloseTo(2.01, 12)
    expect(f(60 / 11)).toBeCloseTo(1.7188, 4)
    expect(f(10) - f(60 / 11)).toBeCloseTo(0.2912, 4)
    expect((f(10) + f(60 / 11)) / 2).toBeCloseTo(1.8644, 4)
  })
  it('defaults', () => {
    const x = indexes(EXAMPLE_C)
    expect(x.chain[0]).toBe(100)
    expect(x.chain[1]).toBeCloseTo(186.44, 2)
    expect(x.chain[2]).toBeCloseTo(295.96, 2)
    expect(x.fixed1[1]).toBeCloseTo(201.0, 2)
    expect(x.fixed1[2]).toBeCloseTo(351.5, 2)
    expect(x.fixed3[1]).toBeCloseTo(160.24, 2)
    expect(x.fixed3[2]).toBeCloseTo(249.18, 2)
    expect(x.links[0].L).toBeCloseTo(2.01, 4)
    expect(x.links[0].Pa).toBeCloseTo(1.7188, 4)
    expect(x.links[0].g).toBeCloseTo(1.8644, 4)
    expect(x.links[1].L).toBeCloseTo(1.6198, 4)
    expect(x.links[1].Pa).toBeCloseTo(1.5551, 4)
    expect(x.links[1].g).toBeCloseTo(1.5874, 4)
    expect(x.growth.fixed1).toBeCloseTo(251.5, 2)
    expect(x.growth.fixed3).toBeCloseTo(149.18, 2)
    expect(x.growth.chain).toBeCloseTo(195.96, 2)
    expect(x.spread).toBeCloseTo(102.32, 2)
    expect(link(EXAMPLE_C, 0).L).toBeCloseTo(2.01, 12)
  })
  it('constant relative price: all series coincide', () => {
    const x = indexes(withConstantRelativePrice(EXAMPLE_C))
    expect(x.maxDiff).toBeLessThan(1e-9)
    expect(x.fixedDiff).toBeLessThan(0.005)
  })
})

describe('UC18 ch6 — table entry validation', () => {
  it('rejects blank, zero, negative, text', () => {
    for (const raw of ['', '  ', '0', '-3', 'abc']) expect(parseEntry(raw)).toEqual({ ok: false, message: 'Enter a positive number' })
    expect(parseEntry('1001').ok).toBe(false)
    expect(parseEntry('1,000')).toEqual({ ok: true, value: 1000 })
    expect(parseEntry('42')).toEqual({ ok: true, value: 42 })
  })
})
