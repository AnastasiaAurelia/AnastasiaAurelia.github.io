import { describe, expect, it } from 'vitest'
import {
  F121_TIMES,
  F123,
  F124,
  I121_BUDGET,
  bernoulliCorrected,
  bernoulliExact,
  brownianPath,
  crossing,
  decimate,
  density,
  densityArea,
  densityDt,
  driftNumbers,
  driftPaths,
  driftRange,
  f122Path,
  histogram,
  jumpSize,
  latticeSpacing,
  normalisedWalk,
  planarPath,
  quadraticVariation,
  rayleighRadius,
  rayleighSurvival,
  sampleMoments,
  simulateWalks,
  theoryMoments,
  zoomed,
} from '../uc11/math-ch12'

describe('f12-1', () => {
  it('peaks, crossings and area', () => {
    expect(F121_TIMES.length).toBe(19)
    expect(density(0, 1)).toBeCloseTo(0.3989, 4)
    expect(density(0, 10)).toBeCloseTo(0.1262, 4)
    expect(crossing(1, 1.5)).toBeCloseTo(1.1, 2)
    expect(crossing(9.5, 10)).toBeCloseTo(3.12, 2)
    expect(density(crossing(1, 1.5), 1)).toBeCloseTo(density(crossing(1, 1.5), 1.5), 12)
    for (const t of F121_TIMES) expect(densityArea(t)).toBeCloseTo(1, 3)
  })
  it('∂p/∂t at t = 1', () => {
    expect(densityDt(0, 1)).toBeCloseTo(-0.19947, 5)
    expect(densityDt(Math.sqrt(3), 1)).toBeCloseTo(0.08902, 5)
    expect(densityDt(1, 1)).toBeCloseTo(0, 12)
    expect(densityDt(-1, 1)).toBeCloseTo(0, 12)
    const h = 1e-6
    expect(densityDt(0.7, 2)).toBeCloseTo((density(0.7, 2 + h) - density(0.7, 2 - h)) / (2 * h), 6)
  })
})

describe('f12-2', () => {
  it('lattice spacing and range', () => {
    expect(jumpSize(10)).toBeCloseTo(0.316, 3)
    expect(jumpSize(100)).toBeCloseTo(0.1, 12)
    expect(jumpSize(2000)).toBeCloseTo(0.022, 3)
    expect(latticeSpacing(10)).toBeCloseTo(2 * jumpSize(10), 12)
    for (const kind of ['bernoulli', 'gaussian'] as const)
      for (const n of [10, 100, 2000]) {
        const { path } = f122Path(kind, n)
        expect(path.length).toBe(n + 1)
        expect(Math.max(...path.map(Math.abs))).toBeLessThanOrEqual(2.5)
      }
  })
  it('Bernoulli walk jumps are exactly 1/√n', () => {
    const w = normalisedWalk([1, -1, 1, 1])
    expect(w).toEqual([0, 0.5, 0, 0.5, 1])
  })
})

describe('i12-1', () => {
  it('Bernoulli defaults: exact, normal and continuity-corrected probabilities', () => {
    expect(bernoulliExact(50, 0.3)).toBeCloseTo(0.6641, 4)
    expect(bernoulliCorrected(50, 0.3)!).toBeCloseTo(0.6643, 4)
    expect(latticeSpacing(50)).toBeCloseTo(0.2828, 4)
    expect(theoryMoments('bernoulli', 50).m4).toBeCloseTo(2.96, 12)
    expect(theoryMoments('bernoulli', 50).m3).toBe(0)
  })
  it('edge cases for c√n below −n and above n', () => {
    expect(bernoulliExact(4, -3)).toBe(0)
    expect(bernoulliCorrected(4, -3)).toBeNull()
    expect(bernoulliExact(4, 3)).toBe(1)
    expect(bernoulliExact(1, 0)).toBeCloseTo(0.5, 12)
  })
  it('theory moments of the skewed law', () => {
    const t = theoryMoments('skewed', 100)
    expect(t.m3).toBeCloseTo(0.15, 12)
    expect(t.m4).toBeCloseTo(3 + 0.25 / 100, 12)
    expect(theoryMoments('uniform', 10).m4).toBeCloseTo(3 + (1.8 - 3) / 10, 12)
  })
  it('simulation has mean ≈ 0, variance ≈ 1 for every law', () => {
    for (const kind of ['bernoulli', 'gaussian', 'uniform', 'skewed'] as const) {
      const s = simulateWalks(kind, 50, 5000, 12)
      const m = sampleMoments(s.finals)
      expect(s.finals.length).toBe(5000)
      expect(s.paths.length).toBe(20)
      expect(s.paths[0].length).toBe(51)
      expect(Math.abs(m.mean)).toBeLessThan(0.1)
      expect(m.variance).toBeGreaterThan(0.9)
      expect(m.variance).toBeLessThan(1.1)
    }
    const sk = sampleMoments(simulateWalks('skewed', 1, 20000, 3).finals)
    expect(sk.m3).toBeCloseTo(1.5, 0)
  })
  it('simulation is capped by the budget', () => {
    const s = simulateWalks('bernoulli', 5000, 20000, 1)
    expect(s.capped).toBe(true)
    expect(s.M).toBe(Math.floor(I121_BUDGET / 5000))
  })
  it('histogram integrates to ≈ 1 and bins the lattice one value per bin', () => {
    const s = simulateWalks('bernoulli', 50, 5000, 12)
    const h = histogram(s.finals, 'bernoulli', 50)
    expect(h.width).toBeCloseTo(0.2828, 4)
    expect(h.dens.reduce((a, b) => a + b, 0) * h.width).toBeCloseTo(1, 6)
    expect(h.dens.filter((d) => d > 0).length).toBeGreaterThan(8)
    const g = histogram(simulateWalks('gaussian', 100, 5000, 5).finals, 'gaussian', 100)
    expect(g.width).toBe(0.1)
    expect(g.dens.reduce((a, b) => a + b, 0) * 0.1).toBeGreaterThan(0.99)
  })
})

