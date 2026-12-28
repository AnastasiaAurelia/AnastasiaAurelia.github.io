/**
 * UC04 — small pure 3-D vector helpers shared by chapters 1–3 (cross/dot products, planes, plane patches).
 * Tuples are plain [x, y, z]; nothing here depends on React.
 */
import type { P3, Quad3 } from '@/components/library/view3d'

export type { P3 }

export const add3 = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const sub3 = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const scale3 = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s]
export const dot3 = (a: P3, b: P3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross3 = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const norm3 = (a: P3): number => Math.hypot(a[0], a[1], a[2])
export const lerp3 = (a: P3, b: P3, t: number): P3 => add3(scale3(a, 1 - t), scale3(b, t))
/** Unit vector, or null for (numerically) zero input — never divides by ~0. */
export const unit3 = (a: P3): P3 | null => {
  const n = norm3(a)
  return n < 1e-12 ? null : scale3(a, 1 / n)
}
/** Triple product a · (b × c) = det of the matrix with columns a, b, c. */
export const triple3 = (a: P3, b: P3, c: P3): number => dot3(a, cross3(b, c))

/** Two orthonormal vectors spanning the plane perpendicular to `n` (null when n is zero). */
export function planeBasis(n: P3): [P3, P3] | null {
  const nh = unit3(n)
  if (!nh) return null
  // start from the coordinate axis least aligned with n, so the cross product is well conditioned
  const ax = Math.abs(nh[0]) <= Math.abs(nh[1]) && Math.abs(nh[0]) <= Math.abs(nh[2]) ? 0 : Math.abs(nh[1]) <= Math.abs(nh[2]) ? 1 : 2
  const e: P3 = [0, 0, 0]
  e[ax] = 1
  const u = unit3(cross3(nh, e))!
  const v = cross3(nh, u)
  return [u, v]
}

/** Square patch of the plane through `centre` with normal `n`: side 2·half, n × n cells. */
export function planePatch(n: P3, centre: P3, half: number, cells = 4): Quad3[] {
  const basis = planeBasis(n)
  if (!basis) return []
  const [u, v] = basis
  const pt = (i: number, j: number): P3 => add3(centre, add3(scale3(u, -half + (2 * half * i) / cells), scale3(v, -half + (2 * half * j) / cells)))
  const out: Quad3[] = []
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      const pts: [P3, P3, P3, P3] = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]
      out.push({ pts, z: (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4 })
    }
  }
  return out
}

/**
 * The convex polygon in which the plane n·x = d cuts the axis-aligned box [lo, hi]³ (vertices in cyclic order),
 * or [] when the plane misses the box or touches it in fewer than three points.
 */
export function planeBoxPolygon(n: P3, d: number, lo: number, hi: number): P3[] {
  const nn = norm3(n)
  if (nn < 1e-9) return []
  const corners: P3[] = []
  for (const x of [lo, hi]) for (const y of [lo, hi]) for (const z of [lo, hi]) corners.push([x, y, z])
  const pts: P3[] = []
  const push = (p: P3) => {
    if (!pts.some((q) => norm3(sub3(p, q)) < 1e-7)) pts.push(p)
  }
  for (let i = 0; i < 8; i++) {
    for (let j = i + 1; j < 8; j++) {
      const a = corners[i]
      const b = corners[j]
      // box edges differ in exactly one coordinate
      if ((a[0] !== b[0] ? 1 : 0) + (a[1] !== b[1] ? 1 : 0) + (a[2] !== b[2] ? 1 : 0) !== 1) continue
      const fa = dot3(n, a) - d
      const fb = dot3(n, b) - d
      if (Math.abs(fa) < 1e-9 * nn) push(a)
      if (Math.abs(fb) < 1e-9 * nn) push(b)
      if (fa * fb < 0) push(lerp3(a, b, fa / (fa - fb)))
    }
  }
  if (pts.length < 3) return []
  const basis = planeBasis(n)!
  const c = scale3(pts.reduce((s, p) => add3(s, p), [0, 0, 0] as P3), 1 / pts.length)
  return pts
    .map((p) => ({ p, a: Math.atan2(dot3(sub3(p, c), basis[1]), dot3(sub3(p, c), basis[0])) }))
    .sort((p, q) => p.a - q.a)
    .map((o) => o.p)
}

