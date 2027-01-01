/** Pure maths for UC29 chapter 10 (sinusoidal steady state, impedance and filters). SI units inside (Ω, F, H, rad/s, s). */

export interface Cx {
  re: number
  im: number
}

const DEG = 180 / Math.PI

/* ───────── f10-1 / i10-1 : RC circuit driven by v_I = V_i cos ωt from t = 0, v_C(0) = 0 ───────── */

export interface RcDrive {
  R: number
  C: number
  Vi: number
  w: number
}

export const RC_DEFAULT = { R: 2000, C: 50, Vi: 3, w: 2e4 } as const // R in Ω, C in nF

export interface RcResult {
  rc: number
  x: number
  mag: number
  phaseDeg: number
  Vp: Cx
  amp: number
  delay: number
  A: number
  fBreak: number
}

/** H = 1/(1 + jx), x = ωRC. */
export const rcH = (x: number): Cx => ({ re: 1 / (1 + x * x), im: -x / (1 + x * x) })

export function rcDrive(p: RcDrive): RcResult {
  const rc = p.R * p.C
  const x = p.w * rc
  const h = rcH(x)
  const Vp = { re: p.Vi * h.re, im: p.Vi * h.im }
  const mag = 1 / Math.sqrt(1 + x * x)
  const phase = -Math.atan(x)
  return { rc, x, mag, phaseDeg: phase * DEG, Vp, amp: p.Vi * mag, delay: -phase / p.w, A: -Vp.re, fBreak: 1 / (2 * Math.PI * rc) }
}

export const rcInput = (p: RcDrive, t: number): number => (t < 0 ? 0 : p.Vi * Math.cos(p.w * t))

export function rcSteady(p: RcDrive, t: number): number {
  const r = rcDrive(p)
  return r.amp * Math.cos(p.w * t + Math.atan2(r.Vp.im, r.Vp.re))
}

export function rcTransient(p: RcDrive, t: number): number {
  const r = rcDrive(p)
  return -r.Vp.re * Math.exp(-t / r.rc)
}

export const rcTotal = (p: RcDrive, t: number): number => rcSteady(p, t) + rcTransient(p, t)

/** Plot window: max(8RC, 6 periods). */
export const rcTmax = (p: RcDrive): number => Math.max(8 * p.R * p.C, (6 * 2 * Math.PI) / p.w)

/** Frequency axis (log10 ω) of the two Bode panels: two decades either side of 1/RC, widened so ω is inside. */
export function rcFreqRange(p: RcDrive): [number, number] {
  const c = Math.log10(1 / (p.R * p.C))
  return [Math.min(c - 2, Math.log10(p.w) - 0.2), Math.max(c + 2, Math.log10(p.w) + 0.2)]
}

export type RcRegime = 'low' | 'mid' | 'high'
export const rcRegime = (x: number): RcRegime => (x < 1e-3 ? 'low' : x > 1e3 ? 'high' : 'mid')

/* ───────── f10-2 : impedance magnitudes ───────── */

export const zR = (R: number): number => R
export const zL = (w: number, L: number): number => w * L
export const zC = (w: number, C: number): number => 1 / (w * C)

/* ───────── f10-3 : first-order filters (x = ω/ω_b) ───────── */

export const lpMag = (x: number): number => 1 / Math.sqrt(1 + x * x)
export const hpMag = (x: number): number => x / Math.sqrt(1 + x * x)
export const lpPhase = (x: number): number => -Math.atan(x) * DEG
export const hpPhase = (x: number): number => 90 - Math.atan(x) * DEG
export const toDb = (m: number): number => 20 * Math.log10(m)

/* ───────── f10-4 : series RLC loop, four outputs ───────── */

export const RLC4 = { L: 0.01, C: 1e-7, R: 50 } as const

export function rlcOutputs(w: number, L: number, C: number, R: number): { R: number; C: number; L: number; LC: number } {
  const re = 1 - w * w * L * C
  const im = w * R * C
  const d = Math.hypot(re, im)
  return { R: im / d, C: 1 / d, L: (w * w * L * C) / d, LC: Math.abs(re) / d }
}

export const resonance = (L: number, C: number): number => 1 / Math.sqrt(L * C)

/** Half-power frequencies [ω_low, ω_high] of a band-pass of bandwidth Δω centred (geometrically) on ω0. */
export function bandEdges(w0: number, dw: number): [number, number] {
  const s = Math.sqrt((dw / 2) ** 2 + w0 * w0)
  return [s - dw / 2, s + dw / 2]
}

/* ───────── i10-2 : resonance explorer ───────── */

