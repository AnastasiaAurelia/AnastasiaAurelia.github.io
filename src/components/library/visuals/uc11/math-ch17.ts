/**
 * UC11 chapter 17 — pure mathematics for f17-1 … f17-5, i17-1 and i17-2 (Brownian motion with drift on a grid,
 * geometric Brownian motion, the average log return, Poisson and compound Poisson paths by three methods, the
 * Poisson-mixture return density). No React; unit-tested in uc11-ch17-math.test.ts.
 * Simulations use the library's seeded mulberry32 / Box–Muller streams: the published figures are reproducible, the
 * chapter's Python used numpy so individual paths differ, but every stated check holds.
 */
import { normCdf, normPdf } from '../uc02/math-ch10'
import { mulberry32, normalStream } from '../uc02/math-ch07'

export { normCdf, normPdf }

/* ───────────── Brownian motion with drift on the grid (f17-1, f17-2, f17-3, i17-1) ───────────── */

export interface BmInputs {
  mu: number
  sigma: number
  T: number
  s: number
  P: number
  seed: number
}

export const I171_DEFAULT: BmInputs = { mu: 0.3, sigma: 0.4, T: 4, s: 252, P: 5, seed: 1 }
export const I171_BUDGET = 2e5

/** Number of grid increments m = round(T·s) (at least 1) and Δt = T/m. */
export function gridOf(T: number, s: number): { m: number; dt: number } {
  const m = Math.max(1, Math.round(T * s))
  return { m, dt: T / m }
}

export const bmWithinBudget = (T: number, s: number, P: number): boolean => gridOf(T, s).m * P <= I171_BUDGET

export interface BmSim {
  inputs: BmInputs
  m: number
  dt: number
  /** Grid times t_i = iΔt, i = 0 … m. */
  t: Float64Array
  /** W^{(j)}(t_i) for each path j; every path starts at 0. */
  paths: Float64Array[]
}

/** Path j uses its own stream so the first P paths never depend on P (f17-1's five paths are the first five of f17-2). */
export function simulateBm(inp: BmInputs): BmSim {
  const { mu, sigma, T, s, P, seed } = inp
  const { m, dt } = gridOf(T, s)
  const t = new Float64Array(m + 1)
  for (let i = 0; i <= m; i++) t[i] = i * dt
  const drift = mu * dt
  const sd = sigma * Math.sqrt(dt)
  const paths: Float64Array[] = []
  for (let j = 0; j < P; j++) {
    const z = normalStream(m, seed * 7919 + j * 104729 + 17)
    const w = new Float64Array(m + 1)
    for (let i = 1; i <= m; i++) w[i] = w[i - 1] + drift + sd * z[i - 1]
    paths.push(w)
  }
  return { inputs: inp, m, dt, t, paths }
}

export const bandLo = (mu: number, sigma: number, t: number): number => mu * t - 2 * sigma * Math.sqrt(t)
export const bandHi = (mu: number, sigma: number, t: number): number => mu * t + 2 * sigma * Math.sqrt(t)
/** Minimum of the lower band μt − 2σ√t over t > 0 (μ > 0): at t = (σ/μ)², value −σ²/μ. */
export const lowerBandMin = (mu: number, sigma: number): { t: number; value: number } | null => (mu > 0 ? { t: (sigma / mu) ** 2, value: -(sigma * sigma) / mu } : null)

/** Lognormal curves of the GBM view. */
export const gbmMedian = (mu: number, t: number): number => Math.exp(mu * t)
export const gbmMean = (mu: number, sigma: number, t: number): number => Math.exp(mu * t + (sigma * sigma * t) / 2)

/** P(|W(T) − μT| > 2σ√T) = 1 − (2Φ(2) − 1). */
export const THEORY_OUTSIDE = 1 - (2 * normCdf(2) - 1)

export interface BmReadouts {
  dt: number
  incMean: number
  incSd: number
  band: [number, number]
  outsideSim: number
  meanW: number
  se: number
  theoryMean: number
  median: number
  gbmMean: number
  pAboveMean: number
  rBand: [number, number]
  pRNeg: number
  yearsFor005: number
}

