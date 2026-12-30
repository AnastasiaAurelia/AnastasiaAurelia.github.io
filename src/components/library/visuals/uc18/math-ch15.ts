/** UC18 chapter 15 — monetary policy and time inconsistency: pure maths for f15-1 … f15-4 (parity in __tests__/uc18-ch15-math.test.ts). */

/* ───────── f15-1, f15-2, i15-1: discretion, commitment, rational expectations ───────── */

export interface Cb {
  /** Weight on inflation. */
  a: number
  /** Output per point of inflation surprise. */
  b: number
  /** Output-target gap (k − 1) y_n. */
  K: number
}
export const CB_BASE: Cb = { a: 2, b: 1, K: 6 }
export const YN = 100

/** Best-response inflation π^D(π^e) = b (b π^e + K)/(a + b²). */
export const bestResponse = (p: Cb, pe: number): number => (p.b * (p.b * pe + p.K)) / (p.a + p.b * p.b)
/** Output at the best response: 100 + b (π^D − π^e). */
export const bestResponseOutput = (p: Cb, pe: number): number => YN + p.b * (bestResponse(p, pe) - pe)
/** Loss at the best response: ½ a (b π^e + K)²/(a + b²). */
export const bestResponseLoss = (p: Cb, pe: number): number => (0.5 * p.a * (p.b * pe + p.K) ** 2) / (p.a + p.b * p.b)
/** Loss ½ [a π² + (y − 100 − K)²] at an arbitrary point. */
export const lossAt = (p: Cb, y: number, pi: number): number => 0.5 * (p.a * pi * pi + (y - YN - p.K) ** 2)
/** Rational-expectations inflation bK/a. */
export const reInflation = (p: Cb): number => (p.b * p.K) / p.a

export function cbSolutions(p: Cb) {
  const piRE = reInflation(p)
  return {
    piRE,
    LD: bestResponseLoss(p, 0),
    LC: 0.5 * p.K * p.K,
    LRE: (0.5 * p.K * p.K * (p.a + p.b * p.b)) / p.a,
    temptation: (0.5 * p.K * p.K * p.b * p.b) / (p.a + p.b * p.b),
    cost: (0.5 * p.K * p.K * p.b * p.b) / p.a,
  }
}

/** Points of the iso-loss ellipse a π² + (y − 100 − K)² = 2L (n + 1 points, closed). */
export function isoLoss(p: Cb, L: number, n = 180): [number, number][] {
  const w = Math.sqrt(2 * L)
  const h = Math.sqrt((2 * L) / p.a)
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (2 * Math.PI * i) / n
    return [YN + p.K + w * Math.cos(t), h * Math.sin(t)] as [number, number]
  })
}
/** Phillips line for expected inflation π^e: π = π^e + (y − 100)/b. */
export const phillips = (p: Cb, pe: number, y: number): number => pe + (y - YN) / p.b

/** f15-2: staircase of forecasts from π^e_0 = 0 (landing points) and the contraction factor b²/(a + b²). */
export function staircase(p: Cb, start: number, rounds: number): number[] {
  const out = [start]
  for (let i = 0; i < rounds; i++) out.push(bestResponse(p, out[i]))
  return out
}
export const contraction = (p: Cb): number => (p.b * p.b) / (p.a + p.b * p.b)

/* ───────── i15-2: Taylor rule and the zero lower bound ───────── */

export interface Taylor {
  rStar: number
  piStar: number
  gamma: number
  delta: number
  pe: number
  g: number
}
export const TAYLOR_BASE: Taylor = { rStar: 2, piStar: 2, gamma: 1.5, delta: 0.5, pe: 3, g: -1 }
export const prescribed = (p: Taylor, g = p.g): number => p.rStar + p.piStar + p.gamma * (p.pe - p.piStar) + p.delta * g
export const actual = (p: Taylor, g = p.g): number => Math.max(0, prescribed(p, g))
export function taylorSummary(p: Taylor) {
  const iP = prescribed(p)
  const iA = Math.max(0, iP)
  const flat = p.delta === 0
  const g0 = flat ? null : -(p.rStar + p.piStar + p.gamma * (p.pe - p.piStar)) / p.delta
  return {
    neutral: p.rStar + p.piStar,
    iP,
    iA,
    shortfall: Math.max(0, -iP),
    rP: iP - p.pe,
    rA: iA - p.pe,
    rMin: -p.pe,
    g0,
    /** Output gap below which the floor binds (delta = 0: everywhere when i_P < 0, nowhere otherwise). */
    floor: flat ? (iP < 0 ? 'always' : 'never') : 'at',
    principle: p.gamma > 1 ? 'above' : p.gamma === 1 ? 'equal' : 'below',
    atFloor: iP === 0,
  } as const
}

/* ───────── f15-3: quantitative easing T-accounts ───────── */

export const QE = {
  centralBefore: { assets: [['Government bills', 170]], liabilities: [['Currency', 150], ['Reserves', 20]] },
  centralAfter: { assets: [['Government bills', 170], ['Mortgage-backed securities', 60]], liabilities: [['Currency', 150], ['Reserves', 80]] },
  bankBefore: { assets: [['Loans', 120], ['Mortgage-backed securities', 60], ['Reserves', 20]], liabilities: [['Deposits', 180], ['Equity', 20]] },
  bankAfter: { assets: [['Loans', 120], ['Mortgage-backed securities', 0], ['Reserves', 80]], liabilities: [['Deposits', 180], ['Equity', 20]] },
} as const
export type TAccount = { assets: readonly (readonly [string, number])[]; liabilities: readonly (readonly [string, number])[] }
export const taTotals = (t: TAccount) => ({ assets: t.assets.reduce((s, [, v]) => s + v, 0), liabilities: t.liabilities.reduce((s, [, v]) => s + v, 0) })
/** Equity over total assets and over risky assets (loans + securities), in percent. */
export function bankRatios(t: TAccount) {
  const total = taTotals(t).assets
  const equity = t.liabilities.find(([n]) => n === 'Equity')![1]
  const risky = t.assets.filter(([n]) => n !== 'Reserves').reduce((s, [, v]) => s + v, 0)
  return { equityToAssets: (100 * equity) / total, equityToRisky: (100 * equity) / risky }
}

/* ───────── f15-4: forward guidance ───────── */

/** Yield at maturity n = average of the expected one-year rates over the first n years (no term premium). */
export const yieldCurve = (path: readonly number[]): number[] => path.map((_, n) => path.slice(0, n + 1).reduce((s, v) => s + v, 0) / (n + 1))
export const GUIDANCE = { before: [0.25, 1.0, 2.0], after: [0.25, 0.25, 2.0] } as const
