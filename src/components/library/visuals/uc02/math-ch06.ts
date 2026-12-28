/**
 * UC02 chapter 6 — pure mathematics for f6-1 … f6-4, i6-1, i6-2 and i6-3 (joint PDFs, Bayes, derived distributions).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { normCdf, normPdf } from './math-ch10'

/* ───────────── f6-1: the meeting problem ───────────── */

export const F61_GAP = 1 / 3
/** P(|X − Y| ≤ g) for independent uniform arrivals on [0, 1] (area of the diagonal band). */
export const meetProbability = (g: number): number => (g <= 0 ? 0 : g >= 1 ? 1 : 1 - (1 - g) ** 2)
export const F61_TRIANGLE_AREA = 0.5 * (2 / 3) * (2 / 3) // 2/9
export const F61_T1: [number, number][] = [[0, 1 / 3], [0, 1], [2 / 3, 1]]
export const F61_T2: [number, number][] = [[1 / 3, 0], [1, 0], [1, 2 / 3]]
/** Band polygon (hexagon) of the event |x − y| ≤ 1/3. */
export const F61_BAND: [number, number][] = [[0, 0], [1 / 3, 0], [1, 2 / 3], [1, 1], [2 / 3, 1], [0, 1 / 3]]

/* ───────────── f6-2: breaking a stick ───────────── */

/** Pieces (first, middle, last) for break points x, y (in any order). */
export function stickPieces(x: number, y: number): [number, number, number] {
  const lo = Math.min(x, y)
  const hi = Math.max(x, y)
  return [lo, hi - lo, 1 - hi]
}
/** All three pieces shorter than 1/2 (a triangle can be formed). */
export const formsTriangle = (x: number, y: number): boolean => stickPieces(x, y).every((l) => l < 0.5)
export const F62_A: [number, number][] = [[0, 0.5], [0.5, 0.5], [0.5, 1]]
export const F62_B: [number, number][] = [[0.5, 0], [1, 0.5], [0.5, 0.5]]
export const F62_P: [number, number] = [0.3, 0.7]
export const F62_Q: [number, number] = [0.2, 0.9]
/** Area of a polygon (shoelace). */
export function polyArea(pts: [number, number][]): number {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[(i + 1) % pts.length]
    s += x1 * y2 - x2 * y1
  }
  return Math.abs(s) / 2
}
/** Probability by brute force over an m × m midpoint grid (used by the tests). */
export function triangleProbabilityGrid(m: number): number {
  let hit = 0
  for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (formsTriangle((i + 0.5) / m, (j + 0.5) / m)) hit++
  return hit / (m * m)
}

/* ───────────── i6-1: a conditional density is a rescaled slice ───────────── */

export const I61_DEFAULT = 0.6
export const I61_MIN = 0.05
/** Joint density 8xy on the triangle 0 ≤ x ≤ y ≤ 1. */
export const joint61 = (x: number, y: number): number => (x >= 0 && x <= y && y <= 1 ? 8 * x * y : 0)
/** Marginal f_Y(y) = 4y³ on [0, 1]. */
export const marginal61 = (y: number): number => (y >= 0 && y <= 1 ? 4 * y ** 3 : 0)
/** Raw slice s(x) = 8 x y0 on [0, y0]. */
export const slice61 = (y0: number, x: number): number => joint61(x, y0)
/** Conditional density 2x/y0² on [0, y0]. */
export const cond61 = (y0: number, x: number): number => (x >= 0 && x <= y0 ? (2 * x) / (y0 * y0) : 0)
export const condMean61 = (y0: number): number => (2 * y0) / 3
export const condPeak61 = (y0: number): number => 2 / y0
/** Trapezoid rule for ∫ f over [a, b] with `points` sample points. */
export function trapezoid(f: (x: number) => number, a: number, b: number, points = 400): number {
  if (!(b > a) || points < 2) return 0
  const h = (b - a) / (points - 1)
  let s = 0
  for (let i = 0; i < points; i++) s += f(a + i * h) * (i === 0 || i === points - 1 ? 0.5 : 1)
  return s * h
}
export const condArea61 = (y0: number): number => trapezoid((x) => cond61(y0, x), 0, y0, 400)
export const F61_AXIS_MAX = 10

/* ───────────── i6-2: inferring a bit from a noisy voltage ───────────── */

export const I62_DEFAULT = { p: 0.5, sigma: 1, y: 0.5 }
export const I62_P_NOTE_LIMIT = 0.01
export interface BitResult {
  a1: number
  a0: number
  mixture: number
  /** P(X = 1 | Y = y). */
  posterior: number
  /** Decision threshold y*. */
  threshold: number
  /** Error probability of the rule "decide 1 iff y > y*". */
  pe: number
}
export const bitA1 = (p: number, sigma: number, y: number): number => (p * normPdf((y - 1) / sigma)) / sigma
export const bitA0 = (p: number, sigma: number, y: number): number => ((1 - p) * normPdf((y + 1) / sigma)) / sigma
/** 1 / (1 + ((1 − p)/p) exp(−2y/σ²)); exact limits 0 and 1 when the exponential overflows. */
export const bitPosterior = (p: number, sigma: number, y: number): number => 1 / (1 + ((1 - p) / p) * Math.exp((-2 * y) / (sigma * sigma)))
export const bitThreshold = (p: number, sigma: number): number => ((sigma * sigma) / 2) * Math.log((1 - p) / p)
export function bitCompute(p: number, sigma: number, y: number): BitResult {
  const a1 = bitA1(p, sigma, y)
  const a0 = bitA0(p, sigma, y)
  const t = bitThreshold(p, sigma)
  const pe = (1 - p) * (1 - normCdf((t + 1) / sigma)) + p * normCdf((t - 1) / sigma)
  return { a1, a0, mixture: a1 + a0, posterior: bitPosterior(p, sigma, y), threshold: t, pe }
}
/** Posterior text: "> 0.9999" / "< 0.0001" instead of rounding to 1 or 0. */
export function posteriorText(v: number): string {
  if (v > 0.99995) return '> 0.9999'
  if (v < 0.00005) return '< 0.0001'
  return v.toFixed(4)
}
/** Largest plotted height of A1 or A0 over the axis (for scaling checks). */
export const bitPeak = (p: number, sigma: number): number => Math.max(bitA1(p, sigma, 1), bitA0(p, sigma, -1))

