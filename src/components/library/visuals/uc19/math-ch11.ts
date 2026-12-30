/** UC19 chapter 11 — pure maths for f11-1 … f11-4, i11-1 and i11-2 (simultaneous equations, identification, what IV averages). */
import { gaussStream, olsWithConstant, quantile } from './linalg'

/* ───────── f11-1: simultaneity bias ───────── */

export const F111 = { days: 200, seed: 1101, xRange: [1.0, 2.6] as [number, number], yRange: [9, 16.5] as [number, number] }

/** Equilibrium of demand q = 20 − 4p + ε and supply q = 2 + 6p + ν. */
export const equilibrium111 = (eps: number, nu: number): [number, number] => [1.8 + (eps - nu) / 10, 12.8 + (6 * eps + 4 * nu) / 10]

export function f111() {
  const { normal } = gaussStream(F111.seed)
  const pts: [number, number][] = []
  for (let i = 0; i < F111.days; i++) {
    const eps = normal()
    const nu = 2 * normal()
    pts.push(equilibrium111(eps, nu))
  }
  const inside = pts.filter(([p, q]) => p >= F111.xRange[0] && p <= F111.xRange[1] && q >= F111.yRange[0] && q <= F111.yRange[1])
  return { pts: inside, clipped: pts.length - inside.length }
}

/** Population facts: Var(p), Var(q), Cov(p, q) and the OLS slope Cov/Var. */
export const F111_FACTS = { varP: 0.05, varQ: 1, covPQ: -0.1, olsSlope: -2, olsIntercept: 16.4 }

/* ───────── f11-2: shifting one curve traces the other ───────── */

/** Equilibrium of demand q = dI − 4p and supply q = sI + 6p. */
export function equilibrium(dI: number, sI: number): [number, number] {
  const p = (dI - sI) / 10
  return [p, dI - 4 * p]
}
export const F112_DEMAND = { calm: 20, holiday: 23 }
export const F112_SUPPLY = { calm: 2, storm: -3 }
export function f112() {
  return {
    e00: equilibrium(20, 2),
    e01: equilibrium(20, -3),
    e10: equilibrium(23, 2),
    e11: equilibrium(23, -3),
  }
}

/* ───────── i11-1: market simulator ───────── */

export interface MarketParams {
  alpha1: number
  beta1: number
  alpha2: number
  beta2: number
  sigmaE: number
  sigmaN: number
  r: number
  n: number
}
export const I111_DEFAULT: MarketParams = { alpha1: -4, beta1: 6, alpha2: 3, beta2: -5, sigmaE: 1, sigmaN: 2, r: 0, n: 200 }
export const I111_SEED = 1111
const ALPHA0 = 20
const BETA0 = 2

export interface MarketExact {
  delta: number
  piPx: number
  piPz: number
  piQx: number
  piQz: number
  vd: number
  vs: number
  c: number
  /** null when price does not vary (Vd + Vs − 2C = 0). */
  plimOls: number | null
  /** Weight on the demand slope in the OLS limit, (Vs − C)/(Vd + Vs − 2C). */
  weight: number | null
  plimIlsDemand: number | null
  plimIlsSupply: number | null
}

export function marketExact(p: MarketParams): MarketExact {
  const delta = p.beta1 - p.alpha1
  const vd = (p.alpha2 * p.alpha2) / 4 + p.sigmaE * p.sigmaE
  const vs = (p.beta2 * p.beta2) / 4 + p.sigmaN * p.sigmaN
  const c = p.r * p.sigmaE * p.sigmaN
  const den = vd + vs - 2 * c
  const noVar = !(den > 1e-12)
  return {
    delta,
    piPx: p.alpha2 / delta,
    piPz: -p.beta2 / delta,
    piQx: (p.alpha2 * p.beta1) / delta,
    piQz: (-p.alpha1 * p.beta2) / delta,
    vd,
    vs,
    c,
    plimOls: noVar ? null : (p.alpha1 * (vs - c) + p.beta1 * (vd - c)) / den,
    weight: noVar ? null : (vs - c) / den,
    plimIlsDemand: p.beta2 !== 0 ? p.alpha1 : null,
    plimIlsSupply: p.alpha2 !== 0 ? p.beta1 : null,
  }
}

