/**
 * UC02 chapter 7 — pure mathematics for f7-1 … f7-5, i7-1 and i7-2 (covariance, conditional expectation,
 * sums of random variables). No React: every number is unit-tested against the chapter's check values.
 */

/* ───────────── seeded pseudo-random stream (shared by chapters 7–8) ───────────── */

/** mulberry32: small deterministic PRNG returning uniforms in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** `n` standard-normal values from a seeded stream (Box–Muller). */
export function normalStream(n: number, seed: number): number[] {
  const u = mulberry32(seed)
  const out: number[] = []
  while (out.length < n) {
    const a = Math.max(u(), 1e-12)
    const b = u()
    const r = Math.sqrt(-2 * Math.log(a))
    out.push(r * Math.cos(2 * Math.PI * b))
    if (out.length < n) out.push(r * Math.sin(2 * Math.PI * b))
  }
  return out
}

/* ───────────── f7-1: quadrants around the mean point ───────────── */

export type P2 = [number, number]

export const F71_LEFT: P2[] = [[1, 2], [1, 4], [2, 1], [2, 3], [3, 3], [3, 5], [4, 2], [4, 4], [5, 4], [5, 6], [6, 3], [6, 5]]
/** The same points reflected as (x, 7 − y). */
export const F71_RIGHT: P2[] = F71_LEFT.map(([x, y]) => [x, 7 - y])

export interface PointStats {
  meanX: number
  meanY: number
  varX: number
  varY: number
  cov: number
  /** null when either variance is 0. */
  rho: number | null
  /** Points with a positive / negative deviation product / on a mean line. */
  positive: number
  negative: number
  onLine: number
}

/** Moments of equally likely points (population formulas: divide by the number of points). */
export function pointStats(pts: P2[]): PointStats {
  const n = pts.length
  const meanX = pts.reduce((s, p) => s + p[0], 0) / n
  const meanY = pts.reduce((s, p) => s + p[1], 0) / n
  let sxx = 0
  let syy = 0
  let sxy = 0
  let positive = 0
  let negative = 0
  let onLine = 0
  for (const [x, y] of pts) {
    const dx = x - meanX
    const dy = y - meanY
    sxx += dx * dx
    syy += dy * dy
    sxy += dx * dy
    const pr = dx * dy
    if (Math.abs(pr) < 1e-12) onLine++
    else if (pr > 0) positive++
    else negative++
  }
  const varX = sxx / n
  const varY = syy / n
  const cov = sxy / n
  const rho = varX > 0 && varY > 0 ? cov / Math.sqrt(varX * varY) : null
  return { meanX, meanY, varX, varY, cov, rho, positive, negative, onLine }
}

/* ───────────── i7-1: correlation of Y = βX + W and Y = βX² + W ───────────── */

export type CorrMode = 'linear' | 'nonlinear'
export const I71_N = 400
export const I71_Z = normalStream(I71_N, 70101)
export const I71_U = normalStream(I71_N, 70102)

export interface CorrModel {
  cov: number
  varY: number
  /** Theoretical correlation, or null when Y is constant (sd 0). */
  rho: number | null
  constant: boolean
  /** E[Y]. */
  meanY: number
}

export function corrModel(beta: number, s: number, mode: CorrMode): CorrModel {
  if (mode === 'linear') {
    const varY = beta * beta + s * s
    const constant = varY < 1e-15
    let rho: number | null = null
    if (!constant) rho = s === 0 ? Math.sign(beta) : beta / Math.sqrt(varY)
    return { cov: beta, varY, rho, constant, meanY: 0 }
  }
  const varY = 2 * beta * beta + s * s
  const constant = varY < 1e-15
  return { cov: 0, varY, rho: constant ? null : 0, constant, meanY: beta }
}

/** The 400 simulated pairs for the current slider values (same underlying z, u: sliders move points continuously). */
export function samplePairs(beta: number, s: number, mode: CorrMode): P2[] {
  return I71_Z.map((z, i) => [z, (mode === 'linear' ? beta * z : beta * z * z) + s * I71_U[i]] as P2)
}

/** Sample correlation r; null when a variance is 0. */
export function sampleCorr(pts: P2[]): number | null {
  const n = pts.length
  const mx = pts.reduce((a, p) => a + p[0], 0) / n
  const my = pts.reduce((a, p) => a + p[1], 0) / n
  let sxx = 0
  let syy = 0
  let sxy = 0
  for (const [x, y] of pts) {
    sxx += (x - mx) * (x - mx)
    syy += (y - my) * (y - my)
    sxy += (x - mx) * (y - my)
  }
  if (!(sxx > 1e-18) || !(syy > 1e-18)) return null
  return sxy / Math.sqrt(sxx * syy)
}

