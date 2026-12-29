/**
 * UC08 chapter 5 — pure mathematics for f5-1 … f5-5, i5-1 and i5-2 (gradient descent on nonconvex functions).
 * Running example r(x) = x²/2 + cos 2x, L = 5. Parity-tested in __tests__/uc08-ch05-math.test.ts against
 * verification/ch05_verify.py.
 */
import type { Pt } from './math-shared'

export const L_TRUE = 5

export const r5 = (x: number): number => 0.5 * x * x + Math.cos(2 * x)
export const dr5 = (x: number): number => x - 2 * Math.sin(2 * x)
export const ddr5 = (x: number): number => 1 - 4 * Math.cos(2 * x)

/** Positive global minimizer x⋆ = 1.23729… (root of x = 2 sin 2x) and f_inf = r(x⋆). */
export const X_STAR = (() => {
  let x = 1.2
  for (let i = 0; i < 60; i++) x -= dr5(x) / ddr5(x)
  return x
})()
export const F_INF = r5(X_STAR)

/* ───────────────────────── f5-1 ───────────────────────── */

export const F51_BASE = 0.5
export const F51_TEST = 1.5
export const tangent5 = (x: number) => (y: number) => r5(x) + dr5(x) * (y - x)
export const upper5 = (x: number, L = L_TRUE) => (y: number) => tangent5(x)(y) + (L / 2) * (y - x) * (y - x)
export const lower5 = (x: number, L = L_TRUE) => (y: number) => tangent5(x)(y) - (L / 2) * (y - x) * (y - x)
/** Stationary points of r on [−2.5, 2.5]: 0 and ±x⋆. */
export const STATIONARY_R: number[] = [-X_STAR, 0, X_STAR]

/* ───────────────────────── i5-1 ───────────────────────── */

export const I51_DEFAULTS = { x: 0.3, alpha: 0.2, L: 5 }

export interface I51Numbers {
  g: number
  xPlus: number
  r: number
  rPlus: number
  mPlus: number
  /** Guaranteed decrease α(1 − Lα/2) g². */
  q: number
  actual: number
  slack: number
  La: number
  stationary: boolean
  noStep: boolean
  /** Normalised guarantee α(1 − Lα/2) and normalised actual decrease (null when g = 0). */
  qNorm: number
  actualNorm: number | null
  status: string
  belowTrueL: boolean
}

export function i51Numbers(x: number, alpha: number, L: number): I51Numbers {
  const g = dr5(x)
  const xPlus = x - alpha * g
  const r = r5(x)
  const rPlus = r5(xPlus)
  const q = alpha * (1 - (L * alpha) / 2) * g * g
  const mPlus = r - q
  const actual = r - rPlus
  const stationary = Math.abs(g) < 1e-9
  const status = alpha <= 1 / L + 1e-12 ? 'α ≤ 1/L: safe range' : alpha < 2 / L - 1e-12 ? '1/L < α < 2/L: guaranteed decrease, smaller than at 1/L' : 'α ≥ 2/L: no guarantee'
  return {
    g,
    xPlus,
    r,
    rPlus,
    mPlus,
    q,
    actual,
    slack: actual - q,
    La: L * alpha,
    stationary,
    noStep: alpha === 0,
    qNorm: alpha * (1 - (L * alpha) / 2),
    actualNorm: stationary ? null : actual / (g * g),
    status,
    belowTrueL: L < L_TRUE - 1e-9,
  }
}

/** Runs of the window [−2.5, 2.5] where the upper model m(y) lies below r(y) (a violated bound), as point lists on the model. */
export function violationRuns(x: number, L: number, lo = -2.5, hi = 2.5, n = 800): Pt[][] {
  const m = upper5(x, L)
  const runs: Pt[][] = []
  let cur: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const y = lo + ((hi - lo) * i) / n
    if (m(y) < r5(y) - 1e-12) cur.push([y, m(y)])
    else if (cur.length) {
      runs.push(cur)
      cur = []
    }
  }
  if (cur.length) runs.push(cur)
  return runs
}

/* ───────────────────────── f5-2 ───────────────────────── */

export const F52 = { alpha: 0.2, x1: 0.3, K: 30 }

export interface F52Series {
  sq: number[]
  best: number[]
  bound: number[]
  bConst: number
}

