/**
 * UC04 chapter 18 — pure mathematics for f18-1 … f18-5, i18-1 and i18-2 (the divergence theorem: outward normals,
 * flux through a small box, closing a surface, the diffusing cloud, the mean value property).
 */

/* ───────── f18-2: top and bottom of a small box ───────── */

export const F182 = { R: (z: number) => 1 + z, scale: 0.3, grid: [0.2, 0.5, 0.8] as const }
/** Outward fluxes through the bottom (z = 0) and top (z = 1) faces of the unit box for F = (0, 0, 1 + z); the sides carry none. */
export function f182Fluxes() {
  const bottom = -F182.R(0) // outward normal −k, area 1
  const top = F182.R(1) // outward normal +k
  return { bottom, top, net: bottom + top, sides: 0, rz: 1, volume: 1 }
}

/* ───────── i18-1: flux through the faces of a small box ───────── */

export type Vec3 = [number, number, number]
export type PresetId = 1 | 2 | 3 | 4
export interface Preset {
  id: PresetId
  /** Text of the field, e.g. "(x², y², z²)". */
  text: string
  divText: string
  F: (x: number, y: number, z: number) => Vec3
  div: (x: number, y: number, z: number) => number
}
export const PRESETS: Preset[] = [
  { id: 1, text: 'F = (x², y², z²)', divText: '2x + 2y + 2z', F: (x, y, z) => [x * x, y * y, z * z], div: (x, y, z) => 2 * x + 2 * y + 2 * z },
  { id: 2, text: 'F = (−y, x, 0)', divText: '0', F: (x, y) => [-y, x, 0], div: () => 0 },
  { id: 3, text: 'F = (x, y, z)', divText: '3', F: (x, y, z) => [x, y, z], div: () => 3 },
  { id: 4, text: 'F = (x²z, yz², xy)', divText: '2xz + z²', F: (x, y, z) => [x * x * z, y * z * z, x * y], div: (x, _y, z) => 2 * x * z + z * z },
]
export const I181_DEFAULT = { preset: 1 as PresetId, x0: 1, y0: 1, z0: 1, h: 0.5 }
export const I181_LIMITS = { corner: { min: -3, max: 3, step: 0.1 }, h: { min: 0.01, max: 1, step: 0.01 } } as const

/** 4-point Gauss–Legendre nodes and weights on [−1, 1]; exact for polynomials of degree ≤ 7 in each variable. */
const GL_X = [-0.8611363115940526, -0.3399810435848563, 0.3399810435848563, 0.8611363115940526]
const GL_W = [0.3478548451374538, 0.6521451548625461, 0.6521451548625461, 0.3478548451374538]

/** ∫∫ g(u, v) du dv over [a, a + h] × [b, b + h]. */
export function integrate2(g: (u: number, v: number) => number, a: number, b: number, h: number): number {
  let s = 0
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) s += GL_W[i] * GL_W[j] * g(a + (h * (GL_X[i] + 1)) / 2, b + (h * (GL_X[j] + 1)) / 2)
  return s * (h / 2) ** 2
}

export const FACE_KEYS = ['x+', 'x-', 'y+', 'y-', 'z+', 'z-'] as const
export type FaceKey = (typeof FACE_KEYS)[number]

export interface BoxFlux {
  faces: Record<FaceKey, number>
  total: number
  volume: number
  ratio: number
  div: number
  difference: number
}

/** Outward flux through each face of the box [x0, x0+h] × [y0, y0+h] × [z0, z0+h], their sum, the ratio to the volume and div F(P0). */
export function boxFlux(preset: Preset, x0: number, y0: number, z0: number, h: number): BoxFlux {
  const F = preset.F
  const x1 = x0 + h
  const y1 = y0 + h
  const z1 = z0 + h
  const faces: Record<FaceKey, number> = {
    'x+': integrate2((y, z) => F(x1, y, z)[0], y0, z0, h),
    'x-': -integrate2((y, z) => F(x0, y, z)[0], y0, z0, h),
    'y+': integrate2((x, z) => F(x, y1, z)[1], x0, z0, h),
    'y-': -integrate2((x, z) => F(x, y0, z)[1], x0, z0, h),
    'z+': integrate2((x, y) => F(x, y, z1)[2], x0, y0, h),
    'z-': -integrate2((x, y) => F(x, y, z0)[2], x0, y0, h),
  }
  const total = FACE_KEYS.reduce((s, k) => s + faces[k], 0)
  const volume = h ** 3
  const ratio = total / volume
  const div = preset.div(x0, y0, z0)
  return { faces, total, volume, ratio, div, difference: ratio - div }
}

/** Ratio flux / volume for h = 0.01 … 1 (n + 1 samples), for the side plot. */
export function ratioSeries(preset: Preset, x0: number, y0: number, z0: number, n = 99): { h: number; ratio: number }[] {
  const lo = I181_LIMITS.h.min
  const hi = I181_LIMITS.h.max
  return Array.from({ length: n + 1 }, (_, i) => {
    const h = lo + ((hi - lo) * i) / n
    return { h, ratio: boxFlux(preset, x0, y0, z0, h).ratio }
  })
}

/** Values below 5e-5 in absolute value display as 0.0000, never −0.0000. */
export const cleanZero = (v: number) => (Math.abs(v) < 5e-5 ? 0 : v)

