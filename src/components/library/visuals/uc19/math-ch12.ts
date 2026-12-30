/** UC19 chapter 12 — pure maths for f12-1 … f12-5 and i12-1 (two-stage least squares, the first-stage shortcut, standard errors). */
import { ols } from './math-ch03'
import { ellipsePoints, gaussStream, solveLinear } from './linalg'
import { histogram, type Hist } from './math-ch09'

/* ───────── f12-1 / f12-2: ten invented workers (Worked examples 12.1 and 12.3) ───────── */

export interface Worker {
  z: 0 | 1
  s: number
  y: number
}
export const WORKERS: Worker[] = [
  { z: 0, s: 11, y: 2.3 },
  { z: 0, s: 12, y: 2.4 },
  { z: 0, s: 12, y: 2.45 },
  { z: 0, s: 13, y: 2.55 },
  { z: 0, s: 12, y: 2.4 },
  { z: 1, s: 13, y: 2.55 },
  { z: 1, s: 12, y: 2.45 },
  { z: 1, s: 14, y: 2.7 },
  { z: 1, s: 14, y: 2.65 },
  { z: 1, s: 12, y: 2.5 },
]

const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length

export function f121() {
  const g0 = WORKERS.filter((w) => w.z === 0)
  const g1 = WORKERS.filter((w) => w.z === 1)
  const mS0 = mean(g0.map((w) => w.s))
  const mS1 = mean(g1.map((w) => w.s))
  const mY0 = mean(g0.map((w) => w.y))
  const mY1 = mean(g1.map((w) => w.y))
  const slope = (mY1 - mY0) / (mS1 - mS0)
  const intercept = mY0 - slope * mS0
  const naive = ols(WORKERS.map((w) => ({ x: w.s, y: w.y })))
  return { mS0, mS1, mY0, mY1, firstStageSlope: mS1 - mS0, slope, intercept, olsSlope: naive.beta as number }
}

export function f122() {
  const { slope, intercept } = f121()
  const sHat = (w: Worker) => (w.z === 0 ? 12 : 13)
  const structural = WORKERS.map((w) => w.y - (intercept + slope * w.s))
  const manual = WORKERS.map((w) => w.y - (intercept + slope * sHat(w)))
  const ssr = (r: number[]) => r.reduce((s, x) => s + x * x, 0)
  const sdSHat = Math.sqrt(WORKERS.reduce((s, w) => s + (sHat(w) - 12.5) ** 2, 0))
  const se = (r: number[]) => Math.sqrt(ssr(r) / (WORKERS.length - 2)) / sdSHat
  return { structural, manual, ssrStructural: ssr(structural), ssrManual: ssr(manual), seStructural: se(structural), seManual: se(manual), sHat }
}

/** Horizontal offsets of duplicate points: points sharing a position are spread by multiples of `step` around it. */
export function spreadOffsets(keys: string[], step: number): number[] {
  const groups = new Map<string, number[]>()
  keys.forEach((k, i) => groups.set(k, [...(groups.get(k) ?? []), i]))
  const out = new Array<number>(keys.length).fill(0)
  for (const idx of groups.values()) idx.forEach((i, j) => (out[i] = (j - (idx.length - 1) / 2) * step))
  return out
}

/* ───────── f12-3: the shortcut ratio ───────── */

export const F123_PI_Z = 0.5
/** pi_z / (pi_z + pi_x r); null at the asymptote (pi_z + pi_x r = 0). */
export function shortcutRatio(r: number, piX: number, piZ = F123_PI_Z): number | null {
  const d = piZ + piX * r
  return Math.abs(d) < 1e-12 ? null : piZ / d
}

/* ───────── i12-1: 2SLS laboratory ───────── */

export interface LabParams {
  rho: number
  gamma: number
  piZ: number
  piX: number
  r: number
  sigmaU: number
  sigmaEta: number
  c: number
  n: number
  R: number
}
export const I121_DEFAULT: LabParams = { rho: 0.1, gamma: 0.2, piZ: 0.5, piX: 1, r: 0.5, sigmaU: 0.4, sigmaEta: 2, c: 0.5, n: 1000, R: 500 }
export const I121_SEED = 1201

export interface LabExact {
  plimOls: number
  plim2sls: number
  /** null when pi_z + pi_x r = 0 (simple first stage has zero slope). */
  plimShortcut: number | null
  plimNaiveIv: number | null
  /** null when pi_z = 0. */
  asymptoticSe: number | null
  plimManualSe: number | null
  manualRatio: number
  mu2: number
  zeroSimpleSlope: boolean
}

