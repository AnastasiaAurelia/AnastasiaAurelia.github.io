import { describe, expect, it } from 'vitest'
import {
  ANNEAL_DEFAULTS,
  AnnealRun,
  DSM,
  F211,
  NOISE_LEVELS,
  annealIssue,
  annealReadouts,
  denoised,
  densityHistogram,
  driftPath,
  dsmSample,
  exactNoisyScore,
  langevinFacts,
  levelEps,
  levelSigmas,
  mixtureDensity,
  mixtureScore,
  normalStream,
  simulateLangevin,
  valleyRatio,
} from '../uc08/math-ch21'

const near = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol)

describe('UC08 ch21 Gaussian Langevin (f21-1, i21-1)', () => {
  it('defaults a = 0.25, ε = 0.5', () => {
    const f = langevinFacts(0.25, 0.5)
    near(f.B, 0.9375, 1e-12)
    near(f.P!, 4.129032, 1e-6)
    near(f.targetVariance, 4, 1e-12)
    near(f.biasPercent!, 3.2258, 1e-3)
    near(f.stepsPerEfold!, 15.5, 0.05)
    expect(f.unstable).toBe(false)
  })
  it('drift values', () => {
    const d = driftPath(10, 0.9375, 60)
    near(d[1], 9.375, 1e-12)
    near(d[10], 5.2446, 1e-4)
    near(d[50], 0.3968, 1e-4) // the spec prints 0.3973; 10 × 0.9375^50 = 0.39679
  })
  it('stability limit and the 700 % warning', () => {
    expect(langevinFacts(1, 4).unstable).toBe(true)
    expect(langevinFacts(4, 8).P).toBeNull()
    const w = langevinFacts(1, 3.6)
    expect(w.hugeBias).toBe(true)
    expect(Number.isFinite(w.P!)).toBe(true)
    expect(langevinFacts(1, 3.4).hugeBias).toBe(false)
    expect(langevinFacts(1, 2).stepsPerEfold).toBe(0)
  })
  it('the seeded 20000-chain histogram follows the stationary variance', () => {
    const x = simulateLangevin(F211.a, F211.eps, F211.chains, F211.chainSteps, F211.x0, 7)
    let s2 = 0
    for (const v of x) s2 += v * v
    near(s2 / x.length, 4.129032, 0.12)
    const h = densityHistogram(x, -8, 8, 30)
    expect(h).toHaveLength(30)
    near(h.reduce((s, v) => s + v, 0) * (16 / 30), 1, 0.03)
    // deterministic
    expect(Array.from(simulateLangevin(0.25, 0.5, 5, 10, 10, 7))).toEqual(Array.from(simulateLangevin(0.25, 0.5, 5, 10, 10, 7)))
  })
  it('the normal stream has mean 0 and variance 1', () => {
    const z = normalStream(3)
    let s = 0
    let s2 = 0
    const n = 100000
    for (let i = 0; i < n; i++) {
      const v = z()
      s += v
      s2 += v * v
    }
    near(s / n, 0, 0.02)
    near(s2 / n, 1, 0.03)
  })
})

describe('UC08 ch21 mixture scores (f21-2)', () => {
  it('score values for π = 0.5 and 0.1', () => {
    near(mixtureScore(-1, 0.5), -2.997317, 1e-6)
    near(mixtureScore(-0.5, 0.5), -3.35611, 1e-6)
    near(mixtureScore(0, 0.5), 0, 1e-12)
    near(mixtureScore(1, 0.5), 2.997317, 1e-6)
    near(mixtureScore(-1, 0.1), -2.999702, 1e-6)
    near(mixtureScore(-0.5, 0.1), -3.483752, 1e-6)
    near(mixtureScore(0, 0.1), -3.2, 1e-6)
    near(mixtureScore(0.5, 0.1), 2.367892, 1e-6)
    near(mixtureScore(1, 0.1), 2.975919, 1e-6)
  })
  it('density peak and valley', () => {
    near(mixtureDensity(4, 0.5), 0.199471, 1e-6)
    near(mixtureDensity(0, 0.5), 1.338e-4, 1e-7)
  })
})

describe('UC08 ch21 denoising score matching (f21-3)', () => {
  it('slope close to −0.2 and the denoised point 2.4', () => {
    expect(DSM.n).toBe(200)
    const s = dsmSample()
    expect(s.xt).toHaveLength(200)
    near(s.slope, -0.2, 0.05)
    near(exactNoisyScore(3), -0.6, 1e-12)
    near(denoised(3), 2.4, 1e-12)
  })
})

describe('UC08 ch21 noisy mixtures (f21-4)', () => {
  it('valley-to-mode ratios', () => {
    const want = [6.709e-4, 0.036631, 0.403123, 1.068461, 1.084217]
    NOISE_LEVELS.forEach((n, i) => near(valleyRatio(n.v) / want[i], 1, 2e-3))
    near(NOISE_LEVELS[3].sigma, Math.sqrt(15), 1e-12)
    near(valleyRatio(101), 1.069, 1e-3)
    near(valleyRatio(1.01), 7.262e-4, 1e-6)
  })
})

describe('UC08 ch21 annealed Langevin (i21-2)', () => {
  it('levels, step sizes and readouts at the defaults', () => {
    const s = levelSigmas(ANNEAL_DEFAULTS)
    expect(s).toHaveLength(10)
    near(s[0], 10, 1e-12)
    near(s[9], 0.1, 1e-12)
    const e = levelEps(ANNEAL_DEFAULTS)
    near(e[0], 100, 1e-9)
    near(e[9], 0.01, 1e-12)
    const r = annealReadouts(ANNEAL_DEFAULTS)
    near(r.eps1, 100, 1e-9)
    near(r.epsL, 0.01, 1e-12)
    near(r.driftToNoise, 0.5, 1e-12)
    near(r.barrierFirst, 1.069, 1e-3)
    near(r.barrierLast, 7.262e-4, 1e-6)
    expect(annealIssue(ANNEAL_DEFAULTS)).toBeNull()
  })
  it('edge cases: order, single level, instability', () => {
    expect(annealIssue({ ...ANNEAL_DEFAULTS, sigmaMin: 10 })).toEqual({ kind: 'order' })
    expect(levelSigmas({ ...ANNEAL_DEFAULTS, L: 1 })).toEqual([0.1])
    const bad = annealIssue({ ...ANNEAL_DEFAULTS, eps0: 0.1, sigmaMax: 20, L: 3 })
    expect(bad && bad.kind).toBe('unstable')
  })
  it('annealing recovers the 0.2 weight; one step per level does not', () => {
    const good = new AnnealRun(ANNEAL_DEFAULTS)
    good.runAll()
    near(good.rightFraction(), 0.2, 0.05)
    const bad = new AnnealRun({ ...ANNEAL_DEFAULTS, T: 1 })
    bad.runAll()
    expect(bad.rightFraction()).toBeGreaterThan(0.3)
    expect(bad.rightFraction()).toBeLessThan(0.5)
    const plain = new AnnealRun({ ...ANNEAL_DEFAULTS, plain: true, L: 2, T: 50 })
    plain.runAll()
    expect(plain.rightFraction()).toBeLessThan(0.02)
  })
  it('step() advances one level and stops at the end', () => {
    const r = new AnnealRun({ ...ANNEAL_DEFAULTS, L: 3, T: 2 }, 100)
    r.step()
    expect(r.level).toBe(1)
    r.runAll()
    expect(r.level).toBe(3)
    expect(r.done).toBe(true)
    r.step()
    expect(r.level).toBe(3)
  })
})
