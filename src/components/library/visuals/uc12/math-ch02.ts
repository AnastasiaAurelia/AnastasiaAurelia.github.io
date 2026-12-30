/**
 * Pure maths for UC12 chapter 2 (f2-1 … f2-4, i2-1, i2-2): one-unit ticket market, utility curves, a
 * Cobb–Douglas budget problem, a quasi-linear exchange economy and the Cobb–Douglas auctioneer economy.
 * Checked against the chapter's Python verification in ../__tests__/uc12-ch02-math.test.ts.
 */

type Pt = [number, number]

/* ───────────── ticket market (f2-1, i2-1) ───────────── */

export const TICKET_BUYERS = [50, 42, 37, 31, 24, 18, 12, 9] as const
export const TICKET_SELLERS = [5, 11, 16, 22, 28, 35, 40, 46] as const
export const NINTH_BUYER_DEFAULT = 26

export interface TraderRow {
  /** 1-based rank in the sorted order (buyers: highest first; sellers: lowest first). */
  rank: number
  /** Index in the caller's input array. */
  index: number
  value: number
  trades: boolean
  /** The last trader in or the first trader out (rank q or q + 1). */
  marginal: boolean
}

export interface TicketMarket {
  /** Sorted buyer values, highest first (r_(1) ≥ …). */
  r: number[]
  /** Sorted seller costs, lowest first. */
  c: number[]
  q: number
  /** Clearing interval [lo, hi] (never empty: lo ≤ hi). */
  lo: number
  hi: number
  gain: number
  buyerRows: TraderRow[]
  sellerRows: TraderRow[]
  /** Valuations sorted descending with a flag for the post-trade ticket holders. */
  chips: { value: number; holder: boolean; side: 'buyer' | 'seller' }[]
  /** True iff the multiset of holder valuations equals the top-n valuations (n = number of tickets = number of sellers). */
  topCheck: boolean
}

function sortedWithIndex(values: readonly number[], desc: boolean): { v: number; i: number }[] {
  return values.map((v, i) => ({ v, i })).sort((a, b) => (desc ? b.v - a.v : a.v - b.v) || a.i - b.i)
}

/**
 * Computes q (largest k with r_(k) ≥ c_(k)), the clearing interval
 * [max(r_(q+1), c_(q)), min(r_(q), c_(q+1))] (missing terms dropped, r_(n+1) = 0 as a floor of 0),
 * the total gain and the per-trader status.
 */
export function ticketMarket(buyers: readonly number[], sellers: readonly number[]): TicketMarket {
  const bs = sortedWithIndex(buyers, true)
  const ss = sortedWithIndex(sellers, false)
  const r = bs.map((b) => b.v)
  const c = ss.map((s) => s.v)
  let q = 0
  while (q < r.length && q < c.length && r[q] >= c[q]) q++
  const lowCandidates = [0]
  if (q < r.length) lowCandidates.push(r[q])
  if (q >= 1) lowCandidates.push(c[q - 1])
  const lo = Math.max(...lowCandidates)
  const highCandidates: number[] = []
  if (q >= 1) highCandidates.push(r[q - 1])
  if (q < c.length) highCandidates.push(c[q])
  // With no restriction at all (cannot happen with ≥ 1 buyer or seller) fall back to the low end.
  const hi = highCandidates.length ? Math.min(...highCandidates) : lo
  let gain = 0
  for (let k = 0; k < q; k++) gain += r[k] - c[k]
  const row = (list: { v: number; i: number }[]): TraderRow[] =>
    list.map((t, k) => ({ rank: k + 1, index: t.i, value: t.v, trades: k + 1 <= q, marginal: k + 1 === q || k + 1 === q + 1 }))
  const buyerRows = row(bs)
  const sellerRows = row(ss)
  // Post-trade holders: the q traded buyers, and the sellers who did not sell.
  const chips = [
    ...buyerRows.map((t) => ({ value: t.value, holder: t.trades, side: 'buyer' as const })),
    ...sellerRows.map((t) => ({ value: t.value, holder: !t.trades, side: 'seller' as const })),
  ].sort((a, b) => b.value - a.value || Number(b.holder) - Number(a.holder))
  const holders = chips.filter((x) => x.holder).map((x) => x.value)
  const top = chips.slice(0, holders.length).map((x) => x.value)
  const topCheck = holders.length === top.length && holders.every((v, k) => Math.abs(v - top[k]) < 1e-9)
  return { r, c, q, lo, hi, gain, buyerRows, sellerRows, chips, topCheck }
}

/* ───────────── f2-2: utility ───────────── */

export const TOTAL_UTILITY_POINTS: Pt[] = [[0, 0], [1, 44], [2, 84], [3, 120], [4, 120]]
export const MARGINAL_BARS = [44, 40, 36] as const
export const SMOOTH_U = (x: number): number => 100 * x - (x * x) / 2
export const SMOOTH_MU = (x: number): number => 100 - x
/** Number of discrete units whose marginal utility exceeds the price. */
export const unitsBought = (price: number): number => MARGINAL_BARS.filter((v) => v > price).length

/* ───────────── f2-3: best affordable bundle ───────────── */

export const F23 = { endowment: [6, 10] as Pt, px: 2, py: 1, wealth: 22 }
export const F23_OPT: Pt = [11 / 3, 44 / 3]
/** Indifference constants of x·y² = K. */
export const F23_K = { endowment: 600, chosen: 21296 / 27, unreachable: 1100 }
export const f23Curve = (K: number) => (x: number): number => Math.sqrt(K / x)
export const f23Budget = (x: number): number => 22 - 2 * x

/* ───────────── f2-4: quasi-linear exchange economy ───────────── */

