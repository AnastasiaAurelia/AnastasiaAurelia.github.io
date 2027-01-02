/** UC31 chapter 9 — pure maths: lossy integrator, practical differentiator, harmonic spectra, cascaded filters, current source. */

const TWO_PI = 2 * Math.PI
const DEG = 180 / Math.PI
const db = (x: number): number => 20 * Math.log10(x)

/* ─────────────────────────── f9-2 / i9-1: lossy integrator and practical differentiator ─────────────────────────── */

export const LOSSY = { rin: 330, rf: 3300, c: 100e-9 }
export const DIFF = { rin: 1000, rf: 12000, c: 10e-9 }

export const fHI = (rf: number, c: number): number => 1 / (TWO_PI * rf * c)
export const fLO = (rin: number, c: number): number => 1 / (TWO_PI * rin * c)

/** |H| of the lossy integrator, (R_f/R_in)/sqrt(1 + k²), k = f/f_HI. */
export const lossyMag = (f: number, rin: number, rf: number, c: number): number => rf / rin / Math.sqrt(1 + (f / fHI(rf, c)) ** 2)
/** Phase lag in degrees (inversion ignored): atan k, 0 to 90. */
export const lossyLag = (f: number, rf: number, c: number): number => Math.atan(f / fHI(rf, c)) * DEG
/** Straight-line asymptote: flat at the DC gain to f_HI, then -20 dB/decade. */
export const lossyAsyDb = (f: number, rin: number, rf: number, c: number): number => db(rf / rin) - 20 * Math.log10(Math.max(1, f / fHI(rf, c)))
/** Ideal integrator magnitude 1/(2π f R_in C). */
export const idealIntegratorMag = (f: number, rin: number, c: number): number => 1 / (TWO_PI * f * rin * c)
/** Magnitude error (percent) of the lossy integrator against the ideal one: 100 (k/sqrt(1+k²) − 1). */
export const integratorErrorPct = (k: number): number => 100 * (k / Math.sqrt(1 + k * k) - 1)

/** |H| of the practical differentiator, (R_f/R_in) x/sqrt(1+x²), x = f/f_LO. */
export const diffMag = (f: number, rin: number, rf: number, c: number): number => {
  const x = f / fLO(rin, c)
  return (rf / rin) * (x / Math.sqrt(1 + x * x))
}
/** Phase lead in degrees: 90 − atan x. */
export const diffLead = (f: number, rin: number, c: number): number => 90 - Math.atan(f / fLO(rin, c)) * DEG
/** Asymptote: +20 dB/decade up to f_LO, then flat at 20 log(R_f/R_in). */
export const diffAsyDb = (f: number, rin: number, rf: number, c: number): number => db(rf / rin) + 20 * Math.log10(Math.min(1, f / fLO(rin, c)))

export type IntegratorStatus = 'integrating' | 'not-integrating' | 'amplifier'
export function integratorStatus(k: number): IntegratorStatus {
  if (Math.atan(k) * DEG >= 85) return 'integrating'
  if (k < 1) return 'amplifier'
  return 'not-integrating'
}

/* ─────────────────────────── f9-1: harmonic amplitudes ─────────────────────────── */

export const ODD_HARMONICS = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19] as const
export const squareRelDb = (n: number): number => -20 * Math.log10(n)
export const triangleRelDb = (n: number): number => -40 * Math.log10(n)
/** Absolute amplitudes: square 4/(π n); triangle = (4/(π n)) / (n ω1 R_in C) for ω1 R_in C given. */
export const squareAmp = (n: number): number => 4 / (Math.PI * n)
export const triangleAmp = (n: number, omegaRC: number): number => squareAmp(n) / (n * omegaRC)
export const OMEGA1_RIN_C = (TWO_PI / 1e-3) * 100e-6

/* ─────────────────────────── f9-3 / i9-1: lossy-integrator square-wave response ─────────────────────────── */

/**
 * Steady-state output of a lossy integrator (DC gain K) for a ±1 V square wave, one period, u = t/T in [0, 1).
 * Input is +1 on the first half: v = −K + (v0 + K) exp(−t/τ), v0 = K tanh(T/(4τ)), T/τ = 2π/k. Second half: the negative.
 */
