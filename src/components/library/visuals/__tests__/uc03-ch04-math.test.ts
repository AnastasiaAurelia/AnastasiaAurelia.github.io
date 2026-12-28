import { describe, expect, it } from 'vitest'
import {
  F43_POINTS,
  GRID,
  coverageGrid,
  degenerateProb,
  drawInterval,
  exactCoverage,
  expectedLength,
  f42Roots,
  f44Example,
  interval,
  limitingCoverageJ1,
  minOverGrid,
  pivotCdf,
  quantile,
  sampleKs,
  tally,
} from '../uc03/math-ch04'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch04 math — parity with the chapter checks', () => {
  it('quantiles and intervals', () => {
    near(quantile(0.05), 1.959964, 5)
    near(quantile(0.1), 1.644854, 5)
    near(quantile(0.01), 2.575829, 5)
    const [lo, hi] = interval('J2', 0.15, 40, 0.05)
    near(lo, 0.0706, 4)
    near(hi, 0.2907, 4)
    const j3 = interval('J3', 0.15, 40, 0.05)
    near(j3[0], 0.0393, 3)
    near(j3[1], 0.2607, 3)
    const j1 = interval('J1', 0.15, 40, 0.05)
    near(j1[0], -0.0049, 3)
    near(j1[1], 0.3049, 3)
  })
  it('f4-2 roots of the quadratic', () => {
    const r = f42Roots()
    near(r.c, 0.09604, 5)
    near(r.lo, 0.0706, 4)
    near(r.hi, 0.2907, 4)
  })
  it('i4-1 exact coverage defaults (n = 50, p = 0.3, alpha = 0.05)', () => {
    near(exactCoverage('J3', 50, 0.3, 0.05), 0.9347)
    near(exactCoverage('J1', 50, 0.3, 0.05), 0.9567)
    near(exactCoverage('J2', 50, 0.3, 0.05), 0.9567)
    near(exactCoverage('JH', 50, 0.3, 0.05), 0.9969)
    near(degenerateProb(20, 0.03), 0.5438)
  })
  it('i4-2 coverage at n = 40, alpha = 0.05', () => {
    const at = (m: 'J1' | 'J2' | 'J3' | 'JH', p: number) => exactCoverage(m, 40, p, 0.05)
    near(at('J1', 0.2), 0.9906)
    near(at('J2', 0.2), 0.9283)
    near(at('J3', 0.2), 0.9047)
    near(at('JH', 0.2), 0.999)
    for (const [p, v] of [[0.05, 0.9999], [0.1, 0.9985], [0.5, 0.9615]] as const) near(at('J1', p), v)
    for (const [p, v] of [[0.05, 0.952], [0.1, 0.9433], [0.5, 0.9615]] as const) near(at('J2', p), v)
    for (const [p, v] of [[0.05, 0.8681], [0.1, 0.9145], [0.5, 0.9193]] as const) near(at('J3', p), v)
    expect(F43_POINTS).toHaveLength(4)
  })
  it('expected clipped lengths at n = 40, p = 0.2', () => {
    near(expectedLength('J1', 40, 0.2, 0.05), 0.3016)
    near(expectedLength('J2', 40, 0.2, 0.05), 0.2385)
    near(expectedLength('J3', 40, 0.2, 0.05), 0.2425)
    near(expectedLength('JH', 40, 0.2, 0.05), 0.3958)
  })
  it('limiting coverage of J1 and large n', () => {
    near(limitingCoverageJ1(0.2, 0.05), 0.9857)
    near(exactCoverage('J1', 400, 0.2, 0.05), 0.9853)
    near(exactCoverage('J2', 400, 0.2, 0.05), 0.9476)
    near(exactCoverage('J3', 400, 0.2, 0.05), 0.946)
  })
  it('minimum coverage over the grid 0.010 … 0.990', () => {
    const g = coverageGrid(40, 0.05)
    expect(g.ps).toBe(GRID)
    const m1 = minOverGrid(g.cov.J1)
    const m2 = minOverGrid(g.cov.J2)
    const m3 = minOverGrid(g.cov.J3)
    near(m1.value, 0.9425)
    near(m2.value, 0.9047)
    expect(m2.p).toBeCloseTo(0.013, 6)
    near(m3.value, 0.331, 3)
    expect(m3.p).toBeCloseTo(0.01, 6)
  })
  it('f4-4 pivot cdf and worked example 4.8', () => {
    near(pivotCdf(5, Math.log(20)), 0.9897)
    near(pivotCdf(20, Math.log(20)), 0.961)
    expect(pivotCdf(5, 6)).toBe(1)
    const e = f44Example()
    near(e.asymptotic[1], 8.862, 3)
    near(e.exact[1], 8.793, 3)
    near(e.unbiased, 8.112, 3)
  })
  it('seeded samples keep their prefix and drive the tally', () => {
    const a = sampleKs(50, 0.3, 1, 100)
    const b = sampleKs(50, 0.3, 1, 150)
    expect(Array.from(b.slice(0, 100))).toEqual(Array.from(a))
    expect(sampleKs(50, 0.3, 2, 100)).not.toEqual(a)
    const hits = tally('J3', a, 50, 0.3, 0.05)
    expect(hits).toBeGreaterThan(80)
    expect(hits).toBeLessThanOrEqual(100)
    const d = drawInterval('J3', 0, 20, 0.03, 0.05)
    expect(d.collapsed).toBe(true)
    expect(d.hit).toBe(false)
  })
})
