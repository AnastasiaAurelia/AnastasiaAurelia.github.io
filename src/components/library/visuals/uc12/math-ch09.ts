import { mortgageSchedule } from './math-ch08'

/**
 * Pure maths for UC12 chapter 9 (f9-1 … f9-5, i9-1, i9-2): floater / inverse floater, the subprime waterfall, the
 * best-of-three hedged bet, one-step mortgage replication, dynamic hedging of a short mortgage position on the
 * interest-rate tree, and average life. No React; checked against the chapter's Python verification.
 */

/* ───────────── f9-1: floater and inverse floater ───────────── */

export const POOL_PAYMENT = 1200
export const floater = (r: number): number => Math.min(Math.max(600 + 100 * (r - 5), 0), 1200)
export const inverseFloater = (r: number): number => POOL_PAYMENT - floater(r)

/* ───────────── i9-1: subprime waterfall ───────────── */

export interface Tranche {
  name: 'Excess spread' | 'Overcollateralization' | 'BBB' | 'A' | 'AA' | 'AAA'
  short: string
  size: number
  attach: number
  detach: number
}
/** Capital structure from the bottom with excess spread E (percent of the pool). */
export function structure(E: number): Tranche[] {
  const parts: [Tranche['name'], string, number][] = [
    ['Excess spread', 'excess spread', E],
    ['Overcollateralization', 'OC', 2],
    ['BBB', 'BBB', 5],
    ['A', 'A', 5],
    ['AA', 'AA', 7],
    ['AAA', 'AAA', 81],
  ]
  let a = 0
  return parts.map(([name, short, size]) => {
    const t = { name, short, size, attach: a, detach: a + size }
    a += size
    return t
  })
}

export interface WaterfallParams {
  f: number
  lambda: number
  E: number
  refi: boolean
}
export const WATERFALL_DEFAULTS: WaterfallParams = { f: 40, lambda: 40, E: 6, refi: false }

export interface TrancheLoss extends Tranche {
  loss: number
  fraction: number
  /** Default rate (percent) at which the tranche first loses; null = never. */
  threshold: number | null
}
export function waterfall(p: WaterfallParams): { L: number; rows: TrancheLoss[]; zeroSeverity: boolean } {
  const s = p.refi ? 0.3 : 1
  const L = (p.f / 100) * (p.lambda / 100) * s * 100
  const rows = structure(p.E).map((t) => {
    const loss = Math.min(Math.max(L - t.attach, 0), t.size)
    const denom = 100 * (p.lambda / 100) * s
    const th = denom > 0 ? (t.attach / denom) * 100 : null
    return { ...t, loss, fraction: t.size > 0 ? loss / t.size : 0, threshold: th !== null && th <= 100 ? th : null }
  })
  return { L, rows, zeroSeverity: p.lambda === 0 }
}

/* ───────────── f9-3: hedged best-of-three ───────────── */

export const BET_P = 0.6
export const BET_STAKE = 100
/** V(a, b): marked value of the fan's series bet at score (a, b). */
export function betValue(a: number, b: number, p = BET_P): number {
  if (a === 2) return BET_STAKE
  if (b === 2) return -BET_STAKE
  return p * betValue(a + 1, b, p) + (1 - p) * betValue(a, b + 1, p)
}
/** One-game bookie bet at (a, b): amount lost if the Yankees win and amount won if the Phillies win. */
export function betAt(a: number, b: number): { lose: number; win: number } {
  const v = betValue(a, b)
  return { lose: betValue(a + 1, b) - v, win: v - betValue(a, b + 1) }
}
export interface BetPath {
  path: string
  leaf: number
  bets: number[]
  total: number
}
/** All six paths of the unrecombined tree with the running total (fan payoff plus bookie bets). */
export function betPaths(): BetPath[] {
  const out: BetPath[] = []
  const rec = (a: number, b: number, pnl: number, path: string, bets: number[]) => {
    if (a === 2 || b === 2) {
      const leaf = a === 2 ? BET_STAKE : -BET_STAKE
      out.push({ path, leaf, bets, total: pnl + leaf })
      return
    }
    const h = betAt(a, b)
    rec(a + 1, b, pnl - h.lose, `${path}Y`, [...bets, -h.lose])
    rec(a, b + 1, pnl + h.win, `${path}P`, [...bets, h.win])
  }
  rec(0, 0, 0, '', [])
  return out
}

/* ───────────── i9-2, f9-4: dynamic hedging of a short mortgage position ───────────── */

export interface HedgeParams {
  r0: number
  sigma: number
  M: number
  c: number
  N: number
}
export const HEDGE_DEFAULTS: HedgeParams = { r0: 6, sigma: 20, M: 8, c: 9, N: 30 }

export interface HedgeModel {
  N: number
  X: number
  B: number[]
  /** r[t][j] (fraction), V optimal value, Vn never-prepay value, Vb long bond value; indexed [t][j], t = 0..N. */
  r: number[][]
  V: number[][]
  Vn: number[][]
  Vb: number[][]
  /** prepay[t][j] (t < N). */
  prepay: boolean[][]
  c: number
}