export function bmReadouts(sim: BmSim): BmReadouts {
  const { mu, sigma, T, P } = sim.inputs
  const lo = bandLo(mu, sigma, T)
  const hi = bandHi(mu, sigma, T)
  let out = 0
  let sum = 0
  for (const w of sim.paths) {
    const end = w[sim.m]
    sum += end
    if (end < lo || end > hi) out++
  }
  return {
    dt: sim.dt,
    incMean: mu * sim.dt,
    incSd: sigma * Math.sqrt(sim.dt),
    band: [lo, hi],
    outsideSim: P > 0 ? out / P : 0,
    meanW: P > 0 ? sum / P : 0,
    se: (sigma * Math.sqrt(T)) / Math.sqrt(P),
    theoryMean: mu * T,
    median: Math.exp(mu * T),
    gbmMean: gbmMean(mu, sigma, T),
    pAboveMean: 1 - normCdf((sigma * Math.sqrt(T)) / 2),
    rBand: [mu - (2 * sigma) / Math.sqrt(T), mu + (2 * sigma) / Math.sqrt(T)],
    pRNeg: normCdf((-mu * Math.sqrt(T)) / sigma),
    yearsFor005: ((2 * sigma) / 0.05) ** 2,
  }
}

/** Largest value over a set of paths mapped by f (f gets the path value and the grid time). */
export function extent(paths: Float64Array[], t: Float64Array, f: (w: number, t: number) => number, skipFirst = false): [number, number] {
  let lo = Infinity
  let hi = -Infinity
  for (const w of paths) {
    for (let i = skipFirst ? 1 : 0; i < w.length; i++) {
      const v = f(w[i], t[i])
      if (v < lo) lo = v
      if (v > hi) hi = v
    }
  }
  return [lo, hi]
}

/** Static figure setup (spec): T = 4, μ = 0.30, σ = 0.40, 252 increments per year. */
export const F17 = { mu: 0.3, sigma: 0.4, T: 4, s: 252, seed: 1719 }
export const f171Sim = (P: number): BmSim => simulateBm({ mu: F17.mu, sigma: F17.sigma, T: F17.T, s: F17.s, P, seed: F17.seed })

/** First time the funnel μ ± 2σ/√t crosses the frame ±c (c > μ): upper = (2σ/(c − μ))², lower = (2σ/(c + μ))². */
export const funnelEntry = (mu: number, sigma: number, c: number): { upper: number; lower: number } => ({ upper: ((2 * sigma) / (c - mu)) ** 2, lower: ((2 * sigma) / (c + mu)) ** 2 })

/* ───────────── Poisson and compound Poisson (f17-4, i17-2) ───────────── */

/** Inverse-transform Poisson(θ) draw from one uniform u ∈ [0, 1). */
export function poissonInverse(theta: number, u: number): number {
  if (!(theta > 0)) return 0
  let p = Math.exp(-theta)
  let cdf = p
  let k = 0
  while (u > cdf) {
    k++
    p *= theta / k
    if (p === 0 && k > theta) break
    cdf += p
    if (k > 100000) break
  }
  return k
}

/** P(K ≥ 2) for K ~ Poisson(θ) = 1 − e^{−θ}(1 + θ). */
export const probTwoOrMore = (theta: number): number => 1 - Math.exp(-theta) * (1 + theta)

export type PMethod = 'grid' | 'bernoulli' | 'gaps'
export type PProcess = 'counting' | 'compensated' | 'compound'

export interface PInputs {
  lambda: number
  T: number
  m: number
  method: PMethod
  process: PProcess
  a: number
  b: number
  show: number
  R: number
  seed: number
}

export const I172_DEFAULT: PInputs = { lambda: 24, T: 1, m: 252, method: 'grid', process: 'counting', a: 0, b: 0.02, show: 5, R: 2000, seed: 17 }
export const I172_BUDGET = 2e7

/** Work estimate for the replications: m·R (grid methods) or λT·R (exponential gaps). */
export const poissonWork = (p: Pick<PInputs, 'lambda' | 'T' | 'm' | 'method' | 'R'>): number => (p.method === 'gaps' ? p.lambda * p.T * p.R : p.m * p.R)
export const poissonWithinBudget = (p: Pick<PInputs, 'lambda' | 'T' | 'm' | 'method' | 'R'>): boolean => poissonWork(p) <= I172_BUDGET

export const thetaOf = (p: Pick<PInputs, 'lambda' | 'T' | 'm'>): number => (p.lambda * p.T) / p.m

/** Method 2 cannot be simulated when θ = λΔt exceeds 1. */
export const bernoulliInvalid = (p: Pick<PInputs, 'lambda' | 'T' | 'm' | 'method'>): boolean => p.method === 'bernoulli' && thetaOf(p) > 1 + 1e-12

function gauss(rng: () => number): number {
  const a = Math.max(rng(), 1e-12)
  return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * rng())
}

export interface PEvent {
  /** Time of the event (grid time for Methods 1 and 2, exact for Method 3). */
  t: number
  /** Number of Poisson events at this time (K_i, or 1). */
  count: number
  /** Change of the process value caused by the events (K for counting, aK + b√K Z for compound). */
  jump: number
}

