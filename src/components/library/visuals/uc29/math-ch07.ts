/** Pure maths for UC29 chapter 7 (capacitors, first-order circuits and delay). Parity-tested against the chapter's numbers. */

/* ───────────── RC step response (f7-2, i7-1, f8-1) ───────────── */

/** v_C(t) = V_I + (V_0 − V_I) e^{−t/τ}. */
export function rcStep(V0: number, VI: number, tau: number, t: number): number {
  return VI + (V0 - VI) * Math.exp(-t / tau)
}

/** Fraction of the total change completed after t: 1 − e^{−t/τ}. */
export const fracDone = (t: number, tau: number): number => 1 - Math.exp(-t / tau)

export type CrossStatus = 'ok' | 'now' | 'asymptote' | 'beyond' | 'passed' | 'flat-now' | 'flat-never'

export interface Crossing {
  status: CrossStatus
  /** Crossing time (same unit as tau); defined for 'ok', 'now', 'flat-now' (0). */
  t: number | null
}

const EQ = 1e-9

/** Time at which an RC step response from V0 towards VI first reaches Vstar: t* = τ ln((V0−VI)/(V*−VI)). */
export function crossing(V0: number, VI: number, Vstar: number, tau: number): Crossing {
  if (Math.abs(V0 - VI) < EQ) return Math.abs(Vstar - V0) < EQ ? { status: 'flat-now', t: 0 } : { status: 'flat-never', t: null }
  if (Math.abs(Vstar - V0) < EQ) return { status: 'now', t: 0 }
  if (Math.abs(Vstar - VI) < EQ) return { status: 'asymptote', t: null }
  const ratio = (V0 - VI) / (Vstar - VI)
  if (ratio < 0) return { status: 'beyond', t: null }
  if (ratio < 1) return { status: 'passed', t: null }
  return { status: 'ok', t: tau * Math.log(ratio) }
}

/** Stored capacitor energy ½ C V² (C in μF, V in V → μJ). */
export const energyUJ = (C_uF: number, V: number): number => 0.5 * C_uF * V * V

export interface RcExplorer {
  R_k: number
  C_uF: number
  V0: number
  VI: number
  Vstar: number
}
export const RC_DEFAULT: RcExplorer = { R_k: 10, C_uF: 0.5, V0: 1, VI: 6, Vstar: 5 }

/** τ in ms from R in kΩ and C in μF. */
export const tauMs = (R_k: number, C_uF: number): number => R_k * C_uF

/* ───────────── f7-1 : cascaded inverters, resistive models versus observed waveforms ───────────── */

export const F71 = { VT: 2.5, tFall: 0.01, tEnd: 14, tStart: -2 }

/** Input A: 5 V for t < 0, 0 for 0 ≤ t < 6, 5 for 6 ≤ t < 12, 0 for 12 ≤ t ≤ 14. */
export function f71A(t: number): number {
  if (t < 0) return 5
  if (t < 6) return 0
  if (t < 12) return 5
  return 0
}
export const f71BIdeal = (t: number): number => 5 - f71A(t)

/** Observed B: slow exponential rise, fast (0.01 τ) fall, start value treated as 0. */
export function f71BObs(t: number): number {
  if (t < 0) return 0
  if (t < 6) return 5 * (1 - Math.exp(-t))
  if (t < 12) return 5 * (1 - Math.exp(-6)) * Math.exp(-(t - 6) / F71.tFall)
  return 5 * (1 - Math.exp(-(t - 12)))
}
export const f71CIdeal = (t: number): number => f71A(t)

/** Times at which observed B crosses V_T = 2.5: C falls at ln 2, rises at 6 + 0.01 ln(4.988/2.5), falls again at 12 + ln 2. */
export const F71_EVENTS = {
  fall1: Math.log(2),
  rise: 6 + F71.tFall * Math.log((5 * (1 - Math.exp(-6))) / F71.VT),
  fall2: 12 + Math.log(2),
}

