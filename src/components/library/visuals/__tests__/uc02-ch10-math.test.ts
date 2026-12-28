import { describe, expect, it } from 'vitest'
import {
  binomPmfArray,
  chebyshevBound,
  convolveN,
  densityM,
  densityS,
  densityZ,
  DIST_A,
  DIST_B,
  drawPoll,
  expTail,
  f104Compute,
  f105Area,
  f105ExactLe21,
  F105,
  f105Normal,
  i102Compute,
  latticeMean,
  latticeVar,
  markovBound,
  maxDensity,
  maxOutsideBand,
  normCdf,
  normInv,
  normPdf,
  pollCompute,
  pollEdges,
  pollStrip,
  requiredNChebyshev,
  requiredNClt,
  snapN,
  twoSidedTail,
  type SummandId,
} from '../uc02/math-ch10'

const r4 = (v: number) => Number(v.toFixed(4))

describe('UC02 ch10 — normal helpers', () => {
  it('Φ and φ at known points', () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 14)
    expect(normCdf(1)).toBeCloseTo(0.8413447460685429, 13)
    expect(normCdf(-1.96)).toBeCloseTo(0.024997895148220435, 13)
    expect(normCdf(7.5)).toBeCloseTo(1 - 3.19e-14, 12)
    expect(normCdf(-40)).toBe(0)
    expect(normPdf(0)).toBeCloseTo(0.3989422804014327, 14)
  })
  it('Φ⁻¹ inverts Φ', () => {
    for (const p of [0.001, 0.05, 0.3, 0.5, 0.95, 0.975, 0.999]) expect(normCdf(normInv(p))).toBeCloseTo(p, 12)
    expect(normInv(0.95)).toBeCloseTo(1.6448536269514722, 10)
    expect(normInv(0)).toBe(-Infinity)
  })
})

describe('UC02 ch10 — f10-1 Markov / Chebyshev', () => {
  it('exact and Markov values at the marked points', () => {
    expect([2, 3, 5].map((a) => r4(expTail(a)))).toEqual([0.1353, 0.0498, 0.0067])
    expect([2, 3, 5].map((a) => r4(markovBound(a)))).toEqual([0.5, 0.3333, 0.2])
    expect(markovBound(0.5)).toBe(1)
  })
  it('two-sided tail and Chebyshev values; kink at c = 1', () => {
    expect([1.5, 2, 3].map((c) => r4(twoSidedTail(c)))).toEqual([0.0821, 0.0498, 0.0183])
    expect([1.5, 2, 3].map((c) => r4(chebyshevBound(c)))).toEqual([0.4444, 0.25, 0.1111])
    expect(twoSidedTail(1)).toBeCloseTo(Math.exp(-2), 14)
    // left tail 1 − e^{−(1−c)} vanishes at c = 1 (continuous) but the slope jumps
    const left = (twoSidedTail(1) - twoSidedTail(1 - 1e-6)) / 1e-6
    const right = (twoSidedTail(1 + 1e-6) - twoSidedTail(1)) / 1e-6
    expect(Math.abs(left - right)).toBeGreaterThan(0.5)
    for (const c of [0.5, 0.9, 1.2, 2, 4]) expect(chebyshevBound(c)).toBeGreaterThanOrEqual(twoSidedTail(c))
  })
})

describe('UC02 ch10 — f10-2 maximum of uniforms', () => {
  it('band probabilities and density check values', () => {
    expect([2, 5, 20].map((n) => r4(maxOutsideBand(n, 0.1)))).toEqual([0.81, 0.5905, 0.1216])
    expect([2, 5, 20].map((n) => maxDensity(n, 1))).toEqual([2, 5, 20])
    expect(r4(maxDensity(2, 0.9))).toBe(1.8)
    expect(r4(maxDensity(5, 0.9))).toBe(3.2805)
    expect(r4(maxDensity(20, 0.9))).toBe(2.7017)
    expect(maxDensity(5, 1.2)).toBe(0)
  })
})

