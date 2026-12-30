/** UC17 chapter 19 — pure maths for f19-1 … f19-5, i19-1 and i19-2 (social insurance and healthcare economics). */

export type Pt = [number, number]

/* ───────────── f19-1: revenue against claims ───────────── */

export const CLAIMS_19 = 10000
export const F191 = {
  a: { buyers: 100, premiums: [100, 110] },
  b: { buyers: 50, premiums: [110, 200, 210] },
}
export const revenue19 = (buyers: number, premium: number): number => buyers * premium
/** Panel (b) at premium 110: claims minus revenue (the shortfall). */
export const shortfall19 = (buyers: number, premium: number, claims = CLAIMS_19): number => claims - revenue19(buyers, premium)

/* ───────────── f19-2 / i19-1: adverse selection ───────────── */

export interface Market19 {
  rho: number
  qmax: number
  L: number
}
export const F192: Market19 = { rho: 0.2, qmax: 0.2, L: 1000 }
/** Willingness to pay of the marginal buyer at share x insured (x counted from the riskiest type). */
export const demand19 = (m: Market19, x: number): number => (1 + m.rho) * m.L * m.qmax * (1 - x)
export const avgCost19 = (m: Market19, x: number): number => m.L * m.qmax * (1 - x / 2)
export const margCost19 = (m: Market19, x: number): number => m.L * m.qmax * (1 - x)

/** Share insured where D = AC (no policy): 2 rho / (1 + 2 rho). */
export const shareNone19 = (rho: number): number => (2 * rho) / (1 + 2 * rho)

/** Deadweight triangle between D and MC from share x to 1: area = rho L qmax (1 − x)² / 2. */
export const dwlFrom19 = (m: Market19, x: number): number => (m.rho * m.L * m.qmax * (1 - x) * (1 - x)) / 2

export type Policy19 = 'none' | 'mandate' | 'subsidy'

export interface I191Out {
  policy: Policy19
  /** Equilibrium / policy point: share insured and premium (zero-profit price per policy). */
  share: number
  premium: number
  /** Price the marginal buyer pays out of pocket (premium minus subsidy). */
  customerPays: number
  qStar: number
  Smax: number
  /** Gross surplus of the arrangement and deadweight loss remaining relative to Smax. */
  surplus: number
  dwl: number
  /** none: complete unraveling (rho = 0). */
  unraveled: boolean
  /** mandate only */
  worseOff: number
  avgGain: number
  /** subsidy only */
  sEff: number
  capped: boolean
  taxpayer: number
}

export function market191(rho: number, qmax: number, L: number, policy: Policy19, s: number): I191Out {
  const Smax = (rho * L * qmax) / 2
  const base = {
    policy,
    Smax,
    unraveled: false,
    worseOff: 0,
    avgGain: 0,
    sEff: 0,
    capped: false,
    taxpayer: 0,
  }
  if (policy === 'mandate') {
    return { ...base, share: 1, premium: (L * qmax) / 2, customerPays: (L * qmax) / 2, qStar: 0, surplus: Smax, dwl: 0, worseOff: 1 / (2 * (1 + rho)), avgGain: Smax }
  }
  if (policy === 'subsidy') {
    const half = (L * qmax) / 2
    const sEff = Math.min(s, half)
    const P = (L * qmax * (1 + rho) - sEff) / (1 + 2 * rho)
    const pays = P - sEff
    const qStar = Math.max(0, pays / ((1 + rho) * L))
    const share = 1 - qStar / qmax
    const surplus = Smax * (1 - (qStar / qmax) ** 2)
    return { ...base, share, premium: P, customerPays: Math.max(0, pays), qStar, surplus, dwl: Smax - surplus, sEff, capped: s > half + 1e-9, taxpayer: sEff * share }
  }
  const P = (L * qmax * (1 + rho)) / (1 + 2 * rho)
  const qStar = qmax / (1 + 2 * rho)
  const share = shareNone19(rho)
  const surplus = Smax * (1 - 1 / (1 + 2 * rho) ** 2)
  return { ...base, share, premium: P, customerPays: P, qStar, surplus, dwl: Smax / (1 + 2 * rho) ** 2, unraveled: rho === 0 }
}

/** Vertical axis maximum for the interactive: 1.3 (1 + rho) L qmax rounded up to the next 20. */
export const yMax191 = (rho: number, qmax: number, L: number): number => Math.max(20, Math.ceil((1.3 * (1 + rho) * L * qmax) / 20 - 1e-9) * 20)

export const I191_DEFAULT = { rho: 0.2, qmax: 0.2, L: 1000, policy: 'none' as Policy19, s: 50 }

/* ───────────── f19-3: replacement rate and the labour supply cutoff ───────────── */