/** Observed C: switches when observed B crosses V_T. */
export function f71COrs(t: number): number {
  if (t < F71_EVENTS.fall1) return 5
  if (t < F71_EVENTS.rise) return 0
  if (t < F71_EVENTS.fall2) return 5
  return 0
}

/* ───────────── f7-3 : ramp and pulse responses ───────────── */

export const RAMP = { alpha: 1, tau: 0.2 }
/** Ramp input v_I = α t (V, t in μs). */
export const rampIn = (t: number): number => RAMP.alpha * t
/** Ramp response from rest: v_C = α(t − τ) + ατ e^{−t/τ}. */
export const rampOut = (t: number): number => RAMP.alpha * (t - RAMP.tau) + RAMP.alpha * RAMP.tau * Math.exp(-t / RAMP.tau)
/** Late-time asymptote α(t − τ). */
export const rampAsym = (t: number): number => RAMP.alpha * (t - RAMP.tau)

export const PULSE = { amp: 5, width: 0.01, tau: 1 }
/** Exact response (t in ms) of the 1 ms RC to a 5 V, 10 μs pulse. */
export function pulseExact(t: number): number {
  if (t < 0) return 0
  const peak = PULSE.amp * (1 - Math.exp(-PULSE.width / PULSE.tau))
  return t < PULSE.width ? PULSE.amp * (1 - Math.exp(-t / PULSE.tau)) : peak * Math.exp(-(t - PULSE.width) / PULSE.tau)
}
/** Area of the pulse in V·s (5 V × 10 μs). */
export const PULSE_AREA = PULSE.amp * PULSE.width * 1e-3
/** Impulse model: area/τ · e^{−t/τ} (V, t in ms) for t > 0. */
export function impulseModel(t: number): number {
  return t < 0 ? 0 : (PULSE_AREA / (PULSE.tau * 1e-3)) * Math.exp(-t / PULSE.tau)
}

/* ───────────── f7-4 / i7-2 : inverter delay ───────────── */

export interface Inv {
  VS: number
  RL: number // kΩ
  RON: number // Ω
  CGS: number // fF
  N: number
  Cwire: number // fF
  VOH: number
  VOL: number
  approx: boolean
}
export const INV_DEFAULT: Inv = { VS: 3.3, RL: 2, RON: 50, CGS: 20, N: 4, Cwire: 10, VOH: 2.8, VOL: 0.4, approx: false }

export type DelayNote = null | 'never' | 'already' | 'zero'

export interface InvResult {
  valid: boolean
  /** Load capacitance in fF. */
  C: number
  Vlow: number
  /** Thévenin resistance R_L ∥ R_ON in Ω. */
  RTH: number
  /** Time constants in ps. */
  taur: number
  tauf: number
  vB0: number
  /** Effective thresholds after limiting to V_S. */
  VOH: number
  VOL: number
  limited: boolean
  tr: number | null
  trNote: DelayNote
  tf: number | null
  tfNote: DelayNote
  t50: number | null
  ratio: number | null
  /** Static power in mW. */
  P: number
  /** Power-delay product in pJ. */
  Ptr: number | null
}

