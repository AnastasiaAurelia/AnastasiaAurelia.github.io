/**
 * Pure maths for UC12 chapter 10 (f10-1 … f10-4, i10-1, i10-2): Bernoulli's certainty equivalent, mixing two assets,
 * the two-risky-asset frontier with a riskless rate (Tobin's tangency fund), the security market line of the
 * three-state economy, the marginal Sharpe ratio and the overlapping-generations land tree. No React; every number is
 * checked against the chapter's Python verification.
 */

/* ───────────── f10-1: certainty equivalent of a 50/50 gamble under ln x ───────────── */

export const GAMBLE = { xA: 50, xB: 150 } as const

export interface Certainty {
  uA: number
  uB: number
  mean: number
  expectedUtility: number
  uOfMean: number
  ce: number
  premium: number
}

export function logGamble(xA: number = GAMBLE.xA, xB: number = GAMBLE.xB): Certainty {
  const uA = Math.log(xA)
  const uB = Math.log(xB)
  const eu = (uA + uB) / 2
  const mean = (xA + xB) / 2
  const ce = Math.exp(eu)
  return { uA, uB, mean, expectedUtility: eu, uOfMean: Math.log(mean), ce, premium: mean - ce }
}

/* ───────────── f10-2: mixing Y (6 %, 10 %) and X (12 %, 30 %) ───────────── */

export const MIX = { meanY: 6, sdY: 10, meanX: 12, sdX: 30 } as const
export const MIX_RHOS = [-1, -0.5, 0, 0.5, 1] as const

/** Mean (percent) of the mix with fraction t in X. */
export const mixMean = (t: number): number => MIX.meanY + (MIX.meanX - MIX.meanY) * t

/** Standard deviation (percent) of the mix with fraction t in X and correlation rho. */
export function mixSd(t: number, rho: number): number {
  const sx = MIX.sdX / 100
  const sy = MIX.sdY / 100
  const v = t * t * sx * sx + (1 - t) * (1 - t) * sy * sy + 2 * t * (1 - t) * rho * sx * sy
  return 100 * Math.sqrt(Math.max(0, v))
}

/** The curve for one correlation: t = 0, 0.01, …, 1 as (sd percent, mean percent). */
export function mixCurve(rho: number): [number, number][] {
  return Array.from({ length: 101 }, (_, i) => {
    const t = i / 100
    return [mixSd(t, rho), mixMean(t)] as [number, number]
  })
}

/** Minimum-variance fraction in X for independent assets: sy² / (sx² + sy²). */
export const minVarianceT = (): number => MIX.sdY ** 2 / (MIX.sdX ** 2 + MIX.sdY ** 2)
/** Riskless mix at rho = -1: t = sy / (sx + sy). */
export const risklessT = (): number => MIX.sdY / (MIX.sdX + MIX.sdY)

/* ───────────── i10-1: Tobin's diagram ───────────── */

export interface TobinParams {
  mu1: number
  s1: number
  mu2: number
  s2: number
  rho: number
  rf: number
  alpha: number
}
export const TOBIN_DEFAULTS: TobinParams = { mu1: 8, s1: 15, mu2: 14, s2: 30, rho: 0.2, rf: 3, alpha: 2 }

export interface FrontierPoint {
  /** Weight in asset 1. */
  a: number
  /** Standard deviation, percent. */
  sd: number
  /** Mean, percent. */
  mean: number
  efficient: boolean
}

export interface Tangency {
  w1: number
  w2: number
  /** Mean and standard deviation, percent. */
  mean: number
  sd: number
  sharpe: number
}

export interface Investor {
  /** Fraction of wealth in the fund; the bank holds 1 − t (negative = borrowing). */
  t: number
  bank: number
  h1: number
  h2: number
  mean: number
  sd: number
  leveraged: boolean
  /** Amount borrowed per dollar when t > 1, else 0. */
  borrowing: number
}

export interface TobinResult {
  frontier: FrontierPoint[]
  minVar: { w1: number; w2: number; mean: number; sd: number }
  sharpe1: number
  sharpe2: number
  tangency: Tangency | null
  investor: Investor | null
  /** Indifference curve of the investor as (sd percent, mean percent), sd from 0 to 60. */
  indifference: [number, number][]
  /** Worded reason when there is no tangency fund. */
  message: string | null
}

export const NO_TANGENCY = 'No tangency fund: the riskless rate is at or above the minimum-variance return; mean-variance investors would short the risky assets.'

const SD_MAX = 60