export function labExact(p: LabParams): LabExact {
  const denom = p.piZ + p.piX * p.r
  const zeroSimple = Math.abs(denom) < 1e-9
  const partial = p.piZ * p.piZ * (1 - p.r * p.r)
  const ratio = Math.sqrt((p.sigmaU ** 2 + p.rho ** 2 * p.sigmaEta ** 2 + 2 * p.rho * p.c * p.sigmaU * p.sigmaEta) / p.sigmaU ** 2)
  const se = partial > 0 ? p.sigmaU / Math.sqrt(p.n * partial) : null
  return {
    plimOls: p.rho + (p.c * p.sigmaU * p.sigmaEta) / (partial + p.sigmaEta ** 2),
    plim2sls: p.rho,
    plimShortcut: zeroSimple ? null : (p.rho * p.piZ) / denom,
    plimNaiveIv: zeroSimple ? null : p.rho + (p.gamma * p.r) / denom,
    asymptoticSe: se,
    plimManualSe: se === null ? null : se * ratio,
    manualRatio: ratio,
    mu2: (p.n * partial) / p.sigmaEta ** 2,
    zeroSimpleSlope: zeroSimple,
  }
}

export type FirstStageVerdict = 'strong' | 'moderate' | 'weak'
export function firstStageVerdict(mu2: number): FirstStageVerdict {
  return mu2 >= 20 ? 'strong' : mu2 >= 10 ? 'moderate' : 'weak'
}

export interface LabSim {
  ols: number[]
  tsls: number[]
  shortcut: number[]
  naive: number[]
  seCorrect: number[]
  seManual: number[]
  /** Replications dropped because a regression was singular or the first-stage coefficient was exactly 0. */
  dropped: number
  /** Replications whose estimate is within ±1.96 SE of rho. */
  coverCorrect: number
  coverManual: number
}

/** Centred 2 × 2 regression of y on (a, b): returns [coef a, coef b] or null when singular. */
function reg2(a: ArrayLike<number>, b: ArrayLike<number>, y: ArrayLike<number>, n: number): [number, number] | null {
  let ma = 0
  let mb = 0
  let my = 0
  for (let i = 0; i < n; i++) {
    ma += a[i]
    mb += b[i]
    my += y[i]
  }
  ma /= n
  mb /= n
  my /= n
  let aa = 0
  let ab = 0
  let bb = 0
  let ay = 0
  let by = 0
  for (let i = 0; i < n; i++) {
    const da = a[i] - ma
    const db = b[i] - mb
    const dy = y[i] - my
    aa += da * da
    ab += da * db
    bb += db * db
    ay += da * dy
    by += db * dy
  }
  const sol = solveLinear([[aa, ab], [ab, bb]], [ay, by])
  return sol ? [sol[0], sol[1]] : null
}

/** R Monte Carlo samples of size n of the model of the chapter (all regressions include a constant). */
export function simulateLab(p: LabParams, seed: number): LabSim {
  const { normal } = gaussStream(seed)
  const n = p.n
  const x = new Float64Array(n)
  const z = new Float64Array(n)
  const S = new Float64Array(n)
  const y = new Float64Array(n)
  const sHat = new Float64Array(n)
  const sShort = new Float64Array(n)
  const rootR = Math.sqrt(Math.max(0, 1 - p.r * p.r))
  const rootC = Math.sqrt(Math.max(0, 1 - p.c * p.c))
  const out: LabSim = { ols: [], tsls: [], shortcut: [], naive: [], seCorrect: [], seManual: [], dropped: 0, coverCorrect: 0, coverManual: 0 }
  for (let rep = 0; rep < p.R; rep++) {
    for (let i = 0; i < n; i++) {
      const xi = normal()
      const zi = p.r * xi + rootR * normal()
      const e1 = normal()
      const u = p.sigmaU * e1
      const eta = p.sigmaEta * (p.c * e1 + rootC * normal())
      x[i] = xi
      z[i] = zi
      S[i] = p.piZ * zi + p.piX * xi + eta
      y[i] = p.rho * S[i] + p.gamma * xi + u
    }
    let mx = 0
    let mz = 0
    let mS = 0
    let my = 0
    for (let i = 0; i < n; i++) {
      mx += x[i]
      mz += z[i]
      mS += S[i]
      my += y[i]
    }
    mx /= n
    mz /= n
    mS /= n
    my /= n
    // First stage S on (1, x, z), and the shortcut S on (1, z).
    const fs = reg2(x, z, S, n)
    let szz = 0
    let szs = 0
    let szy = 0
    for (let i = 0; i < n; i++) {
      szz += (z[i] - mz) ** 2
      szs += (z[i] - mz) * (S[i] - mS)
      szy += (z[i] - mz) * (y[i] - my)
    }
    if (!fs || fs[1] === 0 || szz <= 0 || szs === 0) {
      out.dropped++
      continue
    }
    for (let i = 0; i < n; i++) {
      sHat[i] = mS + fs[0] * (x[i] - mx) + fs[1] * (z[i] - mz)
      sShort[i] = mS + (szs / szz) * (z[i] - mz)
    }
    const o = reg2(S, x, y, n)
    const t = reg2(sHat, x, y, n)
    const sh = reg2(sShort, x, y, n)
    if (!o || !t || !sh) {
      out.dropped++
      continue
    }
    // Standard errors of 2SLS: residual variance over the squared residuals of S-hat on (1, x).
    let sxx = 0
    let sxS = 0
    for (let i = 0; i < n; i++) {
      sxx += (x[i] - mx) ** 2
      sxS += (x[i] - mx) * (sHat[i] - mS)
    }
    let denom = 0
    for (let i = 0; i < n; i++) {
      const r = sHat[i] - mS - (sxS / sxx) * (x[i] - mx)
      denom += r * r
    }
    const aCorrect = my - t[0] * mS - t[1] * mx
    let ssrCorrect = 0
    let ssrManual = 0
    for (let i = 0; i < n; i++) {
      const a = y[i] - aCorrect - t[0] * S[i] - t[1] * x[i]
      const b = y[i] - aCorrect - t[0] * sHat[i] - t[1] * x[i]
      ssrCorrect += a * a
      ssrManual += b * b
    }
    if (!(denom > 0)) {
      out.dropped++
      continue
    }
    const seC = Math.sqrt(ssrCorrect / (n - 3) / denom)
    const seM = Math.sqrt(ssrManual / (n - 3) / denom)
    out.ols.push(o[0])
    out.tsls.push(t[0])
    out.shortcut.push(sh[0])
    out.naive.push(szy / szs)
    out.seCorrect.push(seC)
    out.seManual.push(seM)
    if (Math.abs(t[0] - p.rho) <= 1.96 * seC) out.coverCorrect++
    if (Math.abs(t[0] - p.rho) <= 1.96 * seM) out.coverManual++
  }
  return out
}

