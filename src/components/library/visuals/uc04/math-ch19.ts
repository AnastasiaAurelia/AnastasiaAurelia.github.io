/**
 * UC04 chapter 19 — pure mathematics for f19-1 … f19-5, i19-1 and i19-2 (curl and Stokes' theorem: compatible
 * orientation, tiles, the paddle wheel, surface independence, the cylinder band, simple connectivity, the vortex field).
 */

export type V3 = [number, number, number]

const TWO_PI = 2 * Math.PI
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a: V3) => Math.hypot(a[0], a[1], a[2])
/** −0 and values that print as zero become exactly 0 (never "-0.0000"). */
export const cleanZero = (v: number, digits = 4): number => (Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v)

/* ───────── f19-1: compatible orientation ───────── */

/** n × T at a boundary point: the direction that runs from the curve into the surface. */
export const intoSurface = (n: V3, T: V3): V3 => cross(n, T)

/** Möbius strip r(u, s) of f19-1(e). */
export const mobius = (u: number, s: number): V3 => {
  const w = 1 + s * Math.cos(u / 2)
  return [w * Math.cos(u), w * Math.sin(u), s * Math.sin(u / 2)]
}
/** Unit normal r_u × r_s of the Möbius strip on its centre line s = 0 (analytic derivatives). */
export function mobiusNormal(u: number): V3 {
  const ru: V3 = [-Math.sin(u), Math.cos(u), 0]
  const rs: V3 = [Math.cos(u / 2) * Math.cos(u), Math.cos(u / 2) * Math.sin(u), Math.sin(u / 2)]
  const n = cross(ru, rs)
  const m = norm(n)
  return [n[0] / m, n[1] / m, n[2] / m]
}
export const MOBIUS_U = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, TWO_PI] as const

/* ───────── f19-2: tiles on the hemisphere ───────── */

export interface Tile {
  theta: [number, number]
  phi: [number, number]
  /** Sector index 0…7 and band index 0 (top) … 2 (next to the equator). */
  sector: number
  band: number
}
export const TILE_SECTORS = 8
export const TILE_BANDS = 3
export const TILE_SHRINK = 0.85
export function hemisphereTiles(): Tile[] {
  const out: Tile[] = []
  for (let b = 0; b < TILE_BANDS; b++)
    for (let s = 0; s < TILE_SECTORS; s++)
      out.push({ sector: s, band: b, theta: [(s * TWO_PI) / TILE_SECTORS, ((s + 1) * TWO_PI) / TILE_SECTORS], phi: [(b * Math.PI) / 6, ((b + 1) * Math.PI) / 6] })
  return out
}
/** A tile's range shrunk toward its centre by `k` (in θ and φ). */
export function shrinkRange(r: [number, number], k = TILE_SHRINK): [number, number] {
  const c = (r[0] + r[1]) / 2
  const h = ((r[1] - r[0]) / 2) * k
  return [c - h, c + h]
}
export type EdgeName = 'theta0' | 'phi1' | 'theta1' | 'phi0'
/**
 * The tile's boundary traversed so that the tile lies on the left seen from outside the sphere. In the (φ, θ) parameter
 * order (r_φ × r_θ points outward) that is counter-clockwise: φ increases along θ = θ0, θ increases along φ = φ1, φ
 * decreases along θ = θ1, θ decreases along φ = φ0. Returns the four edges as parameter pairs (θ, φ), n samples each.
 */
export function tileBoundary(theta: [number, number], phi: [number, number], n = 6): { name: EdgeName; pts: [number, number][] }[] {
  const lerp = (a: number, b: number, i: number) => a + ((b - a) * i) / n
  const row = (f: (i: number) => [number, number]) => Array.from({ length: n + 1 }, (_, i) => f(i))
  return [
    { name: 'theta0', pts: row((i) => [theta[0], lerp(phi[0], phi[1], i)]) },
    { name: 'phi1', pts: row((i) => [lerp(theta[0], theta[1], i), phi[1]]) },
    { name: 'theta1', pts: row((i) => [theta[1], lerp(phi[1], phi[0], i)]) },
    { name: 'phi0', pts: row((i) => [lerp(theta[1], theta[0], i), phi[0]]) },
  ]
}

/* ───────── i19-1: the paddle wheel ───────── */

