/**
 * Pure maths for UC12 chapter 3 (f3-1 … f3-4, i3-1, i3-2): quasi-linear sum of utilities, the Cobb–Douglas
 * utility possibility frontier, Edgeworth's box, and Fisher's two-date economy with trees and inflation.
 * Checked against the chapter's Python verification in ../__tests__/uc12-ch03-math.test.ts.
 */

type Pt = [number, number]

/* ───────────── f3-1: quasi-linear economy ───────────── */

export const F31 = { totalX: 84, price: 23, eqXA: 77 }
export const muA = (xa: number): number => 100 - xa
export const muB = (xa: number): number => xa - 54 // 30 − x^B with x^B = 84 − x^A
export const sumUtility = (xa: number): number => 4992 + 154 * xa - xa * xa

/* ───────────── Cobb–Douglas box economy (f3-2, f3-3, i3-1) ───────────── */

/** A: W = ¾ ln x + ¼ ln y; B: W = ⅔ ln x + ⅓ ln y; totals (3, 3); endowments eA = (2, 1), eB = (1, 2). */
export const BOX = { total: 3, eA: [2, 1] as Pt, eB: [1, 2] as Pt, pEq: 2.5, Q: [1.8, 1.5] as Pt }

export const WA = (x: number, y: number): number => 0.75 * Math.log(x) + 0.25 * Math.log(y)
export const WB = (x: number, y: number): number => (2 / 3) * Math.log(x) + (1 / 3) * Math.log(y)

/** Utilities of the two agents at box point (x, y) (A's bundle; B holds (3 − x, 3 − y)). */
export const utilitiesAt = (x: number, y: number): [number, number] => [WA(x, y), WB(3 - x, 3 - y)]

export const U_ENDOWMENT: Pt = utilitiesAt(2, 1)
export const U_EQUILIBRIUM: Pt = utilitiesAt(1.8, 1.5)

/** Contract curve y = 6x/(9 − x). */
export const contractY = (x: number): number => (6 * x) / (9 - x)

/** Point on the utility possibility frontier for the contract-curve abscissa x. */
export const frontierPoint = (x: number): Pt => utilitiesAt(x, contractY(x))

export const FRONTIER_RANGE: [number, number] = [0.58, 2.52]
export const frontierCurve = (n = 300): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => frontierPoint(FRONTIER_RANGE[0] + ((FRONTIER_RANGE[1] - FRONTIER_RANGE[0]) * i) / n))

/** Point that maximises W^A + W^B along the contract curve: A gets (27/17, 9/7). */
export const MAX_SUM_X = 27 / 17
export const MAX_SUM_POINT: Pt = [MAX_SUM_X, contractY(MAX_SUM_X)]
export const U_MAX_SUM: Pt = frontierPoint(MAX_SUM_X)

function bisect(f: (x: number) => number, lo: number, hi: number): number {
  let a = lo
  let b = hi
  let fa = f(a)
  for (let i = 0; i < 80; i++) {
    const m = (a + b) / 2
    const fm = f(m)
    if (fa * fm <= 0) b = m
    else {
      a = m
      fa = fm
    }
  }
  return (a + b) / 2
}

/**
 * Region of the utility plane that dominates the endowment E and lies on or below the frontier: bounded by the
 * vertical line W^A = E_A, the horizontal line W^B = E_B and the frontier arc between them.
 */
export function dominatingRegion(n = 60): Pt[] {
  const [ea, eb] = U_ENDOWMENT
  const x1 = bisect((x) => frontierPoint(x)[0] - ea, FRONTIER_RANGE[0], FRONTIER_RANGE[1]) // frontier meets W^A = E_A
  const x2 = bisect((x) => frontierPoint(x)[1] - eb, FRONTIER_RANGE[0], FRONTIER_RANGE[1]) // frontier meets W^B = E_B
  const arc: Pt[] = Array.from({ length: n + 1 }, (_, i) => frontierPoint(x2 + ((x1 - x2) * i) / n))
  return [[ea, eb], ...arc]
}

/* Indifference curves, as functions of x in the box (A's bundle). */
export const aCurve = (k: number) => (x: number): number => (x > 0 ? k / (x * x * x) : Number.NaN) // x³ y = k
export const bCurve = (k: number) => (x: number): number => (x < 3 ? 3 - k / ((3 - x) * (3 - x)) : Number.NaN) // (3 − x)² (3 − y) = k
export const K_A_E = 8
export const K_A_Q = 8.748
export const K_B_E = 2
export const K_B_Q = 2.16
export const budgetBox = (x: number): number => 6 - 2.5 * x

/** Valid x-range of A's curve x³ y = k inside the box (y ≤ 3). */
export const aRange = (k: number): Pt => [Math.cbrt(k / 3), 3]
/** Valid x-range of B's curve (3 − x)²(3 − y) = k inside the box (y ≥ 0). */
export const bRange = (k: number): Pt => [0, 3 - Math.sqrt(k / 3)]

