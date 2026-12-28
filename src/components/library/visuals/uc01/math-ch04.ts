/**
 * UC01 chapter 4 — pure mathematics for i4-1 (subspace tester) and the fixed numbers behind
 * f4-1 … f4-4. No React here so every number can be unit-tested against ch04_verify.py.
 */
import type { V2 } from '../../geometry'

export type { V2 }

export const TOL = 1e-6
/** Half-width of the i4-1 plane window (x and y in [−6, 6]). */
export const WINDOW = 6

export type SetId = 1 | 2 | 3 | 4 | 5 | 6 | 7

export interface SetParams {
  m: number
  k: number
}

export interface SetDef {
  id: SetId
  label: string
  /** Which parameter sliders the set shows. */
  params: ('m' | 'k')[]
  defaults: { u: V2; v: V2; c: number; d: number; m: number; k: number }
}

export const SETS: SetDef[] = [
  { id: 1, label: 'Line through 0: y = m·x', params: ['m'], defaults: { u: [2, 1], v: [-1, -0.5], c: 1, d: 1, m: 0.5, k: 0 } },
  { id: 2, label: 'Line y = m·x + k', params: ['m', 'k'], defaults: { u: [0, 1], v: [2, 2], c: 1, d: 1, m: 0.5, k: 1 } },
  { id: 3, label: 'First quadrant', params: [], defaults: { u: [2, 1], v: [1, 2], c: -1, d: 0, m: 0.5, k: 0 } },
  { id: 4, label: 'The two axes', params: [], defaults: { u: [2, 0], v: [0, 1.5], c: 1, d: 1, m: 0.5, k: 0 } },
  { id: 5, label: 'Disc x² + y² ≤ 4', params: [], defaults: { u: [1.5, 0], v: [0, 1.5], c: 1, d: 1, m: 0.5, k: 0 } },
  { id: 6, label: 'Only the origin {0}', params: [], defaults: { u: [0, 0], v: [0, 0], c: 1, d: 1, m: 0.5, k: 0 } },
  { id: 7, label: 'The whole plane R²', params: [], defaults: { u: [2, 1], v: [-1, 3], c: 1, d: 1, m: 0.5, k: 0 } },
]

export const setDef = (id: SetId): SetDef => SETS[id - 1]

/** Is p a member of set `id`? (spec membership tests with tol = 1e−6). */
export function inSet(id: SetId, p: V2, { m, k }: SetParams): boolean {
  const [x, y] = p
  switch (id) {
    case 1:
      return Math.abs(y - m * x) / Math.sqrt(1 + m * m) < TOL
    case 2:
      return Math.abs(y - m * x - k) / Math.sqrt(1 + m * m) < TOL
    case 3:
      return x >= -TOL && y >= -TOL
    case 4:
      return Math.abs(x) < TOL || Math.abs(y) < TOL
    case 5:
      return x * x + y * y <= 4 + TOL
    case 6:
      return Math.abs(x) < TOL && Math.abs(y) < TOL
    case 7:
      return true
  }
}

/** Nearest point of set `id` to p (spec formulas; denominators are 1 + m² ≥ 1 or |p| > 2). */
export function nearest(id: SetId, p: V2, { m, k }: SetParams): V2 {
  const [p1, p2] = p
  switch (id) {
    case 1: {
      const t = (p1 + m * p2) / (1 + m * m)
      return [t, m * t]
    }
    case 2: {
      const t = (p1 + m * (p2 - k)) / (1 + m * m)
      return [t, m * t + k]
    }
    case 3:
      return [Math.max(p1, 0), Math.max(p2, 0)]
    case 4:
      return Math.abs(p1) <= Math.abs(p2) ? [0, p2] : [p1, 0]
    case 5: {
      const n = Math.hypot(p1, p2)
      return n <= 2 ? [p1, p2] : [(2 * p1) / n, (2 * p2) / n]
    }
    case 6:
      return [0, 0]
    case 7:
      return [p1, p2]
  }
}

/** Is the selected set a subspace? (set 2 exactly when k = 0). */
export const isSubspace = (id: SetId, k: number): boolean => id === 1 || id === 6 || id === 7 || (id === 2 && Math.abs(k) < 1e-12)

export const fixZero = (v: number): number => (Object.is(v, -0) || Math.abs(v) < 1e-12 ? 0 : v)

/** Clean a computed value to avoid −0 and floating dust (6 decimals). */
const clean = (v: number): number => fixZero(Number(v.toFixed(9)))

export const combineUV = (c: number, u: V2, d: number, v: V2): V2 => [clean(c * u[0] + d * v[0]), clean(c * u[1] + d * v[1])]

export type Verdict = 'counterexample' | 'stays' | 'choose-members'

