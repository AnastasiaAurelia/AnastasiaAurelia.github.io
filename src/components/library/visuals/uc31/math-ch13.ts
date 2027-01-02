/**
 * UC31 chapter 13 — pure mathematics for f13-1 … f13-4, i13-1 and i13-2 (capacitive coupling, bypass-capacitor
 * impedance with ESR/ESL, shared ground resistance, gain/bandwidth budget of the Laboratory No. 6 front end).
 * Parity: the visual-spec numbers and the chapter's Python check (see __tests__/uc31-ch13-math.test.ts).
 */

export type Cx = [number, number]

/* ───────────────────────── f13-1: capacitive coupling ───────────────────────── */

export const F131 = { cs: 1e-12, cp: 9e-12, rs: [1e3, 1e4, 1e5] as const } as const

/** |v_v / v_a| = w R Cs / sqrt(1 + (w R (Cs + Cp))^2). */
export function couplingFraction(f: number, r: number, cs = F131.cs, cp = F131.cp): number {
  const w = 2 * Math.PI * f
  return (w * r * cs) / Math.sqrt(1 + (w * r * (cs + cp)) ** 2)
}
/** Divider ceiling Cs / (Cs + Cp). */
export const couplingCeiling = (cs = F131.cs, cp = F131.cp): number => cs / (cs + cp)
/** Corner frequency 1 / (2 pi R (Cs + Cp)). */
export const couplingCorner = (r: number, cs = F131.cs, cp = F131.cp): number => 1 / (2 * Math.PI * r * (cs + cp))
/** Low-frequency asymptote w R Cs (the slope +1 guideline). */
export const couplingApprox = (f: number, r: number, cs = F131.cs): number => 2 * Math.PI * f * r * cs

/* ───────────────────────── f13-2 / i13-1: real capacitors ───────────────────────── */

export interface CapPart {
  /** farads */
  c: number
  /** ohms */
  esr: number
  /** henries */
  esl: number
}
export interface BypassState {
  a: CapPart
  b: CapPart
  bOn: boolean
  /** cursor frequency, Hz */
  fCursor: number
}
export const CAP_A: CapPart = { c: 100e-6, esr: 0.1, esl: 20e-9 }
export const CAP_B: CapPart = { c: 100e-9, esr: 0.05, esl: 15e-9 }
export const BYPASS_DEFAULT: BypassState = { a: CAP_A, b: CAP_B, bOn: true, fCursor: 1e6 }

/** Z = ESR + j w ESL + 1 / (j w C). */
export function capZ(f: number, p: CapPart): Cx {
  const w = 2 * Math.PI * f
  return [p.esr, w * p.esl - 1 / (w * p.c)]
}
export const cabs = (z: Cx): number => Math.hypot(z[0], z[1])
export function cdiv(a: Cx, b: Cx): Cx {
  const d = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]
}
/** 1 / (1/Za + 1/Zb). */
export function parallelZ(za: Cx, zb: Cx): Cx {
  const ia = cdiv([1, 0], za)
  const ib = cdiv([1, 0], zb)
  return cdiv([1, 0], [ia[0] + ib[0], ia[1] + ib[1]])
}
export const zMag = (f: number, p: CapPart): number => cabs(capZ(f, p))
export const zParallelMag = (f: number, a: CapPart, b: CapPart): number => cabs(parallelZ(capZ(f, a), capZ(f, b)))
/** Self-resonance 1 / (2 pi sqrt(ESL C)). */
export const selfResonance = (p: CapPart): number => 1 / (2 * Math.PI * Math.sqrt(p.esl * p.c))
/** Asymptotes of f13-2. */
export const capacitiveAsymptote = (f: number, p: CapPart): number => 1 / (2 * Math.PI * f * p.c)
export const inductiveAsymptote = (f: number, p: CapPart): number => 2 * Math.PI * f * p.esl

/** Points per decade of the peak search (spec: at least 2000). */
export const PEAK_GRID_PER_DECADE = 3000

/** Largest interior local maximum of |Z_parallel| on a log grid over [lo, hi]; null when there is none. */
export function parallelMaxOn(a: CapPart, b: CapPart, lo: number, hi: number, perDecade = PEAK_GRID_PER_DECADE): { f: number; z: number } | null {
  const n = Math.max(8, Math.ceil(Math.log10(hi / lo) * perDecade))
  const l0 = Math.log10(lo)
  const step = Math.log10(hi / lo) / n
  let prev = zParallelMag(10 ** l0, a, b)
  let cur = zParallelMag(10 ** (l0 + step), a, b)
  let best: { f: number; z: number } | null = null
  for (let k = 2; k <= n; k++) {
    const next = zParallelMag(10 ** (l0 + k * step), a, b)
    if (cur > prev && cur >= next && (best === null || cur > best.z)) best = { f: 10 ** (l0 + (k - 1) * step), z: cur }
    prev = cur
    cur = next
  }
  return best
}

export type PeakResult =
  | { kind: 'off' }
  | { kind: 'coincide'; ratio: number }
  | { kind: 'none' }
  | { kind: 'peak'; f: number; z: number }

