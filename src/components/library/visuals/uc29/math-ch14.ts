/**
 * UC29 chapter 14 — pure mathematics for f14-1 … f14-5, i14-1 and i14-2 (diodes and rectifiers, the boost converter,
 * transmission lines, supply bounce and crosstalk). SI units unless stated.
 */

/* ───────────── diode models (f14-1) ───────────── */

export const IS = 1e-12
export const VT = 0.025
export const diodeExp = (v: number): number => IS * (Math.exp(v / VT) - 1)
/** Voltage at which the exponential law carries `i` amperes. */
export const diodeV = (i: number): number => VT * Math.log(i / IS + 1)
/** Factor by which the exponential current grows per 0.1 V (e^4 = 54.6). */
export const KNEE_FACTOR = Math.exp(0.1 / VT)

/* ───────────── half-wave rectifier (f14-2) ───────────── */

export interface HalfWave {
  /** θ₀ = asin(V_D/A), radians. */
  theta0: number
  /** Conduction angle π − 2θ₀, radians. */
  angle: number
  /** Fraction of the cycle in which the diode conducts. */
  fraction: number
  peak: number
  /** Average of v_O over a cycle. */
  mean: number
}

export function halfWave(A: number, Vd: number): HalfWave {
  const theta0 = Math.asin(Vd / A)
  const angle = Math.PI - 2 * theta0
  const mean = (2 * A * Math.cos(theta0) - Vd * angle) / (2 * Math.PI)
  return { theta0, angle, fraction: angle / (2 * Math.PI), peak: A - Vd, mean }
}

/* ───────────── smoothing capacitor (i14-1) ───────────── */

export interface RectParams {
  A: number
  Vd: number
  f: number
  R: number
  C: number
}

export interface Rect {
  /** False when A ≤ V_D: the diode never conducts. */
  conducts: boolean
  T: number
  w: number
  RC: number
  Vp: number
  /** Turn-off time in (0, T/4). */
  tOff: number
  /** Time in (T/2, T) at which the source overtakes the decay. */
  t1: number
  vOff: number
  /** Exact ripple. */
  ripple: number
  /** Formula ripple V_p/(f R C). */
  rippleFormula: number
  vMin: number
  /** Conduction angle, radians. */
  angle: number
  /** 2π/angle: mean diode current during conduction over the average load current. */
  ratio: number
  /** RC < 3T: the formula is invalid. */
  formulaInvalid: boolean
}

function bisect(g: (t: number) => number, lo: number, hi: number): number {
  let a = lo
  let b = hi
  const sa = Math.sign(g(a))
  for (let k = 0; k < 200; k++) {
    const m = 0.5 * (a + b)
    if (Math.sign(g(m)) === sa) a = m
    else b = m
    if (b - a < 1e-15 * Math.max(1, hi)) break
  }
  return 0.5 * (a + b)
}

export function rectifier({ A, Vd, f, R, C }: RectParams): Rect {
  const T = 1 / f
  const w = 2 * Math.PI * f
  const RC = R * C
  const Vp = A - Vd
  const base = { T, w, RC, Vp, rippleFormula: Vp / (f * RC), formulaInvalid: RC < 3 * T }
  if (!(A > Vd)) return { ...base, conducts: false, tOff: NaN, t1: NaN, vOff: NaN, ripple: NaN, vMin: NaN, angle: NaN, ratio: NaN }
  const tOff = bisect((t) => A * w * Math.sin(w * t) - (A * Math.cos(w * t) - Vd) / RC, 0, T / 4)
  const vOff = A * Math.cos(w * tOff) - Vd
  const t1 = bisect((t) => A * Math.cos(w * t) - Vd - vOff * Math.exp(-(t - tOff) / RC), T / 2, T)
  const vMin = A * Math.cos(w * t1) - Vd
  const angle = w * (T - t1) + w * tOff
  return { ...base, conducts: true, tOff, t1, vOff, ripple: Vp - vMin, vMin, angle, ratio: (2 * Math.PI) / angle }
}

/** Steady-state output voltage at time t (any t ≥ 0). */
export function rectOut(r: Rect, p: RectParams, t: number): number {
  const s = ((t % r.T) + r.T) % r.T
  if (s <= r.tOff || s >= r.t1) return p.A * Math.cos(r.w * s) - p.Vd
  return r.vOff * Math.exp(-(s - r.tOff) / r.RC)
}

