/**
 * UC13 chapter 6 — pure mathematics for f6-2 … f6-4 and i6-1 (the integrated trade-off + pecking-order model of
 * Section 6.6: target D*, band δ, value hill V, equity-penalised curve W, three-regime policy, financing loss L). No React.
 */

export interface PolicyInput {
  t: number
  a: number
  theta: number
  c: number
  d0: number
  f: number
}

export const IRONVALE: PolicyInput = { t: 0.3, a: 0, theta: 0.0005, c: 0.05, d0: 250, f: 142.5 }
export const BRIGHTWATER: PolicyInput = { t: 0.3, a: 0, theta: 0.000125, c: 0.05, d0: 900, f: 700 }

export type Regime = 'below' | 'band' | 'equity'

export const REGIME_TEXT: Record<Regime, string> = {
  below: 'Trade-off in charge (below target)',
  band: 'Pecking order in charge (inside band)',
  equity: 'Trade-off in charge (equity needed)',
}

/** Value above V_U of final debt D if equity were free: m D − θ D². */
export const hillV = (d: number, m: number, theta: number): number => m * d - theta * d * d
/** Value after paying c per dollar of equity that must be issued to end at final debt D (all-debt level X). */
export const hillW = (d: number, m: number, theta: number, c: number, x: number): number => hillV(d, m, theta) - c * Math.max(0, x - d)

/** Final debt under the three-regime rule for an all-debt level X. */
export function finalDebt(x: number, dStar: number, delta: number): number {
  if (x <= dStar) return dStar
  if (x <= dStar + delta) return x
  return dStar + delta
}

export function policy(p: PolicyInput) {
  const m = p.t + p.a
  const dStar = m / (2 * p.theta)
  const delta = p.c / (2 * p.theta)
  const x = p.d0 + p.f
  const regime: Regime = x <= dStar ? 'below' : x <= dStar + delta ? 'band' : 'equity'
  const d1 = finalDebt(x, dStar, delta)
  const equity = Math.max(0, x - d1)
  const payout = Math.max(0, d1 - x)
  const vStar = hillV(dStar, m, p.theta)
  const w = (d: number) => hillW(d, m, p.theta, p.c, x)
  const loss = vStar - w(d1)
  return {
    m,
    dStar,
    delta,
    top: dStar + delta,
    x,
    regime,
    d1,
    equity,
    payout,
    loss,
    vStar,
    v: (d: number) => hillV(d, m, p.theta),
    w,
    routes: {
      allDebt: w(x),
      equityToTarget: w(dStar),
      bestMix: w(d1),
      allEquity: w(p.d0),
    },
  }
}

/** Financing loss L(X) = V(D*) − W(D1*(X)): 0, then θ (X − D*)², then θ δ² + c (X − D* − δ). */
export function lossOf(x: number, theta: number, c: number, dStar: number): number {
  const delta = c / (2 * theta)
  if (x <= dStar) return 0
  if (x <= dStar + delta) return theta * (x - dStar) ** 2
  return theta * delta * delta + c * (x - dStar - delta)
}

/** Ironvale's fixed numbers (f6-2, f6-4). */
export const IRON = { ...IRONVALE, dStar: 300, delta: 50, x: 392.5 }
export const BRIGHT = { ...BRIGHTWATER, dStar: 1200, delta: 200 }

/** Worked example 6.6: a project with NPV 5 and outlay 142.5 added to three opening debt levels. */
export const EX66 = [
  { d0: 100, x0: 100, x1: 242.5 },
  { d0: 250, x0: 250, x1: 392.5 },
  { d0: 350, x0: 350, x1: 492.5 },
] as const