export type Cell = 0 | 1 | 2 | 3
export interface MarketSim {
  p: Float64Array
  q: Float64Array
  /** Cell index 2x + z: (x, z) = (0,0) → 0, (0,1) → 1, (1,0) → 2, (1,1) → 3 (the colour order c1…c4 of the spec). */
  cell: Uint8Array
  meanP: number
  meanQ: number
  /** null when the sample prices do not vary. */
  olsSlope: number | null
  piPx: number | null
  piPz: number | null
  piQx: number | null
  piQz: number | null
  /** null when the shifter is absent from the data or |pihat| < 1e-9 (division by zero). */
  ilsDemand: number | null
  ilsSupply: number | null
  cellMeans: ({ p: number; q: number; n: number } | null)[]
}

export function simulateMarket(m: MarketParams, seed: number): MarketSim {
  const { normal, uniform } = gaussStream(seed)
  const n = m.n
  const P = new Float64Array(n)
  const Q = new Float64Array(n)
  const X = new Float64Array(n)
  const Z = new Float64Array(n)
  const cell = new Uint8Array(n)
  const delta = m.beta1 - m.alpha1
  const root = Math.sqrt(Math.max(0, 1 - m.r * m.r))
  for (let i = 0; i < n; i++) {
    const x = uniform() < 0.5 ? 1 : 0
    const z = uniform() < 0.5 ? 1 : 0
    const z1 = normal()
    const z2 = normal()
    const eps = m.sigmaE * z1
    const nu = m.sigmaN * (m.r * z1 + root * z2)
    const p = (ALPHA0 - BETA0 + m.alpha2 * x - m.beta2 * z + eps - nu) / delta
    X[i] = x
    Z[i] = z
    P[i] = p
    Q[i] = ALPHA0 + m.alpha1 * p + m.alpha2 * x + eps
    cell[i] = x * 2 + z
  }
  let meanP = 0
  let meanQ = 0
  for (let i = 0; i < n; i++) {
    meanP += P[i]
    meanQ += Q[i]
  }
  meanP /= n
  meanQ /= n
  let spp = 0
  let spq = 0
  for (let i = 0; i < n; i++) {
    spp += (P[i] - meanP) ** 2
    spq += (P[i] - meanP) * (Q[i] - meanQ)
  }
  const olsSlope = spp > 1e-12 ? spq / spp : null
  const fp = olsWithConstant([X, Z], P)
  const fq = olsWithConstant([X, Z], Q)
  const piPx = fp ? fp[1] : null
  const piPz = fp ? fp[2] : null
  const piQx = fq ? fq[1] : null
  const piQz = fq ? fq[2] : null
  const ratio = (a: number | null, b: number | null): number | null => (a === null || b === null || Math.abs(b) < 1e-9 ? null : a / b)
  const sums = Array.from({ length: 4 }, () => ({ p: 0, q: 0, n: 0 }))
  for (let i = 0; i < n; i++) {
    const s = sums[cell[i]]
    s.p += P[i]
    s.q += Q[i]
    s.n++
  }
  return {
    p: P,
    q: Q,
    cell,
    meanP,
    meanQ,
    olsSlope,
    piPx,
    piPz,
    piQx,
    piQz,
    ilsDemand: ratio(piQz, piPz),
    ilsSupply: ratio(piQx, piPx),
    cellMeans: sums.map((s) => (s.n > 0 ? { p: s.p / s.n, q: s.q / s.n, n: s.n } : null)),
  }
}