/** Peak of the parallel curve between the two self-resonances. */
export function parallelPeak(s: BypassState): PeakResult {
  if (!s.bOn) return { kind: 'off' }
  const fa = selfResonance(s.a)
  const fb = selfResonance(s.b)
  const lo = Math.min(fa, fb)
  const hi = Math.max(fa, fb)
  if (hi / lo < 1.2) return { kind: 'coincide', ratio: hi / lo }
  const m = parallelMaxOn(s.a, s.b, lo, hi)
  return m ? { kind: 'peak', ...m } : { kind: 'none' }
}

export interface BypassResult {
  f0a: number
  f0b: number
  za: number
  zb: number
  zTotal: number
  peak: PeakResult
}
export function bypassResult(s: BypassState): BypassResult {
  const za = zMag(s.fCursor, s.a)
  const zb = zMag(s.fCursor, s.b)
  return { f0a: selfResonance(s.a), f0b: selfResonance(s.b), za, zb, zTotal: s.bOn ? zParallelMag(s.fCursor, s.a, s.b) : za, peak: parallelPeak(s) }
}

/** Frequency as text: 112.5 kHz, 4.11 MHz (3 significant digits unless `n` says otherwise). */
export function hzText(f: number, n = 3): string {
  if (!Number.isFinite(f)) return '—'
  const a = Math.abs(f)
  if (a >= 1e9) return `${Number((f / 1e9).toPrecision(n))} GHz`
  if (a >= 1e6) return `${Number((f / 1e6).toPrecision(n))} MHz`
  if (a >= 1e3) return `${Number((f / 1e3).toPrecision(n))} kHz`
  return `${Number(f.toPrecision(n))} Hz`
}

/** Impedance as text, 3 significant digits; below 1 milliohm "< 1 mΩ". */
export function zText(z: number): string {
  if (!Number.isFinite(z)) return '—'
  if (z < 1e-3) return '< 1 mΩ'
  return `${Number(z.toPrecision(3))} Ω`
}

/* ───────────────────────── f13-3 / i13-2: shared ground resistance ───────────────────────── */

export const DAISY = { r: 0.1, i: 1 } as const
/** Ground voltage relative to the supply common point S, daisy chain: MIC sees R1+R2+R3, LINE R2+R3, POWER R3. */
export const daisyVolts = (r = DAISY.r, i = DAISY.i): { mic: number; line: number; power: number } => ({ mic: i * 3 * r, line: i * 2 * r, power: i * r })
/** Star: only the POWER wire carries the current. */
export const starVolts = (r = DAISY.r, i = DAISY.i): { mic: number; line: number; power: number } => ({ mic: 0, line: 0, power: i * r })

export interface GroundState {
  /** ohms */
  r: number
  /** amperes */
  i: number
  /** volts, peak */
  vsig: number
  /** shared fraction 0..1 */
  s: number
}
export const GROUND_DEFAULT: GroundState = { r: 0.1, i: 1, vsig: 0.01, s: 1 }
export const STAR_FRACTION = 0.002

export interface GroundResult {
  /** volts, peak */
  e: number
  ratio: number
  /** dB, null when e is 0 */
  db: number | null
}
export function groundResult(g: GroundState): GroundResult {
  const e = g.i * g.r * g.s
  const ratio = e / g.vsig
  return { e, ratio, db: e > 0 ? 20 * Math.log10(ratio) : null }
}
/** "x10.0" (1 decimal from 1 up), "x0.020" (3 decimals below), "> 1000x" beyond 1000. */
export function ratioText(r: number): string {
  if (!Number.isFinite(r)) return '> 1000x'
  if (r > 1000) return '> 1000x'
  return r >= 1 ? `x${r.toFixed(1)}` : `x${r.toFixed(3)}`
}
/** Waveforms of i13-2 at time t (seconds): signal, error and sum, volts. */
export function groundWave(g: GroundState, t: number): { sig: number; err: number; sum: number } {
  const ph = Math.sin((2 * Math.PI * t) / 1e-3)
  const e = groundResult(g).e
  return { sig: g.vsig * ph, err: e * ph, sum: (g.vsig + e) * ph }
}

/* ───────────────────────── f13-4: gain and bandwidth budget ───────────────────────── */

export const BUDGET = { mixerIn: 10e3, mixerRf: 100e3, channels: 3, lineRin: 10e3, lineRf: 10e3, micRin: 1e3, micRf: 39e3 } as const
export const inverting = (rin: number, rf: number): number => -rf / rin
export const mixerGain = (): number => -BUDGET.mixerRf / BUDGET.mixerIn
/** Full-setting gain of a path, inverting stage x inverting mixer, volume pot at top. */
export const pathGain = (rin: number, rf: number): number => inverting(rin, rf) * mixerGain()
export const toDb = (a: number): number => 20 * Math.log10(Math.abs(a))
/** Noise gain of an inverting stage: 1 + Rf/Rin. */
export const noiseGain = (rin: number, rf: number): number => 1 + rf / rin
/** Summer noise gain with n equal input resistors in parallel. */
export const mixerNoiseGain = (n = BUDGET.channels): number => 1 + BUDGET.mixerRf / (BUDGET.mixerIn / n)
/** Bandwidth ceiling GBW / noise gain. */
export const bandwidthLimit = (gbw: number, ng: number): number => gbw / ng
/** High-pass corner of a coupling capacitor into the stage's input resistance plus the source resistance. */
export const couplingCorner6 = (c: number, rin: number, rsource: number): number => 1 / (2 * Math.PI * (rin + rsource) * c)