/** The events of one path, in time order. */
export function simulateEvents(p: PInputs, rng: () => number): PEvent[] {
  const ev: PEvent[] = []
  const compound = p.process === 'compound'
  if (p.method === 'gaps') {
    let s = 0
    for (;;) {
      s += -Math.log(Math.max(rng(), 1e-300)) / p.lambda
      if (s > p.T) break
      ev.push({ t: s, count: 1, jump: compound ? p.a + p.b * gauss(rng) : 1 })
    }
    return ev
  }
  const theta = thetaOf(p)
  const dt = p.T / p.m
  for (let i = 1; i <= p.m; i++) {
    const k = p.method === 'grid' ? poissonInverse(theta, rng()) : rng() < theta ? 1 : 0
    if (k > 0) ev.push({ t: i * dt, count: k, jump: compound ? p.a * k + p.b * Math.sqrt(k) * gauss(rng) : k })
  }
  return ev
}

/** Terminal value of one replication (N(T), N(T) − λT, or Y(T)); same streams as `simulateEvents` but without storing events. */
export function terminalValue(p: PInputs, rng: () => number): number {
  const compound = p.process === 'compound'
  let total = 0
  if (p.method === 'gaps') {
    let s = 0
    for (;;) {
      s += -Math.log(Math.max(rng(), 1e-300)) / p.lambda
      if (s > p.T) break
      total += compound ? p.a + p.b * gauss(rng) : 1
    }
  } else {
    const theta = thetaOf(p)
    for (let i = 1; i <= p.m; i++) {
      const k = p.method === 'grid' ? poissonInverse(theta, rng()) : rng() < theta ? 1 : 0
      if (k > 0) total += compound ? p.a * k + p.b * Math.sqrt(k) * gauss(rng) : k
    }
  }
  return p.process === 'compensated' ? total - p.lambda * p.T : total
}

/**
 * Polyline for a path: right-continuous steps for the counting and compound processes; for the compensated process
 * the straight decline −λt between events with a vertical rise at each event.
 */
export function pathPoints(events: PEvent[], p: Pick<PInputs, 'process' | 'lambda' | 'T'>): [number, number][] {
  const pts: [number, number][] = [[0, 0]]
  let v = 0
  if (p.process === 'compensated') {
    for (const e of events) {
      pts.push([e.t, v - p.lambda * e.t])
      v += e.jump
      pts.push([e.t, v - p.lambda * e.t])
    }
    pts.push([p.T, v - p.lambda * p.T])
    return pts
  }
  for (const e of events) {
    pts.push([e.t, v])
    v += e.jump
    pts.push([e.t, v])
  }
  pts.push([p.T, v])
  return pts
}

export interface PoissonTheory {
  theta: number
  pTwo: number
  expectedTwo: number
  meanN: number
  varN: number
  varBernoulli: number
  /** Theory mean and variance of the terminal value of the chosen process. */
  mean: number
  variance: number
  meanGapDays: number
}

export function poissonTheory(p: PInputs): PoissonTheory {
  const theta = thetaOf(p)
  const lt = p.lambda * p.T
  const pTwo = probTwoOrMore(theta)
  const mean = p.process === 'compound' ? lt * p.a : p.process === 'compensated' ? 0 : lt
  const variance = p.process === 'compound' ? lt * (p.a * p.a + p.b * p.b) : lt
  return { theta, pTwo, expectedTwo: p.m * pTwo, meanN: lt, varN: lt, varBernoulli: lt * (1 - theta), mean, variance, meanGapDays: 252 / p.lambda }
}

export interface PoissonSim {
  inputs: PInputs
  paths: { pts: [number, number][]; events: PEvent[] }[]
  terminal: Float64Array
  mean: number
  variance: number
}

export function simulatePoisson(p: PInputs): PoissonSim {
  const paths: PoissonSim['paths'] = []
  for (let j = 0; j < p.show; j++) {
    const events = simulateEvents(p, mulberry32(p.seed * 7919 + j * 104729 + 3))
    paths.push({ events, pts: pathPoints(events, p) })
  }
  const rng = mulberry32(p.seed * 15485863 + 1)
  const terminal = new Float64Array(p.R)
  let sum = 0
  for (let r = 0; r < p.R; r++) {
    const v = terminalValue(p, rng)
    terminal[r] = v
    sum += v
  }
  const mean = p.R > 0 ? sum / p.R : 0
  let ss = 0
  for (let r = 0; r < p.R; r++) ss += (terminal[r] - mean) ** 2
  return { inputs: p, paths, terminal, mean, variance: p.R > 1 ? ss / (p.R - 1) : 0 }
}

