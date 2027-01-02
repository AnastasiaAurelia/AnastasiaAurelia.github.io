/**
 * UC31 chapter 12 — pure mathematics for f12-1 … f12-5, i12-1 and i12-2 (ripple, emitter-follower regulator,
 * series-pass regulator, voltage-controlled current source). V_BE = 0.6 V fixed (chapter convention).
 * Parity: verification/ch12_verify.py and the spec numbers (see __tests__/uc31-ch10-12-math.test.ts).
 */

export const VBE = 0.6

/* ───────────────────────── f12-2: reservoir-capacitor ripple ───────────────────────── */

export const RIPPLE = { vpk: 12.728, drop: 1.4, f: 60, il: 0.2, c: 2200e-6 } as const
/** Ripple frequency (full wave) and the straight-line discharge time between peaks. */
export const rippleFreq = (f = RIPPLE.f): number => 2 * f
export const rippleDeltaT = (): number => 1 / rippleFreq()
/** v_r = I_L / (f_r C). */
export const rippleHeight = (il = RIPPLE.il, c = RIPPLE.c, fr = rippleFreq()): number => il / (fr * c)
export const rippleVmax = (): number => RIPPLE.vpk - RIPPLE.drop
/** Rectified secondary minus two diode drops, clipped at 0. */
export const rectified = (t: number): number => Math.max(0, RIPPLE.vpk * Math.abs(Math.sin(2 * Math.PI * RIPPLE.f * t)) - RIPPLE.drop)

/**
 * Capacitor voltage: falls linearly at I_L/C from each peak (t = 1/240 s + k/120 s) and rejoins the rectified curve
 * in the final stretch before the next peak, where the rectified value exceeds the capacitor value.
 */
export function capacitorVoltage(t: number): number {
  const T = rippleDeltaT()
  const t0 = T / 2 // first peak (4.17 ms)
  const k = Math.floor((t - t0) / T)
  if (k < 0) return rectified(t)
  const tp = t0 + k * T
  const vmax = rippleVmax()
  const ramp = vmax - (RIPPLE.il / RIPPLE.c) * (t - tp)
  const vin = rectified(t)
  // Within the ripple cycle: after the peak the capacitor is above the rectified curve and discharges; it rejoins as
  // soon as the next rising rectified value exceeds it.
  return Math.max(ramp, vin)
}

/* ───────────────────────── f12-3: choosing R1 ───────────────────────── */

export const R1SWEEP = { vcc: 16, vz: 6.8, rl: 100, beta: 50, il: 0.062, rz: 10 } as const
/** Zener current in mA against R1 (Ω): (V_CC − V_Z)/R1 − I_B with I_B = 62 mA/(β + 1). */
export const zenerCurrentMa = (r1: number): number => ((R1SWEEP.vcc - R1SWEEP.vz) / r1) * 1e3 - (R1SWEEP.il * 1e3) / (R1SWEEP.beta + 1)
export const BASE_CURRENT_MA = (R1SWEEP.il * 1e3) / (R1SWEEP.beta + 1)
/** R1 at which the Zener current reaches `ma` mA. */
export const r1ForZener = (ma: number): number => ((R1SWEEP.vcc - R1SWEEP.vz) * 1e3) / (ma + BASE_CURRENT_MA)
/** The handout's ceiling estimate (V_CC − V_Z)/55 mA, ignoring the base current: 167 Ω. */
export const r1MinHandout = (): number => (R1SWEEP.vcc - R1SWEEP.vz) / 0.055
/** Ripple transmission factor r_Z / (R1 + r_Z). */
export const rippleFactor = (r1: number, rz = R1SWEEP.rz): number => rz / (r1 + rz)
export const F123_TABLE: [number, number][] = [[510, 16.82], [1000, 7.98], [3000, 1.85], [5100, 0.59], [7500, 0.01], [10000, -0.3]]

/* ───────────────────────── i12-1: emitter-follower regulator ───────────────────────── */

export interface RegState {
  vcc: number
  vz: number
  rz: number
  r1: number
  beta: number
  rl: number
}
export const REG_DEFAULT: RegState = { vcc: 12, vz: 6.2, rz: 10, r1: 1000, beta: 50, rl: 100 }

export interface RegResult {
  valid: boolean
  regulating: boolean
  vl: number
  /** mA */
  iz: number
  /** mA */
  ib: number
  /** mA */
  i1: number
  /** mA */
  load: number
  rlMin: number
  k: number
  rout: number
  power: number
  vth: number
  rth: number
}

