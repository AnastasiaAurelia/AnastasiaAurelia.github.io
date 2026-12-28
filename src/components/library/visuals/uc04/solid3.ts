/**
 * UC04 chapters 16–18 — pure 3-D construction helpers shared by the triple-integral, surface-integral and
 * divergence-theorem figures: spherical / cylindrical points, sampled curves, box faces and edges, parametric
 * patches on spheres, cylinders and paraboloids, and wireframe grids. Nothing here depends on React.
 */
import type { Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type P3, type Quad3 } from '@/components/library/view3d'

export type { P3, Quad3 }

/** The textbook view used by chapters 16–18: x toward the viewer and slightly left, y to the right, z up. */
export const TEXT_VIEW: [number, number] = [115, 22]

/** Spherical → Cartesian: ρ distance to the origin, φ angle down from +z, θ angle around z. */
export const sph = (rho: number, phi: number, theta: number): P3 => [rho * Math.sin(phi) * Math.cos(theta), rho * Math.sin(phi) * Math.sin(theta), rho * Math.cos(phi)]
/** Cylindrical → Cartesian. */
export const cyl = (r: number, theta: number, z: number): P3 => [r * Math.cos(theta), r * Math.sin(theta), z]

/** Samples of t ↦ p(t) on [t0, t1] (n + 1 points). */
export function curve(p: (t: number) => P3, t0: number, t1: number, n = 48): P3[] {
  return Array.from({ length: n + 1 }, (_, i) => p(t0 + ((t1 - t0) * i) / n))
}

export const lineOf = (pts: P3[], series: Scene3DLine['series'], width = 2, extra: Partial<Scene3DLine> = {}): Scene3DLine => ({ pts, series, width, ...extra })
export const arrow3 = (from: P3, to: P3, series: Scene3DLine['series'], width = 2.5, extra: Partial<Scene3DLine> = {}): Scene3DLine => lineOf([from, to], series, width, { arrow: 'end', ...extra })
/** Arrow of vector `v` (scaled by k) drawn from `from`. */
export const vec3 = (from: P3, v: P3, series: Scene3DLine['series'], width = 2.5, k = 1, extra: Partial<Scene3DLine> = {}): Scene3DLine =>
  arrow3(from, [from[0] + k * v[0], from[1] + k * v[1], from[2] + k * v[2]], series, width, extra)

/** The eight corners of the box [x0,x1]×[y0,y1]×[z0,z1], index bit 0 = x, bit 1 = y, bit 2 = z. */
export function boxCorners(lo: P3, hi: P3): P3[] {
  const out: P3[] = []
  for (let i = 0; i < 8; i++) out.push([i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]])
  return out
}

/** The twelve edges of a box as two-point polylines. */
export function boxEdges(lo: P3, hi: P3): P3[][] {
  const c = boxCorners(lo, hi)
  const out: P3[][] = []
  for (let i = 0; i < 8; i++) for (const bit of [1, 2, 4]) if (!(i & bit)) out.push([c[i], c[i | bit]])
  return out
}

export type BoxFace = 'x+' | 'x-' | 'y+' | 'y-' | 'z+' | 'z-'
/** The six faces of a box as quads (outward-facing labels in `FACE_ORDER`). */
export const FACE_ORDER: BoxFace[] = ['x+', 'x-', 'y+', 'y-', 'z+', 'z-']
export function boxFaceQuad(lo: P3, hi: P3, face: BoxFace): Quad3 {
  const [x0, y0, z0] = lo
  const [x1, y1, z1] = hi
  let pts: [P3, P3, P3, P3]
  switch (face) {
    case 'x+': pts = [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]; break
    case 'x-': pts = [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]]; break
    case 'y+': pts = [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]; break
    case 'y-': pts = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]; break
    case 'z+': pts = [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]; break
    default: pts = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  }
  return { pts, z: (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4 }
}
export const boxQuads = (lo: P3, hi: P3): Quad3[] => FACE_ORDER.map((f) => boxFaceQuad(lo, hi, f))

/** Outward unit normal of a face. */
export const FACE_NORMAL: Record<BoxFace, P3> = { 'x+': [1, 0, 0], 'x-': [-1, 0, 0], 'y+': [0, 1, 0], 'y-': [0, -1, 0], 'z+': [0, 0, 1], 'z-': [0, 0, -1] }

/** Patch of the sphere of radius R: φ ∈ phi, θ ∈ theta. */
export function spherePatch(R: number, phi: [number, number], theta: [number, number], nu = 8, nv = 12): Quad3[] {
  return paramQuads((p, t) => sph(R, p, t), phi, theta, nu, nv)
}
/** Patch of the cylinder of radius a: θ ∈ theta, z ∈ zr. */
export function cylinderPatch(a: number, theta: [number, number], zr: [number, number], nu = 12, nv = 4): Quad3[] {
  return paramQuads((t, z) => cyl(a, t, z), theta, zr, nu, nv)
}
/** Flat disc of radius R at height z (polar grid). */
export function discPatch(R: number, z: number, nr = 4, nt = 24): Quad3[] {
  return paramQuads((r, t) => cyl(r, t, z), [0, R], [0, 2 * Math.PI], nr, nt)
}
/** Graph z = g(r) over the disc r ≤ R (rotationally symmetric surface). */
export function revolvedGraph(g: (r: number) => number, R: number, nr = 8, nt = 36): Quad3[] {
  return paramQuads((r, t) => cyl(r, t, g(r)), [0, R], [0, 2 * Math.PI], nr, nt)
}

/** Wireframe of a sphere region: meridians at each θ, parallels at each φ. */
export function sphereGrid(R: number, phis: number[], thetas: number[], phiRange: [number, number], thetaRange: [number, number], series: Scene3DLine['series'] = 'muted', width = 0.8, opacity = 0.5): Scene3DLine[] {
  const out: Scene3DLine[] = []
  for (const t of thetas) out.push(lineOf(curve((p) => sph(R, p, t), phiRange[0], phiRange[1], 24), series, width, { opacity }))
  for (const p of phis) out.push(lineOf(curve((t) => sph(R, p, t), thetaRange[0], thetaRange[1], 36), series, width, { opacity }))
  return out
}

/** Evenly spaced values a, a+step, … up to b (inclusive within 1e-9). */
export function steps(a: number, b: number, step: number): number[] {
  const out: number[] = []
  for (let v = a; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}

/** Give every quad of a patch the same series colour and fill opacity. */
export const tint = (quads: Quad3[], series: NonNullable<Quad3['series']>, opacity: number): Quad3[] => quads.map((q) => ({ ...q, series, opacity }))
