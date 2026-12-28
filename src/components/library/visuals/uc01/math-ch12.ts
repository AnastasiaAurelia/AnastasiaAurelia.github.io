/**
 * UC01 chapter 12 — pure mathematics for differential equations, Markov matrices and Fourier series: the two
 * compartments (f12-1), stability regions (f12-2), the trace–determinant map (f12-3), the exact phase-portrait
 * solution e^{At}u for any 2 by 2 matrix (i12-1), the two-state Markov chain (i12-2) and square-wave partial sums
 * (f12-4).
 */
import type { V2 } from '../../geometry'
import { eigen2, eigenVector, EPS, PHI, type Mat2 } from './math-ch11'

/* ───────────────────────── f12-1: two compartments ───────────────────────── */

export const COMPARTMENT_A: Mat2 = [[-3, 1], [3, -1]]
export const compartment1 = (t: number): number => 1 + 3 * Math.exp(-4 * t)
export const compartment2 = (t: number): number => 3 - 3 * Math.exp(-4 * t)

/* ───────────────────────── f12-2: stability regions ───────────────────────── */

export type Where = 'inside' | 'boundary' | 'outside'
export const BOUNDARY_TOL = 1e-9

/** Open left half-plane Re λ < 0 (for du/dt = Au). */
export function halfPlaneWhere(re: number): Where {
  return Math.abs(re) <= BOUNDARY_TOL ? 'boundary' : re < 0 ? 'inside' : 'outside'
}
/** Open unit disk |λ| < 1 (for powers A^k). */
export function diskWhere(re: number, im: number): Where {
  const m = Math.hypot(re, im)
  return Math.abs(m - 1) <= BOUNDARY_TOL ? 'boundary' : m < 1 ? 'inside' : 'outside'
}

export interface EigPoint {
  re: number
  im: number
  /** Short in-plane label (omitted when null; the HTML legend always lists the point). */
  label: string | null
  /** Where the label goes relative to the dot: above or below. */
  side: 'up' | 'down'
  anchor: 'start' | 'middle' | 'end'
  legend: string
}

const S3_2 = Math.sqrt(3) / 2
export const LEFT_POINTS: EigPoint[] = [
  { re: 0, im: 0, label: 'WE 12.1', side: 'up', anchor: 'middle', legend: '0 and −4: Worked example 12.1' },
  { re: -4, im: 0, label: 'WE 12.1', side: 'up', anchor: 'middle', legend: '0 and −4: Worked example 12.1' },
  { re: -1, im: 2, label: 'spiral / spring', side: 'up', anchor: 'middle', legend: '−1 ± 2i: Worked examples 12.2 and 12.4 (spiral, spring)' },
  { re: -1, im: -2, label: null, side: 'down', anchor: 'middle', legend: '−1 ± 2i: Worked examples 12.2 and 12.4 (spiral, spring)' },
  { re: 0, im: 3, label: 'center', side: 'up', anchor: 'start', legend: '±3i: Exercise 3 (center)' },
  { re: 0, im: -3, label: null, side: 'down', anchor: 'start', legend: '±3i: Exercise 3 (center)' },
  { re: -2, im: 0, label: 'saddle', side: 'down', anchor: 'middle', legend: '−2 and 1: Lecture 23’s counterexample (saddle)' },
  { re: 1, im: 0, label: 'saddle', side: 'down', anchor: 'middle', legend: '−2 and 1: Lecture 23’s counterexample (saddle)' },
]
export const RIGHT_POINTS: EigPoint[] = [
  { re: 1, im: 0, label: 'Markov', side: 'down', anchor: 'start', legend: '1 and 0.75: Worked example 12.5 (Markov)' },
  { re: 0.75, im: 0, label: null, side: 'down', anchor: 'middle', legend: '1 and 0.75: Worked example 12.5 (Markov)' },
  { re: PHI, im: 0, label: 'Fibonacci', side: 'up', anchor: 'end', legend: '1.618 and −0.618: Fibonacci, Section 11.9' },
  { re: -(PHI - 1), im: 0, label: null, side: 'down', anchor: 'middle', legend: '1.618 and −0.618: Fibonacci, Section 11.9' },
  { re: 0.5, im: S3_2, label: 'leapfrog', side: 'up', anchor: 'start', legend: '0.5 ± 0.866i: leapfrog with Δt = 1, e^{±iπ/3}, on the circle' },
  { re: 0.5, im: -S3_2, label: 'leapfrog', side: 'down', anchor: 'start', legend: '0.5 ± 0.866i: leapfrog with Δt = 1, e^{±iπ/3}, on the circle' },
  { re: -0.3, im: 0, label: 'Ex. 12(c)', side: 'up', anchor: 'middle', legend: '−0.3: Exercise 12(c)' },
]

