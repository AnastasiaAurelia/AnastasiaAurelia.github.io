import { F42_X, F42_Z } from './data-ch04'

/**
 * UC09 chapter 4 — pure mathematics for f4-1 … f4-4, i4-1 (revenue mix) and i4-2 (two-asset portfolio explorer).
 * Checked against the chapter's Python verification in __tests__/uc09-ch04-math.test.ts.
 */

/** A value that is zero up to rounding (tiny negative variances) is returned as exactly 0. */
export const clean = (v: number, eps = 1e-12) => (Math.abs(v) < eps ? 0 : v)
/** Standard deviation from a variance that may be a hair negative through rounding. */
export const sdOf = (variance: number) => Math.sqrt(Math.max(0, clean(variance)))

/* ───────────── f4-1: JoAnne's eight scenarios ───────────── */

export const F41_POINTS: readonly { x: number; y: number; p: number }[] = [
  { x: 5.1, y: 6.9, p: 0.04 },
  { x: 5.3, y: 6.1, p: 0.09 },
  { x: 7.8, y: 8.3, p: 0.16 },
  { x: 8.2, y: 9.2, p: 0.19 },
  { x: 7.7, y: 7.9, p: 0.17 },
  { x: 9.0, y: 7.1, p: 0.15 },
  { x: 10.7, y: 9.3, p: 0.1 },
  { x: 11.1, y: 11.4, p: 0.1 },
]

export function f41() {
  const pts = F41_POINTS
  const mx = pts.reduce((s, q) => s + q.p * q.x, 0)
  const my = pts.reduce((s, q) => s + q.p * q.y, 0)
  const weighted = pts.map((q) => q.p * (q.x - mx) * (q.y - my))
  const cov = weighted.reduce((s, v) => s + v, 0)
  const vx = pts.reduce((s, q) => s + q.p * (q.x - mx) ** 2, 0)
  const vy = pts.reduce((s, q) => s + q.p * (q.y - my) ** 2, 0)
  return { mx, my, weighted, cov, vx, vy, corr: cov / Math.sqrt(vx * vy) }
}

/* ───────────── f4-2: what different correlations look like ───────────── */

export const F42_RHOS = [-0.9, -0.5, 0, 0.5, 0.9] as const

export function correlation(a: readonly number[], b: readonly number[]): number {
  const n = a.length
  const ma = a.reduce((s, v) => s + v, 0) / n
  const mb = b.reduce((s, v) => s + v, 0) / n
  let sab = 0
  let saa = 0
  let sbb = 0
  for (let i = 0; i < n; i++) {
    sab += (a[i] - ma) * (b[i] - mb)
    saa += (a[i] - ma) ** 2
    sbb += (b[i] - mb) ** 2
  }
  return sab / Math.sqrt(saa * sbb)
}

export interface F42Panel {
  title: string
  target: number | null
  x: number[]
  y: number[]
  corr: number
}

export function f42Panels(): F42Panel[] {
  const panels: F42Panel[] = F42_RHOS.map((rho) => {
    const y = F42_X.map((x, i) => rho * x + Math.sqrt(1 - rho * rho) * F42_Z[i])
    return { title: `ρ = ${rho < 0 ? '−' : ''}${Math.abs(rho)}`, target: rho, x: [...F42_X], y, corr: correlation(F42_X, y) }
  })
  const u = Array.from({ length: 200 }, (_, k) => (4 * (k + 1 - 0.5)) / 200 - 2)
  const v = u.map((t) => t * t - 4 / 3)
  panels.push({ title: 'Y = X²', target: null, x: u, y: v, corr: correlation(u, v) })
  return panels
}

/* ───────────── f4-3: two-asset risk–return curves ───────────── */

export interface Asset {
  name: string
  risk: number
  mu: number
}
export const ASSETS: Record<'A' | 'B' | 'C', Asset> = {
  A: { name: 'A', risk: 13, mu: 13 },
  B: { name: 'B', risk: 12, mu: 7 },
  C: { name: 'C', risk: 15, mu: 9 },
}
export const RHO_PAIR = { AB: -0.2, AC: -0.15, BC: 0.3 } as const