describe('i12-2', () => {
  it('default numbers', () => {
    const n = driftNumbers(0.08, 0.2, 30)
    expect(n.mean).toBeCloseTo(2.4, 12)
    expect(n.sd).toBeCloseTo(1.0954, 4)
    expect(n.ratio).toBeCloseTo(2.191, 3)
    expect(n.pNeg).toBeCloseTo(0.0142, 4)
    expect(n.pPos).toBeCloseTo(0.9858, 4)
    expect(n.t1).toBeCloseTo(6.25, 12)
    expect(n.t2).toBeCloseTo(25, 12)
  })
  it('edge cases: no drift and negative drift', () => {
    const z = driftNumbers(0, 0.2, 30)
    expect(z.t1).toBe(Number.POSITIVE_INFINITY)
    expect(z.pNeg).toBeCloseTo(0.5, 12)
    expect(driftNumbers(-0.08, 0.2, 30).pNeg).toBeCloseTo(0.9858, 4)
  })
  it('range includes 0 and the paths have 1001 points', () => {
    const [lo, hi] = driftRange(0.08, 0.2, 30)
    expect(lo).toBeLessThanOrEqual(0)
    expect(hi).toBeGreaterThan(2.4)
    const p = driftPaths(0.08, 0.2, 30, 5, 2024)
    expect(p.length).toBe(5)
    expect(p[0].length).toBe(1001)
    expect(p[0][0]).toBe(0)
    expect(driftPaths(0.08, 0.2, 30, 5, 2024)[2][500]).toBe(p[2][500])
  })
  it('mean of simulated X(T) matches μT', () => {
    const p = driftPaths(0.08, 0.2, 30, 50, 7).map((x) => x[1000])
    const mean = p.reduce((a, b) => a + b, 0) / p.length
    expect(Math.abs(mean - 2.4)).toBeLessThan(0.5)
  })
})

describe('f12-3', () => {
  const b = brownianPath(F123.steps, F123.seed)
  it('path has 2^16 + 1 points and quadratic variation ≈ 1 for every panel', () => {
    expect(b.length).toBe(65537)
    expect(Math.abs(quadraticVariation(b) - 1)).toBeLessThan(0.1)
    expect(Math.abs(quadraticVariation(zoomed(b, 2)) - 1)).toBeLessThan(0.1)
    expect(Math.abs(quadraticVariation(zoomed(b, 4)) - 1)).toBeLessThan(0.1)
  })
  it('zoom sizes', () => {
    expect(zoomed(b, 2).length).toBe(16385)
    expect(zoomed(b, 4).length).toBe(4097)
    expect(zoomed(b, 2)[16384]).toBe(2 * b[16384])
  })
  it('decimation keeps the extremes and the end points', () => {
    const d = decimate(b)
    expect(d.length).toBeLessThan(2500)
    expect(d[0]).toEqual([0, 0])
    expect(d[d.length - 1]).toEqual([1, b[65536]])
    expect(Math.max(...d.map((p) => p[1]))).toBe(Math.max(...b))
    expect(Math.min(...d.map((p) => p[1]))).toBe(Math.min(...b))
  })
})

describe('f12-4', () => {
  it('Rayleigh radii and survival', () => {
    expect(rayleighRadius(2000, 0.5)).toBeCloseTo(52.7, 1)
    expect(rayleighRadius(2000, 0.9)).toBeCloseTo(96.0, 1)
    expect(rayleighSurvival(rayleighRadius(2000, 0.5), 2000)).toBeCloseTo(0.5, 12)
    expect(rayleighSurvival(0, 2000)).toBe(1)
  })
  it('path has 2001 points from the origin', () => {
    const p = planarPath()
    expect(p.length).toBe(F124.steps + 1)
    expect(p[0]).toEqual([0, 0])
  })
})
