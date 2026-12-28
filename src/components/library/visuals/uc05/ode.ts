/**
 * UC05 — shared numerical machinery for first-order equations y' = f(x, y): the three one-step methods of
 * chapter 2 (Euler, Heun, RK4), polygons with run-off detection, a fine reference solution, traces through a
 * window in both directions, and the separatrix of y' = y² − x. Pure functions, no React.
 */

export type Pt = [number, number]
export type Rhs = (x: number, y: number) => number
export type Method = 'euler' | 'heun' | 'rk4'

export const METHODS: Method[] = ['euler', 'heun', 'rk4']
export const METHOD_NAME: Record<Method, string> = { euler: 'Euler', heun: 'Heun', rk4: 'RK4' }

/** One step of the chosen method from (x, y) with step h; returns the new y. */
export function stepY(f: Rhs, method: Method, x: number, y: number, h: number): number {
  if (method === 'euler') return y + h * f(x, y)
  if (method === 'heun') {
    const k1 = f(x, y)
    const k2 = f(x + h, y + h * k1)
    return y + (h * (k1 + k2)) / 2
  }
  const k1 = f(x, y)
  const k2 = f(x + h / 2, y + (h / 2) * k1)
  const k3 = f(x + h / 2, y + (h / 2) * k2)
  const k4 = f(x + h, y + h * k3)
  return y + (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6
}

export interface Polygon {
  /** Points (x_n, y_n), n = 0 … last finite step. */
  pts: Pt[]
  /** x at which |y| first exceeded `cap` (or became non-finite); null if the polygon stayed bounded. */
  runOffX: number | null
}

/** The polygon of n = 0 … N steps of size h from (x0, y0); stops at the first |y| > cap. */
export function polygon(f: Rhs, method: Method, x0: number, y0: number, h: number, N: number, cap = 1e6): Polygon {
  const pts: Pt[] = [[x0, y0]]
  let y = y0
  for (let n = 0; n < N; n++) {
    const x = x0 + n * h
    y = stepY(f, method, x, y, h)
    const xn = x0 + (n + 1) * h
    if (!Number.isFinite(y) || Math.abs(y) > cap) return { pts, runOffX: xn }
    pts.push([xn, y])
  }
  return { pts, runOffX: null }
}

/** Number of steps used to reach X from x0 with step h: N = round((X − x0)/h), at least 1. */
export function stepCount(x0: number, X: number, h: number): number {
  return Math.max(1, Math.round((X - x0) / h))
}

/** A single step from a large |y| that flips the sign or multiplies |y| by more than 5 has stepped over a pole. */
export function crossedPole(y: number, yn: number): boolean {
  return Math.abs(y) > 100 && (Math.sign(yn) !== Math.sign(y) || Math.abs(yn) > 5 * Math.abs(y))
}

export interface Reference {
  /** Decimated points of the reference curve up to X (or up to the blow-up). */
  pts: Pt[]
  /** Reference value at X, or null if the solution blows up before X. */
  yAtX: number | null
  /** x where the reference first exceeded 1e6 (or jumped across a pole), or null. */
  blowX: number | null
}

/**
 * Reference solution: RK4 with step ≈ 0.001 (the step is adjusted by a hair so the last point is exactly X).
 * A blow-up is declared when |y| > 1e6, or when |y| > 1e3 and the sign flips or the value jumps by more than a
 * factor 5 in one step (the step has then crossed a pole).
 */
export function reference(f: Rhs, x0: number, y0: number, X: number, hTarget = 0.001, cap = 1e6, keepEvery = 10): Reference {
  const N = Math.max(1, Math.round((X - x0) / hTarget))
  const h = (X - x0) / N
  const pts: Pt[] = [[x0, y0]]
  let y = y0
  for (let n = 0; n < N; n++) {
    const x = x0 + n * h
    const yn = stepY(f, 'rk4', x, y, h)
    const xn = x0 + (n + 1) * h
    if (!Number.isFinite(yn) || Math.abs(yn) > cap || crossedPole(y, yn)) return { pts, yAtX: null, blowX: xn }
    y = yn
    if ((n + 1) % keepEvery === 0 || n + 1 === N) pts.push([xn, y])
  }
  return { pts, yAtX: y, blowX: null }
}

export interface Trace {
  /** The solution through the start point, ordered by increasing x (backward part first). */
  pts: Pt[]
  /** x where |y| first exceeds `blow` going right / going left, or null. */
  blowRight: number | null
  blowLeft: number | null
}

/**
 * The solution through (a, b), integrated with RK4 (step h) to the right until x leaves [xlo, xhi] and to the
 * left likewise, stopping early where |y| exceeds `blow`. The y-extent of the window is NOT a stop condition:
 * the drawing is clipped by the plot, so the readout can still say whether the solution blows up.
 */
export function trace(f: Rhs, a: number, b: number, xlo: number, xhi: number, h = 0.01, blow = 50): Trace {
  // A solution is said to blow up when it passes |y| = `blow` and then runs off to infinity (|y| > 1e6 or a step
  // over a pole) before x leaves the window; one that is merely large at the window edge (e^x at x = 4) does not.
  const run = (dir: 1 | -1): { pts: Pt[]; blow: number | null } => {
    const pts: Pt[] = []
    let x = a
    let y = b
    let xBlow: number | null = null
    const limit = Math.ceil((xhi - xlo) / h) + 2
    for (let i = 0; i < limit; i++) {
      const yn = stepY(f, 'rk4', x, y, dir * h)
      const xn = x + dir * h
      if (!Number.isFinite(yn) || Math.abs(yn) > 1e6 || crossedPole(y, yn)) {
        pts.push([xn, Math.sign(y || 1) * Math.max(Math.abs(y), blow)])
        return { pts, blow: xBlow ?? xn }
      }
      if (xBlow === null && Math.abs(yn) > blow) xBlow = xn
      if (Math.abs(yn) <= 1e3) pts.push([xn, yn])
      x = xn
      y = yn
      if (dir === 1 ? x > xhi : x < xlo) break
    }
    return { pts, blow: null }
  }
  const right = run(1)
  const left = run(-1)
  return { pts: [...left.pts.reverse(), [a, b], ...right.pts], blowRight: right.blow, blowLeft: left.blow }
}

/** The five equations of the isocline explorer (all defined on the whole plane). */
export interface Equation {
  id: string
  /** Plain text for menus and labels. */
  label: string
  f: Rhs
}

export const EQUATIONS: Equation[] = [
  { id: '1', label: "y′ = y² − x", f: (x, y) => y * y - x },
  { id: '2', label: "y′ = x − 2y", f: (x, y) => x - 2 * y },
  { id: '3', label: "y′ = x − y", f: (x, y) => x - y },
  { id: '4', label: "y′ = y² − x²", f: (x, y) => y * y - x * x },
  { id: '5', label: "y′ = y", f: (_x, y) => y },
]

/** Nice grid spacing (1, 2 or 5 × 10^k, or the half of those) giving about `target` cells over `span`. */
export function niceStep(span: number, target = 16): number {
  const raw = span / target
  const p = 10 ** Math.floor(Math.log10(raw))
  const m = raw / p
  const best = [1, 2, 2.5, 5, 10].reduce((a, b) => (Math.abs(Math.log(b / m)) < Math.abs(Math.log(a / m)) ? b : a))
  return best * p
}

/**
 * The separatrix of y' = y² − x: the one solution that stays near +√x for all large x. It is unstable going
 * forward (errors grow like exp(∫2y)), so it is computed BACKWARD from a far point x = 25 with the asymptotic
 * start y ≈ √x + 1/(4x), where backward integration contracts errors. Returns the points for x from `xTo` up to
 * `xFrom` (ascending), with y(0) ≈ 0.72901113 and y(−0.98) ≈ 0.0388.
 */
export function separatrix(xTo = -1, xFrom = 10, h = 0.005): Pt[] {
  const f: Rhs = (x, y) => y * y - x
  const xStart = 25
  let y = Math.sqrt(xStart) + 1 / (4 * xStart)
  const n = Math.round((xStart - xTo) / h)
  const all: Pt[] = [[xStart, y]]
  for (let i = 0; i < n; i++) {
    const x = xStart - i * h
    y = stepY(f, 'rk4', x, y, -h)
    all.push([xStart - (i + 1) * h, y])
  }
  return all.filter((p) => p[0] <= xFrom + 1e-9).reverse()
}

/** Value of the separatrix of y' = y² − x at x (RK4 backward from far away). */
export function separatrixAt(x: number): number {
  const pts = separatrix(Math.min(x, -1) - 0.01, 25, 0.0025)
  let best = pts[0]
  for (const p of pts) if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p
  return best[1]
}
