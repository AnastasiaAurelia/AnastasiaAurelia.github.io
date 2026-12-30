import { describe, expect, it } from 'vitest'
import { ADI, BRIGHT, SCENARIOS, TARN_DEFAULT, XYZ_DEFAULT, adiPrice, breakEvenMargin, brightwater, growthVerdict, scenarioValues, tarn, terminalValue, xyz, zeroCrossing } from '../uc13/math-ch12'

describe('UC13 ch12 f12-1 scenarios', () => {
  it('five scenarios', () => {
    const tv = [40.8, 94.3, 80.7, 25.5, 40.4]
    const firm = [63.5, 117.0, 103.4, 48.2, 63.1]
    const stock = [33.5, 87.0, 73.4, 18.2, 33.1]
    SCENARIOS.forEach((s, i) => {
      const v = scenarioValues(s)
      expect(v.pv5).toBeCloseTo(22.71, 2)
      expect(v.pvtv).toBeCloseTo(tv[i], 1)
      expect(v.firm).toBeCloseTo(firm[i], 1)
      expect(v.stock).toBeCloseTo(stock[i], 1)
    })
    const g = (a: number, b: number) => scenarioValues(SCENARIOS[a]).stock - scenarioValues(SCENARIOS[b]).stock
    expect(g(1, 2)).toBeCloseTo(13.6, 1)
    expect(g(4, 3)).toBeCloseTo(14.9, 1)
  })
})

describe('UC13 ch12 f12-2 terminal value against g', () => {
  it('curve values', () => {
    expect(terminalValue(0.1, 0, 0.13)).toBeCloseTo(148.8, 1)
    expect(terminalValue(0.1, 0.05, 0.13)).toBeCloseTo(173.8, 1)
    expect(terminalValue(0.1, 0.1, 0.13)).toBeCloseTo(282.4, 1)
    expect(terminalValue(0.05, 0, 0.13)).toBeCloseTo(74.4, 1)
    expect(terminalValue(0.05, 0.05, 0.13)).toBeCloseTo(46.9, 1)
    expect(terminalValue(0.05, 0.1, 0.13)).toBeCloseTo(-72.1, 1)
  })
  it('break-even margin makes TV independent of g; zero crossing at 8.2 %', () => {
    const a = breakEvenMargin()
    expect(a).toBeCloseTo(0.07615, 5)
    for (const g of [0, 0.03, 0.07, 0.1]) expect(terminalValue(a, g, 0.13)).toBeCloseTo(113.3, 1)
    expect((zeroCrossing(0.05) as number) * 100).toBeCloseTo(8.2, 1)
    expect(zeroCrossing(0.1)).toBeNull()
    expect(terminalValue(0.1, 0.13, 0.13)).toBeNull()
  })
})

describe('UC13 ch12 i12-1 XYZ explorer', () => {
  it('default readouts', () => {
    const r = xyz(XYZ_DEFAULT)
    if (!r.ok) throw new Error('expected ok')
    expect(r.tv).toBeCloseTo(173.81, 2)
    expect(r.pvtv).toBeCloseTo(94.34, 2)
    expect(r.firm).toBeCloseTo(117.05, 2)
    expect(r.stock).toBeCloseTo(87.05, 2)
    expect(r.flatTv).toBeCloseTo(148.75, 2)
    expect(r.ratio * 100).toBeCloseTo(15.11, 2)
    expect(r.threshold * 100).toBeCloseTo(11.5, 2)
    expect(r.verdict).toBe('adds')
  })
  it('scenario 4 and the verdicts', () => {
    const r = xyz({ alpha: 0.05, g: 0.05, k: 0.13 })
    if (!r.ok) throw new Error('expected ok')
    expect(r.tv).toBeCloseTo(46.91, 2)
    expect(r.stock).toBeCloseTo(18.17, 2)
    expect(r.verdict).toBe('destroys')
    const z = xyz({ alpha: 0.1, g: 0, k: 0.13 })
    if (!z.ok) throw new Error('expected ok')
    expect(z.verdict).toBe('neutral')
    expect(growthVerdict(0.05, 0.115, 0.115)).toBe('neutral')
  })
  it('g at or above k is reported, never infinite', () => {
    expect(xyz({ alpha: 0.1, g: 0.12, k: 0.08 }).ok).toBe(false)
    expect(xyz({ alpha: 0.1, g: 0.08, k: 0.08 }).ok).toBe(false)
  })
})