export type Topology = 'series' | 'parallel'
export const RES_DEFAULT = { series: { R: 50 }, parallel: { R: 2000 }, L: 10, C: 0.1 } as const // R Ω, L mH, C μF

export interface Resonator {
  top: Topology
  R: number
  L: number
  C: number
}

export type Regime = 'underdamped' | 'critical' | 'overdamped'

export interface ResInfo {
  w0: number
  f0: number
  dw: number
  Q: number
  w1: number // upper half-power
  w2: number // lower half-power
  Qmeas: number
  prod: number
  alpha: number
  wd: number | null
  regime: Regime
}

export function resInfo(p: Resonator): ResInfo {
  const w0 = resonance(p.L, p.C)
  const dw = p.top === 'series' ? p.R / p.L : 1 / (p.R * p.C)
  const Q = p.top === 'series' ? (w0 * p.L) / p.R : w0 * p.R * p.C
  const [w2, w1] = bandEdges(w0, dw)
  const alpha = dw / 2
  const regime: Regime = Math.abs(Q - 0.5) / 0.5 < 1e-3 ? 'critical' : Q < 0.5 ? 'overdamped' : 'underdamped'
  const wd = regime === 'underdamped' ? Math.sqrt(w0 * w0 - alpha * alpha) : null
  return { w0, f0: w0 / (2 * Math.PI), dw, Q, w1, w2, Qmeas: w0 / (w1 - w2), prod: (w1 * w2) / (w0 * w0), alpha, wd, regime }
}

/** The reactance-like bracket u in H = 1/(1 + ju). */
export function resU(p: Resonator, w: number): number {
  return p.top === 'series' ? (w * p.L) / p.R - 1 / (w * p.C * p.R) : p.R * (w * p.C - 1 / (w * p.L))
}

export const resMag = (p: Resonator, w: number): number => 1 / Math.sqrt(1 + resU(p, w) ** 2)
export const resPhase = (p: Resonator, w: number): number => -Math.atan(resU(p, w)) * DEG

/** Unit-step response of the output (v_R for series, tank voltage for parallel); both reduce to 2α-scaled forms. */
export function resStep(p: Resonator, t: number): number {
  const i = resInfo(p)
  const a = i.alpha
  if (t < 0) return 0
  if (i.regime === 'critical') return 2 * a * t * Math.exp(-a * t)
  if (i.regime === 'underdamped') return ((2 * a) / (i.wd as number)) * Math.exp(-a * t) * Math.sin((i.wd as number) * t)
  const r = Math.sqrt(a * a - i.w0 * i.w0)
  const s1 = -a + r
  const s2 = -a - r
  return ((2 * a) / (s1 - s2)) * (Math.exp(s1 * t) - Math.exp(s2 * t))
}

/** Peak of the ringing envelope (2α/ω_d) for the underdamped case, else null. */
export function resEnvelopePeak(p: Resonator): number | null {
  const i = resInfo(p)
  return i.wd === null ? null : (2 * i.alpha) / i.wd
}

/** Step-plot window: min(3Q, 40) periods of ω0; for Q ≤ 0.5 at least 5 time constants of the slow pole. */
export function resStepWindow(p: Resonator): number {
  const i = resInfo(p)
  const T0 = (2 * Math.PI) / i.w0
  const spec = Math.min(3 * i.Q, 40) * T0
  if (i.Q > 0.5) return spec
  const slow = i.Q === 0.5 || i.regime === 'critical' ? i.alpha : i.alpha - Math.sqrt(i.alpha ** 2 - i.w0 ** 2)
  return Math.max(spec, 5 / slow)
}

/** Frequency axis in log10 ω: [ω0/10, 10ω0], or ω0(1 ∓ 5/Q) for very high Q. */
export function resFreqRange(p: Resonator): { range: [number, number]; zoomed: boolean } {
  const i = resInfo(p)
  if (i.Q > 200) return { range: [Math.log10(i.w0 * (1 - 5 / i.Q)), Math.log10(i.w0 * (1 + 5 / i.Q))], zoomed: true }
  return { range: [Math.log10(i.w0 / 10), Math.log10(i.w0 * 10)], zoomed: false }
}

/* ───────── f10-5 : AM tuner ───────── */

export const TUNER = { f0: 1030, Q: 103, stations: [1010, 1020, 1030, 1040, 1050] } as const

export const tunerMag = (f: number, f0 = TUNER.f0, Q = TUNER.Q): number => 1 / Math.sqrt(1 + Q * Q * (f / f0 - f0 / f) ** 2)
