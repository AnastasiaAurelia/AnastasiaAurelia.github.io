/**
 * UC11 chapter 10 — pure mathematics for f10-1 … f10-5, i10-1 and i10-2 (stationarity, AR/MA/ARMA models, ACF and
 * PACF, forecasting). No React; unit-tested in uc11-ch10-math.test.ts.
 * Simulated figures use the library's seeded mulberry32 stream (the chapter's Python used numpy, so the individual
 * draws differ, but every stated check holds).
 */
import { normalStream } from '../uc02/math-ch07'

export type C2 = { re: number; im: number }

/* ───────────── f10-1: price, log price, log return ───────────── */

export const F101 = { seed: 10101, months: 240, mean: 0.008, sd: 0.04, y0: 100 }

export interface F101Data {
  seed: number
  x: number[] // X_1 … X_T
  y: number[] // Y_0 … Y_T
  logY: number[]
}

/** Monthly log returns and the price path; the next seed is used while max Y < 150 (spec). */
export function f101Data(): F101Data {
  for (let seed = F101.seed; seed < F101.seed + 200; seed++) {
    const z = normalStream(F101.months, seed)
    const x = z.map((v) => F101.mean + F101.sd * v)
    const logY = [Math.log(F101.y0)]
    for (const v of x) logY.push(logY[logY.length - 1] + v)
    const y = logY.map(Math.exp)
    if (Math.max(...y) >= 150) return { seed, x, y, logY }
  }
  throw new Error('no seed gives max Y ≥ 150')
}

/** The drift line log 100 + 0.008 t. */
export const f101Drift = (t: number): number => Math.log(F101.y0) + F101.mean * t

/* ───────────── sample ACF (f10-2, i10-1) ───────────── */

/** r_k = γ̂(k)/γ̂(0), γ̂(k) = (1/T) Σ_{t=1}^{T−k} (x_t − x̄)(x_{t+k} − x̄). Returns r_1 … r_K (zeros if γ̂(0) = 0). */
export function sampleAcf(x: number[], maxLag: number): number[] {
  const T = x.length
  const mean = x.reduce((a, b) => a + b, 0) / T
  const g = (k: number) => {
    let s = 0
    for (let t = 0; t + k < T; t++) s += (x[t] - mean) * (x[t + k] - mean)
    return s / T
  }
  const g0 = g(0)
  return Array.from({ length: maxLag }, (_, i) => (g0 > 0 && i + 1 < T ? g(i + 1) / g0 : 0))
}

export const acfBand = (T: number, k: number): number => 1.96 / Math.sqrt(T - k)

export const F102 = { seed: 20202, T: 200, lags: 20 }

export function f102Data() {
  const x = normalStream(F102.T, F102.seed)
  const r = sampleAcf(x, F102.lags)
  const band = r.map((_, i) => acfBand(F102.T, i + 1))
  const outside = r.map((v, i) => (Math.abs(v) > band[i] ? i + 1 : 0)).filter((k) => k > 0)
  return { r, band, outside }
}

/* ───────────── i10-1: AR(1) ───────────── */

export const I101_DEFAULT = { phi: 0.9, mu: 0, sigma: 1, seed: 30303 }
export const I101_N = 200

export type Ar1Status = 'mean-reverting' | 'oscillating' | 'white' | 'unit' | 'explosive'

export interface Ar1Stats {
  status: Ar1Status
  stationary: boolean
  /** Root of 1 − φz (null when φ = 0). */
  root: number | null
  gamma0: number | null
  sigmaX: number | null
  /** ρ(1), ρ(2), ρ(3) (null when not stationary). */
  rho: number[] | null
  /** Half-life log 0.5 / log|φ|; 0 when φ = 0; null when not stationary. */
  halfLife: number | null
}

