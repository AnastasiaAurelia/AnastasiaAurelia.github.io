/**
 * UC05 chapter 10 — pure mathematics for f10-1 … f10-4, i10-1 (the same machine driven three ways: gain, phase lag,
 * practical resonance) and i10-2 (series RLC circuit: impedance, phasors, resonance of the current).
 */

export type Pt = [number, number]

/** Number with exactly `sig` significant digits (no minimum decimals: 500 → "500.0", 5 → "5.000"), true minus, never "−0". */
export function sig4(v: number, sig = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return (0).toFixed(sig - 1)
  const mag = Math.floor(Math.log10(Math.abs(v)))
  const dec = Math.max(0, sig - 1 - mag)
  const r = Number(v.toFixed(dec))
  return (Object.is(r, -0) ? 0 : r).toFixed(dec).replace('-', '−')
}

/* ───────────────────────── f10-1 (x″ + 4x = cos ωt, rest start) ───────────────────────── */

export const F101_T_END = 32
/** Beat response of x″ + 4x = cos(1.8 t): (cos 1.8t − cos 2t)/0.76. */
export const f101Beat = (t: number): number => (Math.cos(1.8 * t) - Math.cos(2 * t)) / 0.76
/** Envelope amplitude (2/0.76) sin(0.1 t) of the beat response. */
export const f101Env = (t: number): number => (2 / 0.76) * Math.sin(0.1 * t)
/** Exact resonance x = (t/4) sin 2t. */
export const f101Res = (t: number): number => (t / 4) * Math.sin(2 * t)
export const F101_BEAT_MAX_T = 5 * Math.PI
export const F101_BEAT_MAX = 2 / 0.76
export const F101_BACK_T = 10 * Math.PI

/* ───────────────────────── gain of m x″ + b x′ + k x ───────────────────────── */

/** |p(iω)| for p = (k − mω²) + i bω. */
export const pMag = (m: number, b: number, k: number, w: number): number => Math.hypot(k - m * w * w, b * w)

/** Practical-resonance frequency ω_r = √(k/m − b²/(2m²)) when b² < 2mk, otherwise null. */
export function practicalOmega(m: number, b: number, k: number): number | null {
  return b * b < 2 * m * k ? Math.sqrt(k / m - (b * b) / (2 * m * m)) : null
}
/** Peak of 1/|p| (force on the mass) at ω_r, or null: 1/(b √(k/m − b²/(4m²))). */
export function peakForceGain(m: number, b: number, k: number): number | null {
  if (!(b * b < 2 * m * k)) return null
  return 1 / (b * Math.sqrt(k / m - (b * b) / (4 * m * m)))
}

/* ───────────────────────── f10-2 (m = 1, k = 4) ───────────────────────── */

export const F102_B = [0.5, 1, 2, Math.sqrt(8), 4] as const
export const f102Gain = (b: number, w: number): number => 1 / pMag(1, b, 4, w)
/** Peak dot (ω_r, g_max) for damping b, or null when b² ≥ 8 is exceeded (b = √8 gives the dot on the axis). */
export function f102Peak(b: number): Pt | null {
  // b² < 8 (+ rounding slack at b = √8 exactly, where ω_r = 0)
  const r = 4 - (b * b) / 2
  if (r < -1e-9) return null
  const w = Math.sqrt(Math.max(0, r))
  return [w, 1 / (b * Math.sqrt(Math.max(0, 4 - (b * b) / 4)))]
}
/** Locus of the peaks for b from 0.5 to √8 (ending at (0, 0.25)). */
export function f102Locus(n = 120): Pt[] {
  const out: Pt[] = []
  const b0 = 0.5
  const b1 = Math.sqrt(8)
  for (let i = 0; i <= n; i++) {
    const b = b0 + ((b1 - b0) * i) / n
    const p = f102Peak(b)
    if (p) out.push(p)
  }
  out[out.length - 1] = [0, 0.25]
  return out
}

/* ───────────────────────── i10-1 ───────────────────────── */

export type DriveMode = 'force' | 'spring' | 'dashpot'
export const DRIVE_MODES: { value: DriveMode; label: string }[] = [
  { value: 'force', label: 'Force on the mass' },
  { value: 'spring', label: 'Through the spring' },
  { value: 'dashpot', label: 'Through the dashpot' },
]
export const I101_DEFAULT: { mode: DriveMode; m: number; b: number; k: number; w: number } = { mode: 'spring', m: 1, b: 0.5, k: 4, w: 1.8 }
export type I101State = typeof I101_DEFAULT
export const I101_W_MAX = 6
export const I101_T_END = 12

/** Gain of the chosen mode at ω (output amplitude per unit input amplitude). */
export function driveGain(mode: DriveMode, m: number, b: number, k: number, w: number): number {
  const mag = pMag(m, b, k, w)
  if (mode === 'force') return 1 / mag
  if (mode === 'spring') return k / mag
  return (b * w) / mag
}
/** Phase lag φ: atan2(bω, k − mω²) in [0, π] for the first two modes; φ_p − π/2 in (−π/2, π/2) for the dashpot mode. */
export function drivePhase(mode: DriveMode, m: number, b: number, k: number, w: number): number {
  const phi = Math.atan2(b * w, k - m * w * w)
  return mode === 'dashpot' ? phi - Math.PI / 2 : phi
}

