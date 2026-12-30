import { describe, expect, it } from 'vitest'
import { F11_ROWS, f12Gaps, F12_MEN, F12_WOMEN, bayes, countText, geomCdf, geomMean, geomMedian, geomPmf, geomSummary, geomTail, geomVar, mean, mosaic } from '../uc19/math-ch01'

describe('UC19 ch1 — f1-1 mosaic', () => {
  it('marginals, conditionals and joint probabilities of the invented table', () => {
    const m = mosaic(F11_ROWS)
    expect(m.map((c) => +c.width.toFixed(2))).toEqual([0.71, 0.12, 0.17])
    expect(m.map((c) => +c.pMan.toFixed(3))).toEqual([0.535, 0.458, 0.5])
    expect([m[0].jointMen, m[0].jointWomen, m[1].jointMen, m[1].jointWomen, m[2].jointMen, m[2].jointWomen]).toEqual([0.38, 0.33, 0.055, 0.065, 0.085, 0.085])
    expect(m[1].x0).toBeCloseTo(0.71, 12)
    expect(m[2].x0 + m[2].width).toBeCloseTo(1, 12)
  })
})

describe('UC19 ch1 — f1-2 earnings CEF', () => {
  it('gaps and overall means', () => {
    expect(f12Gaps()).toEqual([40, 110, 180, 240, 220])
    expect(mean(F12_MEN)).toBeCloseTo(888, 9) // equal-weight mean of the five cells
    expect(mean(F12_WOMEN)).toBeCloseTo(730, 9)
  })
})

describe('UC19 ch1 — i1-1 Bayes', () => {
  it('default: TP 180, FP 80, posterior 9/13', () => {
    const b = bayes(0.2, 0.9, 0.1)
    expect(b.TP).toBeCloseTo(180, 9)
    expect(b.FN).toBeCloseTo(20, 9)
    expect(b.FP).toBeCloseTo(80, 9)
    expect(b.TN).toBeCloseTo(720, 9)
    expect(b.pPositive).toBeCloseTo(0.26, 12)
    expect(b.posterior).toBeCloseTo(9 / 13, 12)
  })
  it('low base rate: false positives swamp the true positives', () => {
    const b = bayes(0.01, 0.9, 0.1)
    expect(b.TP).toBeCloseTo(9, 9)
    expect(b.FP).toBeCloseTo(99, 9)
    expect(b.posterior).toBeCloseTo(9 / 108, 12)
  })
  it('no positive results possible → undefined posterior, never NaN', () => {
    expect(bayes(0.2, 0, 0).posterior).toBeNull()
    expect(bayes(0, 0.9, 0).posterior).toBeNull()
  })
  it('countText rounds to one decimal and drops a trailing .0', () => {
    expect(countText(180.00000000000003)).toBe('180')
    expect(countText(17.46)).toBe('17.5')
    expect(countText(-0.00001)).toBe('0')
  })
})

describe('UC19 ch1 — geometric waiting time (f1-3, i1-2)', () => {
  it('p = 0.2: pmf, cdf, mean, variance, median', () => {
    expect([1, 2, 3, 4, 5].map((t) => +geomPmf(0.2, t).toFixed(5))).toEqual([0.2, 0.16, 0.128, 0.1024, 0.08192])
    expect(geomCdf(0.2, 4)).toBeCloseTo(0.5904, 12)
    expect(geomMean(0.2)).toBeCloseTo(5, 12)
    expect(geomVar(0.2)).toBeCloseTo(20, 12)
    expect(Math.sqrt(geomVar(0.2))).toBeCloseTo(4.4721, 4)
    expect(geomMedian(0.2)).toBe(4)
    expect(geomTail(0.2, 5)).toBeCloseTo(0.32768, 12)
  })
  it('median edge cases', () => {
    expect(geomMedian(1)).toBe(1)
    expect(geomMedian(0.5)).toBe(1)
    expect(geomMedian(0.01)).toBe(69)
    expect(geomMedian(0.25)).toBe(3)
  })
  it('p = 1 is certain; tail beyond 40 periods', () => {
    const s = geomSummary(1, 5)
    expect(s.certain).toBe(true)
    expect(s.variance).toBe(0)
    expect(s.mean).toBe(1)
    expect(geomSummary(0.01, 5).beyond).toBeCloseTo(0.99 ** 40, 12)
    expect(geomSummary(0.01, 5).mean).toBeCloseTo(100, 9)
  })
  it('pmf sums to the cdf', () => {
    let s = 0
    for (let t = 1; t <= 20; t++) s += geomPmf(0.2, t)
    expect(s).toBeCloseTo(geomCdf(0.2, 20), 12)
  })
})