export function hedgeModel(p: HedgeParams): HedgeModel {
  const N = p.N
  const M = p.M / 100
  const sigma = p.sigma / 100
  const r0 = p.r0 / 100
  const { X, B } = mortgageSchedule(M, N)
  const grid = (): number[][] => Array.from({ length: N + 1 }, (_, t) => new Array<number>(t + 1).fill(0))
  const r = grid()
  const V = grid()
  const Vn = grid()
  const Vb = grid()
  const prepay: boolean[][] = Array.from({ length: N + 1 }, (_, t) => new Array<boolean>(t + 1).fill(false))
  for (let t = 0; t <= N; t++) for (let j = 0; j <= t; j++) r[t][j] = r0 * Math.exp(sigma * (2 * j - t))
  for (let t = N - 1; t >= 0; t--)
    for (let j = 0; j <= t; j++) {
      const cont = (X + 0.5 * (V[t + 1][j + 1] + V[t + 1][j])) / (1 + r[t][j])
      prepay[t][j] = cont >= B[t]
      V[t][j] = Math.min(B[t], cont)
      Vn[t][j] = (X + 0.5 * (Vn[t + 1][j + 1] + Vn[t + 1][j])) / (1 + r[t][j])
      Vb[t][j] = (p.c + (t + 1 === N ? 100 : 0) + 0.5 * (Vb[t + 1][j + 1] + Vb[t + 1][j])) / (1 + r[t][j])
    }
  return { N, X, B, r, V, Vn, Vb, prepay, c: p.c }
}

export interface HedgeNode {
  t: number
  j: number
  rate: number
  value: number
  /** Cash needed next year in the up and down states. */
  cu: number
  cd: number
  bu: number
  bd: number
  xL: number
  longDollars: number
  shortDollars: number
  /** True when the long bond cannot hedge (bu = bd). */
  noRisk: boolean
}
/** Holdings at a node that is neither prepaid nor matured. */
export function hedgeAt(m: HedgeModel, t: number, j: number): HedgeNode {
  const r = m.r[t][j]
  const cu = m.X + m.V[t + 1][j + 1]
  const cd = m.X + m.V[t + 1][j]
  const last = t + 1 === m.N
  const bu = m.c + (last ? 100 : m.Vb[t + 1][j + 1])
  const bd = m.c + (last ? 100 : m.Vb[t + 1][j])
  const noRisk = Math.abs(bd - bu) < 1e-10
  const xL = noRisk ? 0 : (cd - cu) / (bd - bu)
  const S = (cu - xL * bu) / (1 + r)
  return { t, j, rate: r, value: m.V[t][j], cu, cd, bu, bd, xL, longDollars: xL * m.Vb[t][j], shortDollars: S, noRisk }
}

export interface LedgerRow {
  /** Date of the node the move started from. */
  t: number
  rate: number
  move: 'up' | 'down'
  /** Payment made at the end of the year (X, plus the balance if the successor is a prepay node). */
  payment: number
  before: number
  after: number
  added: number
}
/** Ledger of a path (moves: 1 = up, 0 = down) up to the first closed node. */
export function walkPath(m: HedgeModel, moves: number[]): { ledger: LedgerRow[]; t: number; j: number; status: 'continuing' | 'prepaid' | 'matured'; delivered: number | null; added: number } {
  let t = 0
  let j = 0
  const ledger: LedgerRow[] = []
  let total = 0
  for (const mv of moves) {
    const h = hedgeAt(m, t, j)
    const b = mv ? h.bu : h.bd
    const need = mv ? h.cu : h.cd
    const hold = h.xL * b + h.shortDollars * (1 + h.rate)
    const nj = j + (mv ? 1 : 0)
    const prepaidNext = t + 1 < m.N && m.prepay[t + 1][nj]
    const payment = m.X + (prepaidNext ? m.B[t + 1] : 0)
    const added = hold - need
    total += added
    ledger.push({ t, rate: h.rate, move: mv ? 'up' : 'down', payment, before: h.value, after: prepaidNext ? 0 : m.V[t + 1][nj], added })
    t += 1
    j = nj
  }
  const prepaid = t < m.N && m.prepay[t][j]
  return {
    ledger,
    t,
    j,
    status: t >= m.N ? 'matured' : prepaid ? 'prepaid' : 'continuing',
    delivered: prepaid ? m.X + m.B[t] : null,
    added: total,
  }
}

/** One-step construction of f9-4 at the root: up/down payoffs of the pieces (default mortgage, 30-year, 9 percent bond). */
export function oneStep(m: HedgeModel): { up: number; down: number; longUp: number; longDown: number; xL: number; shortPayoff: number; gapTarget: number; gapLong: number; target: [number, number]; longPoint: [number, number]; cost: number; longCost: number; shortCost: number } {
  const h = hedgeAt(m, 0, 0)
  const shortPayoff = h.shortDollars * (1 + h.rate)
  return {
    up: m.r[1][1],
    down: m.r[1][0],
    longUp: h.bu,
    longDown: h.bd,
    xL: h.xL,
    shortPayoff,
    gapTarget: h.cd - h.cu,
    gapLong: h.bd - h.bu,
    target: [h.cu, h.cd],
    longPoint: [h.xL * h.bu, h.xL * h.bd],
    cost: h.value,
    longCost: h.longDollars,
    shortCost: h.shortDollars,
  }
}

/* ───────────── f9-5: average life ───────────── */

export interface AvgLife {
  pv: number
  weights: number[]
  life: number
}
/** Present-value weights and average life of cash flows C_1 … C_n at flat rate r (fraction). */
export function averageLife(cash: number[], r: number): AvgLife {
  const pv = cash.map((c, i) => c / Math.pow(1 + r, i + 1))
  const total = pv.reduce((a, b) => a + b, 0)
  const weights = pv.map((x) => x / total)
  return { pv: total, weights, life: weights.reduce((s, w, i) => s + w * (i + 1), 0) }
}
export const bondFlows = (coupon: number, years: number): number[] => Array.from({ length: years }, (_, i) => coupon + (i === years - 1 ? 100 : 0))
export const annuityFlows = (X: number, years: number): number[] => new Array<number>(years).fill(X)
