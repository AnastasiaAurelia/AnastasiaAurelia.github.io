/**
 * UC05 chapter 4 — pure mathematics for f4-1 … f4-5, i4-1 (complex exponential explorer) and i4-2
 * (sinusoidal identity a cos ωt + b sin ωt = A cos(ωt − φ)).
 */

export type Pt = [number, number]
export type Cx = [number, number]

export const TAU = 2 * Math.PI

/* ───────────────────────── complex arithmetic ───────────────────────── */

export const cadd = (z: Cx, w: Cx): Cx => [z[0] + w[0], z[1] + w[1]]
export const cmul = (z: Cx, w: Cx): Cx => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]]
/** Multiplication by i: a quarter turn counterclockwise, (x, y) ↦ (−y, x). */
export const mulI = (z: Cx): Cx => [-z[1], z[0]]
export const modulus = (z: Cx): number => Math.hypot(z[0], z[1])
/** Principal argument in (−π, π]; the argument of 0 is reported as 0. */
export function arg(z: Cx): number {
  if (z[0] === 0 && z[1] === 0) return 0
  const a = Math.atan2(z[1], z[0])
  return a <= -Math.PI ? Math.PI : a
}
/** Wraps an angle into (−π, π]. */
export function wrapPi(a: number): number {
  const w = a - TAU * Math.floor((a + Math.PI) / TAU)
  // floor puts the result in [−π, π); move −π to π so the interval is (−π, π]
  return w <= -Math.PI + 1e-12 ? Math.PI : w
}
/** e^(iθ) = (cos θ, sin θ). */
export const expI = (theta: number): Cx => [Math.cos(theta), Math.sin(theta)]

/* ───────────────────────── f4-1 ───────────────────────── */

export const F41_Z: Cx = [3, 2]
export const F41_W: Cx = [1, -4]
/** z, iz, i²z, i³z. */
export const F41_POWERS_OF_I: Cx[] = [0, 1, 2, 3].reduce<Cx[]>((acc) => [...acc, acc.length ? mulI(acc[acc.length - 1]) : F41_Z], [])
export const F41_RADIUS = Math.sqrt(13)

/* ───────────────────────── f4-2 ───────────────────────── */

export const F42_THETA = (2 * Math.PI) / 3
export const F42_P: Cx = expI(F42_THETA)

/* ───────────────────────── f4-3 ───────────────────────── */

export const F43_Z1: Cx = [1, -Math.sqrt(3)]
export const F43_Z2: Cx = [-2, 2]
export const F43_PRODUCT: Cx = cmul(F43_Z1, F43_Z2)

/* ───────────────────────── i4-1 ───────────────────────── */

export const I41_DEFAULT = { a: -0.3, b: 2, t: 3 }
export const I41_A_RANGE: [number, number] = [-1, 1]
export const I41_B_RANGE: [number, number] = [-8, 8]
export const I41_T_MAX = 10
/** The curve is sampled at this many equally spaced times on [0, T]. */
export const I41_SAMPLES = 1000
/** Half-width of the e^(wt)-plane window. */
export const I41_WINDOW = 3

/** e^((a + bi)t) = e^(at)(cos bt + i sin bt). */
export function expWt(a: number, b: number, t: number): Cx {
  const r = Math.exp(a * t)
  return [r * Math.cos(b * t), r * Math.sin(b * t)]
}

export interface ExpInfo {
  modulus: number
  /** b t reduced to (−π, π]. */
  arg: number
  x: number
  y: number
  /** 2π/|b|, or null when |b| < 0.05 (treated as b = 0 for the lap readouts only). */
  lap: number | null
  /** e^(2π a/|b|), or null with the lap. */
  lapFactor: number | null
  constantOne: boolean
}

export function expInfo(a: number, b: number, t: number): ExpInfo {
  const [x, y] = expWt(a, b, t)
  const tiny = Math.abs(b) < 0.05
  return {
    modulus: Math.exp(a * t),
    arg: wrapPi(b * t),
    x,
    y,
    lap: tiny ? null : TAU / Math.abs(b),
    lapFactor: tiny ? null : Math.exp((TAU * a) / Math.abs(b)),
    constantOne: a === 0 && b === 0,
  }
}

/**
 * The curve t ↦ e^(wt) on [0, T] at I41_SAMPLES + 1 equally spaced times, cut at the first sample that leaves the
 * square window [−3, 3]². `leaves` is true when a sample was cut, i.e. the curve continues outside the window.
 */
