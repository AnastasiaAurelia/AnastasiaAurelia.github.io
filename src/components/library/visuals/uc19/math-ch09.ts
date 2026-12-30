/** UC19 chapter 9 — pure maths for f9-2 … f9-4, i9-1 and i9-2 (instrumental variables, Wald estimator, instrument simulation). */
import { mulberry32 } from '../uc02/math-ch01'
import { ols, type Pt } from './math-ch03'

/* ───────── f9-2: the Wald estimator on eight people ───────── */

export const F92_Z0: Pt[] = [
  { x: 10, y: 2.1 },
  { x: 12, y: 2.4 },
  { x: 12, y: 2.35 },
  { x: 14, y: 2.75 },
]
export const F92_Z1: Pt[] = [
  { x: 12, y: 2.3 },
  { x: 13, y: 2.45 },
  { x: 14, y: 2.6 },
  { x: 15, y: 2.73 },
]
const mean2 = (g: Pt[]): Pt => ({ x: g.reduce((s, p) => s + p.x, 0) / g.length, y: g.reduce((s, p) => s + p.y, 0) / g.length })

export function waldEight() {
  const m0 = mean2(F92_Z0)
  const m1 = mean2(F92_Z1)
  const all = [...F92_Z0, ...F92_Z1]
  const o = ols(all)
  const firstStage = m1.x - m0.x
  const reducedForm = m1.y - m0.y
  const iv = reducedForm / firstStage
  return { m0, m1, overall: mean2(all), firstStage, reducedForm, ivSlope: iv, ivIntercept: m0.y - iv * m0.x, olsSlope: o.beta as number, olsIntercept: o.alpha as number }
}

/* ───────── f9-3: Card's college-proximity numbers ───────── */

export const F93 = {
  ols: { est: 0.05209, se: 0.00287 },
  iv: { est: 0.188063, se: 0.026291 },
  firstStage: { est: 0.829, se: 0.1037 },
  n: 3010,
}
export const interval95 = (est: number, se: number): [number, number] => [est - 1.96 * se, est + 1.96 * se]
/** Reduced form implied by the first stage and the IV estimate (not printed in the notes). */
export const impliedReducedForm = (): number => F93.firstStage.est * F93.iv.est

/* ───────── f9-4: why quarter of birth shifts schooling ───────── */

export interface BirthRow {
  label: string
  short: string
  /** Mid-month birth date as a decimal year (months of 1/12 year). */
  birth: number
  ageAtEntry: number
  leave: number
  /** Years between school entry and the sixteenth birthday. */
  schooling: number
}
export const SCHOOL_ENTRY = 2006 + 8 / 12 // 1 September 2006
const BIRTHS: [string, string, number][] = [
  ['Q1: born 15 Feb', 'Q1', 1.5],
  ['Q2: born 15 May', 'Q2', 4.5],
  ['Q3: born 15 Aug', 'Q3', 7.5],
  ['Q4: born 15 Nov', 'Q4', 10.5],
]
export function birthRows(): BirthRow[] {
  return BIRTHS.map(([label, short, months]) => {
    const birth = 2000 + months / 12
    const leave = birth + 16
    return { label, short, birth, ageAtEntry: SCHOOL_ENTRY - birth, leave, schooling: leave - SCHOOL_ENTRY }
  })
}

/* ───────── i9-1: IV versus OLS in repeated samples ───────── */

export interface IvParams {
  pi: number
  lambda: number
  gamma: number
  theta: number
  rho: number
  n: number
}
export const I91_DEFAULT: IvParams = { pi: 0.8, lambda: 0.9, gamma: 0.1, theta: 0, rho: 0.08, n: 2000 }
export const I91_SEED = 914
export const I91_R = 500
export const I91_BINS = 40
export const I91_RANGE: [number, number] = [-0.05, 0.25]
const VAR_V = 8.03
const VAR_EPS = 0.16

