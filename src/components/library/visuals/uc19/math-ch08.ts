/** UC19 chapter 8 — pure maths for f8-1 … f8-3, i8-1 and i8-2 (serial correlation, Durbin–Watson, quasi-differenced GLS). */
import { normCdf } from '../uc18/math-ch01'

export { normCdf }

/* ───────── f8-1: the same thirty shocks, with and without memory ───────── */

export const F81_EPS = [0.8, 1.1, 0.0, -1.3, 0.8, 0.4, -0.2, -0.1, -0.2, 0.3, 0.2, -0.9, 0.1, -0.7, -1.2, -0.1, 0.9, 0.4, 0.4, 1.4, 0.6, 0.1, -0.1, 1.5, -0.4, -0.4, 0.8, 1.0, -0.9, 0.7]

export function ar1Series(eps: number[], rho: number): number[] {
  const u: number[] = []
  eps.forEach((e, t) => u.push(t === 0 ? e : rho * u[t - 1] + e))
  return u
}

/** Lag-1 autocorrelation: deviations from the series mean, over the sum of squared deviations. */
export function lag1Autocorr(u: number[]): number {
  const m = u.reduce((s, v) => s + v, 0) / u.length
  let num = 0
  let den = 0
  u.forEach((v, t) => {
    den += (v - m) ** 2
    if (t > 0) num += (v - m) * (u[t - 1] - m)
  })
  return den === 0 ? 0 : num / den
}

export interface Run {
  /** 1-based first and last period. */
  from: number
  to: number
  sign: 1 | -1
}
/** Stretches of at least `min` consecutive periods strictly on one side of zero. */
export function sideRuns(u: number[], min = 5): Run[] {
  const out: Run[] = []
  let start = 0
  for (let t = 1; t <= u.length; t++) {
    const same = t < u.length && Math.sign(u[t]) === Math.sign(u[start]) && u[t] !== 0
    if (!same) {
      if (t - start >= min && u[start] !== 0) out.push({ from: start + 1, to: t, sign: u[start] > 0 ? 1 : -1 })
      start = t
    }
  }
  return out
}

/* ───────── f8-2: impulse response of the error ───────── */

export const f82Response = (rho: number, h: number): number => rho ** h
export const F82_RHOS = [0.5, 1, 1.1] as const

/* ───────── i8-1: exact variance of the OLS slope under AR(1) errors ───────── */

export type Design = 'trend' | 'alternating'
export const I81_DEFAULT = { n: 30, rho: 0.7, design: 'trend' as Design }
export const I81_N_RANGE: [number, number] = [10, 200]
export const I81_RHO_RANGE: [number, number] = [-0.9, 0.9]

export function regressor(n: number, design: Design): number[] {
  return Array.from({ length: n }, (_, i) => (design === 'trend' ? i + 1 : i % 2 === 0 ? 1 : -1))
}

export interface SlopeError {
  trueSd: number
  reportedSe: number
  ratio: number
  /** Actual coverage of the nominal 95 % interval, 2 Phi(1.96 / ratio) − 1. */
  coverage: number
}

/** Exact, no simulation: Omega_st = rho^|s−t| / (1 − rho²), Var_true = (A X'ΩX A)[2,2], Var_rep = tr(MΩ)/(n−2) A[2,2]. */
export function slopeError(n: number, rho: number, design: Design): SlopeError {
  const x = regressor(n, design)
  const sx = x.reduce((s, v) => s + v, 0)
  const sxx = x.reduce((s, v) => s + v * v, 0)
  const det = n * sxx - sx * sx
  // A = (X'X)^-1 = [[sxx, −sx], [−sx, n]] / det
  const a00 = sxx / det
  const a01 = -sx / det
  const a11 = n / det
  // B = X'ΩX (2×2), computed with the geometric kernel in O(n²)
  const scale = 1 / (1 - rho * rho)
  let b00 = 0
  let b01 = 0
  let b11 = 0
  for (let s = 0; s < n; s++) {
    for (let t = 0; t < n; t++) {
      const w = rho ** Math.abs(s - t) * scale
      b00 += w
      b01 += w * (x[s] + x[t]) * 0.5
      b11 += w * x[s] * x[t]
    }
  }
  // slope entry of A B A: row 1 of A is [a01, a11]
  const varTrue = a01 * (b00 * a01 + b01 * a11) + a11 * (b01 * a01 + b11 * a11)
  // tr(MΩ) = tr(Ω) − tr(A B)
  const trMOmega = n * scale - (a00 * b00 + a01 * b01 + a01 * b01 + a11 * b11)
  const varRep = (trMOmega / (n - 2)) * a11
  const trueSd = Math.sqrt(varTrue)
  const reportedSe = Math.sqrt(varRep)
  const ratio = trueSd / reportedSe
  return { trueSd, reportedSe, ratio, coverage: 2 * normCdf(1.96 / ratio) - 1 }
}

export type RatioVerdict = 'large' | 'small' | 'right'
export function ratioVerdict(ratio: number): RatioVerdict {
  if (ratio < 1) return 'large'
  if (ratio > 1.05) return 'small'
  return 'right'
}

/** Coverage as a percentage string with 1 decimal; values above 99.95 % show ">99.9%". */
export function coverageText(cov: number): string {
  const p = cov * 100
  if (!Number.isFinite(p)) return '—'
  return p > 99.95 ? '>99.9%' : `${p.toFixed(1)}%`
}