/** Poisson pmf (log space, no overflow). */
export function poissonPmf(k: number, mean: number): number {
  if (k < 0 || !Number.isInteger(k)) return 0
  if (mean === 0) return k === 0 ? 1 : 0
  let lf = 0
  for (let j = 2; j <= k; j++) lf += Math.log(j)
  return Math.exp(-mean + k * Math.log(mean) - lf)
}

/** Histogram of integer-valued terminal counts over [lo, hi]: relative frequency per integer. */
export function countHistogram(terminal: ArrayLike<number>, lo: number, hi: number): number[] {
  const out = new Array<number>(hi - lo + 1).fill(0)
  for (let i = 0; i < terminal.length; i++) {
    const k = terminal[i] - lo
    if (k >= 0 && k <= hi - lo) out[k]++
  }
  return out.map((c) => c / Math.max(1, terminal.length))
}

/** Static f17-4 (Problem Set 5): λ = 24, T = 1, m = 252, five paths by Method 1; the seed is the first with a step of height ≥ 2. */
export const F174_PARAMS: PInputs = { lambda: 24, T: 1, m: 252, method: 'grid', process: 'counting', a: 0, b: 0.02, show: 5, R: 1, seed: 1 }

export function f174Data(): { seed: number; paths: { pts: [number, number][]; events: PEvent[] }[]; maxN: number } {
  for (let seed = 1; seed < 500; seed++) {
    const paths = Array.from({ length: 5 }, (_, j) => {
      const events = simulateEvents(F174_PARAMS, mulberry32(seed * 7919 + j * 104729 + 3))
      return { events, pts: pathPoints(events, F174_PARAMS) }
    })
    if (paths.some((p) => p.events.some((e) => e.count >= 2))) {
      return { seed, paths, maxN: Math.max(...paths.map((p) => p.pts[p.pts.length - 1][1])) }
    }
  }
  throw new Error('no seed with a double event found')
}

/** Per-step probabilities of Poisson(λΔt) for the caption: P(K=0), P(K=1), P(K≥2). */
export function stepProbabilities(theta: number): [number, number, number] {
  const p0 = Math.exp(-theta)
  const p1 = theta * p0
  return [p0, p1, 1 - p0 - p1]
}

/* ───────────── f17-5: Poisson jump diffusion versus the normal of equal variance ───────────── */

export const F175 = { sigma: 0.2, lambda: 25, jumpVar: 0.0004, dt: 1 / 252, kMax: 30, cut: 0.05 }

const mixtureVar = (k: number): number => F175.sigma ** 2 * F175.dt + k * F175.jumpVar
const normalDensity = (x: number, v: number): number => Math.exp(-(x * x) / (2 * v)) / Math.sqrt(2 * Math.PI * v)

/** Weights e^{−λΔt}(λΔt)^k/k! of the number of jumps in one day. */
export function mixtureWeights(): number[] {
  const th = F175.lambda * F175.dt
  const w: number[] = []
  let p = Math.exp(-th)
  for (let k = 0; k <= F175.kMax; k++) {
    w.push(p)
    p *= th / (k + 1)
  }
  return w
}
const W175 = mixtureWeights()

/** Variance of the daily jump-diffusion return (and of the matching normal): σ²Δt + λΔt·E[J²]. */
export const dailyVariance = (): number => F175.sigma ** 2 * F175.dt + F175.lambda * F175.dt * F175.jumpVar

export function mixtureDensity(x: number): number {
  let s = 0
  for (let k = 0; k <= F175.kMax; k++) s += W175[k] * normalDensity(x, mixtureVar(k))
  return s
}
export const normalSameVariance = (x: number): number => normalDensity(x, dailyVariance())

/** P(|X| > c) for the mixture and for the normal with the same variance. */
export function tailProbabilities(c: number): { mixture: number; normal: number } {
  let mix = 0
  for (let k = 0; k <= F175.kMax; k++) mix += W175[k] * 2 * (1 - normCdf(c / Math.sqrt(mixtureVar(k))))
  return { mixture: mix, normal: 2 * (1 - normCdf(c / Math.sqrt(dailyVariance()))) }
}

/** The positive x in (lo, hi) where the two densities cross (bisection on p − q, which changes sign once there). */
export function densityCrossing(lo = 0.03, hi = 0.05): number {
  let a = lo
  let b = hi
  const f = (x: number) => mixtureDensity(x) - normalSameVariance(x)
  for (let i = 0; i < 80; i++) {
    const mid = (a + b) / 2
    if (f(a) * f(mid) <= 0) b = mid
    else a = mid
  }
  return (a + b) / 2
}
