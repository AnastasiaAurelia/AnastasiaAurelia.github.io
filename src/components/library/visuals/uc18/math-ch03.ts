/** UC18 chapter 3 — Diamond–Dybvig maturity transformation and runs: pure maths for f3-2 … i3-2 (parity in __tests__/uc18-ch03-math.test.ts). */

export interface DDParams {
  pi: number
  R: number
  L: number
  gamma: number
}
export const DD_DEFAULT: DDParams = { pi: 0.5, R: 4, L: 0.25, gamma: 2 }

/** CRRA utility (log at γ = 1). */
export function crra(c: number, gamma: number): number {
  if (!(c > 0)) return NaN
  return gamma === 1 ? Math.log(c) : Math.pow(c, 1 - gamma) / (1 - gamma)
}
/** Certainty equivalent u⁻¹(U). NaN when U is outside the range of u. */
export function certEquiv(U: number, gamma: number): number {
  if (gamma === 1) return Math.exp(U)
  const v = (1 - gamma) * U
  return v > 0 ? Math.pow(v, 1 / (1 - gamma)) : NaN
}
/** Expected utility of the allocation (c1, c2). */
export const expUtility = (c1: number, c2: number, d: Pick<DDParams, 'pi' | 'gamma'>): number => (1 - d.pi) * crra(c1, d.gamma) + d.pi * crra(c2, d.gamma)

/* ───────── f3-2 / f3-3 (R = 4, L = 1/4, π = 1/2, u = −1/c) ───────── */

/** Autarky expected utility with long investment I for the running example. */
export const autarkyUtility = (I: number): number => -0.5 / (1 - 0.75 * I) - 0.5 / (1 + 3 * I)
export const F32_LEVELS = { market: -0.625, bank: -0.5625, narrow: -1 } as const
export const F32_CE = { autarky: 10 / 9, market: 1.6, bank: 1.7777777777777777, narrow: 1 } as const
export const resourceC2 = (c1: number): number => 8 - 4 * c1
/** Autarky allocation (c1, c2) for long investment I. */
export const autarkyPoint = (I: number, L = 0.25, R = 4): [number, number] => [1 - (1 - L) * I, 1 + (R - 1) * I]
/** c2 on the indifference curve U (u = −1/c, π = 1/2) at c1; NaN beyond the vertical asymptote. */
export function indifferenceRunning(U: number, c1: number): number {
  const d = -2 * U - 1 / c1 // 1/c2 = −2U − 1/c1 with π = 1/2 (U = −(1/2)/c1 − (1/2)/c2 ⇒ 1/c2 = −2U − 1/c1)
  return d > 1e-12 ? 1 / d : NaN
}

/* ───────── i3-1: contract design ───────── */

export interface Autarky {
  k: number
  I: number
  c1: number
  c2: number
  corner: 'store' | 'invest' | null
}

export function autarky(d: DDParams): Autarky {
  const { pi, R, L, gamma } = d
  const k = Math.pow((pi * (R - 1)) / ((1 - pi) * (1 - L)), 1 / gamma)
  let I: number
  let corner: Autarky['corner'] = null
  if (k <= 1) {
    I = 0
    corner = 'store'
  } else if (k >= R / L) {
    I = 1
    corner = 'invest'
  } else I = (k - 1) / (R - 1 + k * (1 - L))
  return { k, I, c1: 1 - (1 - L) * I, c2: 1 + (R - 1) * I, corner }
}

export interface Optimum {
  c1: number
  c2: number
  storage: number
  long: number
  ratio: number
}
export function optimum(d: DDParams): Optimum {
  const { pi, R, gamma } = d
  const c1 = 1 / (1 - pi + pi * Math.pow(R, 1 / gamma - 1))
  const c2 = Math.pow(R, 1 / gamma) * c1
  return { c1, c2, storage: (1 - pi) * c1, long: (pi * c2) / R, ratio: c2 / c1 }
}

export interface RunTest {
  /** R/L, null when L = 0 (unbounded). */
  RoverL: number | null
  runPossible: boolean
  /** Tipping point f̂; ≥ 1 means waiting is always best. */
  fHat: number
  /** Failure point f̄ = min(1, L c2/(R c1)). */
  fBar: number
}
export function runTest(c1: number, c2: number, R: number, L: number): RunTest {
  const RoverL = L > 0 ? R / L : null
  const runPossible = RoverL === null || c2 / c1 < RoverL
  const fHat = R > L ? (L * (c2 / c1 - 1)) / (R - L) : 1
  const fBar = Math.min(1, (L * c2) / (R * c1))
  return { RoverL, runPossible, fHat: runPossible ? Math.max(0, fHat) : Math.max(1, fHat), fBar }
}

export interface Design {
  autarky: Autarky
  opt: Optimum
  run: RunTest
  UA: number
  UM: number
  UB: number
  CEA: number
  CEM: number
  CEB: number
  /** Market price of the long asset p = 1/R. */
  price: number
}
export function design(d: DDParams): Design {
  const a = autarky(d)
  const o = optimum(d)
  const UA = expUtility(a.c1, a.c2, d)
  const UM = expUtility(1, d.R, d)
  const UB = expUtility(o.c1, o.c2, d)
  return { autarky: a, opt: o, run: runTest(o.c1, o.c2, d.R, d.L), UA, UM, UB, CEA: certEquiv(UA, d.gamma), CEM: certEquiv(UM, d.gamma), CEB: certEquiv(UB, d.gamma), price: 1 / d.R }
}