export function tobin(p: TobinParams): TobinResult {
  const s1 = p.s1 / 100
  const s2 = p.s2 / 100
  const mu1 = p.mu1 / 100
  const mu2 = p.mu2 / 100
  const rf = p.rf / 100
  const A = s1 * s1
  const C = s2 * s2
  const B = p.rho * s1 * s2
  const det = A * C - B * B
  // Σ⁻¹ m
  const m1 = mu1 - rf
  const m2 = mu2 - rf
  const z1 = (C * m1 - B * m2) / det
  const z2 = (-B * m1 + A * m2) / det
  // minimum-variance portfolio
  const mvDen = A + C - 2 * B
  const mv1 = (C - B) / mvDen
  const mv2 = 1 - mv1
  const mvMean = mv1 * mu1 + mv2 * mu2
  const mvVar = mv1 * mv1 * A + mv2 * mv2 * C + 2 * mv1 * mv2 * B
  const frontier: FrontierPoint[] = []
  for (let i = 0; i <= 600; i++) {
    const a = -1 + i * 0.005
    const mean = a * mu1 + (1 - a) * mu2
    const v = a * a * A + (1 - a) * (1 - a) * C + 2 * a * (1 - a) * B
    frontier.push({ a, sd: 100 * Math.sqrt(Math.max(0, v)), mean: 100 * mean, efficient: mean >= mvMean - 1e-12 })
  }
  const sharpe1 = (mu1 - rf) / s1
  const sharpe2 = (mu2 - rf) / s2
  const base = {
    frontier,
    minVar: { w1: mv1, w2: mv2, mean: 100 * mvMean, sd: 100 * Math.sqrt(mvVar) },
    sharpe1,
    sharpe2,
  }
  const zs = z1 + z2
  if (!(zs > 1e-12)) return { ...base, tangency: null, investor: null, indifference: [], message: NO_TANGENCY }
  const w1 = z1 / zs
  const w2 = z2 / zs
  const muT = w1 * mu1 + w2 * mu2
  const vT = w1 * w1 * A + w2 * w2 * C + 2 * w1 * w2 * B
  if (!(muT - rf > 1e-12) || !(vT > 0)) return { ...base, tangency: null, investor: null, indifference: [], message: NO_TANGENCY }
  const sdT = Math.sqrt(vT)
  const tangency: Tangency = { w1, w2, mean: 100 * muT, sd: 100 * sdT, sharpe: (muT - rf) / sdT }
  const t = (muT - rf) / (2 * (p.alpha) * vT)
  const invMean = rf + t * (muT - rf)
  const invSd = t * sdT
  const investor: Investor = {
    t,
    bank: 1 - t,
    h1: t * w1,
    h2: t * w2,
    mean: 100 * invMean,
    sd: 100 * invSd,
    leveraged: t > 1,
    borrowing: t > 1 ? t - 1 : 0,
  }
  const u0 = invMean - p.alpha * invSd * invSd
  const indifference: [number, number][] = Array.from({ length: 121 }, (_, i) => {
    const sd = (i * SD_MAX) / 120
    return [sd, 100 * (u0 + (p.alpha * sd * sd) / 10000)] as [number, number]
  })
  return { ...base, tangency, investor, indifference, message: null }
}

/** Capital market line: expected return (percent) at standard deviation sd (percent). */
export const capitalMarketLine = (rf: number, sharpe: number, sd: number): number => rf + sharpe * sd

/* ───────────── f10-3: security market line in the three-state economy ───────────── */

export const STATE_PROBS = [0.25, 0.25, 0.5] as const
export const STATE_PRICES = [0.25, 0.2, 0.2] as const
export const MARKET = [200, 280, 440] as const
export const PAYOFFS: { key: string; label: string; payoff: [number, number, number] }[] = [
  { key: 'bond', label: 'bond', payoff: [1, 1, 1] },
  { key: 'Z', label: 'Z (start-up)', payoff: [0, 100, 30] },
  { key: 'A', label: 'A', payoff: [50, 100, 75] },
  { key: 'G', label: 'G (industrial)', payoff: [30, 40, 45] },
  { key: 'M', label: 'M', payoff: [200, 280, 440] },
  { key: 'B', label: 'B', payoff: [150, 180, 365] },
  { key: 'H', label: 'H (insurance)', payoff: [100, 50, 0] },
]

export interface SmlPoint {
  key: string
  label: string
  price: number
  /** Expected gross return per dollar. */
  expected: number
  beta: number
  sd: number
}

const ex = (v: readonly number[]): number => v.reduce((s, x, i) => s + STATE_PROBS[i] * x, 0)

