/** UC17 chapter 7 — pure maths for f7-1 … f7-5, i7-1 and i7-2 (labor supply: budget line, wage change decomposition, supply shapes). */

export type Pt = [number, number]

/* ───────────── f7-1: the time budget line ───────────── */

export const F71 = {
  wage: 12,
  /** Budget line c = 24w + m − w n. */
  line: (n: number, w: number, m: number): number => 24 * w + m - w * n,
  allowance: 24,
  P: [16, 96] as Pt,
} as const

/* ───────────── i7-1: substitution and income effects on hours (U = c^a n^(1−a)) ───────────── */

export const I71_DEFAULT = { a: 0.5, m: 24, w0: 4, w1: 16 } as const
export const I71_TOL = 0.005

export interface Decomposition {
  /** Optimal leisure at the old wage, the compensated point and the new wage. */
  n0: number
  nc: number
  n1: number
  c0: number
  cc: number
  c1: number
  /** Hours of work 24 − n at A and C. */
  h0: number
  h1: number
  substitution: number
  income: number
  total: number
  /** u0 and u1 (utility at A and at C). */
  u0: number
  u1: number
  /** True when hours of work at A or at C would be negative (or above 24): no interior optimum. */
  corner: boolean
  noChange: boolean
  verdict: 'substitution' | 'income' | 'cancel'
}

export function optimalLeisure(a: number, m: number, w: number): number {
  return ((1 - a) * (24 * w + m)) / w
}

export function decompose(a: number, m: number, w0: number, w1: number): Decomposition {
  const n0 = optimalLeisure(a, m, w0)
  const n1 = optimalLeisure(a, m, w1)
  const c0 = a * (24 * w0 + m)
  const c1 = a * (24 * w1 + m)
  const nc = n0 * Math.pow(w0 / w1, a)
  const cc = (a * w1 * nc) / (1 - a)
  const h0 = 24 - n0
  const h1 = 24 - n1
  const corner = h0 < 0 || h0 > 24 || h1 < 0 || h1 > 24
  const total = h1 - h0
  return {
    n0,
    nc,
    n1,
    c0,
    cc,
    c1,
    h0,
    h1,
    substitution: n0 - nc,
    income: nc - n1,
    total,
    u0: Math.pow(c0, a) * Math.pow(n0, 1 - a),
    u1: Math.pow(c1, a) * Math.pow(n1, 1 - a),
    corner,
    noChange: w0 === w1,
    verdict: Math.abs(total) < I71_TOL ? 'cancel' : total > 0 ? 'substitution' : 'income',
  }
}

/** Indifference curve through utility u: c = u^(1/a) n^(−(1−a)/a). */
export const indifferenceC = (u: number, a: number, n: number): number => Math.pow(u, 1 / a) * Math.pow(n, -(1 - a) / a)

export const VERDICT_TEXT: Record<Decomposition['verdict'], string> = {
  substitution: 'substitution effect dominates',
  income: 'income effect dominates',
  cancel: 'effects cancel',
}

/** Top of the vertical axis of i7-1: 24·max(w0, w1) + m, at least 100. */
export const i71CMax = (m: number, w0: number, w1: number): number => Math.max(100, 24 * Math.max(w0, w1) + m)

/* ───────────── i7-2: one formula, three shapes (alpha = 0.5) ───────────── */

export const I72_DEFAULT = { N: 60, w: 10 } as const

export interface Supply {
  /** Raw formula value 12 − N/(2w), before clipping. */
  raw: number
  /** Hours supplied, 0 ≤ h ≤ 24. */
  h: number
  leisure: number
  state: 'interior' | 'below-reservation' | 'subsistence'
  /** Elasticity (12 − h)/h, only when 0 < h < 24. */
  elasticity: number | null
  shape: 'upward-sloping' | 'vertical' | 'backward-bending'
}

export const reservationWage = (N: number): number | null => (N > 0 ? N / 24 : null)
/** Wage below which subsistence consumption cannot be met (N < 0): −N/24. */
export const subsistenceWage = (N: number): number | null => (N < 0 ? -N / 24 : null)

export function supply(N: number, w: number): Supply {
  const raw = 12 - N / (2 * w)
  const shape = N > 0 ? 'upward-sloping' : N === 0 ? 'vertical' : 'backward-bending'
  let state: Supply['state'] = 'interior'
  if (N > 0 && w < N / 24) state = 'below-reservation'
  if (N < 0 && w < -N / 24) state = 'subsistence'
  const h = state === 'below-reservation' ? 0 : state === 'subsistence' ? 24 : Math.min(24, Math.max(0, raw))
  const elasticity = state === 'interior' && h > 0 && h < 24 ? (12 - h) / h : null
  return { raw, h, leisure: 24 - h, state, elasticity, shape }
}

/** Wage that induces hours h on the curve: w = N / (2 (12 − h)); null when h = 12 and N ≠ 0 (never reached). */
export const wageForHours = (N: number, h: number): number | null => (h === 12 ? null : N / (2 * (12 - h)))

/** The curve as points (h, w) for w in [1, 40], only where 0 < h < 24 (interior). */
export function supplyCurve(N: number, samples = 200): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i <= samples; i++) {
    const w = 1 + (39 * i) / samples
    const s = supply(N, w)
    if (s.state === 'interior') pts.push([s.h, w])
  }
  return pts
}

/* ───────────── f7-2 … f7-5: fixed numbers ───────────── */

export const F72 = {
  W1: 8,
  W2: 14,
  leisure: [[16, 8], [12, 14]] as Pt[],
  labor: [[8, 8], [12, 14]] as Pt[],
}

export const F73_POINTS: Pt[] = [[42, 10], [48, 15], [48, 20], [44, 30]]
export const F73_SEGMENTS = ['substitution effect dominates', 'effects offset', 'income effect dominates'] as const

/** f7-4: new budget set (leisure n hours per year → consumption in dollars). */
export const F74_ORIGINAL = (n: number): number => 40000 - 20 * n
export function f74Budget(n: number): number {
  if (n <= 1000) return 36000 - 16 * n
  if (n <= 1500) return 40000 - 20 * n
  return 10000
}
export const F74_KINKS: Pt[] = [[1000, 20000], [1500, 10000]]
export const F74_PATH: Pt[] = [[0, 36000], [1000, 20000], [1500, 10000], [2000, 10000]]

/** f7-5: the child-labor market. Supply S: w = s0 + L, demand D: w = d0 − L. */
export const F75 = {
  S1: 2,
  S2: 5,
  S3: 12,
  D1: 14,
  D2: 20,
}
export const f75Equilibrium = (s0: number, d0: number): Pt => [(d0 - s0) / 2, (d0 + s0) / 2]
export const F75_POINTS = {
  E1: f75Equilibrium(F75.S1, F75.D1),
  Eno: f75Equilibrium(F75.S1, F75.D2),
  E2: f75Equilibrium(F75.S2, F75.D2),
  E3: f75Equilibrium(F75.S3, F75.D2),
}
