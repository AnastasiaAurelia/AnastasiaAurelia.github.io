/** UC18 chapter 1 — balance sheets and leverage: pure maths for f1-1 … i1-2 (TS↔Python parity in __tests__/uc18-ch01-math.test.ts). */

/** 95th percentile of the standard Normal (the chapter's constant). */
export const Z95 = 1.6449

/** Standard Normal distribution function (Marsaglia's series; |x| ≥ 9 is taken as 0 or 1). */
export function normCdf(x: number): number {
  if (!Number.isFinite(x)) return Number.isNaN(x) ? NaN : x > 0 ? 1 : 0
  if (x < -9) return 0
  if (x > 9) return 1
  let term = x
  let sum = x
  for (let n = 1; n < 400; n++) {
    term *= (x * x) / (2 * n + 1)
    sum += term
    if (Math.abs(term) < 1e-17 * Math.abs(sum)) break
  }
  return Math.min(1, Math.max(0, 0.5 + (sum * Math.exp((-x * x) / 2)) / Math.sqrt(2 * Math.PI)))
}

/** Standard-Normal-shaped density N(1, σ) at p. */
export const normPdf = (p: number, mean: number, sigma: number): number => Math.exp(-0.5 * ((p - mean) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI))

/* ───────── f1-1 / f1-4 balance-sheet numbers ───────── */

export interface BalanceSheet {
  title: string
  safe?: number
  subprime?: number
  cash?: number
  assets: number
  deposits: number
  capital: number
  leverage: number
}

const sheet = (title: string, assets: number, deposits: number, capital: number, parts: Partial<Pick<BalanceSheet, 'safe' | 'subprime' | 'cash'>> = {}): BalanceSheet => ({ title, assets, deposits, capital, leverage: assets / capital, ...parts })

/** f1-1: one bank before / after losing half of 16 of subprime / after recapitalising by 2.64. */
export const F11_SHEETS: BalanceSheet[] = [
  sheet('Before', 160, 150, 10, { safe: 144, subprime: 16 }),
  sheet('After subprime halves', 152, 150, 2, { safe: 144, subprime: 8 }),
  sheet('After recapitalisation by 2.64', 154.64, 150, 4.64, { safe: 144, subprime: 8, cash: 2.64 }),
]
export const BASEL_LIMIT = 100 / 3

/** Capital raise that brings leverage back to `target` after a loss: K' = A/target, raise = K' − K with new cash on both sides. */
export function recapitalise(assets: number, capital: number, target: number): number {
  // raise x on both sides: (A + x)/(K + x) = target  →  x = (A − target K)/(target − 1)
  return (assets - target * capital) / (target - 1)
}

/** f1-4: the lecture example (no currency). */
export const F14_SHEETS: BalanceSheet[] = [
  sheet('Start', 110, 99, 11),
  sheet('After price fall', 109, 99, 10),
  sheet('Repair by selling', 100, 90, 10),
  sheet('Repair by raising capital', 110, 99, 11),
  sheet('Larger shock (5 percent)', 95, 90, 5),
  sheet('Sell 45', 50, 45, 5),
]

/** Forced sale needed to restore leverage λ after a capital loss: S = (λ − 1)·loss when leverage was exactly λ. */
export const forcedSale = (lambda: number, loss: number): number => (lambda - 1) * loss
/** Sale needed from a sheet (assets A, capital K) to return to leverage λ: S = A − λK. */
export const saleToTarget = (assets: number, capital: number, lambda: number): number => assets - lambda * capital

/* ───────── f1-2: uniform return on [0, 2] ───────── */

/** Critical return p* = 1 − 1/e (null when e ≤ 1: the bank cannot fail). */
export const criticalReturn = (e: number): number | null => (e > 1 ? 1 - 1 / e : null)
/** P(θ < p*) for θ uniform on [0, 2]. */
export const uniformFailure = (e: number): number => {
  const p = criticalReturn(e)
  return p === null ? 0 : Math.min(1, Math.max(0, p / 2))
}
export const F12_PANELS = [
  { name: 'A', e: 2, text: 'bank today' },
  { name: 'B', e: 1.25, text: 'after cutting risky assets to 5/24 of assets, or raising capital by 0.12 D' },
  { name: 'C', e: 1, text: 'risky assets fully funded by capital' },
] as const

/* ───────── i1-1: normal returns ───────── */