export interface SubspaceResult {
  r: V2
  uIn: boolean
  vIn: boolean
  rIn: boolean
  zeroIn: boolean
  verdict: Verdict
  verdictText: string
  fact: string
  outsideView: boolean
  subspace: boolean
}

export function factLine(id: SetId, k: number): string {
  switch (id) {
    case 1:
      return 'Line through the origin: a subspace (every combination stays on it).'
    case 2:
      return isSubspace(2, k) ? 'Line through the origin: a subspace (every combination stays on it).' : 'Line that misses the origin: not a subspace (0 is not on it).'
    case 3:
      return 'Closed under addition but not under negative multiples: not a subspace.'
    case 4:
      return 'Closed under multiples but not under addition: not a subspace.'
    case 5:
      return 'Bounded: large multiples escape, not a subspace.'
    case 6:
      return 'The zero subspace.'
    case 7:
      return 'The whole plane: a subspace.'
  }
}

export function testClosure(id: SetId, params: SetParams, u: V2, v: V2, c: number, d: number): SubspaceResult {
  const r = combineUV(c, u, d, v)
  const uIn = inSet(id, u, params)
  const vIn = inSet(id, v, params)
  const rIn = inSet(id, r, params)
  let verdict: Verdict
  let verdictText: string
  if (!uIn || !vIn) {
    verdict = 'choose-members'
    verdictText = 'Choose u and v inside S to test closure.'
  } else if (!rIn) {
    verdict = 'counterexample'
    verdictText = 'Counterexample: u and v are in S, but cu + dv is not. S is not a subspace.'
  } else {
    verdict = 'stays'
    verdictText = 'This combination stays in S.'
  }
  return {
    r,
    uIn,
    vIn,
    rIn,
    zeroIn: inSet(id, [0, 0], params),
    verdict,
    verdictText,
    fact: factLine(id, params.k),
    outsideView: Math.abs(r[0]) > WINDOW + 1e-9 || Math.abs(r[1]) > WINDOW + 1e-9,
    subspace: isSubspace(id, params.k),
  }
}

/** Clip the ray 0 → r to the square window [−W, W]² (arrow drawn up to the window edge). */
export function clipToWindow(r: V2, w = WINDOW): V2 {
  const m = Math.max(Math.abs(r[0]), Math.abs(r[1]))
  return m <= w ? r : [(r[0] * w) / m, (r[1] * w) / m]
}

/* ───────────────────────── f4-2: second differences ───────────────────────── */

export const secondDiffs = (b: number[]): [number, number] => [b[0] - 2 * b[1] + b[2], b[1] - 2 * b[2] + b[3]]
export const F42_B_IN = [1, 3, 5, 7]
export const F42_B_OUT = [1, 2, 4, 8]
export const F42_A_COLS = [[1, 1, 1, 1], [0, 1, 2, 3], [1, 2, 3, 4]]
/** Solutions of A x = (1, 3, 5, 7): x = (1 − c, 2 − c, c). */
export const f42Solution = (c: number): number[] => [1 - c, 2 - c, c]
export const f42Apply = (x: number[]): number[] => [0, 1, 2, 3].map((t) => x[0] * 1 + x[1] * t + x[2] * (t + 1))

/* ───────────────────────── f4-3: A = [[1, 2], [2, 4]] ───────────────────────── */

export const F43_A = [[1, 2], [2, 4]]
export const matVec = (A: number[][], x: number[]): number[] => A.map((row) => row.reduce((s, a, j) => s + a * x[j], 0))
export const F43_P: V2 = [4, 0]
export const F43_Q: V2 = [0, 2]
export const F43_SUM: V2 = [F43_P[0] + F43_Q[0], F43_P[1] + F43_Q[1]]
export const F43_B: V2 = [4, 8]
export const F43_B_OFF: V2 = [4, 7]
export const F43_VERTICAL_GAP = 1
export const F43_PERP_GAP = 1 / Math.sqrt(5)

/* ───────────────────────── f4-4: two lines through the origin ───────────────────────── */

export const F44_U: V2 = [2, 1]
export const F44_W: V2 = [-1, 1]
export const F44_SUM: V2 = [F44_U[0] + F44_W[0], F44_U[1] + F44_W[1]]
export const F44_B: V2 = [3, 3]
/** Solve s·u + t·w = b (u, w independent). */
export function solveCoords(u: V2, w: V2, b: V2): [number, number] {
  const D = u[0] * w[1] - u[1] * w[0]
  return [(b[0] * w[1] - b[1] * w[0]) / D, (u[0] * b[1] - u[1] * b[0]) / D]
}
/** y = x/2 at x = 1 → 0.5; y = −x at x = 1 → −1. */
export const onLine = (p: V2, d: V2, tol = 1e-9): boolean => Math.abs(p[0] * d[1] - p[1] * d[0]) < tol
