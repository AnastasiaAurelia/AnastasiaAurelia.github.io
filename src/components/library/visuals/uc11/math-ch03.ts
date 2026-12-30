/**
 * UC11 chapter 3 — pure mathematics for the one-period-model figures: replication in the payoff plane (f3-1),
 * reachable payoffs (f3-2), the zero-cost line and state-price vector (f3-3), the two-state pricing explorer
 * (i3-1), the three-state incomplete market (i3-2) and buy-and-hold versus rebalancing (f3-4).
 * Payoff vectors are (down, up) throughout.
 */

export type V2 = [number, number]

/** Running market of Worked example 3.1: bond 100 → 104, stock 80 → (70 down, 100 up). */
export const MARKET = { B0: 100, BT: 104, S0: 80, Su: 100, Sd: 70, rho: 1.04 }

/** Portfolio payoff (down, up) and cost for holdings (πB bonds, πS shares). */
export function payoff(piB: number, piS: number, m = MARKET): V2 {
  return [m.BT * piB + m.Sd * piS, m.BT * piB + m.Su * piS]
}
export const cost = (piB: number, piS: number, m = MARKET): number => m.B0 * piB + m.S0 * piS

/* ── replication ── */

export interface Replication {
  /** Bonds and shares replicating the claim (down, up); null when the stock is riskless (Su = Sd). */
  piB: number
  piS: number
  /** Replication cost πB B0 + πS S0. */
  price: number
}

/** Replicating holdings: πS = (Cu − Cd)/(Su − Sd), πB = (Cd Su − Cu Sd)/(BT (Su − Sd)). Null if Su = Sd. */
export function replicate(claim: V2, BT: number, B0: number, S0: number, Sd: number, Su: number): Replication | null {
  const den = Su - Sd
  if (Math.abs(den) < 1e-12 || Math.abs(BT) < 1e-12) return null
  const piS = (claim[1] - claim[0]) / den
  const piB = (claim[0] * Su - claim[1] * Sd) / (BT * den)
  return { piB, piS, price: piB * B0 + piS * S0 }
}

/** f3-1: the running-market call (strike 85) with payoff (0, 15). */
export function callReplication() {
  const r = replicate([0, 15], MARKET.BT, MARKET.B0, MARKET.S0, MARKET.Sd, MARKET.Su)!
  return { ...r, bondScaled: [r.piB * MARKET.BT, r.piB * MARKET.BT] as V2, stockScaled: [r.piS * MARKET.Sd, r.piS * MARKET.Su] as V2 }
}

/* ── f3-2: reachable sets ── */

export interface PortfolioPoint {
  piB: number
  piS: number
  pay: V2
  cost: number
}

/** Panel (a): fully invested long only, πS = 0, 0.125, …, 1.25 and πB = 1 − 0.8 πS (cost 100). */
export function panelA(): PortfolioPoint[] {
  return Array.from({ length: 11 }, (_, i) => {
    const piS = i * 0.125
    const piB = 1 - 0.8 * piS
    return { piB, piS, pay: payoff(piB, piS), cost: cost(piB, piS) }
  })
}

/** A square grid of portfolios with integer index steps (no accumulated floating-point drift). */
function grid(lo: number, hi: number, step: number): PortfolioPoint[] {
  const n = Math.round((hi - lo) / step)
  const out: PortfolioPoint[] = []
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= n; j++) {
      const piB = Number((lo + i * step).toFixed(10))
      const piS = Number((lo + j * step).toFixed(10))
      out.push({ piB, piS, pay: payoff(piB, piS), cost: cost(piB, piS) })
    }
  }
  return out
}
/** Panel (b): 0 ≤ πB, πS ≤ 1 step 0.1 (121 points). */
export const panelB = (): PortfolioPoint[] => grid(0, 1, 0.1)
/** Panel (c): −2 ≤ πB, πS ≤ 2 step 0.1 (1681 points). */
export const panelC = (): PortfolioPoint[] => grid(-2, 2, 0.1)
/** Grid points of panel (c) with zero cost (|cost| < 1e-9). */
export const zeroCostPoints = (pts: PortfolioPoint[]): PortfolioPoint[] => pts.filter((p) => Math.abs(p.cost) < 1e-9)

/** Direction of the zero-cost line: πS (S_T − S0 ρ) for the (down, up) payoffs. */
export function zeroCostDirection(S0: number, rho: number, Sd: number, Su: number): V2 {
  return [Sd - S0 * rho, Su - S0 * rho]
}

/* ── f3-3: state prices ── */

/** Risk-neutral probabilities and state prices (ψ = q/ρ) of the running market. */
export function statePrices(m = MARKET) {
  const qu = (m.S0 * m.rho - m.Sd) / (m.Su - m.Sd)
  const qd = 1 - qu
  return { qu, qd, psi: [qd / m.rho, qu / m.rho] as V2 }
}