describe('UC02 ch10 — i10-1 pollster', () => {
  it('defaults f = 0.5, n = 100, ε = 0.1', () => {
    const r = pollCompute(0.5, 100, 0.1)
    expect([r.a, r.b]).toEqual([40, 60])
    expect(r4(r.exact)).toBe(0.0569)
    expect(r4(r.chebTrue)).toBe(0.25)
    expect(r4(r.chebWorst)).toBe(0.25)
    expect(r4(r.n0)).toBe(0.0455)
    expect(r4(r.n1)).toBe(0.0574)
    expect(r4(r.nw)).toBe(0.0455)
    expect(requiredNChebyshev(0.1)).toBe(500)
    expect(requiredNClt(0.1)).toBe(97)
  })
  it('check values at ε = 0.01 and 0.03', () => {
    expect(r4(pollCompute(0.5, 10000, 0.01).nw)).toBe(0.0455)
    expect(requiredNClt(0.01)).toBe(9604)
    expect(requiredNClt(0.03)).toBe(1068)
    expect(requiredNChebyshev(0.01)).toBe(50000)
    expect(requiredNChebyshev(0.03)).toBe(5556)
  })
  it('edges are exact despite floating point and the PMF sums to 1', () => {
    expect(pollEdges(100, 0.3, 0.1)).toEqual({ a: 20, b: 40 })
    expect(pollEdges(10, 0.05, 0.01)).toEqual({ a: 0, b: 1 })
    for (const [n, f] of [[10, 0.05], [100, 0.5], [2000, 0.95]] as const) expect(binomPmfArray(n, f).reduce((s, v) => s + v, 0)).toBeCloseTo(1, 10)
  })
  it('independent brute-force check of E (Python-style direct sum)', () => {
    const n = 40
    const f = 0.35
    const eps = 0.15
    const pmf = binomPmfArray(n, f)
    let direct = 0
    for (let k = 0; k <= n; k++) if (Math.abs(k / n - f) >= eps - 1e-9) direct += pmf[k]
    expect(pollCompute(f, n, eps).exact).toBeCloseTo(direct, 12)
  })
  it('band covering every value: E = N1 = 0, flag set; bounds clip at 1', () => {
    // with the slider ranges (ε ≤ 0.2, 0.05 ≤ f ≤ 0.95) the band can never cover [0, 1], but the guard is exercised directly
    expect(pollCompute(0.05, 10, 0.2).coversAll).toBe(false)
    const wide = pollCompute(0.5, 4, 0.6)
    expect(wide.coversAll).toBe(true)
    expect(wide.exact).toBe(0)
    expect(wide.n1).toBe(0)
    expect(pollCompute(0.5, 10, 0.01).chebWorst).toBe(1)
    expect(pollCompute(0.5, 10, 0.01).chebWorstRaw).toBeGreaterThan(1)
  })
  it('strip covers n = 10 … 2000 and the exact value falls below the Chebyshev guarantee', () => {
    const s = pollStrip(0.5, 0.1)
    expect(s[0].n).toBe(10)
    expect(s[s.length - 1].n).toBe(2000)
    expect(s.find((p) => p.n === 100)!.exact).toBeCloseTo(pollCompute(0.5, 100, 0.1).exact, 12)
    for (const p of s) {
      expect(p.exact).toBeLessThanOrEqual(p.chebWorst + 1e-12)
      expect(Number.isFinite(p.n1)).toBe(true)
    }
  })
  it('drawPoll is seeded and stays in 0…n', () => {
    expect(drawPoll(100, 0.5, 7)).toBe(drawPoll(100, 0.5, 7))
    const s = drawPoll(2000, 0.95, 3)
    expect(s).toBeGreaterThan(1800)
    expect(s).toBeLessThanOrEqual(2000)
  })
})

describe('UC02 ch10 — f10-3 three scalings', () => {
  it('peaks of the Erlang-based densities', () => {
    expect(r4(densityS(1, 0))).toBe(1)
    expect(r4(densityS(4, 3))).toBe(0.224)
    expect(r4(densityS(16, 15))).toBe(0.1024)
    expect(r4(densityM(4, 0.75))).toBe(0.8962)
    expect(r4(densityM(16, 0.9375))).toBe(1.639)
    expect(r4(densityZ(1, -1))).toBe(1)
    expect(r4(densityZ(4, -0.5))).toBe(0.4481)
    expect(r4(densityZ(16, -0.25))).toBe(0.4097)
  })
  it('zero below the support', () => {
    expect(densityZ(4, -2.5)).toBe(0)
    expect(densityS(4, -1)).toBe(0)
    expect(densityZ(1, -1.5)).toBe(0)
  })
  it('Z_16 is close to the standard normal peak', () => {
    expect(Math.abs(densityZ(16, 0) - normPdf(0))).toBeLessThan(0.02)
  })
})

