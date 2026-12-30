import { describe, expect, it } from 'vitest'
import { F53_FACES, F54_START, I51_DEFAULT, I52_DEFAULT, cutoff, debtCost, debtRaised, debtRatio, equityCost, f51, fcf, gainBad, gainGood, pecking, peckingYear } from '../uc13/math-ch05'

describe('UC13 ch5 f5-1 / f5-2 XYZ', () => {
  it('three bars', () => {
    const o = f51()
    expect(o.s).toBeCloseTo(0.1, 12)
    expect(o.internal).toBeCloseTo(158, 9)
    expect(o.equity).toBeCloseTo(153, 9)
    expect(o.keptNpv).toBeCloseTo(3, 9)
    expect(o.transferred).toBeCloseTo(5, 9)
    expect(o.trueShareValue).toBeCloseTo(17, 9)
  })
  it('gain lines and cutoff', () => {
    const e = (i: number) => gainGood(i, 150, 100, 20)
    ;[[0, 20], [8, 8.667], [12, 3], [14, 0.1667], [16, -2.667], [18, -5.5], [20, -8.333]].forEach(([i, v]) => expect(e(i)).toBeCloseTo(v, 3))
    expect(cutoff(150, 100, 20)).toBeCloseTo(14.1176, 4)
    expect(cutoff(150, 100, 20)).toBeCloseTo(2400 / 170, 12)
    expect(20 - 18 - e(18)).toBeCloseTo(7.5, 9)
  })
})

describe('UC13 ch5 i5-1 pecking regimes', () => {
  it('default is pooling', () => {
    const o = pecking(I51_DEFAULT)
    expect(o.abar).toBeCloseTo(100, 9)
    expect(o.vm).toBeCloseTo(120, 9)
    expect(o.s * 100).toBeCloseTo(10, 9)
    expect(o.npv).toBe(8)
    expect(o.gg).toBeCloseTo(3, 9)
    expect(o.gb).toBeCloseTo(13, 9)
    expect(o.star).toBeCloseTo(14.12, 2)
    expect(o.status.kind).toBe('pooling')
    expect(gainBad(12, 50, 100, 20)).toBeCloseTo(13, 9)
  })
  it('I = 18 gives underinvestment', () => {
    const o = pecking({ ...I51_DEFAULT, i: 18 })
    expect(o.status.kind).toBe('separating')
    if (o.status.kind === 'separating') {
      expect(o.status.announce).toBe(70)
      expect(o.status.change).toBeCloseTo(-0.3, 9)
      expect(o.status.badGain).toBe(2)
      expect(o.status.badCannot).toBe(false)
    }
  })
  it('edge cases', () => {
    expect(pecking({ ...I51_DEFAULT, ag: 50 }).status.kind).toBe('invalid')
    expect(pecking({ ...I51_DEFAULT, ag: 40, ab: 50 }).status.kind).toBe('invalid')
    expect(pecking({ ...I51_DEFAULT, i: 20 }).status.kind).toBe('noNpv')
    expect(pecking({ ...I51_DEFAULT, i: 25 }).status.kind).toBe('noNpv')
    expect(pecking({ ag: 150, ab: 0, p: 0.05, pv: 60, i: 25 }).status.kind).not.toBe('invalid')
    const big = pecking({ ag: 100, ab: 0, p: 0.05, pv: 1, i: 0.5 })
    expect(Number.isFinite(big.s)).toBe(true)
    // outlay at least the post-issue value, with positive NPV: PV 60, Abar 5 + 60 = 65 → needs I >= 65 but NPV needs I < 60 → s < 1 always when NPV > 0
    expect(pecking({ ag: 100, ab: 0, p: 0.05, pv: 60, i: 59 }).s).toBeLessThan(1)
  })
  it('even the bad type cannot raise it', () => {
    const o = pecking({ ag: 300, ab: 0, p: 0.5, pv: 40, i: 39 })
    expect(o.status.kind).toBe('separating')
    if (o.status.kind === 'separating') expect(o.status.badCannot).toBe(false)
    const q = pecking({ ag: 300, ab: 0, p: 0.95, pv: 60, i: 59 })
    if (q.status.kind === 'separating') expect(q.status.badCannot).toBe(q.status.announce <= 59)
  })
})

describe('UC13 ch5 f5-3 underpricing by claim', () => {
  it('raised amounts', () => {
    expect(F53_FACES.map((f) => Number(debtRaised(f).toFixed(2)))).toEqual([70, 80.45, 98.64])
  })
  it('debt and equity costs', () => {
    expect(F53_FACES.map((f) => Number(debtCost(f).toFixed(2)))).toEqual([0, 10.45, 28.64])
    expect(F53_FACES.map((f) => Number(equityCost(debtRaised(f)).toFixed(2)))).toEqual([29.17, 33.52, 41.1])
  })
})

describe('UC13 ch5 f5-4 debt ratio path', () => {
  it('40, 31.82, 42.86', () => {
    const y1 = peckingYear(F54_START, 15, 10)
    const y2 = peckingYear(y1, 5, 30)
    expect(y1).toEqual({ d: 35, e: 75, a: 110 })
    expect(y2).toEqual({ d: 60, e: 80, a: 140 })
    expect([F54_START, y1, y2].map((b) => Number(debtRatio(b).toFixed(2)))).toEqual([40, 31.82, 42.86])
  })
})

describe('UC13 ch5 f5-5 / i5-2 free cash flow', () => {
  it('Example 5.7', () => {
    const o = fcf(I52_DEFAULT)
    expect(o.v0).toBeCloseTo(200, 9)
    expect(o.interest).toBeCloseTo(10, 9)
    expect(o.controlled).toBeCloseTo(10, 9)
    expect(o.wasted).toBeCloseTo(4, 9)
    expect(o.equity).toBeCloseTo(60, 9)
    expect(o.total).toBeCloseTo(160, 9)
    expect(o.gain).toBeCloseTo(40, 9)
    expect(o.agency).toBeCloseTo(40, 9)
    expect(o.coverage!).toBeCloseTo(2, 9)
    expect(fcf({ ...I52_DEFAULT, d: 0 }).total).toBeCloseTo(120, 9)
    expect(fcf({ ...I52_DEFAULT, d: 0 }).agency).toBeCloseTo(80, 9)
    expect(fcf({ ...I52_DEFAULT, d: 0 }).coverage).toBeNull()
  })
  it('limits', () => {
    const top = fcf({ ...I52_DEFAULT, d: 200 })
    expect(top.equity).toBeCloseTo(0, 9)
    expect(top.total).toBeCloseTo(200, 9)
    expect(fcf({ ...I52_DEFAULT, w: 0 }).gain).toBe(0)
    expect(fcf({ ...I52_DEFAULT, w: 0 }).agency).toBeCloseTo(0, 9)
  })
})