const ceilHalf = (v: number) => Math.ceil(v * 2 - 1e-9) / 2
const floorHalf = (v: number) => Math.floor(v * 2 + 1e-9) / 2

/** Vertical axis range per the spec (rounded outward to the next 0.5). */
export function i71YRange(beta: number, s: number, mode: CorrMode): [number, number] {
  if (mode === 'linear') {
    const R = ceilHalf(Math.max(3.5, 3 * Math.sqrt(beta * beta + s * s)))
    return [-R, R]
  }
  const w = 3 * Math.sqrt(2 * beta * beta + s * s)
  return [floorHalf(Math.min(-3.5, beta - w)), ceilHalf(Math.max(3.5, beta + w))]
}

/* ───────────── f7-2: variance of sum and difference ───────────── */

export const F72_SX = 3
export const F72_SY = 4
export const varSum = (rho: number, sx = F72_SX, sy = F72_SY) => sx * sx + sy * sy + 2 * rho * sx * sy
export const varDiff = (rho: number, sx = F72_SX, sy = F72_SY) => sx * sx + sy * sy - 2 * rho * sx * sy

/* ───────────── f7-3: stick breaking ───────────── */

export const stickMean = (y: number) => y / 2
export const stickSd = (y: number) => y / Math.sqrt(12)
export const stickBand = (y: number): [number, number] => [stickMean(y) - stickSd(y), stickMean(y) + stickSd(y)]
/** Joint density f(y, x) = 1/y on 0 ≤ x ≤ y ≤ 1. */
export const stickDensity = (y: number) => 1 / y

/* ───────────── i7-2: law of total variance for two sections ───────────── */

export interface Decomp {
  mu: number
  within: number
  between: number
  total: number
  sd: number
  /** Between / total, or null when total = 0. */
  share: number | null
}

export function decompose(p: number, mu1: number, s1: number, mu2: number, s2: number): Decomp {
  const mu = p * mu1 + (1 - p) * mu2
  const within = p * s1 * s1 + (1 - p) * s2 * s2
  const between = p * (1 - p) * (mu1 - mu2) * (mu1 - mu2)
  const total = within + between
  return { mu, within, between, total, sd: Math.sqrt(total), share: total > 1e-12 ? between / total : null }
}

export const normalPdf = (x: number, mu: number, sd: number) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI))

export interface SectionCurve {
  weight: number
  mu: number
  sd: number
  /** Drawn at all (weight > 0). */
  present: boolean
  /** sd = 0: a point mass. */
  pointMass: boolean
}

export function sections(p: number, mu1: number, s1: number, mu2: number, s2: number): [SectionCurve, SectionCurve] {
  return [
    { weight: p, mu: mu1, sd: s1, present: p > 1e-12, pointMass: s1 <= 1e-12 },
    { weight: 1 - p, mu: mu2, sd: s2, present: 1 - p > 1e-12, pointMass: s2 <= 1e-12 },
  ]
}

/** Weighted density of one section (0 for absent sections and point masses, which are drawn as arrows). */
export const sectionDensity = (c: SectionCurve, x: number) => (c.present && !c.pointMass ? c.weight * normalPdf(x, c.mu, c.sd) : 0)
export const mixtureDensity = (cs: [SectionCurve, SectionCurve], x: number) => sectionDensity(cs[0], x) + sectionDensity(cs[1], x)

/** Largest plotted mixture density over the score axis [30, 110]. */
export function mixtureMax(cs: [SectionCurve, SectionCurve]): number {
  let m = 0
  for (let x = 30; x <= 110.0001; x += 0.25) m = Math.max(m, mixtureDensity(cs, x))
  return m
}

/* ───────────── f7-4: random number of tosses ───────────── */

export const choose = (n: number, k: number): number => {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

/** Contribution of die face n (1…4) to P(H = k): (1/4) C(n, k) (1/3)^k (2/3)^(n−k). */
export const f74Part = (n: number, k: number) => 0.25 * choose(n, k) * (1 / 3) ** k * (2 / 3) ** (n - k)
export const f74Total = (k: number) => [1, 2, 3, 4].reduce((s, n) => s + f74Part(n, k), 0)
export const F74_MEAN = 5 / 6
export const F74_SD = 5 / 6
/** var(H) = E[N] var(X) + (E[X])² var(N) with N uniform on 1..4, X Bernoulli(1/3). */
export const F74_VAR = 2.5 * (2 / 9) + (1 / 9) * (5 / 4)

/* ───────────── f7-5: fraction of heads ───────────── */

export const knownBiasVar = (n: number) => 1 / (4 * n)
export const randomBiasVar = (n: number) => 1 / (6 * n) + 1 / 12
