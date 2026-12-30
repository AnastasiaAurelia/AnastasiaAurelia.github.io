/**
 * UC11 chapter 11 — pure mathematics for f11-1 … f11-4, i11-1 and i11-2 (two-asset frontier, rebalancing,
 * gain-loss plane, feedback-loop gain, power-law tails). No React; unit-tested in uc11-ch11-math.test.ts.
 */
import { normCdf } from '../uc02/math-ch10'

export interface TwoAsset {
  R1: number
  R2: number
  s1: number
  s2: number
  rho: number
}

export const F111_ASSETS: TwoAsset = { R1: 0.04, R2: 0.1, s1: 0.1, s2: 0.2, rho: 0 }
export const F111_RHOS = [1, 0.3, 0, -1] as const

/** Return and volatility of the mix (w1, 1 − w1). Variance is floored at 0 (rounding when ρ = ±1). */
export function mix(a: TwoAsset, w1: number): { R: number; sigma: number } {
  const w2 = 1 - w1
  const v = w1 * w1 * a.s1 * a.s1 + w2 * w2 * a.s2 * a.s2 + 2 * w1 * w2 * a.rho * a.s1 * a.s2
  return { R: w1 * a.R1 + w2 * a.R2, sigma: Math.sqrt(Math.max(0, v)) }
}

/** Frontier points for w2 from 0 to 1 in steps of 0.005 (w1 = 1 − w2). */
export function frontier(a: TwoAsset, w1Lo = 0, w1Hi = 1, step = 0.005): { w1: number; R: number; sigma: number }[] {
  const n = Math.round((w1Hi - w1Lo) / step)
  return Array.from({ length: n + 1 }, (_, i) => {
    const w1 = Number((w1Lo + i * step).toFixed(10))
    return { w1, ...mix(a, w1) }
  })
}

/** Minimum-variance weight on asset 1; null when the denominator vanishes (ρ = 1, σ1 = σ2). */
export function minVarWeight(a: TwoAsset): number | null {
  const den = a.s1 * a.s1 + a.s2 * a.s2 - 2 * a.rho * a.s1 * a.s2
  if (Math.abs(den) < 1e-12) return null
  return (a.s2 * a.s2 - a.rho * a.s1 * a.s2) / den
}

export interface Tangent {
  kind: 'ok' | 'singular' | 'zeroDenominator' | 'rfAboveBoth'
  w1?: number
  w2?: number
  R?: number
  sigma?: number
  sharpe?: number
}

/** Tangent portfolio ∝ Σ⁻¹(μ − Rf·1) normalised to sum 1. */
export function tangent(a: TwoAsset, rf: number): Tangent {
  const c = a.rho * a.s1 * a.s2
  const det = a.s1 * a.s1 * a.s2 * a.s2 - c * c
  if (Math.abs(1 - a.rho * a.rho) < 1e-9) return { kind: 'singular' }
  if (rf > a.R1 && rf > a.R2) return { kind: 'rfAboveBoth' }
  const e1 = a.R1 - rf
  const e2 = a.R2 - rf
  // Σ⁻¹ = (1/det) [[s2², −c], [−c, s1²]]
  const z1 = (a.s2 * a.s2 * e1 - c * e2) / det
  const z2 = (-c * e1 + a.s1 * a.s1 * e2) / det
  const sum = z1 + z2
  if (Math.abs(sum) < 1e-12) return { kind: 'zeroDenominator' }
  const w1 = z1 / sum
  const { R, sigma } = mix(a, w1)
  return { kind: 'ok', w1, w2: 1 - w1, R, sigma, sharpe: sigma > 0 ? (R - rf) / sigma : undefined }
}

/** Sharpe ratio (R − Rf)/σ; null when σ = 0. */
export const sharpe = (R: number, sigma: number, rf: number): number | null => (sigma > 1e-12 ? (R - rf) / sigma : null)

export const I111_DEFAULT = { rho: 0.3, w1: 0.6, s1: 0.1, s2: 0.2, R1: 0.04, R2: 0.1, rf: 0.02, showRf: true }

/* ───────────── f11-2: rebalancing ───────────── */

export interface Sleeves {
  a1: number
  a2: number
  total: number
}
const sl = (a1: number, a2: number): Sleeves => ({ a1, a2, total: a1 + a2 })

export const F112 = {
  hold: { start: sl(0.5, 0.5), y1: sl(1, 0.25), y2: sl(0.5, 0.5) },
  rebalance: { start: sl(0.5, 0.5), y1: sl(1, 0.25), after: sl(0.625, 0.625), y2: sl(0.3125, 1.25) },
}

/** Weight of asset 1 after year 1 without rebalancing: 1/1.25 = 0.8. */
export const F112_DRIFT = 1 / 1.25

/* ───────────── f11-3: gain–loss plane ───────────── */

export const F113_POINTS = [
  { name: 'X', L: 0.8, G: 1.0, mean: 0.2, vol: 2.4, sharpe: 0.083 },
  { name: 'Y', L: 0.92, G: 1.12, mean: 0.2, vol: 2.4, sharpe: 0.083 },
  { name: 'C', L: 0.8, G: 1.2, mean: 0.4, vol: 2.8, sharpe: 0.143 },
] as const

export const gainLossRatio = (G: number, L: number): number => (G + L > 0 ? (G - L) / (G + L) : 0)

/* ───────────── i11-2: feedback loop ───────────── */

export const I112_DEFAULT = { A: 1, BL: 0.2, BH: 1.2, phi: 0.5 }

export const loopGain = (A: number, BL: number, BH: number, phi: number): number => A * ((1 - phi) * BL + phi * BH)

export type LoopStatus = 'stable' | 'tipping' | 'unstable'

export function loopStatus(g: number): LoopStatus {
  if (Math.abs(g - 1) <= 0.001) return 'tipping'
  return g > 1 ? 'unstable' : 'stable'
}

/** 1/(1 − g) when g < 1, else null. */
export const amplification = (g: number): number | null => (g < 1 ? 1 / (1 - g) : null)

export interface Tipping {
  kind: 'ok' | 'notMoreReactive' | 'never' | 'alwaysUnstable'
  value?: number
}

/** φ* = (1/A − B_L)/(B_H − B_L). */
export function tippingFraction(A: number, BL: number, BH: number): Tipping {
  if (BH <= BL) return { kind: 'notMoreReactive' }
  const v = (1 / A - BL) / (BH - BL)
  if (v < 0) return { kind: 'alwaysUnstable', value: v }
  if (v > 1) return { kind: 'never', value: v }
  return { kind: 'ok', value: v }
}

/** Partial sums S_n = (1 − g^{n+1})/(1 − g) for n = 0 … rounds (S_n = n + 1 at g = 1). */
export function partialSums(g: number, rounds = 30): number[] {
  return Array.from({ length: rounds + 1 }, (_, n) => (Math.abs(g - 1) < 1e-12 ? n + 1 : (1 - g ** (n + 1)) / (1 - g)))
}

/* ───────────── f11-4: tails ───────────── */

export const K_8020 = 1.161
export const powerTail = (x: number, k = K_8020): number => x ** -k
export const gaussTail = (x: number): number => normCdf(-x)

/** 80–20 rule bars: (share of population, share of total) at two levels. */
export const RULE_8020 = [
  { pop: 0.2, total: 0.8 },
  { pop: 0.04, total: 0.64 },
]