export interface IvExact {
  varS: number
  covZS: number
  covSu: number
  sigmaU2: number
  plimOls: number
  /** null when pi = 0 (no first stage). */
  plimIv: number | null
  olsBias: number
  ivBias: number | null
  corrZS: number
  seIv: number | null
  seOls: number
}
export function ivExact(p: IvParams): IvExact {
  const varS = 0.25 * p.pi ** 2 + p.lambda ** 2 + VAR_V
  const covZS = 0.25 * p.pi
  const covSu = p.lambda * p.gamma + 0.25 * p.pi * p.theta
  const sigmaU2 = p.gamma ** 2 + 0.25 * p.theta ** 2 + VAR_EPS
  const plimOls = p.rho + covSu / varS
  const corrZS = covZS / Math.sqrt(0.25 * varS)
  const hasFirstStage = p.pi !== 0
  return {
    varS,
    covZS,
    covSu,
    sigmaU2,
    plimOls,
    plimIv: hasFirstStage ? p.rho + p.theta / p.pi : null,
    olsBias: plimOls - p.rho,
    ivBias: hasFirstStage ? p.theta / p.pi : null,
    corrZS,
    seIv: hasFirstStage ? Math.sqrt(sigmaU2 / (p.n * varS * corrZS ** 2)) : null,
    seOls: Math.sqrt(Math.max(0, sigmaU2 - covSu ** 2 / varS) / (p.n * varS)),
  }
}

export type IvVerdict = 'less' | 'more' | 'both' | 'undefined'
export function ivVerdict(e: IvExact): IvVerdict {
  if (e.ivBias === null) return 'undefined'
  if (Math.abs(e.ivBias) < 0.00005 && Math.abs(e.olsBias) < 0.00005) return 'both'
  return Math.abs(e.ivBias) < Math.abs(e.olsBias) ? 'less' : 'more'
}

export interface IvSim {
  ols: number[]
  /** IV estimates of the samples whose denominator was non-zero. */
  iv: number[]
  /** Samples whose IV denominator was exactly 0 (skipped). */
  undefinedCount: number
}

/** R samples of size n from the population of the chapter (A ~ N(0,1), z ~ Bernoulli(½), v ~ N(0, 8.03), ε ~ N(0, 0.16)). */
export function simulateIv(p: IvParams, seed: number, R = I91_R): IvSim {
  const u = mulberry32(seed)
  const sdV = Math.sqrt(VAR_V)
  const sdE = Math.sqrt(VAR_EPS)
  let spare: number | null = null
  const normal = (): number => {
    if (spare !== null) {
      const s = spare
      spare = null
      return s
    }
    const r = Math.sqrt(-2 * Math.log(1 - u()))
    const a = 2 * Math.PI * u()
    spare = r * Math.sin(a)
    return r * Math.cos(a)
  }
  const ols: number[] = []
  const iv: number[] = []
  let undefinedCount = 0
  const n = p.n
  for (let r = 0; r < R; r++) {
    let sS = 0
    let sY = 0
    let sZ = 0
    let sSS = 0
    let sSY = 0
    let sZY = 0
    let sZS = 0
    for (let i = 0; i < n; i++) {
      const A = normal()
      const z = u() < 0.5 ? 1 : 0
      const S = 12 + p.pi * z + p.lambda * A + sdV * normal()
      const y = 1 + p.rho * S + p.gamma * A + p.theta * z + sdE * normal()
      sS += S
      sY += y
      sZ += z
      sSS += S * S
      sSY += S * y
      sZY += z * y
      sZS += z * S
    }
    const cSS = sSS - (sS * sS) / n
    const cSY = sSY - (sS * sY) / n
    const cZY = sZY - (sZ * sY) / n
    const cZS = sZS - (sZ * sS) / n
    ols.push(cSY / cSS)
    if (cZS === 0 || !Number.isFinite(cZS)) undefinedCount++
    else iv.push(cZY / cZS)
  }
  return { ols, iv, undefinedCount }
}

