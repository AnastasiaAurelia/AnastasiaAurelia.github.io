/**
 * UC04 chapter 20 — pure mathematics for f20-1 … f20-3, i20-1 and i20-2 (the family of integral theorems, one solid in
 * three coordinate systems, Gauss's law, torque of a linear force field on a disc and a dumbbell, Faraday's law).
 */

const TWO_PI = 2 * Math.PI
/** Values that print as zero at `digits` decimals become exactly 0 (never "-0.000"). */
export const cleanZero = (v: number, digits = 3): number => (Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v)

/* ───────── f20-2: the solid above the cone z = √(x²+y²) and below z = 1 ───────── */

export const F202 = { volume: Math.PI / 3, footer: 'V = π/3 = 1.0472', point: { x: 0.5, y: 0.3 }, polar: { r: 0.6, thetaDeg: 30 }, phiDeg: [0, 20, 40] as const }
/** Rectangular: ∬ over the unit disc of (1 − √(x²+y²)) dA, midpoint rule on an n × n grid (cells outside the disc skipped). */
export function volumeRectangular(n = 800): number {
  const h = 2 / n
  let s = 0
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = -1 + (i + 0.5) * h
      const y = -1 + (j + 0.5) * h
      const r = Math.hypot(x, y)
      if (r < 1) s += (1 - r) * h * h
    }
  return s
}
/** Cylindrical: 2π ∫₀¹ r (1 − r) dr by the midpoint rule. */
export function volumeCylindrical(n = 20000): number {
  let s = 0
  for (let i = 0; i < n; i++) {
    const r = (i + 0.5) / n
    s += r * (1 - r) / n
  }
  return TWO_PI * s
}
/** Spherical: 2π ∫₀^{π/4} (sec³φ / 3) sin φ dφ by the midpoint rule. */
export function volumeSpherical(n = 20000): number {
  let s = 0
  const h = Math.PI / 4 / n
  for (let i = 0; i < n; i++) {
    const p = (i + 0.5) * h
    s += (Math.sin(p) / (3 * Math.cos(p) ** 3)) * h
  }
  return TWO_PI * s
}
/** Distance along the ray at angle φ (from +z) from the origin to the plane z = 1. */
export const secPhi = (phiDeg: number) => 1 / Math.cos((phiDeg * Math.PI) / 180)

/* ───────── f20-3: Gauss's law ───────── */

export const F203 = { Q: 3e-9, eps0: 8.854e-12, rays: 12, rayLength: 3.4, headAt: 2.6, extent: 3.5, square: { lo: 1, hi: 2 } }
/** Q/ε₀ in V·m. */
export const gaussFlux = (Q = F203.Q, eps0 = F203.eps0) => Q / eps0
/** Flux of E = k Q r̂/ρ² out of a sphere of radius R (k = 1/(4π ε₀)), by the midpoint rule over the polar angle. */
export function sphereFluxPointCharge(R: number, Q = F203.Q, eps0 = F203.eps0, n = 2000): number {
  const k = 1 / (4 * Math.PI * eps0)
  let s = 0
  for (let i = 0; i < n; i++) {
    const phi = ((i + 0.5) * Math.PI) / n
    s += ((k * Q) / (R * R)) * R * R * Math.sin(phi) * (Math.PI / n)
  }
  return s * TWO_PI
}
/** Radius of the closed curve r(θ) = 2 + 0.5 cos 3θ of f20-3(a). */
export const lobedRadius = (theta: number) => 2 + 0.5 * Math.cos(3 * theta)
export interface RayCrossing {
  angleDeg: number
  enter: [number, number]
  exit: [number, number]
}
/** Where the ray from the origin at angle `angleDeg` enters and leaves the square [lo, hi]² (null if it misses; slab method). */
export function rayThroughSquare(angleDeg: number, lo = F203.square.lo, hi = F203.square.hi): RayCrossing | null {
  const a = (angleDeg * Math.PI) / 180
  const d: [number, number] = [Math.cos(a), Math.sin(a)]
  let t0 = 0
  let t1 = Infinity
  for (const k of [0, 1] as const) {
    if (Math.abs(d[k]) < 1e-12) {
      if (0 < lo || 0 > hi) return null
      continue
    }
    const ta = lo / d[k]
    const tb = hi / d[k]
    t0 = Math.max(t0, Math.min(ta, tb))
    t1 = Math.min(t1, Math.max(ta, tb))
  }
  if (t0 >= t1 - 1e-12) return null
  return { angleDeg, enter: [t0 * d[0], t0 * d[1]], exit: [t1 * d[0], t1 * d[1]] }
}
/** The ray angles 0, 30, …, 330 (degrees) of f20-3. */
export const RAY_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30)

/* ───────── i20-1: torque of a linear force field on a disc and a dumbbell ───────── */

