/** UC18 chapter 8 — the IS-LM model: pure maths for f8-1 … f8-5 (parity in __tests__/uc18-ch08-math.test.ts). */

export interface IsLm {
  c0: number
  c1: number
  T: number
  G: number
  Ibar: number
  d1: number
  d2: number
  f1: number
  f2: number
  M: number
}
/** Baseline (billions; i in percentage points): IS Y = 2000 − 100 i, LM i = 0.01 Y − 12, equilibrium (1600, 4). */
export const BASE8: IsLm = { c0: 200, c1: 0.6, T: 300, G: 400, Ibar: 80, d1: 0.15, d2: 25, f1: 0.5, f2: 50, M: 600 }
export const BASE_Y = 1600
export const BASE_I = 4

/** Autonomous spending A = c0 − c1·T + Ibar + G. */
export const autonomous8 = (p: IsLm): number => p.c0 - p.c1 * p.T + p.Ibar + p.G
/** Fixed-rate multiplier k = 1/(1 − c1 − d1); null when c1 + d1 ≥ 1. */
export const fixedRateMultiplier = (c1: number, d1: number): number | null => (c1 + d1 < 1 ? 1 / (1 - c1 - d1) : null)
/** D = (1 − c1 − d1) + d2·f1/f2; null when c1 + d1 ≥ 1. */
export const denominator = (p: Pick<IsLm, 'c1' | 'd1' | 'd2' | 'f1' | 'f2'>): number | null => (p.c1 + p.d1 < 1 ? 1 - p.c1 - p.d1 + (p.d2 * p.f1) / p.f2 : null)

/** IS curve: interest rate that clears the goods market at output Y (needs d2 > 0). */
export const isRate = (p: IsLm, Y: number): number => (autonomous8(p) - (1 - p.c1 - p.d1) * Y) / p.d2
/** LM curve: i = (f1·Y − M)/f2, optionally floored at zero. */
export const lmRate = (p: IsLm, Y: number, floor = false): number => {
  const i = (p.f1 * Y - p.M) / p.f2
  return floor ? Math.max(0, i) : i
}

export type Regime = 'normal' | 'zlb' | 'accommodation'

export interface IsLmSolution {
  regime: Regime
  A: number
  k: number
  D: number
  Y: number
  i: number
  C: number
  I: number
  G: number
  /** Money demand f1·Y − f2·i. */
  moneyDemand: number
  /** Unconstrained (linear-model) interest rate, before the zero bound. */
  iUnconstrained: number
  /** Money supply the central bank must provide to hold i at 4 (accommodation only). */
  mNeeded: number | null
  /** Output the goods market would give at the baseline rate: k(A − 4 d2). */
  fixedRateY: number
  dY: number
  di: number
  fixedRateEffect: number
  crowdedOut: number
  dYdG: number
  dYdT: number
  /** null when money is not the policy instrument in this regime. */
  dYdM: number | null
  crowdingShare: number
  /** C + I + G = Y. */
  identity: boolean
}

/** Solve the model. Returns null when c1 + d1 ≥ 1 (the sliders of i8-1 cannot reach that). */
export function solveIsLm(p: IsLm, opts: { zlb: boolean; accommodate: boolean }): IsLmSolution | null {
  const k = fixedRateMultiplier(p.c1, p.d1)
  const D = denominator(p)
  if (k === null || D === null) return null
  const A = autonomous8(p)
  const Yu = (A + (p.d2 / p.f2) * p.M) / D
  const iu = (p.f1 * Yu - p.M) / p.f2
  const fixedRateY = k * (A - BASE_I * p.d2)
  let regime: Regime = 'normal'
  let Y = Yu
  let i = iu
  let mNeeded: number | null = null
  if (opts.accommodate) {
    regime = 'accommodation'
    Y = fixedRateY
    i = BASE_I
    mNeeded = p.f1 * Y - BASE_I * p.f2
  } else if (opts.zlb && iu < 0) {
    regime = 'zlb'
    Y = k * A
    i = 0
  }
  const C = p.c0 + p.c1 * (Y - p.T)
  const I = p.Ibar + p.d1 * Y - p.d2 * i
  const dY = Y - BASE_Y
  const fixedRateEffect = fixedRateY - BASE_Y
  const trap = regime === 'zlb'
  const fixed = regime === 'accommodation'
  return {
    regime,
    A,
    k,
    D,
    Y,
    i,
    C,
    I,
    G: p.G,
    moneyDemand: p.f1 * Y - p.f2 * i,
    iUnconstrained: iu,
    mNeeded,
    fixedRateY,
    dY,
    di: i - BASE_I,
    fixedRateEffect,
    crowdedOut: fixedRateEffect - dY,
    dYdG: trap || fixed ? k : 1 / D,
    dYdT: trap || fixed ? -p.c1 * k : -p.c1 / D,
    dYdM: trap ? 0 : fixed ? null : p.d2 / p.f2 / D,
    crowdingShare: trap || fixed ? 0 : (p.d2 * p.f1) / p.f2 / D,
    identity: Math.abs(C + I + p.G - Y) < 1e-9 * Math.max(1, Math.abs(Y)),
  }
}

/* ───────── i8-2: slopes and multipliers ───────── */

export interface Slopes {
  c1: number
  d1: number
  d2: number
  f1: number
  f2: number
}
export const BASE_SLOPES: Slopes = { c1: 0.6, d1: 0.15, d2: 25, f1: 0.5, f2: 50 }

export interface Multipliers {
  model1: number
  fixedRate: number
  isLm: number
  /** dY/dT = −c1/D. */
  tax: number
  /** dY/dM = (d2/f2)/D. */
  money: number
  crowdingShare: number
  /** IS slope di/dY = −(1 − c1 − d1)/d2, null when d2 = 0 (IS vertical). */
  isSlope: number | null
  lmSlope: number
  /** d1 − d2·f1/f2 > 0 exactly when the IS-LM multiplier exceeds Model 1's. */
  margin: number
}

/** Multipliers of the three versions of the model; null when c1 + d1 ≥ 1. */
export function multipliers(s: Slopes): Multipliers | null {
  const D = denominator(s)
  const fixedRate = fixedRateMultiplier(s.c1, s.d1)
  if (D === null || fixedRate === null || !(s.c1 < 1)) return null
  return {
    model1: 1 / (1 - s.c1),
    fixedRate,
    isLm: 1 / D,
    tax: -s.c1 / D,
    money: s.d2 / s.f2 / D,
    crowdingShare: (s.d2 * s.f1) / s.f2 / D,
    isSlope: s.d2 > 0 ? -(1 - s.c1 - s.d1) / s.d2 : null,
    lmSlope: s.f1 / s.f2,
    margin: s.d1 - (s.d2 * s.f1) / s.f2,
  }
}
