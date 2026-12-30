/** UC17 chapter 9 — pure maths for f9-1 … f9-7, i9-1 and i9-2 (perfect competition). Firm cost C(q) = 18 + q²/2 unless stated. */

export type Pt = [number, number]

/* ───────────── running firm: C = 18 + q²/2 ───────────── */

export const cost = (q: number): number => 18 + (q * q) / 2
export const atc = (q: number): number => 18 / q + q / 2
export const ATC_MIN: Pt = [6, 6]

/* ───────────── f9-1: market and residual demand ───────────── */

export const marketDemandQ = (p: number): number => 108 - 6 * p
export const marketSupplyQ = (p: number): number => 12 * p
export const residualP = (q: number): number => (108 - q) / 17
export const F91 = { E: [72, 6] as Pt, F: [6, 6] as Pt, eMarket: -0.5, eFirm: -17 }
/** Point elasticity of a linear demand Q = a − b p at price p and quantity Q. */
export const pointElasticity = (b: number, p: number, Q: number): number => (-b * p) / Q

/* ───────────── f9-2 / f9-3: revenue, cost, profit at p = 8 ───────────── */

export const profitAt = (p: number, q: number): number => p * q - cost(q)
export const BREAK_EVEN = 8 - Math.sqrt(28)
export const F92_PROFITS: Pt[] = [0, 2, 4, 6, 8, 10, 12].map((q) => [q, profitAt(8, q)])
/** Tangent to total cost at q = 8: C = 50 + 8 (q − 8). */
export const tangentC = (q: number): number => cost(8) + 8 * (q - 8)
export const rectProfit = (p: number, q: number): number => q * (p - atc(q))

/* ───────────── f9-4 / i9-1: cubic cost C = F + q³ − 6q² + 15q (+ tax t per unit) ───────────── */

export const mcT = (q: number, t = 0): number => 3 * q * q - 12 * q + 15 + t
export const avcT = (q: number, t = 0): number => q * q - 6 * q + 15 + t
export const atcT = (q: number, F: number, t = 0): number => F / q + avcT(q, t)
export const totalCostT = (q: number, F: number, t = 0): number => F + q * q * q - 6 * q * q + 15 * q + t * q

/** Larger root of p = MC_t(q) (the rising branch), or null when p − t < 3 (below the lowest marginal cost). */
export function cubicOutput(p: number, t = 0): number | null {
  const d = p - t - 3
  return d < 0 ? null : 2 + Math.sqrt(d / 3)
}

/** Minimum of ATC for the cubic with F = 10: root of q³ − 3q² − 5 = 0 (Newton). */
export function atcMinQ(F: number): number {
  // d/dq (F/q + q² − 6q + 15) = −F/q² + 2q − 6 = 0  ⇔  2q³ − 6q² − F = 0
  let q = 3.5
  for (let i = 0; i < 60; i++) {
    const f = 2 * q * q * q - 6 * q * q - F
    const df = 6 * q * q - 12 * q
    q -= f / df
  }
  return q
}

export const F94 = { F: 10, S: [3, 6] as Pt, prices: [5, 6, 7, 15] as const }
export const F94_M: Pt = [atcMinQ(10), atcT(atcMinQ(10), 10)]
export const F94_NOTES: Record<number, string> = {
  5: 'shut down: loss 12.91 > 10',
  6: 'indifferent: loss 10',
  7: 'operate at a loss of 6.92',
  15: 'profit 22',
}

export const I91_DEFAULT = { p: 15, F: 10, t: 0 } as const
export const I91_TOL = 0.005

export interface FirmChoice {
  /** Output q*; 0 when the price is below the lowest marginal cost. */
  q: number
  /** Profit if it produces (null when no output exists). */
  produce: number | null
  shutdown: number
  decision: 'profit' | 'breakeven' | 'loss-better' | 'indifferent' | 'shutdown' | 'below-min-mc'
  shutdownPrice: number
  /** ATC_t(q*), the top (or bottom) of the profit rectangle. */
  atcAtQ: number | null
}

