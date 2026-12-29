/**
 * UC08 chapter 17 maths (pure, unit-tested against verification/ch17_verify.py): the drug-production plans of f17-1,
 * the support functions of f17-2, the robust LP region of i17-1, the robust SOCP portfolio of f17-3 and the inflation
 * factors of f17-4.
 */
import { mulberry32 } from './math-shared'

export type V2 = [number, number]

/* ───────────────────────── f17-1: drug production ───────────────────────── */

export const DRUG_NOMINAL = 8819.66
export const DRUG_ROBUST = 8294.57
/** Slope of the repaired nominal profit in the agent content c (profit per unit of content below 0.02). */
export const DRUG_SLOPE = 4826678
export const DRUG_C0 = 0.02

/** Realized profit of the nominal plan when the true content is c (repaired by reducing drug 1 if c < 0.02). */
export const nominalProfit = (c: number): number => (c < DRUG_C0 ? DRUG_NOMINAL + DRUG_SLOPE * (c - DRUG_C0) : DRUG_NOMINAL)
/** Content at which both plans earn the same: 0.0198912. */
export const DRUG_CROSS = DRUG_C0 - (DRUG_NOMINAL - DRUG_ROBUST) / DRUG_SLOPE
/** Relative loss 1 − P/8819.66. */
export const relLoss = (p: number): number => 1 - p / DRUG_NOMINAL
/** Price of robustness (relative drop of the robust plan against the nominal one): 5.95 %. */
export const DRUG_PRICE = relLoss(DRUG_ROBUST)

/* ───────────────────────── f17-2 / i17-1: uncertainty sets and dual norms ───────────────────────── */

export type SetKind = 'box' | 'disk' | 'diamond'

/** Dual norm ‖d‖⋆ of the norm whose unit ball is the set: box (ℓ∞) → ℓ1, disk → ℓ2, diamond (ℓ1) → ℓ∞. */
export function dualNorm(kind: SetKind, d: V2): number {
  const a = Math.abs(d[0])
  const b = Math.abs(d[1])
  return kind === 'box' ? a + b : kind === 'disk' ? Math.hypot(a, b) : Math.max(a, b)
}

/** Worst perturbation u⋆ = argmax_{u ∈ set} uᵀx for the unit-radius set (the diamond has a tie for |x₁| = |x₂|). */
export function worstPoint(kind: SetKind, x: V2): V2 {
  if (kind === 'box') return [Math.sign(x[0]), Math.sign(x[1])]
  if (kind === 'disk') {
    const n = Math.hypot(x[0], x[1])
    return n === 0 ? [0, 0] : [x[0] / n, x[1] / n]
  }
  return Math.abs(x[0]) >= Math.abs(x[1]) ? [Math.sign(x[0]), 0] : [0, Math.sign(x[1])]
}

/** Support function value max uᵀx over the unit set = ‖x‖⋆. */
export const supportValue = (kind: SetKind, x: V2): number => dualNorm(kind, x)

export const F172_X: V2 = [2, 1]

export const SET_POLY: Record<SetKind, V2[]> = {
  box: [[-1, -1], [1, -1], [1, 1], [-1, 1]],
  disk: Array.from({ length: 120 }, (_, i) => [Math.cos((2 * Math.PI * i) / 120), Math.sin((2 * Math.PI * i) / 120)] as V2),
  diamond: [[1, 0], [0, 1], [-1, 0], [0, -1]],
}

/* ───────────────────────── i17-1: robust feasible region ───────────────────────── */

export const LP_A: [V2, V2] = [[1, 2], [2, 1]]
export const LP_B = 4
export const LP_NOMINAL_VALUE = 8 / 3
export const LP_NOMINAL_REGION: V2[] = [[0, 0], [2, 0], [4 / 3, 4 / 3], [0, 2]]
export const RHO_MAX = 1
export const RHO_DEFAULT = 0.5
export const LP_SAMPLES = 40

/** Radius of the robust region in direction θ ∈ [0, π/2]: min_i 4 / (a_iᵀd + ρ‖d‖⋆). */
export function robustRadius(kind: SetKind, rho: number, theta: number): number {
  const d: V2 = [Math.cos(theta), Math.sin(theta)]
  const star = dualNorm(kind, d)
  let r = Infinity
  for (const a of LP_A) r = Math.min(r, LP_B / (a[0] * d[0] + a[1] * d[1] + rho * star))
  return r
}

