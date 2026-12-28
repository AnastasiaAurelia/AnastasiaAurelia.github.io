/**
 * UC02 chapter 9 — pure mathematics for f9-1 … f9-4, i9-1 (three-state chain explorer) and i9-2 (Erlang-B).
 * No React: every number is unit-tested against the chapter's check values.
 */
import { logFact } from './math-ch08'

export type Mat = number[][]

export const vecMat = (v: number[], P: Mat): number[] => P[0].map((_, j) => v.reduce((s, vi, i) => s + vi * P[i][j], 0))
export const matMul = (A: Mat, B: Mat): Mat => A.map((row) => B[0].map((_, j) => row.reduce((s, a, k) => s + a * B[k][j], 0)))
export const identity = (n: number): Mat => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)))
export function matPow(P: Mat, n: number): Mat {
  let R = identity(P.length)
  for (let i = 0; i < n; i++) R = matMul(R, P)
  return R
}

/** Gaussian elimination with partial pivoting on an augmented matrix; returns pivot columns and the reduced rows. */
function eliminate(M: number[][], cols: number, tol = 1e-10): { pivots: number[]; M: number[][] } {
  const A = M.map((r) => r.slice())
  const pivots: number[] = []
  let row = 0
  for (let c = 0; c < cols && row < A.length; c++) {
    let best = row
    for (let r = row + 1; r < A.length; r++) if (Math.abs(A[r][c]) > Math.abs(A[best][c])) best = r
    if (Math.abs(A[best][c]) < tol) continue
    ;[A[row], A[best]] = [A[best], A[row]]
    const d = A[row][c]
    A[row] = A[row].map((v) => v / d)
    for (let r = 0; r < A.length; r++) {
      if (r === row) continue
      const f = A[r][c]
      if (f !== 0) A[r] = A[r].map((v, j) => v - f * A[row][j])
    }
    pivots.push(c)
    row++
  }
  return { pivots, M: A }
}

/** Solve the square system A x = b; null when singular. */
export function solveLinear(A: Mat, b: number[]): number[] | null {
  const n = A.length
  const { pivots, M } = eliminate(A.map((r, i) => [...r, b[i]]), n)
  if (pivots.length < n) return null
  return M.map((r) => r[n])
}

/* ───────────── f9-1: n-step probabilities ───────────── */

export const F91_P: Mat = [[0.6, 0.4], [0.1, 0.9]]
export const r11 = (n: number) => 0.2 + 0.8 * 0.5 ** n
export const r21 = (n: number) => 0.2 - 0.2 * 0.5 ** n
/** Periodic class {6, 7, 8}: states ordered (6, 7, 8). */
export const F91_PER: Mat = [[0, 1, 0], [0.5, 0, 0.5], [0, 1, 0]]
export const r77 = (n: number) => (n % 2 === 0 ? 1 : 0)
export const r76 = (n: number) => (n % 2 === 1 ? 0.5 : 0)

/* ───────────── f9-2: the eight-state chain ───────────── */

export const F92_EDGES: { from: number; to: number; p: number }[] = [
  { from: 1, to: 1, p: 0.3 },
  { from: 1, to: 2, p: 0.7 },
  { from: 2, to: 1, p: 0.5 },
  { from: 2, to: 3, p: 0.3 },
  { from: 2, to: 6, p: 0.2 },
  { from: 3, to: 4, p: 1 },
  { from: 4, to: 3, p: 0.6 },
  { from: 4, to: 5, p: 0.4 },
  { from: 5, to: 3, p: 1 },
  { from: 6, to: 7, p: 1 },
  { from: 7, to: 6, p: 0.5 },
  { from: 7, to: 8, p: 0.5 },
  { from: 8, to: 7, p: 1 },
]
export const F92_NODES: Record<number, [number, number]> = {
  1: [1, 3],
  2: [3, 3],
  3: [5.5, 4.8],
  4: [7.5, 4.8],
  5: [6.5, 3.6],
  6: [5.5, 1.4],
  7: [7.5, 1.4],
  8: [9.3, 1.4],
}
export const f92Matrix = (): Mat => {
  const P = Array.from({ length: 8 }, () => new Array<number>(8).fill(0))
  for (const e of F92_EDGES) P[e.from - 1][e.to - 1] = e.p
  return P
}

/* ───────────── f9-3: the deuce game ───────────── */

export type DeuceState = 'L' | 'B' | 'D' | 'A' | 'W'
export const DEUCE_ORDER: DeuceState[] = ['L', 'B', 'D', 'A', 'W']

export interface AbsorbingSolution {
  /** Probability of ending in the target absorbing state. */
  a: Record<DeuceState, number>
  /** Expected number of further steps. */
  mu: Record<DeuceState, number>
}

