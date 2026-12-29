/**
 * UC08 chapter 14 (sequential convex programming): pure maths behind f14-1…f14-3, i14-1 and i14-2.
 * Checked against production/courses/UC08/verification/ch14_verify.py in __tests__/uc08-ch14-math.test.ts.
 */
import type { Pt } from './math-shared'

/* ───────────────────────── circle problem: min x1 + x2 s.t. ‖x‖² = 1 ───────────────────────── */

export const SQRT2 = Math.SQRT2
/** Lagrange multiplier of the circle problem at the optimum: 1/√2 = 0.7071. */
export const MULTIPLIER = 1 / Math.SQRT2
export const OPTIMUM: Pt = [-1 / Math.SQRT2, -1 / Math.SQRT2]

export const norm2 = (x: Pt): number => x[0] * x[0] + x[1] * x[1]
/** Constraint function h(x) = ‖x‖² − 1. */
export const hFun = (x: Pt): number => norm2(x) - 1
/** Linearised constraint ĥ_k(x) = 2 x_kᵀ(x − x_k) + ‖x_k‖² − 1. */
export const hHat = (x: Pt, xk: Pt): number => 2 * (xk[0] * (x[0] - xk[0]) + xk[1] * (x[1] - xk[1])) + norm2(xk) - 1
/** Merit function φ(x) = x1 + x2 + λ|‖x‖² − 1|. */
export const phi = (x: Pt, lam: number): number => x[0] + x[1] + lam * Math.abs(hFun(x))
/** Convexified merit φ̂_k(x) = x1 + x2 + λ|ĥ_k(x)|. */
export const phiHat = (x: Pt, xk: Pt, lam: number): number => x[0] + x[1] + lam * Math.abs(hHat(x, xk))

/**
 * Minimiser of the piecewise-linear convex φ̂_k over the box ‖x − x_k‖∞ ≤ ρ: the least value among the four box vertices
 * and the points where ĥ_k = 0 meets a box edge; ties go to the candidate nearest to x_k.
 */
export function solveSubproblem(xk: Pt, rho: number, lam: number): { x: Pt; value: number } {
  const [a, b] = xk
  const lo1 = a - rho
  const hi1 = a + rho
  const lo2 = b - rho
  const hi2 = b + rho
  const cands: Pt[] = [[lo1, lo2], [lo1, hi2], [hi1, lo2], [hi1, hi2]]
  const k = norm2(xk) + 1
  // ĥ = 2 a x1 + 2 b x2 − k = 0
  for (const x1 of [lo1, hi1]) {
    if (Math.abs(b) > 1e-14) {
      const x2 = (k - 2 * a * x1) / (2 * b)
      if (x2 >= lo2 - 1e-12 && x2 <= hi2 + 1e-12) cands.push([x1, x2])
    }
  }
  for (const x2 of [lo2, hi2]) {
    if (Math.abs(a) > 1e-14) {
      const x1 = (k - 2 * b * x2) / (2 * a)
      if (x1 >= lo1 - 1e-12 && x1 <= hi1 + 1e-12) cands.push([x1, x2])
    }
  }
  let best = cands[0]
  let bv = phiHat(best, xk, lam)
  let bd = Math.hypot(best[0] - a, best[1] - b)
  for (const c of cands.slice(1)) {
    const v = phiHat(c, xk, lam)
    const d = Math.hypot(c[0] - a, c[1] - b)
    if (v < bv - 1e-12 || (Math.abs(v - bv) <= 1e-12 && d < bd)) {
      best = c
      bv = v
      bd = d
    }
  }
  return { x: best, value: bv }
}

export interface ScpParams {
  x0: Pt
  rho0: number
  lambda: number
  alpha: number
  betaS: number
  betaF: number
}

export const SCP_DEFAULTS: ScpParams = { x0: [1, 0], rho0: 0.5, lambda: 2, alpha: 0.1, betaS: 1.1, betaF: 0.5 }
export const SCP_MAX_TRIALS = 200
export const SCP_MIN_RHO = 1e-9
export const SCP_STALL = 1e-12

export interface Trial {
  /** Index k of the state the trial started from. */
  k: number
  x: Pt
  rho: number
  phi: number
  xTilde: Pt
  dHat: number
  delta: number
  accepted: boolean
}

