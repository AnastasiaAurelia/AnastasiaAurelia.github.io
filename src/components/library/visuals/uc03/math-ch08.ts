/**
 * UC03 chapter 8 — pure mathematics for f8-1 … f8-4, i8-1 and i8-2 (the framework of hypothesis testing).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { mulberry32 } from '../uc02/math-ch01'
import { normCdf, normInv, normPdf, normSf } from '../uc02/math-ch10'

export { normCdf, normInv, normPdf, normSf }

/** Two-sided Gaussian p-value 2(1 − Φ(|t|)). */
export const pTwoSided = (t: number) => 2 * normSf(Math.abs(t))
export const Q_975 = 1.959963984540054

/* ───────────── f8-1: the two coins ───────────── */

/** Standardised statistic √n (p̂ − 1/2)/(1/2) for k heads in n tosses of a coin tested against fairness. */
export const coinStat = (n: number, heads: number) => (Math.sqrt(n) * (heads / n - 0.5)) / 0.5
export const F81_COINS = [
  { name: 'Coin 1', n: 80, heads: 54 },
  { name: 'Coin 2', n: 30, heads: 13 },
] as const

/* ───────────── f8-2 and i8-1: the runners' test ───────────── */

export const MU0 = 103.5
export const SIGMA2 = 373
export const SIGMA = Math.sqrt(SIGMA2)
export const F82_NS = [25, 100, 400] as const
export const F82_RANGE: [number, number] = [92, 108]

/** Power of the one-sided level-α test of H0: μ ≥ 103.5 against μ < 103.5 at the true mean μ. */
export const powerOne = (mu: number, n: number, alpha: number) => normCdf(-normInv(1 - alpha) + (Math.sqrt(n) * (MU0 - mu)) / SIGMA)
/** Power of the two-sided test of H0: μ = 103.5. */
export function powerTwo(mu: number, n: number, alpha: number): number {
  const q = normInv(1 - alpha / 2)
  const d = (Math.sqrt(n) * (MU0 - mu)) / SIGMA
  return normCdf(-q + d) + normCdf(-q - d)
}

export type Alt = 'one' | 'two'
export const I81_DEFAULT = { mu: 100, n: 100, alpha: 0.05, alt: 'one' as Alt }
export const I81_X_RANGE: [number, number] = [85, 125]

export interface Runners {
  /** Standard deviation of the sample mean, σ/√n. */
  se: number
  /** Cut-off(s): one-sided [x_c]; two-sided [lower, upper]. */
  cutoffs: number[]
  /** P_μ[reject]: the power when μ lies in H1, the false-alarm probability when it lies in H0. */
  reject: number
  /** 1 − reject. */
  typeII: number
  /** Rejection probability at the boundary μ = 103.5 (equals α). */
  typeI: number
  /** One-sided mode with μ ≥ 103.5: the truth lies inside the null. */
  inNull: boolean
  /** Two-sided mode with μ = 103.5. */
  atNull: boolean
}

export function runners(mu: number, n: number, alpha: number, alt: Alt): Runners {
  const se = SIGMA / Math.sqrt(n)
  if (alt === 'one') {
    const xc = MU0 - normInv(1 - alpha) * se
    const reject = powerOne(mu, n, alpha)
    return { se, cutoffs: [xc], reject, typeII: 1 - reject, typeI: powerOne(MU0, n, alpha), inNull: mu >= MU0, atNull: false }
  }
  const q = normInv(1 - alpha / 2)
  const reject = powerTwo(mu, n, alpha)
  return { se, cutoffs: [MU0 - q * se, MU0 + q * se], reject, typeII: 1 - reject, typeI: powerTwo(MU0, n, alpha), inNull: false, atNull: Math.abs(mu - MU0) < 1e-9 }
}

/* ───────────── f8-3 ───────────── */

export const F83_T = 1.5
export const F83_P = pTwoSided(F83_T)

/* ───────────── i8-2: p-values under H0 and under alternatives ───────────── */

export const I82_DEFAULT = { mu: 0, n: 25, R: 1000, alpha: 0.05, seed: 8 }
export const I82_BINS = 20

/** Theoretical rejection probability of the two-sided Z test at level α when the true mean is μ (σ = 1). */
export const rejectionProb = (mu: number, n: number, alpha: number) => {
  const q = normInv(1 - alpha / 2)
  const d = Math.sqrt(n) * mu
  return normCdf(-q + d) + normCdf(-q - d)
}

export interface PValueSim {
  p: Float64Array
  /** Density histogram over 20 equal bins of [0, 1]. */
  density: number[]
  /** Fraction of the p-values at most α. */
  fraction: number
  mean: number
}

/**
 * R two-sided Z-test p-values for data N(mu, 1) of size n. The sample mean is drawn directly (X̄ ~ N(mu, 1/n), so
 * T = √n X̄ = √n mu + Z with Z standard Gaussian) — the same law as simulating the n observations.
 */
export function simulateP(mu: number, n: number, R: number, alpha: number, seed: number): PValueSim {
  const rng = mulberry32(seed * 2654435761 + 88)
  const p = new Float64Array(R)
  const counts = new Array<number>(I82_BINS).fill(0)
  let hit = 0
  let sum = 0
  for (let r = 0; r < R; r++) {
    const z = Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng())
    const pv = pTwoSided(Math.sqrt(n) * mu + z)
    p[r] = pv
    sum += pv
    if (pv <= alpha) hit++
    counts[Math.min(I82_BINS - 1, Math.floor(pv * I82_BINS))]++
  }
  return { p, density: counts.map((c) => c / (R / I82_BINS)), fraction: hit / R, mean: sum / R }
}

/* ───────────── f8-4: type I / type II trade-off ───────────── */

/** β as a function of α for the threshold test X > c: β = Φ(Φ⁻¹(1 − α) − d). */
export const betaOfAlpha = (alpha: number, d: number) => normCdf(normInv(1 - alpha) - d)
export const F84_DS = [1, 2, 3] as const
export const F84_POINTS = [
  { c: 1, label: 'c = 1' },
  { c: 1.645, label: 'c = 1.645 (level 5%)' },
  { c: 2.326, label: 'c = 2.326 (level 1%)' },
] as const
export const alphaOfC = (c: number) => normSf(c)
export const betaOfC = (c: number, d: number) => normCdf(c - d)
