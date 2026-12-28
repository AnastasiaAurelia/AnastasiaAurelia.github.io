/** UC07 chapter 1 — pure maths for f1-1 … f1-5, i1-1, i1-2 (formulating linear programs, convexity). */

export type V2 = [number, number]

/* ───────── f1-1: Max's bakery ───────── */

export const MAX_LINE = { a: [2, 3] as V2, b: 60 }
export const MAX_TRIANGLE: V2[] = [
  [0, 0],
  [30, 0],
  [0, 20],
]
/** Score 4x + 5y. */
export const maxScore = (x: number, y: number): number => 4 * x + 5 * y
/** Oven time 2x + 3y (minutes). */
export const maxTime = (x: number, y: number): number => 2 * x + 3 * y
export const MAX_LEVELS = [60, 90, 120] as const

/* ───────── f1-2 / i1-1: David's Tool Corporation ───────── */

export interface DavidConstraint {
  name: string
  /** Coefficients of (K, S) on the left-hand side. */
  a: V2
  limit: number
}

export const DAVID: DavidConstraint[] = [
  { name: 'gathering', a: [2, 3], limit: 100 },
  { name: 'smoothing', a: [1, 2], limit: 60 },
  { name: 'delivery', a: [1, 1], limit: 50 },
  { name: 'kit demand', a: [1, 0], limit: 40 },
  { name: 'shield demand', a: [0, 1], limit: 30 },
]
export const DAVID_POLY: V2[] = [
  [0, 0],
  [40, 0],
  [40, 20 / 3],
  [20, 20],
  [0, 30],
]
export const DAVID_BEST = 160
export const DAVID_K_MAX = 55
export const DAVID_S_MAX = 40
export const DAVID_DEFAULT: V2 = [20, 20]
export const davidProfit = (K: number, S: number): number => 3 * K + 5 * S

export type RowStatus = 'slack' | 'tight' | 'violated'
export interface DavidRow {
  name: string
  used: number
  limit: number
  slack: number
  status: RowStatus
}

const EPS = 1e-9

export function davidRows(K: number, S: number): DavidRow[] {
  return DAVID.map((c) => {
    const used = c.a[0] * K + c.a[1] * S
    const slack = c.limit - used
    const status: RowStatus = slack < -EPS ? 'violated' : Math.abs(slack) <= EPS ? 'tight' : 'slack'
    return { name: c.name, used, limit: c.limit, slack, status }
  })
}

export interface DavidState {
  profit: number
  rows: DavidRow[]
  feasible: boolean
  violated: string[]
  /** Gap to the best known profit; null when infeasible. */
  gap: number | null
}

export function davidState(K: number, S: number): DavidState {
  const rows = davidRows(K, S)
  const violated = rows.filter((r) => r.status === 'violated').map((r) => r.name)
  const profit = davidProfit(K, S)
  const feasible = violated.length === 0 && K >= -EPS && S >= -EPS
  return { profit, rows, feasible, violated, gap: feasible ? DAVID_BEST - profit : null }
}

export function davidStatusText(s: DavidState): string {
  return s.feasible ? 'Feasible' : `Infeasible: violates ${s.violated.join(', ')}`
}

/* ───────── f1-3: shift grid ───────── */

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
export const DEMAND = [17, 13, 15, 19, 14, 16, 11] as const

/** Shift j (1-based start day) covers day t (1-based) when t is one of j, j+1, …, j+4 modulo 7. */
export function shiftCovers(j: number, t: number): boolean {
  for (let k = 0; k < 5; k++) if (((j - 1 + k) % 7) + 1 === t) return true
  return false
}

/** Optimal plan x = (19/3, 5, 1/3, 22/3, 0, 10/3, 0) as numerators over 3. */
export const SHIFT_PLAN_THIRDS = [19, 15, 1, 22, 0, 10, 0] as const
export const SHIFT_PLAN = SHIFT_PLAN_THIRDS.map((v) => v / 3)

/** Coverage on day t (1-based) of a shift plan, in thirds (exact integers). */
export function coverageThirds(t: number, thirds: readonly number[] = SHIFT_PLAN_THIRDS): number {
  let s = 0
  for (let j = 1; j <= 7; j++) if (shiftCovers(j, t)) s += thirds[j - 1]
  return s
}
/** "17", "44/3". */
export function thirdsText(n: number): string {
  return n % 3 === 0 ? String(n / 3) : `${n}/3`
}

/* ───────── f1-4 / i1-2: chords ───────── */

export interface ChordFn {
  id: number
  label: string
  f: (x: number) => number
  lo: number
  hi: number
  x0: number
  y0: number
}

export const CHORD_FNS: ChordFn[] = [
  { id: 1, label: 'x² on [−4, 4]', f: (x) => x * x, lo: -4, hi: 4, x0: 1, y0: 5 },
  { id: 2, label: '|x| on [−4, 4]', f: (x) => Math.abs(x), lo: -4, hi: 4, x0: -3, y0: 2 },
  { id: 3, label: 'x³ on [−3, 3]', f: (x) => x * x * x, lo: -3, hi: 3, x0: -2, y0: 0 },
  { id: 4, label: '√x on [0, 9]', f: (x) => Math.sqrt(Math.max(0, x)), lo: 0, hi: 9, x0: 1, y0: 9 },
  { id: 5, label: 'max{x, 2x − 3, 5 − x} on [0, 6]', f: (x) => Math.max(x, 2 * x - 3, 5 - x), lo: 0, hi: 6, x0: 1, y0: 5 },
]
export const CHORD_LAMBDA_DEFAULT = 0.5

export interface ChordResult {
  w: number
  fw: number
  chord: number
  holds: boolean
  coincide: boolean
}

export function chordTest(fn: ChordFn, x: number, y: number, lambda: number): ChordResult {
  const w = lambda * x + (1 - lambda) * y
  const fw = fn.f(w)
  const chord = lambda * fn.f(x) + (1 - lambda) * fn.f(y)
  return { w, fw, chord, holds: fw <= chord + EPS, coincide: Math.abs(x - y) < EPS }
}

/** Static panels of f1-4: [function, domain, chord ends]. */
export const F14_MAX3 = (x: number): number => Math.max(x, 2 * x - 3, 5 - x)

/* ───────── f1-5: diet spreadsheet ───────── */

export const DIET_NAMES = ['Rice bowl', 'Lentil soup', 'Orange', 'Yogurt'] as const
export const DIET_TRIAL = [2, 1, 1, 1] as const
export const DIET_COST = [90, 120, 40, 70] as const
export const DIET_NUTRIENTS: { name: string; per: readonly number[]; need: number }[] = [
  { name: 'Calories', per: [350, 230, 60, 150], need: 600 },
  { name: 'Protein', per: [7, 18, 1, 9], need: 30 },
  { name: 'Fibre', per: [2, 8, 3, 0], need: 15 },
  { name: 'Iron', per: [1, 6, 0, 0], need: 8 },
]
export const sumProduct = (a: readonly number[], b: readonly number[]): number => a.reduce((s, v, i) => s + v * b[i], 0)
export const dietCost = (x: readonly number[] = DIET_TRIAL): number => sumProduct(x, DIET_COST)
export const dietTotals = (x: readonly number[] = DIET_TRIAL): number[] => DIET_NUTRIENTS.map((n) => sumProduct(x, n.per))
