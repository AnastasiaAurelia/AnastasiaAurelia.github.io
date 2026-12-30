/** UC18 chapter 5 — Kiyotaki–Moore collateral constraints and amplification: pure maths for f5-1 … i5-2 (parity in __tests__/uc18-ch05-math.test.ts). */

/** Running example: a = 1, k^E* = 50, R = 1.1, user-cost elasticity η = 0.25, persistence ρ = 0.8. */
export const KM: { a: number; kStar: number; R: number; eta: number; delta: number } = { a: 1, kStar: 50, R: 1.1, eta: 0.25, delta: 0.01 }
export const KM_TERMS = 1500

export interface KMParams {
  /** Gross interest rate. */
  R: number
  /** User-cost elasticity at the steady state. */
  eta: number
}

/* ───────── linear (log-linearised) formulas ───────── */

export const leverageStar = (R: number): number => R / (R - 1)
export const priceStar = (R: number, a = 1): number => (a * R) / (R - 1)
export const persistence = (eta: number): number => 1 / (1 + eta)
/** Impact multiplier M = (1 + λ*η)/(1 + η). */
export const multiplier = (R: number, eta: number): number => (1 + leverageStar(R) * eta) / (1 + eta)
export const halfLife = (eta: number): number => Math.LN2 / Math.log(1 + eta)

export interface Linear {
  lambda: number
  M: number
  rho: number
  /** All deviations are fractions of the steady state (multiply by 100 for percent). */
  x0: number
  netWorth0: number
  lostFruit: number
  capitalLoss: number
  q0: number
  halfLife: number
  cumulative: number
  qLoading: number
}

export function linear(R: number, eta: number, delta: number): Linear {
  const lambda = leverageStar(R)
  const M = multiplier(R, eta)
  const rho = persistence(eta)
  const x0 = -M * delta
  return {
    lambda,
    M,
    rho,
    x0,
    netWorth0: -(1 + lambda * eta) * delta,
    lostFruit: -delta,
    capitalLoss: -lambda * eta * delta,
    q0: -eta * delta,
    halfLife: halfLife(eta),
    cumulative: (x0 * (1 + eta)) / eta,
    qLoading: (eta * (R - 1)) / (R - rho),
  }
}
export const linearX = (l: Linear, t: number): number => l.x0 * l.rho ** t
export const linearQ = (l: Linear, t: number): number => l.qLoading * linearX(l, t)
/** Land deviation with the user cost adjusting but no capital loss: −Δ/(1 + η)·ρ^t. */
export const noCapitalLossX = (eta: number, delta: number, t: number): number => (-delta / (1 + eta)) * persistence(eta) ** t

/* ───────── exact equilibrium ───────── */

/** User cost u(k) = a[(1 − η) + η k/k*]. */
export const userCost = (k: number, eta: number, kStar = KM.kStar, a = KM.a): number => a * (1 - eta + (eta * k) / kStar)
/** Law of motion k_t from k_{t−1}: k*·[−(1 − η) + sqrt((1 − η)² + 4η k_{t−1}/k*)]/(2η). */
export function nextLand(k: number, eta: number, kStar = KM.kStar): number {
  const inside = (1 - eta) ** 2 + (4 * eta * k) / kStar
  return (kStar * (-(1 - eta) + Math.sqrt(Math.max(0, inside)))) / (2 * eta)
}

/** Land path k_0, k_1, … (length n + 1) for a given starting k_0. */
export function landPath(k0: number, eta: number, n: number): number[] {
  const out = [k0]
  for (let t = 1; t <= n; t++) out.push(nextLand(out[t - 1], eta))
  return out
}

/** Land price at date 0 given k_0: q_0 = Σ_{s ≥ 0} u(k_s)/R^s (1500 terms). */
export function priceFrom(k0: number, p: KMParams, terms = KM_TERMS): number {
  let k = k0
  let disc = 1
  let sum = 0
  for (let s = 0; s < terms; s++) {
    sum += userCost(k, p.eta) * disc
    disc /= p.R
    k = nextLand(k, p.eta)
  }
  return sum
}

/** Net worth available at date 0 if entrepreneurs hold k_0 (no shock): [a + q_0(k_0) − q*]·k*. */
export const availableNetWorth = (k0: number, p: KMParams, delta = 0): number => (KM.a * (1 - delta) + priceFrom(k0, p) - priceStar(p.R)) * KM.kStar
/** Net worth needed to hold k: u(k)·k. */
export const neededNetWorth = (k: number, eta: number): number => userCost(k, eta) * k

