/** UC18 chapter 14 — fiscal policy, Ricardian equivalence and debt dynamics: pure maths for f14-1 … f14-5 (parity in __tests__/uc18-ch14-math.test.ts). */

/* ───────── f14-1: discount factors and the annuity ───────── */

export const discount = (r: number, i: number): number => (1 + r) ** -i
/** Present value of one unit a year for n years: (1 − (1 + r)^−n)/r; n when r = 0. */
export const annuityFactor = (r: number, n: number): number => (r === 0 ? n : (1 - (1 + r) ** -n) / r)

/* ───────── f14-2, i14-1: the two-period Ricardian model ───────── */

export interface Ricardo {
  T1: number
  G1: number
  G2: number
  Y1: number
  Y2: number
  /** Interest rate in percent. */
  r: number
  constraint: boolean
  short: boolean
}
export const RICARDO_BASE: Ricardo = { T1: 50, G1: 50, G2: 63, Y1: 200, Y2: 210, r: 5, constraint: false, short: false }

export interface RicardoSolution {
  R: number
  pdvG: number
  B1: number
  T2: number
  T3: number | null
  pdvTaxes: number
  Yd1: number
  Yd2: number
  H: number
  Cstar: number
  C1: number
  C2: number
  S1: number
  binds: boolean
  /** null when a plan exists; otherwise the worded reason. */
  infeasible: 'wealth' | 'yd2' | null
  /** C2 − (Yd2 + (1 + r) S1): zero when the plan is on the budget line. */
  identity: number
}

export function solveRicardo(p: Ricardo): RicardoSolution {
  const R = 1 + p.r / 100
  const B1 = p.G1 - p.T1
  const T2 = p.short ? p.G2 : p.G2 + R * B1
  const T3 = p.short ? R * R * B1 : null
  const Yd1 = p.Y1 - p.T1
  const Yd2 = p.Y2 - T2
  const H = Yd1 + Yd2 / R
  const Cstar = (H * R) / (1 + R)
  const binds = p.constraint && Cstar > Yd1
  const C1 = binds ? Yd1 : Cstar
  const C2 = binds ? Yd2 : Cstar
  const S1 = Yd1 - C1
  const infeasible = H <= 0 ? 'wealth' : p.constraint && Yd2 < 0 ? 'yd2' : null
  return { R, pdvG: p.G1 + p.G2 / R, B1, T2, T3, pdvTaxes: p.T1 + T2 / R, Yd1, Yd2, H, Cstar, C1, C2, S1, binds, infeasible, identity: C2 - (Yd2 + R * S1) }
}

/** f14-2: endowment points on the budget line C2 = (1 + r)(H − C1). */
export const F142 = { Y1: 200, Y2: 210, G1: 50, G2: 63, r: 0.05 } as const
export function f142() {
  const R = 1 + F142.r
  const H = F142.Y1 + F142.Y2 / R - (F142.G1 + F142.G2 / R)
  const plan = (T1: number, T2: number) => ({ T1, T2, x: F142.Y1 - T1, y: F142.Y2 - T2 })
  const chosen = (H * R) / (1 + R)
  return { R, H, intercept1: H, intercept2: R * H, plans: { A: plan(50, 63), B: plan(30, 84), C: plan(70, 42) }, chosen, save: 170 - chosen, borrow: chosen - 130 }
}

/* ───────── f14-3: Denmark 1979–82 versus 1983–86 (course-reported, percent per year) ───────── */

export const DENMARK = [
  { label: 'G', a: 4.0, b: 0.0 },
  { label: 'T', a: -0.03, b: 1.3 },
  { label: 'G − T', a: 1.8, b: -1.8 },
  { label: 'Change in debt', a: 10.2, b: 0.0 },
  { label: 'Disposable income', a: 2.6, b: -0.3 },
  { label: 'C', a: -0.8, b: 3.7 },
  { label: 'I', a: -2.9, b: 12.7 },
  { label: 'GDP', a: 1.3, b: 3.2 },
] as const

/* ───────── f14-4, i14-2: debt dynamics b_t = a b_{t−1} + d ───────── */

/** Factor a: (1 + r)/(1 + g) exact, 1 + r − g approximate (r, g as fractions). */
export const debtFactor = (r: number, g: number, exact: boolean): number => (exact ? (1 + r) / (1 + g) : 1 + r - g)
/** Path b_0 … b_N. */
export function debtPath(b0: number, d: number, a: number, N: number): number[] {
  const out = [b0]
  for (let t = 1; t <= N; t++) out.push(a * out[t - 1] + d)
  return out
}
/** Steady state d/(1 − a); null when a = 1 (within rounding). */
export const steadyState = (a: number, d: number): number | null => (Math.abs(1 - a) < 1e-12 ? null : d / (1 - a))
/** Closed form b* + a^t (b0 − b*) (a ≠ 1). */
export const debtAt = (b0: number, bStar: number, a: number, t: number): number => bStar + a ** t * (b0 - bStar)

export const F144 = {
  left: { r: 0.02, g: 0.06, d: 0.03, starts: [0.3, 1.5] as const },
  right: { r: 0.06, g: 0.02, d: -0.03, starts: [0.83, 0.7] as const },
}

export type DebtVerdict = 'unit' | 'stable' | 'tipping' | 'runaway'
export interface DebtSummary {
  a: number
  path: number[]
  bN: number
  bStar: number | null
  dStab: number
  verdict: DebtVerdict
  /** Index of the first year in which the ratio exceeds 10 (1000 %), or null. */
  explodesAt: number | null
}
/** Everything i14-2 shows; b0, d in percent of GDP, r and g in percent. */
export function debtSummary(b0: number, d: number, r: number, g: number, N: number, exact: boolean): DebtSummary {
  const a = debtFactor(r / 100, g / 100, exact)
  const path = debtPath(b0, d, a, N)
  const bStar = steadyState(a, d)
  const dStab = (1 - a) * b0
  const verdict: DebtVerdict = bStar === null ? 'unit' : a < 1 ? 'stable' : bStar >= 0 ? 'tipping' : 'runaway'
  const idx = path.findIndex((b) => Math.abs(b) > 1000)
  return { a, path, bN: path[path.length - 1], bStar, dStab, verdict, explodesAt: idx < 0 ? null : idx }
}

/* ───────── f14-5: tax smoothing under labour supply L (1 − τ)^(1/2) ───────── */

export const revenue = (tau: number): number => 100 * tau * Math.sqrt(1 - tau)
export const loss = (tau: number): number => 100 * (1 - Math.sqrt(1 - tau))
/** Rate on the rising branch (τ ≤ 2/3) that raises revenue R, by bisection; null when R exceeds the maximum 38.49. */
export function rateForRevenue(R: number): number | null {
  if (R < 0 || R > revenue(2 / 3) + 1e-12) return null
  let lo = 0
  let hi = 2 / 3
  for (let k = 0; k < 80; k++) {
    const mid = (lo + hi) / 2
    if (revenue(mid) < R) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
export function f145() {
  const t1 = rateForRevenue(30)!
  const t2 = rateForRevenue(15)!
  const L1 = loss(t1)
  const L2 = loss(t2)
  return { t1, t2, L1, L2, chordMid: L1 / 2, gap: L1 / 2 - L2, saving: L1 - 2 * L2, maxR: revenue(2 / 3), maxLoss: loss(2 / 3) }
}