/** First-step analysis for the deuce game with point-winning probability p. */
export function deuceSolution(p = 0.6): AbsorbingSolution {
  const q = 1 - p
  // transient order: B, D, A. Unknowns x = (x_B, x_D, x_A).
  // a: a_B = p a_D ; a_D = p a_A + q a_B ; a_A = p + q a_D
  const Aa: Mat = [[1, -p, 0], [-q, 1, -p], [0, -q, 1]]
  const a = solveLinear(Aa, [0, 0, p]) as number[]
  // mu: mu_B = 1 + p mu_D ; mu_D = 1 + p mu_A + q mu_B ; mu_A = 1 + q mu_D
  const m = solveLinear(Aa, [1, 1, 1]) as number[]
  return {
    a: { L: 0, B: a[0], D: a[1], A: a[2], W: 1 },
    mu: { L: 0, B: m[0], D: m[1], A: m[2], W: 0 },
  }
}

/* ───────────── f9-4: birth–death steady state ───────────── */

export function birthDeathPi(rho: number, m = 10): number[] {
  const w = Array.from({ length: m + 1 }, (_, i) => rho ** i)
  const s = w.reduce((a, b) => a + b, 0)
  return w.map((v) => v / s)
}

/* ───────────── i9-1: three-state chain ───────────── */

/** Off-diagonal order: p12, p13, p21, p23, p31, p32. */
export type Off6 = [number, number, number, number, number, number]
export type Dist3 = [number, number, number]

export interface Preset {
  id: 'weather' | 'periodic' | 'two' | 'slow'
  label: string
  off: Off6
}
export const PRESETS: Preset[] = [
  { id: 'weather', label: 'weather', off: [0.25, 0.25, 0.5, 0.5, 0.25, 0.25] },
  { id: 'periodic', label: 'periodic', off: [1, 0, 0.5, 0.5, 0, 1] },
  { id: 'two', label: 'two recurrent classes', off: [0, 0, 0.2, 0.2, 0, 0] },
  { id: 'slow', label: 'slow mixing', off: [0.01, 0, 0.005, 0.005, 0, 0.01] },
]

/** Row i of the off-diagonal sum exceeds 1 (strictly, with float tolerance). */
export const rowExceeds = (off: Off6): [boolean, boolean, boolean] => [off[0] + off[1] > 1 + 1e-9, off[2] + off[3] > 1 + 1e-9, off[4] + off[5] > 1 + 1e-9]
export const offValid = (off: Off6) => !rowExceeds(off).some(Boolean)

/** Transition matrix from the six off-diagonal entries; the diagonal is 1 − (row off-diagonal sum). */
export function buildP(off: Off6): Mat {
  const d = (a: number, b: number) => Math.max(0, Number((1 - a - b).toFixed(12)))
  return [
    [d(off[0], off[1]), off[0], off[1]],
    [off[2], d(off[2], off[3]), off[3]],
    [off[4], off[5], d(off[4], off[5])],
  ]
}

export function distSeries(P: Mat, pi0: number[], nMax: number): number[][] {
  const out = [pi0.slice()]
  for (let n = 1; n <= nMax; n++) out.push(vecMat(out[n - 1], P))
  return out
}

export interface Steady {
  unique: boolean
  pi: number[] | null
  rank: number
}
/** Solve π = πP, Σπ = 1; unique iff rank [Pᵀ − I; 1 1 1] = 3. */
export function steadyState(P: Mat): Steady {
  const n = P.length
  const rows: number[][] = []
  for (let j = 0; j < n; j++) rows.push([...P.map((r, i) => r[j] - (i === j ? 1 : 0)), 0])
  rows.push([...new Array<number>(n).fill(1), 1])
  const { pivots, M } = eliminate(rows, n)
  if (pivots.length < n) return { unique: false, pi: null, rank: pivots.length }
  return { unique: true, pi: M.slice(0, n).map((r) => r[n]), rank: pivots.length }
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))

export interface Classification {
  /** Recurrent classes (1-based states, sorted). */
  classes: number[][]
  transient: number[]
  /** Period of each class. */
  periods: number[]
}

export function classify(P: Mat): Classification {
  const n = P.length
  const reach = P.map((row, i) => row.map((p, j) => i === j || p > 1e-12))
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (reach[i][k] && reach[k][j]) reach[i][j] = true
  const recurrent = Array.from({ length: n }, (_, i) => reach[i].every((r, j) => !r || reach[j][i]))
  const seen = new Set<number>()
  const classes: number[][] = []
  for (let i = 0; i < n; i++) {
    if (!recurrent[i] || seen.has(i)) continue
    const cls = [...Array(n).keys()].filter((j) => reach[i][j])
    cls.forEach((j) => seen.add(j))
    classes.push(cls.map((j) => j + 1))
  }
  const powers: Mat[] = []
  let R = identity(n)
  for (let k = 1; k <= 9; k++) {
    R = matMul(R, P)
    powers.push(R)
  }
  const periods = classes.map((cls) => {
    let g = 0
    powers.forEach((M, idx) => {
      if (cls.some((s) => M[s - 1][s - 1] > 1e-12)) g = gcd(g, idx + 1)
    })
    return g === 0 ? 1 : g
  })
  return { classes, transient: [...Array(n).keys()].filter((i) => !recurrent[i]).map((i) => i + 1), periods }
}

