/**
 * UC08 chapter 10 (operator splitting and ADMM): pure maths behind f10-1 … f10-5 and i10-1.
 * Every number is the one recomputed by verification/ch10_verify.py (parity tests in uc08-ch10-math.test.ts).
 */
import { softThreshold } from './math-ch09'

export { softThreshold }

/* ───────────── f10-1: consensus ADMM on min ½(x−3)² + 2|z|, x = z (ρ = 1) ───────────── */

export interface ConsensusRow {
  k: number
  /** x^k; null at k = 0 (the iteration starts from z⁰ = u⁰ = 0, there is no x⁰). */
  x: number | null
  z: number
  u: number
  /** Douglas–Rachford variable v = z + u. */
  v: number
  /** Primal residual |x − z|; null at k = 0. */
  res: number | null
}

export const F101_OPT = { x: 1, u: 2, v: 3 } as const

/** Iterations k = 0..K of x⁺ = (3 + z − u)/2, z⁺ = S₂(x⁺ + u), u⁺ = u + x⁺ − z⁺ from z⁰ = u⁰ = 0. */
export function consensusRun(K: number): ConsensusRow[] {
  const rows: ConsensusRow[] = [{ k: 0, x: null, z: 0, u: 0, v: 0, res: null }]
  let z = 0
  let u = 0
  for (let k = 1; k <= K; k++) {
    const x = (3 + z - u) / 2
    z = softThreshold(x + u, 2)
    u = u + x - z
    rows.push({ k, x, z, u, v: z + u, res: Math.abs(x - z) })
  }
  return rows
}

/* ───────────── f10-2: block-distributed flow control, two links (caps 1, 2), log utilities ───────────── */

export const FC_OPT = 1 - 1 / Math.sqrt(3)

/** Root of a strictly decreasing g on (lo, hi) by bisection (200 halvings: exact to double precision). */
function bisectDecreasing(g: (f: number) => number, lo: number, hi: number): number {
  let a = lo
  let b = hi
  for (let i = 0; i < 200; i++) {
    const m = 0.5 * (a + b)
    if (g(m) > 0) a = m
    else b = m
  }
  return 0.5 * (a + b)
}

/** Group 1: argmax log f + log(1 − f) − (ρ/2)(f − t)², i.e. 1/f − 1/(1 − f) − ρ(f − t) = 0 on (0, 1). */
export function group1Copy(t: number, rho = 1): number {
  return bisectDecreasing((f) => 1 / f - 1 / (1 - f) - rho * (f - t), 1e-12, 1 - 1e-12)
}

/** Group 2: argmax log(2 − f) − (ρ/2)(s − f)², i.e. −1/(2 − f) + ρ(s − f) = 0 on (−∞, 2) (flow ≥ 0 never active). */
export function group2Copy(s: number, rho = 1): number {
  return bisectDecreasing((f) => -1 / (2 - f) + rho * (s - f), -50, 2 - 1e-12)
}

export interface FlowRow {
  k: number
  fc1: number
  fc2: number
  u: number
  /** Feasible crossing flow min(fc1, fc2). */
  min: number
}

/** ADMM iterations k = 1..K from f_c^{(2),0} = 0.5, u⁰ = 0 (Worked example 10.5). */
export function flowRun(K: number, rho = 1, fc20 = 0.5): FlowRow[] {
  const rows: FlowRow[] = []
  let fc2 = fc20
  let u = 0
  for (let k = 1; k <= K; k++) {
    const fc1 = group1Copy(fc2 - u, rho)
    fc2 = group2Copy(fc1 + u, rho)
    u = u + fc1 - fc2
    rows.push({ k, fc1, fc2, u, min: Math.min(fc1, fc2) })
  }
  return rows
}

/* ───────────── f10-3: smart-grid ADMM (two generators, load 6) ───────────── */

export const GRID_ALPHA = [1, 0.5] as const
export const GRID_BETA = [0, 1] as const
export const GRID_LOAD = 6
export const GRID_LIMITS = { p1: -7 / 3, p2: -11 / 3, u: 14 / 3 } as const

export interface GridRow {
  k: number
  p1: number
  p2: number
  /** Average imbalance p̄ over the three devices. */
  pbar: number
  /** Scaled price u. */
  u: number
}

