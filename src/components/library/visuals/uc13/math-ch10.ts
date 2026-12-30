/**
 * UC13 chapter 10 — pure mathematics for f10-1 … f10-4, i10-1 and i10-2 (the ten-year plant: free cash flows, the
 * loan-versus-WACC comparison, APV layers, and the repaired modernization analysis). No React.
 */

/* ───────────── the plant of Section 10.4 ───────────── */

export const PLANT = {
  ebit: [1000, 1100, 1200, 1300, 1400, 1400, 1400, 1400, 1400, 1400],
  capex: [700, 700, 700, 700, 700, 600, 600, 600, 600, 600],
  tax: 0.4,
  depreciation: 500,
  nwc0: 1000,
  nwcGrowth: 0.08,
  price: 3700,
  kA: 0.101,
  kD: 0.07,
} as const

/** Increase in net working capital in year t (1-based): 0.08 × 1000 × 1.08^(t−1). */
export const dNwc = (t: number): number => PLANT.nwcGrowth * PLANT.nwc0 * (1 + PLANT.nwcGrowth) ** (t - 1)
/** Working capital released at shutdown (year 10): 1000 × 1.08^10. */
export const NWC_RELEASE = PLANT.nwc0 * (1 + PLANT.nwcGrowth) ** 10

export interface PlantYear {
  t: number
  fcf: number
  /** FCF without the release (equals fcf except in year 10). */
  base: number
  release: number
}

/** Ten free cash flows: EBIT(1−τ) + depreciation − capex − ΔNWC (+ release in year 10). */
export function plantFlows(): PlantYear[] {
  return PLANT.ebit.map((ebit, i) => {
    const t = i + 1
    const base = ebit * (1 - PLANT.tax) + PLANT.depreciation - PLANT.capex[i] - dNwc(t)
    const release = t === 10 ? NWC_RELEASE : 0
    return { t, fcf: base + release, base, release }
  })
}

export const pvFlows = (flows: number[], rate: number): number => flows.reduce((a, f, i) => a + f / (1 + rate) ** (i + 1), 0)

export interface LoanInput {
  d0: number
  d: number
  kA: number
  kD: number
  tau: number
}
export const LOAN_DEFAULT: LoanInput = { d0: 1500, d: 0.3, kA: 0.101, kD: 0.07, tau: 0.4 }

/** Debt balance at the end of year t for the equal-instalment loan D_t = D0 (1 − t/10). */
export const loanBalance = (d0: number, t: number): number => d0 * (1 - t / 10)

/** Present value (at time t0) of the shields of the remaining years of the repayment schedule, discounted at kD. */
export function shieldValueAt(d0: number, kD: number, tau: number, t0: number): number {
  let v = 0
  for (let s = t0 + 1; s <= 10; s++) v += (tau * kD * loanBalance(d0, s - 1)) / (1 + kD) ** (s - t0)
  return v
}

/** Unlevered value at time t0 of the remaining free cash flows, discounted at kA. */
export function unleveredAt(flows: number[], kA: number, t0: number): number {
  let v = 0
  for (let s = t0 + 1; s <= 10; s++) v += flows[s - 1] / (1 + kA) ** (s - t0)
  return v
}

export interface LoanResult {
  u: number
  pvts: number
  apv: number
  wacc: number
  /** Value by a single WACC; null when the WACC is not positive. */
  vWacc: number | null
  waccOk: boolean
  diff: number | null
  npvWacc: number | null
  npvApv: number
  debtRatio0: number
  noShield: boolean
  kdAboveKa: boolean
}

export function loan(input: LoanInput = LOAN_DEFAULT): LoanResult {
  const flows = plantFlows().map((y) => y.fcf)
  const u = unleveredAt(flows, input.kA, 0)
  const pvts = shieldValueAt(input.d0, input.kD, input.tau, 0)
  const apv = u + pvts
  const wacc = input.kA - input.tau * input.kD * input.d
  const waccOk = wacc > 0
  const vWacc = waccOk ? pvFlows(flows, wacc) : null
  return {
    u,
    pvts,
    apv,
    wacc,
    vWacc,
    waccOk,
    diff: vWacc === null ? null : vWacc - apv,
    npvWacc: vWacc === null ? null : vWacc - PLANT.price,
    npvApv: apv - PLANT.price,
    debtRatio0: apv > 0 ? input.d0 / apv : NaN,
    noShield: input.d0 === 0 || input.tau === 0,
    kdAboveKa: input.kD > input.kA,
  }
}