/** Plot window: 1st to 99th percentile of the values with 10 % padding on each side (widened when they coincide). */
export function percentileWindow(values: ArrayLike<number>): [number, number] {
  const v = Array.from(values)
  const lo = quantile(v, 0.01)
  const hi = quantile(v, 0.99)
  const span = hi - lo
  if (!(span > 1e-9)) {
    const mid = Number.isFinite(lo) ? lo : 0
    const half = Math.max(0.5, Math.abs(mid) * 0.05)
    return [mid - half, mid + half]
  }
  return [lo - 0.1 * span, hi + 0.1 * span]
}

/* ───────── f11-3: day-of-the-week means ───────── */

export const F113_DAYS: { day: string; lnP: number; lnQ: number }[] = [
  { day: 'Mon', lnP: -0.1, lnQ: 8.68 },
  { day: 'Tue', lnP: -0.2, lnQ: 8.55 },
  { day: 'Wed', lnP: -0.15, lnQ: 8.6 },
  { day: 'Thu', lnP: 0, lnQ: 8.82 },
  { day: 'Fri', lnP: 0.05, lnQ: 8.86 },
]
export function f113() {
  const n = F113_DAYS.length
  const mx = F113_DAYS.reduce((s, d) => s + d.lnP, 0) / n
  const my = F113_DAYS.reduce((s, d) => s + d.lnQ, 0) / n
  let sxx = 0
  let sxy = 0
  for (const d of F113_DAYS) {
    sxx += (d.lnP - mx) ** 2
    sxy += (d.lnP - mx) * (d.lnQ - my)
  }
  const slope = sxy / sxx
  const intercept = my - slope * mx
  const mon = F113_DAYS[0]
  return {
    grandMean: [mx, my] as [number, number],
    sxx,
    sxy,
    slope,
    intercept,
    deviations: F113_DAYS.map((d) => d.lnQ - (intercept + slope * d.lnP)),
    /** Wald estimates of each weekday relative to Monday. */
    wald: F113_DAYS.slice(1).map((d) => ({ day: d.day, est: (d.lnQ - mon.lnQ) / (d.lnP - mon.lnP) })),
  }
}

/* ───────── f11-4: the chord of a curved demand curve ───────── */

export const demand60 = (p: number): number => 60 / p
export function f114() {
  return {
    chordSlope: (demand60(3) - demand60(2)) / (3 - 2),
    tangent2: -60 / (2 * 2),
    tangent3: -60 / (3 * 3),
    /** Price where the tangent slope equals the chord slope: sqrt(6). */
    meanValueP: Math.sqrt(6),
    meanValueQ: demand60(Math.sqrt(6)),
  }
}

/* ───────── i11-2: what IV averages (Theorem 11.4) ───────── */

export interface WeightParams {
  eta: number
  c: number
  h: number
  s: number
  f: number
}
export const I112_DEFAULT: WeightParams = { eta: 1, c: 1.5, h: 0.5, s: 1, f: 0 }
export const MIN_PRICE = 0.05

export const demandCurve = (p: number, eta: number): number => 30 * 2 ** eta * p ** -eta
export const demandSlope = (p: number, eta: number): number => -eta * 30 * 2 ** eta * p ** (-eta - 1)

export interface WeightResult {
  /** The h actually used (shortened so that c − h ≥ 0.05). */
  h: number
  hShortened: boolean
  loweredTruncated: boolean
  denominator: number
  numerator: number
  /** null when the first stage vanishes (|E[p1 − p0]| < 1e-9). */
  wald: number | null
  /** ∫ D'(t) ω(t) dt; null when there is no first stage. */
  check: number | null
  slopeAtC: number
  slopeAtMid: number
  slopeAtHigh: number
  /** Plotted price range and the extreme slopes over it. */
  range: [number, number]
  slopeMin: number
  slopeMax: number
  monotone: boolean
  outsideRange: boolean
}

/** Composite Simpson rule for g on [a, b] with an even number of subintervals. */
export function simpson(g: (x: number) => number, a: number, b: number, n: number): number {
  const m = n % 2 === 0 ? n : n + 1
  const w = (b - a) / m
  let s = g(a) + g(b)
  for (let i = 1; i < m; i++) s += g(a + i * w) * (i % 2 === 1 ? 4 : 2)
  return (s * w) / 3
}