export function ar1Stats(phi: number, sigma: number): Ar1Stats {
  const eps = 1e-9
  const a = Math.abs(phi)
  const status: Ar1Status = a < eps ? 'white' : Math.abs(a - 1) < eps ? 'unit' : a > 1 ? 'explosive' : phi > 0 ? 'mean-reverting' : 'oscillating'
  const root = a < eps ? null : 1 / phi
  if (status === 'unit' || status === 'explosive') return { status, stationary: false, root, gamma0: null, sigmaX: null, rho: null, halfLife: null }
  const gamma0 = (sigma * sigma) / (1 - phi * phi)
  return {
    status,
    stationary: true,
    root,
    gamma0,
    sigmaX: Math.sqrt(gamma0),
    rho: [1, 2, 3].map((j) => phi ** j),
    halfLife: status === 'white' ? 0 : Math.log(0.5) / Math.log(a),
  }
}

/** X_0 = μ, X_t = μ + φ(X_{t−1} − μ) + σ η_t for t = 1 … 200 (201 values). */
export function ar1Path(phi: number, mu: number, sigma: number, eta: number[]): number[] {
  const x = [mu]
  for (const e of eta) x.push(mu + phi * (x[x.length - 1] - mu) + sigma * e)
  return x
}

export const ar1Shocks = (seed: number): number[] => normalStream(I101_N, seed)

/** Theoretical ρ(j), j = 0 … 20. */
export const ar1Acf = (phi: number, lags = 20): number[] => Array.from({ length: lags + 1 }, (_, j) => phi ** j)

/** First t ≥ 1 with |X_t − μ| > 50σ, or null. */
export function firstEscape(x: number[], mu: number, sigma: number): number | null {
  for (let t = 1; t < x.length; t++) if (Math.abs(x[t] - mu) > 50 * sigma) return t
  return null
}

/* ───────────── AR(2) triangle (f10-3) and ARMA(2,1) (i10-2) ───────────── */

export const TRIANGLE: [number, number][] = [[-2, -1], [2, -1], [0, 1]]

/** Strictly inside the stationarity triangle (boundary excluded). */
export function ar2Stationary(p1: number, p2: number): boolean {
  const e = 1e-9
  return p1 + p2 < 1 - e && p2 - p1 < 1 - e && Math.abs(p2) < 1 - e
}

export const ar2Discriminant = (p1: number, p2: number): number => p1 * p1 + 4 * p2

export type RootKind = 'real' | 'repeated' | 'complex'
export const rootKind = (p1: number, p2: number): RootKind => {
  const d = ar2Discriminant(p1, p2)
  return Math.abs(d) < 1e-9 ? 'repeated' : d > 0 ? 'real' : 'complex'
}

/** The f10-3 labelled points. */
export const F103_POINTS: { name: string; at: [number, number]; text: string; stationary: boolean }[] = [
  { name: 'A', at: [1.2, -0.5], text: 'WE 10.7: complex, period 11.27', stationary: true },
  { name: 'B', at: [0.75, -0.25], text: 'WE 10.8: complex', stationary: true },
  { name: 'C', at: [0.5, 0.3], text: 'Ex 9, 10(a): real', stationary: true },
  { name: 'D', at: [0.5, 0.6], text: 'Ex 10(b): non-stationary', stationary: false },
  { name: 'E', at: [-0.4, -0.8], text: 'Ex 10(c): complex, period 3.50', stationary: true },
  { name: 'F', at: [1.0, -0.25], text: 'Ex 10(d): repeated root', stationary: true },
  { name: 'G', at: [0.6, -0.2], text: 'Ex 11: complex', stationary: true },
]

/** Roots of 1 − φ1 z − φ2 z² (empty when φ1 = φ2 = 0). */
export function arRoots(p1: number, p2: number): C2[] {
  if (Math.abs(p2) < 1e-12) return Math.abs(p1) < 1e-12 ? [] : [{ re: 1 / p1, im: 0 }]
  const d = p1 * p1 + 4 * p2
  if (d >= 0) {
    const s = Math.sqrt(d)
    return [(-p1 + s) / (2 * p2), (-p1 - s) / (2 * p2)].map((re) => ({ re, im: 0 }))
  }
  const re = -p1 / (2 * p2)
  const im = Math.sqrt(-d) / (2 * Math.abs(p2))
  return [{ re, im }, { re, im: -im }]
}

export const modulus = (z: C2): number => Math.hypot(z.re, z.im)