export interface BankRisk {
  e: number
  /** null when e ≤ 1 (threshold at or below 0). */
  pStar: number | null
  /** (p* − 1)/σ, null when p* is not applicable. */
  z: number | null
  /** Default probability (0 when the bank cannot fail). */
  P: number
  cannotFail: boolean
  /** 5 % value at risk as a fraction of total assets. */
  VaR: number
  capitalShare: number
  /** Largest safe leverage 1/(Z95 σ α); null = no limit (α = 0). */
  maxLambda: number | null
  passes: boolean
}

export function bankRisk(lambda: number, alpha: number, sigma: number): BankRisk {
  const e = alpha * lambda
  const cannotFail = alpha === 0 || e <= 1
  const pStar = cannotFail ? null : 1 - 1 / e
  const z = pStar === null ? null : (pStar - 1) / sigma
  const P = z === null ? 0 : normCdf(z)
  const VaR = Z95 * sigma * alpha
  const capitalShare = 1 / lambda
  const maxLambda = alpha === 0 ? null : 1 / (Z95 * sigma * alpha)
  return { e, pStar, z, P, cannotFail, VaR, capitalShare, maxLambda, passes: capitalShare >= VaR - 1e-12 }
}

/** Balance sheet drawn to scale with total assets L = 100. */
export function bankSheet(lambda: number, alpha: number) {
  const L = 100
  const K = L / lambda
  return { L, K, debt: L - K, risky: alpha * L, reserves: (1 - alpha) * L }
}

/** Percent text for P: "less than 0.01 %" below 0.01 %. */
export const probText = (P: number): string => (P <= 0 ? '0.00 %' : P * 100 < 0.01 ? 'less than 0.01 %' : `${(P * 100).toFixed(2)} %`)

/* ───────── f1-3: iso-exposure curves ───────── */

export const F13_EXPOSURES = [5, 10, 17.3, 30] as const
/** Points (λ, α = e/λ) of the curve of exposure e for λ from max(e, 1) to `to`. */
export function isoExposure(e: number, to = 60, n = 120): [number, number][] {
  const from = Math.max(e, 1)
  const out: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const l = from + ((to - from) * i) / n
    out.push([l, Math.min(1, e / l)])
  }
  return out
}
/** Boundary α = 1/λ of the never-fails region (λ ≥ 1). */
export function neverFailsBoundary(from = 1, to = 60, n = 120): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const l = from + ((to - from) * i) / n
    out.push([l, 1 / l])
  }
  return out
}
export const F13_POINTS = {
  us: { lambda: 19.2, alpha: 0.9 },
  eu: { lambda: 52, alpha: 0.33 },
  euRisky: { lambda: 52, alpha: 1 },
} as const

/* ───────── i1-2: fire-sale loop ───────── */

export interface FireRound {
  round: number
  q: number
  A: number
  D: number
  K: number
  /** Sale in this round (0 for the final state row). */
  S: number
}
export type FireStatus = 'settled' | 'fails' | 'limit'
export interface FireResult {
  rows: FireRound[]
  status: FireStatus
  /** Sales performed (number of sale rounds). */
  saleRounds: number
  totalSold: number
  /** State at which the loop stopped. */
  final: FireRound
  /** Round at which the bank failed (status fails). */
  failRound: number | null
}

export const FIRE_K0 = 11
export const FIRE_MAX_ROUNDS = 500

export function fireSale(shock: number, lambda: number, kappa: number, tol = 1e-3): FireResult {
  const A0 = lambda * FIRE_K0
  let D = A0 - FIRE_K0
  let n = A0
  let q = 1 - shock / A0
  const rows: FireRound[] = []
  let total = 0
  let r = 0
  const done = (status: FireStatus, A: number, K: number): FireResult => {
    const final: FireRound = { round: r, q, A, D, K, S: 0 }
    return { rows: [...rows, final], status, saleRounds: rows.length, totalSold: total, final, failRound: status === 'fails' ? r : null }
  }
  for (;;) {
    const A = n * q
    const K = A - D
    if (K <= 0) return done('fails', A, K)
    const S = A - lambda * K
    if (S <= tol) return done('settled', A, K)
    if (S >= A) return done('fails', A, K)
    rows.push({ round: r, q, A, D, K, S })
    total += S
    const s = S / q
    const f = s / n
    n -= s
    D -= S
    q *= 1 - kappa * f
    r += 1
    if (r > FIRE_MAX_ROUNDS) return done('limit', A, K)
  }
}

export const loopGain = (lambda: number, kappa: number): number => (lambda - 1) * kappa
export const criticalKappa = (lambda: number): number | null => (lambda > 1 ? 1 / (lambda - 1) : null)