export interface Exact {
  k0: number
  q0: number
  n0: number
}

/**
 * Exact date-0 equilibrium: the root of G(k0) = u(k0)k0 − [a(1 − Δ) + q0(k0) − q*]k* nearest the steady state, found by
 * scanning down from k* in steps of 0.0002·k* until G < 0 and bisecting (80 iterations). null when no root exists before
 * u(k) ≤ 0 or k ≤ 0 (the shock is too large for the linear-quadratic model), and for Δ = 0 the steady state itself.
 */
export function exactEquilibrium(p: KMParams, delta: number): Exact | null {
  const { kStar } = KM
  const q = (k: number) => priceFrom(k, p)
  const G = (k: number) => userCost(k, p.eta) * k - (KM.a * (1 - delta) + q(k) - priceStar(p.R)) * kStar
  if (delta === 0) return { k0: kStar, q0: priceStar(p.R), n0: kStar }
  const step = 0.0002 * kStar
  let hi = kStar
  let lo = kStar
  let found = false
  for (let k = kStar - step; k > 0 && userCost(k, p.eta) > 0; k -= step) {
    if (G(k) < 0) {
      lo = k
      found = true
      break
    }
    hi = k
  }
  if (!found) return null
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (G(mid) < 0) lo = mid
    else hi = mid
  }
  const k0 = (lo + hi) / 2
  const q0 = q(k0)
  return { k0, q0, n0: (KM.a * (1 - delta) + q0 - priceStar(p.R)) * kStar }
}

export interface ExactPath {
  k: number[]
  q: number[]
}
/** Exact land and price paths for t = 0..n from the date-0 equilibrium. */
export function exactPath(p: KMParams, e: Exact, n: number): ExactPath {
  const k = landPath(e.k0, p.eta, n + KM_TERMS)
  const q: number[] = []
  for (let t = 0; t <= n; t++) q.push(priceFrom(k[t], p))
  return { k: k.slice(0, n + 1), q }
}
/** Percentage deviation of land from steady state, 100(k/k* − 1). */
export const landDev = (k: number): number => 100 * (k / KM.kStar - 1)
export const priceDev = (q: number, R: number): number => 100 * (q / priceStar(R) - 1)

/* ───────── f5-2 / i5-2: the collateral calculator ───────── */

export interface CollateralInput {
  W: number
  qt: number
  qNext: number
  R: number
  theta: number
  dW: number
}
export const COLLATERAL_DEFAULT: CollateralInput = { W: 50, qt: 11, qNext: 11, R: 1.1, theta: 1, dW: -0.5 }

export interface Collateral {
  /** Downpayment per unit of land d = q_t − θ q_{t+1}/R. */
  d: number
  /** What one unit of land supports in borrowing, θ q_{t+1}/R. */
  borrowPerUnit: number
  /** True when d > 0 (the constraint binds and demand is bounded). */
  bounded: boolean
  k: number | null
  b: number | null
  repay: number | null
  assets: number | null
  leverage: number | null
  debtShare: number | null
  /** After the wealth change. */
  kAfter: number | null
  dk: number | null
  valueChange: number | null
  exhausted: boolean
}

export function collateral(i: CollateralInput): Collateral {
  const borrowPerUnit = (i.theta * i.qNext) / i.R
  const d = i.qt - borrowPerUnit
  const bounded = d > 1e-12
  const out: Collateral = { d, borrowPerUnit, bounded, k: null, b: null, repay: null, assets: null, leverage: null, debtShare: null, kAfter: null, dk: null, valueChange: null, exhausted: i.W + i.dW < 0 }
  if (!bounded) return out
  const k = i.W / d
  out.k = k
  out.b = borrowPerUnit * k
  out.repay = i.theta * i.qNext * k
  out.assets = i.qt * k
  out.leverage = i.W > 0 ? i.qt / d : null
  out.debtShare = i.qt > 0 ? 1 - d / i.qt : null
  if (!out.exhausted) {
    out.kAfter = (i.W + i.dW) / d
    out.dk = i.dW / d
    out.valueChange = i.qt * out.dk
  }
  return out
}