/** Pseudo-period 2π/ω with cos ω = φ1/(2√−φ2) for complex roots (φ2 < 0, φ1² + 4φ2 < 0); null otherwise. */
export function pseudoPeriod(p1: number, p2: number): number | null {
  if (!(p2 < 0) || p1 * p1 + 4 * p2 >= 0) return null
  const w = Math.acos(p1 / (2 * Math.sqrt(-p2)))
  return w > 0 ? (2 * Math.PI) / w : null
}

/** Wold weights ψ_0 … ψ_{n−1} of the ARMA(2,1). */
export function woldWeights(p1: number, p2: number, th: number, n: number): number[] {
  const psi = [1, p1 + th]
  for (let j = 2; j < n; j++) psi.push(p1 * psi[j - 1] + p2 * psi[j - 2])
  return psi.slice(0, n)
}

export interface ArmaTheory {
  gamma0: number
  /** ρ_0 … ρ_20 */
  rho: number[]
  /** φ_11 … φ_20,20 */
  pacf: number[]
}

/** Durbin–Levinson: φ_kk for k = 1 … K from ρ_1 … ρ_K (rho[0] = 1). */
export function pacfFromAcf(rho: number[], K: number): number[] {
  const out: number[] = []
  let prev: number[] = []
  for (let k = 1; k <= K; k++) {
    let num = rho[k]
    let den = 1
    for (let j = 1; j < k; j++) {
      num -= prev[j - 1] * rho[k - j]
      den -= prev[j - 1] * rho[j]
    }
    const pkk = Math.abs(den) < 1e-14 ? 0 : num / den
    const cur = Array.from({ length: k }, (_, j) => (j === k - 1 ? pkk : prev[j] - pkk * prev[k - 2 - j]))
    out.push(pkk)
    prev = cur
  }
  return out
}

/** Theoretical γ(0), ρ_0..20 and PACF of the stationary ARMA(2,1) with σ = 1, by the truncated ψ-sum of the spec. */
export function armaTheory(p1: number, p2: number, th: number, maxLag = 20): ArmaTheory {
  // compute ψ until 20 consecutive |ψ_j| < 1e-12 (J ≤ 5000)
  const psi = [1, p1 + th]
  let quiet = Math.abs(psi[0]) < 1e-12 ? 1 : 0
  quiet = Math.abs(psi[1]) < 1e-12 ? quiet + 1 : 0
  while (psi.length < 5000 + 20 && quiet < 20) {
    const j = psi.length
    const v = p1 * psi[j - 1] + p2 * psi[j - 2]
    psi.push(v)
    quiet = Math.abs(v) < 1e-12 ? quiet + 1 : 0
  }
  const gamma = (k: number) => {
    let s = 0
    for (let j = 0; j + k < psi.length; j++) s += psi[j] * psi[j + k]
    return s
  }
  const g0 = gamma(0)
  const rho = Array.from({ length: maxLag + 1 }, (_, k) => (k === 0 ? 1 : gamma(k) / g0))
  return { gamma0: g0, rho, pacf: pacfFromAcf(rho, maxLag) }
}

/** Real reciprocal AR roots m (solutions of m² − φ1 m − φ2 = 0) — used for the cancellation test. */
export function reciprocalRealRoots(p1: number, p2: number): number[] {
  const d = p1 * p1 + 4 * p2
  if (d < -1e-12) return []
  const s = Math.sqrt(Math.max(0, d))
  return [(p1 + s) / 2, (p1 - s) / 2]
}

/** θ1 = −m for a real reciprocal AR root m: the MA factor cancels an AR factor. */
export function hasCommonFactor(p1: number, p2: number, th: number): boolean {
  if (Math.abs(th) < 1e-12) return false
  return reciprocalRealRoots(p1, p2).some((m) => Math.abs(th + m) < 1e-9)
}

export interface ArmaState {
  stationary: boolean
  invertible: boolean
  maOnUnit: boolean
  kind: RootKind
  discriminant: number
  roots: C2[]
  maRoot: number | null
  period: number | null
  common: boolean
  theory: ArmaTheory | null
}

