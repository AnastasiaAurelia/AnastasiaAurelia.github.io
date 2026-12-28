/**
 * UC03 chapter 16 — pure mathematics for f16-1 … f16-4, i16-1 and i16-2 (fitting GLMs: Newton–Raphson, Fisher
 * scoring, IRLS, weighted least squares, separation). No React: every number is unit-tested against the chapter's
 * Python check values.
 */
export type V2 = [number, number]

export const sigmoid = (t: number): number => (t >= 0 ? 1 / (1 + Math.exp(-t)) : Math.exp(t) / (1 + Math.exp(t)))
/** log(1 + e^t), stable for large |t|. */
export const softplus = (t: number): number => (t > 0 ? t + Math.log1p(Math.exp(-t)) : Math.log1p(Math.exp(t)))
export const log10Safe = (v: number, floor = 1e-16): number => Math.log10(Math.max(v, floor))

/** Scientific text with 2 significant digits ("1.9e-4"), true minus, "0" for exact zero, "—" if not finite. */
export function sci2(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  return v.toExponential(1).replace('e+', 'e').replace(/-/g, '−')
}

/* ───────────────────────── f16-1: one Newton step ───────────────────────── */

export const F161_YBAR = 0.3
export const F161_B0 = 1
export const F161_X: V2 = [-3, 3]
export const F161_Y: V2 = [-2.5, -0.4]
export const f161 = (b: number): number => F161_YBAR * b - softplus(b)
export const f161d1 = (b: number): number => F161_YBAR - sigmoid(b)
export const f161d2 = (b: number): number => -sigmoid(b) * (1 - sigmoid(b))
export const f161q = (b: number, b0 = F161_B0): number => f161(b0) + f161d1(b0) * (b - b0) + 0.5 * f161d2(b0) * (b - b0) ** 2
export const f161Newton = (b0 = F161_B0): number => b0 - f161d1(b0) / f161d2(b0)
export const f161Hat = (): number => Math.log(F161_YBAR / (1 - F161_YBAR))

/* ───────────────────────── i16-1: Newton versus Fisher scoring ───────────────────────── */

export type ModelId = 'A' | 'B'
export type MethodId = 'newton' | 'fisher'
export type MethodChoice = MethodId | 'both'

export const I161_DEFAULT = { model: 'A' as ModelId, ybar: 0.3, startA: 1, startB: 1, method: 'both' as MethodChoice, halving: false }
export const I161_MAX_ITER = 12
export const I161_MAX_HALVINGS = 30
export const I161_DIVERGED = 50
export const B_X = [1, 2, 3, 4]
export const B_Y = [2, 3, 7, 8]
export const B_SUM_Y = 20
export const B_SUM_X = 10

export interface OneParam {
  /** Log-likelihood (−Infinity outside the parameter space). */
  f: (b: number) => number
  d1: (b: number) => number
  /** Second derivative (observed curvature, negative). */
  d2: (b: number) => number
  /** Expected information (positive). */
  info: (b: number) => number
  hat: number
  inSpace: (b: number) => boolean
}

export function oneParam(model: ModelId, ybar: number): OneParam {
  if (model === 'A') {
    return {
      f: (b) => ybar * b - softplus(b),
      d1: (b) => ybar - sigmoid(b),
      d2: (b) => -sigmoid(b) * (1 - sigmoid(b)),
      info: (b) => sigmoid(b) * (1 - sigmoid(b)),
      hat: Math.log(ybar / (1 - ybar)),
      inSpace: () => true,
    }
  }
  return {
    f: (b) => (b > 0 ? B_SUM_Y * Math.log(b) - B_SUM_X * b : -Infinity),
    d1: (b) => B_SUM_Y / b - B_SUM_X,
    d2: (b) => -B_SUM_Y / (b * b),
    info: (b) => B_SUM_X / b,
    hat: B_SUM_Y / B_SUM_X,
    inSpace: (b) => b > 0,
  }
}