/** Lens of mutually beneficial trades from E: {x³y > 8} ∩ {(3 − x)²(3 − y) > 2}. Returns a closed polygon. */
export function lensPolygon(n = 60): Pt[] {
  const g = (x: number) => bCurve(K_B_E)(x) - aCurve(K_A_E)(x)
  const xc = bisect(g, 1.5, 1.9) // second crossing of the two curves through E (≈ 1.59)
  const xe = 2 // E itself
  const lower: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const x = xc + ((xe - xc) * i) / n
    return [x, aCurve(K_A_E)(x)] as Pt
  })
  const upper: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const x = xe - ((xe - xc) * i) / n
    return [x, bCurve(K_B_E)(x)] as Pt
  })
  return [...lower, ...upper]
}
export const LENS_CORNER: Pt = (() => {
  const g = (x: number) => bCurve(K_B_E)(x) - aCurve(K_A_E)(x)
  const xc = bisect(g, 1.5, 1.9)
  return [xc, aCurve(K_A_E)(xc)]
})()

/* ── i3-1: demands at price ratio p = p_x / p_y with p_y = 1, budget line through E ── */

export interface BoxDemands {
  /** A's demand. */
  xA: number
  yA: number
  /** B's demand in her own coordinates. */
  xB: number
  yB: number
  /** B's demand in box coordinates (3 − x_B, 3 − y_B). */
  bBox: Pt
  zx: number
  wealthA: number
  wealthB: number
}

export function boxDemands(p: number): BoxDemands {
  const xA = (0.75 * (2 * p + 1)) / p
  const yA = 0.25 * (2 * p + 1)
  const xB = ((2 / 3) * (p + 2)) / p
  const yB = (1 / 3) * (p + 2)
  return { xA, yA, xB, yB, bBox: [3 - xB, 3 - yB], zx: 25 / (12 * p) - 5 / 6, wealthA: 2 * p + 1, wealthB: p + 2 }
}

export const markets = (zx: number): 'X too cheap' | 'X too expensive' | 'markets clear' => (zx > 0.0005 ? 'X too cheap' : zx < -0.0005 ? 'X too expensive' : 'markets clear')

export function boxCosts(p: number, x: number, y: number) {
  return { costA: p * x + y, wealthA: 2 * p + 1, costB: p * (3 - x) + (3 - y), wealthB: p + 2 }
}

export type BoxStatus =
  | 'Pareto dominates the equilibrium'
  | 'At the equilibrium'
  | 'Dominates the endowment, but not the equilibrium'
  | 'Better than equilibrium for A only'
  | 'Better than equilibrium for B only'
  | 'Worse than equilibrium for both'

export function boxStatus(x: number, y: number): BoxStatus {
  const [wa, wb] = utilitiesAt(x, y)
  const [qa, qb] = U_EQUILIBRIUM
  const [ea, eb] = U_ENDOWMENT
  const betterA = wa > qa + 1e-9
  const betterB = wb > qb + 1e-9
  if (betterA && betterB) return 'Pareto dominates the equilibrium'
  if (Math.abs(x - 1.8) < 1e-4 && Math.abs(y - 1.5) < 1e-4) return 'At the equilibrium'
  if (wa > ea && wb > eb) return 'Dominates the endowment, but not the equilibrium'
  if (betterA) return 'Better than equilibrium for A only'
  if (betterB) return 'Better than equilibrium for B only'
  return 'Worse than equilibrium for both'
}

export const BOX_POINT_RANGE: [number, number] = [0.01, 2.99]
export const clampBoxPoint = (p: Pt): { point: Pt; clamped: boolean } => {
  const c = (v: number) => Math.min(BOX_POINT_RANGE[1], Math.max(BOX_POINT_RANGE[0], v))
  const point: Pt = [Number(c(p[0]).toFixed(6)), Number(c(p[1]).toFixed(6))]
  return { point, clamped: point[0] !== p[0] || point[1] !== p[1] }
}
export const inBox = (p: Pt): boolean => p[0] >= 0 && p[0] <= 3 && p[1] >= 0 && p[1] <= 3

/* ───────────── f3-4: Fisher's reduction for A ───────────── */

export const F34 = { ehat: [1, 3] as Pt, e: [1, 1] as Pt, choice: [4 / 3, 2] as Pt, Kchosen: 32 / 9, Kno: 3 }
export const f34Budget = (x1: number): number => 6 - 3 * x1
export const f34Curve = (K: number) => (x1: number): number => K / (x1 * x1)

/* ───────────── i3-2: Fisher's economy calculator ───────────── */

