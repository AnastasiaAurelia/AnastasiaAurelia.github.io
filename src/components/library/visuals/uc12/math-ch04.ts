/**
 * Pure maths for UC12 chapter 4 (f4-1, i4-1, f4-2, f4-3, i4-2): Fisher's two-agent economy with log utility,
 * the doubling-time rules, the annuity-as-two-perpetuities decomposition and the level-payment loan.
 * Checked against the chapter's numbers in ../__tests__/uc12-ch04-math.test.ts.
 */

/* ───────────── f4-1 / i4-1: two-agent Fisher economy ───────────── */

export interface FisherEcon {
  /** Impatience parameters: u_i = ln x1 + gamma_i ln x2, so a_i = 1/(1 + gamma_i). */
  gammaA: number
  gammaB: number
  /** Endowments (date 1, date 2). */
  eA: [number, number]
  eB: [number, number]
}

/** Supply of date-1 apples (the economy of the chapter has 2). */
export const SUPPLY1 = 2

export const weightOf = (gamma: number): number => 1 / (1 + gamma)

/** Total demand for date-1 apples at the rate factor R = p1/p2: sum a_i (e1_i + e2_i / R). */
export function demand(e: FisherEcon, R: number): number {
  const aA = weightOf(e.gammaA)
  const aB = weightOf(e.gammaB)
  return aA * (e.eA[0] + e.eA[1] / R) + aB * (e.eB[0] + e.eB[1] / R)
}

/** Equilibrium R, or null when nobody holds date-1 apples (denominator 0). */
export function realFactor(e: FisherEcon): number | null {
  const aA = weightOf(e.gammaA)
  const aB = weightOf(e.gammaB)
  const num = aA * e.eA[1] + aB * e.eB[1]
  const den = SUPPLY1 - aA * e.eA[0] - aB * e.eB[0]
  if (!(den > 1e-12)) return null
  return num / den
}

/** The four cases of f4-1. */
export const F41_BASE: FisherEcon = { gammaA: 0.5, gammaB: 1, eA: [1, 3], eB: [1, 1] }
export const F41_CASES: { key: string; name: string; econ: FisherEcon }[] = [
  { key: 'base', name: 'Base', econ: F41_BASE },
  { key: 'impatient', name: 'A more impatient (γ_A = 1/3)', econ: { ...F41_BASE, gammaA: 1 / 3 } },
  { key: 'windfall', name: 'Windfall (e²_A = 4)', econ: { ...F41_BASE, eA: [1, 4] } },
  { key: 'redistribution', name: 'Redistribution (0.5 apple today from A to B)', econ: { ...F41_BASE, eA: [0.5, 3], eB: [1.5, 1] } },
]

export interface I41Params {
  gammaA: number
  gammaB: number
  e2A: number
  e2B: number
  tau: number
  /** Inflation in percent. */
  g: number
}
export const I41_DEFAULTS: I41Params = { gammaA: 0.5, gammaB: 1, e2A: 3, e2B: 1, tau: 0, g: 0 }

export const i41Econ = (p: I41Params): FisherEcon => ({ gammaA: p.gammaA, gammaB: p.gammaB, eA: [1 - p.tau, p.e2A], eB: [1 + p.tau, p.e2B] })

export interface I41Result {
  /** null when nobody holds date-1 apples. */
  R: number | null
  real: number | null
  nominal: number | null
  piAlpha: number | null
  piBeta: number | null
  /** [x1_A, x2_A, x1_B, x2_B] */
  cons: [number, number, number, number] | null
  /** x1_A + x1_B − 2 */
  check: number | null
  negativeRate: boolean
  equalPatience: boolean
}

export function fisherI41(p: I41Params): I41Result {
  const e = i41Econ(p)
  const R = realFactor(e)
  const equalPatience = Math.abs(p.gammaA - p.gammaB) < 1e-12
  if (R === null || !Number.isFinite(R)) return { R: null, real: null, nominal: null, piAlpha: null, piBeta: null, cons: null, check: null, negativeRate: false, equalPatience }
  const aA = weightOf(p.gammaA)
  const aB = weightOf(p.gammaB)
  const wA = R * e.eA[0] + e.eA[1]
  const wB = R * e.eB[0] + e.eB[1]
  const cons: [number, number, number, number] = [(aA * wA) / R, (1 - aA) * wA, (aB * wB) / R, (1 - aB) * wB]
  return {
    R,
    real: R - 1,
    nominal: R * (1 + p.g / 100) - 1,
    piAlpha: 1 / R,
    piBeta: 2 / R,
    cons,
    check: cons[0] + cons[2] - SUPPLY1,
    negativeRate: R < 1,
    equalPatience,
  }
}

/* ───────────── f4-2: doubling time ───────────── */

/** Exact doubling time ln 2 / ln(1 + i) for i as a fraction. */
export const doublingExact = (i: number): number => Math.log(2) / Math.log(1 + i)
/** Rule of 72 and rule of 69.3 for i as a PERCENT. */
export const rule72 = (iPct: number): number => 72 / iPct
export const rule693 = (iPct: number): number => 69.3 / iPct
/** Relative error of a rule against the exact time, in percent. */
export const ruleError = (rule: number, exact: number): number => (rule / exact - 1) * 100

export const F42_RATES = [1, 2, 3, 6, 8, 10, 12, 20]

/* ───────────── f4-3: annuity as perpetuity minus delayed perpetuity ───────────── */

export function annuityParts(C: number, i: number, T: number): { perpetuity: number; discount: number; delayedToday: number; annuity: number } {
  const perpetuity = C / i
  const discount = (1 + i) ** T
  const delayedToday = perpetuity / discount
  return { perpetuity, discount, delayedToday, annuity: perpetuity - delayedToday }
}
export const F43 = { C: 12, i: 0.06, T: 24, horizon: 40 }

/* ───────────── i4-2: level-payment loan ───────────── */

export interface LoanParams {
  V: number
  /** Quoted annual rate in percent. */
  ratePct: number
  years: number
  /** Payments per year: 1 or 12. */
  k: 1 | 12
}
export const LOAN_DEFAULTS: LoanParams = { V: 100000, ratePct: 8, years: 30, k: 12 }

export interface LoanPayment {
  j: number
  interest: number
  principal: number
  balance: number
  cumInterest: number
}
export interface Loan {
  m: number
  n: number
  C: number
  total: number
  totalInterest: number
  effective: number
  zeroRate: boolean
  tooLarge: boolean
  schedule: LoanPayment[]
}

export function loan(p: LoanParams): Loan {
  const m = p.ratePct / 100 / p.k
  const n = p.k * p.years
  const zeroRate = m === 0
  const C = zeroRate ? p.V / n : (p.V * m) / (1 - (1 + m) ** -n)
  const schedule: LoanPayment[] = []
  let B = p.V
  let cum = 0
  for (let j = 1; j <= n; j++) {
    const interest = m * B
    B = B * (1 + m) - C
    if (j === n) B = Math.abs(B) < 1e-6 * Math.max(1, p.V) ? 0 : B
    cum += interest
    schedule.push({ j, interest, principal: C - interest, balance: B, cumInterest: cum })
  }
  return { m, n, C, total: n * C, totalInterest: n * C - p.V, effective: (1 + m) ** p.k - 1, zeroRate, tooLarge: !(C <= 1e9), schedule }
}

/** Index (1-based) of the "middle" payment: ceil(n/2). */
export const midPayment = (n: number): number => Math.ceil(n / 2)
