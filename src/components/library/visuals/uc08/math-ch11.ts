/**
 * UC08 chapter 11 (Newton's method, self-concordance, interior-point methods): pure maths behind f11-1 … f11-4,
 * i11-1 and i11-2. Parity with verification/ch11_verify.py is tested in uc08-ch11-math.test.ts.
 * Line-search convention everywhere: start at s = 1, multiply by ρ while the trial point is outside the domain or
 * violates f(x + sΔ) ≤ f(x) + α s ∇f(x)ᵀΔ.
 */
import type { Pt } from './math-shared'

export type V2 = [number, number]

/* ───────────── f11-1: gradient descent, heavy ball and Newton on ½(x₁² + 10x₂²) ───────────── */

export const F111_START: V2 = [10, 1]
export const F111_KAPPA = 10
export const F111_LEVELS = [0.5, 2, 8, 20, 40, 55]

export const quadF = (x: V2): number => 0.5 * (x[0] * x[0] + 10 * x[1] * x[1])

/** Heavy-ball parameters η = 4/(√L + √m)², β = max(|1 − √(ηm)|, |1 − √(ηL)|)². */
export function heavyBallParams(m: number, L: number): { eta: number; beta: number } {
  const eta = 4 / (Math.sqrt(L) + Math.sqrt(m)) ** 2
  const beta = Math.max(Math.abs(1 - Math.sqrt(eta * m)), Math.abs(1 - Math.sqrt(eta * L))) ** 2
  return { eta, beta }
}

/** Gradient descent with step η = 0.1 from (10, 1): iterates k = 0..n. */
export function gdQuadratic(n = 30, eta = 0.1): V2[] {
  const out: V2[] = [[F111_START[0], F111_START[1]]]
  let x: V2 = [F111_START[0], F111_START[1]]
  for (let k = 0; k < n; k++) {
    x = [x[0] - eta * x[0], x[1] - eta * 10 * x[1]]
    out.push(x)
  }
  return out
}

/** Heavy ball x⁺ = x − η∇f(x) + β(x − x⁻), x₋₁ = x₀: iterates k = 0..n. */
export function heavyBallQuadratic(n = 30): V2[] {
  const { eta, beta } = heavyBallParams(1, 10)
  const out: V2[] = [[F111_START[0], F111_START[1]]]
  let prev: V2 = [F111_START[0], F111_START[1]]
  let x: V2 = [F111_START[0], F111_START[1]]
  for (let k = 0; k < n; k++) {
    const next: V2 = [x[0] - eta * x[0] + beta * (x[0] - prev[0]), x[1] - eta * 10 * x[1] + beta * (x[1] - prev[1])]
    prev = x
    x = next
    out.push(x)
  }
  return out
}

/* ───────────── i11-1: one-dimensional Newton with and without backtracking ───────────── */

export type FnId = 'A' | 'B'

export interface Fn1 {
  id: FnId
  f: (x: number) => number
  d1: (x: number) => number
  d2: (x: number) => number
  fStar: number
  xStar: number
  inDomain: (x: number) => boolean
}

/** A: φ(x) = log(e^x + e^−x) (evaluated as |x| + log1p(e^{−2|x|})); B: f(x) = x − log x on x > 0. */
export const FN_A: Fn1 = {
  id: 'A',
  f: (x) => Math.abs(x) + Math.log1p(Math.exp(-2 * Math.abs(x))),
  d1: (x) => Math.tanh(x),
  d2: (x) => 1 - Math.tanh(x) ** 2,
  fStar: Math.LN2,
  xStar: 0,
  inDomain: () => true,
}
export const FN_B: Fn1 = {
  id: 'B',
  f: (x) => x - Math.log(x),
  d1: (x) => 1 - 1 / x,
  d2: (x) => 1 / (x * x),
  fStar: 1,
  xStar: 1,
  inDomain: (x) => x > 0,
}
export const fn1 = (id: FnId): Fn1 => (id === 'A' ? FN_A : FN_B)

export const I111_DEFAULTS = { fn: 'A' as FnId, x0A: 1.5, x0B: 3, alpha: 0.25, rho: 0.5, lineSearch: true }
export const MAX_HALVINGS = 60
export const PURE_DIVERGENCE_LIMIT = 50
/** Pure Newton on A converges iff |x₀| < x_c (solution of sinh(2x) = 4x). */
export const PURE_THRESHOLD_A = 1.088659

