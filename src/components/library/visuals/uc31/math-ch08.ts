/** UC31 chapter 8 — pure maths: open-loop transfer, loop gain, closed-loop gain, impedances, saturating amplifier, frequency curves. */

export const A_OL = 200_000
export const VSAT = 13

/** f8-1: v_out = clip(A v_d, ±13). v_d in volts. */
export const openLoopOut = (vd: number, a = A_OL, vsat = VSAT): number => Math.max(-vsat, Math.min(vsat, a * vd))

/* ─────────────────────────── i8-1: loop-gain explorer ─────────────────────────── */

export type Config = 'noninv' | 'inv'
export interface LoopState {
  a: number
  /** kΩ */
  r1: number
  /** kΩ */
  r2: number
  config: Config
}
export const LOOP_DEFAULT: LoopState = { a: 100_000, r1: 1, r2: 99, config: 'noninv' }
export const RID = 2e6
export const RO = 75

export interface LoopResult {
  beta: number
  loop: number
  loopDb: number
  feedbackFactor: number
  gIdeal: number
  gain: number
  /** percent; null when the ideal gain is zero */
  errorPct: number | null
  vdMicro: number
  sens: number
  rinCl: number
  routCl: number
  /** R2 = 0 special cases */
  follower: boolean
  zeroGain: boolean
}

export function loopResult(s: LoopState): LoopResult {
  const beta = s.r1 / (s.r1 + s.r2)
  const loop = s.a * beta
  const ff = 1 + loop
  const ratio = s.r2 / s.r1
  const noninv = s.config === 'noninv'
  const gIdeal = noninv ? 1 + ratio : -ratio
  const gain = noninv ? s.a / ff : -ratio / (1 + 1 / loop)
  const zeroGain = !noninv && s.r2 === 0
  return {
    beta,
    loop,
    loopDb: 20 * Math.log10(loop),
    feedbackFactor: ff,
    gIdeal,
    gain,
    errorPct: zeroGain ? null : (gain / gIdeal - 1) * 100,
    vdMicro: (1 / s.a) * 1e6,
    sens: 1 / ff,
    rinCl: noninv ? RID * ff : s.r1 * 1e3,
    routCl: RO / ff,
    follower: noninv && s.r2 === 0,
    zeroGain,
  }
}

/** |G| for a given open-loop gain with fixed resistors (plot curve). */
export const gainAt = (s: LoopState, a: number): number => Math.abs(loopResult({ ...s, a }).gain)

/** Value with an SI prefix and `n` significant figures, trailing zeros kept: 2.00 GΩ, 74.9 mΩ. */
export function prefixed(v: number, unit: string, n = 3): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return `0 ${unit}`
  const table: [number, string][] = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n']]
  const a = Math.abs(v)
  const [k, p] = table.find(([f]) => a >= f * 0.9995) ?? table[table.length - 1]
  const x = v / k
  const mag = Math.floor(Math.log10(Math.abs(Number(x.toPrecision(n)))))
  const d = Math.max(0, n - 1 - mag)
  return `${x.toFixed(d)} ${p}${unit}`
}

/* ─────────────────────────── f8-2 / f8-3 / f8-4 numbers ─────────────────────────── */

export const closedLoopGain = (a: number, beta: number): number => a / (1 + a * beta)

/** Three points (resistance from the input end in kΩ, volts) of the chain input → junction → output. */
export const chainPoints = (vin: number, vj: number, vout: number, rin = 10, rtot = 78): [number, number][] => [[0, vin], [rin, vj], [rtot, vout]]

export const invertingOut = (vin: number, rin: number, rf: number): number => (-rf / rin) * vin

export interface AdderNumbers {
  i1: number
  i2: number
  ifb: number
  vout: number
}
export function adder(v1 = 1.2, r1 = 10e3, v2 = -3, r2 = 39e3, rf = 20e3): AdderNumbers {
  const i1 = v1 / r1
  const i2 = v2 / r2
  const ifb = i1 + i2
  return { i1, i2, ifb, vout: -rf * ifb }
}

export const diffAmp = (v1: number, v2: number, rf = 100e3, r1 = 10e3): number => (rf / r1) * (v2 - v1)