export interface IterRow {
  k: number
  beta: number
  f: number
  err: number
}
export type IterStatus = 'converged' | 'max-iter' | 'diverged' | 'left-space' | 'halving-failed'
export interface IterRun {
  rows: IterRow[]
  status: IterStatus
}

/** Newton (β − f′/f″) or Fisher (β + f′/I) iterations with optional step-halving; at most 12 steps, stop at |step| < 1e-12. */
export function runIterations(model: ModelId, ybar: number, start: number, method: MethodId, halving: boolean): IterRun {
  const m = oneParam(model, ybar)
  const row = (k: number, beta: number): IterRow => ({ k, beta, f: m.f(beta), err: Math.abs(beta - m.hat) })
  const rows: IterRow[] = [row(0, start)]
  let beta = start
  for (let k = 1; k <= I161_MAX_ITER; k++) {
    let step = method === 'newton' ? -m.d1(beta) / m.d2(beta) : m.d1(beta) / m.info(beta)
    if (!Number.isFinite(step)) return { rows, status: 'left-space' }
    if (halving) {
      const f0 = m.f(beta)
      let h = 0
      // outside the parameter space or lower log-likelihood: halve the step
      while (h < I161_MAX_HALVINGS && (!m.inSpace(beta + step) || m.f(beta + step) < f0)) {
        step /= 2
        h++
      }
      if (!m.inSpace(beta + step) || m.f(beta + step) < f0) return { rows, status: 'halving-failed' }
    }
    const next = beta + step
    if (!m.inSpace(next)) return { rows, status: 'left-space' }
    beta = next
    rows.push(row(k, beta))
    if (Math.abs(beta) > I161_DIVERGED) return { rows, status: 'diverged' }
    if (Math.abs(step) < 1e-12) return { rows, status: 'converged' }
  }
  return { rows, status: 'max-iter' }
}

/** Quadratic model at β for the method (Newton: curvature f″; Fisher: curvature −I). */
export function quadModel(model: ModelId, ybar: number, beta: number, method: MethodId): (b: number) => number {
  const m = oneParam(model, ybar)
  const f0 = m.f(beta)
  const g = m.d1(beta)
  const c = method === 'newton' ? m.d2(beta) : -m.info(beta)
  return (b) => f0 + g * (b - beta) + 0.5 * c * (b - beta) ** 2
}

export const STATUS_TEXT: Record<IterStatus, (name: string) => string> = {
  converged: () => 'Converged: the step is below 1e-12.',
  'max-iter': () => 'Stopped after 12 iterations.',
  diverged: (n) => `Diverged: ${n} step left the plotted range`,
  'left-space': (n) => `${n} left the parameter space (beta must be > 0)`,
  'halving-failed': (n) => `${n}: step-halving found no improving point after 30 halvings.`,
}

/* ───────────────────────── f16-2: weighted least squares ───────────────────────── */

export const F162_X = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
export const F162_OFFSET = [9, -4, 12, 7, 10, 0.4, -0.3, 0.2, -0.2, 0.1]
export const F162_VAR = [100, 100, 100, 100, 100, 1, 1, 1, 1, 1]
export const F162_Y = F162_X.map((x, i) => 2 + 0.5 * x + F162_OFFSET[i])
export const F162_W = F162_VAR.map((v) => 1 / v)

/** Weighted least-squares line (X'WX)⁻¹X'Wy for a straight line. */
export function wlsFit(xs: number[], ys: number[], w: number[]): { intercept: number; slope: number } {
  let sw = 0
  let sx = 0
  let sy = 0
  let sxx = 0
  let sxy = 0
  for (let i = 0; i < xs.length; i++) {
    sw += w[i]
    sx += w[i] * xs[i]
    sy += w[i] * ys[i]
    sxx += w[i] * xs[i] * xs[i]
    sxy += w[i] * xs[i] * ys[i]
  }
  const det = sw * sxx - sx * sx
  return { intercept: (sxx * sy - sx * sxy) / det, slope: (sw * sxy - sx * sy) / det }
}
export const f162Fits = () => ({ ols: wlsFit(F162_X, F162_Y, F162_X.map(() => 1)), wls: wlsFit(F162_X, F162_Y, F162_W) })