export function firmChoice(p: number, F: number, t: number): FirmChoice {
  const shutdownPrice = 6 + t
  const q = cubicOutput(p, t)
  if (q === null) return { q: 0, produce: null, shutdown: -F, decision: 'below-min-mc', shutdownPrice, atcAtQ: null }
  const produce = p * q - totalCostT(q, F, t)
  let decision: FirmChoice['decision']
  if (Math.abs(produce + F) < I91_TOL) decision = 'indifferent'
  else if (produce < -F) decision = 'shutdown'
  else if (Math.abs(produce) < I91_TOL) decision = 'breakeven'
  else decision = produce > 0 ? 'profit' : 'loss-better'
  return { q, produce, shutdown: -F, decision, shutdownPrice, atcAtQ: atcT(q, F, t) }
}

export const DECISION_TEXT: Record<FirmChoice['decision'], string> = {
  profit: 'produce at a profit',
  breakeven: 'produce at break-even (zero profit)',
  'loss-better': 'produce at a loss: loses less than closing',
  indifferent: 'indifferent',
  shutdown: 'shut down',
  'below-min-mc': 'shut down: the price is below the lowest marginal cost',
}

/** Top of the price axis of i9-1: 40, or p + t + 5 when that is larger. */
export const i91YMax = (p: number, t: number): number => Math.max(40, p + t + 5)

/* ───────────── f9-5: industry supply p = Q/N ───────────── */

export const F95_N = [1, 2, 3, 6] as const
export const industrySupplyP = (Q: number, N: number): number => Q / N

/* ───────────── f9-6: demand increase, entry ───────────── */

export const F96 = {
  A: [72, 6] as Pt,
  B: [96, 8] as Pt,
  C: [108, 6] as Pt,
  Aprime: [6, 6] as Pt,
  Bprime: [8, 8] as Pt,
  d1: (Q: number): number => 18 - Q / 6,
  d2: (Q: number): number => 24 - Q / 6,
}

/* ───────────── f9-7: long-run supply ───────────── */

export const F97 = {
  constant: { supply: (_Q: number): number => 6, eq: [72, 6] as Pt, firms: 12 },
  increasing: { supply: (Q: number): number => 6 + Q / 12, eq: [48, 10] as Pt, firms: 8, qMax: 96 },
  decreasing: { supply: (Q: number): number => 6 - Q / 24, eq: [96, 2] as Pt, firms: 16, qMax: 120 },
  demand: (Q: number): number => 18 - Q / 6,
}

/* ───────────── i9-2: entry and exit with demand Q = A − 6p ───────────── */

export const I92_DEFAULT = { A: 108, N: 6 } as const
export const N_MIN = 1
export const N_MAX = 40
export const I92_TOL = 0.005

export interface Market {
  p: number
  Q: number
  q: number
  profit: number
}

export function market(A: number, N: number): Market {
  const p = A / (N + 6)
  return { p, Q: N * p, q: p, profit: (p * p) / 2 - 18 }
}

/** One step of the free-entry rule: +1 (enter), −1 (exit) or 0 (stop). */
export function entryStep(A: number, N: number): -1 | 0 | 1 {
  const pi = market(A, N).profit
  if (pi > 0 && N < N_MAX && market(A, N + 1).profit >= 0) return 1
  if (pi < 0 && N > N_MIN) return -1
  return 0
}

export function runEntry(A: number, N: number): number {
  let n = N
  for (let i = 0; i < 100; i++) {
    const s = entryStep(A, n)
    if (s === 0) break
    n += s
  }
  return n
}

export type MarketStatus = 'zero' | 'enter' | 'leave' | 'stable'

export function marketStatus(A: number, N: number): MarketStatus {
  const pi = market(A, N).profit
  if (Math.abs(pi) < I92_TOL) return 'zero'
  if (pi < 0) return 'leave'
  return entryStep(A, N) === 1 ? 'enter' : 'stable'
}

export const STATUS_TEXT: Record<MarketStatus, string> = {
  zero: 'long-run equilibrium (profit zero)',
  enter: 'profit: firms will enter',
  leave: 'loss: firms will leave',
  stable: 'stable: no firm wants to enter',
}