export function armaState(p1: number, p2: number, th: number): ArmaState {
  const stationary = ar2Stationary(p1, p2)
  const maOnUnit = Math.abs(Math.abs(th) - 1) < 1e-9
  return {
    stationary,
    invertible: Math.abs(th) < 1 - 1e-9,
    maOnUnit,
    kind: rootKind(p1, p2),
    discriminant: ar2Discriminant(p1, p2),
    roots: arRoots(p1, p2),
    maRoot: Math.abs(th) < 1e-12 ? null : -1 / th,
    period: pseudoPeriod(p1, p2),
    common: hasCommonFactor(p1, p2, th),
    theory: stationary ? armaTheory(p1, p2, th) : null,
  }
}

export const I102_DEFAULT = { p1: 1.2, p2: -0.5, th: 0, seed: 40404 }

/** 300 steps with fixed shocks, the first 100 discarded, 200 shown; clipped at ±1000 (the flag says whether it was). */
export function armaPath(p1: number, p2: number, th: number, seed = I102_DEFAULT.seed): { x: number[]; clipped: boolean } {
  const eta = normalStream(300, seed)
  const x: number[] = []
  let a = 0
  let b = 0
  let e1 = 0
  let clipped = false
  for (let t = 0; t < 300; t++) {
    let v = p1 * a + p2 * b + eta[t] + th * e1
    if (!Number.isFinite(v) || Math.abs(v) > 1e3) {
      clipped = true
      v = Math.sign(Number.isFinite(v) ? v : 1) * 1e3
    }
    b = a
    a = v
    e1 = eta[t]
    x.push(v)
  }
  return { x: x.slice(100), clipped }
}

/* ───────────── f10-4: four theoretical ACF patterns ───────────── */

export const ar1AcfBars = (phi: number): number[] => ar1Acf(phi, 20)
export const ma1AcfBars = (th: number): number[] => Array.from({ length: 21 }, (_, k) => (k === 0 ? 1 : k === 1 ? th / (1 + th * th) : 0))
/** ARMA(1,1): ρ_1 = (1 + φθ)(φ + θ)/(1 + 2φθ + θ²), ρ_k = φ ρ_{k−1}. */
export function arma11AcfBars(phi: number, th: number): number[] {
  const r1 = ((1 + phi * th) * (phi + th)) / (1 + 2 * phi * th + th * th)
  const out = [1, r1]
  for (let k = 2; k <= 20; k++) out.push(phi * out[k - 1])
  return out
}
export function ar2AcfBars(p1: number, p2: number): number[] {
  const out = [1, p1 / (1 - p2)]
  for (let k = 2; k <= 20; k++) out.push(p1 * out[k - 1] + p2 * out[k - 2])
  return out
}

/* ───────────── f10-5: ARMA(1,1) forecast (Worked example 10.14) ───────────── */

export const F105 = {
  mu: 2,
  phi: 0.8,
  theta: -0.5,
  history: [0.3013, 2.0284, 1.5281, 0.6451, 2.0151, 0.234, 1.7832, 2.9486, 0.9629, 1.9443, 1.5978, 0.2053, 1.5514, -0.1525, 1.3323, 3.0344, 2.7606, 3.1387, 4.1464, 2.4975, 4.2891, 3.414, 1.1438, 2.5],
  lastShock: 0.3,
  horizon: 12,
}

/** X̂_{T+h} = μ + φ^{h−1} (φ(X_T − μ) + θ η_T). */
export const forecast = (h: number): number => F105.mu + F105.phi ** (h - 1) * (F105.phi * (F105.history[23] - F105.mu) + F105.theta * F105.lastShock)

/** ψ_0 = 1, ψ_j = (φ + θ) φ^{j−1}. */
export const psi11 = (j: number): number => (j === 0 ? 1 : (F105.phi + F105.theta) * F105.phi ** (j - 1))

export function mse(h: number): number {
  let s = 0
  for (let j = 0; j < h; j++) s += psi11(j) ** 2
  return s
}

export const halfWidth = (h: number): number => 1.96 * Math.sqrt(mse(h))
/** Limit 1.96 √γ(0), with γ(0) = 1 + (φ + θ)²/(1 − φ²). */
export const LIMIT_HALF_WIDTH = 1.96 * Math.sqrt(1 + (0.3 * 0.3) / (1 - 0.64))