export function expCurve(a: number, b: number, T: number, window = I41_WINDOW, n = I41_SAMPLES): { pts: Pt[]; leaves: boolean } {
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const [x, y] = expWt(a, b, (T * i) / n)
    if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > window || Math.abs(y) > window) return { pts, leaves: true }
    pts.push([x, y])
  }
  return { pts, leaves: false }
}

/** Re(e^(wt)) = e^(at) cos(bt). */
export const realPart = (a: number, b: number, t: number): number => Math.exp(a * t) * Math.cos(b * t)

/* ───────────────────────── f4-4 ───────────────────────── */

/** The n solutions of z^n = w: modulus |w|^(1/n), angles (arg w + 2πk)/n, k = 0 … n − 1. */
export function nthRoots(w: Cx, n: number): Cx[] {
  const r = Math.pow(modulus(w), 1 / n)
  const th = arg(w)
  return Array.from({ length: n }, (_, k) => {
    const a = (th + TAU * k) / n
    return [r * Math.cos(a), r * Math.sin(a)] as Cx
  })
}
export const F44_SIXTH = nthRoots([1, 0], 6)
export const F44_CUBE_OF_MINUS_8 = [0, 1, 2].map((k) => {
  // listed in the order of the figure: 2e^(iπ/3), 2e^(iπ), 2e^(i5π/3)
  const a = Math.PI / 3 + (2 * Math.PI * k) / 3
  return [2 * Math.cos(a), 2 * Math.sin(a)] as Cx
})
/** z^n by repeated multiplication (to check the roots). */
export function cpow(z: Cx, n: number): Cx {
  let out: Cx = [1, 0]
  for (let i = 0; i < n; i++) out = cmul(out, z)
  return out
}

/* ───────────────────────── f4-5 ───────────────────────── */

export const F45 = { A: 3, w: 2, phi: Math.PI / 3 }
export const f45 = (t: number): number => F45.A * Math.cos(F45.w * t - F45.phi)
export const f45Ref = (t: number): number => F45.A * Math.cos(F45.w * t)
export const F45_LAG = F45.phi / F45.w
export const F45_PERIOD = TAU / F45.w
/** Zeros of the solid curve nearest the first peak: τ ± P/4. */
export const F45_ZEROS: [number, number] = [F45_LAG - F45_PERIOD / 4, F45_LAG + F45_PERIOD / 4]

/* ───────────────────────── i4-2 ───────────────────────── */

export const I42_DEFAULT = { a: 3, b: 4, omega: 2 }

export interface SinusoidInfo {
  /** A = √(a² + b²). */
  A: number
  /** φ = atan2(b, a) in (−π, π]; 0 when a = b = 0. */
  phi: number
  phiDeg: number
  /** τ = φ/ω, which lies in (−P/2, P/2]. */
  tau: number
  period: number
  zero: boolean
}

export function sinusoidInfo(a: number, b: number, omega: number): SinusoidInfo {
  const zero = a === 0 && b === 0
  const phi = zero ? 0 : arg([a, b])
  return { A: Math.hypot(a, b), phi, phiDeg: (phi * 180) / Math.PI, tau: phi / omega, period: TAU / omega, zero }
}

export const sinusoidSum = (a: number, b: number, omega: number, t: number): number => a * Math.cos(omega * t) + b * Math.sin(omega * t)
export const sinusoidForm = (a: number, b: number, omega: number, t: number): number => {
  const s = sinusoidInfo(a, b, omega)
  return s.A * Math.cos(omega * t - s.phi)
}

const num = (v: number, d: number): string => (v < 0 && Number(Math.abs(v).toFixed(d)) !== 0 ? '−' : '') + Math.abs(v).toFixed(d)

/** "a cos(ω t) + b sin(ω t) = A cos(ω t − φ)" with a, b, ω at one decimal and A, φ at four (signs written out, true minus). */
export function formulaLine(a: number, b: number, omega: number): string {
  const s = sinusoidInfo(a, b, omega)
  const w = num(omega, 1)
  const bTerm = `${b < 0 ? '−' : '+'} ${Math.abs(b).toFixed(1)}`
  const left = `${num(a, 1)} cos(${w} t) ${bTerm} sin(${w} t)`
  if (s.zero) return `${left} = 0 (the zero function)`
  const phaseSign = s.phi < 0 ? '+' : '−'
  return `${left} = ${s.A.toFixed(4)} cos(${w} t ${phaseSign} ${Math.abs(s.phi).toFixed(4)})`
}

/** Time of the first maximum of the sum inside [0, P): τ reduced modulo the period. */
export function firstMax(a: number, b: number, omega: number): number {
  const s = sinusoidInfo(a, b, omega)
  return ((s.tau % s.period) + s.period) % s.period
}
