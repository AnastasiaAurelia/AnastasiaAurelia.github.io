/** UC07 chapter 5 — zero-sum games: saddle points, mixed strategies for the running 3×3 game, any 2×2 game. */

export type Matrix = number[][]

/** Tutorial game (saddle point at row 2, column 3) and the running game (no saddle point). */
export const TUTORIAL_GAME: Matrix = [[-1, -2, -1], [2, 2, 1], [-1, -1, 0]]
export const RUNNING_GAME: Matrix = [[-2, 1, 2], [2, -1, 0], [1, 0, -2]]

export const rowFloors = (m: Matrix): number[] => m.map((r) => Math.min(...r))
export const colCeilings = (m: Matrix): number[] => m[0].map((_, j) => Math.max(...m.map((r) => r[j])))

export interface Saddle {
  row: number
  col: number
  value: number
}

export interface PureAnalysis {
  floors: number[]
  ceilings: number[]
  maximin: number
  minimax: number
  /** index of the first row attaining the largest floor / first column attaining the smallest ceiling (0-based) */
  bestRows: number[]
  bestCols: number[]
  /** all saddle points (entries that are smallest in their row and largest in their column), 0-based */
  saddles: Saddle[]
  hasSaddle: boolean
}

const EPS = 1e-9

export function pureAnalysis(m: Matrix): PureAnalysis {
  const floors = rowFloors(m)
  const ceilings = colCeilings(m)
  const maximin = Math.max(...floors)
  const minimax = Math.min(...ceilings)
  const saddles: Saddle[] = []
  m.forEach((row, i) =>
    row.forEach((v, j) => {
      if (Math.abs(v - floors[i]) < EPS && Math.abs(v - ceilings[j]) < EPS) saddles.push({ row: i, col: j, value: v })
    }),
  )
  return {
    floors,
    ceilings,
    maximin,
    minimax,
    bestRows: floors.map((f, i) => (Math.abs(f - maximin) < EPS ? i : -1)).filter((i) => i >= 0),
    bestCols: ceilings.map((c, j) => (Math.abs(c - minimax) < EPS ? j : -1)).filter((j) => j >= 0),
    saddles,
    hasSaddle: Math.abs(maximin - minimax) < EPS,
  }
}

/* ───────────────────────── i5-1: mixing three rows ───────────────────────── */

export const X_STAR: [number, number] = [7 / 18, 5 / 18]
export const V_STAR = 1 / 9
export const MIX_DEFAULT = 0.3333

/** Expected payoff against each pure column when the row player mixes x = (x1, x2, 1 − x1 − x2). */
export function columnPayoffs(x1: number, x2: number, m: Matrix = RUNNING_GAME): number[] {
  const x3 = 1 - x1 - x2
  return [0, 1, 2].map((j) => x1 * m[0][j] + x2 * m[1][j] + x3 * m[2][j])
}

export const guarantee = (x1: number, x2: number, m: Matrix = RUNNING_GAME): number => Math.min(...columnPayoffs(x1, x2, m))

/** True when (x1, x2) is a vertex of the strategy triangle: one probability is 1 (a pure strategy). */
export const isPureMix = (x1: number, x2: number): boolean => {
  const x3 = 1 - x1 - x2
  return [x1, x2, x3].some((v) => Math.abs(v - 1) < 1e-9)
}

/**
 * Keeps x1 + x2 ≤ 1: the coordinate that was NOT just changed is reduced. Returns the new pair and whether it was cut.
 */
export function linkMix(x1: number, x2: number, changed: 'x1' | 'x2'): { x1: number; x2: number; cut: boolean } {
  if (x1 + x2 <= 1 + 1e-9) return { x1, x2, cut: false }
  return changed === 'x1' ? { x1, x2: Number((1 - x1).toFixed(10)), cut: true } : { x1: Number((1 - x2).toFixed(10)), x2, cut: true }
}

/** Nearest point of the strategy triangle to (p, q) (used by the draggable dot): clamp, then project onto x1 + x2 = 1 if needed. */
export function projectToTriangle(p: number, q: number): [number, number] {
  let a = Math.min(1, Math.max(0, p))
  let b = Math.min(1, Math.max(0, q))
  if (a + b > 1) {
    const s = (a + b - 1) / 2
    a -= s
    b -= s
    if (a < 0) {
      b += a
      a = 0
    }
    if (b < 0) {
      a += b
      b = 0
    }
  }
  return [Number(a.toFixed(6)), Number(b.toFixed(6))]
}

/* ───────────────────────── f5-2 / i5-2: 2×2 games ───────────────────────── */

export const LIBRARY_GAME: Matrix = [[3, -2], [-2, 1]]

export interface Game22 {
  a: number
  b: number
  c: number
  d: number
}

export const GAME22_DEFAULT: Game22 = { a: 3, b: -2, c: -2, d: 1 }
export const gameMatrix = ({ a, b, c, d }: Game22): Matrix => [[a, b], [c, d]]