/** Conduction intervals [start, end] (seconds) that overlap [0, 2T], clipped to the window. */
export function conductionIntervals(r: Rect): [number, number][] {
  if (!r.conducts) return []
  const out: [number, number][] = []
  for (let k = -1; k <= 1; k++) {
    // interval k runs from t1 of cycle k to tOff of cycle k + 1
    const a = r.t1 + k * r.T
    const b = r.T + r.tOff + k * r.T
    const lo = Math.max(0, a)
    const hi = Math.min(2 * r.T, b)
    if (hi > lo) out.push([lo, hi])
  }
  return out
}

/** Average load current in volts/ohm: the exact mean of v_O over a cycle divided by R, via numerical integration. */
export function meanOut(r: Rect, p: RectParams, n = 2000): number {
  let s = 0
  for (let k = 0; k < n; k++) s += rectOut(r, p, ((k + 0.5) / n) * r.T)
  return s / n
}

/**
 * Diode current in units of the average load current: raised-cosine pulses of width equal to each conduction
 * interval, equal area I_avg·T, so the peak is 2T/width. Defined for the full (unclipped) interval of each pulse.
 */
export function pulseCurrent(r: Rect, t: number): number {
  if (!r.conducts) return 0
  const s = ((t % r.T) + r.T) % r.T
  const width = (r.T - r.t1) + r.tOff
  // position within the conduction interval that started at t1 and ends at T + tOff
  let u: number
  if (s >= r.t1) u = s - r.t1
  else if (s <= r.tOff) u = s + (r.T - r.t1)
  else return 0
  return ((2 * r.T) / width) * 0.5 * (1 - Math.cos((2 * Math.PI * u) / width))
}

/* ───────────── boost converter (f14-3) ───────────── */

export const BOOST = { VI: 5, L: 0.1, C: 0.47e-6, T: 1e-4, TP: 1e-3 }

export interface BoostCycle {
  /** Output voltage at the start of the cycle. */
  v0: number
  /** u₀ = v₀ − V_I. */
  u0: number
  /** Inductor current at the end of state I (A). */
  iT: number
  /** Duration of state II. */
  tII: number
  /** Output voltage at the end of state II (stays flat in state III). */
  v1: number
}

export const boostW0 = (L = BOOST.L, C = BOOST.C): number => 1 / Math.sqrt(L * C)

/** The cycles k = 1 … n starting from v_O = V_I. */
export function boostCycles(n: number, b = BOOST): BoostCycle[] {
  const w0 = boostW0(b.L, b.C)
  const iT = (b.VI * b.T) / b.L
  const out: BoostCycle[] = []
  let v = b.VI
  for (let k = 0; k < n; k++) {
    const u0 = v - b.VI
    const phi = Math.atan2(b.C * w0 * u0, iT)
    const tII = (Math.PI / 2 - phi) / w0
    const v1 = b.VI + Math.hypot(u0, b.VI * w0 * b.T)
    out.push({ v0: v, u0, iT, tII, v1 })
    v = v1
  }
  return out
}

/** Energy-only estimate V_I ω₀ T √n of the lecture (differs from the exact value by exactly V_I). */
export const boostEstimate = (n: number, b = BOOST): number => b.VI * boostW0(b.L, b.C) * b.T * Math.sqrt(n)

/** Inductor current (A) and output voltage (V) at time t, over consecutive cycles of period TP. */
export function boostAt(cycles: BoostCycle[], t: number, b = BOOST): { i: number; v: number; state: 'I' | 'II' | 'III' } {
  const k = Math.min(cycles.length - 1, Math.floor(t / b.TP + 1e-12))
  const c = cycles[k]
  const s = t - k * b.TP
  const w0 = boostW0(b.L, b.C)
  if (s <= b.T) return { i: (b.VI * s) / b.L, v: c.v0, state: 'I' }
  const sp = s - b.T
  if (sp <= c.tII) {
    const i = c.iT * Math.cos(w0 * sp) - b.C * w0 * c.u0 * Math.sin(w0 * sp)
    const u = c.u0 * Math.cos(w0 * sp) + (c.iT / (b.C * w0)) * Math.sin(w0 * sp)
    return { i: Math.max(0, i), v: b.VI + u, state: 'II' }
  }
  return { i: 0, v: c.v1, state: 'III' }
}

