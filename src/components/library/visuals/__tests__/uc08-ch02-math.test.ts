import { describe, expect, it } from 'vitest'
import {
  F22_PSTAR,
  I21_DEFAULTS,
  f21Numbers,
  f22Run,
  f23F0,
  f23Gap,
  f23Run,
  f24Run,
  i21Opt,
  i21Regime,
  i21Run,
  i22Eigen,
  i22Run,
  i22Verdict,
  projBall,
} from '../uc08/math-ch02'

const d = (v: number, n = 4) => Number(v.toFixed(n))

describe('UC08 ch2 f2-1 projection onto the unit disk', () => {
  it('numbers of the figure', () => {
    const n = f21Numbers()
    expect(n.proj[0]).toBeCloseTo(0.8, 12)
    expect(n.proj[1]).toBeCloseTo(0.6, 12)
    expect(n.inner).toBeCloseTo(-2.94, 12)
    expect(n.distZX).toBeCloseTo(Math.sqrt(12.05), 12)
    expect(d(n.distZX)).toBe(3.4713)
    expect(n.distPX).toBeCloseTo(1.4 * Math.SQRT2, 12)
    expect(d(n.distPX)).toBe(1.9799)
    expect(n.distZP).toBeCloseTo(1.5, 12)
  })
  it('projection is the identity inside and never moves a point away from the set', () => {
    expect(projBall([0.3, 0.2], 1)).toEqual([0.3, 0.2])
    expect(projBall([0, 0], 1)).toEqual([0, 0])
  })
})

describe('UC08 ch2 i2-1 projected subgradient on a disk', () => {
  const run = i21Run(1, 0.25, 'const', 30, [-0.6, -0.8])
  it('default run', () => {
    expect(run.f[0]).toBeCloseTo(8.2, 12)
    const want: [number, number][] = [[-0.6, -0.8], [-0.35, -0.3], [-0.1, 0.2], [0.15, 0.7]]
    want.forEach((p, i) => {
      expect(run.xs[i][0]).toBeCloseTo(p[0], 12)
      expect(run.xs[i][1]).toBeCloseTo(p[1], 12)
    })
    expect(d(run.xs[4][0])).toBe(0.3162)
    expect(d(run.xs[4][1])).toBe(0.9487)
    expect(d(run.xs[29][0])).toBe(0.4472)
    expect(d(run.xs[29][1])).toBe(0.8944)
    expect(d(run.fstar)).toBe(3.7639)
    expect(d(run.R)).toBe(1.9919)
    expect(d(run.bound[29])).toBe(0.8895)
    expect(run.gap[29]).toBeLessThan(1e-10)
    expect(run.xs).toHaveLength(30)
    expect(run.trials).toHaveLength(29)
    expect(run.moved[0]).toBe(false)
    expect(run.startProjected).toBe(false)
  })
  it('Theorem 2.3 bound holds along the run', () => {
    run.gap.forEach((g, k) => k > 0 && expect(g).toBeLessThanOrEqual(run.bound[k] + 1e-12))
  })
  it('regimes and f⋆(r)', () => {
    expect(i21Regime(1)).toBe('smooth')
    expect(i21Regime(Math.sqrt(5))).toBe('smooth')
    expect(i21Regime(2.4)).toBe('kink')
    expect(i21Regime(2 * Math.SQRT2)).toBe('interior')
    expect(i21Opt(1).f).toBeCloseTo(6 - Math.sqrt(5), 12)
    expect(i21Opt(2.4).f).toBeCloseTo(2 - Math.sqrt(2.4 * 2.4 - 4), 12)
    expect(i21Opt(2.4).x[1]).toBe(2)
    expect(i21Opt(3).f).toBe(0)
    expect(d(Math.sqrt(5))).toBe(2.2361)
    expect(d(2 * Math.SQRT2)).toBe(2.8284)
  })
  it('r = 2 constant step converges exactly; r = 3 stalls in the band 0.5..0.75; α0 = 0.05 band ≤ 0.25', () => {
    const r2 = i21Run(2, 0.25, 'const', 200, I21_DEFAULTS.start)
    expect(r2.xs[199][0]).toBeCloseTo(i21Opt(2).x[0], 9)
    expect(r2.xs[199][1]).toBeCloseTo(i21Opt(2).x[1], 9)
    const r3 = i21Run(3, 0.25, 'const', 400, I21_DEFAULTS.start)
    const tail = r3.f.slice(200)
    expect(Math.max(...tail)).toBeCloseTo(0.75, 9)
    expect(Math.min(...tail)).toBeCloseTo(0.5, 9)
    const s3 = i21Run(3, 0.05, 'const', 2000, I21_DEFAULTS.start)
    expect(Math.max(...s3.f.slice(1000))).toBeLessThanOrEqual(0.25 + 1e-9)
    const dim = i21Run(3, 0.25, 'inv', 4000, I21_DEFAULTS.start)
    expect(dim.fBest[3999]).toBeLessThan(0.5)
  })
  it('exact hit of the kink: g = 0 at k = 9 from (0, 0), and a start outside the disk is projected', () => {
    const e = i21Run(3, 0.25, 'const', 20, [0, 0])
    expect(e.xs[8][0]).toBeCloseTo(2, 12)
    expect(e.xs[8][1]).toBeCloseTo(2, 12)
    expect(e.zeroGradAt).toBe(9)
    const o = i21Run(1, 0.25, 'const', 5, [3, 4])
    expect(o.startProjected).toBe(true)
    expect(Math.hypot(...o.xs[0])).toBeCloseTo(1, 12)
  })
})