export interface Trial {
  s: number
  point: number
  /** f at the trial point, or null when the point is outside the domain. */
  value: number | null
  /** Armijo threshold f(x) − α s λ². */
  threshold: number
  outside: boolean
  accepted: boolean
}

export type StepStatus = 'ok' | 'stationary' | 'diverged' | 'left-domain' | 'line-search-failed'

export interface NewtonStep {
  x: number
  f: number
  g: number
  h: number
  /** Newton step Δ = −f′/f″. */
  delta: number
  /** λ² = f′²/f″. */
  lambda2: number
  trials: Trial[]
  /** Accepted step length, null if none (terminal status). */
  s: number | null
  rejections: number
  next: number | null
  status: StepStatus
}

/** One Newton iteration at x (never evaluates sinh/cosh of large arguments; tanh and 1 − tanh² are safe). */
export function newtonStep(fn: Fn1, x: number, alpha: number, rho: number, lineSearch: boolean): NewtonStep {
  const f = fn.f(x)
  const g = fn.d1(x)
  const h = fn.d2(x)
  const base = { x, f, g, h, trials: [] as Trial[] }
  if (Math.abs(g) < 1e-14) return { ...base, delta: 0, lambda2: 0, s: null, rejections: 0, next: null, status: 'stationary' }
  const delta = -g / h
  const lambda2 = (g * g) / h
  if (!lineSearch) {
    const next = x + delta
    const out = !fn.inDomain(next)
    const diverged = fn.id === 'A' && Math.abs(next) > PURE_DIVERGENCE_LIMIT
    const trial: Trial = { s: 1, point: next, value: out || diverged ? null : fn.f(next), threshold: f - alpha * lambda2, outside: out, accepted: !out }
    return { ...base, delta, lambda2, trials: [trial], s: out ? null : 1, rejections: 0, next, status: out ? 'left-domain' : diverged ? 'diverged' : 'ok' }
  }
  const trials: Trial[] = []
  let s = 1
  for (let i = 0; i <= MAX_HALVINGS; i++) {
    const point = x + s * delta
    const threshold = f - alpha * s * lambda2
    const outside = !fn.inDomain(point)
    const value = outside ? null : fn.f(point)
    const accepted = !outside && value! <= threshold
    trials.push({ s, point, value, threshold, outside, accepted })
    if (accepted) return { ...base, delta, lambda2, trials, s, rejections: i, next: point, status: 'ok' }
    s *= rho
  }
  return { ...base, delta, lambda2, trials, s: null, rejections: trials.length, next: null, status: 'line-search-failed' }
}

export interface NewtonRun {
  /** steps[k] is the iteration taken from x_k; the last entry may be terminal (no next point). */
  steps: NewtonStep[]
  /** Iterates x_0, x_1, …; the final one can be flagged as diverged. */
  xs: number[]
}

/**
 * Up to maxIter iterations. xs[k + 1] is the point reached by steps[k] (also when that point is flagged 'diverged' or
 * 'left-domain', so it can be reported); the run stops after a step taken at λ²/2 ≤ 1e-12 (converged), after a
 * flagged step, or at a point where no step exists (stationary, line search failed: then xs has no entry for it).
 */
export function newtonRun(fn: Fn1, x0: number, alpha: number, rho: number, lineSearch: boolean, maxIter = 50): NewtonRun {
  const steps: NewtonStep[] = []
  const xs = [x0]
  let x = x0
  for (let k = 0; k < maxIter; k++) {
    const st = newtonStep(fn, x, alpha, rho, lineSearch)
    steps.push(st)
    if (st.next === null) break
    x = st.next
    xs.push(x)
    if (st.status !== 'ok' || st.lambda2 / 2 <= 1e-12) break
  }
  return { steps, xs }
}

/* ───────────── f11-2 / f11-4 / i11-2 helpers: small dense linear algebra and 2-D Newton ───────────── */

export type M2 = [[number, number], [number, number]]