export function f52Series(): F52Series {
  const sq: number[] = []
  const best: number[] = []
  let x = F52.x1
  let b = Infinity
  for (let k = 1; k <= F52.K; k++) {
    const g = dr5(x)
    sq.push(g * g)
    b = Math.min(b, g * g)
    best.push(b)
    x -= F52.alpha * g
  }
  const bConst = 2 * L_TRUE * (r5(F52.x1) - F_INF)
  return { sq, best, bound: sq.map((_, i) => bConst / (i + 1)), bConst }
}

/** Steps the guarantee would need to reach |r'| ≤ 0.01: ⌈bConst / 1e-4⌉. */
export const guaranteeSteps = (bConst: number, tol = 1e-4): number => Math.ceil(bConst / tol)

/* ───────────────────────── f5-3 ───────────────────────── */

export const dw = (x: number): number => 0.25 * (x * x - 1) * (x * x - 1)
export const ddw = (x: number): number => x * (x * x - 1)

export function wellIterates(x1: number, alpha: number, n: number): number[] {
  const out = [x1]
  for (let i = 1; i < n; i++) out.push(out[i - 1] - alpha * ddw(out[i - 1]))
  return out
}

/** Left panel: α = 0.5 from ±0.05, 12 iterates; right panel: α = 1.1 from 1.01, 8 iterates. */
export const F53 = { alphaLeft: 0.5, startLeft: 0.05, nLeft: 12, alphaRight: 1.1, startRight: 1.01, nRight: 8 }

/* ───────────────────────── i5-2 ───────────────────────── */

export type Landscape = 'monkey' | 'saddles'

export const monkey = (x: number, y: number): number => x * x * x - 3 * x * y * y
export const gradMonkey = (x: number, y: number): [number, number] => [3 * x * x - 3 * y * y, -6 * x * y]
export const saddles = (x: number, y: number): number => 0.25 * ((x * x - 1) * (x * x - 1) + (y * y - 1) * (y * y - 1))
export const gradSaddles = (x: number, y: number): [number, number] => [x * (x * x - 1), y * (y * y - 1)]

export const LANDSCAPE_FN: Record<Landscape, (x: number, y: number) => number> = { monkey, saddles }
export const LANDSCAPE_GRAD: Record<Landscape, (x: number, y: number) => [number, number]> = { monkey: gradMonkey, saddles: gradSaddles }
export const MONKEY_LEVELS = [-2, -1, -0.5, -0.1, 0, 0.1, 0.5, 1, 2]
export const SADDLES_LEVELS = [0.02, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1, 2]
export const I52_DEFAULTS: Record<Landscape, { start: [number, number]; alpha: number; K: number }> = {
  monkey: { start: [0.1, 0.001], alpha: 0.5, K: 100 },
  saddles: { start: [0.05, 1.5], alpha: 0.5, K: 100 },
}
export const I52_TWIN = 0.001
export const I52_WINDOW = 2.2

export interface I52Run {
  /** Iterates p⁽¹⁾ … (including the start); the last one is the final iterate (after `steps` steps). */
  path: [number, number][]
  steps: number
  left: boolean
  /** Converged (‖∇f‖ < 1e-12) before K steps. */
  stationary: boolean
  startStationary: boolean
  gradMin: number
  gradMinStep: number
  gradEnd: number
  fEnd: number
  angle: number | null
  outcome: string
}

const fmtPoint = (v: number) => (Math.abs(v) < 5e-6 ? '0' : String(Number(v.toFixed(3))).replace('-', '−'))

/** Classify the end of a many-saddles run: nearest of the nine stationary points (when the gradient is small). */
export function saddlePoint(p: [number, number]): { kind: 'min' | 'saddle' | 'max'; at: [number, number] } {
  const at: [number, number] = [Math.round(p[0]), Math.round(p[1])].map((v) => (v === 0 ? 0 : Math.max(-1, Math.min(1, v)))) as [number, number]
  const zeros = (at[0] === 0 ? 1 : 0) + (at[1] === 0 ? 1 : 0)
  return { kind: zeros === 0 ? 'min' : zeros === 1 ? 'saddle' : 'max', at }
}