/* ── i3-1: two-state market explorer ── */

export type ClaimType = 'call' | 'put' | 'custom'

export interface TwoStateInput {
  rho: number
  S0: number
  Su: number
  Sd: number
  type: ClaimType
  K: number
  Cd: number
  Cu: number
}

export const TWO_STATE_DEFAULT: TwoStateInput = { rho: 1.04, S0: 80, Su: 100, Sd: 70, type: 'call', K: 85, Cd: 0, Cu: 15 }

export const claimPayoff = (i: TwoStateInput): V2 =>
  i.type === 'call' ? [Math.max(i.Sd - i.K, 0), Math.max(i.Su - i.K, 0)] : i.type === 'put' ? [Math.max(i.K - i.Sd, 0), Math.max(i.K - i.Su, 0)] : [i.Cd, i.Cu]

export type TwoStateStatus = 'ok' | 'badOrder' | 'arbHigh' | 'arbLow'

export interface Arbitrage {
  /** Textual recipe; profit in the up and down states. */
  kind: 'high' | 'low'
  up: number
  down: number
  /** Number of bonds bought (high) or sold (low): S0 / B0. */
  bonds: number
}

export interface TwoStateResult {
  status: TwoStateStatus
  /** Stock is riskless (Su = Sd) when status is badOrder. */
  riskless: boolean
  claim: V2
  BT: number
  band: [number, number]
  qu: number | null
  qd: number | null
  piB: number | null
  piS: number | null
  replicationCost: number | null
  riskNeutral: number | null
  arbitrage: Arbitrage | null
}

export function analyzeTwoState(i: TwoStateInput, B0 = 100): TwoStateResult {
  const BT = B0 * i.rho
  const claim = claimPayoff(i)
  const band: [number, number] = [i.Sd / i.rho, i.Su / i.rho]
  const empty = { qu: null, qd: null, piB: null, piS: null, replicationCost: null, riskNeutral: null, arbitrage: null }
  if (!(i.Su > i.Sd)) return { status: 'badOrder', riskless: i.Su === i.Sd, claim, BT, band, ...empty }
  const qu = (i.S0 * i.rho - i.Sd) / (i.Su - i.Sd)
  const qd = 1 - qu
  const rep = replicate(claim, BT, B0, i.S0, i.Sd, i.Su)!
  const base = { claim, BT, band, riskless: false, qu, qd, piB: rep.piB, piS: rep.piS }
  const fwd = i.S0 * i.rho
  if (fwd >= i.Su) {
    return { ...base, status: 'arbHigh', replicationCost: null, riskNeutral: null, arbitrage: { kind: 'high', up: fwd - i.Su, down: fwd - i.Sd, bonds: i.S0 / B0 } }
  }
  if (fwd <= i.Sd) {
    return { ...base, status: 'arbLow', replicationCost: null, riskNeutral: null, arbitrage: { kind: 'low', up: i.Su - fwd, down: i.Sd - fwd, bonds: i.S0 / B0 } }
  }
  return { ...base, status: 'ok', replicationCost: rep.price, riskNeutral: (qu * claim[1] + qd * claim[0]) / i.rho, arbitrage: null }
}

/** Plot window (x = down payoff, y = up payoff) containing the origin, the three arrows and the scaled ones, plus 10 % padding. */
export function payoffWindow(points: V2[]): { x: [number, number]; y: [number, number] } {
  const xs = [0, ...points.map((p) => p[0])]
  const ys = [0, ...points.map((p) => p[1])]
  const pad = (lo: number, hi: number): [number, number] => {
    const span = Math.max(hi - lo, 1)
    return [lo - 0.1 * span, hi + 0.1 * span]
  }
  return { x: pad(Math.min(...xs), Math.max(...xs)), y: pad(Math.min(...ys), Math.max(...ys)) }
}

/* ── i3-2: three-state incomplete market (Worked example 3.8) ── */

export const THREE = {
  bondT: 1.05,
  stock0: 20,
  stockT: [26, 21, 15] as [number, number, number],
  strike: 22,
  callT: [4, 0, 0] as [number, number, number],
  alpha: 1 / 1.05,
  tMax: 6 / 11,
  /** Largest arbitrage-free call price 160/77 and the put range. */
  callMax: 160 / 77,
}

/** Pricing measure of the bond-and-stock market on the open segment, parameter t in (0, 6/11). */
export const pricingMeasure = (t: number): [number, number, number] => [t, 1 - (11 / 6) * t, (5 / 6) * t]

/** Put payoff of strike 22 in the three states. */
export const PUT_T: [number, number, number] = [0, 1, 7]