/** Solve H d = b for a 2×2 H by Cramer's rule; null when singular. */
export function solve2(H: M2, b: V2): V2 | null {
  const det = H[0][0] * H[1][1] - H[0][1] * H[1][0]
  if (!Number.isFinite(det) || Math.abs(det) < 1e-300) return null
  return [(b[0] * H[1][1] - H[0][1] * b[1]) / det, (H[0][0] * b[1] - H[1][0] * b[0]) / det]
}

/** f(x) = e^{x₁+2x₂} + e^{x₁−2x₂} + e^{−x₁}, f* = 2√2 at (−ln2/2, 0). */
export const expF = (x: V2): number => Math.exp(x[0] + 2 * x[1]) + Math.exp(x[0] - 2 * x[1]) + Math.exp(-x[0])
export function expGrad(x: V2): V2 {
  const a = Math.exp(x[0] + 2 * x[1])
  const b = Math.exp(x[0] - 2 * x[1])
  const c = Math.exp(-x[0])
  return [a + b - c, 2 * a - 2 * b]
}
export function expHess(x: V2): M2 {
  const a = Math.exp(x[0] + 2 * x[1])
  const b = Math.exp(x[0] - 2 * x[1])
  const c = Math.exp(-x[0])
  return [[a + b + c, 2 * a - 2 * b], [2 * a - 2 * b, 4 * a + 4 * b]]
}
export const EXP_FSTAR = 2 * Math.SQRT2
export const EXP_XSTAR: V2 = [-Math.log(2) / 2, 0]
export const F112_START_X: V2 = [1.5, 1]
export const F112_START_Y: V2 = [1.5, 4]
export const F112_LEVELS = [3, 4, 6, 10, 20, 35]
/** y = A x with A = diag(1, 4); g(y) = f(y₁, y₂/4). */
export const F112_STRETCH = 4

export interface Problem2 {
  f: (x: V2) => number
  grad: (x: V2) => V2
  hess: (x: V2) => M2
}
export const PROBLEM_F: Problem2 = { f: expF, grad: expGrad, hess: expHess }
export const PROBLEM_G: Problem2 = {
  f: (y) => expF([y[0], y[1] / F112_STRETCH]),
  grad: (y) => {
    const g = expGrad([y[0], y[1] / F112_STRETCH])
    return [g[0], g[1] / F112_STRETCH]
  },
  hess: (y) => {
    const H = expHess([y[0], y[1] / F112_STRETCH])
    return [[H[0][0], H[0][1] / F112_STRETCH], [H[1][0] / F112_STRETCH, H[1][1] / F112_STRETCH ** 2]]
  },
}

/** Newton with backtracking (α = 0.25, ρ = 0.5): iterates 0..n; stops early once the step is numerically zero. */
export function newton2(p: Problem2, x0: V2, n: number, alpha = 0.25, rho = 0.5): V2[] {
  const out: V2[] = [x0]
  let x = x0
  for (let k = 0; k < n; k++) {
    const g = p.grad(x)
    const d0 = solve2(p.hess(x), g)
    if (!d0) break
    const d: V2 = [-d0[0], -d0[1]]
    const slope = g[0] * d[0] + g[1] * d[1]
    const fx = p.f(x)
    let s = 1
    for (let i = 0; i < 80 && p.f([x[0] + s * d[0], x[1] + s * d[1]]) > fx + alpha * s * slope; i++) s *= rho
    x = [x[0] + s * d[0], x[1] + s * d[1]]
    out.push(x)
  }
  return out
}

/** Gradient descent with the same backtracking rule, direction −∇f. */
export function gradientDescent2(p: Problem2, x0: V2, n: number, alpha = 0.25, rho = 0.5): V2[] {
  const out: V2[] = [x0]
  let x = x0
  for (let k = 0; k < n; k++) {
    const g = p.grad(x)
    const g2 = g[0] * g[0] + g[1] * g[1]
    const fx = p.f(x)
    let s = 1
    for (let i = 0; i < 80 && p.f([x[0] - s * g[0], x[1] - s * g[1]]) > fx - alpha * s * g2; i++) s *= rho
    x = [x[0] - s * g[0], x[1] - s * g[1]]
    out.push(x)
  }
  return out
}

/* ───────────── f11-3: self-concordance ratio |f‴|/(2 f″^{3/2}) ───────────── */