export interface InAmpNumbers {
  i: number
  vo1: number
  vo2: number
  vout: number
}
export function inAmp(v1 = 2, v2 = 2.01, rg = 820, r = 20e3, r3 = 10e3, r4 = 20e3): InAmpNumbers {
  const i = (v2 - v1) / rg
  const vo1 = v1 - i * r
  const vo2 = v2 + i * r
  return { i, vo1, vo2, vout: (r4 / r3) * (vo2 - vo1) }
}

/* ─────────────────────────── f8-5: single-supply AC-coupled inverting amplifier ─────────────────────────── */

export const hp = (f: number, fc: number): number => f / Math.sqrt(f * f + fc * fc)
export const F_IN = 1 / (2 * Math.PI * 1e-6 * 10e3)
export const F_OUT = 1 / (2 * Math.PI * 4.7e-6 * 10e3)
export const singleSupplyDb = (f: number): number => 20 * Math.log10(10 * hp(f, F_IN) * hp(f, F_OUT))

/** -3 dB frequency of two cascaded first-order high-pass corners: x⁴ − (a²+b²)x² − a²b² = 0. */
export function cascadedCorner(f1: number, f2: number): number {
  const s = f1 * f1 + f2 * f2
  return Math.sqrt((s + Math.sqrt(s * s + 4 * f1 * f1 * f2 * f2)) / 2)
}

/* ─────────────────────────── f8-6: single-pole op-amp with feedback ─────────────────────────── */

export const F_POLE = 5
export const openLoopDb = (f: number): number => 20 * Math.log10(A_OL / Math.sqrt(1 + (f / F_POLE) ** 2))
export const closedLoopMag = (f: number, beta: number): number => A_OL / Math.sqrt((1 + A_OL * beta) ** 2 + (f / F_POLE) ** 2)
export const closedLoopDb = (f: number, beta: number): number => 20 * Math.log10(closedLoopMag(f, beta))
/** Closed-loop corner, Hz: f_p (1 + Aβ). */
export const closedLoopCorner = (beta: number): number => F_POLE * (1 + A_OL * beta)
/** |Aβ| at f. */
export const loopMagAt = (f: number, beta: number): number => (beta * A_OL) / Math.sqrt(1 + (f / F_POLE) ** 2)

/* ─────────────────────────── i8-2: a saturating amplifier inside a loop ─────────────────────────── */

export const VS_TANH = 13
export interface TanhState {
  a0: number
  gt: number
  vo: number
}
export const TANH_DEFAULT: TanhState = { a0: 1000, gt: 10, vo: 10 }

export const tanhAmp = (vd: number, a0: number): number => VS_TANH * Math.tanh((a0 * vd) / VS_TANH)
export const vdRange = (a0: number): number => (VS_TANH / a0) * Math.atanh(0.995)
export const incrementalGain = (a0: number, vo: number): number => a0 * (1 - (vo / VS_TANH) ** 2)

export interface TanhResult {
  beta: number
  ainc: number
  openDev: number
  g0: number
  ginc: number
  closedDev: number
  ff: number
  vin: number
  /** v_d at the marker on the open-loop curve */
  vdMarker: number
  exceeds: boolean
  nearSat: boolean
}
export function tanhResult(s: TanhState): TanhResult {
  const beta = 1 / s.gt
  const ainc = incrementalGain(s.a0, s.vo)
  const g0 = s.a0 / (1 + beta * s.a0)
  const ginc = ainc / (1 + beta * ainc)
  const vdMarker = (VS_TANH / s.a0) * Math.atanh(s.vo / VS_TANH)
  return {
    beta,
    ainc,
    openDev: (ainc / s.a0 - 1) * 100,
    g0,
    ginc,
    closedDev: (ginc / g0 - 1) * 100,
    ff: 1 + beta * s.a0,
    vin: vdMarker + beta * s.vo,
    vdMarker,
    exceeds: s.gt > s.a0,
    nearSat: s.vo > 12.35,
  }
}
/** Closed-loop curve point at open-loop input v_d: (v_in, v_out). */
export const closedLoopPoint = (vd: number, a0: number, beta: number): [number, number] => {
  const vo = tanhAmp(vd, a0)
  return [vd + beta * vo, vo]
}
