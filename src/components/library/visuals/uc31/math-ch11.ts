/**
 * UC31 chapter 11 — pure mathematics for f11-1 … f11-7, i11-1 and i11-2 (log amplifier, rectifiers, comparators,
 * Schmitt trigger, relaxation oscillator, 555 astable and the voltage-controlled sawtooth).
 * Parity: verification/ch11_verify.py and the spec numbers (see __tests__/uc31-ch10-12-math.test.ts).
 */

/* ───────────────────────── f11-1: log amplifier ───────────────────────── */

export const LOG_R = 1500
export const LOG_VT = 0.026
export const LOG_IS1 = 5e-14
export const LOG_IS2 = 1e-13

/** v_out = −V_T ln(v_in / (R I_S)). */
export const logAmp = (vin: number, is: number, r = LOG_R, vt = LOG_VT): number => -vt * Math.log(vin / (r * is))
export const LOG_SLOPE_PER_DECADE = LOG_VT * Math.LN10
export const LOG_SHIFT = LOG_VT * Math.LN2

/* ───────────────────────── f11-2: rectifiers ───────────────────────── */

export const RECT_F = 60
export const RECT_VP = 2.5
export const RECT_DROP = 0.6
export const rectInput = (t: number): number => RECT_VP * Math.sin(2 * Math.PI * RECT_F * t)
export const plainRectifier = (t: number): number => Math.max(0, rectInput(t) - RECT_DROP)
export const precisionRectifier = (t: number): number => Math.max(0, rectInput(t))
/** Time after a zero crossing at which the plain rectifier starts to conduct, seconds (0.643 ms). */
export const deadTime = (): number => Math.asin(RECT_DROP / RECT_VP) / (2 * Math.PI * RECT_F)
export const deadAngleDeg = (): number => (Math.asin(RECT_DROP / RECT_VP) * 180) / Math.PI

/* ───────────────────────── f11-3, i11-1: comparator and Schmitt trigger ───────────────────────── */

export const V_SAT = 13
export const SCH_R2 = 10e3
/** Feedback fraction beta = R2 / (R1 + R2), resistors in ohms. */
export const schmittBeta = (r1: number, r2 = SCH_R2): number => r2 / (r1 + r2)
export const schmittThreshold = (r1: number, r2 = SCH_R2, vsat = V_SAT): number => schmittBeta(r1, r2) * vsat
/** Comparator reference of f11-3(a): divider R2 / (R1 + R2) from +15 V. */
export const comparatorRef = (r1 = 20e3, r2 = 10e3, vcc = 15): number => (vcc * r2) / (r1 + r2)

export interface NoiseState {
  /** signal amplitude, V */
  a: number
  /** noise amplitude, V */
  b: number
  /** kΩ */
  r1k: number
}
export const NOISE_DEFAULT: NoiseState = { a: 8, b: 2, r1k: 20 }
export const NOISE_N = 20000

/** v(t) = A sin(2π t) + B (0.6 sin(2π 53 t) + 0.4 sin(2π 131 t + 1)). */
export const noisySignal = (t: number, a: number, b: number): number =>
  a * Math.sin(2 * Math.PI * t) + b * (0.6 * Math.sin(2 * Math.PI * 53 * t) + 0.4 * Math.sin(2 * Math.PI * 131 * t + 1))

export interface NoiseResult {
  t: number[]
  v: number[]
  /** +1 / −1 levels (output normalised to the saturation voltage) */
  comparator: number[]
  schmitt: number[]
  beta: number
  threshold: number
  width: number
  compTransitions: number
  schTransitions: number
}

export function countChanges(x: number[]): number {
  let n = 0
  for (let k = 1; k < x.length; k++) if (x[k] !== x[k - 1]) n++
  return n
}

export function noiseSimulate(s: NoiseState, n = NOISE_N): NoiseResult {
  const beta = schmittBeta(s.r1k * 1e3)
  const th = beta * V_SAT
  const t: number[] = []
  const v: number[] = []
  const comparator: number[] = []
  const schmitt: number[] = []
  let out = 1
  for (let k = 0; k < n; k++) {
    const tk = k / n
    const vk = noisySignal(tk, s.a, s.b)
    if (out > 0 && vk > th) out = -1
    else if (out < 0 && vk < -th) out = 1
    t.push(tk)
    v.push(vk)
    comparator.push(vk > 0 ? 1 : -1)
    schmitt.push(out)
  }
  return { t, v, comparator, schmitt, beta, threshold: th, width: 2 * th, compTransitions: countChanges(comparator), schTransitions: countChanges(schmitt) }
}

/* ───────────────────────── f11-4: relaxation oscillator ───────────────────────── */

export const RELAX = { beta: 1 / 3, vsat: 13, r3: 7500, c: 1e-7 } as const
export const relaxTau = (r3 = RELAX.r3, c = RELAX.c): number => r3 * c
/** Half period: time to travel from −β V_sat to +β V_sat while heading to ±V_sat. */
export const relaxHalf = (beta = RELAX.beta, tau = relaxTau()): number => tau * Math.log((1 + beta) / (1 - beta))

