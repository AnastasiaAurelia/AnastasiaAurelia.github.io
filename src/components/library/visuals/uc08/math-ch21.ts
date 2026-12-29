/**
 * UC08 chapter 21 — pure mathematics for f21-1 … f21-4, i21-1 and i21-2: the Gaussian Langevin sampler and its
 * exact stationary law, the score of a two-mode mixture, denoising score matching for Gaussian data, noisy mixtures,
 * and annealed Langevin dynamics. Simulations use a seeded generator (mulberry32 + Box–Muller), so every render
 * shows the same chains for the same inputs.
 */
import { mulberry32 } from './math-shared'

/* ───────────────────────── random numbers ───────────────────────── */

/** Standard normal stream from a seed (Box–Muller; both variates of each pair are used). */
export function normalStream(seed: number): () => number {
  const u = mulberry32(seed)
  let spare: number | null = null
  return () => {
    if (spare !== null) {
      const v = spare
      spare = null
      return v
    }
    let a = u()
    while (a < 1e-300) a = u()
    const b = u()
    const r = Math.sqrt(-2 * Math.log(a))
    spare = r * Math.sin(2 * Math.PI * b)
    return r * Math.cos(2 * Math.PI * b)
  }
}

export const normalPdf = (x: number, mean: number, variance: number) => Math.exp(-((x - mean) ** 2) / (2 * variance)) / Math.sqrt(2 * Math.PI * variance)

/** Density-normalised histogram of `x` over [lo, hi] with `bins` equal bins (mass outside the range is not counted in any bin). */
export function densityHistogram(x: ArrayLike<number>, lo: number, hi: number, bins: number): number[] {
  const counts = new Array<number>(bins).fill(0)
  const w = (hi - lo) / bins
  for (let i = 0; i < x.length; i++) {
    const v = x[i]
    if (v >= lo && v < hi) counts[Math.floor((v - lo) / w)]++
  }
  return counts.map((c) => c / (x.length * w))
}

/* ───────────────────────── Gaussian Langevin sampler (f21-1, i21-1) ───────────────────────── */

/** Target f(x) = a x²/2 (density N(0, 1/a)); chain x⁺ = (1 − ε a/2) x + √ε z. */
export interface LangevinFacts {
  /** B = 1 − ε a / 2. */
  B: number
  /** True when ε a ≥ 4: the chain has no stationary law. */
  unstable: boolean
  /** P = 1/(a (1 − ε a/4)) (null when unstable). */
  P: number | null
  targetVariance: number
  /** Percent excess of the stationary variance over the target: P a − 1. */
  biasPercent: number | null
  /** Steps per e-fold 1/(−ln |B|); 0 when B = 0. */
  stepsPerEfold: number | null
  /** ε a > 3.5, i.e. bias above 700 %. */
  hugeBias: boolean
}

export function langevinFacts(a: number, eps: number): LangevinFacts {
  const ea = eps * a
  const B = 1 - ea / 2
  const unstable = ea >= 4 - 1e-12
  if (unstable) return { B, unstable, P: null, targetVariance: 1 / a, biasPercent: null, stepsPerEfold: null, hugeBias: false }
  const P = 1 / (a * (1 - ea / 4))
  const absB = Math.abs(B)
  return {
    B,
    unstable,
    P,
    targetVariance: 1 / a,
    biasPercent: 100 * (P * a - 1),
    stepsPerEfold: absB < 1e-12 ? 0 : 1 / -Math.log(absB),
    hugeBias: ea > 3.5 + 1e-12,
  }
}

/** Final states of `chains` independent chains after `steps` steps from x0. */
export function simulateLangevin(a: number, eps: number, chains: number, steps: number, x0: number, seed: number): Float64Array {
  const z = normalStream(seed)
  const B = 1 - (eps * a) / 2
  const s = Math.sqrt(eps)
  const x = new Float64Array(chains).fill(x0)
  for (let t = 0; t < steps; t++) for (let i = 0; i < chains; i++) x[i] = B * x[i] + s * z()
  return x
}

/** One chain path x_0 … x_steps. */
export function langevinPath(a: number, eps: number, steps: number, x0: number, seed: number): number[] {
  const z = normalStream(seed)
  const B = 1 - (eps * a) / 2
  const s = Math.sqrt(eps)
  const out = [x0]
  for (let t = 0; t < steps; t++) out.push(B * out[t] + s * z())
  return out
}

