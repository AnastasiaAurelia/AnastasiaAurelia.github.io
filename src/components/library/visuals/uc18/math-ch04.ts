/** UC18 chapter 4 — liquidity shocks, credit lines, diversification and the bailout game: pure maths for f4-1 … i4-2 (parity in __tests__/uc18-ch04-math.test.ts). */

/** Baseline economy: project cost I = 10, entrepreneur's own cash A = 8, revenue R = 30. */
export const BASE = { I: 10, A: 8, R: 30 } as const
export const CREDIT_DEFAULT = { q: 0.5, X: 20, RE: 18 } as const

export interface CreditParams {
  q: number
  X: number
  RE: number
}

export type CreditStatus = 'no-pledgeable' | 'not-financeable' | 'no-line-needed' | 'no-risk' | 'financeable'

export interface Credit {
  /** Pledgeable income P = R − R_E. */
  P: number
  /** Needed: N = (I − A) + qX. */
  N: number
  slack: number
  /** Is a credit line needed (X > P)? */
  lineNeeded: boolean
  /** Fee f = q·max(X − P, 0). */
  fee: number
  /** Investors' date-0 contribution (I − A) + f. */
  contribution: number
  /** Investors' expected date-2 return when a line is needed: (1 − q)P. */
  investorReturn: number
  /** Bank share s = q(X − P)/((1 − q)P); null when not defined (no line needed, q ∉ (0, 1) or P ≤ 0). */
  share: number | null
  shareReason: 'ok' | 'not-needed' | 'q-one' | 'q-zero' | 'no-pledgeable'
  surplusWith: number
  /** (1 − q)R − I; null when investors would not accept (1 − q)P ≥ I − A. */
  surplusWithout: number | null
  status: CreditStatus
}

export function credit({ q, X, RE }: CreditParams): Credit {
  const { I, A, R } = BASE
  const P = R - RE
  const N = I - A + q * X
  const slack = P - N
  const lineNeeded = X > P
  const fee = q * Math.max(X - P, 0)
  let share: number | null = null
  let shareReason: Credit['shareReason'] = 'ok'
  if (P <= 0) shareReason = 'no-pledgeable'
  else if (!lineNeeded) shareReason = 'not-needed'
  else if (q >= 1) shareReason = 'q-one'
  else if (q <= 0) shareReason = 'q-zero'
  else share = (q * (X - P)) / ((1 - q) * P)
  if (shareReason === 'q-zero') share = 0
  const accepts = (1 - q) * P >= I - A - 1e-12
  const status: CreditStatus = P <= 0 ? 'no-pledgeable' : slack < -1e-12 ? 'not-financeable' : q <= 0 ? 'no-risk' : !lineNeeded ? 'no-line-needed' : 'financeable'
  return {
    P,
    N,
    slack,
    lineNeeded,
    fee,
    contribution: I - A + fee,
    investorReturn: (1 - q) * P,
    share,
    shareReason,
    surplusWith: R - I - q * X,
    surplusWithout: accepts ? (1 - q) * R - I : null,
    status,
  }
}

/* ───────── f4-3: one bank versus two banks (baseline) ───────── */

export function bankTally() {
  const c = credit(CREDIT_DEFAULT)
  const { q, X } = CREDIT_DEFAULT
  const s = c.share ?? 0
  const oneBank = { pays: q * X, portfolio: q * c.P + (1 - q) * s * c.P }
  /** Bank 1 (firm has the overrun): fee + 12 claim, pays 20. */
  const bank1 = { fee: c.fee, pays: X, claim: c.P, net: c.fee - X + c.P, assemble: c.fee + c.P, need: X, short: X - (c.fee + c.P) }
  const bank2 = { fee: c.fee, pays: 0, net: c.fee }
  return { oneBank, bank1, bank2, aggregate: bank1.fee + bank2.fee + c.P, need: X }
}

/* ───────── f4-4: stylised bailout game ───────── */

export const BAILOUT = { k: 1, F: 3, lambda: 0.5, rescueCost: 8, q: 0.5 } as const

export function bailoutGame(p: { k: number; F: number; lambda: number; rescueCost: number; q: number } = BAILOUT) {
  const diversify = { welfare: 10 - p.k, bank: -p.k }
  const rescue = { welfare: 10 - p.q * p.rescueCost * p.lambda, bank: 0 }
  const noRescue = { welfare: 5 - p.q * p.F, bank: -p.q * p.F }
  const governmentRescues = rescue.welfare > noRescue.welfare
  const concentrateBank = governmentRescues ? rescue.bank : noRescue.bank
  const banksConcentrate = concentrateBank > diversify.bank
  const equilibriumWelfare = banksConcentrate ? (governmentRescues ? rescue.welfare : noRescue.welfare) : diversify.welfare
  return { diversify, rescue, noRescue, governmentRescues, banksConcentrate, equilibriumWelfare, costOfNoCommitment: diversify.welfare - equilibriumWelfare }
}

/* ───────── i4-2: finite portfolio ───────── */

export const PORTFOLIO = { P: 12, X: 20, s: 2 / 3 } as const

export interface Portfolio {
  /** Value of the portfolio V = 12K + 8(n − K) + ρ. */
  V: number
  /** Liquidity needed N = 20K. */
  N: number
  diff: number
  solvent: boolean
  /** K* = floor((8n + ρ)/16). */
  threshold: number
  /** P(K ≤ K*) for K ~ Binomial(n, 1/2). */
  pSolvent: number
}

/** Binomial(n, 1/2) probability mass function for k = 0..n (exact products of binomial coefficients; n ≤ 60). */
export function binomialPmf(n: number): number[] {
  const out: number[] = []
  let c = 1
  for (let k = 0; k <= n; k++) {
    out.push(c / 2 ** n)
    c = (c * (n - k)) / (k + 1)
  }
  return out
}

export function portfolio(n: number, K: number, rho: number): Portfolio {
  const sP = PORTFOLIO.s * PORTFOLIO.P
  const V = PORTFOLIO.P * K + sP * (n - K) + rho
  const N = PORTFOLIO.X * K
  const threshold = Math.floor((8 * n + rho) / 16 + 1e-12)
  const pmf = binomialPmf(n)
  let p = 0
  for (let k = 0; k <= Math.min(threshold, n); k++) p += pmf[k]
  return { V, N, diff: V - N, solvent: V >= N - 1e-9, threshold, pSolvent: Math.min(1, Math.max(0, p)) }
}
