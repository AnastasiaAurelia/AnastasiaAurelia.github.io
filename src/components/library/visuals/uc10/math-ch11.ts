/**
 * UC10 chapter 11 — pure mathematics for learning curves, nonlinear building blocks and the sector test bench:
 * learning-curve strength and cost (f11-1, i11-1, f11-3) and the Euler test-bench model of the VCR product
 * (i11-2, f11-4; dt = 1/128 year).
 */

/* ───────────── learning curve ───────────── */

/** Strength γ = ln(1 − f) / ln 2 (0 for f = 0; f must be below 1). */
export const gamma = (f: number) => (f <= 0 ? 0 : Math.log(1 - f) / Math.LN2)

/** Pure power law C = C0 (E/E0)^γ. */
export const powerCost = (C0: number, E0: number, f: number, E: number) => C0 * Math.pow(E / E0, gamma(f))

/** Cost with an optional floor: Cmin + (C0 − Cmin) (E/E0)^γ. */
export const costWithFloor = (C0: number, Cmin: number, E0: number, f: number, E: number) => Cmin + (C0 - Cmin) * Math.pow(E / E0, gamma(f))

/** Cost at doubling j of the figure f11-1: 1000 (1 − f)^j. */
export const doublingCost = (f: number, j: number) => 1000 * Math.pow(1 - f, j)

export interface I111State {
  f: number
  C0: number
  E0: number
  E: number
  m: number
  showPrice: boolean
  floor: boolean
  Cmin: number
}
export const I111_DEFAULT: I111State = { f: 0.25, C0: 2000, E0: 50000, E: 1000000, m: 0.2, showPrice: false, floor: false, Cmin: 200 }

export interface I111Result {
  /** Parameters after the dependent limits (E ≥ E0, Cmin ≤ 0.9 C0) have been applied. */
  E: number
  Cmin: number
  targetReset: boolean
  gamma: number
  n: number
  cost: number
  price: number
  perDoubling: number
  perTenfold: number | null
  remaining: number
  noLearning: boolean
  /** Highest doubling index shown (right edge of the plot, E ≤ max(64 E0, 2E)). */
  doublingsToEdge: number
  costFn: (E: number) => number
}

export function i111(s: I111State): I111Result {
  const targetReset = s.E < s.E0
  const E = Math.max(s.E, s.E0)
  const Cmin = Math.min(s.Cmin, 0.9 * s.C0)
  const g = gamma(s.f)
  const costFn = (e: number) => (s.floor ? costWithFloor(s.C0, Cmin, s.E0, s.f, e) : powerCost(s.C0, s.E0, s.f, e))
  const cost = costFn(E)
  const edge = Math.max(64 * s.E0, 2 * E)
  return {
    E,
    Cmin,
    targetReset,
    gamma: g,
    n: Math.log2(E / s.E0),
    cost,
    price: (1 + s.m) * cost,
    perDoubling: 1 - s.f,
    perTenfold: s.floor ? null : Math.pow(10, g),
    remaining: (cost / s.C0) * 100,
    noLearning: s.f === 0,
    doublingsToEdge: Math.floor(Math.log2(edge / s.E0) + 1e-9),
    costFn,
  }
}

/** Effect of experience on cost, (E/E0)^γ (f11-3, panel c). */
export const experienceEffect = (f: number, x: number) => Math.pow(x, gamma(f))

/* ───────────── sector test bench (i11-2, f11-4) ───────────── */

export interface BenchState {
  swPrice: boolean
  pExo: number
  swPR: boolean
  swExp: boolean
  floorP: boolean
  floorPR: boolean
  shock: boolean
  tShock: number
  f: number
  q: number
}
export const BENCH_DEFAULT: BenchState = { swPrice: false, pExo: 500, swPR: false, swExp: false, floorP: true, floorPR: true, shock: false, tShock: 12, f: 0.3, q: 1.0 }

export const BENCH_DT = 1 / 128
export const BENCH_T = 20
const BN = 100
const BA = 0.01
const BPREF = 2500
const BC0 = 1500
const BM = 0.2
const BE0 = 2
const BL = 8
const BAT = 1 / 12
const BU = 1
export const SHOCK_PRICE = 1e9

export interface BenchRun {
  t: number[]
  A: number[]
  B: number[]
  E: number[]
  price: number[]
  M: number[]
  P: number[]
  AR: number[]
  PR: number[]
  R: number[]
  /** Change of cumulative experience per year (the production flow). */
  dE: number[]
  /** Index of the first step at which experience is zero or below (cost undefined); null if it never is. */
  collapsedAt: number | null
  minP: number
  minPR: number
  peakPR: { t: number; v: number }
}

export function runBench(s: BenchState): BenchRun {
  const n = Math.round(BENCH_T / BENCH_DT)
  const g = gamma(s.f)
  const out: BenchRun = { t: [], A: [], B: [], E: [], price: [], M: [], P: [], AR: [], PR: [], R: [], dE: [], collapsedAt: null, minP: Infinity, minPR: Infinity, peakPR: { t: 0, v: -Infinity } }
  let A = 0
  let B = 0
  let E = BE0
  let lastC = BC0
  for (let k = 0; k <= n; k++) {
    const t = k * BENCH_DT
    // a non-positive experience makes the cost undefined: the run is frozen (cost and price keep their last value)
    let C = lastC
    if (E > 0) C = BC0 * Math.pow(E / BE0, g)
    else if (out.collapsedAt === null) out.collapsedAt = k
    lastC = C
    let price = s.swPrice ? s.pExo : (1 + BM) * C
    if (s.shock && t >= s.tShock - 1e-12) price = SHOCK_PRICE
    const fw = Math.max(0, Math.min(1, (BPREF - price) / BPREF))
    const M = fw * BN
    const P = s.floorP ? Math.max(0, M - A) : M - A
    const AR = BA * P + (s.q * P * A) / BN
    const R = B / BL
    const raw = R + (BU * A - B) / BAT
    const PRendo = s.floorPR ? Math.max(0, raw) : raw
    const PR = s.swPR ? (t >= 2 - 1e-12 ? 5 : 0) : PRendo
    const prod = s.swExp ? Math.exp(0.3 * t) : PR
    out.t.push(t)
    out.A.push(A)
    out.B.push(B)
    out.E.push(E)
    out.price.push(price)
    out.M.push(M)
    out.P.push(P)
    out.AR.push(AR)
    out.PR.push(PR)
    out.R.push(R)
    out.dE.push(prod)
    out.minP = Math.min(out.minP, P)
    out.minPR = Math.min(out.minPR, PR)
    if (PR > out.peakPR.v) out.peakPR = { t, v: PR }
    if (k === n) break
    A += BENCH_DT * AR
    B += BENCH_DT * (PR - R)
    E += BENCH_DT * prod
  }
  return out
}

/** Value at an exact year (the run is on a 1/128-year grid). */
export const benchAt = (series: number[], year: number) => series[Math.round(year / BENCH_DT)]

/** The three runs of f11-4: both floors, no floor on P, no floors (shock at t = 12, f = 0.3). */
export function f114Runs(): BenchRun[] {
  const base: BenchState = { ...BENCH_DEFAULT, shock: true }
  return [runBench(base), runBench({ ...base, floorP: false }), runBench({ ...base, floorP: false, floorPR: false })]
}
