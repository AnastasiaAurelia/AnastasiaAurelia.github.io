/** UC31 chapter 2 — pure maths: first-order filters, RC-filtered square wave, probe step, parallel tank, AM and detector. */

const TWO_PI = 2 * Math.PI
const DEG = 180 / Math.PI

export type FilterKind = 'low' | 'high'

/** 20 log10 |A_v| at x = f / f_c. Low-pass 1/(1 + jx); high-pass jx/(1 + jx). */
export function firstOrderDb(x: number, kind: FilterKind): number {
  const m = kind === 'low' ? 1 / Math.sqrt(1 + x * x) : x / Math.sqrt(1 + x * x)
  return 20 * Math.log10(m)
}
export function firstOrderGain(x: number, kind: FilterKind): number {
  return kind === 'low' ? 1 / Math.sqrt(1 + x * x) : x / Math.sqrt(1 + x * x)
}
/** Phase in degrees: low-pass -atan x (0 to -90), high-pass 90 - atan x (+90 to 0). */
export function firstOrderPhase(x: number, kind: FilterKind): number {
  return kind === 'low' ? -Math.atan(x) * DEG : 90 - Math.atan(x) * DEG
}
/** Straight-line magnitude asymptote in dB. */
export function asymptoteDb(x: number, kind: FilterKind): number {
  const l = 20 * Math.log10(x)
  return kind === 'low' ? Math.min(0, -l) : Math.min(0, l)
}
/** Piecewise-linear phase: flat below x = 0.1, 45 degrees per decade to x = 10, flat above. */
export function phaseApprox(x: number, kind: FilterKind): number {
  const lx = Math.log10(x)
  const lp = lx <= -1 ? 0 : lx >= 1 ? -90 : -45 * (lx + 1)
  return kind === 'low' ? lp : 90 + lp
}
export const cornerFrequency = (r: number, c: number): number => 1 / (TWO_PI * r * c)
export const F21_POINTS = [0.1, 0.5, 1, 2, 10] as const

/* ─────────── RC low-pass driven by a +/-A square wave (steady state, exact) ─────────── */

export function squareInput(t: number, period: number, a = 1): number {
  const u = ((t % period) + period) % period
  return u < period / 2 ? a : -a
}

/** Steady-state output: v(t) = sA + (v0 - sA) exp(-t'/RC), v0 = -sA tanh(T / 4RC) at the start of each half-period. */
export function rcSquareSteady(t: number, rc: number, period: number, a = 1): number {
  const u = ((t % period) + period) % period
  const half = period / 2
  const s = u < half ? 1 : -1
  const dt = u < half ? u : u - half
  const v0 = -s * a * Math.tanh(period / (4 * rc))
  return s * a + (v0 - s * a) * Math.exp(-dt / rc)
}
export const rcSquarePeakToPeak = (rc: number, period: number, a = 1): number => 2 * a * Math.tanh(period / (4 * rc))
/** Ramp-formula (integrator) peak-to-peak: 2 A (T / 4RC) = A T / 2RC. */
export const rampPeakToPeak = (rc: number, period: number, a = 1): number => (a * period) / (2 * rc)

/* ─────────── probe divider step response ─────────── */

export const PROBE2 = { RS: 9e6, RIN: 1e6, C: 20e-12 } as const

export function probeStepParams(c1: number, rs = PROBE2.RS, rin = PROBE2.RIN, c = PROBE2.C): { v0: number; vinf: number; tau: number } {
  return { v0: c1 / (c1 + c), vinf: rin / (rs + rin), tau: ((rs * rin) / (rs + rin)) * (c1 + c) }
}
export const probeCompensation = (rs = PROBE2.RS, rin = PROBE2.RIN, c = PROBE2.C): number => (c * rin) / rs
/** Response to a 1 V step at t = 0 (0 before). */
export function probeStepV(t: number, c1: number): number {
  if (t < 0) return 0
  const { v0, vinf, tau } = probeStepParams(c1)
  return vinf + (v0 - vinf) * Math.exp(-t / tau)
}

/* ─────────── parallel tuned circuit ─────────── */

export const inductanceFor = (f0: number, c: number): number => 1 / ((TWO_PI * f0) ** 2 * c)
export const bandwidthOf = (reff: number, c: number): number => 1 / (TWO_PI * reff * c)
export const qOf = (reff: number, c: number, l: number): number => reff * Math.sqrt(c / l)
/** Universal resonance curve 1/sqrt(1 + Q^2 (f/f0 - f0/f)^2). */
export function tankResponse(f: number, f0: number, q: number): number {
  const d = f / f0 - f0 / f
  return 1 / Math.sqrt(1 + q * q * d * d)
}
/** Exact half-power frequencies for conductance g and capacitance c. */
export function halfPower(g: number, c: number, f0: number): { fL: number; fH: number } {
  const a = g / (2 * c)
  const w0 = TWO_PI * f0
  const root = Math.sqrt(a * a + w0 * w0)
  return { fL: (root - a) / TWO_PI, fH: (root + a) / TWO_PI }
}
/** Effective parallel resistance: Rseries || (a^2 RL) || Rpara; null entries are absent (open / infinite). */
export function effectiveR(rSeries: number, rLoad: number | null, a: number, rPara: number | null): number {
  let g = 1 / rSeries
  if (rLoad !== null) g += 1 / (a * a * rLoad)
  if (rPara !== null) g += 1 / rPara
  return 1 / g
}
/** Admittance parts normalised to G: B/G = Q (f/f0 - f0/f), |Y|/G = sqrt(1 + (B/G)^2). */
export function admittance(f: number, f0: number, q: number): { bOverG: number; yOverG: number } {
  const b = q * (f / f0 - f0 / f)
  return { bOverG: b, yOverG: Math.sqrt(1 + b * b) }
}
export const F24_CASES = [6154, 10000, 42920] as const

/* ─────────── cascaded tuned circuits ─────────── */

export const cascadeDb = (u: number, n: number): number => -10 * n * Math.log10(1 + u * u)
/** Offset u at which n identical stages are 3.01 dB down: sqrt(2^(1/n) - 1). */
export const cascadeCrossing = (n: number): number => Math.sqrt(2 ** (1 / n) - 1)

/* ─────────── AM and detector ─────────── */

export const amEnvelope = (t: number, m: number, fm: number): number => 1 + m * Math.cos(TWO_PI * fm * t)
export const amWave = (t: number, m: number, fm: number, fc: number): number => amEnvelope(t, m, fm) * Math.cos(TWO_PI * fc * t)
/** Ideal peak follower: jumps up to the input, otherwise decays with time constant rc. `v` is sampled at step dt. */
export function peakFollower(v: number[], dt: number, rc: number): number[] {
  const out = new Array<number>(v.length)
  const k = Math.exp(-dt / rc)
  let y = 0
  for (let i = 0; i < v.length; i++) {
    y = Math.max(v[i], y * k)
    out[i] = y
  }
  return out
}
/** Largest R_L C_F that still follows the envelope: sqrt(1 - m^2) / (m w_m); 0 at m = 1; Infinity at m = 0. */
export function detectorLimit(m: number, fm: number): number {
  if (m >= 1) return 0
  if (m <= 0) return Infinity
  return Math.sqrt(1 - m * m) / (m * TWO_PI * fm)
}
export const audioAttenuationDb = (f: number, rc: number): number => -10 * Math.log10(1 + (TWO_PI * f * rc) ** 2)
export const DETECTOR_CARRIER_HZ = 455e3