describe('UC13 ch12 f12-3 ADI multiples', () => {
  it('prices', () => {
    const want = [18.5, 18.0, 22.4, 23.0]
    ADI.bars.forEach((b, i) => expect(adiPrice(b.equity)).toBeCloseTo(want[i], 1))
  })
})

describe('UC13 ch12 i12-2 Tarn Tools', () => {
  it('default readouts', () => {
    const r = tarn(TARN_DEFAULT)
    if (!r.ok) throw new Error('expected ok')
    expect(r.pv).toBeCloseTo(21.32, 2)
    expect(r.pvtv).toBeCloseTo(93.2, 2)
    expect(r.firm).toBeCloseTo(114.52, 2)
    expect(r.equity).toBeCloseTo(94.52, 2)
    expect(r.price).toBeCloseTo(47.26, 2)
    expect(r.premium).toBeCloseTo(136.3, 1)
    expect(r.ratio * 100).toBeCloseTo(19.5, 1)
    expect(r.threshold * 100).toBeCloseTo(9.91, 2)
    expect(r.verdict).toBe('adds')
  })
  it('other scenarios and sensitivities', () => {
    const price = (sc: 'a' | 'b' | 'c', w: number, k: number) => {
      const r = tarn({ sc, w, k })
      if (!r.ok) throw new Error('expected ok')
      return r.price
    }
    expect(price('b', 0.25, 0.11)).toBeCloseTo(29.03, 2)
    expect(price('a', 0.25, 0.11)).toBeCloseTo(4.16, 2)
    expect(price('c', 0.1, 0.11)).toBeCloseTo(63.02, 2)
    expect(price('c', 0.25, 0.12)).toBeCloseTo(37.5, 2)
    expect(price('c', 0.25, 0.1)).toBeCloseTo(61.92, 2)
    expect(price('c', 0.24, 0.11) - price('c', 0.25, 0.11)).toBeCloseTo(1.05, 1)
    const a = tarn({ sc: 'a', w: 0.25, k: 0.11 })
    if (!a.ok) throw new Error('expected ok')
    expect(a.ratio * 100).toBeCloseTo(9.0, 1)
    expect(a.verdict).toBe('destroys')
  })
  it('k at or below the growth rate is rejected', () => {
    expect(tarn({ sc: 'c', w: 0.25, k: 0.06 }).ok).toBe(false)
    expect(tarn({ sc: 'c', w: 0.25, k: 0.05 }).ok).toBe(false)
  })
  it('negative equity is reported as computed', () => {
    const r = tarn({ sc: 'a', w: 0.4, k: 0.14 })
    if (!r.ok) throw new Error('expected ok')
    expect(Number.isFinite(r.equity)).toBe(true)
    expect(r.negative).toBe(r.equity < 0)
  })
})

describe('UC13 ch12 f12-4 Brightwater APV', () => {
  it('bridge', () => {
    const b = brightwater()
    expect(BRIGHT.kA).toBeCloseTo(0.104, 12)
    expect(b.pvFcf).toBeCloseTo(265.73, 2)
    expect(b.pvtv).toBeCloseTo(712.92, 2)
    expect(b.unlevered).toBeCloseTo(978.65, 2)
    expect(b.pvShield5).toBeCloseTo(65.38, 2)
    expect(b.pvShieldAfter).toBeCloseTo(67.06, 2)
    expect(b.apv).toBeCloseTo(1111.09, 2)
    expect(b.equity).toBeCloseTo(961.09, 2)
    expect(b.perShare).toBeCloseTo(9.61, 2)
  })
  it('stress case', () => {
    const s = brightwater(true)
    expect(s.apv).toBeCloseTo(931.36, 1)
    expect(s.perShare).toBeCloseTo(7.81, 2)
  })
})