/* ───────────── f6-3: prior and posterior for a machine's reliability ───────────── */

export const F63_PRIOR = (q: number): number => (q >= 0 && q <= 1 ? 1 : 0)
export const F63_LIKELIHOOD = (q: number): number => 5 * q ** 4 * (1 - q)
export const F63_PB = 1 / 6
export const F63_POSTERIOR = (q: number): number => (q >= 0 && q <= 1 ? 30 * q ** 4 * (1 - q) : 0)
export const F63_MODE = 0.8
export const F63_MEAN = 5 / 7
export const F63_PEAK = 1536 / 625
export const F63_AT_MEAN = 37500 / 16807

/* ───────────── f6-4: derived density of a monotone function ───────────── */

export const g64 = (x: number): number => x - Math.sin(2 * Math.PI * x) / (2 * Math.PI)
export const g64Prime = (x: number): number => 1 - Math.cos(2 * Math.PI * x)
/** f_Y at y = g(x): 1/g'(x) for X uniform on [0, 1]. */
export const density64 = (x: number): number => 1 / g64Prime(x)
export const F64_INTERVALS: [number, number][] = [[0.1, 0.15], [0.5, 0.55]]
export const F64_AXIS_MAX = 5
/** Inverse of g on [0, 1] by bisection (g is strictly increasing). */
export function g64Inverse(y: number): number {
  let lo = 0
  let hi = 1
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (g64(mid) < y) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
/** Density of Y = g(X) at y in (0, 1). */
export const densityY64 = (y: number): number => density64(g64Inverse(y))

/* ───────────── i6-3: convolution by flip and shift ───────────── */

export type DistId = 'u1' | 'u2' | 'exp'
export const DIST_OPTIONS: { value: DistId; label: string }[] = [
  { value: 'u1', label: 'Uniform[0,1]' },
  { value: 'u2', label: 'Uniform[0,2]' },
  { value: 'exp', label: 'Exponential(1)' },
]
export const I63_DEFAULT = { fx: 'u1' as DistId, fy: 'u2' as DistId, w: 1.5 }
/** Upper end of the support (Infinity for the exponential). */
export const supportEnd = (d: DistId): number => (d === 'u1' ? 1 : d === 'u2' ? 2 : Infinity)
export const dens63 = (d: DistId, x: number): number => {
  if (x < 0) return 0
  if (d === 'exp') return Math.exp(-x)
  const b = supportEnd(d)
  return x <= b ? 1 / b : 0
}
/** Closed form of f_{X+Y}(w). The kink points use the left formula (the pieces agree there). */
export function sumDensity(dx: DistId, dy: DistId, w: number): number {
  if (w < 0) return 0
  if (dx !== 'exp' && dy !== 'exp') {
    const wa = supportEnd(dx)
    const wb = supportEnd(dy)
    const a = Math.min(wa, wb)
    const b = Math.max(wa, wb)
    if (w <= a) return w / (a * b)
    if (w <= b) return 1 / b
    if (w <= a + b) return (a + b - w) / (a * b)
    return 0
  }
  if (dx === 'exp' && dy === 'exp') return w * Math.exp(-w)
  const a = supportEnd(dx === 'exp' ? dy : dx)
  return w <= a ? (1 - Math.exp(-w)) / a : (Math.exp(-(w - a)) - Math.exp(-w)) / a
}
/** Interval of x where f_X(x) f_Y(w − x) can be positive, or null when empty (no positive-length overlap). */
export function overlap(dx: DistId, dy: DistId, w: number): [number, number] | null {
  const lo = Math.max(0, w - supportEnd(dy))
  const hi = Math.min(supportEnd(dx), w)
  return hi > lo ? [lo, hi] : null
}
/** Numerical ∫ f_X(x) f_Y(w − x) dx by the trapezoid rule on 2000 points of the overlap interval. */
export function numericConvolution(dx: DistId, dy: DistId, w: number, points = 2000): number {
  const o = overlap(dx, dy, w)
  if (!o) return 0
  return trapezoid((x) => dens63(dx, x) * dens63(dy, w - x), o[0], o[1], points)
}
/** Polyline of a piecewise-smooth density on [a, b] with vertical jumps at the given abscissae drawn explicitly. */
export function densityPolyline(f: (x: number) => number, a: number, b: number, jumps: number[], n = 200): [number, number][] {
  const eps = 1e-9
  const xs = new Set<number>()
  for (let i = 0; i <= n; i++) xs.add(a + ((b - a) * i) / n)
  const pts: [number, number][] = []
  const sorted = [...xs].sort((p, q) => p - q)
  const js = jumps.filter((j) => j > a && j < b)
  const all = [...sorted, ...js.flatMap((j) => [j - eps, j + eps])].sort((p, q) => p - q)
  for (const x of all) pts.push([x, f(x)])
  return pts
}