const setText = (s: number[]) => `{${s.join(', ')}}`
const joinAnd = (xs: string[]) => (xs.length <= 2 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)

export function classificationText(c: Classification): string {
  const count = c.classes.length
  const cls = count === 1 ? `one recurrent class ${setText(c.classes[0])}` : `${count} recurrent classes ${joinAnd(c.classes.map(setText))}`
  const per = c.periods.every((d) => d === 1)
    ? 'aperiodic'
    : count === 1
      ? `period ${c.periods[0]}`
      : `periods ${joinAnd(c.periods.map(String))}`
  const tr = c.transient.length === 0 ? 'no transient states' : `transient ${c.transient.length === 1 ? 'state' : 'states'} ${c.transient.join(', ')}`
  return `${cls}, ${per}; ${tr}`
}

export type ChainKind = 'converges' | 'periodic' | 'multiple'

export interface ChainAnalysis {
  kind: ChainKind
  steady: Steady
  cls: Classification
  text: string
}
export function analyse(P: Mat): ChainAnalysis {
  const cls = classify(P)
  const steady = steadyState(P)
  const kind: ChainKind = cls.classes.length >= 2 || !steady.unique ? 'multiple' : cls.periods[0] > 1 ? 'periodic' : 'converges'
  return { kind, steady, cls, text: classificationText(cls) }
}

/** e_n = max_j |π_n(j) − π(j)|. */
export const maxError = (pn: number[], pi: number[]) => Math.max(...pn.map((v, j) => Math.abs(v - pi[j])))

/** Normalise a custom initial distribution; null when it sums to 0 (or has a non-finite/negative entry). */
export function normaliseDist(c: number[]): Dist3 | null {
  if (c.some((v) => !Number.isFinite(v) || v < 0)) return null
  const s = c.reduce((a, b) => a + b, 0)
  if (!(s > 1e-12)) return null
  return c.map((v) => v / s) as Dist3
}

/* ───────────── i9-2: Erlang-B ───────────── */

/** Blocking probabilities E_0 … E_B by the stable recursion E_k = a E_{k−1} / (k + a E_{k−1}). */
export function erlangBSeries(a: number, B: number): number[] {
  const E = [1]
  for (let k = 1; k <= B; k++) E.push((a * E[k - 1]) / (k + a * E[k - 1]))
  return E
}
export const erlangB = (a: number, B: number) => erlangBSeries(a, B)[B]

/** Truncated Poisson steady state π_i, i = 0..B (log space, no overflow). */
export function erlangPmf(a: number, B: number): number[] {
  const lw = Array.from({ length: B + 1 }, (_, i) => i * Math.log(a) - logFact(i))
  const mx = Math.max(...lw)
  const w = lw.map((v) => Math.exp(v - mx))
  const s = w.reduce((x, y) => x + y, 0)
  return w.map((v) => v / s)
}

/** Untruncated Poisson(a) PMF at i, in log space. */
export const poissonLog = (a: number, i: number) => Math.exp(-a + i * Math.log(a) - logFact(i))

/** Least B in 1..400 with E_B ≤ target, with its blocking; null when more than 400 lines are needed. */
export function smallestB(a: number, target: number, maxB = 400): { B: number; blocking: number } | null {
  let E = 1
  for (let k = 1; k <= maxB; k++) {
    E = (a * E) / (k + a * E)
    if (E <= target + 1e-15) return { B: k, blocking: E }
  }
  return null
}

export interface ErlangResult {
  a: number
  blocking: number
  meanBusy: number
  admitted: number
  pmf: number[]
  /** Poisson overlay for i = 0..overlayMax. */
  poisson: number[]
  need: { B: number; blocking: number } | null
  /** smallest B − a, and in units of √a. */
  margin: { lines: number; inSqrtA: number } | null
  /** B < a. */
  heavy: boolean
}
export function erlangCompute(lambda: number, duration: number, B: number, targetPct: number): ErlangResult {
  const a = lambda * duration
  const lines = Math.max(1, Math.round(B))
  const blocking = erlangB(a, lines)
  const overlayMax = Math.max(lines, Math.ceil(a + 4 * Math.sqrt(a)))
  const need = smallestB(a, targetPct / 100)
  return {
    a,
    blocking,
    meanBusy: a * (1 - blocking),
    admitted: 1 - blocking,
    pmf: erlangPmf(a, lines),
    poisson: Array.from({ length: overlayMax + 1 }, (_, i) => poissonLog(a, i)),
    need,
    margin: need ? { lines: need.B - a, inSqrtA: (need.B - a) / Math.sqrt(a) } : null,
    heavy: lines < a,
  }
}