/* ───────────────────────── f12-3: trace–determinant map ───────────────────────── */

export const TD_PARABOLA = (T: number): number => (T * T) / 4

export type TdCategory = 'stable' | 'boundary' | 'unstable'
/** Colour class of a point of the (T, D) map: stable T<0 & D>0 strictly inside the node/spiral regions, boundary cases, unstable. */
export function tdCategory(T: number, D: number): TdCategory {
  if (D < -EPS || T > EPS) return 'unstable'
  const onBoundary = Math.abs(D) <= EPS || Math.abs(T) <= EPS || Math.abs(T * T - 4 * D) <= EPS
  return onBoundary ? 'boundary' : 'stable'
}

export interface TdPoint {
  T: number
  D: number
  short: string
  text: string
  /** Label placement offset [dx, dy] in pixels and anchor. */
  offset: V2
  anchor: 'start' | 'middle' | 'end'
}
export const TD_POINTS: TdPoint[] = [
  { T: -2, D: 5, short: 'WE 12.2 / 12.4', text: 'WE 12.2 and WE 12.4: λ = −1 ± 2i', offset: [9, -6], anchor: 'start' },
  { T: -1, D: -2, short: 'Lecture 23', text: 'Lecture 23 counterexample', offset: [9, 16], anchor: 'start' },
  { T: -4, D: 0, short: 'WE 12.1', text: 'WE 12.1: λ = 0, −4', offset: [0, 18], anchor: 'middle' },
  { T: 0, D: 9, short: 'Ex. 3', text: 'Exercise 3: λ = ±3i', offset: [9, 4], anchor: 'start' },
  { T: -3, D: 2, short: 'Ex. 8', text: 'Exercise 8: λ = −1, −2', offset: [9, 16], anchor: 'start' },
  { T: -4, D: 4, short: 'Ex. 9', text: 'Exercise 9: λ = −2 twice (on the parabola)', offset: [-9, -6], anchor: 'end' },
]

/* ───────────────────────── i12-1: phase portraits ───────────────────────── */

export const I121_DEFAULT = {
  A: [[-1, -2], [2, -1]] as Mat2,
  tEnd: 6,
  starts: [[3, 0], [-3, 0], [0, 3], [0, -3]] as V2[],
}
export const I121_LIMIT = { min: -5, max: 5 }
export const I121_WINDOW = 4
export const BLOWUP = 1000

export const I121_PRESETS: { id: string; label: string; A: Mat2 }[] = [
  { id: 'spiral', label: 'Spiral (WE 12.2)', A: [[-1, -2], [2, -1]] },
  { id: 'compartments', label: 'Compartments (WE 12.1)', A: [[-3, 1], [3, -1]] },
  { id: 'saddle', label: 'Saddle (Lecture 23)', A: [[-2, 0], [0, 1]] },
  { id: 'center', label: 'Center (Exercise 3)', A: [[0, -1], [9, 0]] },
  { id: 'spring', label: 'Spring (WE 12.4)', A: [[-2, -5], [1, 0]] },
  { id: 'node', label: 'Stable node (Exercise 8)', A: [[-3, -2], [1, 0]] },
  { id: 'repeated', label: 'Repeated eigenvalue (Exercise 9)', A: [[-4, -4], [1, 0]] },
  { id: 'unstable', label: 'Unstable spiral', A: [[1, -2], [2, 1]] },
]