export interface I101Info {
  re: number
  im: number
  mag: number
  gain: number
  phi: number
  deg: number
  timeLag: number
  omega0: number
  threshold: number
  /** Whether the diamond / peak exists (always in dashpot mode; b² < 2mk otherwise). */
  hasPeak: boolean
  omegaR: number | null
  peakGain: number | null
}

export function i101Info(s: I101State): I101Info {
  const { mode, m, b, k, w } = s
  const re = k - m * w * w
  const im = b * w
  const mag = Math.hypot(re, im)
  const gain = driveGain(mode, m, b, k, w)
  const phi = drivePhase(mode, m, b, k, w)
  const omega0 = Math.sqrt(k / m)
  const threshold = Math.sqrt(2 * m * k)
  let omegaR: number | null
  let peakGain: number | null
  if (mode === 'dashpot') {
    omegaR = omega0
    peakGain = 1
  } else {
    omegaR = practicalOmega(m, b, k)
    const g = peakForceGain(m, b, k)
    peakGain = g === null ? null : mode === 'spring' ? k * g : g
  }
  return { re, im, mag, gain, phi, deg: (phi * 180) / Math.PI, timeLag: phi / w, omega0, threshold, hasPeak: omegaR !== null, omegaR, peakGain }
}

/* ───────────────────────── f10-3 (m = 1, k = 4) ───────────────────────── */

export const F103_B = [0.5, 3] as const
export const f103Spring = (b: number, w: number): number => 4 / pMag(1, b, 4, w)
export const f103Dash = (b: number, w: number): number => (b * w) / pMag(1, b, 4, w)

/* ───────────────────────── i10-2 (series RLC) ───────────────────────── */

export const I102_DEFAULT = { R: 100, L: 1, Cuf: 100, V0: 500, w: 50 }
export type I102State = typeof I102_DEFAULT
export const I102_W_MAX = 300

export interface I102Info {
  C: number
  S: number
  Z: number
  phi: number
  deg: number
  I0: number
  VR: number
  VL: number
  VC: number
  omega0: number
  Q: number
  atResonance: boolean
  /** "leads" | "lags" | "in phase" */
  phase: 'leads' | 'lags' | 'in phase'
  vcBig: boolean
  vlBig: boolean
}

export function i102Info(s: I102State): I102Info {
  const C = s.Cuf * 1e-6
  const S = s.L * s.w - 1 / (C * s.w)
  const atResonance = Math.abs(S) < 1e-9
  const Z = Math.hypot(s.R, S)
  const phi = atResonance ? 0 : Math.atan(S / s.R)
  const I0 = s.V0 / Z
  const VR = s.R * I0
  const VL = s.L * s.w * I0
  const VC = I0 / (C * s.w)
  const omega0 = 1 / Math.sqrt(s.L * C)
  const Q = (s.L * omega0) / s.R
  return {
    C,
    S: atResonance ? 0 : S,
    Z,
    phi,
    deg: (phi * 180) / Math.PI,
    I0,
    VR,
    VL,
    VC,
    omega0,
    Q,
    atResonance,
    phase: atResonance ? 'in phase' : S < 0 ? 'leads' : 'lags',
    vcBig: VC > s.V0 * (1 + 1e-9),
    vlBig: VL > s.V0 * (1 + 1e-9),
  }
}

/** Current amplitude I0(ω) = V0/√(R² + (Lω − 1/(Cω))²) with C in farads. */
export function currentAmp(R: number, L: number, C: number, V0: number, w: number): number {
  if (w <= 0) return 0
  return V0 / Math.hypot(R, L * w - 1 / (C * w))
}

/** Instantaneous values at phase θ = ωt (unit: volts; the current in amperes) of the source, V_R, V_L, V_C and I. */
export function rlcInstant(info: I102Info, V0: number, theta: number) {
  const th = theta - info.phi
  return {
    vin: V0 * Math.sin(theta),
    vr: info.VR * Math.sin(th),
    vl: info.VL * Math.sin(th + Math.PI / 2),
    vc: info.VC * Math.sin(th - Math.PI / 2),
    i: info.I0 * Math.sin(th),
  }
}

/** Phasor tips (re, im) = (cos, sin of the phase angle) × amplitude, drawn so the vertical coordinate is the instantaneous value. */
export function rlcPhasors(info: I102Info, V0: number, theta: number) {
  const tip = (amp: number, ang: number): Pt => [amp * Math.cos(ang), amp * Math.sin(ang)]
  const a = theta - info.phi
  return {
    vin: tip(V0, theta),
    vr: tip(info.VR, a),
    vl: tip(info.VL, a + Math.PI / 2),
    vc: tip(info.VC, a - Math.PI / 2),
    i: tip(info.I0 * 100, a),
  }
}