/* ───────────── transmission line (i14-2) ───────────── */

export const gamma = (R: number, Z0: number): number => (R - Z0) / (R + Z0)

export interface LineParams {
  V: number
  RS: number
  Z0: number
  /** Load resistance; Infinity = open, 0 = short. */
  RL: number
}

export interface Line {
  a0: number
  gS: number
  gL: number
  /** |Γ_S Γ_L| ≥ 1: lossless bouncing. */
  lossless: boolean
  /** Far-end voltage after arrival k = 0, 1, … (held from (2k+1)T). */
  far: number[]
  /** Input-node voltage from time 2kT, k = 0, 1, … */
  inn: number[]
  dc: number
  /** Largest far-end overshoot above V (fraction of V), over the plotted arrivals. */
  overshoot: number
}

export const LINE_N = 6

export function line({ V, RS, Z0, RL }: LineParams, n = LINE_N): Line {
  const a0 = (V * Z0) / (RS + Z0)
  const gS = gamma(RS, Z0)
  const gL = Number.isFinite(RL) ? gamma(RL, Z0) : 1
  const q = gS * gL
  const far: number[] = []
  const inn: number[] = []
  let sum = 0
  for (let k = 0; k < n; k++) {
    sum += a0 * q ** k * (1 + gL)
    far.push(sum)
  }
  let v = a0
  inn.push(v)
  for (let k = 1; k < n; k++) {
    v += (1 + gS) * a0 * gL * q ** (k - 1)
    inn.push(v)
  }
  const dc = Number.isFinite(RL) ? (V * RL) / (RS + RL) : V
  const over = Math.max(0, ...far.map((x) => x - V)) / V
  return { a0, gS, gL, lossless: Math.abs(q) >= 1 - 1e-12, far, inn, dc, overshoot: over }
}

/** Step-function points for the far end (arrivals at T, 3T, …) over t/T in [0, tmax]. */
export function farSteps(far: number[], tmax: number): [number, number][] {
  const pts: [number, number][] = [[0, 0]]
  let prev = 0
  far.forEach((v, k) => {
    const t = 2 * k + 1
    if (t > tmax) return
    pts.push([t, prev], [t, v])
    prev = v
  })
  pts.push([tmax, prev])
  return pts
}

/** Step-function points for the input node (changes at 0, 2T, 4T, …). */
export function inSteps(inn: number[], tmax: number): [number, number][] {
  const pts: [number, number][] = [[0, 0], [0, inn[0]]]
  let prev = inn[0]
  inn.forEach((v, k) => {
    if (k === 0) return
    const t = 2 * k
    if (t > tmax) return
    pts.push([t, prev], [t, v])
    prev = v
  })
  pts.push([tmax, prev])
  return pts
}

/* ───────────── supply bounce (f14-4) ───────────── */

export interface Bounce {
  L: number
  /** Edge duration, seconds. */
  tr: number
  /** Current step, A. */
  dI: number
}

/** Load current (A) of the 100 mA pulse with rising edge starting at 20 ns and falling edge at 60 ns, edge time tr. */
export function pulseI(t: number, tr: number, dI = 0.1): number {
  const t1 = 20e-9
  const t2 = 60e-9
  if (t <= t1) return 0
  if (t < t1 + tr) return (dI * (t - t1)) / tr
  if (t <= t2) return dI
  if (t < t2 + tr) return dI * (1 - (t - t2) / tr)
  return 0
}

/** Lead voltage L di/dt (V) at time t. */
export function leadV(t: number, { L, tr, dI }: Bounce): number {
  const t1 = 20e-9
  const t2 = 60e-9
  if (t > t1 && t < t1 + tr) return (L * dI) / tr
  if (t > t2 && t < t2 + tr) return (-L * dI) / tr
  return 0
}

/* ───────────── crosstalk (f14-5) ───────────── */

export const XT = { V: 5, tau: 1e-9 }

/** Peak victim voltage (V τ/t_r)(1 − e^(−t_r/τ)). */
export const crosstalkPeak = (tr: number, V = XT.V, tau = XT.tau): number => (V * tau / tr) * (1 - Math.exp(-tr / tau))
/** Slow-edge approximation V τ/t_r. */
export const crosstalkSlow = (tr: number, V = XT.V, tau = XT.tau): number => (V * tau) / tr