export interface ScpState {
  /** The state after `trials.length` trial steps. */
  k: number
  x: Pt
  rho: number
  phi: number
  trials: Trial[]
  /** Accepted iterates in order, starting with x⁽⁰⁾. */
  path: Pt[]
  /** Trial points of rejected steps. */
  rejected: Pt[]
  phiHistory: number[]
  rhoHistory: number[]
  /** The next trial would have no predicted decrease: stationary point of the model (ρ is left unchanged). */
  stalled: boolean
  /** ρ_k fell below 10⁻⁹: stepping is disabled. */
  exhausted: boolean
  /** The 200-iteration history limit has been reached. */
  capped: boolean
}

/** One trial step from state (x, ρ): subproblem, predicted and actual decrease, acceptance. */
export function scpTrial(k: number, x: Pt, rho: number, p: ScpParams): Trial {
  const { x: xTilde, value } = solveSubproblem(x, rho, p.lambda)
  const ph = phi(x, p.lambda)
  const dHat = ph - value
  const delta = ph - phi(xTilde, p.lambda)
  return { k, x, rho, phi: ph, xTilde, dHat, delta, accepted: delta >= p.alpha * dHat }
}

/** Runs up to `steps` trial steps from the start (stops early on a stall, a vanished radius or the 200-trial cap). */
export function scpRun(p: ScpParams, steps: number): ScpState {
  let x = p.x0
  let rho = p.rho0
  const trials: Trial[] = []
  const path: Pt[] = [x]
  const rejected: Pt[] = []
  const phiHistory = [phi(x, p.lambda)]
  const rhoHistory = [rho]
  let stalled = false
  for (let i = 0; i < steps; i++) {
    if (trials.length >= SCP_MAX_TRIALS || rho < SCP_MIN_RHO) break
    const t = scpTrial(trials.length, x, rho, p)
    if (t.dHat <= SCP_STALL) {
      stalled = true
      break
    }
    trials.push(t)
    if (t.accepted) {
      x = t.xTilde
      rho *= p.betaS
      path.push(x)
    } else {
      rho *= p.betaF
      rejected.push(t.xTilde)
    }
    phiHistory.push(phi(x, p.lambda))
    rhoHistory.push(rho)
  }
  if (!stalled && trials.length < SCP_MAX_TRIALS && rho >= SCP_MIN_RHO && steps >= 0) {
    // Would the next trial stall? (Shown as a note before the reader presses Step.)
    stalled = scpTrial(trials.length, x, rho, p).dHat <= SCP_STALL
  }
  return {
    k: trials.length,
    x,
    rho,
    phi: phi(x, p.lambda),
    trials,
    path,
    rejected,
    phiHistory,
    rhoHistory,
    stalled,
    exhausted: rho < SCP_MIN_RHO,
    capped: trials.length >= SCP_MAX_TRIALS,
  }
}

/* ───────────────────────── f14-1 geometry ───────────────────────── */

export const F141_ACCEPTED_PATH: Pt[] = [[1, 0], [1, -0.25], [0.9, -0.525], [0.67597, -0.8275], [0.34322, -1.0137], [-0.0228, -1.06592], [-0.42543, -0.99318]]
export const F141_PANELS = [
  { rho: 0.5, xTilde: [1, -0.5] as Pt, dHat: 0.5, delta: 0, accepted: false },
  { rho: 0.25, xTilde: [1, -0.25] as Pt, dHat: 0.25, delta: 0.125, accepted: true },
]

/* ───────────────────────── f14-2: convex-concave procedure for φ(x) = x⁴ − 2x² ───────────────────────── */

export const ccpPhi = (x: number): number => x ** 4 - 2 * x * x
/** Convexified function at x_k: x⁴ − (2x_k² + 4x_k(x − x_k)) (the subtracted 2x² replaced by its tangent). */
export const ccpHat = (x: number, xk: number): number => x ** 4 - (2 * xk * xk + 4 * xk * (x - xk))
/** Minimiser of f̂ at x_k > 0: the cube root of x_k. */
export const ccpNext = (xk: number): number => Math.cbrt(xk)
export const F142_XK = 0.5
export function ccpIterates(x0 = F142_XK, n = 4): number[] {
  const out = [x0]
  for (let i = 0; i < n; i++) out.push(ccpNext(out[out.length - 1]))
  return out
}

/* ───────────────────────── f14-3: F(u, v) = |u + v| + 3|u − v| ───────────────────────── */

