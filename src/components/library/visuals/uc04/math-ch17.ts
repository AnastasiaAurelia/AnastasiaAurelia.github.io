/**
 * UC04 chapter 17 — pure mathematics for f17-1 … f17-5, i17-1 and i17-2 (vector fields in space, flux through a
 * patch, surface elements on cylinders, spheres and graphs, the cap flux of z k and the tilted-plane flux).
 */
import { cross3, dot3, norm3, type P3 } from './vec3'

/* ───────── f17-1: three vector fields in space ───────── */

/** Lattice coordinates of the sample points (27 points, the origin omitted in the point-source panel). */
export const F171_LATTICE = [-2, 0, 2] as const
export const F171_SCALE = { source: 4, rotation: 0.4 } as const
/** Point source F = (x, y, z)/ρ³; null at the origin where the field is undefined. */
export function pointSource(p: P3): P3 | null {
  const rho = norm3(p)
  if (rho < 1e-12) return null
  const k = 1 / rho ** 3
  return [p[0] * k, p[1] * k, p[2] * k]
}
/** Rotation about the z-axis, ω(−y, x, 0). */
export const rotationZ = (p: P3, omega = 1): P3 => [-omega * p[1], omega * p[0], 0]
/** Rotation about the y-axis, ω(z, 0, −x). */
export const rotationY = (p: P3, omega = 1): P3 => [omega * p[2], 0, -omega * p[0]]
/** Lattice of sample points. */
export function lattice(): P3[] {
  const out: P3[] = []
  for (const x of F171_LATTICE) for (const y of F171_LATTICE) for (const z of F171_LATTICE) out.push([x, y, z])
  return out
}
/** Magnitude of the point-source field at distance ρ: 1/ρ². */
export const sourceMagnitude = (rho: number) => 1 / (rho * rho)

/* ───────── f17-2: flux through a small patch, the prism ───────── */

export const F172 = {
  n: [0, 0.6, 0.8] as P3,
  e1: [1, 0, 0] as P3,
  e2: [0, 0.8, -0.6] as P3,
  F: [2, 1, 3] as P3,
}
export function prismFacts() {
  const { n, e1, e2, F } = F172
  const c = cross3(e1, e2)
  const area = norm3(c)
  const height = dot3(F, n)
  return { area, height, volume: Math.abs(dot3(F, c)), e2DotN: dot3(e2, n), e2Len: norm3(e2), fLen: norm3(F), centre: [0.5 * (e1[0] + e2[0]), 0.5 * (e1[1] + e2[1]), 0.5 * (e1[2] + e2[2])] as P3 }
}

/* ───────── f17-3: surface elements on a cylinder and a sphere ───────── */

export const F173 = {
  cylinder: { a: 2, zMax: 3, theta0: Math.PI / 6, dTheta: 0.4, z0: 1, dz: 0.5 },
  sphere: { a: 2, phi0: Math.PI / 3, dPhi: 0.3, theta0: 0.5, dTheta: 0.4 },
}
/** Sides and area of the patch on the cylinder: dS = a dθ dz. */
export function cylinderPatchFacts(a: number, dTheta: number, dz: number) {
  return { sideTheta: a * dTheta, sideZ: dz, area: a * dTheta * dz }
}
/** Sides and area of the patch on the sphere: dS = a² sin φ dφ dθ (φ at the near edge of the patch). */
export function spherePatchFacts(a: number, phi0: number, dPhi: number, dTheta: number) {
  return { sidePhi: a * dPhi, sideTheta: a * Math.sin(phi0) * dTheta, area: a * a * Math.sin(phi0) * dPhi * dTheta }
}

/* ───────── f17-4: lifting a rectangle onto z = x² + y² ───────── */

export const F174 = { x: 0.5, y: 0.5, dx: 0.4, dy: 0.4 }
export const f174Surface = (x: number, y: number) => x * x + y * y
export function liftFacts(x: number, y: number, dx: number, dy: number) {
  const fx = 2 * x
  const fy = 2 * y
  const z = f174Surface(x, y)
  const A: P3 = [dx, 0, fx * dx]
  const B: P3 = [0, dy, fy * dy]
  const AxB = cross3(A, B)
  return { fx, fy, base: [x, y, z] as P3, A, B, AxB, area: norm3(AxB), formula: [-fx * dx * dy, -fy * dx * dy, dx * dy] as P3 }
}

/* ───────── f17-5: a slanted patch and its shadow ───────── */

/**
 * Side view in the xz-plane of a patch on the plane with normal N = (Nx, 0, Nz), Nz > 0: the plane is
 * z = c − (Nx/Nz) x. `alpha` is the angle between N and k, dS = (|N| / (N·k)) dA.
 */