export interface Summary {
  mean: number
  sd: number
}
export function summary(v: number[]): Summary | null {
  if (v.length === 0) return null
  const m = mean(v)
  return { mean: m, sd: v.length > 1 ? Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1)) : 0 }
}

export const MIN_VALID_FOR_COVERAGE = 100
/** Coverage in percent, or null with fewer than 100 valid replications. */
export function coveragePct(count: number, valid: number): number | null {
  return valid < MIN_VALID_FOR_COVERAGE ? null : (100 * count) / valid
}

/** 40-bin histogram over the pooled 1st–99th percentile range with 10 % padding (counts outside are reported, not dropped). */
export interface LabHist {
  lo: number
  hi: number
  bins: number
  hists: Record<'ols' | 'tsls' | 'shortcut' | 'naive', Hist>
}
export function labHistograms(sim: LabSim, lo: number, hi: number, bins = 40): LabHist {
  return { lo, hi, bins, hists: { ols: histogram(sim.ols, lo, hi, bins), tsls: histogram(sim.tsls, lo, hi, bins), shortcut: histogram(sim.shortcut, lo, hi, bins), naive: histogram(sim.naive, lo, hi, bins) } }
}

/** Normal density with mean m and sd s. */
export const normalPdf = (x: number, m: number, s: number): number => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI))

/* ───────── f12-4: Card's estimates ───────── */

export const F124_ROWS = [
  { key: 'ols', label: 'OLS', est: 0.05209, se: 0.00287 },
  { key: 'manual', label: '2SLS, manual SE (wrong)', est: 0.18806, se: 0.02067 },
  { key: 'correct', label: '2SLS, SYSLIN SE (correct)', est: 0.188063, se: 0.026291 },
] as const

/* ───────── f12-5: comparing two elasticities ───────── */

export const F125 = {
  theta: [-2, -1.25] as [number, number],
  V: [[0.16, 0.072], [0.072, 0.09]] as [[number, number], [number, number]],
  V0: [[0.16, 0], [0, 0.09]] as [[number, number], [number, number]],
  chi2: 3.8415,
}

/** Minimum of (θ − θ̂)' V⁻¹ (θ − θ̂) over the line e_W = e_A, and the point (t, t) where it is reached. */
export function lineTest(theta: [number, number], V: [[number, number], [number, number]]) {
  const det = V[0][0] * V[1][1] - V[0][1] * V[0][1]
  const inv = [[V[1][1] / det, -V[0][1] / det], [-V[0][1] / det, V[0][0] / det]]
  const one = [inv[0][0] + inv[0][1], inv[1][0] + inv[1][1]]
  const oneInvOne = one[0] + one[1]
  const oneInvTheta = one[0] * theta[0] + one[1] * theta[1]
  const q0 = theta[0] * (inv[0][0] * theta[0] + inv[0][1] * theta[1]) + theta[1] * (inv[1][0] * theta[0] + inv[1][1] * theta[1])
  const t = oneInvTheta / oneInvOne
  return { t, min: q0 - (oneInvTheta * oneInvTheta) / oneInvOne }
}
export const f125Ellipse = (V: [[number, number], [number, number]]) => ellipsePoints(F125.theta, V, F125.chi2, 160)
