/** UC31 chapter 7 — pure maths: long-tailed pair, tails, half-circuit gains, output stages, classes, crossover distortion. */

export const VT = 0.026

/* ─────────────────────────── f7-1 / i7-1: the long-tailed pair ─────────────────────────── */

/** Collector currents of the bare pair (R_E = 0), same units as `ix`. I_C1 = I_X/(1+e^{-v_d/V_T}). */
export function bareCurrents(vdMv: number, ix: number): [number, number] {
  const x = vdMv / (VT * 1e3)
  return [ix / (1 + Math.exp(-x)), ix / (1 + Math.exp(x))]
}

/** I_C1 - I_C2 = I_X tanh(v_d / 2V_T) for the bare pair. */
export const bareDifference = (vdMv: number, ix: number): number => ix * Math.tanh(vdMv / (2 * VT * 1e3))

/**
 * Large-signal solution with emitter resistors: solve v_d = V_T ln(I1/I2) + (I1 - I2) R_E, I1 + I2 = I_X, by bisection.
 * `ix` in A, `re` in Ω, `vdMv` in mV; returns [I1, I2] in A. The smaller current is computed as I_X − I1 for I1 > I_X/2 and
 * the other way round otherwise, so it keeps full relative precision.
 */
export function pairCurrents(vdMv: number, ix: number, re: number): [number, number] {
  const vd = vdMv * 1e-3
  // Work with the larger current L in [I_X/2, I_X): f(L) = V_T ln(L/(I_X - L)) + (2L - I_X) R_E - |v_d| increases with L.
  const target = Math.abs(vd)
  let lo = ix / 2
  let hi = ix
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2
    const small = ix - mid
    const f = small <= 0 ? Infinity : VT * Math.log(mid / small) + (2 * mid - ix) * re - target
    if (f > 0) hi = mid
    else lo = mid
  }
  const big = (lo + hi) / 2
  const small = ix - big
  return vd >= 0 ? [big, small] : [small, big]
}

export type TailKind = 'resistor' | 'mirror' | 'source'
export const TAIL_OPTIONS: { value: TailKind; label: string }[] = [
  { value: 'resistor', label: '15 kΩ resistor' },
  { value: 'mirror', label: 'Current mirror' },
  { value: 'source', label: 'Transistor current source' },
]
export const RC_LOAD = 12e3
const MIRROR_IOUT = 1.0693095526037213e-3

export interface Tail {
  /** tail current, A */
  ix: number
  /** small-signal tail resistance, Ω */
  rTail: number
}

export function tailFor(kind: TailKind, re: number): Tail {
  if (kind === 'resistor') return { ix: 14.3 / (15e3 + re / 2), rTail: 15e3 }
  // Early-corrected mirror output (1.069 mA, unrounded as in ch07_verify.py) and r_o = V_A/I = 93.5 kΩ at V_A = 100 V.
  if (kind === 'mirror') return { ix: MIRROR_IOUT, rTail: 100 / MIRROR_IOUT }
  return { ix: 0.918e-3, rTail: 2.96e6 }
}

export interface PairGains {
  ix: number
  re: number
  ad: number
  acm: number
  cmrr: number
  cmrrDb: number
}

/** r_e = V_T/(I_X/2); A_d = -R_C/(2(r_e+R_E)); A_cm = -R_C/(r_e+R_E+2R_tail); CMRR = |A_d/A_cm|. */
export function pairGains(kind: TailKind, rE: number, rc = RC_LOAD): PairGains {
  const t = tailFor(kind, rE)
  const re = VT / (t.ix / 2)
  const ad = -rc / (2 * (re + rE))
  const acm = -rc / (re + rE + 2 * t.rTail)
  const cmrr = Math.abs(ad / acm)
  return { ix: t.ix, re, ad, acm, cmrr, cmrrDb: 20 * Math.log10(cmrr) }
}

export interface PairState {
  vd: number
  rE: number
  tail: TailKind
}
export const PAIR_DEFAULT: PairState = { vd: 10, rE: 470, tail: 'resistor' }

export interface PairReadout extends PairGains {
  i1: number
  i2: number
  diff: number
}
export function pairReadout(s: PairState): PairReadout {
  const g = pairGains(s.tail, s.rE)
  const [i1, i2] = pairCurrents(s.vd, g.ix, s.rE)
  return { ...g, i1, i2, diff: i1 - i2 }
}

/** The six bars of f7-4, in spec order. */
export const CMRR_CASES: { tail: TailKind; rE: number }[] = [
  { tail: 'resistor', rE: 470 },
  { tail: 'resistor', rE: 0 },
  { tail: 'mirror', rE: 470 },
  { tail: 'mirror', rE: 0 },
  { tail: 'source', rE: 470 },
  { tail: 'source', rE: 0 },
]

/** Current-mirror numbers of f7-3. */
export const MIRROR = { iref: 14.3 / 15, ioutIdeal: 14.3 / 15 / (1 + 2 / 200), earlyFactor: (1 + 14.08 / 100) / (1 + 0.7 / 100), ioutEarly: 1.069 }

/* ─────────────────────────── output stages ─────────────────────────── */

/** Drive voltage needed for output v_out: v_d = v_out + V_T asinh(v_out / (2 I_q R_L)). */
export const stageDrive = (vout: number, iq: number, rl: number): number => vout + VT * Math.asinh(vout / (2 * iq * rl))

