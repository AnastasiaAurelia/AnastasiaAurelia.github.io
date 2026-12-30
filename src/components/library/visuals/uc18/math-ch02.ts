/** UC18 chapter 2 — Holmstrom–Tirole moral hazard: pure maths for f2-2 … f2-5 and i2-1 (parity in __tests__/uc18-ch02-math.test.ts). */

export interface HTParams {
  I: number
  R: number
  pH: number
  pL: number
  B: number
  b: number
  c: number
  gamma: number
  beta: number
}

/** The chapter's cold-store economy. */
export const HT_DEFAULT: HTParams = { I: 100, R: 150, pH: 0.9, pL: 0.6, B: 15, b: 9, c: 3, gamma: 1.125, beta: 1.2 }

export type Regime = 'direct' | 'bank' | 'bankOnly' | 'none'

export type HTProblem = 'effort' | 'monitoring' | null

export interface HTResult {
  /** Blocking problem: effort does not raise success (pL ≥ pH) or monitoring does not cut the benefit (b ≥ B). */
  problem: HTProblem
  dp: number
  BoverDp: number
  P0: number
  Abar: number
  boverDp: number
  coverDp: number
  Pm: number
  IB: number
  AbarBank: number
  /** Ā(γ) − Ā(γ, β): the band of entrepreneurs who need a bank. */
  gap: number
  /** Standing assumptions (pH R > γI, pL R + B < γI) and the information check b + c < B. */
  checks: { npv: boolean; lowEffort: boolean; monitoringPays: boolean }
  /** pH R, γ I, pL R + B, b + c, B — the numbers printed in the checks. */
  checkNumbers: { pHR: number; gI: number; pLRB: number; bc: number; B: number }
  noDirect: boolean
  noBank: boolean
  bandEmpty: boolean
  freeMonitoring: boolean
  directAllQualify: boolean
  bankAllQualify: boolean
}

export function holmstromTirole(p: HTParams): HTResult {
  const dp = p.pH - p.pL
  const problem: HTProblem = dp <= 1e-12 ? 'effort' : p.b >= p.B ? 'monitoring' : null
  const safeDp = dp > 1e-12 ? dp : NaN
  const BoverDp = p.B / safeDp
  const boverDp = p.b / safeDp
  const coverDp = p.c / safeDp
  const P0 = p.R - BoverDp
  const Pm = p.R - (p.b + p.c) / safeDp
  const IB = (p.c * p.pL) / (p.beta * safeDp)
  const Abar = p.I - (p.pH / p.gamma) * P0
  const AbarBank = p.I - IB - (p.pH / p.gamma) * Pm
  const gap = Abar - AbarBank
  return {
    problem,
    dp,
    BoverDp,
    P0,
    Abar,
    boverDp,
    coverDp,
    Pm,
    IB,
    AbarBank,
    gap,
    checks: { npv: p.pH * p.R > p.gamma * p.I, lowEffort: p.pL * p.R + p.B < p.gamma * p.I, monitoringPays: p.b + p.c < p.B },
    checkNumbers: { pHR: p.pH * p.R, gI: p.gamma * p.I, pLRB: p.pL * p.R + p.B, bc: p.b + p.c, B: p.B },
    noDirect: P0 < 0,
    noBank: Pm < 0,
    bandEmpty: AbarBank >= Abar,
    freeMonitoring: p.c === 0,
    directAllQualify: Abar < 0,
    bankAllQualify: AbarBank < 0,
  }
}

/** Regime of an entrepreneur with net worth A, tested in the spec's order. */
export function regimeOf(p: HTParams, r: HTResult, A: number): Regime {
  if (r.problem === 'effort') return 'none'
  if (!r.noDirect && A >= r.Abar) return 'direct'
  if (r.problem === 'monitoring') return 'none'
  if (!r.noBank && A + r.IB > p.I) return 'bankOnly'
  if (!r.noBank && A >= r.AbarBank) return 'bank'
  return 'none'
}

export interface Contract {
  regime: 'direct' | 'bank' | 'bankOnly'
  /** Funds raised from small investors. */
  small: number
  RS: number
  RB: number
  RE: number
  /** Entrepreneur's gain over simply lending at γ (null for the corner case). */
  gain: number | null
}

/** Contract terms for the regime (null when not financed). */
export function contractOf(p: HTParams, r: HTResult, regime: Regime, A: number): Contract | null {
  if (regime === 'direct') {
    const RS = (p.gamma * (p.I - A)) / p.pH
    return { regime, small: p.I - A, RS, RB: 0, RE: p.R - RS, gain: null }
  }
  if (regime === 'bank') {
    const small = p.I - A - r.IB
    const RS = (p.gamma * small) / p.pH
    const RB = r.coverDp
    return { regime, small, RS, RB, RE: p.R - RB - RS, gain: p.pH * p.R - p.gamma * p.I - p.c - (p.beta - p.gamma) * r.IB }
  }
  if (regime === 'bankOnly') return { regime, small: 0, RS: 0, RB: r.coverDp, RE: p.R - r.coverDp, gain: null }
  return null
}

/** f2-3 bars: entrepreneur / bank / small-investor segment boundaries out of R. */
export function splitBars(p: HTParams) {
  const r = holmstromTirole(p)
  return {
    direct: { RE: r.BoverDp, small: p.R - r.BoverDp },
    monitored: { RE: r.boverDp, RB: r.coverDp, small: p.R - r.boverDp - r.coverDp },
    /** Extra pledgeable income from monitoring: (B − b − c)/Δp. */
    extra: r.Pm - r.P0,
  }
}

/* ───────── f2-5: comparative statics in γ for the cold-store project ───────── */

export const abarDirect = (gamma: number): number => 100 - 90 / gamma
export const abarBank = (gamma: number): number => 95 - 99 / gamma
export const bandWidth = (gamma: number): number => 5 + 9 / gamma
/** dĀ/dγ = pH·P0/γ² = 90/γ². */
export const abarSlope = (gamma: number): number => 90 / (gamma * gamma)
