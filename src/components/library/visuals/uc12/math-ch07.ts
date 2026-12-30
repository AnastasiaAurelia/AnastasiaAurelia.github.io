/**
 * Pure maths for UC12 chapter 7 (f7-1 … f7-5, i7-1, i7-2): joint distributions and covariance, the diversification
 * law sd(N, rho), the best-of-three tree, the default-probability table and the discount function on a random-walk
 * interest-rate tree. No React; every number is checked against the chapter's Python verification.
 */

/* ───────────── f7-1: two joint distributions with the same margins ───────────── */

export const JOINT_X = [-1, 1] as const
/** Rows of the table: y = 1/3 (top) then y = −3 (bottom). */
export const JOINT_Y = [1 / 3, -3] as const
export interface Joint {
  /** p[row][col]: row 0 = y 1/3, row 1 = y −3; col 0 = x −1, col 1 = x +1. */
  p: [[number, number], [number, number]]
}
export const JOINT_A: Joint = { p: [[0.4, 0.5], [0.1, 0]] }
export const JOINT_B: Joint = { p: [[0.45, 0.45], [0.05, 0.05]] }

export function jointStats(j: Joint): { meanX: number; meanY: number; cov: number; sdX: number; sdY: number; corr: number; marginX: [number, number]; marginY: [number, number] } {
  let meanX = 0
  let meanY = 0
  let exx = 0
  let eyy = 0
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 2; c++) {
      const p = j.p[r][c]
      meanX += p * JOINT_X[c]
      meanY += p * JOINT_Y[r]
      exx += p * JOINT_X[c] ** 2
      eyy += p * JOINT_Y[r] ** 2
    }
  let cov = 0
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) cov += j.p[r][c] * (JOINT_X[c] - meanX) * (JOINT_Y[r] - meanY)
  const sdX = Math.sqrt(exx - meanX ** 2)
  const sdY = Math.sqrt(eyy - meanY ** 2)
  return {
    meanX,
    meanY,
    cov,
    sdX,
    sdY,
    corr: sdX * sdY > 0 ? cov / (sdX * sdY) : 0,
    marginX: [j.p[0][0] + j.p[1][0], j.p[0][1] + j.p[1][1]],
    marginY: [j.p[0][0] + j.p[0][1], j.p[1][0] + j.p[1][1]],
  }
}

/** True for the long-diagonal cells (x − mean)(y − mean) > 0: (x = +1, y = 1/3) and (x = −1, y = −3). */
export const onLongDiagonal = (row: number, col: number): boolean => (row === 0 && col === 1) || (row === 1 && col === 0)

/* ───────────── f7-2, i7-1: diversification ───────────── */

/** Standard deviation of an equal-weight portfolio of N assets as a multiple of sigma: sqrt(1/N + (1 − 1/N) rho). */
export function diversifiedSd(N: number, rho: number): number {
  return Math.sqrt(1 / N + (1 - 1 / N) * rho)
}

export interface PortfolioParams {
  N: number
  sigma: number
  rho: number
  mu: number
}
export const PORTFOLIO_DEFAULTS: PortfolioParams = { N: 10, sigma: 20, rho: 0, mu: 8 }

export interface PortfolioResult {
  mean: number
  variance: number
  sd: number
  reduction: number
  floor: number
}
/** All quantities in percent (variance in percent squared). */
export function portfolio(p: PortfolioParams): PortfolioResult {
  const variance = p.sigma ** 2 * (1 / p.N + (1 - 1 / p.N) * p.rho)
  const sd = Math.sqrt(variance)
  return { mean: p.mu, variance, sd, reduction: p.sigma > 0 ? 1 - sd / p.sigma : 0, floor: p.sigma * Math.sqrt(p.rho) }
}

/* ───────────── f7-3: best-of-three tree ───────────── */

export const WS_P = 0.6
export interface WsNode {
  id: string
  yank: number
  dodg: number
  level: number
  value: number
}
/** Series value (probability of a Yankee win) at score (a, b) in a best-of-three. */
export function wsValue(a: number, b: number, p = WS_P): number {
  if (a === 2) return 1
  if (b === 2) return 0
  return p * wsValue(a + 1, b, p) + (1 - p) * wsValue(a, b + 1, p)
}
export const WS_NODES: WsNode[] = [
  [0, 0],
  [1, 0],
  [0, 1],
  [2, 0],
  [1, 1],
  [0, 2],
].map(([a, b]) => ({ id: `${a}-${b}`, yank: a, dodg: b, level: a + b, value: wsValue(a, b) }))

/* ───────────── f7-4: default probabilities from four prices ───────────── */

export const BOND_PRICES = { us1: 0.9, us2: 0.72, ar1: 0.54, ar2: 0.216 } as const
export function defaultTree(): { d1: number; d2: number; leaf1: number; leaf2: number; cds1: number; cds2: number; cds: number; survive: number } {
  const { us1, us2, ar1, ar2 } = BOND_PRICES
  const s1 = ar1 / us1
  const s12 = ar2 / us2
  const d1 = 1 - s1
  const s2 = s12 / s1
  const d2 = 1 - s2
  const leaf1 = d1
  const leaf2 = s1 * d2
  return { d1, d2, leaf1, leaf2, cds1: us1 * leaf1, cds2: us2 * leaf2, cds: us1 * leaf1 + us2 * leaf2, survive: s12 }
}

/* ───────────── f7-5, i7-2: discount function on a random-walk rate tree ───────────── */

export interface DiscountParams {
  r0: number
  f: number
  T: number
}
/** Slider defaults: r0 in percent per year, f the step factor, T the horizon in years. */
export const DISCOUNT_DEFAULTS = { r0: 4, f: 1.16, T: 500 }

/** D(t) for t = 0..T on the recombining tree rate(t, k) = r0 f^(2k − t), by the forward recursion of the chapter. */
export function discountFunction(r0: number, f: number, T: number): Float64Array {
  const D = new Float64Array(T + 1)
  D[0] = 1
  let W = new Float64Array([1])
  for (let t = 0; t < T; t++) {
    const delta = new Float64Array(t + 1)
    for (let k = 0; k <= t; k++) delta[k] = 1 / (1 + r0 * Math.pow(f, 2 * k - t))
    const next = new Float64Array(t + 2)
    let sum = 0
    for (let k = 0; k <= t + 1; k++) {
      const stay = k <= t ? W[k] * delta[k] : 0
      const up = k >= 1 ? W[k - 1] * delta[k - 1] : 0
      next[k] = 0.5 * (stay + up)
      sum += next[k]
    }
    D[t + 1] = sum
    W = next
  }
  return D
}

/** Exponential discount function (1 + r0)^(−t). */
export const expDiscount = (r0: number, t: number): number => Math.pow(1 + r0, -t)

/** Effective yearly rate D^(−1/t) − 1; null if D is zero (underflow) or t = 0. */
export function effectiveRate(D: number, t: number): number | null {
  if (t <= 0 || !(D > 0)) return null
  return Math.exp(-Math.log(D) / t) - 1
}

/** Local log-log slope of D between T/2 and T (T/2 rounded down). null when either value underflowed. */
export function localSlope(D: ArrayLike<number>, T: number): number | null {
  const h = Math.floor(T / 2)
  if (h < 1 || !(D[T] > 0) || !(D[h] > 0)) return null
  return (Math.log(D[T]) - Math.log(D[h])) / (Math.log(T) - Math.log(h))
}

/** Reference power law through (t0, v0) with slope −1/2. */
export const powerLaw = (t0: number, v0: number, t: number): number => v0 * Math.pow(t / t0, -0.5)
