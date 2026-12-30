/**
 * UC11 chapter 18 — pure mathematics for f18-1 … f18-5, i18-1 and i18-2 (bootstrapped discount factors, one-step
 * binomial replication, real-world versus risk-neutral densities, Black–Scholes prices and Greeks, put–call parity,
 * the digital option and its call spreads). No React; unit-tested in uc11-ch18-math.test.ts against ch18_verify.py.
 */
import { normCdf, normPdf } from '../uc02/math-ch10'

export { normCdf, normPdf }

/* ───────────── f18-1: bootstrapping discount factors ───────────── */

export const F181_BONDS = [
  { maturity: 1, coupon: 3, price: 99.03 },
  { maturity: 2, coupon: 4, price: 99.62 },
  { maturity: 3, coupon: 5, price: 100.95 },
] as const

/** Z_1, Z_2, Z_3 from face-100 annual-coupon bonds: Z_t = (price_t − coupon_t Σ_{s<t} Z_s)/(100 + coupon_t). */
export function bootstrap(bonds: readonly { maturity: number; coupon: number; price: number }[] = F181_BONDS): number[] {
  const z: number[] = []
  for (const b of bonds) {
    const annuity = z.reduce((s, v) => s + v, 0)
    z.push((b.price - b.coupon * annuity) / (100 + b.coupon))
  }
  return z
}
/** Continuously compounded zero rates z(t) = −ln Z_t / t, in decimals. */
export const zeroRates = (z: number[]): number[] => z.map((v, i) => -Math.log(v) / (i + 1))
/** One-year forward rates f(t − 1, t) = ln(Z_{t−1}/Z_t) with Z_0 = 1. */
export const forwardRates = (z: number[]): number[] => z.map((v, i) => Math.log((i === 0 ? 1 : z[i - 1]) / v))

/* ───────────── i18-1: one-step binomial replication ───────────── */

export type Claim = 'call' | 'put' | 'forward' | 'digital'

export interface TreeInputs {
  S0: number
  S1: number
  S2: number
  r: number
  dt: number
  K: number
  claim: Claim
  p: number
}
export const I181_DEFAULT: TreeInputs = { S0: 100, S1: 115, S2: 90, r: 0.05, dt: 0.25, K: 100, claim: 'call', p: 0.8 }

export function payoff(claim: Claim, S: number, K: number): number {
  switch (claim) {
    case 'call':
      return Math.max(S - K, 0)
    case 'put':
      return Math.max(K - S, 0)
    case 'forward':
      return S - K
    default:
      return S > K ? 1 : 0
  }
}

export type TreeResult =
  | { kind: 'order' }
  | { kind: 'arbitrage-up'; g: number; prn: number }
  | { kind: 'arbitrage-down'; g: number; prn: number }
  | {
      kind: 'ok'
      g: number
      prn: number
      f1: number
      f2: number
      a: number
      B: number
      f0: number
      rnPrice: number
      naive: number
      /** Portfolio value at each leaf: aS_i + B e^{r dt} (equals the payoff). */
      port1: number
      port2: number
      bondLeaf: number
    }

export function replicate(t: TreeInputs): TreeResult {
  if (!(t.S1 > t.S2)) return { kind: 'order' }
  const g = Math.exp(t.r * t.dt)
  const prn = (t.S0 * g - t.S2) / (t.S1 - t.S2)
  const s0g = t.S0 * g
  if (s0g <= t.S2) return { kind: 'arbitrage-up', g, prn }
  if (s0g >= t.S1) return { kind: 'arbitrage-down', g, prn }
  const f1 = payoff(t.claim, t.S1, t.K)
  const f2 = payoff(t.claim, t.S2, t.K)
  const a = (f1 - f2) / (t.S1 - t.S2)
  const B = (f2 * t.S1 - f1 * t.S2) / ((t.S1 - t.S2) * g)
  const f0 = a * t.S0 + B
  const rnPrice = (prn * f1 + (1 - prn) * f2) / g
  const naive = (t.p * f1 + (1 - t.p) * f2) / g
  return { kind: 'ok', g, prn, f1, f2, a, B, f0, rnPrice, naive, port1: a * t.S1 + B * g, port2: a * t.S2 + B * g, bondLeaf: B * g }
}

/* ───────────── Black–Scholes ───────────── */

export interface BsInputs {
  S: number
  K: number
  sigma: number
  r: number
  tau: number
}
export const I182_DEFAULT: BsInputs = { S: 100, K: 105, sigma: 0.25, r: 0.04, tau: 0.5 }

export interface Bs {
  /** True when τ = 0 (or σ√τ < 1e-6): limit values, d₁ and d₂ undefined. */
  atMaturity: boolean
  d1: number | null
  d2: number | null
  Nd1: number | null
  Nd2: number | null
  call: number
  put: number
  digital: number
  delta: number
  gamma: number | null
  parity: number
}