describe('UC02 ch10 — f10-4 lattice sums', () => {
  it('A and B have mean 4 and variance 6', () => {
    for (const d of [DIST_A, DIST_B]) {
      expect(latticeMean(d)).toBeCloseTo(4, 12)
      expect(latticeVar(d)).toBeCloseTo(6, 12)
    }
  })
  it('sums of 8 copies: supports, maxima, gaps', () => {
    const r = f104Compute()
    expect(r.a.p.length).toBe(17)
    expect(r.a.offset).toBe(8)
    expect(r.a.d).toBe(3)
    expect(r.b.p.length).toBe(49)
    expect(r.mean).toBeCloseTo(32, 10)
    expect(r.sd).toBeCloseTo(6.928, 3)
    expect(r4(Math.max(...r.a.p))).toBe(0.1687)
    expect(r4(r.a.p[8])).toBe(0.1687)
    expect(r4(Math.max(...r.b.p))).toBe(0.058)
    expect(r4(r.b.p[24])).toBe(0.058)
    expect(r4(r.gapA.gap)).toBe(0.0844)
    expect(r4(r.gapB.gap)).toBe(0.03)
    expect(r.a.p.reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
  })
  it('n = 16 gap values quoted in the spec', () => {
    const r = f104Compute(16)
    expect(r4(r.gapA.gap)).toBe(0.0604)
    expect(r4(r.gapB.gap)).toBe(0.0208)
  })
  it('convolution of a point mass shifts the support', () => {
    expect(convolveN({ offset: 2, d: 1, p: [1] }, 5)).toEqual({ offset: 10, d: 1, p: [1] })
  })
})

describe('UC02 ch10 — i10-2 Kolmogorov gap', () => {
  const table: Record<SummandId, number[]> = {
    uniform: [0.1187, 0.0625, 0.0447, 0.0313, 0.022, 0.0155, 0.0109],
    geometric: [0.2701, 0.1958, 0.1375, 0.0953, 0.0667, 0.0469, 0.0332],
    bernoulli: [0.5306, 0.4913, 0.4036, 0.2576, 0.2062, 0.1472, 0.1052],
    three: [0.223, 0.1667, 0.1173, 0.0844, 0.0604, 0.0429, 0.0304],
  }
  const ns = [1, 2, 4, 8, 16, 32, 64]
  for (const id of Object.keys(table) as SummandId[]) {
    it(`D_n for ${id}`, () => {
      expect(ns.map((n) => r4(i102Compute(id, n).gap))).toEqual(table[id])
    })
  }
  it('default readouts', () => {
    const r = i102Compute('uniform', 4)
    expect(r.mean).toBeCloseTo(4.5, 12)
    expect(r.variance).toBeCloseTo(5.25, 12)
    expect(r.sumMean).toBeCloseTo(18, 12)
    expect(r.sumSd.toFixed(3)).toBe('4.583')
    expect(r.ratio.toFixed(3)).toBe('1.289')
    expect(r.ratio * 5.25 ** 1.5).toBeCloseTo(15.5, 10)
  })
  it('summand moments from the spec', () => {
    const g = i102Compute('geometric', 1)
    expect(g.mean.toFixed(4)).toBe('1.9686')
    expect(g.variance.toFixed(4)).toBe('1.7480')
    const b = i102Compute('bernoulli', 1)
    expect(b.mean).toBeCloseTo(0.1, 12)
    expect(b.variance).toBeCloseTo(0.09, 12)
    expect(i102Compute('three', 1).variance).toBeCloseTo(6, 12)
  })
  it('bar areas equal probabilities and CDF steps are consistent', () => {
    for (const id of ['uniform', 'three', 'bernoulli'] as const) {
      const r = i102Compute(id, 6)
      expect(r.atoms.reduce((s, a) => s + a.height * r.barWidth, 0)).toBeCloseTo(1, 10)
      expect(r.atoms[r.atoms.length - 1].after).toBeCloseTo(1, 10)
    }
  })
  it('outside-range probability is reported and n snaps to allowed values', () => {
    expect(i102Compute('bernoulli', 1).outside).toBe(0) // z = −0.333, 3.0
    // the truncated geometric has an atom at 8 (z = 4.57 for n = 1) carrying 2^-8/(1 − 2^-8) ≈ 0.0039 > 0.001
    expect(i102Compute('geometric', 1).outside).toBeCloseTo(2 ** -8 / (1 - 2 ** -8), 12)
    expect(i102Compute('geometric', 1).outside).toBeGreaterThan(0.001)
    expect(i102Compute('uniform', 4).outside).toBe(0)
    expect(snapN(5, 4)).toBe(6)
    expect(snapN(5, 6)).toBe(4)
    expect(snapN(64, 48)).toBe(64)
    expect(snapN(100, 48)).toBe(64)
    expect(snapN(0, 1)).toBe(1)
  })
})

describe('UC02 ch10 — f10-5 the 1/2 correction', () => {
  it('normal areas and the exact tail', () => {
    expect(r4(f105Area(-Infinity, 21))).toBe(0.8413)
    expect(r4(f105Area(-Infinity, 21.5))).toBe(0.8783)
    expect(r4(f105Area(-Infinity, 22))).toBe(0.9088)
    expect(r4(f105ExactLe21())).toBe(0.8785)
    expect(r4(f105Area(18.5, 19.5))).toBe(0.1253)
  })
  it('bar heights and the normal peak', () => {
    const pmf = binomPmfArray(F105.n, F105.p)
    expect(r4(pmf[19])).toBe(0.1251)
    expect(r4(pmf[18])).toBe(0.1321)
    expect(r4(f105Normal(18))).toBe(0.133)
  })
})
