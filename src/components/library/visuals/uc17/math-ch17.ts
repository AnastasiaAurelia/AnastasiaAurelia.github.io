/** UC17 chapter 17 — pure maths for f17-1 … f17-5, i17-1 and i17-2 (decision making under uncertainty). */

export type Pt = [number, number]

/* ───────────── f17-1 / f17-2: the coin bet, wealth 0 or 225 with probability 1/2, start 100 ───────────── */

export const sqrtU = (w: number): number => Math.sqrt(w)
export const F171 = {
  a: [100, 10] as Pt,
  b: [225, 15] as Pt,
  c: [112.5, 7.5] as Pt,
  d: [112.5, Math.sqrt(112.5)] as Pt,
  e: [56.25, 7.5] as Pt,
  /** Certainty equivalent, risk premium (EV − CE) and the amount paid to avoid the bet (w0 − CE). */
  CE: 56.25,
  riskPremium: 112.5 - 56.25,
  payToAvoid: 100 - 56.25,
}
export const chordU = (w: number): number => w / 15

export const lin = (w: number): number => 0.1 * w
export const conv = (w: number): number => (w * w) / 1000
export const F172 = [
  { name: 'Risk aversion', u: sqrtU, a: 10, b: 15, c: 7.5, ymax: 16, ticks: [7.5, 10, 15] },
  { name: 'Risk neutrality', u: lin, a: 10, b: 22.5, c: 11.25, ymax: 24, ticks: [10, 11.25, 22.5] },
  { name: 'Risk loving', u: conv, a: 10, b: 50.625, c: 25.3125, ymax: 58, ticks: [10, 25.3125, 50.625] },
] as const

/* ───────────── i17-1: u(w) = w^rho, two-outcome bet ───────────── */

export interface I171Input {
  rho: number
  w0: number
  L: number
  G: number
  p: number
}
export const I171_DEFAULT: I171Input = { rho: 0.5, w0: 100, L: 100, G: 125, p: 0.5 }

export type Decision = 'accept' | 'indifferent' | 'refuse'
export interface I171Out {
  wL: number
  wG: number
  EV: number
  EU: number
  CE: number
  RP: number
  payToAvoid: number
  gain: number
  u0: number
  decision: Decision
  degenerate: boolean
  attitude: 'risk averse' | 'risk neutral' | 'risk loving'
}

const pw = (w: number, rho: number): number => (w <= 0 ? 0 : w ** rho)

export function lottery(i: I171Input): I171Out {
  const wL = i.w0 - i.L
  const wG = i.w0 + i.G
  const EV = (1 - i.p) * wL + i.p * wG
  const EU = (1 - i.p) * pw(wL, i.rho) + i.p * pw(wG, i.rho)
  const CE = EU ** (1 / i.rho)
  const RP = EV - CE
  const u0 = pw(i.w0, i.rho)
  const decision: Decision = Math.abs(CE - i.w0) < 0.005 ? 'indifferent' : EU > u0 ? 'accept' : 'refuse'
  return {
    wL,
    wG,
    EV,
    EU,
    CE,
    RP,
    payToAvoid: i.w0 - CE,
    gain: EV - i.w0,
    u0,
    decision,
    degenerate: i.p <= 0 || i.p >= 1 || (i.L === 0 && i.G === 0),
    attitude: i.rho < 1 ? 'risk averse' : i.rho === 1 ? 'risk neutral' : 'risk loving',
  }
}

/** Four significant figures, but never dropping integer digits above 1000 (25312.5 stays readable). */
export const sig4 = (v: number): string => (Math.abs(v) >= 1000 ? v.toFixed(1) : v.toPrecision(4))

/* ───────────── f17-3: risk premium for full insurance, u = √c, p = 0.01 ───────────── */

export const P_ACC = 0.01
export const riskPremium = (w: number, L: number, p = P_ACC): number => w - p * L - (p * Math.sqrt(w - L) + (1 - p) * Math.sqrt(w)) ** 2
export const F173_LEFT: [number, number][] = [[0, 0], [5000, 1.65], [10000, 7.11], [20000, 33.97], [30000, 99.0], [35000, 165.49], [39000, 280.67]]
export const F173_RIGHT: [number, number][] = [[31000, 206.56], [40000, 99.0], [60000, 50.96], [90000, 30.0], [160000, 15.4], [200000, 12.06]]

/* ───────────── i17-2: insurance calculator ───────────── */

export type UtilKind = 'sqrt' | 'log' | 'linear'
export const utility = (k: UtilKind, c: number): number => (k === 'sqrt' ? Math.sqrt(Math.max(0, c)) : k === 'log' ? (c > 0 ? Math.log(c) : Number.NaN) : c)
export const inverse = (k: UtilKind, u: number): number => (k === 'sqrt' ? u * u : k === 'log' ? Math.exp(u) : u)

