/**
 * UC11 chapter 16 — pure mathematics for f16-1 … f16-4, i16-1 and i16-2 (hedging with event contracts, an order
 * book, margin versus full collateral, the adverse-selection spread). No React; unit-tested in
 * uc11-ch16-math.test.ts against the chapter's Python verification numbers.
 */

/* ───────────── f16-1 / i16-2: hedging a yes-or-no exposure ───────────── */

export interface HedgeResult {
  /** Exposure alone: −L if the event occurs, 0 otherwise. */
  exposureEvent: number
  exposureNo: number
  /** Contracts alone: N(1 − p) if the event occurs, −Np otherwise. */
  contractsEvent: number
  contractsNo: number
  /** Total P&L in the two outcomes. */
  event: number
  noEvent: number
  /** |L − N| (never negative). */
  range: number
  cost: number
  status: 'none' | 'perfect' | 'partial' | 'over'
  /** N − L (negative = short of a perfect hedge). */
  gap: number
}

export function hedge(L: number, p: number, N: number): HedgeResult {
  const event = -L + N * (1 - p)
  const noEvent = -N * p
  const gap = N - L
  const status = L === 0 ? 'none' : Math.abs(gap) < 1e-9 ? 'perfect' : gap < 0 ? 'partial' : 'over'
  return {
    exposureEvent: -L,
    exposureNo: 0,
    contractsEvent: N * (1 - p),
    contractsNo: -N * p,
    event,
    noEvent,
    range: Math.abs(noEvent - event),
    cost: N * p,
    status,
    gap,
  }
}

export const F161 = { L: 5_000_000, p: 0.45, N: 5_000_000 }
export const I162_DEFAULT = { L: 5_000_000, p: 0.45, N: 2_000_000 }

/* ───────────── i16-1: walking the order book ───────────── */

export interface BookLevel {
  price: number
  size: number
}

/** Fixed Yes book (spec): asks ascending, bids descending. */
export const ASKS: readonly BookLevel[] = [
  { price: 0.52, size: 400_000 },
  { price: 0.53, size: 600_000 },
  { price: 0.55, size: 1_000_000 },
]
export const BIDS: readonly BookLevel[] = [
  { price: 0.51, size: 500_000 },
  { price: 0.5, size: 800_000 },
]
export const MID = 0.515
export const ASK_DEPTH = ASKS.reduce((s, l) => s + l.size, 0) // 2,000,000
export const BID_DEPTH = BIDS.reduce((s, l) => s + l.size, 0) // 1,300,000

export type Side = 'buy' | 'sell'
export const I161_DEFAULT = { side: 'buy' as Side, size: 1_200_000 }

export interface BookWalk {
  side: Side
  requested: number
  filled: number
  cost: number
  /** null when nothing is filled. */
  average: number | null
  slipBest: number | null
  slipMid: number | null
  levelsUsed: number
  available: number
  partial: boolean
  /** Filled size at each level of the side's book (same order as the book). */
  perLevel: number[]
}

/** Market order of size Q against the asks (buy) or bids (sell). Never returns NaN. */
export function walkBook(side: Side, Q: number): BookWalk {
  const book = side === 'buy' ? ASKS : BIDS
  const available = side === 'buy' ? ASK_DEPTH : BID_DEPTH
  const want = Math.max(0, Q)
  let left = want
  let cost = 0
  let filled = 0
  let levelsUsed = 0
  const perLevel: number[] = []
  for (const l of book) {
    const f = Math.min(left, l.size)
    perLevel.push(f)
    if (f > 0) {
      cost += f * l.price
      filled += f
      left -= f
      levelsUsed++
    }
  }
  const average = filled > 0 ? cost / filled : null
  const best = book[0].price
  const slipBest = average === null ? null : side === 'buy' ? average - best : best - average
  const slipMid = average === null ? null : side === 'buy' ? average - MID : MID - average
  return { side, requested: want, filled, cost, average, slipBest, slipMid, levelsUsed, available, partial: want > available, perLevel }
}

/** Marginal price of the k-th contract (1-based) in the walk: staircase over cumulative size. */
export function staircase(side: Side): [number, number][] {
  const book = side === 'buy' ? ASKS : BIDS
  const pts: [number, number][] = []
  let cum = 0
  for (const l of book) {
    pts.push([cum, l.price])
    cum += l.size
    pts.push([cum, l.price])
  }
  return pts
}

/* ───────────── f16-3: margin versus full collateral ───────────── */

export const F163 = { margin: 10, eventPrice: 40, markerX: 12 }

/** Futures loss as a percentage of notional for an adverse move x (also in percent). */
export const futuresLoss = (x: number): number => Math.max(0, x)
/** Fully collateralised Yes contract bought at 0.40: loss = min(x, 40), in percent of payout notional. */
export const eventLoss = (x: number): number => Math.min(Math.max(0, x), F163.eventPrice)
/** Loss beyond the deposit. */
export const shortfall = (x: number): number => Math.max(0, futuresLoss(x) - F163.margin)

/* ───────────── f16-4: adverse-selection spread ───────────── */

/** Ask a(α) = v(1+α)/(v(1+α) + (1−v)(1−α)). */
export const askQuote = (v: number, alpha: number): number => (v * (1 + alpha)) / (v * (1 + alpha) + (1 - v) * (1 - alpha))
/** Bid b(α) = v(1−α)/(v(1−α) + (1−v)(1+α)). */
export const bidQuote = (v: number, alpha: number): number => (v * (1 - alpha)) / (v * (1 - alpha) + (1 - v) * (1 + alpha))
/** Break-even spread a − b. */
export const breakEvenSpread = (v: number, alpha: number): number => askQuote(v, alpha) - bidQuote(v, alpha)