/** Length of [a1, b1] ∩ [a2, b2] (0 when disjoint). */
const overlap = (a1: number, b1: number, a2: number, b2: number): number => Math.max(0, Math.min(b1, b2) - Math.max(a1, a2))

/**
 * Weight ω(t) of price t in the IV average: [(1 − f) P(p0 < t ≤ p0 + s) − f P(p1 < t ≤ p0)] / E[p1 − p0], where the lowered
 * price is p1 = max(p0 − s/2, 0.05) (so the second probability is 0 for t ≤ 0.05).
 */
export function weightAt(t: number, q: { c: number; h: number; s: number; f: number }, denominator: number): number {
  const lo = q.c - q.h
  const hi = q.c + q.h
  const up = overlap(lo, hi, t - q.s, t) / (2 * q.h)
  const down = t > MIN_PRICE ? overlap(lo, hi, t, t + q.s / 2) / (2 * q.h) : 0
  return ((1 - q.f) * up - q.f * down) / denominator
}

/** ∫ D'(t) ω(t) dt over [0.05, c + h + s], integrated piece by piece between the kinks of ω (so each piece is smooth). */
function integrateWeights(p: WeightParams, h: number, denominator: number): number {
  const end = p.c + h + p.s
  const cuts = [MIN_PRICE, p.c - h, p.c + h, p.c - h + p.s, p.c + h + p.s, p.c - h - p.s / 2, p.c + h - p.s / 2, p.c - h + p.s / 2, p.c + h + p.s / 2, end]
    .filter((v) => v >= MIN_PRICE && v <= end)
    .sort((a, b) => a - b)
  let total = 0
  for (let i = 0; i + 1 < cuts.length; i++) {
    if (cuts[i + 1] - cuts[i] < 1e-12) continue
    total += simpson((t) => demandSlope(t, p.eta) * weightAt(t, { c: p.c, h, s: p.s, f: p.f }, denominator), cuts[i], cuts[i + 1], 2000)
  }
  return total
}

export function weightModel(p: WeightParams): WeightResult {
  const hShortened = p.c - p.h < MIN_PRICE
  const h = hShortened ? Math.max(1e-6, p.c - MIN_PRICE) : p.h
  const lo = p.c - h
  const hi = p.c + h
  const loweredTruncated = p.f > 0 && lo - p.s / 2 < MIN_PRICE
  const lowered = (p0: number) => Math.max(p0 - p.s / 2, MIN_PRICE)
  const N = 4000
  const avg = (g: (p0: number) => number) => simpson(g, lo, hi, N) / (2 * h)
  const denominator = (1 - p.f) * p.s + p.f * avg((p0) => lowered(p0) - p0)
  const numerator = (1 - p.f) * avg((p0) => demandCurve(p0 + p.s, p.eta) - demandCurve(p0, p.eta)) + p.f * avg((p0) => demandCurve(lowered(p0), p.eta) - demandCurve(p0, p.eta))
  const range: [number, number] = [Math.max(0.3, lo - p.s), hi + p.s]
  const slopes = [demandSlope(range[0], p.eta), demandSlope(range[1], p.eta)]
  const slopeMin = Math.min(...slopes)
  const slopeMax = Math.max(...slopes)
  const noFirstStage = !(Math.abs(denominator) >= 1e-9)
  const wald = noFirstStage ? null : numerator / denominator
  const check = noFirstStage ? null : integrateWeights(p, h, denominator)
  return {
    h,
    hShortened,
    loweredTruncated,
    denominator,
    numerator,
    wald,
    check,
    slopeAtC: demandSlope(p.c, p.eta),
    slopeAtMid: demandSlope(p.c + p.s / 2, p.eta),
    slopeAtHigh: demandSlope(p.c + p.s, p.eta),
    range,
    slopeMin,
    slopeMax,
    monotone: p.f === 0,
    outsideRange: wald !== null && (wald < slopeMin - 1e-9 || wald > slopeMax + 1e-9),
  }
}