/** Fan triangulation of a convex polygon as degenerate quads (the last vertex repeated), ready for Scene3D. */
export function fanQuads(poly: P3[]): Quad3[] {
  const out: Quad3[] = []
  for (let k = 1; k + 1 < poly.length; k++) {
    const pts: [P3, P3, P3, P3] = [poly[0], poly[k], poly[k + 1], poly[k + 1]]
    out.push({ pts, z: (pts[0][2] + pts[1][2] + pts[2][2]) / 3 })
  }
  return out
}

/** A flat quad (or triangle, repeating the last vertex) from corner points. */
export function faceQuad(a: P3, b: P3, c: P3, d: P3 = c): Quad3 {
  return { pts: [a, b, c, d], z: (a[2] + b[2] + c[2] + d[2]) / 4 }
}

/** Small right-angle marker polyline at `at` between directions `a` and `b` (3-D), side `size` in world units. */
export function rightAngle3(at: P3, a: P3, b: P3, size: number): P3[] {
  const ua = unit3(a)
  const ub = unit3(b)
  if (!ua || !ub) return []
  const pa = add3(at, scale3(ua, size))
  const pb = add3(at, scale3(ub, size))
  return [pa, add3(pa, scale3(ub, size)), pb]
}

/** Points of the circular arc about `at` from direction `a` to direction `b` (unit-sphere interpolation), radius r. */
export function arc3(at: P3, a: P3, b: P3, r: number, steps = 24): P3[] {
  const ua = unit3(a)
  const ub = unit3(b)
  if (!ua || !ub) return []
  const cosT = Math.max(-1, Math.min(1, dot3(ua, ub)))
  const theta = Math.acos(cosT)
  if (theta < 1e-6 || Math.abs(theta - Math.PI) < 1e-6) return []
  const s = Math.sin(theta)
  const out: P3[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const w = add3(scale3(ua, Math.sin((1 - t) * theta) / s), scale3(ub, Math.sin(t * theta) / s))
    out.push(add3(at, scale3(w, r)))
  }
  return out
}

/** Distance from p to the plane n·x = d (null when n is zero). */
export function distPointPlane(p: P3, n: P3, d: number): number | null {
  const nn = norm3(n)
  return nn < 1e-12 ? null : Math.abs(dot3(n, p) - d) / nn
}

/** Foot of the perpendicular from p onto the plane n·x = d (null when n is zero). */
export function footOnPlane(p: P3, n: P3, d: number): P3 | null {
  const nn = dot3(n, n)
  if (nn < 1e-18) return null
  return sub3(p, scale3(n, (dot3(n, p) - d) / nn))
}

/** Distance from p to the line q + t·v, and the foot of the perpendicular (null when v is zero). */
export function distPointLine(p: P3, q: P3, v: P3): { dist: number; foot: P3 } | null {
  const vv = dot3(v, v)
  if (vv < 1e-18) return null
  const qp = sub3(p, q)
  const t = dot3(qp, v) / vv
  const foot = add3(q, scale3(v, t))
  return { dist: norm3(cross3(qp, v)) / Math.sqrt(vv), foot }
}

/** Axis lines (arrows from the origin along +x, +y, +z) and their labels for a box [[x0,x1],[y0,y1],[z0,z1]]. */
export function axes3(b: [[number, number], [number, number], [number, number]]) {
  const lines = [
    { pts: [[Math.min(0, b[0][0]), 0, 0], [b[0][1], 0, 0]] as P3[], series: 'muted' as const, width: 1, arrow: 'end' as const },
    { pts: [[0, Math.min(0, b[1][0]), 0], [0, b[1][1], 0]] as P3[], series: 'muted' as const, width: 1, arrow: 'end' as const },
    { pts: [[0, 0, Math.min(0, b[2][0])], [0, 0, b[2][1]]] as P3[], series: 'muted' as const, width: 1, arrow: 'end' as const },
  ]
  const labels = [
    { at: [b[0][1], 0, 0] as P3, text: 'x', series: 'muted' as const, offset: [6, 14] as [number, number] },
    { at: [0, b[1][1], 0] as P3, text: 'y', series: 'muted' as const, offset: [6, 4] as [number, number] },
    { at: [0, 0, b[2][1]] as P3, text: 'z', series: 'muted' as const, offset: [8, 4] as [number, number] },
  ]
  return { lines, labels }
}
