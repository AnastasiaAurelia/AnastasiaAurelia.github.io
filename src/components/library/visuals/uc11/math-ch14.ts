/**
 * UC11 chapter 14 — pure mathematics for f14-1 … f14-3 and i14-1 (a portfolio of long-shot drug projects: the
 * single-project lottery, the Sharpe ratio of an equal-weighted pool with pairwise correlation, binomial versus
 * beta-binomial numbers of successes). No React; unit-tested in uc11-ch14-math.test.ts.
 */

/* ───────────── special functions ───────────── */

const LANCZOS = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]

/** ln Γ(x) for x > 0 (Lanczos, g = 7). */
export function lgamma(x: number): number {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x)
  const z = x - 1
  let a = 0.99999999999980993
  const t = z + 7.5
  for (let i = 0; i < 8; i++) a += LANCZOS[i] / (z + i + 1)
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(a)
}
export const lbeta = (a: number, b: number): number => lgamma(a) + lgamma(b) - lgamma(a + b)
export const lchoose = (n: number, k: number): number => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1)

/** Binomial(N, p) probability of k successes. */
export function binomPmf(N: number, p: number, k: number): number {
  if (k < 0 || k > N) return 0
  return Math.exp(lchoose(N, k) + k * Math.log(p) + (N - k) * Math.log1p(-p))
}
/** Beta-binomial(N, a, b) probability of k successes: C(N, k) B(k + a, N − k + b)/B(a, b). */
export function betaBinomPmf(N: number, a: number, b: number, k: number): number {
  if (k < 0 || k > N) return 0
  return Math.exp(lchoose(N, k) + lbeta(k + a, N - k + b) - lbeta(a, b))
}

/* ───────────── the project (f14-1, i14-1) ───────────── */

export const COST = 0.2
export const WAIT = 10
export const RATE = 0.1

/** Present value at year 10 of c a year for L years at 10 %: c(1 − 1.1^(−L))/0.1. */
export const pvAtYear10 = (c: number, L: number): number => (c * (1 - 1.1 ** -L)) / RATE

export interface Project {
  pv: number
  /** Multiple M = PV/C. */
  M: number
  /** E[X] = pM. */
  mean: number
  sd: number
  /** Annual mean g = E[X]^(1/T) − 1. */
  g: number
  /** Annual risk s = sd/√T. */
  s: number
  S1: number
}
export function project(c: number, L: number, p: number): Project {
  const pv = pvAtYear10(c, L)
  const M = pv / COST
  const mean = p * M
  const sd = M * Math.sqrt(p * (1 - p))
  const g = mean ** (1 / WAIT) - 1
  const s = sd / Math.sqrt(WAIT)
  return { pv, M, mean, sd, g, s, S1: g / s }
}
export const F141 = { c: 2, L: 10, p: 0.05 }

/* ───────────── pooling (f14-2, i14-1) ───────────── */

/** f = 1/N + (1 − 1/N)ρ, the variance factor of an equal-weighted pool. */
export const poolFactor = (N: number, rho: number): number => 1 / N + (1 - 1 / N) * rho
/** S_N = S_1/√f. */
export const sharpeN = (S1: number, N: number, rho: number): number => S1 / Math.sqrt(poolFactor(N, rho))
/** Ceiling S_1/√ρ (null at ρ = 0). */
export const ceilingOf = (S1: number, rho: number): number | null => (rho > 0 ? S1 / Math.sqrt(rho) : null)

/** f14-2: S_1 as printed in the chapter (g = 0.11878, s = 4.2349). */
export const F142 = { S1: 0.02805, rhos: [0, 1 / 21, 0.1, 0.3], N: 150, sp500: 0.33 }

/* ───────────── number of successes (f14-3, i14-1) ───────────── */

/** Break-even number of successes K* = ⌈N/M⌉ (a 1e-9 guard against floating-point noise at exact integers). */
export const breakEven = (N: number, M: number): number => Math.ceil(N / M - 1e-9)

export interface Successes {
  kind: 'binomial' | 'beta-binomial'
  a: number | null
  b: number | null
  /** P(K = k), k = 0..N. */
  pmf: number[]
}
/** Binomial at ρ = 0; beta-binomial with a + b = 1/ρ − 1 and a = p(a + b) otherwise (pairwise correlation exactly ρ). */
export function successes(N: number, p: number, rho: number): Successes {
  if (rho <= 0) return { kind: 'binomial', a: null, b: null, pmf: Array.from({ length: N + 1 }, (_, k) => binomPmf(N, p, k)) }
  const ab = 1 / rho - 1
  const a = p * ab
  const b = (1 - p) * ab
  return { kind: 'beta-binomial', a, b, pmf: Array.from({ length: N + 1 }, (_, k) => betaBinomPmf(N, a, b, k)) }
}

export interface PoolResult {
  proj: Project
  f: number
  sN: number
  SN: number
  ceiling: number | null
  Kstar: number
  /** True when even N successes cannot return the capital (K* > N). */
  hopeless: boolean
  /** P(K < K*). */
  pLoss: number
  dist: Successes
}
export interface PoolInputs {
  N: number
  rho: number
  p: number
  c: number
  L: number
}
export const I141_DEFAULT: PoolInputs = { N: 150, rho: 0, p: 0.05, c: 2, L: 10 }

export function pool({ N, rho, p, c, L }: PoolInputs): PoolResult {
  const proj = project(c, L, p)
  const f = poolFactor(N, rho)
  const sN = proj.s * Math.sqrt(f)
  const Kstar = breakEven(N, proj.M)
  const dist = successes(N, p, rho)
  const hopeless = Kstar > N
  let pLoss = 1
  if (!hopeless) {
    pLoss = 0
    for (let k = 0; k < Kstar; k++) pLoss += dist.pmf[k]
    pLoss = Math.min(1, pLoss)
  }
  return { proj, f, sN, SN: proj.g / sN, ceiling: ceilingOf(proj.S1, rho), Kstar, hopeless, pLoss, dist }
}

/** Mean and standard deviation of K for a binomial / beta-binomial pmf array. */
export function pmfMoments(pmf: number[]): { mean: number; sd: number } {
  let m = 0
  let m2 = 0
  pmf.forEach((q, k) => {
    m += k * q
    m2 += k * k * q
  })
  return { mean: m, sd: Math.sqrt(Math.max(0, m2 - m * m)) }
}

/** P(K ≤ k) from a pmf array. */
export const cdfAt = (pmf: number[], k: number): number => pmf.slice(0, Math.max(0, k + 1)).reduce((a, b) => a + b, 0)

/** f14-3: N = 150 projects, p = 0.05 known versus p ~ Beta(1, 19). */
export const F143 = { N: 150, p: 0.05, a: 1, b: 19, kMax: 30, breakEvenAt: 2.5 }