/** c2 on the indifference curve of expected utility U at c1 (CRRA, π, γ); NaN where undefined. */
export function indifferenceC2(U: number, c1: number, d: Pick<DDParams, 'pi' | 'gamma'>): number {
  const rest = (U - (1 - d.pi) * crra(c1, d.gamma)) / d.pi
  if (!Number.isFinite(rest)) return NaN
  if (d.gamma === 1) return Math.exp(rest)
  const v = (1 - d.gamma) * rest
  return v > 0 ? Math.pow(v, 1 / (1 - d.gamma)) : NaN
}

/* ───────── f3-4 ───────── */

/** Bank assets and claims at each date under no run / run (running example). */
export function runBars(c1 = 4 / 3, c2 = 8 / 3, pi = 0.5, R = 4, L = 0.25) {
  const y = (1 - pi) * c1
  const x = (pi * c2) / R
  const liq = x * L
  return {
    y,
    x,
    noRun: { t1Assets: y, t1Claims: (1 - pi) * c1, t2Assets: R * x, t2Claims: pi * c2 },
    run: { t1Storage: y, t1Liquidation: liq, t1Assets: y + liq, t1Claims: c1, shortfall: c1 - y - liq, paidFraction: (y + liq) / c1 },
  }
}

/* ───────── i3-2: withdrawal game ───────── */

export type Remedy = 'none' | 'suspension' | 'insurance' | 'lolr'

export interface Game {
  c1: number
  c2: number
  y: number
  x: number
  pi: number
  R: number
  L: number
  fBar: number
  /** Tipping point under the chosen remedy, null = none (waiting always best). */
  fHat: number | null
  /** Contract is not incentive compatible (c2 ≤ c1). */
  notIC: boolean
  /** y + x L: resources available in a full run. */
  fullRun: number
  fractionPaid: number
}

export function game(d: DDParams, remedy: Remedy, r: number): Game {
  const o = optimum(d)
  const { pi, R, L } = d
  const y = (1 - pi) * o.c1
  const x = (pi * o.c2) / R
  const fBar = Math.min(1, (L * o.c2) / (R * o.c1))
  let fHat: number | null = null
  if (remedy === 'none') {
    const f = R > L ? (L * (o.c2 / o.c1 - 1)) / (R - L) : 1
    fHat = f < 1 ? Math.max(0, f) : null
  } else if (remedy === 'lolr' && r > 1) {
    const f = (o.c2 / o.c1 - 1) / (r - 1)
    fHat = f < 1 ? Math.max(0, f) : null
  }
  return { c1: o.c1, c2: o.c2, y, x, pi, R, L, fBar, fHat, notIC: o.c2 <= o.c1, fullRun: y + x * L, fractionPaid: (y + x * L) / o.c1 }
}

/** Waiting payoff W(f); null = unbounded (limit at f = 1 from the left is +∞). */
export function waitPayoff(g: Game, remedy: Remedy, r: number, f: number): number | null {
  if (remedy === 'suspension' || remedy === 'insurance') return g.c2
  if (remedy === 'lolr') {
    if (r * f * g.c1 > g.c2 + 1e-12) return 0
    if (f >= 1 - 1e-12) return g.c2 - r * g.c1 > 1e-12 ? null : g.c2 - r * g.c1 < -1e-12 ? 0 : null
    return (g.c2 - r * f * g.c1) / (1 - f)
  }
  if (f <= g.fBar + 1e-12) {
    if (f === 0) return g.c2
    if (f >= 1 - 1e-12) return null
    return (g.c2 - (f * g.c1 * g.R) / g.L) / (1 - f)
  }
  return 0
}

/** Withdrawing payoff V(f). */
export function withdrawPayoff(g: Game, remedy: Remedy, f: number): number {
  if (remedy === 'suspension') {
    const w = 1 - g.pi + g.pi * f
    const share = (1 - g.pi) / w
    return g.c1 * share + g.c2 * (1 - share)
  }
  if (remedy === 'insurance' || remedy === 'lolr') return g.c1
  if (f <= g.fBar + 1e-12) return g.c1
  return (g.y + g.x * g.L) / (1 - g.pi + g.pi * f)
}

/** Maximal f-intervals on which waiting is (weakly) best, from a fine grid (for the green/red backdrop). */
export function waitRegions(g: Game, remedy: Remedy, r: number, n = 400): { from: number; to: number; wait: boolean }[] {
  const out: { from: number; to: number; wait: boolean }[] = []
  for (let i = 0; i < n; i++) {
    const a = i / n
    const m = (i + 0.5) / n
    const w = waitPayoff(g, remedy, r, m)
    const wait = w === null || w >= withdrawPayoff(g, remedy, m) - 1e-12
    const last = out[out.length - 1]
    if (last && last.wait === wait) last.to = (i + 1) / n
    else out.push({ from: a, to: (i + 1) / n, wait })
  }
  return out
}
