import { describe, expect, it } from 'vitest'
import {
  F201, F202, F203, F204, I201_DEFAULT, I201_NMAX, I202_DEFAULT, analyzeSums, brownianGrid, callGreeks, f201Data, heatArea, heatInitial, heatU, hedgeHistogram, hedgeWithinBudget, logDrift, ouHalfLife, ouMean, ouPath, ouSd,
  ouStationarySd, pLoss, residualText, riemannSums, simulateHedge, subsample, thetaSum,
} from '../uc11/math-ch20'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC11 ch20 Itô sums', () => {
  it('four-step example of Section 20.3 (B = 0, .3, -.2, .1, .6)', () => {
    const b = [0, 0.3, -0.2, 0.1, 0.6]
    const s = riemannSums(b)
    close(s.qv, 0.68, 1e-12)
    close(s.left, 0.18 - 0.34, 1e-12)
    close(s.right, 0.52, 1e-12)
    close(thetaSum(b, 0.5), 0.18, 1e-12)
  })
  it('f20-1 exact identities hold for every n on the same path', () => {
    const d = f201Data()
    expect(d.rows).toHaveLength(12)
    for (const r of d.rows) {
      close(r.left, d.half - 0.5 * r.qv, 1e-10)
      close(r.right, d.half + 0.5 * r.qv, 1e-10)
      close(r.left + r.right, d.bT * d.bT, 1e-10)
    }
    close(d.limitRight - d.limitLeft, 1, 1e-12)
    // the quadratic variation settles near T = 1
    close(d.rows[11].qv, 1, 0.1)
  })
  it('subsampling keeps the same path (endpoint and coarse values)', () => {
    const fine = brownianGrid(F201.nMax, 1, 3)
    const b = subsample(fine, 4)
    expect(b[4]).toBe(fine[4096])
    expect(b[1]).toBe(fine[1024])
  })
  it('i20-1 identity residual is below 1e-10 for all θ and n, and the theory defaults', () => {
    const fine = brownianGrid(I201_NMAX, 1, 3)
    for (const logN of [1, 4, 10, 14]) for (const theta of [0, 0.25, 0.5, 1]) {
      const r = analyzeSums(fine, logN, theta, 1)
      expect(Math.abs(r.residual)).toBeLessThan(1e-10)
      expect(residualText(r.residual)).toBe('0 (exact identity)')
    }
    const r = analyzeSums(fine, I201_DEFAULT.logN, I201_DEFAULT.theta, 1)
    expect(r.n).toBe(16)
    close(r.theoryMean, 0, 1e-12)
    close(r.theorySdQ, 0.3536, 5e-5)
    close(r.theoryVarIto, 0.46875, 1e-12)
    close(analyzeSums(fine, 1, 0, 2).theoryVarIto, (4 * 1) / 4, 1e-12)
    close(analyzeSums(fine, 4, 0.5, 1).limit, r.halfB2, 1e-12)
  })
  it('Monte Carlo: E[S_θ] = θT, E[Q_n] = T, Var[S_0] = T²(n−1)/(2n)', () => {
    const n = 16
    const T = 2
    let q = 0
    let s0 = 0
    let s0sq = 0
    let s1 = 0
    const R = 4000
    for (let k = 0; k < R; k++) {
      const b = brownianGrid(n, T, 1000 + k)
      q += riemannSums(b).qv
      const a = thetaSum(b, 0)
      s0 += a
      s0sq += a * a
      s1 += thetaSum(b, 1)
    }
    close(q / R, T, 0.05)
    close(s0 / R, 0, 0.06)
    close(s1 / R, T, 0.06)
    close(s0sq / R, (T * T * (n - 1)) / (2 * n), 0.15)
  })
})