/** Capacitor voltage and output level at time t (seconds), starting at −β V_sat with the output high. */
export function relaxState(t: number, beta = RELAX.beta, vsat = RELAX.vsat, tau = relaxTau()): { vc: number; out: number } {
  const t1 = relaxHalf(beta, tau)
  const k = Math.floor(t / t1)
  const local = t - k * t1
  const th = beta * vsat
  const high = k % 2 === 0
  const target = high ? vsat : -vsat
  const start = high ? -th : th
  return { vc: target + (start - target) * Math.exp(-local / tau), out: target }
}

/* ───────────────────────── f11-5, i11-2: the 555 astable ───────────────────────── */

export interface Astable {
  /** Ω */
  ra: number
  /** Ω */
  rb: number
  /** F */
  c: number
  vcc: number
  diode: boolean
}
export const ASTABLE_DEFAULT: Astable = { ra: 5100, rb: 4700, c: 1e-8, vcc: 15, diode: false }
export const ASTABLE_F_MAX = 1e6

export interface AstableResult {
  tH: number
  tL: number
  t: number
  f: number
  duty: number
  vLow: number
  vHigh: number
  beyondRange: boolean
}

export function astableResult(p: Astable): AstableResult {
  const tH = Math.LN2 * (p.diode ? p.ra : p.ra + p.rb) * p.c
  const tL = Math.LN2 * p.rb * p.c
  const t = tH + tL
  const f = 1 / t
  return { tH, tL, t, f, duty: tH / t, vLow: p.vcc / 3, vHigh: (2 * p.vcc) / 3, beyondRange: f > ASTABLE_F_MAX }
}

/** Capacitor voltage and output at time t (s) after the capacitor first sits at V_low, charging. */
export function astableState(t: number, p: Astable): { vc: number; out: number } {
  const r = astableResult(p)
  const local = t - Math.floor(t / r.t) * r.t
  const vl = r.vLow
  const vh = r.vHigh
  if (local < r.tH) {
    const tauC = (p.diode ? p.ra : p.ra + p.rb) * p.c
    return { vc: p.vcc - (p.vcc - vl) * Math.exp(-local / tauC), out: p.vcc }
  }
  return { vc: vh * Math.exp(-(local - r.tH) / (p.rb * p.c)), out: 0 }
}

/** The f11-5 example (V_CC = 15 V: taps at 5 V and 10 V). */
export const F115: Astable = { ra: 5100, rb: 4700, c: 1e-8, vcc: 15, diode: false }

/** Power-up from v_C = 0: time to reach V_low and V_high while charging through R_A + R_B (s). */
export function astablePowerUp(p: Astable): { t5: number; t10: number } {
  const tau = (p.ra + p.rb) * p.c
  return { t5: tau * Math.log(p.vcc / (p.vcc - p.vcc / 3)), t10: tau * Math.log(p.vcc / (p.vcc - (2 * p.vcc) / 3)) }
}

/** Capacitor voltage and output from power-up (v_C = 0, output high), then the repeating cycle. */
export function astableFromPowerUp(t: number, p: Astable): { vc: number; out: number } {
  const tau = (p.ra + p.rb) * p.c
  const { t10 } = astablePowerUp(p)
  if (t < t10) return { vc: p.vcc * (1 - Math.exp(-t / tau)), out: p.vcc }
  return astableState(t - t10 + astableResult(p).tH, p)
}

/* ───────────────────────── f11-6, f11-7: voltage-controlled sawtooth ───────────────────────── */

/** I is the charging current that makes the period exactly 100 µs: 5 nC / (100 µs − R_d C ln 2) = 50.349 µA (quoted as 50.35 µA). */
export const SAW = { vcc: 15, c: 1e-9, i: 5e-9 / (100e-6 - 1000 * 1e-9 * Math.LN2), rd: 1000, dv: 5 } as const
export const sawRampTime = (i = SAW.i, c = SAW.c, dv = SAW.dv): number => (c * dv) / i
export const sawResetTime = (rd = SAW.rd, c = SAW.c): number => rd * c * Math.LN2
export const sawPeriod = (): number => sawRampTime() + sawResetTime()

/** Capacitor voltage of the sawtooth at time t (s): linear ramp 5 → 10 V, then the exponential reset 10 → 5 V. */
export function sawVoltage(t: number): number {
  const tr = sawRampTime()
  const ts = sawResetTime()
  const T = tr + ts
  const local = t - Math.floor(t / T) * T
  if (local < tr) return 5 + (SAW.i / SAW.c) * local
  return 10 * Math.exp(-(local - tr) / (SAW.rd * SAW.c))
}

/** Frequency of the voltage-controlled sawtooth (Hz); 0 at and above V_IN = 15 V (no emitter current). */
export function vcoFrequency(vin: number): number {
  if (vin >= 15) return 0
  const ic = ((100 / 101) * (15 - vin)) / 300e3
  return 1 / ((SAW.c * SAW.dv) / ic + SAW.rd * SAW.c * Math.LN2)
}
/** V_IN at which the model reaches frequency f (Hz): inverse of vcoFrequency. */
export function vcoVinFor(f: number): number {
  const ic = (SAW.c * SAW.dv) / (1 / f - SAW.rd * SAW.c * Math.LN2)
  return 15 - (ic * 300e3 * 101) / 100
}