/** Initial loan at which the single-WACC value equals the APV (bisection on D0 ∈ [0, 3500]); null when not bracketed. */
export function matchingLoan(input: LoanInput): number | null {
  const gap = (d0: number): number => {
    const r = loan({ ...input, d0 })
    return r.diff === null ? NaN : r.diff
  }
  let lo = 0
  let hi = 3500
  const gl = gap(lo)
  const gh = gap(hi)
  if (!Number.isFinite(gl) || !Number.isFinite(gh) || gl * gh > 0) return null
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    const gm = gap(mid)
    if (gl * gm <= 0) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

/** f10-2: debt ratio D_t / V_t (t = 0..9) and the implied one-year WACC w_t (t = 1..10) for a loan of size d0. */
export function loanPath(d0: number, kA = PLANT.kA, kD = PLANT.kD, tau = PLANT.tax) {
  const flows = plantFlows().map((y) => y.fcf)
  const ratio: number[] = []
  const wacc: number[] = []
  for (let t = 0; t <= 9; t++) {
    const v = unleveredAt(flows, kA, t) + shieldValueAt(d0, kD, tau, t)
    ratio.push(loanBalance(d0, t) / v)
  }
  for (let t = 1; t <= 10; t++) {
    const u = unleveredAt(flows, kA, t - 1)
    const s = shieldValueAt(d0, kD, tau, t - 1)
    const ts = tau * kD * loanBalance(d0, t - 1)
    wacc.push((kA * u + kD * s - ts) / (u + s))
  }
  return { ratio, wacc }
}

/** f10-3 layers. */
export function layers() {
  const base = loan({ ...LOAN_DEFAULT, d0: 0 }).u
  const s1500 = shieldValueAt(1500, PLANT.kD, PLANT.tax, 0)
  const s2800 = shieldValueAt(2800, PLANT.kD, PLANT.tax, 0)
  return { base, s1500, s2800, distress: 100 }
}

/* ───────────── modernization (f10-4, i10-2) ───────────── */

export interface ModInput {
  sunk: boolean
  interest: boolean
  overhead: boolean
  inflation: boolean
  wc: boolean
  s1: number
  g: number
  r: number
}
export const MOD_DEFAULT: ModInput = { sunk: false, interest: false, overhead: false, inflation: true, wc: true, s1: 2800, g: 0.03, r: 0.1 }
export const MOD_DRAFT: ModInput = { sunk: true, interest: true, overhead: true, inflation: false, wc: false, s1: 2800, g: 0.03, r: 0.1 }

/** Date-0 outlay and the eight after-tax cash flows of the modernization. */
export function modFlows(m: ModInput): { outlay: number; cf: number[] } {
  const outlay = 10000 + (m.sunk ? 300 : 0) + (m.wc ? 500 : 0)
  const cf: number[] = []
  for (let t = 1; t <= 8; t++) {
    const s = m.inflation ? m.s1 * (1 + m.g) ** (t - 1) : m.s1
    const ded = (m.interest ? 480 : 0) + (m.overhead ? 250 : 0)
    cf.push((s - ded - 1250) * 0.6 + 1250 + (t === 8 && m.wc ? 500 : 0))
  }
  return { outlay, cf }
}

export const modNpvAt = (outlay: number, cf: number[], r: number): number => -outlay + cf.reduce((a, f, i) => a + f / (1 + r) ** (i + 1), 0)

export function modNpv(m: ModInput): number {
  const { outlay, cf } = modFlows(m)
  return modNpvAt(outlay, cf, m.r)
}

/** IRR by bisection on (−50 %, 200 %) to 1e-8; null when the endpoints do not bracket a root. */
export function modIrr(outlay: number, cf: number[]): number | null {
  let lo = -0.5
  let hi = 2
  const flo = modNpvAt(outlay, cf, lo)
  const fhi = modNpvAt(outlay, cf, hi)
  if (!Number.isFinite(flo) || !Number.isFinite(fhi) || flo * fhi > 0) return null
  if (flo === 0) return lo
  if (fhi === 0) return hi
  while (hi - lo > 1e-9) {
    const mid = (lo + hi) / 2
    const fm = modNpvAt(outlay, cf, mid)
    if (flo * fm <= 0) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

/** Cumulative undiscounted cash flow by year 0..8 and the interpolated payback (null when never non-negative). */
export function modPayback(outlay: number, cf: number[]): { cum: number[]; payback: number | null } {
  const cum = [-outlay]
  cf.forEach((f, i) => cum.push(cum[i] + f))
  for (let t = 1; t < cum.length; t++) {
    if (cum[t] >= 0) return { cum, payback: t - 1 + -cum[t - 1] / cf[t - 1] }
  }
  return { cum, payback: null }
}

/** Year-1 saving that makes the NPV zero (bisection over 500..6000); null when it does not exist in range. */
export function breakEvenSaving(m: ModInput): number | null {
  const f = (s1: number) => modNpv({ ...m, s1 })
  let lo = 500
  let hi = 6000
  const flo = f(lo)
  const fhi = f(hi)
  if (flo * fhi > 0) return null
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    if (flo * f(mid) <= 0) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

/** f10-4: the draft NPV and the five repairs, each measured as the change when that flaw alone is switched off. */
export function repairs() {
  const draft = modNpv(MOD_DRAFT)
  const steps = [
    { label: 'Remove sunk study 300', apply: (m: ModInput): ModInput => ({ ...m, sunk: false }) },
    { label: 'Remove interest 480 a year', apply: (m: ModInput): ModInput => ({ ...m, interest: false }) },
    { label: 'Remove allocated overhead 250 a year', apply: (m: ModInput): ModInput => ({ ...m, overhead: false }) },
    { label: 'Let savings grow with 3% inflation', apply: (m: ModInput): ModInput => ({ ...m, inflation: true }) },
    { label: 'Add working capital 500', apply: (m: ModInput): ModInput => ({ ...m, wc: true }) },
  ]
  let m = MOD_DRAFT
  let level = draft
  const out = steps.map((s) => {
    m = s.apply(m)
    const next = modNpv(m)
    const delta = next - level
    level = next
    return { label: s.label, delta, level }
  })
  return { draft, steps: out, corrected: level }
}