/* ───────────────────────── logistic regression on the dose-response data ───────────────────────── */

export const DOSE_X = [0, 1, 2, 3, 4, 5]
export const DOSE_Y = [0, 0, 1, 0, 1, 1]
export const SEP_X = [0, 1, 2]
export const SEP_Y = [0, 0, 1]

export const logLik = (x: number[], y: number[], b: V2): number => x.reduce((s, xi, i) => s + y[i] * (b[0] + b[1] * xi) - softplus(b[0] + b[1] * xi), 0)
export function gradient(x: number[], y: number[], b: V2): V2 {
  let g0 = 0
  let g1 = 0
  for (let i = 0; i < x.length; i++) {
    const r = y[i] - sigmoid(b[0] + b[1] * x[i])
    g0 += r
    g1 += r * x[i]
  }
  return [g0, g1]
}
export const norm2 = (v: V2): number => Math.hypot(v[0], v[1])

/** One IRLS step from β (plain Newton = Fisher scoring for the logit link). */
export function irlsNext(x: number[], y: number[], b: V2): V2 | null {
  const eta = x.map((xi) => b[0] + b[1] * xi)
  const p = eta.map(sigmoid)
  const w = p.map((pi) => pi * (1 - pi))
  if (w.some((v) => v < 1e-12)) return null
  const z = eta.map((e, i) => e + (y[i] - p[i]) / w[i])
  const f = wlsFit(x, z, w)
  return [f.intercept, f.slope]
}

/** MLE of the logistic model by iterating to machine precision (data must overlap). */
export function logisticMle(x: number[], y: number[]): V2 {
  let b: V2 = [0, 0]
  for (let k = 0; k < 60; k++) {
    const nb = irlsNext(x, y, b)
    if (!nb) break
    b = nb
  }
  return b
}

/* ───────────────────────── f16-3: speed of convergence ───────────────────────── */

export const F163_STEP = 0.2
export const F163_N = 200

export function f163Series() {
  const hat = logisticMle(DOSE_X, DOSE_Y)
  const dist = (b: V2) => Math.hypot(b[0] - hat[0], b[1] - hat[1])
  const irls: V2[] = []
  let b: V2 = [0, 0]
  for (let k = 0; k < 12; k++) {
    const d = dist(b)
    if (k > 0 && d < 1e-15) break
    irls.push([k, d])
    const nb = irlsNext(DOSE_X, DOSE_Y, b)
    if (!nb) break
    b = nb
  }
  const grad: V2[] = []
  let g: V2 = [0, 0]
  grad.push([0, dist(g)])
  for (let k = 1; k <= F163_N; k++) {
    const gr = gradient(DOSE_X, DOSE_Y, g)
    g = [g[0] + F163_STEP * gr[0], g[1] + F163_STEP * gr[1]]
    grad.push([k, dist(g)])
  }
  return { hat, irls, grad }
}

/* ───────────────────────── i16-2: step through IRLS ───────────────────────── */

export type DataSetId = 'A' | 'B'
export type StartId = 'zero' | 'mu'
export const I162_DEFAULT = { data: 'A' as DataSetId, start: 'zero' as StartId }
export const I162_MAX_ITER = 25
export const dataOf = (d: DataSetId) => (d === 'A' ? { x: DOSE_X, y: DOSE_Y } : { x: SEP_X, y: SEP_Y })