/* ───────── i18-2: a spreading cloud ───────── */

/** erf(x) to ~1e-14: Taylor series for |x| < 2.5, continued fraction for erfc beyond. */
export function erf(x: number): number {
  if (Number.isNaN(x)) return NaN
  const a = Math.abs(x)
  const sign = x < 0 ? -1 : 1
  if (a < 2.5) {
    let term = a
    let sum = a
    for (let n = 1; n < 80; n++) {
      term *= (-a * a) / n
      const add = term / (2 * n + 1)
      sum += add
      if (Math.abs(add) < Number.EPSILON * Math.abs(sum)) break
    }
    return sign * ((2 / Math.sqrt(Math.PI)) * sum)
  }
  if (a > 6) return sign
  let t = a
  for (let k = 80; k >= 1; k--) t = a + k / 2 / t
  return sign * (1 - Math.exp(-a * a) / (Math.sqrt(Math.PI) * t))
}

export const I182_DEFAULT = { t: 1, r0: 2, k: 1 }
export const I182_LIMITS = { t: { min: 0.05, max: 10, step: 0.05 }, r0: { min: 0.1, max: 6, step: 0.1 }, k: { min: 0.1, max: 5, step: 0.1 } } as const

/** Concentration u(ρ, t) = (4π k t)^(−3/2) exp(−ρ²/(4 k t)). */
export const concentration = (rho: number, t: number, k: number) => (4 * Math.PI * k * t) ** -1.5 * Math.exp(-(rho * rho) / (4 * k * t))
/** Amount inside the ball of radius r0: M = erf(s) − (2s/√π) exp(−s²), s = r0/(2√(kt)). */
export function amountInside(r0: number, t: number, k: number): number {
  const s = r0 / (2 * Math.sqrt(k * t))
  return erf(s) - ((2 * s) / Math.sqrt(Math.PI)) * Math.exp(-s * s)
}
export interface CloudFacts {
  s: number
  M: number
  /** Outward flux of −k ∇u through the sphere: (2π r0³ / t) u(r0, t). */
  phi: number
  /** dM/dt = −(2 s³ / (√π t)) exp(−s²). */
  dMdt: number
  balance: number
  uCentre: number
  uSphere: number
  /** F · n on the sphere: r0 u(r0, t) / (2t). */
  fn: number
  /** The cloud has not reached the sphere (|Φ| < 5e-5 and M > 0.9999). */
  notReached: boolean
}
export function cloudFacts(k: number, t: number, r0: number): CloudFacts {
  const s = r0 / (2 * Math.sqrt(k * t))
  const e = Math.exp(-s * s)
  const M = amountInside(r0, t, k)
  const uSphere = concentration(r0, t, k)
  const phi = ((2 * Math.PI * r0 ** 3) / t) * uSphere
  const dMdt = -((2 * s ** 3) / (Math.sqrt(Math.PI) * t)) * e
  return { s, M, phi, dMdt, balance: phi + dMdt, uCentre: concentration(0, t, k), uSphere, fn: (r0 * uSphere) / (2 * t), notReached: Math.abs(phi) < 5e-5 && M > 0.9999 }
}
/** Largest F·n on the sphere over t ∈ [0.05, 10] (for scaling the inset arrows). */
export function maxFn(k: number, r0: number, n = 400): number {
  let m = 0
  for (let i = 0; i <= n; i++) {
    const t = I182_LIMITS.t.min + ((I182_LIMITS.t.max - I182_LIMITS.t.min) * i) / n
    m = Math.max(m, cloudFacts(k, t, r0).fn)
  }
  return m
}
/** M(t) for t = 0.05 … 10 (n + 1 samples). */
export function amountSeries(k: number, r0: number, n = 200): { t: number; M: number }[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = I182_LIMITS.t.min + ((I182_LIMITS.t.max - I182_LIMITS.t.min) * i) / n
    return { t, M: amountInside(r0, t, k) }
  })
}
/** n points spread evenly over the sphere of radius r (Fibonacci spiral), with their outward unit normals. */
export function spherePoints(n: number, r: number): { p: Vec3; n: Vec3 }[] {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const z = 1 - (2 * (i + 0.5)) / n
    const rr = Math.sqrt(1 - z * z)
    const u: Vec3 = [rr * Math.cos(i * golden), rr * Math.sin(i * golden), z]
    return { p: [r * u[0], r * u[1], r * u[2]], n: u }
  })
}

/* ───────── f18-5: the mean value property ───────── */

/** The harmonic function u = x² + y² − 2z² + 3. */
export const harmonicU = (x: number, y: number, z: number) => x * x + y * y - 2 * z * z + 3
/** On the unit sphere u = 4 − 3z². */
export const uOnSphere = (z: number) => 4 - 3 * z * z
export const F185 = { lo: 1, hi: 4, mean: 3, levelZ: 1 / Math.sqrt(3) }
/** Area-weighted mean of u over the unit sphere: (1/2) ∫_{−1}^{1} (4 − 3z²) dz (Archimedes: dS = 2π dz), by midpoint sum. */
export function sphereMeanU(n = 20000): number {
  let s = 0
  for (let i = 0; i < n; i++) s += uOnSphere(-1 + (2 * (i + 0.5)) / n)
  return s / n
}