/** Expected return and risk of w in asset i and 1 − w in asset j. */
export function portfolio(i: Asset, j: Asset, rho: number, w: number): { risk: number; mu: number } {
  const v = w * w * i.risk ** 2 + (1 - w) ** 2 * j.risk ** 2 + 2 * w * (1 - w) * rho * i.risk * j.risk
  return { risk: sdOf(v), mu: w * i.mu + (1 - w) * j.mu }
}

export const F43_PAIRS = [
  { key: 'AB', first: ASSETS.A, second: ASSETS.B, rho: RHO_PAIR.AB },
  { key: 'AC', first: ASSETS.A, second: ASSETS.C, rho: RHO_PAIR.AC },
  { key: 'BC', first: ASSETS.B, second: ASSETS.C, rho: RHO_PAIR.BC },
] as const

export function f43Curve(i: Asset, j: Asset, rho: number): [number, number][] {
  return Array.from({ length: 101 }, (_, k) => {
    const p = portfolio(i, j, rho, k / 100)
    return [p.risk, p.mu] as [number, number]
  })
}

/** Minimum-variance weight of the first asset: (sB² − c)/D with c = ρ sA sB, D = sA² + sB² − 2c. */
export function minVarWeight(i: Asset, j: Asset, rho: number): number {
  const c = rho * i.risk * j.risk
  return (j.risk ** 2 - c) / (i.risk ** 2 + j.risk ** 2 - 2 * c)
}

/* ───────────── f4-4: risk of the 50/50 A–B portfolio against ρ ───────────── */

export const f44Risk = (rho: number) => sdOf(78.25 + 78 * rho)
/** The ρ at which the 50/50 portfolio's risk equals 12 (the risk of B). */
export const F44_RHO_BELOW_B = (144 - 78.25) / 78

/* ───────────── i4-1: mixing two revenue streams ───────────── */

export const CLICKS = { muX: 254.1, sdX: 88.7, muY: 177.5, sdY: 85.2 } as const
export const I41_DEFAULT = { a: 0.04, b: 0.04, rho: 0.63 }
export const I41_COURSE_B = { a: 0.03, b: 0.07 }

export interface I41Result {
  svcMean: number
  svcSd: number
  prodMean: number
  prodSd: number
  meanR: number
  sdR: number
  cvX: number
  cvY: number
  /** null when there is no revenue (a = b = 0). */
  cvR: number | null
  cvAvg: number | null
  sumSds: number
  sdIndep: number
  noRevenue: boolean
  oneStream: boolean
  cancels: boolean
}

export function i41(a: number, b: number, rho: number): I41Result {
  const { muX, sdX, muY, sdY } = CLICKS
  const svcMean = a * muX
  const svcSd = a * sdX
  const prodMean = b * muY
  const prodSd = b * sdY
  const meanR = svcMean + prodMean
  const variance = svcSd ** 2 + prodSd ** 2 + 2 * rho * svcSd * prodSd
  const sdR = sdOf(variance)
  const noRevenue = meanR <= 0
  return {
    svcMean,
    svcSd,
    prodMean,
    prodSd,
    meanR,
    sdR,
    cvX: sdX / muX,
    cvY: sdY / muY,
    cvR: noRevenue ? null : sdR / meanR,
    cvAvg: noRevenue ? null : (svcSd + prodSd) / meanR,
    sumSds: svcSd + prodSd,
    sdIndep: Math.sqrt(svcSd ** 2 + prodSd ** 2),
    noRevenue,
    oneStream: !noRevenue && (a === 0 || b === 0),
    cancels: !noRevenue && rho === -1 && sdR === 0,
  }
}

/* ───────────── i4-2: two-asset portfolio explorer ───────────── */

export interface I42Inputs {
  muA: number
  sA: number
  muB: number
  sB: number
  rho: number
  w: number
  floor: number
}
export const I42_DEFAULT: I42Inputs = { muA: 13, sA: 13, muB: 7, sB: 12, rho: -0.2, w: 0.5, floor: 10 }
export const I42_PRESETS = {
  'Course A-B': { muA: 13, sA: 13, muB: 7, sB: 12, rho: -0.2 },
  'Course A-C': { muA: 13, sA: 13, muB: 9, sB: 15, rho: -0.15 },
  'Course B-C': { muA: 7, sA: 12, muB: 9, sB: 15, rho: 0.3 },
} as const