export function smlEconomy(): { r0: number; marketPrice: number; marketReturn: number; slope: number; points: SmlPoint[] } {
  const price = (x: readonly number[]): number => x.reduce((s, v, i) => s + STATE_PRICES[i] * v, 0)
  const r0 = 1 / price([1, 1, 1])
  const marketPrice = price(MARKET)
  const rM = MARKET.map((m) => m / marketPrice)
  const eM = ex(rM)
  const varM = ex(rM.map((r) => (r - eM) ** 2))
  const points = PAYOFFS.map((q) => {
    const pr = price(q.payoff)
    const r = q.payoff.map((v) => v / pr)
    const e = ex(r)
    const cov = ex(r.map((v, i) => (v - e) * (rM[i] - eM)))
    return { key: q.key, label: q.label, price: pr, expected: e, beta: cov / varM, sd: Math.sqrt(ex(r.map((v) => (v - e) ** 2))) }
  })
  return { r0, marketPrice, marketReturn: eM, slope: eM - r0, points }
}

/* ───────────── i10-2: marginal Sharpe ratio ───────────── */

export interface SharpeParams {
  muM: number
  sM: number
  muH: number
  sH: number
  rho: number
}
export const SHARPE_DEFAULTS: SharpeParams = { muM: 5, sM: 16, muH: 3, sH: 15, rho: 0.1 }

export type Verdict = 'raises' | 'lowers' | 'neutral'

export interface SharpeResult {
  SM: number
  SH: number
  threshold: number
  slope: number
  /** null when the denominator is not positive (the optimal mix shorts the market). */
  wStar: number | null
  sStar: number
  verdict: Verdict
  curve: [number, number][]
}

export function sharpeAt(p: SharpeParams, w: number): number {
  const muM = p.muM / 100
  const sM = p.sM / 100
  const muH = p.muH / 100
  const sH = p.sH / 100
  return (muM + w * muH) / Math.sqrt(sM * sM + 2 * w * p.rho * sM * sH + w * w * sH * sH)
}

export function marginalSharpe(p: SharpeParams): SharpeResult {
  const muM = p.muM / 100
  const sM = p.sM / 100
  const muH = p.muH / 100
  const sH = p.sH / 100
  const SM = muM / sM
  const SH = muH / sH
  const threshold = p.rho * SM
  const slope = (muH - p.rho * sH * SM) / sM
  const den = muM * sH * sH - p.rho * sM * sH * muH
  const wStar = den > 1e-15 ? (muH * sM * sM - p.rho * sM * sH * muM) / den : null
  const sStar = Math.sqrt(Math.max(0, (SM * SM + SH * SH - 2 * p.rho * SM * SH) / (1 - p.rho * p.rho)))
  const diff = SH - threshold
  const verdict: Verdict = Math.abs(diff) < 1e-12 ? 'neutral' : diff > 0 ? 'raises' : 'lowers'
  const curve: [number, number][] = Array.from({ length: 301 }, (_, i) => {
    const w = -1 + i * 0.01
    return [w, sharpeAt(p, w)] as [number, number]
  })
  return { SM, SH, threshold, slope, wStar, sStar, verdict, curve }
}

/* ───────────── f10-4: land in the overlapping-generations economy ───────────── */

export const ARROW_UP = 3 / 20
export const ARROW_DOWN = 3 / 5

export interface OlgNode {
  id: string
  date: 1 | 2 | 3
  d: number
  wage: number
  land: number
  young: number
  old: number
}

const olgNode = (id: string, date: 1 | 2 | 3, d: number): OlgNode => ({ id, date, d, wage: 3 * d, land: 1.5 * d, young: 1.5 * d, old: 2.5 * d })

export const OLG_NODES: OlgNode[] = [
  olgNode('1', 1, 1),
  olgNode('2u', 2, 2),
  olgNode('2d', 2, 0.5),
  olgNode('3uu', 3, 4),
  olgNode('3m', 3, 1),
  olgNode('3dd', 3, 0.25),
]

/** Land price per dividend from the Arrow-price equation p = ψu (2 + 2p) + ψd (1/2 + p/2). */
export const landPricePerDividend = (): number => {
  const k = ARROW_UP * 2 + ARROW_DOWN * 0.5
  return k / (1 - k)
}

export function olgSummary(): { bond: number; r: number; landUp: number; landDown: number; landExpected: number; premium: number; perProbUp: number; perProbDown: number } {
  const bond = ARROW_UP + ARROW_DOWN
  const r = 1 / bond
  const landUp = (5 / 1.5)
  const landDown = 1.25 / 1.5
  const landExpected = 0.5 * landUp + 0.5 * landDown
  return { bond, r, landUp, landDown, landExpected, premium: landExpected - r, perProbUp: ARROW_UP / 0.5, perProbDown: ARROW_DOWN / 0.5 }
}

/** Fraction text for multiples of 1/16 ("3/2", "5/8", "12"); decimals otherwise. */
export function fracText(x: number): string {
  for (const den of [1, 2, 4, 8, 16]) {
    const n = x * den
    if (Math.abs(n - Math.round(n)) < 1e-9) {
      const num = Math.round(n)
      return den === 1 ? String(num) : `${num}/${den}`
    }
  }
  return String(Number(x.toFixed(4)))
}