/** Row player plays row 1 with probability p: payoff against column 1 and column 2. */
export const L1 = ({ a, c }: Game22, p: number): number => a * p + c * (1 - p)
export const L2 = ({ b, d }: Game22, p: number): number => b * p + d * (1 - p)
export const gOf = (g: Game22, p: number): number => Math.min(L1(g, p), L2(g, p))
/** Column player plays column 1 with probability q: payoff to R when R plays row 1 and row 2. */
export const M1 = ({ a, b }: Game22, q: number): number => a * q + b * (1 - q)
export const M2 = ({ c, d }: Game22, q: number): number => c * q + d * (1 - q)
export const hOf = (g: Game22, q: number): number => Math.max(M1(g, q), M2(g, q))

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** n/d in lowest terms for integer n, d (d ≠ 0); "3/8", "-1/8" (ASCII minus, converted by callers), "2" for whole values. */
export function fraction(n: number, d: number): string {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return ''
  const g = gcd(n, d) || 1
  let nn = n / g
  let dd = d / g
  if (dd < 0) {
    nn = -nn
    dd = -dd
  }
  return dd === 1 ? String(nn) : `${nn}/${dd}`
}

export interface Analysis22 {
  pure: PureAnalysis
  D: number
  /** crossing p*, q*, value v (only meaningful when `mixed`), else null */
  mixed: { p: number; q: number; v: number; pFr: string; qFr: string; vFr: string } | null
  /** the set of maximisers of g over [0, 1] */
  optP: { lo: number; hi: number }
  value: number
  /** the best p the "Snap to optimum" button uses */
  bestP: number
  /** the set of minimisers of h over [0, 1] for the column player */
  optQ: { lo: number; hi: number }
  /** parallel lines (D = 0) */
  parallel: boolean
}

/** Optimal set of a piecewise-linear concave/convex function defined by two lines on [0, 1]. */
function optimalInterval(f: (t: number) => number, cross: number | null, maximise: boolean): { lo: number; hi: number; value: number } {
  const pts = [0, ...(cross !== null && cross > EPS && cross < 1 - EPS ? [cross] : []), 1]
  const vals = pts.map(f)
  const best = maximise ? Math.max(...vals) : Math.min(...vals)
  const idx = pts.filter((_, i) => Math.abs(vals[i] - best) < 1e-9)
  // f is linear between consecutive breakpoints, so adjacent optimal breakpoints bound an optimal interval
  return { lo: Math.min(...idx), hi: Math.max(...idx), value: best }
}

export function analyse22(g: Game22): Analysis22 {
  const { a, b, c, d } = g
  const pure = pureAnalysis(gameMatrix(g))
  const D = a + d - b - c
  const parallel = Math.abs(D) < 1e-12
  // lines L1, L2 cross where (a − b − c + d) p = d − c, i.e. p = (d − c)/D (for D ≠ 0)
  const cross = parallel ? null : (d - c) / D
  const opt = optimalInterval((p) => gOf(g, p), cross, true)
  const qCross = parallel ? null : (d - b) / D
  const optq = optimalInterval((q) => hOf(g, q), qCross, false)
  let mixed: Analysis22['mixed'] = null
  if (!pure.hasSaddle && !parallel) {
    const ints = [a, b, c, d].every(Number.isInteger)
    mixed = {
      p: (d - c) / D,
      q: (d - b) / D,
      v: (a * d - b * c) / D,
      pFr: ints ? fraction(d - c, D) : '',
      qFr: ints ? fraction(d - b, D) : '',
      vFr: ints ? fraction(a * d - b * c, D) : '',
    }
  }
  return { pure, D, mixed, optP: { lo: opt.lo, hi: opt.hi }, value: opt.value, bestP: opt.lo, optQ: { lo: optq.lo, hi: optq.hi }, parallel }
}

/** Plot range of i5-2: min(entries) − 1 to max(entries) + 1. */
export const yRange22 = ({ a, b, c, d }: Game22): [number, number] => [Math.min(a, b, c, d) - 1, Math.max(a, b, c, d) + 1]

/* ───────────────────────── f5-3: two applications ───────────────────────── */

/** Baseball (probability of scoring against Ortiz preparing for the curveball with probability p). */
export const BASEBALL = {
  insideFast: (p: number) => 0.5 - 0.2 * p,
  outsideFast: (p: number) => 0.2 + 0.1 * p,
  insideCurve: (p: number) => 0.3 + 0.1 * p,
}
export const baseballEnvelope = (p: number): number => Math.min(BASEBALL.insideFast(p), BASEBALL.outsideFast(p), BASEBALL.insideCurve(p))

/** Bluffing: payoff against an opponent who accepts / declines doubles, as the doubling probability y varies. */
export const BLUFF = { accept: (y: number) => 50 * (1 - y), decline: (y: number) => 100 * y }
export const bluffEnvelope = (y: number): number => Math.min(BLUFF.accept(y), BLUFF.decline(y))