export const i42Mu = (p: I42Inputs, w: number) => w * p.muA + (1 - w) * p.muB
export const i42Sigma = (p: I42Inputs, w: number) =>
  sdOf(w * w * p.sA ** 2 + (1 - w) ** 2 * p.sB ** 2 + 2 * w * (1 - w) * p.rho * p.sA * p.sB)

export interface I42Result {
  muP: number
  sigmaP: number
  c: number
  D: number
  /** D = 0 (σA = σB and ρ = 1): risk does not depend on w. */
  flat: boolean
  /** Unconstrained minimum-variance weight (null when flat). */
  wStar: number | null
  wStarInside: boolean
  muStar: number | null
  sigmaStar: number | null
  /** Allowed set [lo, hi] ⊂ [0, 1] (null when empty). */
  allowed: [number, number] | null
  /** Weight at which expected return equals the floor (null when μA = μB). */
  floorWeight: number | null
  floorText: string
  best: number | null
  sigmaBest: number | null
  muBest: number | null
  /** Riskless weight sB/(sA + sB) when ρ = −1. */
  riskless: number | null
  highestMu: number
  status: string
  note: string | null
}

const w4 = (v: number) => v.toFixed(4)

export function i42(p: I42Inputs): I42Result {
  const { muA, sA, muB, sB, rho, floor } = p
  const c = rho * sA * sB
  const D = clean(sA * sA + sB * sB - 2 * c, 1e-9)
  const flat = D === 0
  const wStar = flat ? null : (sB * sB - c) / D
  const wStarInside = wStar !== null && wStar >= 0 && wStar <= 1
  const muStar = wStar === null ? null : i42Mu(p, wStar)
  const sigmaStar = wStar === null ? null : i42Sigma(p, wStar)
  const highestMu = Math.max(muA, muB)

  let allowed: [number, number] | null
  let floorWeight: number | null = null
  let floorText: string
  let note: string | null = null
  if (muA === muB) {
    allowed = muA >= floor ? [0, 1] : null
    floorText = allowed ? 'none needed' : 'unreachable'
    note = allowed ? `Both assets earn ${muA}%: the floor is met by every weight.` : `Both assets earn ${muA}%: the floor is met by no weight.`
  } else {
    floorWeight = (floor - muB) / (muA - muB)
    if (muA > muB) {
      allowed = floorWeight > 1 ? null : [Math.max(0, floorWeight), 1]
      floorText = floorWeight > 1 ? 'unreachable' : floorWeight <= 0 ? 'none needed' : w4(floorWeight)
    } else {
      allowed = floorWeight < 0 ? null : [0, Math.min(1, floorWeight)]
      floorText = floorWeight < 0 ? 'unreachable' : floorWeight >= 1 ? 'none needed' : w4(floorWeight)
    }
  }

  let best: number | null = null
  if (allowed) {
    if (flat) best = muA >= muB ? allowed[1] : allowed[0]
    else best = Math.min(allowed[1], Math.max(allowed[0], wStar as number))
  }

  const riskless = rho === -1 && sA + sB > 0 ? sB / (sA + sB) : null
  let status: string
  if (!allowed) {
    status = `No weight in [0, 1] reaches the floor; the highest available expected return is ${highestMu}%`
  } else if (flat) {
    status = `Risk is the same for every weight (σ = ${sA.toFixed(3)}%); the best allowed weight is the one with the highest expected return`
  } else if (wStarInside && best !== null && Math.abs(best - (wStar as number)) < 1e-12) {
    status = 'w-star meets the floor'
  } else if (floorWeight !== null && best !== null && Math.abs(best - floorWeight) < 1e-12 && floorWeight > 0 && floorWeight < 1) {
    status = `Floor binds: w-star earns only ${(muStar as number).toFixed(3)}%`
  } else {
    status = `w-star lies outside [0, 1]: the best weight is the end point w = ${w4(best as number)}`
  }
  const muBest = best === null ? null : i42Mu(p, best)
  const sigmaBest = best === null ? null : i42Sigma(p, best)
  return { muP: i42Mu(p, p.w), sigmaP: i42Sigma(p, p.w), c, D, flat, wStar, wStarInside, muStar, sigmaStar, allowed, floorWeight, floorText, best, sigmaBest, muBest, riskless, highestMu, status, note }
}