export const I201_DEFAULT = { a: 2, b: 3, c: 7, d: -1, alpha: 30 }
export const I201_LIMITS = { coef: { min: -10, max: 10, step: 0.1 }, alpha: { min: 0, max: 180, step: 1 } } as const
export const BODY = { mass: 2, discR: 0.5, discI: 0.25, dumbL: 1, dumbI: 0.5, zeroTol: 0.0005 }
export interface Torque {
  curl: number
  discAccel: number
  /** Dumbbell torque τ = c Mxx + (d − a) Mxy − b Myy. */
  tau: number
  dumbAccel: number
  difference: number
  mxx: number
  mxy: number
  myy: number
}
export function torques(a: number, b: number, c: number, d: number, alphaDeg: number): Torque {
  const al = (alphaDeg * Math.PI) / 180
  const m = (BODY.mass * BODY.dumbL ** 2) / 4
  const mxx = m * Math.cos(al) ** 2
  const mxy = m * Math.sin(al) * Math.cos(al)
  const myy = m * Math.sin(al) ** 2
  const tau = c * mxx + (d - a) * mxy - b * myy
  const curl = c - b
  const discAccel = (curl * BODY.discI) / 2 / BODY.discI
  const dumbAccel = tau / BODY.dumbI
  return { curl, discAccel, tau, dumbAccel, difference: dumbAccel - discAccel, mxx, mxy, myy }
}
/** Torque by summing r × (m F) over the two end masses (independent check of the second-moment formula). */
export function dumbbellTorqueDirect(a: number, b: number, c: number, d: number, alphaDeg: number): number {
  const al = (alphaDeg * Math.PI) / 180
  let s = 0
  for (const sgn of [1, -1]) {
    const x = (sgn * BODY.dumbL * Math.cos(al)) / 2
    const y = (sgn * BODY.dumbL * Math.sin(al)) / 2
    s += 1 * (x * (c * x + d * y) - y * (a * x + b * y))
  }
  return s
}
export type I201Status = 'none' | 'disc-only-zero' | 'dumbbell-turned' | 'curl'
/** Worded state from the spec's edge cases. */
export function statusOf(t: Torque): { kind: I201Status; text: string } {
  const curlZero = Math.abs(t.curl) < BODY.zeroTol
  const tauZero = Math.abs(t.tau) < BODY.zeroTol
  if (curlZero && tauZero) return { kind: 'none', text: 'curl = 0.000 and no rotation of either body' }
  if (curlZero) return { kind: 'dumbbell-turned', text: 'curl = 0.000: disc does not spin, but the dumbbell is turned: it is not round' }
  return { kind: 'curl', text: tauZero ? 'the disc spins; the dumbbell torque happens to cancel at this angle' : 'the disc spins and the dumbbell is turned' }
}
/** Arc sweep (degrees, signed) for an angular acceleration: 270° · tanh(α/8), so that long and short arrows stay distinguishable. */
export const arcSweep = (accel: number) => 270 * Math.tanh(accel / 8)

/* ───────── i20-2: Faraday's law ───────── */

export const I202_DEFAULT = { R: 0.1, B0: 0.5, f: 50, theta: 0, tMs: 0 }
export const I202_LIMITS = { R: { min: 0.02, max: 0.3, step: 0.01 }, B0: { min: 0.1, max: 2, step: 0.1 }, f: { min: 10, max: 100, step: 5 }, theta: { min: 0, max: 90, step: 1 } } as const
/** cos θ with the exact zero at 90°. */
export const cosTilt = (thetaDeg: number) => (thetaDeg >= 90 ? 0 : Math.cos((thetaDeg * Math.PI) / 180))
export interface Faraday {
  omega: number
  period: number
  fluxAmp: number
  emfPeak: number
  /** Induced E at the loop at peak EMF: (R/2) B0 ω cos θ. */
  eField: number
  flux: (t: number) => number
  emf: (t: number) => number
  field: (t: number) => number
  noFlux: boolean
}
export function faraday(R: number, B0: number, f: number, thetaDeg: number): Faraday {
  const omega = TWO_PI * f
  const c = cosTilt(thetaDeg)
  const fluxAmp = Math.PI * R * R * B0 * c
  const emfPeak = fluxAmp * omega
  return {
    omega,
    period: 1 / f,
    fluxAmp,
    emfPeak,
    eField: (R / 2) * B0 * omega * c,
    flux: (t) => fluxAmp * Math.cos(omega * t),
    emf: (t) => emfPeak * Math.sin(omega * t),
    field: (t) => B0 * Math.cos(omega * t),
    noFlux: c === 0,
  }
}
/** Time step of the t slider in ms: 1/(40 f) s. */
export const timeStepMs = (f: number) => 25 / f
/** Upper end of the t slider in ms: two periods. */
export const timeMaxMs = (f: number) => 2000 / f
/** Keep the phase when f changes: ms at the old frequency → ms at the new one, snapped to the new step grid. */
export function rescaleTime(tMs: number, fOld: number, fNew: number): number {
  const t = (tMs * fOld) / fNew
  const step = timeStepMs(fNew)
  return Math.min(timeMaxMs(fNew), Math.round(t / step) * step)
}