export type FieldId = 'A' | 'B' | 'C' | 'D'
export interface Field19 {
  id: FieldId
  text: string
  F: (x: number, y: number, z: number) => V3
  curl: (x: number, y: number, z: number) => V3
}
export const FIELDS19: Field19[] = [
  { id: 'A', text: 'rigid rotation F = (−y, x, 0)', F: (x, y) => [-y, x, 0], curl: () => [0, 0, 2] },
  { id: 'B', text: 'shear F = (y, 0, 0)', F: (_x, y) => [y, 0, 0], curl: () => [0, 0, -1] },
  { id: 'C', text: 'F = (z − y, x, y)', F: (x, y, z) => [z - y, x, y], curl: () => [1, 1, 2] },
  { id: 'D', text: 'cubic swirl F = (−y³, x³, 0)', F: (x, y) => [-(y ** 3), x ** 3, 0], curl: (x, y) => [0, 0, 3 * (x * x + y * y)] },
]
export const I191_DEFAULT = { field: 'D' as FieldId, x0: 1, y0: 0, z0: 0, phi: 0, theta: 0, a: 0.5 }
export const I191_LIMITS = { centre: { min: -2, max: 2, step: 0.1 }, phi: { min: 0, max: 180, step: 1 }, theta: { min: 0, max: 360, step: 1 }, a: { min: 0.05, max: 2, step: 0.05 } } as const
export const CURL_ZERO = 1e-12
export const RIM_POINTS = 720

/** Axle u = (sin φ cos θ, sin φ sin θ, cos φ) for angles in degrees. */
export function axle(phiDeg: number, thetaDeg: number): V3 {
  const p = (phiDeg * Math.PI) / 180
  const t = (thetaDeg * Math.PI) / 180
  return [Math.sin(p) * Math.cos(t), Math.sin(p) * Math.sin(t), Math.cos(p)]
}
/** Rim basis: e1 = normalize(u × k) (or i when u ∥ k), e2 = u × e1, so that e1 × e2 = u. */
export function rimBasis(u: V3): [V3, V3] {
  const c = cross(u, [0, 0, 1])
  const n = norm(c)
  const e1: V3 = n > 1e-9 ? [c[0] / n, c[1] / n, c[2] / n] : [1, 0, 0]
  return [e1, cross(u, e1)]
}
/** Point of the rim at parameter s. */
export function rimPoint(P0: V3, u: V3, a: number, s: number): V3 {
  const [e1, e2] = rimBasis(u)
  return [0, 1, 2].map((k) => P0[k] + a * (Math.cos(s) * e1[k] + Math.sin(s) * e2[k])) as V3
}
/** Circulation ∮ F · dr around the rim (trapezoid rule, periodic integrand, `n` points). */
export function rimCirculation(F: Field19['F'], P0: V3, u: V3, a: number, n = RIM_POINTS): number {
  const [e1, e2] = rimBasis(u)
  let sum = 0
  for (let i = 0; i < n; i++) {
    const s = (TWO_PI * i) / n
    const c = Math.cos(s)
    const sn = Math.sin(s)
    const p: V3 = [P0[0] + a * (c * e1[0] + sn * e2[0]), P0[1] + a * (c * e1[1] + sn * e2[1]), P0[2] + a * (c * e1[2] + sn * e2[2])]
    const dr: V3 = [a * (-sn * e1[0] + c * e2[0]), a * (-sn * e1[1] + c * e2[1]), a * (-sn * e1[2] + c * e2[2])]
    sum += dot(F(p[0], p[1], p[2]), dr)
  }
  return (sum * TWO_PI) / n
}
export interface Wheel {
  curl: V3
  curlMag: number
  u: V3
  predicted: number
  measured: number
  difference: number
  /** True when |curl| < 1e-12: no preferred axle. */
  zeroCurl: boolean
  /** Unit direction of the curl (null when the curl is zero). */
  curlDir: V3 | null
  maxRate: number
}
export function wheel(field: Field19, P0: V3, phiDeg: number, thetaDeg: number, a: number): Wheel {
  const curl = field.curl(P0[0], P0[1], P0[2])
  const curlMag = norm(curl)
  const u = axle(phiDeg, thetaDeg)
  const predicted = 0.5 * dot(curl, u)
  const measured = rimCirculation(field.F, P0, u, a) / (TWO_PI * a * a)
  const zeroCurl = curlMag < CURL_ZERO
  return { curl, curlMag, u, predicted, measured, difference: measured - predicted, zeroCurl, curlDir: zeroCurl ? null : [curl[0] / curlMag, curl[1] / curlMag, curl[2] / curlMag], maxRate: curlMag / 2 }
}
/** (φ, θ) in degrees of the direction of v (θ in [0, 360)); null for the zero vector. */
export function anglesOf(v: V3): { phi: number; theta: number } | null {
  const m = norm(v)
  if (m < CURL_ZERO) return null
  const phi = (Math.acos(Math.max(-1, Math.min(1, v[2] / m))) * 180) / Math.PI
  let theta = (Math.atan2(v[1], v[0]) * 180) / Math.PI
  if (theta < 0) theta += 360
  if (Math.hypot(v[0], v[1]) < 1e-12 * m) theta = 0
  return { phi, theta }
}
/** Exact w_a for field D with the axle along k: 1.5 (x0² + y0²) + 0.75 a². */
export const exactCubicWheel = (x0: number, y0: number, a: number) => 1.5 * (x0 * x0 + y0 * y0) + 0.75 * a * a

/* ───────── f19-3: two surfaces, one boundary ───────── */

