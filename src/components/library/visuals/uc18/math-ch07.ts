/** UC18 chapter 7 — goods market and multiplier: pure maths for f7-1 … f7-4 (parity in __tests__/uc18-ch07-math.test.ts). */

/* ───────── Model 1: the Keynesian cross (f7-1, i7-1) ───────── */

export interface Cross {
  c0: number
  c1: number
  I: number
  G: number
  T: number
}
/** Baseline economy: c0 = 200, c1 = 0.6, I = 300, G = 400, T = 300 (billions). */
export const BASE7: Cross = { c0: 200, c1: 0.6, I: 300, G: 400, T: 300 }

/** Autonomous spending A = c0 + I + G − c1·T. */
export const autonomous = (p: Cross): number => p.c0 + p.I + p.G - p.c1 * p.T
/** Multiplier 1/(1 − c1); null when c1 ≥ 1 (no finite equilibrium). */
export const multiplier = (c1: number): number | null => (c1 < 1 ? 1 / (1 - c1) : null)

export interface CrossSolution {
  A: number
  k: number
  Y: number
  C: number
  /** Private saving Y − T − C. */
  Spr: number
  /** Public saving T − G. */
  Spu: number
  /** I = S check (private + public saving equals investment). */
  balanced: boolean
  /** Y ≥ 0: the model is meaningful. */
  meaningful: boolean
}

/** Equilibrium of Model 1; null when c1 ≥ 1. */
export function solveCross(p: Cross): CrossSolution | null {
  const k = multiplier(p.c1)
  if (k === null) return null
  const A = autonomous(p)
  const Y = k * A
  const C = p.c0 + p.c1 * (Y - p.T)
  const Spr = Y - p.T - C
  const Spu = p.T - p.G
  return { A, k, Y, C, Spr, Spu, balanced: Math.abs(Spr + Spu - p.I) < 1e-9 * Math.max(1, Math.abs(Y)), meaningful: Y >= 0 }
}

/** Demand line Z = A + c1·Y. */
export const demand = (p: Cross, Y: number): number => autonomous(p) + p.c1 * Y

/** Round-by-round response to a first-round change `first` with propensity c1: bars and running totals for rounds 0..n. */
export function rounds(c1: number, first: number, n: number): { bars: number[]; total: number[] } {
  const bars: number[] = []
  const total: number[] = []
  let sum = 0
  for (let r = 0; r <= n; r++) {
    const b = first * c1 ** r
    sum += b
    bars.push(b)
    total.push(sum)
  }
  return { bars, total }
}

/** Balanced budget: T moves one for one with G, T = G + (300 − 400). */
export const balancedT = (G: number): number => G + (BASE7.T - BASE7.G)

/* ───────── f7-3 / i7-2: paradox of thrift ───────── */

export interface Thrift {
  c0: number
  /** Investment slope b1 in I = b0 + b1·Y, with b0 = 300 − 1800·b1 so that I = 300 at Y = 1800. */
  b1: number
}
export const THRIFT_C1 = 0.6
export const THRIFT_T = 300
export const THRIFT_G = 400

export interface ThriftSolution {
  Y: number
  C: number
  I: number
  Spr: number
  Spu: number
  /** Total saving Spr + Spu (equals I in equilibrium). */
  S: number
  /** −c0 + (1 − c1)(1800 − T) + (T − G) − 300: saving households intended at the old income. */
  intended: number
}

/** Equilibrium of the thrift economy; null when c1 + b1 ≥ 1. */
export function solveThrift({ c0, b1 }: Thrift): ThriftSolution | null {
  if (THRIFT_C1 + b1 >= 1) return null
  const b0 = 300 - 1800 * b1
  const Y = (c0 + b0 + THRIFT_G - THRIFT_C1 * THRIFT_T) / (1 - THRIFT_C1 - b1)
  const C = c0 + THRIFT_C1 * (Y - THRIFT_T)
  const I = b0 + b1 * Y
  const Spr = Y - THRIFT_T - C
  const Spu = THRIFT_T - THRIFT_G
  const intended = -c0 + (1 - THRIFT_C1) * (1800 - THRIFT_T) + Spu - 300
  return { Y, C, I, Spr, Spu, S: Spr + Spu, intended }
}

/** Total saving (private + public) as a function of income: S(Y) = −c0 + (1 − c1)(Y − T) + (T − G); with the baseline c0 = 200 this is 0.4·Y − 420. */
export const savingCurve = (c0: number, Y: number): number => -c0 + (1 - THRIFT_C1) * (Y - THRIFT_T) + (THRIFT_T - THRIFT_G)

/* ───────── f7-4: Romer multipliers and habit formation ───────── */

export const ROMER_SPENDING = [1.05, 1.24, 1.35, 1.44, 1.51, 1.53, 1.54, 1.57, 1.57, 1.57, 1.57, 1.55] as const
export const ROMER_TAX = [0.0, 0.49, 0.58, 0.66, 0.75, 0.84, 0.93, 0.99, 0.99, 0.99, 0.99, 0.98] as const

/** Habit-formation response ΔY_t = 1 + x_t, x_t = ((1 − a) x_{t−1} + a·c1)/(1 − a·c1), x_{−1} = 0, t = 0..n−1. */
export function habitResponse(c1: number, a: number, n: number): number[] {
  const out: number[] = []
  let x = 0
  for (let t = 0; t < n; t++) {
    x = ((1 - a) * x + a * c1) / (1 - a * c1)
    out.push(1 + x)
  }
  return out
}
