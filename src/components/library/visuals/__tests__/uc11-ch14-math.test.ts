import { describe, expect, it } from 'vitest'
import {
  F142,
  F143,
  I141_DEFAULT,
  betaBinomPmf,
  binomPmf,
  breakEven,
  cdfAt,
  ceilingOf,
  lbeta,
  lgamma,
  pmfMoments,
  pool,
  project,
  pvAtYear10,
  sharpeN,
  successes,
} from '../uc11/math-ch14'

const BIN = [0.00046, 0.0036, 0.0141, 0.03662, 0.07082, 0.10884, 0.13844, 0.14989, 0.14102, 0.1171, 0.0869]
const BB = [0.11243, 0.10038, 0.08956, 0.07985, 0.07114, 0.06333, 0.05634, 0.05008, 0.04448, 0.03947, 0.03501]

describe('UC11 ch14 math (parity with ch14_verify.py)', () => {
  it('special functions', () => {
    expect(lgamma(5)).toBeCloseTo(Math.log(24), 12)
    expect(lgamma(0.5)).toBeCloseTo(Math.log(Math.sqrt(Math.PI)), 12)
    expect(lgamma(171)).toBeCloseTo(706.5730622457874, 8)
    expect(lbeta(1, 19)).toBeCloseTo(-Math.log(19), 12)
  })
  it('f14-1: one project', () => {
    expect(pvAtYear10(2, 10)).toBeCloseTo(12.289, 3)
    const p = project(2, 10, 0.05)
    expect(p.M).toBeCloseTo(61.446, 3)
    expect(p.mean).toBeCloseTo(3.0723, 4)
    expect(p.sd).toBeCloseTo(13.392, 3)
    expect(p.g).toBeCloseTo(0.1188, 4)
    expect(p.s).toBeCloseTo(4.235, 3)
    expect(p.S1).toBeCloseTo(0.028, 3)
  })
  it('f14-2: Sharpe ratio of a pool', () => {
    const S1 = F142.S1
    const rows: [number, number[]][] = [
      [0, [0.028, 0.0887, 0.1086, 0.3435, 0.887]],
      [1 / 21, [0.028, 0.0742, 0.0841, 0.1207, 0.1273]],
      [0.1, [0.028, 0.0643, 0.0701, 0.0862, 0.0883]],
      [0.3, [0.028, 0.0461, 0.0476, 0.0508, 0.0512]],
    ]
    for (const [rho, vals] of rows) [1, 10, 15, 150, 1000].forEach((N, i) => expect(Math.abs(sharpeN(S1, N, rho) - vals[i])).toBeLessThan(i === 0 ? 5e-4 : 6e-5))
    expect(ceilingOf(S1, 1 / 21)).toBeCloseTo(0.1285, 4)
    expect(ceilingOf(S1, 0.1)).toBeCloseTo(0.0887, 4)
    expect(ceilingOf(S1, 0.3)).toBeCloseTo(0.0512, 4)
    expect(ceilingOf(S1, 0)).toBeNull()
    // the model's own S1 agrees with the chapter's rounded 0.02805
    expect(project(2, 10, 0.05).S1).toBeCloseTo(0.02805, 4)
    // curve is increasing in N and bounded by the ceiling
    for (let N = 1; N < 1000; N += 37) expect(sharpeN(S1, N + 1, 0.1)).toBeGreaterThan(sharpeN(S1, N, 0.1))
    expect(sharpeN(S1, 1e6, 0.1)).toBeLessThan(ceilingOf(S1, 0.1)!)
  })
  it('f14-3: binomial and beta-binomial', () => {
    BIN.forEach((v, k) => expect(binomPmf(150, 0.05, k)).toBeCloseTo(v, 5))
    BB.forEach((v, k) => expect(betaBinomPmf(150, 1, 19, k)).toBeCloseTo(v, 5))
    const bin = Array.from({ length: 151 }, (_, k) => binomPmf(150, 0.05, k))
    const bb = Array.from({ length: 151 }, (_, k) => betaBinomPmf(F143.N, F143.a, F143.b, k))
    expect(bin.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    expect(bb.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    expect(pmfMoments(bin).mean).toBeCloseTo(7.5, 9)
    expect(pmfMoments(bb).mean).toBeCloseTo(7.5, 9)
    expect(pmfMoments(bin).sd).toBeCloseTo(2.669, 3)
    expect(pmfMoments(bb).sd).toBeCloseTo(7.595, 3)
    expect(cdfAt(bin, 2)).toBeCloseTo(0.01815, 5)
    expect(cdfAt(bb, 2)).toBeCloseTo(0.30237, 5)
  })
  it('i14-1: defaults, correlated check, edge cases', () => {
    const r = pool(I141_DEFAULT)
    expect(r.proj.pv).toBeCloseTo(12.289, 3)
    expect(r.proj.M).toBeCloseTo(61.446, 3)
    expect(r.proj.g * 100).toBeCloseTo(11.88, 2)
    expect(r.proj.s * 100).toBeCloseTo(423.5, 1)
    expect(r.sN * 100).toBeCloseTo(34.58, 2)
    expect(r.SN).toBeCloseTo(0.3435, 4)
    expect(r.ceiling).toBeNull()
    expect(r.Kstar).toBe(3)
    expect(r.pLoss * 100).toBeCloseTo(1.82, 2)
    expect(r.dist.kind).toBe('binomial')
    const c = pool({ ...I141_DEFAULT, rho: 1 / 21 })
    expect(c.SN).toBeCloseTo(0.1207, 4)
    expect(c.ceiling).toBeCloseTo(0.1285, 4)
    expect(c.pLoss * 100).toBeCloseTo(30.24, 2)
    expect(c.dist.kind).toBe('beta-binomial')
    expect(c.dist.a).toBeCloseTo(1, 9)
    expect(c.dist.b).toBeCloseTo(19, 9)
    // N = 1: correlation has no effect
    expect(pool({ ...I141_DEFAULT, N: 1, rho: 0.4 }).SN).toBeCloseTo(pool({ ...I141_DEFAULT, N: 1, rho: 0 }).SN, 12)
    // extremes stay finite and the pmf is a distribution
    for (const inp of [{ N: 500, rho: 0.5, p: 0.5, c: 5, L: 10 }, { N: 1, rho: 0, p: 0.01, c: 0.5, L: 1 }, { N: 500, rho: 0.005, p: 0.01, c: 0.5, L: 1 }]) {
      const q = pool(inp)
      expect(Number.isFinite(q.SN) && Number.isFinite(q.pLoss) && Number.isFinite(q.proj.g)).toBe(true)
      expect(q.dist.pmf.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6)
      expect(q.pLoss).toBeLessThanOrEqual(1)
    }
    // pairwise correlation of the beta-binomial equals ρ: Var(K) = Np(1−p)(1 + (N−1)ρ)
    const sd = pmfMoments(successes(150, 0.05, 0.1).pmf).sd
    expect(sd ** 2).toBeCloseTo(150 * 0.05 * 0.95 * (1 + 149 * 0.1), 6)
    expect(breakEven(150, 61.446)).toBe(3)
    expect(breakEven(10, 5)).toBe(2)
    expect(breakEven(10, 2.5)).toBe(4)
  })
})
