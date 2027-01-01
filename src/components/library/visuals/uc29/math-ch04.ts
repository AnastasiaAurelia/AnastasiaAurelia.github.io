/** UC29 chapter 4 — pure mathematics for f4-1…f4-5, i4-1 (load-line explorer) and i4-2 (bump and shrink). */

/* ───────────────────────── device curves (f4-1) ───────────────────────── */

/** Expo Dweeb i = a e^{b v}. */
export const expoDweeb = (v: number, a = 0.25, b = 1): number => a * Math.exp(b * v)

/** Exponential diode current in mA, I_S = 1e-14 A, thermal voltage 25 mV. */
export const diodeMa = (v: number): number => 1e-14 * (Math.exp(v / 0.025) - 1) * 1000

/** Diode-connected MOSFET, K mA/V², V_T V: current in mA. */
export const mosDiodeMa = (v: number, K = 2, VT = 1): number => (v < VT ? 0 : (K / 2) * (v - VT) ** 2)

/** Piecewise-linear Zener of Homework 4 (A, V). */
export const zenerPwl = (v: number): number => (v > 0.6 ? v - 0.6 : v < -5 ? v + 5 : 0)

/* ───────────────────────── load-line solver (f4-2, i4-1) ───────────────────────── */

export type Device = 'expo' | 'square'

export interface LoadParams {
  device: Device
  V: number
  R: number
  /** Expo Dweeb */
  a: number
  b: number
  /** square law */
  K: number
  VT: number
}

export const EXPO_DEFAULT: LoadParams = { device: 'expo', V: 1, R: 1, a: 0.25, b: 1, K: 2, VT: 1 }
export const SQUARE_DEFAULT: LoadParams = { device: 'square', V: 5, R: 1, a: 0.25, b: 1, K: 2, VT: 1 }

/** Device law f(v): A for the Expo Dweeb, mA for the square-law device. */
export function deviceI(p: LoadParams, v: number): number {
  return p.device === 'expo' ? p.a * Math.exp(p.b * v) : v < p.VT ? 0 : (p.K / 2) * (v - p.VT) ** 2
}

/** Slope f'(v). */
export function deviceSlope(p: LoadParams, v: number): number {
  return p.device === 'expo' ? p.a * p.b * Math.exp(p.b * v) : v < p.VT ? 0 : p.K * (v - p.VT)
}

export interface OperatingPoint {
  v: number
  i: number
  /** device power v i */
  p: number
  /** incremental resistance 1/f'(v); null = open circuit (slope 0) */
  rd: number | null
  /** static resistance v/i; null = undefined (i = 0) */
  rs: number | null
  off: boolean
  /** v < 0 with i > 0: the device delivers power */
  delivering: boolean
}

/**
 * h(v) = (v − V)/R + f(v) = 0. Square law: closed form. Expo Dweeb: bisection on [min(V,0) − 10, max(V,0) + 10]
 * followed by Newton polishing (h is strictly increasing, so the root is unique).
 */
export function solveLoad(p: LoadParams): OperatingPoint {
  let v: number
  if (p.device === 'square') {
    if (p.V <= p.VT) v = p.V
    else {
      const KR = p.K * p.R
      v = p.VT + (-1 + Math.sqrt(1 + 2 * KR * (p.V - p.VT))) / KR
    }
  } else {
    const h = (x: number) => (x - p.V) / p.R + deviceI(p, x)
    let lo = Math.min(p.V, 0) - 10
    let hi = Math.max(p.V, 0) + 10
    for (let k = 0; k < 200; k++) {
      const mid = (lo + hi) / 2
      if (h(mid) > 0) hi = mid
      else lo = mid
    }
    v = (lo + hi) / 2
    for (let k = 0; k < 20; k++) {
      const d = 1 / p.R + deviceSlope(p, v)
      const step = h(v) / d
      v -= step
      if (Math.abs(step) < 1e-13) break
    }
  }
  const i = deviceI(p, v)
  const slope = deviceSlope(p, v)
  const off = p.device === 'square' && p.V <= p.VT
  return {
    v,
    i,
    p: v * i,
    rd: slope > 0 ? 1 / slope : null,
    rs: Math.abs(i) > 1e-12 ? v / i : null,
    off,
    delivering: p.device === 'expo' && v < 0 && i > 0,
  }
}

