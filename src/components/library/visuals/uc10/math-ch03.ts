/**
 * UC10 chapter 3 — pure mathematics for f3-3 … f3-5, i3-1 and i3-2: the SI and SIR epidemic models
 *   IR = c f S I / N,  RR = I / D,  dS/dt = −IR,  dI/dt = IR − RR,  dR/dt = RR,
 * the (S, I) path, the final-size equation x = s0 exp(−R0 (1 − x)) and its repeated substitution.
 */

export const N_POP = 350

export interface SirParams {
  c: number
  f: number
  /** Duration of infectivity in days; Infinity = the SI model (no recovery). */
  D: number
  I0: number
  N?: number
  T: number
  dt: number
  method: 'euler' | 'rk4'
}

export interface SirRun {
  t: number[]
  S: number[]
  I: number[]
  R: number[]
  IR: number[]
  RR: number[]
}

export function runSir(p: SirParams): SirRun {
  const N = p.N ?? N_POP
  const beta = p.c * p.f
  const rec = Number.isFinite(p.D) && p.D > 0 ? 1 / p.D : 0
  const flows = (S: number, I: number): [number, number] => [(beta * S * I) / N, rec * I]
  let S = N - p.I0
  let I = p.I0
  let R = 0
  const n = Math.round(p.T / p.dt)
  const out: SirRun = { t: [0], S: [S], I: [I], R: [R], IR: [], RR: [] }
  const f0 = flows(S, I)
  out.IR.push(f0[0])
  out.RR.push(f0[1])
  for (let k = 1; k <= n; k++) {
    if (p.method === 'euler') {
      const [a, b] = flows(S, I)
      S -= a * p.dt
      I += (a - b) * p.dt
      R += b * p.dt
    } else {
      const d = (s: number, i: number): [number, number, number] => {
        const [a, b] = flows(s, i)
        return [-a, a - b, b]
      }
      const k1 = d(S, I)
      const k2 = d(S + (p.dt / 2) * k1[0], I + (p.dt / 2) * k1[1])
      const k3 = d(S + (p.dt / 2) * k2[0], I + (p.dt / 2) * k2[1])
      const k4 = d(S + p.dt * k3[0], I + p.dt * k3[1])
      S += (p.dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
      I += (p.dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
      R += (p.dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])
    }
    const [a, b] = flows(S, I)
    out.t.push(k * p.dt)
    out.S.push(S)
    out.I.push(I)
    out.R.push(R)
    out.IR.push(a)
    out.RR.push(b)
  }
  return out
}

/** Parameters of the SIR run of f3-3 (Euler, dt = 0.25, 200 days). */
export const F33_PARAMS: SirParams = { c: 1.5, f: 0.1, D: 14, I0: 1, T: 200, dt: 0.25, method: 'euler' }
export const F33_DAYS = [0, 20, 40, 60, 80, 100, 150, 200]

/** SI closed form I(t) = N / (1 + (N − I0)/I0 e^{−β t}). */
export const siInfected = (t: number, beta = 0.15, N = N_POP, I0 = 1): number => N / (1 + ((N - I0) / I0) * Math.exp(-beta * t))

export function peakOf(run: SirRun): { value: number; day: number } {
  let v = -Infinity
  let day = 0
  for (let k = 0; k < run.I.length; k++) {
    if (run.I[k] > v) {
      v = run.I[k]
      day = run.t[k]
    }
  }
  return { value: v, day }
}

/** Value of a stored series at an integer day (sample index day/dt). */
export const atDay = (run: SirRun, series: number[], day: number): number => series[Math.round(day / (run.t[1] - run.t[0]))]

/** Final-size map g(x) = s0 exp(−R0 (1 − x)). */
export const finalMap = (x: number, R0: number, s0: number): number => s0 * Math.exp(-R0 * (1 - x))

/** The root of x = s0 exp(−R0 (1 − x)) in (0, 1), by bisection (g(0) > 0 and g(1) = s0 − 1 < 0 when s0 < 1). */
export function finalFraction(R0: number, s0: number): number {
  let lo = 0
  let hi = 1
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2
    if (finalMap(mid, R0, s0) - mid > 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Peak of I along the (S, I) path, reached at S = N/R0: I0 + S0 − N/R0 + (N/R0) ln(N/(R0 S0)). */
export function peakInfected(R0: number, I0: number, N = N_POP): number {
  const S0 = N - I0
  return I0 + S0 - N / R0 + (N / R0) * Math.log(N / (R0 * S0))
}

/** I(S) = I0 + S0 − S + (N/R0) ln(S/S0). */
export const pathI = (S: number, R0: number, I0 = 1, N = N_POP): number => {
  const S0 = N - I0
  return I0 + S0 - S + (N / R0) * Math.log(S / S0)
}

/** f3-4 curves (D = 7, 14, 21 with β = 0.15). */
export const F34_DS = [7, 14, 21]
export const F34_R0 = (D: number) => 0.15 * D

export interface IterResult {
  /** x_0 = start, x_1 … x_n (the staircase values actually used). */
  xs: number[]
  /** Iterations used until two successive values differ by less than 1e-6, or null when not reached within `limit`. */
  used: number | null
}

export function iterate(R0: number, s0: number, start: number, limit: number): IterResult {
  const xs = [start]
  let used: number | null = null
  for (let k = 1; k <= 40; k++) {
    const next = finalMap(xs[k - 1], R0, s0)
    xs.push(next)
    if (used === null && Math.abs(next - xs[k - 1]) < 1e-6) used = k
  }
  // iterations *needed* (independent of the slider); the staircase shows only the first `limit`
  return { xs: xs.slice(0, limit + 1), used: used !== null && used <= limit ? used : null }
}

export interface I31Result {
  s0: number
  epidemic: boolean
  x: number
  never: number
  attack: number
  peak: number
}

export function i31(R0: number, I0: number): I31Result {
  const s0 = (N_POP - I0) / N_POP
  const epidemic = R0 * s0 > 1
  if (!epidemic) return { s0, epidemic, x: NaN, never: NaN, attack: I0 / N_POP, peak: I0 }
  const x = finalFraction(R0, s0)
  return { s0, epidemic, x, never: N_POP * x, attack: 1 - x, peak: peakInfected(R0, I0) }
}

export const I31_DEFAULT = { R0: 2.1, I0: 1, start: 0.5, count: 20 }

/** f3-5 right panel: attack rate for duration D with β = 0.15 and one seed; null at or below the threshold. */
export function attackRate(D: number, beta = 0.15, I0 = 1): number | null {
  if (!(D > 1 / beta)) return null
  return 1 - finalFraction(beta * D, (N_POP - I0) / N_POP)
}

/** Defaults of the i3-2 interactive. */
export interface I32State {
  c: number
  f: number
  D: number
  noRecovery: boolean
  I0: number
  horizon: number
}
export const I32_DEFAULT: I32State = { c: 1.5, f: 0.1, D: 14, noRecovery: false, I0: 1, horizon: 200 }

export interface I32Result {
  beta: number
  R0: number
  lambda: number
  state: 'normal' | 'noSeed' | 'subcritical'
  run: SirRun
  peak: { value: number; day: number }
  infected: number
  notInfected: number
  check: number
  /** Time-grid index ranges where dI/dt > 0 (rising) — used for the strip under the left plot. */
  rising: boolean[]
}

export function i32(s: I32State): I32Result {
  const beta = s.c * s.f
  const D = s.noRecovery ? Infinity : s.D
  const run = runSir({ c: s.c, f: s.f, D, I0: s.I0, T: s.horizon, dt: 0.05, method: 'rk4' })
  const R0 = beta * D
  const state: I32Result['state'] = s.I0 === 0 || beta === 0 ? 'noSeed' : !s.noRecovery && R0 <= 1 ? 'subcritical' : 'normal'
  const last = run.t.length - 1
  const rising = run.IR.map((a, k) => a - run.RR[k] > 1e-12)
  return {
    beta,
    R0,
    lambda: s.noRecovery ? beta : beta - 1 / s.D,
    state,
    run,
    peak: peakOf(run),
    infected: N_POP - run.S[last],
    notInfected: run.S[last],
    check: run.S[last] + run.I[last] + run.R[last],
    rising,
  }
}