export const rhoGrid = (): number[] => Array.from({ length: 37 }, (_, i) => Number((-0.9 + 0.05 * i).toFixed(2)))

/* ───────── f8-3 / i8-2: the fifteen-observation example ───────── */

export const EX_X = [9.1, 10.0, 11.3, 14.4, 12.4, 13.3, 15.0, 18.5, 15.8, 17.0, 19.1, 19.8, 21.0, 20.3, 20.6]
export const EX_Y = [6.6, 8.0, 8.9, 11.4, 10.3, 12.3, 13.5, 15.3, 13.4, 13.3, 14.2, 14.3, 16.7, 15.8, 15.2]
export const DW_BOUNDS = { dL: 1.08, dU: 1.36 }

/** Regression of y on (1, x̃) with column-wise weights built from the rows: returns coefficients and se(slope). */
function fit2(rows: { c: number; x: number; y: number }[]): { alpha: number; beta: number; se: number } {
  // normal equations for columns (c, x)
  let scc = 0
  let scx = 0
  let sxx = 0
  let scy = 0
  let sxy = 0
  for (const r of rows) {
    scc += r.c * r.c
    scx += r.c * r.x
    sxx += r.x * r.x
    scy += r.c * r.y
    sxy += r.x * r.y
  }
  const det = scc * sxx - scx * scx
  const alpha = (sxx * scy - scx * sxy) / det
  const beta = (scc * sxy - scx * scy) / det
  const ssr = rows.reduce((s, r) => s + (r.y - alpha * r.c - beta * r.x) ** 2, 0)
  return { alpha, beta, se: Math.sqrt((ssr / (rows.length - 2)) * (scc / det)) }
}

export function exampleOls() {
  const rows = EX_X.map((x, i) => ({ c: 1, x, y: EX_Y[i] }))
  const f = fit2(rows)
  const u = EX_X.map((x, i) => EX_Y[i] - f.alpha - f.beta * x)
  return { ...f, resid: u, rho: rhoFromResiduals(u), dw: durbinWatson(u) }
}

/** No-intercept regression of u_t on u_{t−1}, t = 2..n. */
export function rhoFromResiduals(u: number[]): number {
  let num = 0
  let den = 0
  for (let t = 1; t < u.length; t++) {
    num += u[t] * u[t - 1]
    den += u[t - 1] ** 2
  }
  return num / den
}

export const durbinWatson = (u: number[]): number => {
  let num = 0
  for (let t = 1; t < u.length; t++) num += (u[t] - u[t - 1]) ** 2
  return num / u.reduce((s, v) => s + v * v, 0)
}

export type Method = 'co' | 'pw'
export interface Round {
  round: number
  /** rho used in the quasi-difference (null for round 0, the plain OLS fit). */
  rhoUsed: number | null
  alpha: number
  beta: number
  se: number
  /** Re-estimated rho from the original-equation residuals. */
  rhoNew: number
}
export interface Path {
  rounds: Round[]
  /** Round (≥ 1) at which |rhoNew − rhoUsed| first fell below `tol`, or null. */
  converged: number | null
  /** Set when |rho| reached 1 or more: the first round at which it happened. */
  invalidAt: number | null
}
export const CONVERGENCE_TOL = 1e-5
export const MAX_ROUNDS = 100

/** One quasi-differenced regression with the given rho. */
export function quasiDiffFit(rho: number, method: Method): { alpha: number; beta: number; se: number } {
  const rows: { c: number; x: number; y: number }[] = []
  if (method === 'pw') {
    const k = Math.sqrt(1 - rho * rho)
    rows.push({ c: k, x: k * EX_X[0], y: k * EX_Y[0] })
  }
  for (let t = 1; t < EX_X.length; t++) rows.push({ c: 1 - rho, x: EX_X[t] - rho * EX_X[t - 1], y: EX_Y[t] - rho * EX_Y[t - 1] })
  return fit2(rows)
}

/** The whole iteration path (round 0 = OLS, then rounds 1…) for one method, stopping at invalid rho or after MAX_ROUNDS. */
export function iterationPath(method: Method, maxRounds = MAX_ROUNDS): Path {
  const o = exampleOls()
  const rounds: Round[] = [{ round: 0, rhoUsed: null, alpha: o.alpha, beta: o.beta, se: o.se, rhoNew: o.rho }]
  let converged: number | null = null
  let invalidAt: number | null = null
  let rho = o.rho
  for (let k = 1; k <= maxRounds; k++) {
    if (!(Math.abs(rho) < 1)) {
      invalidAt = k
      break
    }
    const f = quasiDiffFit(rho, method)
    const u = EX_X.map((x, i) => EX_Y[i] - f.alpha - f.beta * x)
    const next = rhoFromResiduals(u)
    rounds.push({ round: k, rhoUsed: rho, alpha: f.alpha, beta: f.beta, se: f.se, rhoNew: next })
    if (Number.isFinite(next) && Math.abs(next - rho) < CONVERGENCE_TOL && converged === null) converged = k
    rho = next
    if (!Number.isFinite(rho)) {
      invalidAt = k + 1
      break
    }
  }
  return { rounds, converged, invalidAt }
}