/** The robust feasible region traced in polar coordinates (origin first, then θ = 0 … π/2 in n + 1 steps). */
export function robustRegion(kind: SetKind, rho: number, n = 400): V2[] {
  const pts: V2[] = [[0, 0]]
  for (let i = 0; i <= n; i++) {
    const th = (Math.PI / 2) * (i / n)
    const r = robustRadius(kind, rho, th)
    pts.push([r * Math.cos(th), r * Math.sin(th)])
  }
  return pts
}

/** s of the robust optimum (s, s): 4/(3 + 2ρ) box, 4/(3 + √2 ρ) disk, 4/(3 + ρ) diamond. */
export function robustS(kind: SetKind, rho: number): number {
  const k = kind === 'box' ? 2 : kind === 'disk' ? Math.SQRT2 : 1
  return LP_B / (3 + k * rho)
}
export const robustValue = (kind: SetKind, rho: number): number => 2 * robustS(kind, rho)
/** (1 − 3s/4) × 100 %. */
export const priceOfRobustness = (kind: SetKind, rho: number): number => (1 - (3 * robustS(kind, rho)) / 4) * 100

export type WorstU = { kind: 'vector'; u: V2 } | { kind: 'tie'; rho: number }
/** Worst perturbation u of row 1 at the robust optimum x⋆ = (s, s). */
export function worstRow1(kind: SetKind, rho: number): WorstU {
  if (rho === 0) return { kind: 'vector', u: [0, 0] }
  if (kind === 'box') return { kind: 'vector', u: [rho, rho] }
  if (kind === 'disk') return { kind: 'vector', u: [rho / Math.SQRT2, rho / Math.SQRT2] }
  return { kind: 'tie', rho }
}

/** Random u uniform in the set of radius ρ. */
export function sampleU(kind: SetKind, rho: number, rnd: () => number): V2 {
  if (kind === 'box') return [rho * (2 * rnd() - 1), rho * (2 * rnd() - 1)]
  if (kind === 'disk') {
    const r = rho * Math.sqrt(rnd())
    const t = 2 * Math.PI * rnd()
    return [r * Math.cos(t), r * Math.sin(t)]
  }
  for (;;) {
    const u: V2 = [rho * (2 * rnd() - 1), rho * (2 * rnd() - 1)]
    if (Math.abs(u[0]) + Math.abs(u[1]) <= rho) return u
    if (rho === 0) return [0, 0]
  }
}

/** N perturbations per constraint row for a seed (the same seed always gives the same samples). */
export function sampleRows(kind: SetKind, rho: number, seed: number, n = LP_SAMPLES): [V2[], V2[]] {
  const rnd = mulberry32(seed)
  return [Array.from({ length: n }, () => sampleU(kind, rho, rnd)), Array.from({ length: n }, () => sampleU(kind, rho, rnd))]
}

/** Is the point x feasible for every perturbation of both rows (x ⪰ 0 assumed)? */
export function robustFeasible(kind: SetKind, rho: number, x: V2): boolean {
  const star = dualNorm(kind, x)
  return LP_A.every((a) => a[0] * x[0] + a[1] * x[1] + rho * star <= LP_B + 1e-12)
}

/* ───────────────────────── f17-3: robust SOCP portfolio ───────────────────────── */

export const PORT_N = 100
export const PORT_EPS = 2e-4
export const BANK = 1.05

export interface Portfolio {
  mu: number[]
  u: number[]
  kappa: number
  nu: number
  /** Weights of the robust portfolio on assets 1 … n (zero from asset 95 on and on the bank). */
  y: number[]
  mean: number
  sd: number
  guarantee: number
}