export function regulator(s: RegState): RegResult {
  const n = s.beta + 1
  const valid = s.vcc > s.vz
  const vth = s.vz + ((s.vcc - s.vz) * s.rz) / (s.r1 + s.rz)
  const rth = (s.r1 * s.rz) / (s.r1 + s.rz)
  const ib = (vth - VBE) / (rth + n * s.rl)
  const izRaw = ((s.vcc - s.vz) / s.r1 - ib) / (1 + s.rz / s.r1)
  const regulating = valid && izRaw > 0
  let vl = n * s.rl * ib
  let ibOut = ib
  let iz = izRaw
  if (!regulating) {
    vl = ((s.vcc - VBE) * n * s.rl) / (s.r1 + n * s.rl)
    ibOut = vl / (n * s.rl)
    iz = 0
  }
  return {
    valid,
    regulating,
    vl,
    iz: iz * 1e3,
    ib: ibOut * 1e3,
    i1: iz * 1e3 + ibOut * 1e3,
    load: (vl / s.rl) * 1e3,
    rlMin: (s.r1 * (s.vz - VBE)) / (n * (s.vcc - s.vz)),
    k: s.rz / (s.r1 + s.rz),
    rout: rth / n,
    power: ((s.vcc - vl) * vl) / s.rl,
    vth,
    rth,
  }
}
/** Output voltage for a different load resistance, other parameters unchanged. */
export const regulatorVl = (s: RegState, rl: number): number => regulator({ ...s, rl }).vl
export const regulatorIz = (s: RegState, rl: number): number => regulator({ ...s, rl }).iz

/* ───────────────────────── f12-1 numbers ───────────────────────── */

export const F121_PARAMS = { vcc: 12, vz: 6.2, rz: 10, r1: 1000, beta: 50, rl: 100 } as const
export const F121_SOURCE = F121_PARAMS.vz - VBE
export const F121_ROUT = F121_PARAMS.rz / (F121_PARAMS.beta + 1)
export const F121_VL = (F121_SOURCE * F121_PARAMS.rl) / (F121_PARAMS.rl + F121_ROUT)
export const F121_RL_MIN = 18.9

/* ───────────────────────── f12-4: series-pass regulator ───────────────────────── */

export const SERIES = { vref: 6.8, rfPot: 10e3, rg: 13e3, rs: 0.62 } as const
export const seriesVout = (rf: number): number => SERIES.vref * (1 + rf / SERIES.rg)
export const seriesCurrentLimit = (): number => VBE / SERIES.rs

/* ───────────────────────── f12-5, i12-2: voltage-controlled current source ───────────────────────── */

export interface VccsState {
  vin: number
  re: number
  beta: number
  rl: number
}
export const VCCS_DEFAULT: VccsState = { vin: 5, re: 100, beta: 100, rl: 100 }
export const VCCS_VSAT = 0.2
export const VCCS_NEG = -15

export interface VccsResult {
  /** mA */
  ie: number
  /** mA (current that actually flows) */
  iout: number
  /** mA, the linear-model current I_C */
  icIdeal: number
  err: number
  vc: number
  vec: number
  rlMax: number
  saturated: boolean
  noCurrent: boolean
}

export function vccs(s: VccsState): VccsResult {
  const ie = (15 - s.vin) / s.re
  const ic = (s.beta * ie) / (s.beta + 1)
  const noCurrent = !(ie > 0)
  const vcLin = VCCS_NEG + ic * s.rl
  const headroom = s.vin + 15 - VCCS_VSAT
  const saturated = !noCurrent && s.vin - vcLin < VCCS_VSAT
  const iSat = headroom / s.rl
  const iout = noCurrent ? 0 : saturated ? iSat : ic
  const vc = VCCS_NEG + iout * s.rl
  return {
    ie: ie * 1e3,
    iout: iout * 1e3,
    icIdeal: ic * 1e3,
    err: 1 / (s.beta + 1),
    vc,
    vec: s.vin - vc,
    rlMax: noCurrent ? 0 : headroom / ic,
    saturated,
    noCurrent,
  }
}
/** Output current (mA) against load resistance: flat, then falling as (V_IN + 15 − 0.2)/R_L. */
export const vccsIoutAtRl = (s: VccsState, rl: number): number => vccs({ ...s, rl }).iout
/** Output current (mA) against control voltage (the linear model, load inside compliance). */
export const vccsIcAtVin = (s: VccsState, vin: number): number => vccs({ ...s, vin }).icIdeal