export type IrlsStatus = 'running' | 'converged' | 'max-iter' | 'separated' | 'singular'
export interface IrlsState {
  k: number
  /** β(k); null for iteration 0 of the μ(0) start (there is no coefficient vector yet). */
  beta: V2 | null
  eta: number[]
  p: number[]
  w: number[]
  /** Working responses (NaN where W < 1e-12). */
  z: number[]
  loglik: number | null
  grad: number | null
  /** ‖β(k) − β(k−1)‖ (null at k = 0). */
  delta: number | null
  /** Result of regressing Z on x with weights W: β(k+1); null when the iteration stops here. */
  next: V2 | null
  status: IrlsStatus
}

export const SEPARATION_TEXT = 'No finite maximum: the data are perfectly separated; weights are collapsing to 0 and the coefficients grow without bound.'
export const SINGULAR_TEXT = 'Weighted least squares matrix is numerically singular'

/** Condition number of X'WX for the straight-line design (2 × 2 symmetric, ratio of eigenvalues). */
export function conditionXtWX(x: number[], w: number[]): number {
  const a = w.reduce((s, v) => s + v, 0)
  const b = w.reduce((s, v, i) => s + v * x[i], 0)
  const d = w.reduce((s, v, i) => s + v * x[i] * x[i], 0)
  const tr = a + d
  const disc = Math.sqrt(Math.max(0, (a - d) ** 2 + 4 * b * b))
  const big = (tr + disc) / 2
  const small = (a * d - b * b) / big
  return small <= 0 ? Infinity : big / small
}

export function irlsStates(data: DataSetId, start: StartId): IrlsState[] {
  const { x, y } = dataOf(data)
  const states: IrlsState[] = []
  let beta: V2 | null = start === 'zero' ? [0, 0] : null
  let prev: V2 | null = null
  for (let k = 0; k <= I162_MAX_ITER; k++) {
    let eta: number[]
    let p: number[]
    if (beta) {
      const bb: V2 = beta
      eta = x.map((xi) => bb[0] + bb[1] * xi)
      p = eta.map(sigmoid)
    } else {
      p = y.map((yi) => (yi + 0.5) / 2)
      eta = p.map((m) => Math.log(m / (1 - m)))
    }
    const w = p.map((pi) => pi * (1 - pi))
    const tiny = w.some((v) => v < 1e-12)
    const z = eta.map((e, i) => (tiny ? NaN : e + (y[i] - p[i]) / w[i]))
    const loglik = beta ? logLik(x, y, beta) : null
    const grad = beta ? norm2(gradient(x, y, beta)) : null
    const delta = beta && prev ? Math.hypot(beta[0] - prev[0], beta[1] - prev[1]) : null
    const st: IrlsState = { k, beta, eta, p, w, z, loglik, grad, delta, next: null, status: 'running' }
    states.push(st)
    if (beta && (Math.max(...w) < 1e-6 || Math.max(Math.abs(beta[0]), Math.abs(beta[1])) > 30 || tiny)) {
      st.status = 'separated'
      return states
    }
    if (tiny) {
      st.status = 'separated'
      return states
    }
    if (delta !== null && delta < 1e-10) {
      st.status = 'converged'
      return states
    }
    if (conditionXtWX(x, w) > 1e12) {
      st.status = 'singular'
      return states
    }
    const f = wlsFit(x, z, w)
    st.next = [f.intercept, f.slope]
    if (k === I162_MAX_ITER) {
      st.status = 'max-iter'
      return states
    }
    prev = beta
    beta = st.next
  }
  return states
}

/* ───────────────────────── f16-4: separation ───────────────────────── */

export const F164_X: V2 = [0, 6]
export const F164_Y: V2 = [-4.5, 0.2]
export const F164_LEFT_RATIO = -2.5
export const F164_RIGHT_RATIO = -1.5
export const f164Left = (b1: number): number => logLik(DOSE_X, DOSE_Y, [F164_LEFT_RATIO * b1, b1])
export const f164Right = (b1: number): number => logLik(SEP_X, SEP_Y, [F164_RIGHT_RATIO * b1, b1])