export function gradientRun(land: Landscape, start: [number, number], alpha: number, K: number): I52Run {
  const grad = LANDSCAPE_GRAD[land]
  const f = LANDSCAPE_FN[land]
  const path: [number, number][] = [[start[0], start[1]]]
  let p: [number, number] = [start[0], start[1]]
  let left = false
  let stationary = false
  let steps = 0
  const norm = (q: [number, number]) => Math.hypot(...grad(q[0], q[1]))
  let gradMin = norm(p)
  let gradMinStep = 0
  const startStationary = gradMin < 1e-12
  if (!startStationary) {
    for (let k = 1; k <= K; k++) {
      const g = grad(p[0], p[1])
      p = [p[0] - alpha * g[0], p[1] - alpha * g[1]]
      path.push(p)
      steps = k
      const gn = norm(p)
      if (gn < gradMin) {
        gradMin = gn
        gradMinStep = k
      }
      const out = land === 'monkey' ? Math.hypot(p[0], p[1]) > 2 : Math.max(Math.abs(p[0]), Math.abs(p[1])) > 10
      if (out || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) {
        left = true
        break
      }
      if (gn < 1e-12) {
        stationary = true
        break
      }
    }
  }
  const gradEnd = norm(p)
  const fEnd = f(p[0], p[1])
  const angle = land === 'monkey' ? ((Math.atan2(p[1], p[0]) * 180) / Math.PI + 360) % 360 : null
  let outcome: string
  if (startStationary) outcome = 'start is stationary: gradient is zero, the iterates never move'
  else if (left) outcome = land === 'monkey' ? `left the region at step ${steps} (f → −∞ along a valley)` : `left the region at step ${steps} (the iterates diverge)`
  else if (land === 'monkey') {
    if (start[1] === 0 && start[0] > 0) outcome = 'approaching the degenerate saddle along a ridge'
    else if (Math.hypot(p[0], p[1]) < 0.08) outcome = 'still near the degenerate saddle after the last step: the path creeps along a ridge before turning down a valley'
    else outcome = `still moving after ${steps} steps`
  } else {
    if (gradEnd < 1e-6) {
      const sp = saddlePoint(p)
      const pt = `(${fmtPoint(sp.at[0])}, ${fmtPoint(sp.at[1])})`
      outcome = sp.kind === 'min' ? `converged to minimum ${pt}` : sp.kind === 'saddle' ? `converged to saddle ${pt}` : `converged to the maximum ${pt}`
    } else if (alpha > 1) outcome = `no convergence after ${steps} steps: α > 1, the minima are unstable`
    else outcome = `still moving after ${steps} steps (gradient ${gradEnd.toExponential(2)})`
  }
  return { path, steps, left, stationary, startStationary, gradMin, gradMinStep, gradEnd, fEnd, angle, outcome }
}

/* ───────────────────────── f5-4 ───────────────────────── */

export interface ClarkePanel {
  id: 'abs' | 'neg' | 'relu'
  title: string
  f: (x: number) => number
  lo: number
  hi: number
}

export const CLARKE: ClarkePanel[] = [
  { id: 'abs', title: '|x|: ∂C = [−1, 1] = ∂f', f: (x) => Math.abs(x), lo: -1, hi: 1 },
  { id: 'neg', title: '−|x|: ∂C = [−1, 1], ∂f = ∅', f: (x) => -Math.abs(x), lo: -1, hi: 1 },
  { id: 'relu', title: 'ReLU: ∂C = [0, 1]', f: (x) => Math.max(x, 0), lo: 0, hi: 1 },
]

/** The two endpoint slopes and five equally spaced interior slopes of a Clarke interval. */
export function clarkeSlopes(lo: number, hi: number): number[] {
  return Array.from({ length: 7 }, (_, i) => lo + ((hi - lo) * i) / 6)
}

/* ───────────────────────── f5-5 ───────────────────────── */

const relu = (v: number) => Math.max(v, 0)
export const loss55 = (u: number, a: number): number => (1 - relu(u) * a) ** 2 + (2 - relu(2 * u) * a) ** 2
export const F55_STEP = { start: [0.1, 0.5] as [number, number], size: 0.05 }

/** Gradient of the loss for u > 0 (and 0 for u < 0): ∂u = −10 a (1 − ua), ∂a = −10 u (1 − ua). */
export function grad55(u: number, a: number): [number, number] {
  if (u <= 0) return [0, 0]
  return [-10 * a * (1 - u * a), -10 * u * (1 - u * a)]
}

export function step55(): { to: [number, number]; before: number; after: number } {
  const [u, a] = F55_STEP.start
  const g = grad55(u, a)
  const to: [number, number] = [u - F55_STEP.size * g[0], a - F55_STEP.size * g[1]]
  return { to, before: loss55(u, a), after: loss55(to[0], to[1]) }
}

/** Clarke subdifferential of the loss at (0, a): the segment {(−10 a s·…, 0)}: (10 s, 0) for a = −1, {0} for a = 0, (−5 s, 0) for a = 0.5. */
export const clarke55 = (a: number): { from: [number, number]; to: [number, number] } => ({ from: [0, 0], to: [-10 * a, 0] })