/**
 * e^{At} for a 2 by 2 matrix, exact: e^{At} = e^{(T/2)t}[C·I + Sn·M], M = A − (T/2)I, s² = T²/4 − D
 * (M² = s²I by Cayley–Hamilton). C, Sn = cosh(st), sinh(st)/s for s² > 0; cos(ωt), sin(ωt)/ω for s² < 0;
 * 1, t on the repeated branch |T² − 4D| ≤ 1e-9 (no division by s, so defective matrices are exact).
 */
export function expm2(A: Mat2, t: number): Mat2 {
  const T = A[0][0] + A[1][1]
  const D = A[0][0] * A[1][1] - A[0][1] * A[1][0]
  const delta = T * T - 4 * D
  const s2 = delta / 4
  let C: number
  let Sn: number
  if (Math.abs(delta) <= EPS) {
    C = 1
    Sn = t
  } else if (s2 > 0) {
    const s = Math.sqrt(s2)
    C = Math.cosh(s * t)
    Sn = Math.sinh(s * t) / s
  } else {
    const w = Math.sqrt(-s2)
    C = Math.cos(w * t)
    Sn = Math.sin(w * t) / w
  }
  const g = Math.exp((T / 2) * t)
  const M: Mat2 = [[A[0][0] - T / 2, A[0][1]], [A[1][0], A[1][1] - T / 2]]
  return [
    [g * (C + Sn * M[0][0]), g * Sn * M[0][1]],
    [g * Sn * M[1][0], g * (C + Sn * M[1][1])],
  ]
}

export const applyExpm = (A: Mat2, t: number, p: V2): V2 => {
  const E = expm2(A, t)
  return [E[0][0] * p[0] + E[0][1] * p[1], E[1][0] * p[0] + E[1][1] * p[1]]
}

export interface Trajectory {
  /** Sample times and points; truncated just before |u| exceeds 1000. */
  t: number[]
  pts: V2[]
  /** True when the curve was cut because |u| > 1000. */
  blewUp: boolean
  /** True when some sample lies outside the square window [−4, 4]². */
  leftWindow: boolean
}

export function trajectory(A: Mat2, p: V2, tEnd: number, samples = 400): Trajectory {
  const t: number[] = []
  const pts: V2[] = []
  let blewUp = false
  let leftWindow = false
  for (let i = 0; i <= samples; i++) {
    const ti = (tEnd * i) / samples
    const u = applyExpm(A, ti, p)
    if (!Number.isFinite(u[0]) || !Number.isFinite(u[1]) || Math.hypot(u[0], u[1]) > BLOWUP) {
      blewUp = true
      break
    }
    if (Math.max(Math.abs(u[0]), Math.abs(u[1])) > I121_WINDOW + 1e-9) leftWindow = true
    t.push(ti)
    pts.push(u)
  }
  return { t, pts, blewUp, leftWindow }
}

/** Arrowheads every 0.5 time units: the point u(t) and the unit direction of motion A·u (skipped where it vanishes). */
export function arrowMarks(A: Mat2, p: V2, tEnd: number, every = 0.5): { at: V2; dir: V2 }[] {
  const out: { at: V2; dir: V2 }[] = []
  for (let t = every; t <= tEnd + 1e-9; t += every) {
    const u = applyExpm(A, t, p)
    if (!Number.isFinite(u[0]) || !Number.isFinite(u[1]) || Math.hypot(u[0], u[1]) > BLOWUP) break
    const v: V2 = [A[0][0] * u[0] + A[0][1] * u[1], A[1][0] * u[0] + A[1][1] * u[1]]
    const n = Math.hypot(v[0], v[1])
    if (n > 1e-9) out.push({ at: u, dir: [v[0] / n, v[1] / n] })
  }
  return out
}