/** Robust SOCP portfolio of Proposition 17.9: y_i ∝ (g_i − ν)₊/d_i² with ν solving Σ (g_i − ν)₊²/d_i² = κ². */
export function robustPortfolio(n = PORT_N, eps = PORT_EPS): Portfolio {
  const mu = Array.from({ length: n }, (_, i) => 1.05 + (0.3 * (n - (i + 1))) / n)
  const u = Array.from({ length: n }, (_, i) => (i + 1 === n ? 0 : 0.05 + (0.5 * (n - (i + 1))) / n))
  const kappa = Math.sqrt(2 * Math.log(1 / eps))
  const g = mu.slice(0, n - 1).map((m) => m - BANK)
  const d = u.slice(0, n - 1)
  const phi = (nu: number) => g.reduce((s, gi, i) => s + Math.max(gi - nu, 0) ** 2 / d[i] ** 2, 0)
  let lo = 0
  let hi = Math.max(...g)
  for (let it = 0; it < 200; it++) {
    const mid = (lo + hi) / 2
    if (phi(mid) > kappa * kappa) lo = mid
    else hi = mid
  }
  const nu = (lo + hi) / 2
  const w = g.map((gi, i) => Math.max(gi - nu, 0) / d[i] ** 2)
  const tot = w.reduce((s, v) => s + v, 0)
  const y = [...w.map((v) => v / tot), 0]
  const mean = BANK + g.reduce((s, gi, i) => s + gi * y[i], 0)
  const sd = Math.sqrt(d.reduce((s, di, i) => s + (di * y[i]) ** 2, 0)) / Math.sqrt(3)
  return { mu, u, kappa, nu, y, mean, sd, guarantee: BANK + nu }
}

export const HIST_LO = 0.75
export const HIST_W = 0.01
export const HIST_BINS = 120
export const SIM_N = 100000

export interface Simulation {
  nominal: number[]
  robust: number[]
  /** Fraction of nominal returns below the bank rate. */
  nominalBelowBank: number
  robustMin: number
  robustMean: number
}

let simCache: Simulation | null = null
/** 10⁵ independent return vectors R_i ~ U[μ_i − u_i, μ_i + u_i]; histograms (fraction per 0.01 bin) of e₁ᵀR and yᵀR. Seeded, cached. */
export function simulatePortfolios(seed = 17, N = SIM_N, port: Portfolio = robustPortfolio()): Simulation {
  if (simCache && seed === 17 && N === SIM_N) return simCache
  const rnd = mulberry32(seed)
  const nominal = new Array<number>(HIST_BINS).fill(0)
  const robust = new Array<number>(HIST_BINS).fill(0)
  const m = port.mu.length - 1
  let below = 0
  let rMin = Infinity
  let rSum = 0
  const bin = (r: number) => Math.min(HIST_BINS - 1, Math.max(0, Math.floor((r - HIST_LO) / HIST_W)))
  for (let s = 0; s < N; s++) {
    let robustReturn = 0
    let first = 0
    for (let i = 0; i < m; i++) {
      const r = port.mu[i] + port.u[i] * (2 * rnd() - 1)
      if (i === 0) first = r
      robustReturn += port.y[i] * r
    }
    nominal[bin(first)] += 1
    robust[bin(robustReturn)] += 1
    if (first < BANK) below += 1
    if (robustReturn < rMin) rMin = robustReturn
    rSum += robustReturn
  }
  const out = { nominal: nominal.map((c) => c / N), robust: robust.map((c) => c / N), nominalBelowBank: below / N, robustMin: rMin, robustMean: rSum / N }
  if (seed === 17 && N === SIM_N) simCache = out
  return out
}

/** Exact P(R₁ < 1.05) for R₁ uniform on [μ₁ − u₁, μ₁ + u₁]: 22.75 %. */
export function nominalBelowBankExact(port: Portfolio = robustPortfolio()): number {
  const lo = port.mu[0] - port.u[0]
  const hi = port.mu[0] + port.u[0]
  return (BANK - lo) / (hi - lo)
}

/* ───────────────────────── f17-4: inflation factors (m = 30, n = 5) ───────────────────────── */

export const INFL_M = 30
export const INFL_N = 5
/** Operator-norm set: (√n + √m + √(2 ln 1/η)) / √m. */
export const fOp = (eta: number): number => (Math.sqrt(INFL_N) + Math.sqrt(INFL_M) + Math.sqrt(2 * Math.log(1 / eta))) / Math.sqrt(INFL_M)
/** Row set: √n + √(2 ln (m/η)). */
export const fRows = (eta: number): number => Math.sqrt(INFL_N) + Math.sqrt(2 * Math.log(INFL_M / eta))
/** Entry set, sparse x (lower edge): √(2 ln (2mn/η)) with 2mn = 300. */
export const fEntriesLo = (eta: number): number => Math.sqrt(2 * Math.log((2 * INFL_M * INFL_N) / eta))
/** Entry set, spread x (upper edge). */
export const fEntriesHi = (eta: number): number => Math.sqrt(INFL_N) * fEntriesLo(eta)
