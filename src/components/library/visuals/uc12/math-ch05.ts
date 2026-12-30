/**
 * Pure maths for UC12 chapter 5 (f5-1 … f5-5, i5-1, i5-2): permanent cut against a temporary shock, yields of bonds
 * and of cash-flow streams, zero prices / spot / forward rates from five bonds, dynamic present values and the
 * level-payment mortgage by backward induction. Checked in ../__tests__/uc12-ch05-math.test.ts.
 */

/* ───────────── f5-1 ───────────── */

/** Level permanent cut x(r) = 100 (1 − (1 + r)^−10) equivalent to losing 100 a year for 10 years. */
export const permanentCut = (r: number, shock = 100, years = 10): number => shock * (1 - (1 + r) ** -years)

/* ───────────── f5-2 ───────────── */

/** g(y): 7 a year for nine years and 107 at year 10, discounted at the trial yield y. */
export function bondValue(y: number): number {
  let s = 0
  for (let k = 1; k <= 10; k++) s += (k === 10 ? 107 : 7) / (1 + y) ** k
  return s
}
/** h(y) = 1 − 4/(1+y) + 3/(1+y)². */
export const streamValue = (y: number): number => 1 - 4 / (1 + y) + 3 / (1 + y) ** 2

/** Root of a monotone-decreasing function f(y) = target on [lo, hi] by bisection, or null when not bracketed. */
export function bisectDecreasing(f: (y: number) => number, target: number, lo: number, hi: number): number | null {
  let a = lo
  let b = hi
  const fa = f(a) - target
  const fb = f(b) - target
  if (!Number.isFinite(fa) || !Number.isFinite(fb) || fa < 0 || fb > 0) return null
  for (let i = 0; i < 200; i++) {
    const mid = (a + b) / 2
    const v = f(mid) - target
    if (v > 0) a = mid
    else b = mid
  }
  return (a + b) / 2
}

export const F52_PRICE = 105

/* ───────────── i5-1 / f5-3 / f5-4: five-bond market ───────────── */

export const FACE = 100
export const I51_DEFAULT_COUPONS = [1, 2, 3, 4, 5]
export const I51_DEFAULT_PRICES = [100.1, 100.2, 100.3, 100.4, 100.5]
export const I51_DEFAULT_Q = 0.93

export interface BondMarket {
  /** Zero prices pi_1..pi_5. */
  pi: number[]
  /** Coupon yields (null when no root in [−50 %, 100 %]). */
  y: (number | null)[]
  /** Spot rates (null when pi ≤ 0). */
  s: (number | null)[]
  /** Forward rates f_(n−1) (null when a zero price is not positive). */
  f: (number | null)[]
  negativeZero: boolean
  /** Maturities n (1-based) with pi_n > pi_(n−1). */
  increasing: number[]
}

/** Present value of bond n (1-based) at yield y. */
export function bondPv(coupon: number, n: number, y: number): number {
  let s = 0
  for (let k = 1; k <= n; k++) s += (k === n ? FACE + coupon : coupon) / (1 + y) ** k
  return s
}

export function solveMarket(coupons: number[], prices: number[]): BondMarket {
  const N = coupons.length
  const pi: number[] = []
  for (let n = 1; n <= N; n++) {
    const prior = pi.reduce((a, b) => a + b, 0)
    pi.push((prices[n - 1] - coupons[n - 1] * prior) / (FACE + coupons[n - 1]))
  }
  const negativeZero = pi.some((v) => !(v > 0))
  const y = coupons.map((c, i) => bisectDecreasing((yy) => bondPv(c, i + 1, yy), prices[i], -0.5, 1))
  const s = pi.map((v, i) => (v > 0 ? v ** (-1 / (i + 1)) - 1 : null))
  const f = pi.map((v, i) => {
    const prev = i === 0 ? 1 : pi[i - 1]
    return v > 0 && prev > 0 ? prev / v - 1 : null
  })
  const increasing: number[] = []
  pi.forEach((v, i) => {
    const prev = i === 0 ? 1 : pi[i - 1]
    if (v > prev + 1e-15) increasing.push(i + 1)
  })
  return { pi, y, s, f, negativeZero, increasing }
}

/** Profit per 1,000,000 from a 3-year zero priced at q: 1,000,000 (q − pi_3). */
export const zeroProfit = (q: number, pi3: number): number => 1_000_000 * (q - pi3)

/** f5-4: value just after each payment along the forward curve, PV_5 = 0 back to PV_0. Returns [PV_0 … PV_5]. */
export function dynamicPv(cash: number[], f: number[]): number[] {
  const N = cash.length
  const out = new Array<number>(N + 1).fill(0)
  for (let t = N - 1; t >= 0; t--) out[t] = (cash[t] + out[t + 1]) / (1 + f[t])
  return out
}
export const F54_CASH = [5, 5, 5, 5, 105]

/* ───────────── f5-5: premium bond ───────────── */

export interface PremiumYear {
  year: number
  pvPrev: number
  /** Percent of PV_(t−1). */
  cash: number
  value: number
  total: number
}
export function premiumBond(coupon = 8, years = 5, rate = 0.06, shown = 4): { pv: number[]; rows: PremiumYear[] } {
  const pv = new Array<number>(years + 1).fill(0)
  for (let t = years - 1; t >= 0; t--) pv[t] = (coupon + (t === years - 1 ? FACE : 0) + pv[t + 1]) / (1 + rate)
  const rows: PremiumYear[] = []
  for (let t = 1; t <= shown; t++) {
    const cash = (coupon / pv[t - 1]) * 100
    const value = ((pv[t] - pv[t - 1]) / pv[t - 1]) * 100
    rows.push({ year: t, pvPrev: pv[t - 1], cash, value, total: cash + value })
  }
  return { pv, rows }
}

/* ───────────── i5-2: level-payment mortgage, backward induction ───────────── */

/** Annuity factor a_n = (1 − (1 + r)^−n) / r, with a_n = n when r = 0. */
export const annuityFactor = (r: number, n: number): number => (r === 0 ? n : (1 - (1 + r) ** -n) / r)

export interface MortgageParams {
  L: number
  /** Percent per year. */
  ratePct: number
  N: number
}
export const MORTGAGE_DEFAULTS: MortgageParams = { L: 100, ratePct: 7, N: 30 }

export const loanMatchingPayment = (p: MortgageParams): number => p.L / annuityFactor(p.ratePct / 100, p.N)

export interface Mortgage {
  /** Balances B_0 … B_N (backward recursion). */
  balance: number[]
  /** Closed form p a_(N−t), for cross-checking. */
  closed: number[]
  /** Year t = 1…N: interest r B_(t−1) and principal p − r B_(t−1). */
  interest: number[]
  principal: number[]
  B0: number
  gap: number
  /** Payment does not cover the first year's interest. */
  growing: boolean
  mismatch: boolean
}

export function mortgage(p: MortgageParams, pay: number): Mortgage {
  const r = p.ratePct / 100
  const balance = new Array<number>(p.N + 1).fill(0)
  for (let t = p.N - 1; t >= 0; t--) balance[t] = (pay + balance[t + 1]) / (1 + r)
  const closed = balance.map((_, t) => pay * annuityFactor(r, p.N - t))
  const interest: number[] = []
  const principal: number[] = []
  for (let t = 1; t <= p.N; t++) {
    interest.push(r * balance[t - 1])
    principal.push(pay - r * balance[t - 1])
  }
  const B0 = balance[0]
  return { balance, closed, interest, principal, B0, gap: B0 - p.L, growing: pay <= r * B0, mismatch: Math.abs(B0 - p.L) > 1e-4 }
}