/** Direction field: normalised A·u on a 9 by 9 grid over [−4, 4]²; zero vectors omitted. */
export function directionField(A: Mat2): { at: V2; dir: V2 }[] {
  const out: { at: V2; dir: V2 }[] = []
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++) {
      const v: V2 = [A[0][0] * i + A[0][1] * j, A[1][0] * i + A[1][1] * j]
      const n = Math.hypot(v[0], v[1])
      if (n > 1e-9) out.push({ at: [i, j], dir: [v[0] / n, v[1] / n] })
    }
  return out
}

export interface FlowClass {
  T: number
  D: number
  delta: number
  text: string
  stable: boolean
  stability: string
  eigenvalues: string
}

/** Classification text and stability line of Chapter 12 (thresholds 1e-9). */
export function classifyFlow(A: Mat2, f: (v: number, d?: number) => string): FlowClass {
  const e = eigen2(A)
  const { T, D, delta } = e
  const isZero = A.flat().every((v) => Math.abs(v) <= EPS)
  const isScalar = Math.abs(A[0][1]) <= EPS && Math.abs(A[1][0]) <= EPS && Math.abs(A[0][0] - A[1][1]) <= EPS
  let text: string
  if (D < -EPS) text = 'saddle: unstable'
  else if (Math.abs(D) <= EPS) {
    if (isZero) text = 'every point is a steady state'
    else if (Math.abs(T) <= EPS) text = 'degenerate: solutions drift along straight lines (not stable)'
    else text = `line of steady states along the eigenvector for λ = 0; other eigenvalue ${f(T)}: ${T < 0 ? 'approach' : 'escape'}`
  } else if (delta > EPS) text = T < 0 ? 'stable node' : 'unstable node'
  else if (delta >= -EPS) text = `repeated eigenvalue: ${T < 0 ? 'stable' : 'unstable'}${isScalar ? ' (every direction is an eigenvector)' : ''}`
  else {
    const turn = A[1][0] > 0 ? 'counterclockwise' : 'clockwise'
    text = T < -EPS ? `stable spiral, ${turn}` : Math.abs(T) <= EPS ? `center: solutions go round closed curves (neutral), ${turn}` : `unstable spiral, ${turn}`
  }
  const stable = T < -EPS && D > EPS
  let eigenvalues: string
  switch (e.kind) {
    case 'real':
      eigenvalues = `λ1 = ${f(e.lambdas[0])}, λ2 = ${f(e.lambdas[1])}`
      break
    case 'complex':
      eigenvalues = `${f(e.re)} ± ${f(e.im)}i`
      break
    default:
      eigenvalues = `λ = ${f(e.repeated ?? T / 2)} (twice)`
  }
  return { T, D, delta, text, stable, stability: stable ? 'stable (T < 0 and D > 0)' : 'not stable', eigenvalues }
}

/** Real eigenvector lines for the phase portrait: [direction, series index 0 | 1]. */
export function realEigenLines(A: Mat2): { dir: V2; index: 0 | 1 }[] {
  const e = eigen2(A)
  if (e.kind !== 'real' && e.kind !== 'repeated-line') return []
  return e.lambdas.flatMap((l, i) => {
    const v = eigenVector(A, l)
    return v ? [{ dir: v, index: i as 0 | 1 }] : []
  })
}

/* ───────────────────────── i12-2: two-state Markov chain ───────────────────────── */

export const TOTAL = 1000
export const MARKOV_STEPS = 40
export const I122_DEFAULT = { p: 0.1, q: 0.15, s: 1, k: 0 }