export interface I172Input {
  w: number
  L: number
  p: number
  x: number
  kind: UtilKind
}
export const I172_DEFAULT: I172Input = { w: 40000, L: 30000, p: 0.01, x: 300, kind: 'sqrt' }

export interface I172Out {
  /** Log utility with L = w: the accident state has income 0 and ln 0 is undefined. */
  logWipeout: boolean
  noRisk: boolean
  premiumTooHigh: boolean
  EU0: number
  EU1: number
  CE: number
  xmax: number
  F: number
  RP: number
  /** 100·RP/F, or NaN when F = 0 (shown as "n/a"). */
  rpPct: number
  decision: 'buy' | 'indifferent' | 'do not buy' | 'none'
}

export function insurance(i: I172Input): I172Out {
  const F = i.p * i.L
  const noRisk = i.p <= 0 || i.L <= 0
  const logWipeout = i.kind === 'log' && i.L >= i.w && i.p > 0
  const premiumTooHigh = i.x >= i.w
  if (logWipeout) {
    return { logWipeout, noRisk, premiumTooHigh, EU0: Number.NaN, EU1: premiumTooHigh ? Number.NaN : utility('log', i.w - i.x), CE: Number.NaN, xmax: Number.NaN, F, RP: Number.NaN, rpPct: Number.NaN, decision: premiumTooHigh ? 'none' : 'buy' }
  }
  const EU0 = i.p * utility(i.kind, i.w - i.L) + (1 - i.p) * utility(i.kind, i.w)
  const CE = inverse(i.kind, EU0)
  const xmax = i.w - CE
  const RP = xmax - F
  const EU1 = premiumTooHigh ? Number.NaN : utility(i.kind, i.w - i.x)
  let decision: I172Out['decision'] = 'none'
  if (!premiumTooHigh) decision = Math.abs(i.x - xmax) < 0.5 ? 'indifferent' : EU1 > EU0 ? 'buy' : 'do not buy'
  return { logWipeout, noRisk, premiumTooHigh, EU0, EU1, CE, xmax, F, RP, rpPct: F > 0 ? (100 * RP) / F : Number.NaN, decision }
}

/* ───────────── f17-4: pooling independent policies ───────────── */

export const CLAIM = 30000
export function binomialPmf(n: number, p: number, k: number): number {
  let lg = 0
  for (let j = 1; j <= k; j++) lg += Math.log(n - k + j) - Math.log(j)
  return Math.exp(lg + k * Math.log(p) + (n - k) * Math.log(1 - p))
}
export const poolSd = (n: number): number => CLAIM * Math.sqrt((P_ACC * (1 - P_ACC)) / n)

export interface PoolPanel {
  n: number
  title: string
  sd: number
  /** Axis maximum and y maximum. */
  xMax: number
  yMax: number
  /** Bars: average payout (dollars) and probability. */
  bars: Pt[]
}
const poolBars = (n: number, kMax: number, floor = 0): Pt[] => {
  const out: Pt[] = []
  for (let k = 0; k <= kMax; k++) {
    const pr = binomialPmf(n, P_ACC, k)
    if (pr >= floor) out.push([(CLAIM * k) / n, pr])
  }
  return out
}
export const F174: PoolPanel[] = [
  { n: 1, title: 'n = 1, sd = $2,985', sd: poolSd(1), xMax: 30000, yMax: 1, bars: poolBars(1, 1) },
  { n: 10, title: 'n = 10, sd = $944', sd: poolSd(10), xMax: 6000, yMax: 1, bars: poolBars(10, 2) },
  { n: 100, title: 'n = 100, sd = $299', sd: poolSd(100), xMax: 1500, yMax: 0.4, bars: poolBars(100, 5) },
  { n: 1000, title: 'n = 1000, sd = $94', sd: poolSd(1000), xMax: 700, yMax: 0.14, bars: poolBars(1000, 40, 0.001) },
]

/* ───────────── f17-5: Friedman–Savage, w in thousands ───────────── */

export const fs = (w: number): number => w - 0.06 * w * w + (0.004 / 3) * w ** 3
export const F175 = {
  inflection: 15,
  low: { lo: 2, hi: 10, mid: 6 },
  high: { lo: 18, hi: 26, mid: 22 },
}
/** Chord midpoint (expected wealth, expected utility) of a fair gamble between lo and hi. */
export const chordMid = (lo: number, hi: number): Pt => [(lo + hi) / 2, (fs(lo) + fs(hi)) / 2]