export const F193 = { w: 20, r: 0.5, vMax: 40 }
export const privateCutoff = (w: number, r: number): number => (1 - r) * w
export const lossAt = (w: number, v: number): number => w - v
export const bandShares = (w: number, r: number, vMax: number): { work: number; wrong: number; efficient: number } => {
  const lo = privateCutoff(w, r)
  return { work: lo / vMax, wrong: (w - lo) / vMax, efficient: (vMax - w) / vMax }
}
/** Average loss per person: ∫ from (1−r)w to w of (w − v)/vMax dv = (rw)²/(2 vMax). */
export const avgLoss = (w: number, r: number, vMax: number): number => (r * w) ** 2 / (2 * vMax)

/* ───────────── i19-2: how generous should unemployment insurance be? ───────────── */

export const Y19 = 100
export const R_GRID = Array.from({ length: 100 }, (_, i) => i / 100)

export interface Eu19 {
  r: number
  pi: number
  b: number
  tau: number
  cEmployed: number
  EU: number
}
/** Expected utility at replacement rate r; `null` when the budget is infeasible (y − tau ≤ 0 or pi ≥ 1). */
export function eu19(r: number, pi0: number, kappa: number): Eu19 | null {
  const pi = pi0 + kappa * r
  const b = Y19 * r
  if (!(pi < 1)) return null
  const tau = (pi * b) / (1 - pi)
  const cEmployed = Y19 - tau
  if (!(cEmployed > 0)) return null
  return { r, pi, b, tau, cEmployed, EU: (1 - pi) * Math.sqrt(cEmployed) + pi * Math.sqrt(b) }
}

/** Best rate on the grid 0.00 … 0.99 (ties go to the lower rate). */
export function best19(pi0: number, kappa: number): Eu19 {
  let best: Eu19 | null = null
  for (const r of R_GRID) {
    const e = eu19(r, pi0, kappa)
    if (e && (best === null || e.EU > best.EU + 1e-12)) best = e
  }
  return best as Eu19
}

export interface I192Out {
  chosen: Eu19 | null
  best: Eu19
  gap: number
  euZero: number
  /** kappa = 0 and the unconstrained best rate 1 − pi0 would exceed 0.99. */
  capped: boolean
}
export function model192(kappa: number, pi0: number, r: number): I192Out {
  const chosen = eu19(r, pi0, kappa)
  const best = best19(pi0, kappa)
  return { chosen, best, gap: chosen ? best.EU - chosen.EU : NaN, euZero: (1 - pi0) * Math.sqrt(Y19), capped: kappa === 0 && 1 - pi0 > 0.99 + 1e-9 }
}
export const I192_DEFAULT = { kappa: 0.05, pi0: 0.1, r: 0.3 }

/** Curve points (r in percent, EU) on the grid, skipping infeasible rates. */
export const euCurve = (pi0: number, kappa: number): Pt[] =>
  R_GRID.flatMap((r) => {
    const e = eu19(r, pi0, kappa)
    return e ? [[r * 100, e.EU] as Pt] : []
  })

/** Auto-scaled vertical range with ticks: at least `minSpan` wide, round tick values. */
export function autoRange(lo: number, hi: number, minSpan = 0.5): { lo: number; hi: number; ticks: number[] } {
  let a = lo
  let b = hi
  if (b - a < minSpan) {
    const mid = (a + b) / 2
    a = mid - minSpan / 2
    b = mid + minSpan / 2
  }
  const pad = (b - a) * 0.06
  a -= pad
  b += pad
  const raw = (b - a) / 5
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) as number
  const tlo = Math.floor(a / step + 1e-9) * step
  const thi = Math.ceil(b / step - 1e-9) * step
  const ticks: number[] = []
  for (let v = tlo; v <= thi + step * 1e-9; v += step) ticks.push(Number(v.toFixed(6)))
  return { lo: tlo, hi: thi, ticks }
}

/* ───────────── f19-4: copayment and moral hazard ───────────── */

export const F194 = { demandA: 150, demandB: 5, mc: 100, copay: 10 }
export const demand194 = (q: number): number => F194.demandA - F194.demandB * q
export const qStar194 = (): number => (F194.demandA - F194.mc) / F194.demandB
export const qPrivate194 = (): number => (F194.demandA - F194.copay) / F194.demandB
/** Triangle (Q*, MC), (Q_private, MC), (Q_private, copay): ½ (ΔQ)(MC − copay), thousands of dollars. */
export const dwl194 = (): number => 0.5 * (qPrivate194() - qStar194()) * (F194.mc - F194.copay)

/* ───────────── f19-5: flu shots ───────────── */

export const F195 = { a: 13, b: 0.0005, c: 0.00025, mc: 8 }
export const demand195 = (q: number): number => F195.a - F195.b * q
export const msb195 = (q: number): number => F195.a - F195.c * q
export const qMarket195 = (): number => (F195.a - F195.mc) / F195.b
export const qOptimum195 = (): number => (F195.a - F195.mc) / F195.c
/** Triangle (Q_market, MC), (Q_market, MSB(Q_market)), (Q_optimum, MC). */
export const dwl195 = (): number => 0.5 * (qOptimum195() - qMarket195()) * (msb195(qMarket195()) - F195.mc)
export const subsidy195 = (): number => F195.mc - demand195(qOptimum195())