export interface MarkovState {
  u: V2
  steady: V2 | null
  lambda2: number
  /** Signed deviation of state 1 from its steady value; null when there is no steady state. */
  dev: number | null
}

export function markovState(p: number, q: number, s: number, k: number): MarkovState {
  const u0: V2 = [TOTAL * s, TOTAL * (1 - s)]
  const lambda2 = 1 - p - q
  const sum = p + q
  const steady: V2 | null = sum > 1e-12 ? [(TOTAL * q) / sum, (TOTAL * p) / sum] : null
  if (!steady) return { u: u0, steady: null, lambda2, dev: null }
  const g = Math.pow(lambda2, k)
  const u: V2 = [steady[0] + g * (u0[0] - steady[0]), steady[1] + g * (u0[1] - steady[1])]
  return { u, steady, lambda2, dev: u[0] - steady[0] }
}

/** u_k by repeated multiplication with A = [[1 − p, q], [p, 1 − q]] (used to check the closed form). */
export function markovDirect(p: number, q: number, s: number, k: number): V2 {
  let u: V2 = [TOTAL * s, TOTAL * (1 - s)]
  for (let i = 0; i < k; i++) u = [(1 - p) * u[0] + q * u[1], p * u[0] + (1 - q) * u[1]]
  return u
}

export function markovSeries(p: number, q: number, s: number, upTo: number): V2[] {
  return Array.from({ length: upTo + 1 }, (_, k) => markovState(p, q, s, k).u)
}

/** Ratio of this step's deviation to the previous one; null when the previous distance is below 1e-9 or undefined. */
export function markovRatio(p: number, q: number, s: number, k: number): number | null {
  if (k < 1) return null
  const prev = markovState(p, q, s, k - 1).dev
  const cur = markovState(p, q, s, k).dev
  if (prev === null || cur === null || Math.abs(prev) < 1e-9) return null
  return cur / prev
}

export function markovStatus(p: number, q: number): string | null {
  if (p + q < 1e-9) return 'nobody moves: every split is a steady state'
  if (p > 1 - 1e-9 && q > 1 - 1e-9) return 'the states swap every step: no limit unless the split is (500, 500)'
  if (Math.abs(p + q - 1) < 1e-9) return 'steady state reached after one step'
  return null
}

/* ───────────────────────── f12-4: Fourier partial sums of the square wave ───────────────────────── */

/** S_N(x) = (4/π) Σ_{odd n ≤ N} sin(nx)/n. */
export function squareWavePartialSum(N: number, x: number): number {
  let s = 0
  for (let n = 1; n <= N; n += 2) s += Math.sin(n * x) / n
  return (4 / Math.PI) * s
}

export const SQUARE_WAVE_TERMS = [
  { N: 1, label: '1 term', series: 'lib-c1' as const },
  { N: 5, label: '3 terms', series: 'lib-c2' as const },
  { N: 19, label: '10 terms', series: 'lib-c3' as const },
]

/** f(x) = 1 on (0, π), −1 on (π, 2π), 0 at the jumps. */
export function squareWaveValue(x: number): number {
  const m = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
  if (Math.abs(m) < 1e-12 || Math.abs(m - Math.PI) < 1e-12 || Math.abs(m - 2 * Math.PI) < 1e-12) return 0
  return m < Math.PI ? 1 : -1
}

export function partialSumSamples(N: number, count = 2000): V2[] {
  return Array.from({ length: count }, (_, i) => {
    const x = (2 * Math.PI * i) / (count - 1)
    return [x, squareWavePartialSum(N, x)] as V2
  })
}

/** Maximum of S_N on (0, π) over a fine grid: its value and position. */
export function overshoot(N: number, count = 20001): { x: number; value: number } {
  let best = { x: 0, value: -Infinity }
  for (let i = 1; i < count; i++) {
    const x = (Math.PI * i) / count
    const v = squareWavePartialSum(N, x)
    if (v > best.value) best = { x, value: v }
  }
  return best
}