export const ratioNegLog = (): number => 1
export const ratioInverse = (x: number): number => (3 / (2 * Math.SQRT2)) * Math.sqrt(x)
export function ratioXLogX(x: number): number {
  const u = 1 / x
  return (u * u + 2 * u ** 3) / (2 * (u + u * u) ** 1.5)
}
export const ratioExp = (x: number): number => 0.5 * Math.exp(-x / 2)
export const ratioLogCosh = (x: number): number => Math.abs(Math.sinh(x))
export const F113_CROSSINGS = { exp: -2 * Math.LN2, logCosh: Math.asinh(1), inverse: 8 / 9 }

/* ───────────── i11-2 and f11-4: barrier method for linear programs ───────────── */

export interface LP {
  A: V2[]
  b: number[]
  c: V2
}

export const PENTAGON: LP = {
  A: [[-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1]],
  b: [0, 0, 4, 2, 2],
  c: [-1, -2],
}
export const PENTAGON_VERTICES: V2[] = [[0, 0], [2, 0], [3, 1], [1, 3], [0, 2]]
export const PENTAGON_OPT: V2 = [1, 3]
export const PENTAGON_PSTAR = -7
export const PENTAGON_DUAL_OPT = [0, 0, 1.5, 0, 0.5]
export const ANALYTIC_CENTER: V2 = [4 / 3, 4 / 3]

export const slacks = (lp: LP, x: V2): number[] => lp.A.map((a, i) => lp.b[i] - a[0] * x[0] - a[1] * x[1])

/** Barrier objective t cᵀx − Σ log(b − Ax); NaN outside the open feasible set. */
export function barrierObjective(lp: LP, t: number, x: V2): number {
  const r = slacks(lp, x)
  if (r.some((v) => !(v > 0))) return NaN
  return t * (lp.c[0] * x[0] + lp.c[1] * x[1]) - r.reduce((s, v) => s + Math.log(v), 0)
}

export interface Centering {
  x: V2
  newtonSteps: number
  converged: boolean
}

/**
 * Centering step: Newton's method with backtracking (α, ρ = 0.5, domain check by halving) on the barrier objective,
 * stopping when λ²/2 ≤ tol; gives up after maxSteps Newton steps (converged = false).
 */
export function centerPoint(lp: LP, t: number, x0: V2, opts: { alpha?: number; tol?: number; maxSteps?: number } = {}): Centering {
  const alpha = opts.alpha ?? 0.01
  const tol = opts.tol ?? 1e-12
  const maxSteps = opts.maxSteps ?? 100
  let x = x0
  for (let it = 0; it <= maxSteps; it++) {
    const r = slacks(lp, x)
    const g: V2 = [t * lp.c[0], t * lp.c[1]]
    const H: M2 = [[0, 0], [0, 0]]
    lp.A.forEach((a, i) => {
      g[0] += a[0] / r[i]
      g[1] += a[1] / r[i]
      H[0][0] += (a[0] * a[0]) / (r[i] * r[i])
      H[0][1] += (a[0] * a[1]) / (r[i] * r[i])
      H[1][1] += (a[1] * a[1]) / (r[i] * r[i])
    })
    H[1][0] = H[0][1]
    const d0 = solve2(H, g)
    if (!d0) return { x, newtonSteps: it, converged: false }
    const d: V2 = [-d0[0], -d0[1]]
    const lambda2 = -(g[0] * d[0] + g[1] * d[1])
    if (lambda2 / 2 <= tol) return { x, newtonSteps: it, converged: true }
    if (it === maxSteps) break
    const fx = barrierObjective(lp, t, x)
    const slope = g[0] * d[0] + g[1] * d[1]
    let s = 1
    let guard = 0
    // domain check first, then the sufficient-decrease test
    while (guard++ < 200 && !(barrierObjective(lp, t, [x[0] + s * d[0], x[1] + s * d[1]]) <= fx + alpha * s * slope)) s *= 0.5
    x = [x[0] + s * d[0], x[1] + s * d[1]]
  }
  return { x, newtonSteps: maxSteps, converged: false }
}

/** Dual point λ_i = 1/(t r_i). */
export const dualPoint = (lp: LP, t: number, x: V2): number[] => slacks(lp, x).map((r) => 1 / (t * r))