/** Arbitrage-free price range of a claim over the open segment t ∈ (0, 6/11): [min, max] (endpoints excluded). */
export function priceRange(payoff3: [number, number, number]): [number, number] {
  const f = (t: number) => {
    const q = pricingMeasure(t)
    return THREE.alpha * (q[0] * payoff3[0] + q[1] * payoff3[1] + q[2] * payoff3[2])
  }
  const a = f(0)
  const b = f(THREE.tMax)
  return [Math.min(a, b), Math.max(a, b)]
}

export interface ThreeStateResult {
  status: 'ok' | 'middle' | 'down'
  psi: [number, number, number]
  /** q = 1.05 ψ */
  q: [number, number, number]
  /** Position on the segment, t = 1.05 c / 4. */
  t: number
  putPrice: number
  /** For the arbitrage statuses: replicating bonds, shares, calls for the Arrow–Debreu security of that state, and its cost. */
  portfolio: { bonds: number; shares: number; calls: number; cost: number } | null
}

/** State prices after adding the call at price c: ψ1 = c/4, ψ2 = (120/21 − 2.75 c)/6, ψ3 = 5c/24. */
export function stateCall(c: number): ThreeStateResult {
  const psi: [number, number, number] = [c / 4, (120 / 21 - 2.75 * c) / 6, (5 * c) / 24]
  const q = psi.map((p) => 1.05 * p) as [number, number, number]
  const putPrice = psi[1] * PUT_T[1] + psi[2] * PUT_T[2]
  const eps = 1e-12
  const status: ThreeStateResult['status'] = psi[2] <= eps ? 'down' : psi[1] <= eps ? 'middle' : 'ok'
  // Arrow–Debreu replication: solve [bond stock call]·x = e_k (payoffs by state) by Cramer's rule.
  const cols = [
    [THREE.bondT, THREE.bondT, THREE.bondT],
    [...THREE.stockT],
    [...THREE.callT],
  ]
  const portfolio =
    status === 'ok'
      ? null
      : (() => {
          const e = status === 'middle' ? [0, 1, 0] : [0, 0, 1]
          const x = solve3(cols, e)
          return { bonds: x[0], shares: x[1], calls: x[2], cost: x[0] * 1 + x[1] * THREE.stock0 + x[2] * c }
        })()
  return { status, psi, q, t: (1.05 * c) / 4, putPrice, portfolio }
}

/** Solves Σ_j x_j cols[j] = rhs for three 3-vectors (columns) by Cramer's rule. */
export function solve3(cols: number[][], rhs: number[]): number[] {
  const det = (a: number[], b: number[], c: number[]) => a[0] * (b[1] * c[2] - b[2] * c[1]) - b[0] * (a[1] * c[2] - a[2] * c[1]) + c[0] * (a[1] * b[2] - a[2] * b[1])
  const D = det(cols[0], cols[1], cols[2])
  return [det(rhs, cols[1], cols[2]) / D, det(cols[0], rhs, cols[2]) / D, det(cols[0], cols[1], rhs) / D]
}

/** Barycentric → plane coordinates of the probability triangle with vertices up (−1, 0), middle (0, √3), down (1, 0). */
export const TRIANGLE: { up: V2; mid: V2; down: V2 } = { up: [-1, 0], mid: [0, Math.sqrt(3)], down: [1, 0] }
export function triPoint(q: [number, number, number]): V2 {
  return [q[0] * TRIANGLE.up[0] + q[1] * TRIANGLE.mid[0] + q[2] * TRIANGLE.down[0], q[0] * TRIANGLE.up[1] + q[1] * TRIANGLE.mid[1] + q[2] * TRIANGLE.down[1]]
}

/* ── f3-4: buy and hold versus rebalancing (Worked example 3.9) ── */

export const REBAL = {
  start: 250,
  g1: [1.5, 1.0, 0.8, 1.1],
  g2: [0.8, 1.2, 1.25, 1.0],
}

export function rebalancing() {
  const { start, g1, g2 } = REBAL
  const h0 = [start, start, start, start]
  const h1 = h0.map((v, i) => v * g1[i])
  const h2 = h1.map((v, i) => v * g2[i])
  const sum = (a: number[]) => a.reduce((s, v) => s + v, 0)
  const total = [sum(h0), sum(h1), sum(h2)]
  // Rebalanced: back to equal weights at the end of period 1, then the average period-2 growth factor.
  const rebal2 = total[1] * (sum(g2) / 4)
  const weights = [h0.map((v) => v / total[0]), h1.map((v) => v / total[1]), h2.map((v) => v / total[2]), [0.25, 0.25, 0.25, 0.25]]
  return { holdings: [h0, h1, h2], buyHold: total, rebalanced: [total[0], total[1], rebal2], weights }
}
