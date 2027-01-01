/**
 * UC29 chapter 13 — pure mathematics for f13-1 … f13-3, i13-1 and i13-2 (energy, power and CMOS).
 * Energies in joules, power in watts, time in seconds unless stated.
 */

/* ───────────── charging a capacitor through a resistor (f13-1, i13-1) ───────────── */

export interface Ledger {
  /** x = e^(−T1/τ). */
  x: number
  /** Energies in units of CV²: supplied, stored, dissipated. */
  es: number
  ec: number
  er: number
}

/** Energy ledger in units of CV² after charging for u = T1/τ time constants (u ≥ 0). */
export function ledgerUnits(u: number): Ledger {
  const x = Math.exp(-Math.max(0, u))
  return { x, es: 1 - x, ec: 0.5 * (1 - x) ** 2, er: 0.5 * (1 - x * x) }
}

export interface Charge {
  tau: number
  u: number
  x: number
  CV2: number
  Es: number
  Ec: number
  Er: number
  /** E_R / E_S = (1 + x)/2 ; null when nothing has been supplied (T1 = 0). */
  rFrac: number | null
  /** Peak resistor power V²/R (at t = 0). */
  pPeak: number
  /** Exact (floating-point) residual E_S − E_C − E_R. */
  residual: number
}

export interface ChargeParams {
  R: number
  C: number
  V: number
  /** T1 in units of τ. */
  u: number
}

export function charge({ R, C, V, u }: ChargeParams): Charge {
  const tau = R * C
  const L = ledgerUnits(u)
  const CV2 = C * V * V
  const Es = CV2 * L.es
  const Ec = CV2 * L.ec
  const Er = CV2 * L.er
  return { tau, u, x: L.x, CV2, Es, Ec, Er, rFrac: Es > 0 ? (1 + L.x) / 2 : null, pPeak: (V * V) / R, residual: Es - Ec - Er }
}

/** Capacitor voltage v_C(t) = V(1 − e^(−t/τ)). */
export const vCap = (V: number, tau: number, t: number): number => V * (1 - Math.exp(-t / tau))
/** Resistor power in units of V²/R: e^(−2t/τ). */
export const pRes = (tau: number, t: number): number => Math.exp((-2 * t) / tau)
/** Source power in units of V²/R: e^(−t/τ). */
export const pSrc = (tau: number, t: number): number => Math.exp(-t / tau)

/** "0.00e0" for a residual that is rounding noise relative to `scale`, else a 2-decimal exponent form. */
export function residualText(res: number, scale: number): string {
  if (!Number.isFinite(res) || Math.abs(res) <= 1e-9 * Math.max(scale, 1e-300)) return '0.00e0'
  return res.toExponential(2).replace('e+', 'e').replace('-', '−')
}

/** The time axis holds more than 1000 time constants: τ is too small to draw. (Unreachable with T1 ≤ 10 τ; guarded.) */
export const tauTiny = (axisSpan: number, tau: number): boolean => !(tau > 0) || axisSpan / tau > 1000

/* ───────────── SI formatting ───────────── */

const PREFIX: [number, string][] = [
  [1e12, 'T'],
  [1e9, 'G'],
  [1e6, 'M'],
  [1e3, 'k'],
  [1, ''],
  [1e-3, 'm'],
  [1e-6, 'µ'],
  [1e-9, 'n'],
  [1e-12, 'p'],
  [1e-15, 'f'],
]

/** Value with an SI prefix so that the mantissa lies in [1, 1000) and `digits` significant figures: "125.0 kW". 0 → "0.000 W". */
export function si(v: number, unit: string, digits = 4): string {
  if (!Number.isFinite(v)) return `— ${unit}`
  if (v === 0) return `${(0).toFixed(Math.max(0, digits - 1))} ${unit}`
  const a = Math.abs(v)
  let [scale, p] = PREFIX.find(([s]) => a >= s * 0.9999999) ?? PREFIX[PREFIX.length - 1]
  let m = a / scale
  // rounding can push 999.96 to 1000.0: move up one prefix
  if (Number(m.toPrecision(digits)) >= 1000) {
    const i = PREFIX.findIndex(([s]) => s === scale)
    if (i > 0) [scale, p] = PREFIX[i - 1]
    m = a / scale
  }
  const mag = Math.floor(Math.log10(Number(m.toPrecision(digits))))
  const dec = Math.max(0, digits - 1 - mag)
  return `${v < 0 ? '−' : ''}${m.toFixed(dec)} ${p}${unit}`
}

/* ───────────── chip power (i13-2) ───────────── */

export interface ChipParams {
  N: number
  f: number
  /** Load capacitance per gate, farads. */
  C: number
  VS: number
  RL: number
  /** Activity: fraction of gates that switch each cycle. */
  alpha: number
  /** Leakage per gate (CMOS only), watts. */
  leak: number
}

export interface ChipPower {
  /** Pull-up design: static part, dynamic part, total. */
  pullStatic: number
  pullDyn: number
  pullTotal: number
  /** Pull-up with R_L raised by `REMEDY`: static, dynamic, total. */
  remedyStatic: number
  remedyTotal: number
  cmosDyn: number
  cmosLeak: number
  cmos: number
  /** Pull-up total / CMOS; null when CMOS power is 0. */
  ratio: number | null
  /** Energy per gate per cycle C·V_S². */
  ePerCycle: number
}

/** The lecture's remedy: a pull-up resistor 8 times larger (Section 13.5). */
export const REMEDY = 8
export const CHIP_DEFAULT: ChipParams = { N: 1e8, f: 1e9, C: 0.1e-15, VS: 5, RL: 1e4, alpha: 1, leak: 0 }
/** Spec: the model is only used for V_S ≥ 0.5 V. */
export const VS_MIN = 0.5

export function chipPower(p: ChipParams): ChipPower {
  const pullStatic = (p.N * p.VS * p.VS) / (2 * p.RL)
  const pullDyn = p.N * p.alpha * p.C * p.VS * p.VS * p.f
  const cmosLeak = p.N * p.leak
  const cmos = pullDyn + cmosLeak
  const remedyStatic = pullStatic / REMEDY
  return {
    pullStatic,
    pullDyn,
    pullTotal: pullStatic + pullDyn,
    remedyStatic,
    remedyTotal: remedyStatic + pullDyn,
    cmosDyn: pullDyn,
    cmosLeak,
    cmos,
    ratio: cmos > 0 ? (pullStatic + pullDyn) / cmos : null,
    ePerCycle: p.C * p.VS * p.VS,
  }
}

/** Reference lines of i13-2. */
export const AIR_COOLED_W = 100
export const HANDHELD_W = 5

/* ───────────── temperature rise (f13-3) ───────────── */

/** Rule ΔT = k V_S² f with k fixed by step 1 (10 K at 200 V²·kHz): 0.05 K/(V²·kHz). V in volts, f in kHz. */
export const K_TEMP = 10 / 200
export const tempRise = (VS: number, fKHz: number): number => K_TEMP * VS * VS * fKHz

export const DEMO_STEPS = [
  { step: 1, VS: 10, f: 2 },
  { step: 2, VS: 10, f: 8 },
  { step: 3, VS: 5, f: 8 },
  { step: 4, VS: 15, f: 100 },
] as const