/** ‖Aᵀλ + c‖∞. */
export function dualResidual(lp: LP, lambda: number[]): number {
  const r0 = lp.c[0] + lp.A.reduce((s, a, i) => s + a[0] * lambda[i], 0)
  const r1 = lp.c[1] + lp.A.reduce((s, a, i) => s + a[1] * lambda[i], 0)
  return Math.max(Math.abs(r0), Math.abs(r1))
}

export const PATH_LOG_RANGE: [number, number] = [-2, 4]
export const PATH_GRID_STEP = 0.05

/** Central path sampled on a log10 t grid by continuation (each point warm-started from the previous one). */
export function centralPathGrid(lp: LP = PENTAGON, start: V2 = ANALYTIC_CENTER): { logT: number; x: V2; newtonSteps: number }[] {
  const out: { logT: number; x: V2; newtonSteps: number }[] = []
  let x = start
  const n = Math.round((PATH_LOG_RANGE[1] - PATH_LOG_RANGE[0]) / PATH_GRID_STEP)
  for (let i = 0; i <= n; i++) {
    const logT = Math.round((PATH_LOG_RANGE[0] + i * PATH_GRID_STEP) * 1e6) / 1e6
    const c = centerPoint(lp, 10 ** logT, x)
    if (c.converged) x = c.x
    out.push({ logT, x: c.x, newtonSteps: c.newtonSteps })
  }
  return out
}

/**
 * x*(t) for the pentagon LP: Newton centering warm-started from the central path point just below log10 t on the
 * continuation grid (or from the analytic center for the lowest values). Deterministic for a given t.
 */
export function centralPoint(logT: number, grid: { logT: number; x: V2 }[], lp: LP = PENTAGON): Centering {
  let warm: V2 = ANALYTIC_CENTER
  for (const g of grid) {
    if (g.logT < logT - 1e-9) warm = g.x
    else break
  }
  return centerPoint(lp, 10 ** logT, warm)
}

/** Regular 50-gon LP of f11-4: aᵢ = (cos θᵢ, sin θᵢ), bᵢ = 1, c = −(cos 0.3, sin 0.3). */
export function polygonLP(n = 50): LP {
  return {
    A: Array.from({ length: n }, (_, i): V2 => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]),
    b: new Array<number>(n).fill(1),
    c: [-Math.cos(0.3), -Math.sin(0.3)],
  }
}
export const POLYGON_PSTAR = -1.001877

export interface BarrierRun {
  mu: number
  /** Newton steps per centering. */
  steps: number[]
  /** Cumulative Newton steps after each centering. */
  cumulative: number[]
  total: number
}

/** Barrier method from x = 0, t⁽⁰⁾ = 1, stopping when n/t < 1e-6 (centering tolerance λ²/2 ≤ 1e-10). */
export function barrierRun(mu: number, lp: LP = polygonLP()): BarrierRun {
  const n = lp.A.length
  let x: V2 = [0, 0]
  let t = 1
  const steps: number[] = []
  for (let guard = 0; guard < 200; guard++) {
    const c = centerPoint(lp, t, x, { tol: 1e-10 })
    x = c.x
    steps.push(c.newtonSteps)
    if (n / t < 1e-6) break
    t *= mu
  }
  const cumulative = steps.reduce<number[]>((acc, s) => [...acc, (acc.length ? acc[acc.length - 1] : 0) + s], [])
  return { mu, steps, cumulative, total: cumulative[cumulative.length - 1] }
}

/**
 * Staircase of one barrier run: from (0, n) horizontally to (N₀, n), then for each later centering k a horizontal
 * run from (N_{k−1}, n/t_{k−1}) to (N_k, n/t_{k−1}) and a vertical drop to (N_k, n/t_k), t_k = μᵏ.
 */
export function staircase(run: BarrierRun, n = 50): Pt[] {
  const pts: Pt[] = [[0, n]]
  const N = run.cumulative
  pts.push([N[0], n])
  for (let k = 1; k < N.length; k++) {
    const prev = n / run.mu ** (k - 1)
    pts.push([N[k], prev], [N[k], n / run.mu ** k])
  }
  return pts
}