/** All i7-2 numbers. Lengths: R_L in kΩ, R_ON in Ω, C in fF → times in ps (kΩ·fF = ps; Ω·fF = 10⁻³ ps). */
export function inverter(p: Inv): InvResult {
  const C = p.N * p.CGS + p.Cwire
  const RLohm = p.RL * 1000
  const Vlow = (p.VS * p.RON) / (RLohm + p.RON)
  const RTH = (RLohm * p.RON) / (RLohm + p.RON)
  const taur = p.RL * C
  const tauf = (RTH * C) / 1000
  const vB0 = p.approx ? 0 : Vlow
  const VOH = Math.min(p.VOH, p.VS)
  const VOL = Math.min(p.VOL, p.VS)
  const limited = p.VOH > p.VS + 1e-9 || p.VOL > p.VS + 1e-9
  const P = (p.VS * p.VS) / (RLohm + p.RON) * 1000 // V²/Ω = W → mW
  const base = { C, Vlow, RTH, taur, tauf, vB0, VOH, VOL, limited, P }
  if (VOL >= VOH) return { ...base, valid: false, tr: null, trNote: null, tf: null, tfNote: null, t50: null, ratio: null, Ptr: null }
  let tr: number | null
  let trNote: DelayNote = null
  if (VOH >= p.VS) {
    tr = null
    trNote = 'never'
  } else if (VOH <= vB0) {
    tr = 0
    trNote = 'already'
  } else tr = taur * Math.log((p.VS - vB0) / (p.VS - VOH))
  let tf: number | null
  let tfNote: DelayNote = null
  if (VOL >= p.VS) {
    tf = 0
    tfNote = 'zero'
  } else if (VOL <= Vlow) {
    tf = null
    tfNote = 'never'
  } else tf = tauf * Math.log((p.VS - Vlow) / (VOL - Vlow))
  const t50 = p.VS / 2 <= vB0 ? 0 : taur * Math.log((p.VS - vB0) / (p.VS / 2))
  const ratio = tr !== null && tf !== null && tf > 0 ? tr / tf : null
  const Ptr = tr === null ? null : (P * tr) / 1000 // mW·ps = 10⁻¹⁵ J = fJ → /1000 = pJ
  return { ...base, valid: true, tr, trNote, tf, tfNote, t50, ratio, Ptr }
}

/** Rise waveform v_B(t) = V_S + (v_B0 − V_S) e^{−t/τ_r} (t in ps). */
export const invRise = (r: InvResult, VS: number, t: number): number => VS + (r.vB0 - VS) * Math.exp(-t / r.taur)
/** Fall waveform v_B(t) = V_low + (V_S − V_low) e^{−t/τ_f} (t in ps). */
export const invFall = (r: InvResult, VS: number, t: number): number => r.Vlow + (VS - r.Vlow) * Math.exp(-t / r.tauf)

/** Lecture-13 values for f7-4 (time in ns for the rise, ps for the fall). */
export const F74 = {
  VS: 5,
  RL: 1000,
  RON: 10,
  C_pF: 0.1,
  VOH: 4,
  VOL: 1,
  get tauRiseNs() {
    return (this.RL * this.C_pF) / 1000 // kΩ·... Ω·pF = 10⁻¹² s → 1000 Ω × 0.1 pF = 0.1 ns
  },
  get VTH() {
    return (this.VS * this.RON) / (this.RL + this.RON)
  },
  get RTH() {
    return (this.RL * this.RON) / (this.RL + this.RON)
  },
  get tauFallPs() {
    return this.RTH * this.C_pF // Ω·pF = ps
  },
  get tRiseNs() {
    return this.tauRiseNs * Math.log((this.VS - 0) / (this.VS - this.VOH))
  },
  get tFallPs() {
    return this.tauFallPs * Math.log((this.VS - this.VTH) / (this.VOL - this.VTH))
  },
}
export const f74Rise = (tNs: number): number => 5 * (1 - Math.exp(-tNs / F74.tauRiseNs))
export const f74Fall = (tPs: number): number => F74.VTH + (F74.VS - F74.VTH) * Math.exp(-tPs / F74.tauFallPs)

/* ───────────── f7-5 : scope trace with a 10 MΩ, 15 pF probe ───────────── */

export const SCOPE = { VS: 5, R: 100, Rprobe: 10_000, tauUs: 4.2, Cprobe: 15 }
export const scopeFinal = (): number => (SCOPE.VS * SCOPE.Rprobe) / (SCOPE.R + SCOPE.Rprobe)
export const scopeRth = (): number => (SCOPE.R * SCOPE.Rprobe) / (SCOPE.R + SCOPE.Rprobe) // kΩ
export const scopeV = (tUs: number): number => scopeFinal() * (1 - Math.exp(-tUs / SCOPE.tauUs))
/** Initial slope in V/μs. */
export const scopeSlope = (): number => scopeFinal() / SCOPE.tauUs
/** Total node capacitance in pF from τ = R_TH C (τ in μs, R in kΩ → nF; ×1000). */
export const scopeCtotalPf = (): number => (SCOPE.tauUs / scopeRth()) * 1000
