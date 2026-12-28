/**
 * UC05 chapter 6 — pure mathematics for f6-1 … f6-4, i6-1 (phase line laboratory) and i6-2 (how good is
 * linearization): autonomous equations x' = f(x), critical points and their type, logistic solutions, the
 * bifurcation curve of y' = (1 − y)y − a, blow-up of y' = y², and the excess equation u' = −u/2 − u².
 */

export type Pt = [number, number]
export type Stability = 'stable' | 'unstable' | 'semistable'
export interface Critical {
  y: number
  type: Stability
}

/* ───────────────────────── numerics ───────────────────────── */

/** One RK4 step of x' = f(x) (autonomous). */
export function rk4(f: (x: number) => number, x: number, h: number): number {
  const k1 = f(x)
  const k2 = f(x + (h / 2) * k1)
  const k3 = f(x + (h / 2) * k2)
  const k4 = f(x + h * k3)
  return x + (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6
}

export interface AutoTrace {
  /** Points (t, x) from t0 forward, ending exactly on the window edge when the solution leaves [lo, hi]. */
  pts: Pt[]
  /** The solution left [lo, hi] before tEnd (it ended on the edge). */
  left: boolean
}

/**
 * The solution of x' = f(x) from (t0, x0), RK4 with step h, for t from t0 up to tEnd (dir = +1) or down to tMin
 * (dir = −1). It stops at the first step that leaves [lo, hi]; that step is cut back by linear interpolation so the
 * curve ends exactly on the window edge (no vertical connecting line). Every `keepEvery`-th point is kept.
 */
export function traceAuto(f: (x: number) => number, t0: number, x0: number, tLimit: number, lo: number, hi: number, h = 0.001, dir: 1 | -1 = 1, keepEvery = 10): AutoTrace {
  const pts: Pt[] = [[t0, x0]]
  const N = Math.max(0, Math.ceil(Math.abs(tLimit - t0) / h - 1e-9))
  let x = x0
  let t = t0
  for (let n = 0; n < N; n++) {
    const step = Math.min(h, Math.abs(tLimit - t))
    const xn = rk4(f, x, dir * step)
    const tn = t + dir * step
    if (!Number.isFinite(xn) || xn > hi || xn < lo) {
      const edge = !Number.isFinite(xn) ? (x > (lo + hi) / 2 ? hi : lo) : xn > hi ? hi : lo
      const s = Number.isFinite(xn) && xn !== x ? (edge - x) / (xn - x) : 1
      pts.push([t + dir * step * Math.min(1, Math.max(0, s)), edge])
      return { pts, left: true }
    }
    x = xn
    t = tn
    if ((n + 1) % keepEvery === 0 || n + 1 === N) pts.push([t, x])
  }
  return { pts, left: false }
}

/** First time the trace crosses the level (linear interpolation between samples), or null. */
export function crossingTime(pts: Pt[], level: number): number | null {
  for (let i = 1; i < pts.length; i++) {
    const [t0, x0] = pts[i - 1]
    const [t1, x1] = pts[i]
    if ((x0 - level) * (x1 - level) <= 0 && x0 !== x1) return t0 + ((level - x0) / (x1 - x0)) * (t1 - t0)
  }
  return null
}

/** Sign of f just left and right of a root, giving its type. */
export function classify(f: (y: number) => number, r: number, gap = 1): Stability {
  const d = Math.min(1e-4, gap / 4)
  const l = f(r - d)
  const rr = f(r + d)
  if (l > 0 && rr < 0) return 'stable'
  if (l < 0 && rr > 0) return 'unstable'
  return 'semistable'
}

/** Classifies sorted distinct roots of f (the gap to the nearest neighbour limits the probe distance). */
export function classifyRoots(f: (y: number) => number, roots: number[]): Critical[] {
  const rs = [...roots].sort((a, b) => a - b)
  return rs.map((y, i) => {
    const gap = Math.min(i > 0 ? y - rs[i - 1] : Infinity, i < rs.length - 1 ? rs[i + 1] - y : Infinity)
    return { y, type: classify(f, y, Number.isFinite(gap) ? gap : 1) }
  })
}

/* ───────────────────────── f6-1: x' = (x + 1)(x − 2)(x − 4) ───────────────────────── */

export const f61 = (x: number): number => (x + 1) * (x - 2) * (x - 4)
export const F61_ROOTS = [-1, 2, 4] as const
export const F61_EXTREMA = [(5 - Math.sqrt(19)) / 3, (5 + Math.sqrt(19)) / 3] as const
export const F61_STARTS = [-0.5, 0.5, 1.5, 3, 3.5, 4.3, -1.3] as const
export const F61_X: [number, number] = [-2.5, 5.5]
export const F61_T_END = 3

/** A start is "rising" when f > 0 there. */
export const rising = (x0: number): boolean => f61(x0) > 0

/** Time at which the solution from x0 crosses the inflection level (f' = 0), or null. */
export function f61InflectionTime(x0: number, level: number): number | null {
  const tr = traceAuto(f61, 0, x0, F61_T_END, F61_X[0], F61_X[1], 0.001, 1, 1)
  return crossingTime(tr.pts, level)
}

/* ───────────────────────── f6-2: logistic ───────────────────────── */

export const F62 = { k: 0.4, M: 1000 }
export const F62_Y0 = [50, 100, 300, 700, 1500] as const
/** y = M/(1 + C e^(−kt)), C = (M − y0)/y0. */
export const logisticC = (y0: number, M = F62.M): number => (M - y0) / y0
export const logistic = (y0: number, t: number, k = F62.k, M = F62.M): number => M / (1 + logisticC(y0, M) * Math.exp(-k * t))
/** Time at which the curve through y0 passes the level L (0 < L < M): ln(C M'/…) in closed form, or null if it is behind. */
export function logisticTimeAt(y0: number, L: number, k = F62.k, M = F62.M): number | null {
  // M/(1 + C e^(−kt)) = L  ⇒  e^(−kt) = (M/L − 1)/C
  const C = logisticC(y0, M)
  if (C <= 0) return null
  const t = -Math.log((M / L - 1) / C) / k
  return Number.isFinite(t) ? t : null
}
/** Inflection time ln C / k (t > 0 only when y0 < M/2). */
export const logisticInflectionTime = (y0: number, k = F62.k, M = F62.M): number | null => {
  const C = logisticC(y0, M)
  return C > 1 ? Math.log(C) / k : null
}
/** Shift between the y0 = 50 and y0 = 100 curves at height 100. */
export const F62_SHIFT = (logisticTimeAt(50, 100) as number) - (logisticTimeAt(100, 100) as number)

/* ───────────────────────── f6-3: bifurcation of y' = (1 − y)y − a ───────────────────────── */

export const bifF = (y: number, a: number): number => (1 - y) * y - a
/** Critical points of y' = (1 − y)y − a: 1/2 ± √(1/4 − a), one (double) at a = 1/4, none beyond. */
export function bifRoots(a: number): number[] {
  const d = 0.25 - a
  if (d < -1e-12) return []
  if (Math.abs(d) <= 1e-12) return [0.5]
  const s = Math.sqrt(d)
  return [0.5 - s, 0.5 + s]
}
export const F63_MARKS = [0, 0.21, 0.25, 0.3] as const
/** Upper (stable, +) or lower (unstable, −) branch y(a) for 0 ≤ a ≤ 1/4. */
export const bifBranch = (a: number, sign: 1 | -1): number => 0.5 + sign * Math.sqrt(Math.max(0, 0.25 - a))

/* ───────────────────────── f6-4: blow-up ───────────────────────── */

/** y = y0/(1 − y0 t): solution of y' = y², finite on t < 1/y0. */
export const squareSol = (y0: number, t: number): number => y0 / (1 - y0 * t)
/** Time at which y' = y² from y0 reaches level L: t = 1/y0 − 1/L. */
export const squareTimeAt = (y0: number, L: number): number => 1 / y0 - 1 / L
export const F64_Y0 = [0.5, 1, 2] as const

/* ───────────────────────── i6-1: phase line laboratory ───────────────────────── */

export interface Eq61 {
  id: string
  label: string
  /** Name of the parameter, or null when the equation has none. */
  param: { name: string; min: number; max: number; step: number; def: number } | null
  f: (y: number, a: number) => number
  roots: (a: number) => number[]
  /** Window for y. */
  y: [number, number]
  /** Parameter value at which critical points merge or appear (shown as "bifurcation value"). */
  bifurcation?: { value: number; text: string }
}



export const EQ61: Eq61[] = [
  {
    id: '1',
    label: 'y′ = (1 − y)y − a',
    param: { name: 'a', min: -0.2, max: 0.4, step: 0.01, def: 0 },
    f: (y, a) => (1 - y) * y - a,
    roots: (a) => bifRoots(a),
    y: [-1, 2],
    bifurcation: { value: 0.25, text: 'a = 1/4' },
  },
  {
    id: '2',
    label: 'y′ = (A − y)y − 0.25',
    param: { name: 'A', min: 0.5, max: 2, step: 0.01, def: 1.25 },
    f: (y, A) => (A - y) * y - 0.25,
    roots: (A) => {
      const d = (A * A) / 4 - 0.25
      if (d < -1e-12) return []
      if (Math.abs(d) <= 1e-12) return [A / 2]
      const s = Math.sqrt(d)
      return [A / 2 - s, A / 2 + s]
    },
    y: [-0.5, 2],
    bifurcation: { value: 1, text: 'A = 1' },
  },
  {
    id: '3',
    label: 'y′ = a y + 1',
    param: { name: 'a', min: -2, max: 2, step: 0.05, def: 1 },
    f: (y, a) => a * y + 1,
    roots: (a) => (a === 0 ? [] : [-1 / a]),
    y: [-1, 2],
  },
  {
    id: '4',
    label: 'y′ = a + y²',
    param: { name: 'a', min: -2, max: 1, step: 0.05, def: -1 },
    f: (y, a) => a + y * y,
    roots: (a) => (a > 1e-12 ? [] : Math.abs(a) <= 1e-12 ? [0] : [-Math.sqrt(-a), Math.sqrt(-a)]),
    y: [-1, 2],
    bifurcation: { value: 0, text: 'a = 0' },
  },
  {
    id: '5',
    label: 'y′ = y(y − 1)(y + 2)',
    param: null,
    f: (y) => y * (y - 1) * (y + 2),
    roots: () => [-2, 0, 1],
    y: [-1, 2],
  },
]

export const T_WINDOW: [number, number] = [0, 10]

/** Critical points of equation eq at parameter a, sorted, with their type. */
export function criticalPoints(eq: Eq61, a: number): Critical[] {
  return classifyRoots((y) => eq.f(y, a), eq.roots(a))
}

/** Number of basic solution types for n critical points: 2n + 1 (n equilibria and n + 1 bands between/around them). */
export const solutionTypes = (n: number): number => 2 * n + 1

/** What to say when there are no critical points: sign of f (it never changes sign without a root). */
export function noCriticalText(eq: Eq61, a: number): string {
  if (eq.id === '3' && a === 0) return 'No critical points (x′ = 1)'
  const v = eq.f(0.5, a)
  return v > 0 ? 'No critical points: every solution is increasing' : 'No critical points: every solution is decreasing'
}

export interface Sol61 {
  pts: Pt[]
  /** Where the curve ran off the window (edge point and direction of travel as plane units), if it did. */
  exits: { at: Pt; from: Pt }[]
}

/** The solution through (t0, y0) of equation eq: forward to t = 10 and backward to t = 0, stopping at the window edges. */
export function solutionThrough(eq: Eq61, a: number, t0: number, y0: number): Sol61 {
  const f = (y: number) => eq.f(y, a)
  const [lo, hi] = eq.y
  const fwd = traceAuto(f, t0, y0, T_WINDOW[1], lo, hi, 0.01, 1, 1)
  const bwd = traceAuto(f, t0, y0, T_WINDOW[0], lo, hi, 0.01, -1, 1)
  const exits: Sol61['exits'] = []
  if (fwd.left && fwd.pts.length >= 2) exits.push({ at: fwd.pts[fwd.pts.length - 1], from: fwd.pts[Math.max(0, fwd.pts.length - 2)] })
  if (bwd.left && bwd.pts.length >= 2) exits.push({ at: bwd.pts[bwd.pts.length - 1], from: bwd.pts[Math.max(0, bwd.pts.length - 2)] })
  return { pts: [...bwd.pts.slice(1).reverse(), ...fwd.pts], exits }
}

/** Points (a, y) of the bifurcation diagram: every critical point for `n` values of the parameter, inside the y window. */
export function bifurcationPoints(eq: Eq61, n = 300): { a: number; y: number; type: Stability }[] {
  if (!eq.param) return []
  const { min, max } = eq.param
  const out: { a: number; y: number; type: Stability }[] = []
  const grid = Array.from({ length: n + 1 }, (_, i) => min + ((max - min) * i) / n)
  if (eq.bifurcation) grid.push(eq.bifurcation.value)
  for (const a of grid) {
    for (const c of criticalPoints(eq, a)) {
      if (c.y >= eq.y[0] && c.y <= eq.y[1]) out.push({ a, y: c.y, type: c.type })
    }
  }
  return out
}

/* ───────────────────────── i6-2: linearization of u' = −u/2 − u² ───────────────────────── */

export const I62_DEFAULT = { b: 0.05, sr: 1 }
export const I62_B: [number, number] = [-0.45, 0.5]
export const I62_S_END = 6
export const uRhs = (u: number): number => -u / 2 - u * u
/** Exact u(s) = 1/(−2 + (1/b + 2) e^(s/2)); 0 for b = 0; null if the denominator is within 1e-9 of 0. */
export function uExact(b: number, s: number): number | null {
  if (b === 0) return 0
  const den = -2 + (1 / b + 2) * Math.exp(s / 2)
  return Math.abs(den) < 1e-9 ? null : 1 / den
}
export const uLinear = (b: number, s: number): number => b * Math.exp(-s / 2)

export interface LinInfo {
  exact: number | null
  linear: number
  /** (linear − exact)/exact in percent; null for b = 0 or an undefined exact value. */
  errPct: number | null
  atEquilibrium: boolean
}

export function linInfo(b: number, s: number): LinInfo {
  const exact = uExact(b, s)
  const linear = uLinear(b, s)
  const errPct = b === 0 || exact === null || exact === 0 ? null : ((linear - exact) / exact) * 100
  return { exact, linear, errPct, atEquilibrium: b === 0 }
}
/** The same relative error in closed form, 2b(1 − e^(−s/2)) (a check of the direct quotient), in percent. */
export const linErrClosedPct = (b: number, s: number): number => 200 * b * (1 - Math.exp(-s / 2))