export const xA = (p: number): number => Math.max(60 - p, 0)
export const xB = (p: number): number => Math.max(40 - p, 0)
export const aggregateDemand = (p: number): number => xA(p) + xB(p)
export const F24_SUPPLY = 60
export const F24_EQ: Pt = [60, 20]

/* ───────────── i2-2: Cobb–Douglas auctioneer economy ───────────── */

export interface AuctionParams {
  aC: number
  aD: number
  eCx: number
  eCy: number
  eDx: number
  eDy: number
}

export const AUCTION_DEFAULTS: AuctionParams = { aC: 0.5, aD: 0.25, eCx: 3, eCy: 1, eDx: 1, eDy: 3 }
export const AUCTION_P_DEFAULT = 1
export const AUCTION_LAMBDA_DEFAULT = 0.2
export const AUCTION_P_RANGE: [number, number] = [0.05, 5]
export const CLEAR_TOL = 0.0005

export interface Demands {
  wC: number
  wD: number
  xC: number
  yC: number
  xD: number
  yD: number
  zx: number
  zy: number
  /** p·z_x + z_y (identically 0). */
  walras: number
}

export const totals = (a: AuctionParams) => ({ Ex: a.eCx + a.eDx, Ey: a.eCy + a.eDy })

export function auctionDemands(a: AuctionParams, p: number): Demands {
  const wC = p * a.eCx + a.eCy
  const wD = p * a.eDx + a.eDy
  const xC = (a.aC * wC) / p
  const yC = (1 - a.aC) * wC
  const xD = (a.aD * wD) / p
  const yD = (1 - a.aD) * wD
  const { Ex, Ey } = totals(a)
  const zx = xC + xD - Ex
  const zy = yC + yD - Ey
  return { wC, wD, xC, yC, xD, yD, zx, zy, walras: p * zx + zy }
}

const numerator = (a: AuctionParams) => a.aC * a.eCy + a.aD * a.eDy
const denominator = (a: AuctionParams) => (1 - a.aC) * a.eCx + (1 - a.aD) * a.eDx

/** Equilibrium price p* = (a_C e^C_y + a_D e^D_y) / ((1 − a_C) e^C_x + (1 − a_D) e^D_x); null if E_x = 0 or E_y = 0. */
export function equilibriumPrice(a: AuctionParams): number | null {
  const { Ex, Ey } = totals(a)
  if (Ex <= 0 || Ey <= 0) return null
  const d = denominator(a)
  if (d <= 0) return null
  return numerator(a) / d
}

/** z_x(p) = (a_C e^C_y + a_D e^D_y)/p − ((1 − a_C) e^C_x + (1 − a_D) e^D_x) — the same as z_x from the demands. */
export const excessDemandX = (a: AuctionParams, p: number): number => numerator(a) / p - denominator(a)

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** Exact fraction "n/d" of p* when every a is a multiple of 0.05 and every endowment a multiple of 0.5; else null. */
export function equilibriumFraction(a: AuctionParams): string | null {
  const aI = [a.aC, a.aD].map((v) => Math.round(v * 20))
  const eI = [a.eCx, a.eCy, a.eDx, a.eDy].map((v) => Math.round(v * 2))
  const okA = [a.aC, a.aD].every((v, i) => Math.abs(v * 20 - aI[i]) < 1e-7)
  const okE = [a.eCx, a.eCy, a.eDx, a.eDy].every((v, i) => Math.abs(v * 2 - eI[i]) < 1e-7)
  if (!okA || !okE) return null
  const [aC, aD] = aI
  const [eCx, eCy, eDx, eDy] = eI
  const n = aC * eCy + aD * eDy
  const d = (20 - aC) * eCx + (20 - aD) * eDx
  if (d <= 0 || n < 0) return null
  const g = gcd(n, d) || 1
  return `${n / g}/${d / g}`
}

export type TatonnementResult =
  | { ok: true; p: number; step: number }
  | { ok: false; wouldBe: number }

/** One tâtonnement step p ← p + λ z_x(p); refused (not applied) if the new price leaves [0.05, 5]. */
export function tatonnementStep(a: AuctionParams, p: number, lambda: number): TatonnementResult {
  const step = lambda * excessDemandX(a, p)
  const next = p + step
  if (!(next >= AUCTION_P_RANGE[0] - 1e-12 && next <= AUCTION_P_RANGE[1] + 1e-12)) return { ok: false, wouldBe: next }
  return { ok: true, p: next, step }
}

/** True once the latest price equals (to 4 decimals) an earlier one although the market does not clear there. */
export function isCycling(a: AuctionParams, history: readonly number[]): boolean {
  if (history.length < 2) return false
  const last = history[history.length - 1]
  const key = (v: number) => v.toFixed(4)
  if (Math.abs(excessDemandX(a, last)) < CLEAR_TOL) return false
  return history.slice(0, -1).some((v) => key(v) === key(last))
}

export type ClearWord = 'excess demand' | 'excess supply' | 'clears'
export const clearWord = (z: number): ClearWord => (Math.abs(z) < CLEAR_TOL ? 'clears' : z > 0 ? 'excess demand' : 'excess supply')

/** Cobb–Douglas indifference curve through (x0, y0), as y = f(x), for weight a on x (undefined for zero coordinates). */
export function cdCurve(a: number, x0: number, y0: number): ((x: number) => number) | null {
  if (!(x0 > 0 && y0 > 0)) return null
  const w = a * Math.log(x0) + (1 - a) * Math.log(y0)
  return (x) => (x > 0 ? Math.exp((w - a * Math.log(x)) / (1 - a)) : Number.NaN)
}
