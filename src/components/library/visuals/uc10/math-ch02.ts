/**
 * UC10 chapter 2 — pure mathematics for f2-2, f2-3 and i2-1: the two-stock SARS model
 *   IR = c f S I / N,  dS/dt = −IR,  dI/dt = +IR,
 * integrated by Euler or RK4, plus the closed form I(t) = N / (1 + ((N − I0)/I0) e^{−β t}).
 */

export type Method = 'euler' | 'rk4'

export interface SarsParams {
  c: number
  f: number
  N: number
  I0: number
  dt: number
  method: Method
  /** true: S(0) = N − I0; false: S(0) stays at the model default 349 (the tutorial's hard-coded value). */
  correct: boolean
  /** End time (days). */
  T?: number
}

export const SARS_DEFAULT_S0 = 349
export const SARS_T = 120
export const BLOWUP = 1e6

export const I21_DEFAULT: SarsParams = { c: 1.5, f: 0.1, N: 350, I0: 1, dt: 0.25, method: 'euler', correct: true }
export const DT_CHOICES = [0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10]

export interface SarsRun {
  t: number[]
  S: number[]
  I: number[]
  /** Infection rate c f S I / N at each stored time. */
  IR: number[]
  /** Index of the first stored sample past the blow-up limit (the run stops there); null when finite. */
  blowUpAt: number | null
  beta: number
  S0: number
}

/** Infection rate c f S I / N. */
export const infectionRate = (beta: number, S: number, I: number, N: number): number => (beta * S * I) / N

export function runSars(p: SarsParams): SarsRun {
  const T = p.T ?? SARS_T
  const beta = p.c * p.f
  const S0 = p.correct ? p.N - p.I0 : SARS_DEFAULT_S0
  const n = Math.round(T / p.dt)
  const t = [0]
  const S = [S0]
  const I = [p.I0]
  const IR = [infectionRate(beta, S0, p.I0, p.N)]
  let s = S0
  let i = p.I0
  let blowUpAt: number | null = null
  const rate = (ss: number, ii: number) => infectionRate(beta, ss, ii, p.N)
  for (let k = 1; k <= n; k++) {
    if (p.method === 'euler') {
      const r = rate(s, i)
      s -= r * p.dt
      i += r * p.dt
    } else {
      const k1 = rate(s, i)
      const k2 = rate(s - (k1 * p.dt) / 2, i + (k1 * p.dt) / 2)
      const k3 = rate(s - (k2 * p.dt) / 2, i + (k2 * p.dt) / 2)
      const k4 = rate(s - k3 * p.dt, i + k3 * p.dt)
      const inc = ((k1 + 2 * k2 + 2 * k3 + k4) / 6) * p.dt
      s -= inc
      i += inc
    }
    if (!Number.isFinite(s) || !Number.isFinite(i) || Math.abs(s) > BLOWUP || Math.abs(i) > BLOWUP) {
      blowUpAt = k
      break
    }
    t.push(k * p.dt)
    S.push(s)
    I.push(i)
    IR.push(rate(s, i))
  }
  return { t, S, I, IR, blowUpAt, beta, S0 }
}

/** Closed form I(t) = N / (1 + ((N − I0)/I0) e^{−β t}); needs 0 < I0 < N. */
export function closedForm(N: number, I0: number, beta: number, t: number): number {
  return N / (1 + ((N - I0) / I0) * Math.exp(-beta * t))
}

/** Half-way time ln((N − I0)/I0)/β; null when I0 = 0, I0 ≥ N or β ≤ 0. */
export function halfwayClosed(N: number, I0: number, beta: number): number | null {
  if (!(I0 > 0) || !(I0 < N) || !(beta > 0)) return null
  return Math.log((N - I0) / I0) / beta
}

/** First time the series y reaches `level` (linear interpolation between samples), or null. */
export function firstCrossing(t: number[], y: number[], level: number): number | null {
  if (y.length === 0) return null
  if (y[0] >= level) return t[0]
  for (let k = 1; k < y.length; k++) {
    if (y[k] >= level) {
      const f = (level - y[k - 1]) / (y[k] - y[k - 1])
      return t[k - 1] + f * (t[k] - t[k - 1])
    }
  }
  return null
}

export interface SarsReadouts {
  I120: number
  S120: number
  total: number
  conserved: boolean
  halfway: number | null
  peakIR: number
  peakDay: number
  closedHalf: number | null
  beta: number
  betaDt: number
  /** First stored time with S < 0 and its value. */
  negative: { t: number; S: number } | null
}

export function sarsReadouts(p: SarsParams, run: SarsRun): SarsReadouts {
  const last = run.t.length - 1
  let peakIR = -Infinity
  let peakDay = 0
  for (let k = 0; k <= last; k++) {
    if (run.IR[k] > peakIR) {
      peakIR = run.IR[k]
      peakDay = run.t[k]
    }
  }
  const total = run.S[last] + run.I[last]
  let negative: SarsReadouts['negative'] = null
  for (let k = 0; k <= last; k++) {
    if (run.S[k] < 0) {
      negative = { t: run.t[k], S: run.S[k] }
      break
    }
  }
  return {
    I120: run.I[last],
    S120: run.S[last],
    total,
    conserved: Math.abs(total - p.N) <= 0.001,
    halfway: firstCrossing(run.t, run.I, p.N / 2),
    peakIR,
    peakDay,
    closedHalf: halfwayClosed(p.N, p.I0, run.beta),
    beta: run.beta,
    betaDt: run.beta * p.dt,
    negative,
  }
}

/** The four time steps of f2-3 (Euler) plus the optional RK4 curve. */
export const F23_DTS = [0.25, 1, 5, 10]
export const F22_PARAMS: SarsParams = { c: 1.5, f: 0.1, N: 350, I0: 1, dt: 0.25, method: 'euler', correct: true }