export interface FisherParams {
  deltaA: number
  deltaB: number
  eA1: number
  eA2: number
  eB1: number
  eB2: number
  Dalpha: number
  Dbeta: number
  sAlpha: number
  sBeta: number
  /** q2/q1 = 1 + φ. */
  q: number
}

export const FISHER_DEFAULTS: FisherParams = { deltaA: 0.5, deltaB: 1, eA1: 1, eA2: 1, eB1: 1, eB2: 0, Dalpha: 1, Dbeta: 2, sAlpha: 1, sBeta: 0.5, q: 1 }

export type FisherProblem = 'nothing' | 'no-asset' | 'no-future' | 'no-today' | null

export interface FisherResult {
  problem: FisherProblem
  /** Name of the agent who owns nothing, when problem = 'nothing'. */
  agent?: 'A' | 'B'
  ehatA: Pt
  ehatB: Pt
  aA: number
  aB: number
  /** Everything below is null when no equilibrium is computed. */
  P2: number | null
  oneR: number | null
  r: number | null
  piAlpha: number | null
  piBeta: number | null
  bond: number | null
  nominal: number | null
  /** Consumption (x1A, x2A, x1B, x2B), or null when undefined. */
  cons: [number, number, number, number] | null
  borrowA: 'borrows' | 'lends' | 'no trade' | null
  borrowB: 'borrows' | 'lends' | 'no trade' | null
  /** Totals at each date: [consumption, endowment]. */
  clearing: { date1: Pt; date2: Pt } | null
}

const EPS0 = 1e-9

function trade(x1: number, e1: number): 'borrows' | 'lends' | 'no trade' {
  return x1 > e1 + 0.0005 ? 'borrows' : x1 < e1 - 0.0005 ? 'lends' : 'no trade'
}

/** Present-value price P2 of Proposition 3.7 (P1 = q1 = 1) and everything derived from it. */
export function fisher(p: FisherParams): FisherResult {
  const aA = 1 / (1 + p.deltaA)
  const aB = 1 / (1 + p.deltaB)
  const ehatA: Pt = [p.eA1, p.eA2 + p.sAlpha * p.Dalpha + p.sBeta * p.Dbeta]
  const ehatB: Pt = [p.eB1, p.eB2 + (1 - p.sAlpha) * p.Dalpha + (1 - p.sBeta) * p.Dbeta]
  const blank = { P2: null, oneR: null, r: null, piAlpha: null, piBeta: null, bond: null, nominal: null }
  const base = { ehatA, ehatB, aA, aB }
  const none = (problem: FisherProblem, extra: Partial<FisherResult> = {}): FisherResult => ({ problem, ...base, ...blank, cons: null, borrowA: null, borrowB: null, clearing: null, ...extra })
  const zero = (e: Pt) => Math.abs(e[0]) < EPS0 && Math.abs(e[1]) < EPS0
  const future = aA * ehatA[1] + aB * ehatB[1]
  const today = (1 - aA) * ehatA[0] + (1 - aB) * ehatB[0]
  // Order follows the spec: nobody has apples next year, nobody today, an agent owns nothing, no asset pays.
  if (future <= EPS0) return none('no-future')
  if (today <= EPS0) return none('no-today')
  if (zero(ehatA)) return none('nothing', { agent: 'A' })
  if (zero(ehatB)) return none('nothing', { agent: 'B' })
  if (p.Dalpha <= EPS0 && p.Dbeta <= EPS0) {
    const cons: [number, number, number, number] = [ehatA[0], ehatA[1], ehatB[0], ehatB[1]]
    return none('no-asset', { cons, borrowA: 'no trade', borrowB: 'no trade' })
  }
  const P2 = today / future
  const wA = ehatA[0] + P2 * ehatA[1]
  const wB = ehatB[0] + P2 * ehatB[1]
  const x1A = aA * wA
  const x2A = ((1 - aA) * wA) / P2
  const x1B = aB * wB
  const x2B = ((1 - aB) * wB) / P2
  return {
    problem: null,
    ...base,
    P2,
    oneR: 1 / P2,
    r: 1 / P2 - 1,
    piAlpha: P2 * p.Dalpha,
    piBeta: P2 * p.Dbeta,
    bond: P2 / p.q,
    nominal: p.q / P2 - 1,
    cons: [x1A, x2A, x1B, x2B],
    borrowA: trade(x1A, ehatA[0]),
    borrowB: trade(x1B, ehatB[0]),
    clearing: { date1: [x1A + x1B, ehatA[0] + ehatB[0]], date2: [x2A + x2B, ehatA[1] + ehatB[1]] },
  }
}

/** Real interest rate (as a fraction) as a function of δ_A with every other input fixed; NaN where undefined. */
export function realRateCurve(p: FisherParams, n = 90): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const d = 0.1 + (1.9 * i) / n
    const r = fisher({ ...p, deltaA: d }).r
    return [d, r === null ? Number.NaN : r] as Pt
  })
}