describe('UC08 ch2 f2-2 dual method on a box QP', () => {
  const r = f22Run(30)
  it('plotted values', () => {
    const ks = [1, 2, 3, 4, 5, 6, 10, 15]
    expect(ks.map((k) => d(r.lower[k - 1]))).toEqual([-4.3333, -3.5026, -3.3032, -3.1596, -3.0705, -3.0252, -3.0001, -3])
    expect(ks.map((k) => d(r.upper[k - 1]))).toEqual([-2.5556, -2.0507, -2.237, -2.4297, -2.6121, -2.7642, -2.9872, -2.9998])
    expect(d(r.lambda1[1])).toBe(2.2222)
  })
  it('weak duality brackets p⋆ = −3 and the interval is about 0.0002 wide at k = 15', () => {
    r.lower.forEach((l, i) => {
      expect(l).toBeLessThanOrEqual(F22_PSTAR + 1e-9)
      expect(r.upper[i]).toBeGreaterThanOrEqual(F22_PSTAR - 1e-9)
    })
    expect(r.upper[14] - r.lower[14]).toBeCloseTo(0.0002, 4)
  })
})

describe('UC08 ch2 f2-3 optimality and feasibility steps', () => {
  const run = f23Run(60)
  it('exact first iterates', () => {
    const want: [number, number][] = [[0, 0], [1, 1], [4 / 5, 3 / 5], [17 / 15, 14 / 15], [14 / 15, 8 / 15], [17 / 15, 11 / 15], [76 / 75, 37 / 75]]
    want.forEach((p, i) => {
      expect(run[i].x[0]).toBeCloseTo(p[0], 12)
      expect(run[i].x[1]).toBeCloseTo(p[1], 12)
    })
    expect(run[0].fBest).toBe(4)
    expect(run[1].feasible).toBe(false)
    expect(f23F0(run[1].x)).toBeCloseTo(2, 12)
    expect(run[1].kind).toBe('f')
    expect(run[2].feasible).toBe(true)
  })
  it('record gap passes 0.4648, 0.2145, 1.0e-4, 2.4e-8', () => {
    const gap = f23Gap(10000)
    expect(gap[0]).toBe(2)
    expect(d(gap[9])).toBe(0.4648)
    expect(d(gap[99])).toBe(0.2145)
    expect(gap[999]).toBeCloseTo(1.0e-4, 5)
    expect(gap[9999]).toBeCloseTo(2.4e-8, 9)
  })
})

describe('UC08 ch2 i2-2 primal-dual iteration', () => {
  it('default iterates, eigenvalues and contraction', () => {
    const r = i22Run(0.5, 1, [-1, 1], 40)
    const want: [number, number][] = [[-1, 1], [-1, 0.5], [-0.75, 0], [-0.375, -0.375], [0, -0.5625]]
    want.forEach((p, i) => {
      expect(r.pts[i][0]).toBeCloseTo(p[0], 12)
      expect(r.pts[i][1]).toBeCloseTo(p[1], 12)
    })
    const e = i22Eigen(0.5, 1)
    expect(e.complex).toBe(true)
    expect(d(e.re[0])).toBe(0.75)
    expect(d(e.im[0])).toBe(0.433)
    expect(d(e.radius)).toBe(0.866)
    expect(e.det).toBeCloseTo(0.75, 12)
    expect(i22Verdict(e.radius)).toBe('contracts')
    expect(r.norm2[10]).toBeCloseTo(0.0563, 4)
  })
  it('ρ = 0 spirals out by √(1 + α²); repeated real eigenvalue at α = 0.5, ρ = 2', () => {
    const e = i22Eigen(0.5, 0)
    expect(d(e.radius)).toBe(1.118)
    expect(i22Verdict(e.radius)).toBe('expands')
    const r = i22Run(0.5, 0, [-1, 1], 10)
    expect(r.norm2[10]).toBeCloseTo(2 * Math.pow(1.25, 10), 9)
    expect(d(r.norm2[10])).toBe(18.6265)
    const rep = i22Eigen(0.5, 2)
    expect(rep.complex).toBe(false)
    expect(rep.re).toEqual([0.5, 0.5])
    expect(rep.im).toEqual([0, 0])
    expect(i22Verdict(1)).toBe('neutral')
  })
  it('divergence stops the run instead of overflowing; the origin is a fixed point', () => {
    const r = i22Run(2, 0, [-1, 1], 200)
    expect(r.diverged).toBe(true)
    expect(r.norm2.every((v) => Number.isFinite(v))).toBe(true)
    const z = i22Run(0.5, 1, [0, 0], 20)
    expect(z.norm2.every((v) => v === 0)).toBe(true)
  })
})

describe('UC08 ch2 f2-4 primal-dual subgradient on an LP', () => {
  const r = f24Run(100000)
  it('window maxima and final multipliers', () => {
    const max = (a: Float64Array, lo: number, hi: number) => Math.max(...Array.from(a.subarray(lo, hi)))
    const v2 = max(r.viol, 1000, 10000)
    expect(v2).toBeLessThanOrEqual(0.0015)
    expect(v2).toBeGreaterThan(0.0014)
    const s2 = max(r.sub, 1000, 10000)
    expect(s2).toBeLessThanOrEqual(0.0028)
    expect(s2).toBeGreaterThan(0.0027)
    const v3 = max(r.viol, 10000, 100000)
    expect(v3).toBeLessThanOrEqual(0.00015)
    expect(v3).toBeGreaterThan(0.00014)
    const s3 = max(r.sub, 10000, 100000)
    expect(s3).toBeLessThanOrEqual(0.00029)
    expect(s3).toBeGreaterThan(0.00028)
    expect(r.lambdaFinal.map((v) => d(v))).toEqual([1.1861, 1.1309, 0])
    expect(r.subCurve.length).toBeLessThan(4000)
  })
})