/** f21-1 constants: f = x²/8 (a = 0.25), ε = 0.5, x_0 = 10. */
export const F211 = { a: 0.25, eps: 0.5, x0: 10, steps: 60, chainSteps: 400, chains: 20000 }

/** Noiseless gradient descent x_t = x_0 B^t. */
export const driftPath = (x0: number, B: number, steps: number) => Array.from({ length: steps + 1 }, (_, t) => x0 * Math.pow(B, t))

/** i21-1 mean curve 10 B^t, t = 0..60. */
export const meanCurve = (B: number, x0 = 10, steps = 60) => driftPath(x0, B, steps)

/* ───────────────────────── mixtures: scores and noise (f21-2, f21-4) ───────────────────────── */

export const MIX_M = 4

/** Mixture (1 − π) N(−4, v) + π N(4, v). */
export const mixtureDensity = (x: number, pi: number, v = 1) => (1 - pi) * normalPdf(x, -MIX_M, v) + pi * normalPdf(x, MIX_M, v)

/** Score of the mixture: s(x) = −x/v + (m/v) tanh(m x / v + ½ ln(π/(1 − π))). */
export const mixtureScore = (x: number, pi: number, v = 1) => -x / v + (MIX_M / v) * Math.tanh((MIX_M * x) / v + 0.5 * Math.log(pi / (1 - pi)))

/** Valley-to-mode ratio p(0)/p(4) of the equal-weight noisy mixture with component variance v = 1 + σ². */
export const valleyRatio = (v: number) => (2 * Math.exp(-8 / v)) / (1 + Math.exp(-32 / v))

/** f21-4: noise levels and component variances. */
export const NOISE_LEVELS: { sigma: number; v: number; label: string }[] = [
  { sigma: 0, v: 1, label: '0' },
  { sigma: 1, v: 2, label: '1' },
  { sigma: 2, v: 5, label: '2' },
  { sigma: Math.sqrt(15), v: 16, label: '3.873' },
  { sigma: 4, v: 17, label: '4' },
]

/* ───────────────────────── denoising score matching (f21-3) ───────────────────────── */

export const DSM = { dataVar: 4, sigma: 1, n: 200, seed: 2121 }

export interface DsmSample {
  xt: number[]
  target: number[]
  /** Least-squares slope of target on x̃ through the origin. */
  slope: number
}

export function dsmSample(n = DSM.n, seed = DSM.seed): DsmSample {
  const z = normalStream(seed)
  const xt: number[] = []
  const target: number[] = []
  for (let i = 0; i < n; i++) {
    const x = Math.sqrt(DSM.dataVar) * z()
    const nu = DSM.sigma * z()
    xt.push(x + nu)
    target.push(-nu / DSM.sigma)
  }
  let sxy = 0
  let sxx = 0
  for (let i = 0; i < n; i++) {
    sxy += xt[i] * target[i]
    sxx += xt[i] * xt[i]
  }
  return { xt, target, slope: sxx > 0 ? sxy / sxx : 0 }
}

/** Exact score of the noisy density N(0, 4 + σ²): −x̃/(4 + σ²). */
export const exactNoisyScore = (xt: number) => -xt / (DSM.dataVar + DSM.sigma ** 2)
/** Posterior mean (denoised point) x̃ + σ² s(x̃). */
export const denoised = (xt: number) => xt + DSM.sigma ** 2 * exactNoisyScore(xt)

/* ───────────────────────── annealed Langevin (i21-2) ───────────────────────── */

export const ANNEAL_WEIGHT = 0.2
export const ANNEAL_CHAINS = 20000
export const ANNEAL_SEED = 4242

export interface AnnealParams {
  sigmaMax: number
  sigmaMin: number
  L: number
  T: number
  eps0: number
  plain: boolean
}

export const ANNEAL_DEFAULTS: AnnealParams = { sigmaMax: 10, sigmaMin: 0.1, L: 10, T: 100, eps0: 0.01, plain: false }