export const biconvexF = (u: number, v: number): number => Math.abs(u + v) + 3 * Math.abs(u - v)
/** Contour {F = c}: parallelogram with vertices on the diagonal (±c/2, ±c/2) and on the anti-diagonal (±c/6, ∓c/6). */
export const biconvexContour = (c: number): Pt[] => [[c / 2, c / 2], [c / 6, -c / 6], [-c / 2, -c / 2], [-c / 6, c / 6]]
export const F143_LEVELS = [1, 2, 4, 6, 8]

/* ───────────────────────── i14-2: convex-concave steps for the smallest eigenvalue ───────────────────────── */

export interface Sym2 {
  p11: number
  p12: number
  p22: number
}
export const I142_DEFAULT = { P: { p11: 3, p12: 1, p22: 2 } as Sym2, x0: [1, 0] as Pt }
export const I142_STATIONARY_TOL = 1e-9

export const quad = (P: Sym2, x: Pt): number => P.p11 * x[0] * x[0] + 2 * P.p12 * x[0] * x[1] + P.p22 * x[1] * x[1]

/** Positive definite: every diagonal entry and the determinant strictly positive. */
export function isPD(P: Sym2): boolean {
  return P.p11 > 0 && P.p22 > 0 && P.p11 * P.p22 - P.p12 * P.p12 > 0
}

export interface Eig2 {
  lmin: number
  lmax: number
  /** Unit eigenvectors; null when P is a multiple of the identity (every direction is an eigenvector). */
  vmin: Pt | null
  vmax: Pt | null
}

export function eig2(P: Sym2): Eig2 {
  const mean = (P.p11 + P.p22) / 2
  const r = Math.hypot((P.p11 - P.p22) / 2, P.p12)
  const lmin = mean - r
  const lmax = mean + r
  if (r < 1e-14) return { lmin, lmax, vmin: null, vmax: null }
  const unit = (v: Pt): Pt => {
    const n = Math.hypot(v[0], v[1])
    return [v[0] / n, v[1] / n]
  }
  const vec = (l: number): Pt => (Math.abs(P.p12) > 1e-14 ? unit([P.p12, l - P.p11]) : P.p11 <= P.p22 === (l === lmin) ? [1, 0] : [0, 1])
  return { lmin, lmax, vmin: vec(lmin), vmax: vec(lmax) }
}

/** One step: β = (1 + ‖x‖²)/2, y = P⁻¹x, x⁺ = β y/(xᵀy). Returns null when x = 0 or P is not positive definite. */
export function eigStep(P: Sym2, x: Pt): Pt | null {
  if (!isPD(P) || norm2(x) === 0) return null
  const det = P.p11 * P.p22 - P.p12 * P.p12
  const y: Pt = [(P.p22 * x[0] - P.p12 * x[1]) / det, (-P.p12 * x[0] + P.p11 * x[1]) / det]
  const d = x[0] * y[0] + x[1] * y[1]
  const beta = (1 + norm2(x)) / 2
  return [(beta * y[0]) / d, (beta * y[1]) / d]
}

export function eigPath(P: Sym2, x0: Pt, steps: number): Pt[] {
  const out: Pt[] = [x0]
  for (let i = 0; i < steps; i++) {
    const nx = eigStep(P, out[out.length - 1])
    if (!nx) break
    out.push(nx)
  }
  return out
}

/** Angle in degrees (modulo 180°) between x and the direction v. */
export function angleDeg(x: Pt, v: Pt): number {
  const nx = Math.hypot(x[0], x[1])
  if (nx === 0) return NaN
  const c = Math.min(1, Math.abs(x[0] * v[0] + x[1] * v[1]) / nx)
  return (Math.acos(c) * 180) / Math.PI
}

/** Sine of the angle between x and v (zero iff x lies along v). */
export function sinAngle(x: Pt, v: Pt): number {
  const nx = Math.hypot(x[0], x[1])
  return nx === 0 ? NaN : Math.abs(x[0] * v[1] - x[1] * v[0]) / nx
}

/** Points of the level curve xᵀPx = c (an ellipse for P positive definite). */
export function levelEllipse(P: Sym2, c: number, n = 120): Pt[] {
  const e = eig2(P)
  const out: Pt[] = []
  const v1: Pt = e.vmin ?? [1, 0]
  const v2: Pt = [-v1[1], v1[0]]
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n
    const a = Math.sqrt(c / e.lmin) * Math.cos(t)
    const b = Math.sqrt(c / e.lmax) * Math.sin(t)
    out.push([a * v1[0] + b * v2[0], a * v1[1] + b * v2[1]])
  }
  return out
}