export const F193 = { curl: [1, 1, 2] as V3, flux: 8 * Math.PI, R: 2 }
/** Flux of a constant curl through the bowl z = (x²+y²)/2 − 2 with the compatible normal (−x, −y, 1): ∬ (c·(−x, −y, 1)) dA over r ≤ 2, polar midpoint rule. */
export function bowlFlux(c: V3 = F193.curl, nr = 400, nt = 400): number {
  let s = 0
  const dr = F193.R / nr
  const dt = TWO_PI / nt
  for (let i = 0; i < nr; i++) {
    const r = (i + 0.5) * dr
    for (let j = 0; j < nt; j++) {
      const t = (j + 0.5) * dt
      s += (c[0] * -(r * Math.cos(t)) + c[1] * -(r * Math.sin(t)) + c[2]) * r * dr * dt
    }
  }
  return s
}
/** Flux of a constant vector through the upper hemisphere of radius R, outward normal: c_z π R². */
export const hemisphereFlux = (c: V3, R: number) => c[2] * Math.PI * R * R

/* ───────── f19-4: the cylinder band ───────── */

export const F194 = { R: 2, value: 24 * Math.PI }
export const F194_F = (x: number, y: number, z: number): V3 => [2 * x * z - 3 * y, 2 * y * z + 3 * x, x * x + y * y + z * z]
/** Height of the wavy curve over the angle θ. */
export const wavyZ = (theta: number) => 3 + Math.sin(2 * theta)
/** Circulation of F194_F around the cylinder curve θ ↦ (2cos θ, 2 sin θ, h(θ)) counter-clockwise (midpoint rule). */
export function bandCirculation(h: (theta: number) => number, n = 4000): number {
  let s = 0
  const dt = TWO_PI / n
  const dh = 1e-6
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) * dt
    const z = h(t)
    const dz = (h(t + dh) - h(t - dh)) / (2 * dh)
    const p = F194_F(2 * Math.cos(t), 2 * Math.sin(t), z)
    s += (p[0] * -2 * Math.sin(t) + p[1] * 2 * Math.cos(t) + p[2] * dz) * dt
  }
  return s
}

/* ───────── f19-5: simple connectivity ───────── */

/** The cap z = 0.5 (1 − x² − y²) misses the origin; its lowest point over the disc is the boundary (z = 0), the highest is 0.5. */
export const capZ = (r: number) => 0.5 * (1 - r * r)
export const TORUS = { R: 2, r: 0.6, L2: 0.3 }
/** True when the point lies inside the solid torus. */
export const insideTorus = (p: V3) => (Math.hypot(p[0], p[1]) - TORUS.R) ** 2 + p[2] ** 2 < TORUS.r ** 2

/* ───────── i19-2: the vortex field around a tilted circle ───────── */

export const I192_DEFAULT = { x0: 0.5, a: 1, alpha: 30, n: 1 }
export const I192_LIMITS = { x0: { min: -3, max: 3, step: 0.05 }, a: { min: 0.2, max: 2.5, step: 0.05 }, alpha: { min: 0, max: 80, step: 1 } } as const
export const I192_TURNS = [-2, -1, 1, 2, 3] as const
export const SINGULAR_GAP = 0.02

export function loopPoint(x0: number, a: number, alphaDeg: number, s: number): V3 {
  const al = (alphaDeg * Math.PI) / 180
  return [x0 + a * Math.cos(s), a * Math.cos(al) * Math.sin(s), a * Math.sin(al) * Math.sin(s)]
}
export interface VortexResult {
  /** True when ||x0| − a| < 0.02: the loop passes (nearly) through the axis. */
  singular: boolean
  links: boolean
  numeric: number | null
  exact: number
}
/** Composite Simpson with 4000|n| subintervals of (x dy − y dx)/(x² + y²) along the loop traversed |n| times (backwards for n < 0). */
export function vortexCirculation(x0: number, a: number, alphaDeg: number, n: number): VortexResult {
  const links = Math.abs(x0) < a
  const exact = links ? TWO_PI * n : 0
  const singular = Math.abs(Math.abs(x0) - a) < SINGULAR_GAP
  if (singular || n === 0) return { singular, links, numeric: null, exact }
  const al = (alphaDeg * Math.PI) / 180
  const ca = a * Math.cos(al)
  const f = (s: number) => {
    const x = x0 + a * Math.cos(s)
    const y = ca * Math.sin(s)
    const dx = -a * Math.sin(s)
    const dy = ca * Math.cos(s)
    return (x * dy - y * dx) / (x * x + y * y)
  }
  const m = 4000 * Math.abs(n)
  const S = TWO_PI * n
  const h = S / m
  let sum = f(0) + f(S)
  for (let i = 1; i < m; i++) sum += f(i * h) * (i % 2 ? 4 : 2)
  return { singular, links, numeric: (sum * h) / 3, exact }
}