describe('UC11 ch20 GBM loss probability, OU, heat', () => {
  it('f20-2 check values', () => {
    const want: [number, number, number][] = [
      [0.2, 1, 0.3446], [0.2, 10, 0.103], [0.2, 50, 0.0023],
      [0.4, 1, 0.4801], [0.4, 10, 0.4372], [0.4, 50, 0.3618],
      [0.6, 1, 0.553], [0.6, 10, 0.6634], [0.6, 50, 0.8271],
    ]
    for (const [s, T, p] of want) close(pLoss(T, F202.mu, s), p, 6e-5)
    close(logDrift(0.1, 0.2), 0.08, 1e-12)
    close(logDrift(0.1, 0.6), -0.08, 1e-12)
    close(pLoss(1e-6, 0.1, 0.2), 0.5, 1e-3)
  })
  it('f20-3 mean, SD and stationary band', () => {
    close(ouMean(2), 0.047358, 1e-6)
    close(ouSd(2), 0.018597, 1e-6)
    close(ouMean(10), 0.040135, 1e-6)
    close(ouSd(10), 0.0199995, 1e-6)
    close(ouStationarySd(), 0.02, 1e-12)
    close(ouHalfLife(), 1.3863, 1e-4)
    close(ouSd(0), 0, 1e-12)
  })
  it('OU recursion: 2520 steps, mean and SD of the ensemble match theory at t = 2', () => {
    const p = ouPath(F203.seed)
    expect(p).toHaveLength(2521)
    expect(p[0]).toBe(0.06)
    const R = 600
    const m = 504
    let s = 0
    let ss = 0
    for (let k = 0; k < R; k++) {
      const v = ouPath(500 + k)[m]
      s += v
      ss += v * v
    }
    const mean = s / R
    close(mean, ouMean(2), 0.0018)
    close(Math.sqrt(ss / R - mean * mean), ouSd(2), 0.0015)
  })
  it('f20-4 check values and area', () => {
    close(heatU(1, 0.01), 1, 1e-4)
    close(heatU(1, 0.25), 0.9545, 5e-5)
    close(heatU(1, 1), 0.6827, 5e-5)
    close(heatU(1, 4), 0.3829, 5e-5)
    close(heatU(0.5, 0.25), 0.84, 5e-5)
    for (const t of F204.times) close(heatArea(t), 2, 1e-4)
    expect([heatInitial(1), heatInitial(0), heatInitial(2), heatInitial(3)]).toEqual([1, 0.5, 0.5, 0])
  })
})

describe('UC11 ch20 delta hedge', () => {
  const g = callGreeks(100, 100, 0.05, 0.2, 0.5)
  it('default price, delta, gamma, frozen-Γ SD', () => {
    close(g.price, 6.8887, 5e-5)
    close(g.delta, 0.5977, 5e-5)
    close(g.gamma, 0.027359, 5e-7)
    close((g.gamma * 1e4 * 0.04 * 0.5) / Math.sqrt(252), 0.3447, 5e-5)
  })
  const run = (over: object) => simulateHedge({ ...I202_DEFAULT, M: 20000, ...over })
  it('SD falls like 1/√N with mean near 0', () => {
    const ref: [number, number][] = [[16, 1.2], [64, 0.6], [126, 0.43], [256, 0.3]]
    for (const [N, sd] of ref) {
      const r = run({ N })
      close(r.sd, sd, 0.05 * sd + 0.02)
      expect(Math.abs(r.mean)).toBeLessThan(0.05)
    }
  })
  it('volatility mismatch shifts the mean (σ_real = 0.25 → about −1.39); drift does not', () => {
    close(run({ sigmaReal: 0.25 }).mean, -1.39, 0.12)
    expect(Math.abs(run({ mu: -0.3 }).mean)).toBeLessThan(0.06)
  })
  it('N = 1 is a static hedge; sample path starts at 0 and ends at the final P&L scale', () => {
    const r = simulateHedge({ ...I202_DEFAULT, N: 1, M: 200 })
    expect(r.sample.delta).toHaveLength(1)
    expect(Number.isFinite(r.sd)).toBe(true)
    const q = simulateHedge(I202_DEFAULT)
    expect(q.sample.pnl[0]).toBe(0)
    expect(q.sample.pnl).toHaveLength(127)
    expect(q.sample.pnl[126]).toBeCloseTo(q.pnl[0], 10)
    expect(q.sample.delta).toHaveLength(126)
  })
  it('deep out-of-the-money option is valid (delta ~ 0) and histogram handles zero spread', () => {
    const r = simulateHedge({ ...I202_DEFAULT, K: 150, sigma: 0.05, sigmaReal: 0.05, tau: 0.05, M: 200 })
    expect(r.delta0).toBeLessThan(1e-6)
    const h = hedgeHistogram(r.pnl, 0)
    expect(h.degenerate).toBe(true)
    expect(h.counts.reduce((a, b) => a + b, 0)).toBe(200)
    const h2 = hedgeHistogram(run({ N: 16 }).pnl, 1)
    expect(h2.counts).toHaveLength(40)
    expect(h2.counts.reduce((a, b) => a + b, 0)).toBe(20000)
  })
  it('budget guard', () => {
    expect(hedgeWithinBudget(1000, 4000)).toBe(true)
    expect(hedgeWithinBudget(1000, 4100)).toBe(false)
  })
})