/** Axis ranges including the two intercepts (0, V/R), (V, 0) and the operating point with a 15% margin. */
export function autoRange(p: LoadParams, op: OperatingPoint): { x: [number, number]; y: [number, number] } {
  const xs = [0, p.V, op.v]
  const ys = [0, p.V / p.R, op.i]
  const pad = (arr: number[]): [number, number] => {
    const lo = Math.min(...arr)
    const hi = Math.max(...arr)
    const span = hi - lo || 1
    return [lo - 0.15 * span, hi + 0.15 * span]
  }
  return { x: pad(xs), y: pad(ys) }
}

/* ───────────────────────── f4-3 / i4-2: sinusoid through the exponential ───────────────────────── */

/** Lecture example numbers of f4-3 (V_D = 0, A = 1 V, a = 0.25 A, b = 1/V). */
export function projectionExample() {
  const f = (v: number) => 0.25 * Math.exp(v)
  return {
    inputs: [0, 1, 0, -1],
    outputs: [0, 1, 0, -1].map(f),
    above: f(1) - 0.25,
    below: 0.25 - f(-1),
    /** half peak-to-peak, the amplitude of the undistorted comparison sinusoid */
    halfSwing: (f(1) - f(-1)) / 2,
  }
}

export type BumpDevice = 'lecture' | 'diode'

export interface BumpParams {
  device: BumpDevice
  VD: number
  A: number
}

/** Lecture device: a = 0.25 A, b = 1/V (current in A). Diode-like: i = e^{40 (v − 0.7)} mA, i.e. a = 1e-3 e^{−28} A (current in mA). */
export const BUMP_DEVICE = {
  lecture: { a: 0.25, b: 1, unit: 'A', VD: 0, A: 1, vdMin: -1, vdMax: 1.5, vdStep: 0.01, aMin: 0.001, aMax: 1, aStep: 0.001 },
  diode: { a: Math.exp(-28), b: 40, unit: 'mA', VD: 0.7, A: 0.01, vdMin: 0.6, vdMax: 0.8, vdStep: 0.001, aMin: 0.0001, aMax: 0.05, aStep: 0.0001 },
} as const

export interface BumpResult {
  a: number
  b: number
  unit: string
  ID: number
  slope: number
  rd: number
  pos: number
  neg: number
  asym: number
  /** linear-prediction error at the positive peak, percent */
  errPct: number
  /** second-harmonic estimate bA/4, percent */
  hd2: number
  bA: number
  /** bA > 5: linear prediction meaningless */
  far: boolean
}

export function bump(p: BumpParams): BumpResult {
  const d = BUMP_DEVICE[p.device]
  const bA = d.b * p.A
  const ID = d.a * Math.exp(d.b * p.VD)
  const pos = ID * (Math.exp(bA) - 1)
  const neg = ID * (1 - Math.exp(-bA))
  return {
    a: d.a,
    b: d.b,
    unit: d.unit,
    ID,
    slope: d.b * ID,
    rd: 1 / (d.b * ID),
    pos,
    neg,
    asym: neg > 0 ? pos / neg : NaN,
    errPct: ((Math.exp(bA) - 1 - bA) / bA) * 100,
    hd2: (bA / 4) * 100,
    bA,
    far: bA > 5,
  }
}

export const bumpExact = (p: BumpParams, wt: number): number => {
  const d = BUMP_DEVICE[p.device]
  return d.a * Math.exp(d.b * (p.VD + p.A * Math.sin(wt)))
}
export const bumpLinear = (p: BumpParams, wt: number): number => {
  const d = BUMP_DEVICE[p.device]
  const ID = d.a * Math.exp(d.b * p.VD)
  return ID * (1 + d.b * p.A * Math.sin(wt))
}

/* ───────────────────────── f4-4: tangent versus curve ───────────────────────── */

/** I_D = 1 mA, b = 40/V; v_d in mV. */
export const tangentCurve = (vdMv: number): number => Math.exp(0.04 * vdMv)
export const tangentLine = (vdMv: number): number => 1 + 0.04 * vdMv

/* ───────────────────────── f4-5: three-step small-signal circuit ───────────────────────── */

export function smallSignalExample(V = 5, R = 1, K = 2, VT = 1) {
  const op = solveLoad({ device: 'square', V, R, a: 0, b: 0, K, VT })
  const rd = 1 / (K * (op.v - VT))
  return { VD: op.v, ID: op.i, rd, ratio: rd / (R + rd) }
}