/** All Black–Scholes quantities with the spec's edge handling (never NaN). */
export function blackScholes(i: BsInputs): Bs {
  const { S, K, sigma, r, tau } = i
  const disc = Math.exp(-r * tau)
  if (tau <= 0) {
    const call = Math.max(S - K, 0)
    const put = Math.max(K - S, 0)
    return { atMaturity: true, d1: null, d2: null, Nd1: null, Nd2: null, call, put, digital: S > K ? 1 : 0, delta: S > K ? 1 : 0, gamma: null, parity: call - put - (S - K) }
  }
  const sd = sigma * Math.sqrt(tau)
  if (sd < 1e-6) {
    const call = Math.max(S - K * disc, 0)
    const put = Math.max(K * disc - S, 0)
    return { atMaturity: true, d1: null, d2: null, Nd1: null, Nd2: null, call, put, digital: S * Math.exp(r * tau) > K ? disc : 0, delta: S > K * disc ? 1 : 0, gamma: null, parity: call - put - (S - K * disc) }
  }
  const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * tau) / sd
  const d2 = d1 - sd
  const call = S * normCdf(d1) - K * disc * normCdf(d2)
  const put = K * disc * normCdf(-d2) - S * normCdf(-d1)
  return { atMaturity: false, d1, d2, Nd1: normCdf(d1), Nd2: normCdf(d2), call, put, digital: disc * normCdf(d2), delta: normCdf(d1), gamma: normPdf(d1) / (S * sd), parity: call - put - (S - K * disc) }
}

/** Call value C(S; K, σ, r, τ) with C(0) = 0 and the payoff at τ = 0. */
export function bsCall(S: number, K: number, sigma: number, r: number, tau: number): number {
  if (S <= 0) return 0
  if (tau <= 0) return Math.max(S - K, 0)
  const sd = sigma * Math.sqrt(tau)
  const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * tau) / sd
  return S * normCdf(d1) - K * Math.exp(-r * tau) * normCdf(d1 - sd)
}

/** Put value with P(0) = Ke^{−rτ} and the payoff at τ = 0. */
export function bsPut(S: number, K: number, sigma: number, r: number, tau: number): number {
  if (tau <= 0) return Math.max(K - S, 0)
  if (S <= 0) return K * Math.exp(-r * tau)
  const sd = sigma * Math.sqrt(tau)
  const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * tau) / sd
  return K * Math.exp(-r * tau) * normCdf(sd - d1) - S * normCdf(-d1)
}

/** Digital value e^{−rτ}N(d₂); 0 at S = 0, the step at τ = 0. */
export function bsDigital(S: number, K: number, sigma: number, r: number, tau: number): number {
  if (S <= 0) return 0
  if (tau <= 0) return S > K ? 1 : 0
  const sd = sigma * Math.sqrt(tau)
  const d2 = (Math.log(S / K) + (r - (sigma * sigma) / 2) * tau) / sd
  return Math.exp(-r * tau) * normCdf(d2)
}

/* ───────────── f18-2: real-world versus risk-neutral density ───────────── */

export const F182 = { S0: 100, K: 105, tau: 0.5, sigma: 0.25, r: 0.04, mu: 0.12 }

/** Lognormal density of S_T with drift m. */
export function lognormalDensity(s: number, m: number, p: { S0: number; tau: number; sigma: number } = F182): number {
  if (s <= 0) return 0
  const v = p.sigma * p.sigma * p.tau
  const z = Math.log(s / p.S0) - (m - (p.sigma * p.sigma) / 2) * p.tau
  return Math.exp(-(z * z) / (2 * v)) / (s * Math.sqrt(2 * Math.PI * v))
}
export const f182Median = (m: number): number => F182.S0 * Math.exp((m - (F182.sigma * F182.sigma) / 2) * F182.tau)
export const f182Mean = (m: number): number => F182.S0 * Math.exp(m * F182.tau)
/** P(S_T > K) when S_T has drift m: N(d₂) with r replaced by m. */
export const f182ProbAbove = (m: number): number => normCdf((Math.log(F182.S0 / F182.K) + (m - (F182.sigma * F182.sigma) / 2) * F182.tau) / (F182.sigma * Math.sqrt(F182.tau)))
/** E[(S_T − K)⁺] with drift m: S₀e^{mτ}N(d₁(m)) − K N(d₂(m)). */
export function f182ExpectedPayoff(m: number): number {
  const sd = F182.sigma * Math.sqrt(F182.tau)
  const d1 = (Math.log(F182.S0 / F182.K) + (m + (F182.sigma * F182.sigma) / 2) * F182.tau) / sd
  return F182.S0 * Math.exp(m * F182.tau) * normCdf(d1) - F182.K * normCdf(d1 - sd)
}
/** e^{−rτ}E[(S_T − K)⁺] under drift m: the price for m = r, "not a price" for m = μ. */
export const f182Discounted = (m: number): number => Math.exp(-F182.r * F182.tau) * f182ExpectedPayoff(m)

/* ───────────── f18-3: call and put curves ───────────── */

export const F183 = { K: 80, r: 0.05, sigma: 0.3, taus: [2, 1, 0.25] as const }

/* ───────────── f18-4: call minus put is a forward ───────────── */

export const F184 = { K: 60 }
export const longCall = (s: number, K: number = F184.K): number => Math.max(s - K, 0)
export const shortPut = (s: number, K: number = F184.K): number => -Math.max(K - s, 0)

/* ───────────── f18-5: digital and call spreads ───────────── */

export const F185 = { S: 80, K: 80, tau: 2, r: 0.05, sigma: 0.3, hs: [5, 1] as const }

/** Call-spread ramp payoff min(max((S_T − K + h)/(2h), 0), 1). */
export const rampPayoff = (s: number, K: number, h: number): number => Math.min(Math.max((s - K + h) / (2 * h), 0), 1)
/** Value today of the call spread (C(S; K − h) − C(S; K + h))/(2h). */
export const spreadValue = (S: number, h: number, p: { K: number; sigma: number; r: number; tau: number } = F185): number => (bsCall(S, p.K - h, p.sigma, p.r, p.tau) - bsCall(S, p.K + h, p.sigma, p.r, p.tau)) / (2 * h)