export function slantFacts(Nx: number, Nz: number) {
  const len = Math.hypot(Nx, Nz)
  const cosA = Nz / len
  return { len, cosA, alphaDeg: (Math.acos(cosA) * 180) / Math.PI, ratioDSdA: len / Nz, slope: -Nx / Nz }
}
export const F175 = {
  a: { N: [1, 0, 1] as P3, patchLen: Math.SQRT2 },
  b: { N: [Math.sqrt(3), 0, 1] as P3, patchLen: 1 },
}

/* ───────── i17-1: flux of z k through a cap of a sphere ───────── */

export const I171_A = 2
export const I171_DEFAULT = { PhiDeg: 60 } as const
export const I171_LIMITS = { min: 0, max: 180, step: 1 } as const
const RAD = Math.PI / 180

/** Cap flux (2π a³/3)(1 − cos³ Φ). */
export const capFlux = (PhiDeg: number, a = I171_A) => ((2 * Math.PI * a ** 3) / 3) * (1 - Math.cos(PhiDeg * RAD) ** 3)
/** Cap area 2π a² (1 − cos Φ). */
export const capArea = (PhiDeg: number, a = I171_A) => 2 * Math.PI * a * a * (1 - Math.cos(PhiDeg * RAD))
/** Flux through the whole sphere, 4π a³/3. */
export const sphereFlux = (a = I171_A) => (4 * Math.PI * a ** 3) / 3

export interface CapFluxFacts {
  flux: number
  area: number
  fraction: number
  /** Mean of F·n over the cap, or null for the empty cap (Φ = 0). */
  mean: number | null
}
export function capFluxFacts(PhiDeg: number, a = I171_A): CapFluxFacts {
  const flux = capFlux(PhiDeg, a)
  const area = capArea(PhiDeg, a)
  // snapped to 12 significant digits so exact ties (7/16 = 0.4375) round the same way as on paper
  return { flux, area, fraction: Number((flux / sphereFlux(a)).toPrecision(12)), mean: area > 1e-12 ? flux / area : null }
}
/** Midpoint sum of ∫∫ a³ cos²φ sin φ dφ dθ over 0 ≤ φ ≤ Φ (parity check against the closed form). */
export function capFluxNumeric(PhiDeg: number, a = I171_A, n = 4000): number {
  const Phi = PhiDeg * RAD
  const h = Phi / n
  let s = 0
  for (let i = 0; i < n; i++) {
    const p = (i + 0.5) * h
    s += a ** 3 * Math.cos(p) ** 2 * Math.sin(p) * h
  }
  return 2 * Math.PI * s
}
/** n points spread evenly in area over the cap 0 ≤ φ ≤ Φ (golden-angle spiral), as [x, y, z] on the sphere. */
export function capSamples(PhiDeg: number, n = 20, a = I171_A): P3[] {
  const Phi = PhiDeg * RAD
  if (Phi < 1e-9) return []
  const golden = Math.PI * (3 - Math.sqrt(5))
  const out: P3[] = []
  for (let i = 0; i < n; i++) {
    const phi = Math.acos(1 - (1 - Math.cos(Phi)) * ((i + 0.5) / n))
    const th = i * golden
    out.push([a * Math.sin(phi) * Math.cos(th), a * Math.sin(phi) * Math.sin(th), a * Math.cos(phi)])
  }
  return out
}

/* ───────── i17-2: tilting a plane patch ───────── */

export const I172_DEFAULT = { a: 1, b: 2, F: [1, 0, 2] as P3 }
export const I172_LIMITS = { tilt: { min: -3, max: 3, step: 0.1 }, field: { min: -5, max: 5, step: 0.1 } } as const
export interface TiltFacts {
  /** n dS = (a, b, 1) dx dy. */
  nds: P3
  flux: number
  area: number
  cosAlpha: number
  unitNormal: P3
  fDotN: number
  /** (F·n) × area, which equals the flux. */
  check: number
  tangent: boolean
  corners: [P3, P3, P3, P3]
}
export function tiltFacts(a: number, b: number, F: P3): TiltFacts {
  const area = Math.sqrt(1 + a * a + b * b)
  const unitNormal: P3 = [a / area, b / area, 1 / area]
  const flux = F[0] * a + F[1] * b + F[2]
  const fDotN = dot3(F, unitNormal)
  const z = (x: number, y: number) => 1 - a * x - b * y
  return {
    nds: [a, b, 1],
    flux,
    area,
    cosAlpha: 1 / area,
    unitNormal,
    fDotN,
    check: fDotN * area,
    tangent: Math.abs(flux) < 1e-9,
    corners: [[0, 0, z(0, 0)], [1, 0, z(1, 0)], [1, 1, z(1, 1)], [0, 1, z(0, 1)]],
  }
}
/** Flux of the constant field F through the patch via the two tangent vectors (1, 0, −a) and (0, 1, −b): F · (T1 × T2). */
export const tiltFluxByCross = (a: number, b: number, F: P3) => dot3(F, cross3([1, 0, -a], [0, 1, -b]))