/** Iterations k = 0..K from p⁰ = (0, 0, 6), u⁰ = 0, ρ = 1: q = (−β − ρv)/(2α + ρ), v = p − p̄ − u, p = −q, u += p̄. */
export function gridRun(K: number, rho = 1): GridRow[] {
  let p = [0, 0, GRID_LOAD]
  let u = 0
  const mean = (a: number[]) => (a[0] + a[1] + a[2]) / 3
  const rows: GridRow[] = [{ k: 0, p1: 0, p2: 0, pbar: mean(p), u: 0 }]
  for (let k = 1; k <= K; k++) {
    const pb = mean(p)
    const next = [0, 1].map((i) => {
      const v = p[i] - pb - u
      return -((-GRID_BETA[i] - rho * v) / (2 * GRID_ALPHA[i] + rho))
    })
    p = [next[0], next[1], GRID_LOAD]
    u = u + mean(p)
    rows.push({ k, p1: p[0], p2: p[1], pbar: mean(p), u })
  }
  return rows
}

/* ───────────── f10-4 / f10-5: two proximal operators ───────────── */

/** φ(t) = (d_min − t)₊ + (t − d_max)₊. */
export const dosePenalty = (t: number, dmin = 2, dmax = 3): number => Math.max(dmin - t, 0) + Math.max(t - dmax, 0)

/** prox of λφ: v + λ below d_min − λ, the edge d_min on [d_min − λ, d_min], v inside the window, mirror above. */
export function proxDose(v: number, dmin = 2, dmax = 3, lam = 0.5): number {
  if (v < dmin - lam) return v + lam
  if (v < dmin) return dmin
  if (v <= dmax) return v
  if (v <= dmax + lam) return dmax
  return v - lam
}

/** Check function h(t) = α t₊ + (1 − α) t₋. */
export const checkFn = (t: number, alpha = 0.7): number => alpha * Math.max(t, 0) + (1 - alpha) * Math.max(-t, 0)

/** prox of λh: v − clip(v, −λ(1 − α), λα). Dead interval [−λ(1 − α), λα]. */
export function proxCheck(v: number, alpha = 0.7, lam = 1): number {
  const lo = -lam * (1 - alpha)
  const hi = lam * alpha
  return v - Math.min(hi, Math.max(lo, v))
}

/* ───────────── i10-1: effect of ρ on consensus ADMM, min 2(x−3)² + |z|, x = z ───────────── */

export const I101_XSTAR = 2.75
export const I101_TOL = 1e-6
export const I101_MAX_ITER = 200
export const I101_DEFAULT_LOG_RHO = 0
export const I101_REFERENCE: Record<number, number> = { 0.01: 38, 0.05: 11, 0.25: 7, 1: 10, 4: 22, 16: 67 }
/** Errors at or below this are drawn at it and labelled "below 1e-12". */
export const I101_FLOOR = 1e-12

export interface RhoRun {
  /** Index i ↔ iteration k = i + 1 (k = 1..K). */
  x: number[]
  z: number[]
  /** |z^k − x*| */
  err: number[]
  /** |x^k − z^k| */
  res: number[]
  /** First k with both below the tolerance, or null if not reached within K. */
  N: number | null
}

/** Scaled ADMM x⁺ = (12 + ρ(z − u))/(4 + ρ), z⁺ = S_{1/ρ}(x⁺ + u), u⁺ = u + x⁺ − z⁺ from z⁰ = u⁰ = 0. */
export function rhoRun(rho: number, K = I101_MAX_ITER): RhoRun {
  const out: RhoRun = { x: [], z: [], err: [], res: [], N: null }
  let z = 0
  let u = 0
  for (let k = 1; k <= K; k++) {
    const x = (12 + rho * (z - u)) / (4 + rho)
    z = softThreshold(x + u, 1 / rho)
    u = u + x - z
    out.x.push(x)
    out.z.push(z)
    out.err.push(Math.abs(z - I101_XSTAR))
    out.res.push(Math.abs(x - z))
    if (out.N === null && out.err[k - 1] < I101_TOL && out.res[k - 1] < I101_TOL) out.N = k
  }
  return out
}

/** Iteration count N(ρ) or null when the tolerance is not reached within 200 iterations. */
export const iterationsToTol = (rho: number): number | null => rhoRun(rho).N

/** ρ = 10^(log10 ρ), rounded to 6 decimals in the exponent so that slider steps map to stable values. */
export const rhoFromLog = (logRho: number): number => 10 ** (Math.round(logRho * 1e6) / 1e6)

/** Log-spaced grid of ρ values for the N(ρ) curve (log10 ρ from −2 to 2). */
export function rhoGrid(n = 81): number[] {
  return Array.from({ length: n }, (_, i) => -2 + (4 * i) / (n - 1))
}