export interface Hist {
  /** Counts per bin over [lo, hi]. */
  counts: number[]
  outside: number
}
export function histogram(values: number[], lo = I91_RANGE[0], hi = I91_RANGE[1], bins = I91_BINS): Hist {
  const counts = new Array<number>(bins).fill(0)
  let outside = 0
  for (const v of values) {
    if (!(v >= lo && v < hi) && v !== hi) outside++
    else counts[Math.min(bins - 1, Math.floor(((v - lo) / (hi - lo)) * bins))]++
  }
  return { counts, outside }
}

export interface Moments {
  mean: number
  sd: number
  median: number
}
export function moments(v: number[]): Moments | null {
  if (v.length === 0) return null
  const mean = v.reduce((s, x) => s + x, 0) / v.length
  const sd = v.length > 1 ? Math.sqrt(v.reduce((s, x) => s + (x - mean) ** 2, 0) / (v.length - 1)) : 0
  const sorted = [...v].sort((a, b) => a - b)
  const h = sorted.length >> 1
  return { mean, sd, median: sorted.length % 2 ? sorted[h] : (sorted[h - 1] + sorted[h]) / 2 }
}

/* ───────── i9-2: the Wald estimator for three natural experiments ───────── */

export interface WaldInputs {
  y1: number
  y0: number
  d1: number
  d0: number
  /** Hypothesised direct effect of the instrument on the outcome. */
  direct: number
}
export interface WaldResult {
  rf: number
  fs: number
  /** All null when FS = 0. */
  wald: number | null
  corrected: number | null
  shift: number | null
  amplification: number | null
  /** Wald / ybar0 (draft preset), null when undefined. */
  relative: number | null
}
export function waldEstimate(w: WaldInputs): WaldResult {
  const rf = w.y1 - w.y0
  const fs = w.d1 - w.d0
  if (fs === 0) return { rf, fs, wald: null, corrected: null, shift: null, amplification: null, relative: null }
  const wald = rf / fs
  return { rf, fs, wald, corrected: (rf - w.direct) / fs, shift: -w.direct / fs, amplification: 1 / Math.abs(fs), relative: w.y0 === 0 ? null : wald / w.y0 }
}

export interface WaldPreset {
  key: string
  label: string
  outcome: string
  treatment: string
  inputs: Omit<WaldInputs, 'direct'>
  dMin: number
  dMax: number
  dStep: number
  dollars: boolean
}
export const WALD_PRESETS: WaldPreset[] = [
  { key: 'draft', label: 'Draft lottery', outcome: 'mean earnings ($)', treatment: 'share who served', inputs: { y1: 15710, y0: 16100, d1: 0.35, d0: 0.19 }, dMin: -200, dMax: 200, dStep: 5, dollars: true },
  { key: 'quarter', label: 'Quarter of birth', outcome: 'log weekly wage', treatment: 'years of schooling', inputs: { y1: 5.892, y0: 5.9008, d1: 12.6, d0: 12.71 }, dMin: -0.005, dMax: 0.005, dStep: 0.0005, dollars: false },
  { key: 'samesex', label: 'Same-sex siblings', outcome: 'employment rate', treatment: 'share with 3+ children', inputs: { y1: 0.56, y0: 0.567, d1: 0.43, d0: 0.37 }, dMin: -0.02, dMax: 0.02, dStep: 0.001, dollars: false },
  { key: 'twins', label: 'Twins', outcome: 'employment rate', treatment: 'share with 3+ children', inputs: { y1: 0.525, y0: 0.574, d1: 1, d0: 0.38 }, dMin: -0.02, dMax: 0.02, dStep: 0.001, dollars: false },
]

/** Axis range around two values with 20 % margins; widened to a finite span when the values coincide. */
export function paddedRange(a: number, b: number): [number, number] {
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  const span = hi - lo
  const pad = span > 0 ? 0.2 * span : Math.max(Math.abs(lo) * 0.2, 1e-6)
  return [lo - pad, hi + pad]
}