export function lossySquare(u: number, k: number, gainK: number): number {
  const tOverTau = TWO_PI / k
  const v0 = gainK * Math.tanh(tOverTau / 4)
  const w = ((u % 1) + 1) % 1
  const half = w < 0.5
  const uu = half ? w : w - 0.5
  const v = -gainK + (v0 + gainK) * Math.exp(-uu * tOverTau)
  return half ? v : -v
}
export const lossySquarePeak = (k: number, gainK: number): number => gainK * Math.tanh(Math.PI / (2 * k))
export const idealTrianglePeak = (k: number, gainK: number): number => (gainK * Math.PI) / (2 * k)
/** Ideal integrator triangle of the same phase as lossySquare (falls first), peak Kπ/(2k). */
export function idealTriangle(u: number, k: number, gainK: number): number {
  const p = idealTrianglePeak(k, gainK)
  const w = ((u % 1) + 1) % 1
  return w < 0.5 ? p - 4 * p * w : -p + 4 * p * (w - 0.5)
}

/* ─────────────────────────── f9-4: cascaded active filters ─────────────────────────── */

export const LP = { k: 8200 / 1600, fc: 1940.9 }
export const HPF = { k: 27000 / 5100, fc: 312.07 }
export const lpMag = (f: number): number => LP.k / Math.sqrt(1 + (f / LP.fc) ** 2)
export const hpMag = (f: number): number => (HPF.k * (f / HPF.fc)) / Math.sqrt(1 + (f / HPF.fc) ** 2)
export const cascadeMag = (f: number): number => lpMag(f) * hpMag(f)
export const IDEAL_PRODUCT = LP.k * HPF.k
/** Frequency (Hz) of the cascade maximum, found by golden-section search on log f. */
export function cascadePeak(): { f: number; mag: number } {
  let a = Math.log10(10)
  let b = Math.log10(1e5)
  const g = (x: number) => cascadeMag(10 ** x)
  const phi = (Math.sqrt(5) - 1) / 2
  for (let i = 0; i < 80; i++) {
    const c = b - phi * (b - a)
    const d = a + phi * (b - a)
    if (g(c) > g(d)) b = d
    else a = c
  }
  const f = 10 ** ((a + b) / 2)
  return { f, mag: cascadeMag(f) }
}

/* ─────────────────────────── f9-5 / i9-2: voltage-controlled current source ─────────────────────────── */

export const VCC9 = 15
export const ieIdeal = (vin: number, re: number): number => (VCC9 - vin) / re
export const icFromVin = (vin: number, re: number, beta: number): number => (beta / (beta + 1)) * ieIdeal(vin, re)

export interface SourceState {
  vin: number
  re: number
  beta: number
  rl: number
}
export const SOURCE_DEFAULT: SourceState = { vin: 5, re: 100, beta: 100, rl: 100 }

export interface SourceResult {
  vre: number
  /** mA */
  ie: number
  /** mA */
  ic: number
  vc: number
  vec: number
  /** W */
  power: number
  rlMax: number
  inCompliance: boolean
}
export const VEC_MIN = 0.2
export function sourceResult(s: SourceState): SourceResult {
  const vre = VCC9 - s.vin
  const ieA = vre / s.re
  const icA = (s.beta / (s.beta + 1)) * ieA
  const vc = -15 + icA * s.rl
  const vec = s.vin - vc
  return {
    vre,
    ie: ieA * 1e3,
    ic: icA * 1e3,
    vc,
    vec,
    power: vec * icA,
    rlMax: (s.vin - VEC_MIN + 15) / icA,
    inCompliance: vec >= VEC_MIN,
  }
}
/** I_C (mA) against R_L as drawn in plot 1: flat until R_L,max, then out of compliance (NaN = "not controlled"). */
export const icAgainstRl = (s: SourceState, rl: number): number => {
  const r = sourceResult({ ...s, rl })
  return r.inCompliance ? r.ic : Number.NaN
}