/** Bare Class B: dead zone |v_d| < 0.65 V, then a line of slope 1. */
export function classB(vd: number, vgamma = 0.65): number {
  if (Math.abs(vd) <= vgamma) return 0
  return vd > 0 ? vd - vgamma : vd + vgamma
}

/** Slope at the origin of the biased stage: 1/(1 + V_T/(2 I_q R_L)). */
export const originSlope = (iq: number, rl: number): number => 1 / (1 + VT / (2 * iq * rl))

/** Efficiency of Class B, (π/4) x, and Class A with the bias following the amplitude, x/4. */
export const effB = (x: number): number => (Math.PI / 4) * x
export const effA = (x: number): number => x / 4
/** Class B heat in one transistor, normalised to V_CC²/(π² R_L): π x − (π²/4) x². */
export const heatB = (x: number): number => Math.PI * x - (Math.PI * Math.PI * x * x) / 4

/** Mean of sqrt(i_L² + 4 I_q²) over a cycle for i_L = ip sin θ (midpoint rule). */
function meanSupplyCurrent(ip: number, iq: number, n = 4096): number {
  let s = 0
  for (let k = 0; k < n; k++) {
    const il = ip * Math.sin((2 * Math.PI * (k + 0.5)) / n)
    s += Math.sqrt(il * il + 4 * iq * iq)
  }
  return s / n
}

/** Class AB efficiency at x = V_p/V_CC (sine output), R_L in Ω, I_q in A. */
export function effAB(x: number, vcc = 12, rl = 100, iq = 5e-3): number {
  const vp = x * vcc
  const pout = (vp * vp) / (2 * rl)
  const ps = vcc * meanSupplyCurrent(vp / rl, iq)
  return ps > 0 ? pout / ps : 0
}

/* ─────────────────────────── i7-2: crossover distortion ─────────────────────────── */

export const VCC7 = 12
export const SAMPLES7 = 2048

export interface CrossState {
  vp: number
  iqMa: number
  feedback: boolean
  a: number
  rl: number
}
export const CROSS_DEFAULT: CrossState = { vp: 1, iqMa: 0.05, feedback: false, a: 500, rl: 100 }
export const CLOSED_LOOP_GAIN = 10.1

/** Bisection for v_out in (-50, 50) of a strictly increasing function g; null when the root is not bracketed. */
function bisect(g: (v: number) => number): number | null {
  let lo = -50
  let hi = 50
  if (!(g(lo) <= 0) || !(g(hi) >= 0)) return null
  for (let k = 0; k < 70; k++) {
    const mid = (lo + hi) / 2
    if (g(mid) > 0) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

export interface CrossResult {
  theta: number[]
  /** input sine (drive, or source scaled by the closed-loop gain) */
  drive: number[]
  out: number[]
  /** harmonic amplitudes h1..h10 (index 0 = fundamental), V */
  harmonics: number[]
  /** THD in percent */
  thd: number
  peak: number
  pout: number
  psupply: number
  efficiency: number
}

export function crossover(s: CrossState, n = SAMPLES7): CrossResult | null {
  const iq = s.iqMa * 1e-3
  const out: number[] = []
  const drive: number[] = []
  const theta: number[] = []
  for (let k = 0; k < n; k++) {
    const th = (2 * Math.PI * k) / n
    const sn = Math.sin(th)
    let vo: number | null
    if (!s.feedback) {
      const vd = s.vp * sn
      vo = bisect((v) => stageDrive(v, iq, s.rl) - vd)
      drive.push(vd)
    } else {
      const vs = (s.vp / CLOSED_LOOP_GAIN) * sn
      vo = bisect((v) => stageDrive(v, iq, s.rl) - s.a * (vs - v / CLOSED_LOOP_GAIN))
      drive.push(s.vp * sn)
    }
    if (vo === null || !Number.isFinite(vo)) return null
    theta.push(th)
    out.push(vo)
  }
  // harmonics from a direct DFT (exact for the 2048-point cycle)
  const harmonics: number[] = []
  for (let h = 1; h <= 10; h++) {
    let re = 0
    let im = 0
    for (let k = 0; k < n; k++) {
      re += out[k] * Math.cos((2 * Math.PI * h * k) / n)
      im -= out[k] * Math.sin((2 * Math.PI * h * k) / n)
    }
    harmonics.push((2 * Math.hypot(re, im)) / n)
  }
  let rest = 0
  for (let h = 1; h < 10; h++) rest += harmonics[h] ** 2
  const thd = harmonics[0] > 0 ? (100 * Math.sqrt(rest)) / harmonics[0] : 0
  let peak = -Infinity
  let sq = 0
  let isum = 0
  for (const v of out) {
    peak = Math.max(peak, v)
    sq += v * v
    isum += Math.sqrt((v / s.rl) ** 2 + 4 * iq * iq)
  }
  const pout = sq / n / s.rl
  const psupply = (VCC7 * isum) / n
  return { theta, drive, out, harmonics, thd, peak, pout, psupply, efficiency: psupply > 0 ? (100 * pout) / psupply : 0 }
}

/* ─────────────────────────── f7-9: compound pairs ─────────────────────────── */

export const compoundBeta = (b1: number, b2: number): number => b1 + b2 + b1 * b2