/** Noise levels σ_1 > … > σ_L (geometric); L = 1 gives σ_min; plain mode uses σ_min at every level. */
export function levelSigmas(p: AnnealParams): number[] {
  if (p.plain || p.L === 1) return new Array<number>(p.L).fill(p.sigmaMin)
  return Array.from({ length: p.L }, (_, i) => p.sigmaMax * Math.pow(p.sigmaMin / p.sigmaMax, i / (p.L - 1)))
}

/** Step sizes ε_i = ε₀ σ_i² / σ_L². */
export const levelEps = (p: AnnealParams): number[] => levelSigmas(p).map((s) => (p.eps0 * s * s) / (p.sigmaMin * p.sigmaMin))

/** Score of the noisy target 0.8 N(−4, v) + 0.2 N(4, v), v = 1 + σ². */
export function annealScore(x: number, v: number): number {
  return -x / v + (MIX_M / v) * Math.tanh((MIX_M * x) / v + 0.5 * Math.log(ANNEAL_WEIGHT / (1 - ANNEAL_WEIGHT)))
}

/** Density of 0.8 N(−4, v) + 0.2 N(4, v). */
export const annealDensity = (x: number, v: number) => mixtureDensity(x, ANNEAL_WEIGHT, v)

export type AnnealIssue = { kind: 'order' } | { kind: 'unstable'; level: number } | null

/** A parameter problem that blocks a run: σ_min ≥ σ_max, or ε_i a_i ≥ 4 at some level i (1-based). */
export function annealIssue(p: AnnealParams): AnnealIssue {
  if (!(p.sigmaMin < p.sigmaMax)) return { kind: 'order' }
  const sig = levelSigmas(p)
  const eps = levelEps(p)
  for (let i = 0; i < sig.length; i++) if (eps[i] / (1 + sig[i] * sig[i]) >= 4 - 1e-12) return { kind: 'unstable', level: i + 1 }
  return null
}

export interface AnnealReadouts {
  eps1: number
  epsL: number
  driftToNoise: number
  barrierFirst: number
  barrierLast: number
}

export function annealReadouts(p: AnnealParams): AnnealReadouts {
  const sig = levelSigmas(p)
  const eps = levelEps(p)
  return {
    eps1: eps[0],
    epsL: eps[eps.length - 1],
    driftToNoise: Math.sqrt(p.eps0) / (2 * p.sigmaMin),
    barrierFirst: valleyRatio(1 + sig[0] * sig[0]),
    barrierLast: valleyRatio(1 + sig[sig.length - 1] ** 2),
  }
}

/** A running annealed-Langevin simulation: `step()` advances one noise level (T Langevin steps for every chain). */
export class AnnealRun {
  readonly p: AnnealParams
  readonly x: Float64Array
  level = 0
  private readonly z: () => number
  private readonly sig: number[]
  private readonly eps: number[]

  constructor(p: AnnealParams, chains = ANNEAL_CHAINS, seed = ANNEAL_SEED) {
    this.p = p
    this.z = normalStream(seed)
    this.sig = levelSigmas(p)
    this.eps = levelEps(p)
    this.x = new Float64Array(chains)
    if (p.plain) this.x.fill(-MIX_M)
    else for (let i = 0; i < chains; i++) this.x[i] = p.sigmaMax * this.z()
  }

  get done() {
    return this.level >= this.sig.length
  }

  step(): void {
    if (this.done) return
    const v = 1 + this.sig[this.level] ** 2
    const e = this.eps[this.level]
    const half = e / 2
    const root = Math.sqrt(e)
    const c0 = 0.5 * Math.log(ANNEAL_WEIGHT / (1 - ANNEAL_WEIGHT))
    const x = this.x
    const n = x.length
    for (let t = 0; t < this.p.T; t++) {
      for (let i = 0; i < n; i++) {
        const xi = x[i]
        const score = -xi / v + (MIX_M / v) * Math.tanh((MIX_M * xi) / v + c0)
        x[i] = xi + half * score + root * this.z()
      }
    }
    this.level++
  }

  runAll(): void {
    while (!this.done) this.step()
  }

  /** Fraction of chains with x > 0 (the weight of the right-hand mode; target 0.2). */
  rightFraction(): number {
    let k = 0
    for (let i = 0; i < this.x.length; i++) if (this.x[i] > 0) k++
    return k / this.x.length
  }
}
