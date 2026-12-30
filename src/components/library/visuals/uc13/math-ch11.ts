import { normCdf } from '../uc02/math-ch10'

/**
 * UC13 chapter 11 — pure mathematics for f11-1 … f11-4, i11-1 and i11-2 (one-period replication, naive DCF versus
 * the option, the Black–Scholes call with discretely compounded PV(X), Oz Toys, Ridgeline Oil). No React.
 */

export { normCdf }

/* ───────────── Black–Scholes in the chapter's form ───────────── */

export interface CallInput {
  S: number
  X: number
  r: number
  T: number
  sigma: number
}

export type CallResult =
  | { ok: false; message: string }
  | {
      ok: true
      /** True when sigma·√T is below 0.001: the limiting value max(S − PV(X), 0) is shown. */
      limit: boolean
      pvx: number
      A: number
      B: number
      d1: number
      d2: number
      nd1: number
      nd2: number
      call: number
      callPct: number
      npv: number
      premium: number
    }

/** PV(X) = X / (1 + r)^T. */
export const pvX = (X: number, r: number, T: number): number => X / (1 + r) ** T

/** Call value N(d1) S − N(d2) PV(X) for S, PV(X) > 0 and B = σ√T > 0 (limiting value for B → 0). */
export function callValue(S: number, pv: number, B: number): number {
  if (!(S > 0) || !(pv > 0)) return NaN
  if (B < 1e-9) return Math.max(S - pv, 0)
  const d1 = Math.log(S / pv) / B + B / 2
  return normCdf(d1) * S - normCdf(d1 - B) * pv
}

export function callOption({ S, X, r, T, sigma }: CallInput): CallResult {
  if (!(S > 0) || !(X > 0)) return { ok: false, message: 'S and X must be positive' }
  const pvx = pvX(X, r, T)
  const A = S / pvx
  const B = sigma * Math.sqrt(T)
  const npv = S - pvx
  const limit = !(B >= 0.001)
  if (limit) {
    const call = Math.max(npv, 0)
    return { ok: true, limit, pvx, A, B, d1: NaN, d2: NaN, nd1: NaN, nd2: NaN, call, callPct: (call / S) * 100, npv, premium: 0 }
  }
  const d1 = Math.log(A) / B + B / 2
  const d2 = d1 - B
  const nd1 = normCdf(d1)
  const nd2 = normCdf(d2)
  const call = nd1 * S - nd2 * pvx
  return { ok: true, limit, pvx, A, B, d1, d2, nd1, nd2, call, callPct: (call / S) * 100, npv, premium: call - Math.max(npv, 0) }
}

/** Put by put–call parity: P = C − S + PV(X). */
export const putValue = (S: number, pv: number, B: number): number => callValue(S, pv, B) - S + pv

/* ───────────── f11-1 and i11-1: one-period tree ───────────── */

export const TREE = { S0: 100, up: 120, down: 80, X: 110 } as const

export interface TreeInput {
  p: number
  b: number
  r: number
  m: number
}
export const TREE_DEFAULT: TreeInput = { p: 0.8, b: 1, r: 0.04, m: 0.08 }

export type TreeResult =
  | { ok: false; message: string }
  | {
      ok: true
      shares: number
      repay: number
      value: number
      expected: number
      stockReturn: number
      capmReturn: number
      consistent: boolean
      naive: number
      naiveError: number
      optionBeta: number
      optionReturn: number
      dcfOption: number
      payUp: number
      payDown: number
    }

export function tree({ p, b, r, m }: TreeInput): TreeResult {
  const { S0, X } = TREE
  const up: number = TREE.up
  const down: number = TREE.down
  if (up === down) return { ok: false, message: 'no uncertainty' }
  const growth = (1 + r) * S0
  if (growth < down || growth > up) return { ok: false, message: 'Arbitrage: no valid replication' }
  const payUp = Math.max(up - X, 0)
  const payDown = Math.max(down - X, 0)
  const shares = (payUp - payDown) / (up - down)
  const repay = shares * down - payDown
  const value = shares * S0 - repay / (1 + r)
  const expected = p * up + (1 - p) * down
  const stockReturn = expected / S0 - 1
  const capmReturn = r + b * m
  const naive = (p * payUp + (1 - p) * payDown) / (1 + capmReturn)
  const optionBeta = ((shares * S0) / value) * b
  const optionReturn = r + optionBeta * m
  const dcfOption = (p * payUp + (1 - p) * payDown) / (1 + optionReturn)
  return {
    ok: true,
    shares,
    repay,
    value,
    expected,
    stockReturn,
    capmReturn,
    consistent: Math.abs(stockReturn - capmReturn) < 5e-4,
    naive,
    naiveError: naive - value,
    optionBeta,
    optionReturn,
    dcfOption,
    payUp,
    payDown,
  }
}

/* ───────────── f11-2: call value against S ───────────── */

export const F112 = { X: 100, r: 0.05, T: 1, sigmas: [0.1, 0.2, 0.4] as const }
export const F112_PVX = pvX(F112.X, F112.r, F112.T)
export const f112Call = (S: number, sigma: number): number => callValue(S, F112_PVX, sigma * Math.sqrt(F112.T))

/* ───────────── f11-3: Oz Toys ───────────── */

export const OZ = { S: 255.8, X: 382, r: 0.055, T: 3, v1: -3.7, dcf: -19.8 } as const
export const ozProgram = (sigma: number): number => OZ.v1 + callValue(OZ.S, pvX(OZ.X, OZ.r, OZ.T), sigma * Math.sqrt(OZ.T))

/** Smallest σ at which the program value is zero (bisection on (0, 0.6]); null when it is not bracketed. */
export function ozBreakEven(): number | null {
  let lo = 1e-6
  let hi = 0.6
  if (ozProgram(lo) > 0 || ozProgram(hi) < 0) return null
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    if (ozProgram(mid) < 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/* ───────────── f11-4: Ridgeline Oil ───────────── */

export function ridgeline() {
  const call = callValue(80, pvX(100, 0.04, 2), 0.3 * Math.sqrt(2))
  const put = putValue(150, pvX(130, 0.04, 1), 0.3)
  const wells = 150
  const devNpv = -12.46
  return { wells, devNpv, committed: wells + devNpv, call, put, total: wells + call + put }
}
