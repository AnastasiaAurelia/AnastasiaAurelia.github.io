/** UC18 chapter 12 — external accounts and interest parity: pure maths for f12-1 … i12-2 (parity in __tests__/uc18-ch12-math.test.ts). */

/* ───────── f12-1, f12-2: US current account 2009 (billions of dollars) ───────── */

export const CA2009 = { tradeBalance: -374, incomeReceived: 350, incomePaid: -230, grants: -124 } as const
/** CA = TB + income received − income paid − grants (stored with signs). */
export const currentAccount = (d: typeof CA2009 = CA2009): number => d.tradeBalance + d.incomeReceived + d.incomePaid + d.grants
export const FLOWS2009 = { foreignAssetsUS: 1222, usAssetsForeign: 1600 } as const
/** CA = ΔA* − ΔA (rise in foreign assets held by residents minus rise in domestic assets held by foreigners). */
export const flowDifference = (d: typeof FLOWS2009 = FLOWS2009): number => d.foreignAssetsUS - d.usAssetsForeign

/* ───────── f12-3: real exchange rate as a product of growth factors ───────── */

export const REAL_RATE_EXAMPLE = { E0: 0.8, E1: 0.84, homeInflation: 0.03, foreignInflation: 0.01 } as const
export function realRateSteps(d: typeof REAL_RATE_EXAMPLE = REAL_RATE_EXAMPLE) {
  const nominal = d.E1 / d.E0
  const home = 1 + d.homeInflation
  const foreign = 1 / (1 + d.foreignInflation)
  const after1 = nominal
  const after2 = after1 * home
  const after3 = after2 * foreign
  return { nominal, home, foreign, levels: [1, after1, after2, after3], final: after3, approximation: (nominal - 1 + d.homeInflation - d.foreignInflation) * 100 }
}

/* ───────── f12-4, i12-1: the J-curve and Marshall-Lerner ───────── */

/** NX(ε) = 100 ε^(−ξ) − 100 ε^(m−1); null for ε ≤ 0. */
export const netExports = (eps: number, xi: number, m: number): number | null => (eps > 0 ? 100 * eps ** -xi - 100 * eps ** (m - 1) : null)
/** Slope of NX at ε = 1: 100 (1 − ξ − m). */
export const nxSlope = (xi: number, m: number): number => 100 * (1 - xi - m)

/** J-curve quarter t after a real depreciation to ε = 0.9: elasticities move linearly over six quarters. */
export function jCurve(t: number, eps = 0.9): { xi: number; m: number; nx: number; sum: number } {
  const w = Math.min(t / 6, 1)
  const xi = 0.2 + 0.6 * w
  const m = 0.3 + 0.3 * w
  return { xi, m, nx: 100 * eps ** -xi - 100 * eps ** (m - 1), sum: xi + m }
}

export type MarshallLerner = 'holds' | 'fails' | 'borderline'
export function marshallLerner(xi: number, m: number): MarshallLerner {
  const s = xi + m
  if (Math.abs(s - 1) < 0.005) return 'borderline'
  return s > 1 ? 'holds' : 'fails'
}

/* ───────── f12-5: uncovered interest parity ───────── */

/** E = E^e (1 + i)/(1 + i*) (fractions). */
export const uipRate = (Ee: number, i: number, iStar: number): number => (Ee * (1 + i)) / (1 + iStar)

/* ───────── i12-2: expected exchange rates hidden in two yield curves ───────── */

export interface Yields {
  /** One-year rates and two-year yields (fractions). */
  i1: number
  i1s: number
  y2: number
  y2s: number
  E0: number
}
export const BASE_YIELDS: Yields = { i1: 0.02, i1s: 0.02, y2: 0.03, y2s: 0.05, E0: 0.5 }
export const MIN_RATE = -0.9

export interface YieldResult {
  E1e: number
  E2e: number
  /** Expected change of the home currency (fractions): year 1, year 2, total. */
  year1: number
  year2: number
  total: number
  /** Implied forward rates f (home) and f* (foreign). */
  f: number
  fs: number
  /** |E2e/E1e − (1 + f*)/(1 + f)|. */
  residual: number
}

/** Null when a rate is at or below −90 %. */
export function yieldImplied(y: Yields): YieldResult | null {
  if ([y.i1, y.i1s, y.y2, y.y2s].some((r) => !(r > MIN_RATE))) return null
  const E1e = (y.E0 * (1 + y.i1s)) / (1 + y.i1)
  const E2e = y.E0 * ((1 + y.y2s) / (1 + y.y2)) ** 2
  const f = (1 + y.y2) ** 2 / (1 + y.i1) - 1
  const fs = (1 + y.y2s) ** 2 / (1 + y.i1s) - 1
  return { E1e, E2e, year1: E1e / y.E0 - 1, year2: E2e / E1e - 1, total: E2e / y.E0 - 1, f, fs, residual: Math.abs(E2e / E1e - (1 + fs) / (1 + f)) }
}
