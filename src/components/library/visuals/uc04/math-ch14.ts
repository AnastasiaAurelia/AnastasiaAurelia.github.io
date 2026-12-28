/**
 * UC04 chapter 14 — pure mathematics for f14-1 … f14-4, i14-1 and i14-2 (Green's theorem).
 */
import { lineIntegral, simpson } from './math-ch12'

export type V2 = [number, number]

/* ───────── f14-1: region, orientation, figure eight ───────── */

export const f141Radius = (theta: number) => 2 + 0.5 * Math.cos(3 * theta)
export const f141Point = (theta: number): V2 => [f141Radius(theta) * Math.cos(theta), f141Radius(theta) * Math.sin(theta)]
/** Velocity d/dθ of the boundary point (increasing θ = counterclockwise). */
export const f141Velocity = (theta: number): V2 => {
  const r = f141Radius(theta)
  const rp = -1.5 * Math.sin(3 * theta)
  return [rp * Math.cos(theta) - r * Math.sin(theta), rp * Math.sin(theta) + r * Math.cos(theta)]
}
/** Arrowhead parameters in panel (a). */
export const F141_ARROW_THETAS = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]
/** "Region on the left" markers: 0.4-unit arrows along the unit tangent rotated by +90°. */
export const F141_LEFT_THETAS = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3]
export function f141LeftMarker(theta: number): [V2, V2] {
  const p = f141Point(theta)
  const v = f141Velocity(theta)
  const n = Math.hypot(v[0], v[1])
  const left: V2 = [-v[1] / n, v[0] / n]
  return [p, [p[0] + 0.4 * left[0], p[1] + 0.4 * left[1]]]
}
/** Figure eight scaled by 2: x = 2 sin 2t, y = 2 sin t. */
export const f141Eight = (t: number): V2 => [2 * Math.sin(2 * t), 2 * Math.sin(t)]
export const f141EightVelocity = (t: number): V2 => [4 * Math.cos(2 * t), 2 * Math.cos(t)]
export const F141_EIGHT_ARROW_TS = [Math.PI / 8, (9 * Math.PI) / 8]
/** Sample n + 1 points of a parametric curve. */
export function sampleCurve(p: (t: number) => V2, t0: number, t1: number, n: number): V2[] {
  return Array.from({ length: n + 1 }, (_, i) => p(t0 + ((t1 - t0) * i) / n))
}
/** Signed area of a closed polygon (counterclockwise positive). */
export function shoelace(pts: V2[]): number {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % pts.length]
    s += a[0] * b[1] - b[0] * a[1]
  }
  return s / 2
}

/* ───────── f14-2: the curl 9 − x² − y² ───────── */

export const f142Curl = (x: number, y: number) => 9 - x * x - y * y
export const F142_CLIP: [number, number] = [-16, 9]
export const F142_LEVELS = [-16, -7, 0, 5, 8]
/** Circulation of F = <y³/3, 9x − x³/3> round the counterclockwise circle of radius ρ about the origin. */
export const f142Circulation = (rho: number) => 2 * Math.PI * ((9 * rho * rho) / 2 - rho ** 4 / 4)
export const F142_CIRCLES = [
  { rho: 2, series: 'lib-c2' as const, label: 'I = 28π ≈ 87.96', exact: 28 * Math.PI },
  { rho: 3, series: 'lib-c1' as const, label: 'I = 81π/2 ≈ 127.23 (maximum)', exact: (81 * Math.PI) / 2 },
  { rho: 4, series: 'lib-c3' as const, label: 'I = 16π ≈ 50.27', exact: 16 * Math.PI },
]
/** Numerical line integral of F = <y³/3, 9x − x³/3> round that circle. */
export function f142CirculationNumeric(rho: number): number {
  return lineIntegral((x, y) => [(y * y * y) / 3, 9 * x - (x * x * x) / 3], (t) => [rho * Math.cos(t), rho * Math.sin(t)], (t) => [-rho * Math.sin(t), rho * Math.cos(t)], 0, 2 * Math.PI)
}
/** Heat-map colour weights: fraction of the clipped range (positive over 9, negative over 16). */
export function f142Weight(v: number): { sign: 1 | -1; t: number } {
  const c = Math.min(F142_CLIP[1], Math.max(F142_CLIP[0], v))
  return c >= 0 ? { sign: 1, t: c / F142_CLIP[1] } : { sign: -1, t: -c / -F142_CLIP[0] }
}

/* ───────── f14-3: cut and vertically simple region ───────── */

export const F143_CUT_OFFSET = 0.08
/** Ellipse x²/9 + y²/4 = 1. */
export const f143Ellipse = (t: number): V2 => [3 * Math.cos(t), 2 * Math.sin(t)]
export const F143_A = 0.5
export const F143_B = 3.5
export const f143F1 = (x: number) => 0.5 + 0.3 * Math.sin(x)
export const f143F2 = (x: number) => 2.5 + 0.5 * Math.cos(1.5 * x)
/** Largest of f1 and smallest of f2 on [a, b] (the chapter checks f1 ≤ 0.8 < 2.0 ≤ f2). */
export function f143Bounds(n = 3000): { f1Max: number; f2Min: number } {
  let f1Max = -Infinity
  let f2Min = Infinity
  for (let i = 0; i <= n; i++) {
    const x = F143_A + ((F143_B - F143_A) * i) / n
    f1Max = Math.max(f1Max, f143F1(x))
    f2Min = Math.min(f2Min, f143F2(x))
  }
  return { f1Max, f2Min }
}

/* ───────── f14-4: one arch of the cycloid ───────── */

export const f144Arch = (theta: number): V2 => [theta - Math.sin(theta), 1 - Math.cos(theta)]
export const f144ArchVelocity = (theta: number): V2 => [1 - Math.cos(theta), Math.sin(theta)]
export const F144_AREA = 3 * Math.PI
export const F144_RECT_AREA = 4 * Math.PI

/* ───────── i14-1: Green's theorem on a polygon ───────── */

export type GreenFieldId = 1 | 2 | 3 | 4 | 5
export const GREEN_FIELDS: GreenFieldId[] = [1, 2, 3, 4, 5]
export const GREEN_FIELD_TEXT: Record<GreenFieldId, string> = {
  1: '1: F = ⟨xy, x²⟩, curl x',
  2: '2: rotation ⟨−y, x⟩, curl 2',
  3: '3: ⟨−y³, x³⟩, curl 3(x² + y²)',
  4: '4: ⟨y e^(−x), x²/2 − e^(−x)⟩, curl x',
  5: '5: vortex ⟨−y, x⟩/(x² + y²), curl 0 away from the origin',
}
export function greenField(f: GreenFieldId, x: number, y: number): V2 {
  switch (f) {
    case 1: return [x * y, x * x]
    case 2: return [-y, x]
    case 3: return [-y * y * y, x * x * x]
    case 4: return [y * Math.exp(-x), (x * x) / 2 - Math.exp(-x)]
    default: {
      const r2 = x * x + y * y
      return r2 < 1e-24 ? [NaN, NaN] : [-y / r2, x / r2]
    }
  }
}
export function greenCurl(f: GreenFieldId, x: number, y: number): number {
  switch (f) {
    case 1: return x
    case 2: return 2
    case 3: return 3 * (x * x + y * y)
    case 4: return x
    default: return 0
  }
}
export const I141_DEFAULT_VERTICES: V2[] = [[0, 0], [3, 0], [4, 2], [2, 4], [-1, 2]]
export const I141_WINDOW = 5

/** Gauss–Legendre nodes and weights on [−1, 1] (Newton iteration on P_n). */
export function gaussLegendre(n: number): { x: number[]; w: number[] } {
  const x: number[] = []
  const w: number[] = []
  for (let i = 0; i < n; i++) {
    let z = Math.cos((Math.PI * (i + 0.75)) / (n + 0.5))
    let dp = 1
    for (let it = 0; it < 100; it++) {
      let p1 = 1
      let p2 = 0
      for (let j = 1; j <= n; j++) {
        const p3 = p2
        p2 = p1
        p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j
      }
      dp = (n * (z * p1 - p2)) / (z * z - 1)
      const dz = p1 / dp
      z -= dz
      if (Math.abs(dz) < 1e-15) break
    }
    x.push(z)
    w.push(2 / ((1 - z * z) * dp * dp))
  }
  return { x, w }
}
const GL20 = gaussLegendre(20)
const GL8 = gaussLegendre(8)

/** Line integral ∫ M dx + N dy along the segment a → b, 20-point Gauss–Legendre. */
export function segmentIntegral(f: GreenFieldId, a: V2, b: V2): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  let s = 0
  for (let k = 0; k < GL20.x.length; k++) {
    const u = (GL20.x[k] + 1) / 2
    const F = greenField(f, a[0] + u * dx, a[1] + u * dy)
    s += GL20.w[k] * (F[0] * dx + F[1] * dy)
  }
  return s / 2
}
/** Signed angle subtended at the origin by the segment a → b (exact vortex integral over the segment). */
export function subtendedAngle(a: V2, b: V2): number {
  return Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1])
}
/** Distance from the point p to the segment a–b. */
export function distToSegment(p: V2, a: V2, b: V2): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L2 = dx * dx + dy * dy
  const t = L2 < 1e-24 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2))
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy))
}
const cross = (o: V2, a: V2, b: V2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const EPS = 1e-9
/** Do the closed segments p1p2 and p3p4 share a point? (touching counts). */
export function segmentsMeet(p1: V2, p2: V2, p3: V2, p4: V2): boolean {
  const d1 = cross(p3, p4, p1)
  const d2 = cross(p3, p4, p2)
  const d3 = cross(p1, p2, p3)
  const d4 = cross(p1, p2, p4)
  if (((d1 > EPS && d2 < -EPS) || (d1 < -EPS && d2 > EPS)) && ((d3 > EPS && d4 < -EPS) || (d3 < -EPS && d4 > EPS))) return true
  const on = (a: V2, b: V2, p: V2) => Math.abs(cross(a, b, p)) <= EPS && Math.min(a[0], b[0]) - EPS <= p[0] && p[0] <= Math.max(a[0], b[0]) + EPS && Math.min(a[1], b[1]) - EPS <= p[1] && p[1] <= Math.max(a[1], b[1]) + EPS
  return on(p3, p4, p1) || on(p3, p4, p2) || on(p1, p2, p3) || on(p1, p2, p4)
}
/** Remove consecutive duplicate vertices (including last = first). */
export function dedupe(pts: V2[]): V2[] {
  const out: V2[] = []
  for (const p of pts) if (!out.length || Math.hypot(p[0] - out[out.length - 1][0], p[1] - out[out.length - 1][1]) > 1e-9) out.push(p)
  while (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) <= 1e-9) out.pop()
  return out
}
/** True when the closed polygon is a simple closed curve: no two non-adjacent edges meet and adjacent edges do not fold back. */
export function isSimple(pts0: V2[]): boolean {
  const pts = dedupe(pts0)
  const n = pts.length
  if (n < 3) return false
  for (let i = 0; i < n; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % n]
    const c = pts[(i + 2) % n]
    // adjacent edges a→b, b→c overlapping: collinear and folded back
    if (Math.abs(cross(a, b, c)) <= EPS && (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]) < 0) return false
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue
      if (segmentsMeet(a, b, pts[j], pts[(j + 1) % n])) return false
    }
  }
  return true
}
/** All vertices on one line (within tolerance). */
export function allCollinear(pts0: V2[]): boolean {
  const pts = dedupe(pts0)
  if (pts.length < 3) return true
  return pts.every((p) => Math.abs(cross(pts[0], pts[1], p)) <= 1e-9 * Math.max(1, Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1])))
}
/** Ear-clipping triangulation of a simple counterclockwise polygon. */
export function triangulate(pts0: V2[]): [V2, V2, V2][] {
  const pts = dedupe(pts0)
  const idx = pts.map((_, i) => i)
  const tris: [V2, V2, V2][] = []
  const inside = (p: V2, a: V2, b: V2, c: V2) => cross(a, b, p) >= -EPS && cross(b, c, p) >= -EPS && cross(c, a, p) >= -EPS
  let guard = 0
  while (idx.length > 3 && guard++ < 1000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const ia = idx[(k + idx.length - 1) % idx.length]
      const ib = idx[k]
      const ic = idx[(k + 1) % idx.length]
      const a = pts[ia]
      const b = pts[ib]
      const c = pts[ic]
      if (cross(a, b, c) <= EPS) continue
      if (idx.some((j) => j !== ia && j !== ib && j !== ic && inside(pts[j], a, b, c))) continue
      tris.push([a, b, c])
      idx.splice(k, 1)
      clipped = true
      break
    }
    if (!clipped) {
      // collinear leftovers: drop a flat vertex
      const k = idx.findIndex((_, q) => Math.abs(cross(pts[idx[(q + idx.length - 1) % idx.length]], pts[idx[q]], pts[idx[(q + 1) % idx.length]])) <= EPS)
      if (k < 0) break
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3) tris.push([pts[idx[0]], pts[idx[1]], pts[idx[2]]])
  return tris
}
/** ∬ g dA over a triangle: 8 × 8 Gauss–Legendre on the square mapped to the triangle. */
export function triangleIntegral(g: (x: number, y: number) => number, a: V2, b: V2, c: V2): number {
  const area2 = cross(a, b, c)
  let s = 0
  for (let i = 0; i < GL8.x.length; i++) {
    const xi = (GL8.x[i] + 1) / 2
    for (let j = 0; j < GL8.x.length; j++) {
      const eta = (GL8.x[j] + 1) / 2
      const u = xi
      const v = eta * (1 - xi)
      const px = a[0] + u * (b[0] - a[0]) + v * (c[0] - a[0])
      const py = a[1] + u * (b[1] - a[1]) + v * (c[1] - a[1])
      s += GL8.w[i] * GL8.w[j] * (1 - xi) * g(px, py)
    }
  }
  return (s / 4) * area2
}
/** Winding number of the polygon about p (rounded). */
export function windingAbout(pts: V2[], p: V2): number {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const a: V2 = [pts[i][0] - p[0], pts[i][1] - p[1]]
    const b: V2 = [pts[(i + 1) % pts.length][0] - p[0], pts[(i + 1) % pts.length][1] - p[1]]
    s += subtendedAngle(a, b)
  }
  return Math.round(s / (2 * Math.PI))
}

export interface GreenResult {
  kind: 'ok' | 'crossing' | 'degenerate'
  orientation: 'counterclockwise' | 'clockwise'
  /** Absolute shoelace area. */
  area: number
  signedArea: number
  /** Line integral, or null when undefined (see lineNote). */
  line: number | null
  lineNote: string | null
  /** Value shown for the double integral (minus the region integral for clockwise curves), or null (see doubleNote). */
  double: number | null
  doubleNote: string | null
  /** line − double when both exist. */
  difference: number | null
  message: string | null
}
const ORIGIN: V2 = [0, 0]

export function analyzePolygon(f: GreenFieldId, verts: V2[]): GreenResult {
  const signedArea = shoelace(verts)
  const orientation = signedArea >= 0 ? 'counterclockwise' : 'clockwise'
  const base = { orientation, area: Math.abs(signedArea), signedArea } as const
  if (allCollinear(verts)) {
    return { ...base, kind: 'degenerate', area: 0, line: 0, lineNote: null, double: 0, doubleNote: null, difference: 0, message: 'Degenerate polygon: no enclosed region.' }
  }
  // line integral
  const n = verts.length
  const edges: [V2, V2][] = verts.map((p, i) => [p, verts[(i + 1) % n]])
  let line: number | null = 0
  let lineNote: string | null = null
  if (f === 5) {
    if (edges.some(([a, b]) => distToSegment(ORIGIN, a, b) < 1e-9)) {
      line = null
      lineNote = 'undefined: the curve passes through (0, 0), where G is undefined'
    } else line = edges.reduce((s, [a, b]) => s + subtendedAngle(a, b), 0)
  } else line = edges.reduce((s, [a, b]) => s + segmentIntegral(f, a, b), 0)
  if (line !== null && !Number.isFinite(line)) {
    line = null
    lineNote = 'undefined'
  }
  const simple = isSimple(verts)
  if (!simple) {
    return { ...base, kind: 'crossing', line, lineNote, double: null, doubleNote: null, difference: null, message: 'The curve crosses itself: it is not simple, so Theorem 14.1 does not apply as stated.' }
  }
  let double: number | null = null
  let doubleNote: string | null = null
  if (f === 5 && lineNote) {
    double = null
  } else if (f === 5 && windingAbout(verts, ORIGIN) !== 0) {
    doubleNote = 'not available: G is undefined at (0, 0), which is inside the region'
  } else {
    const ccw = signedArea > 0 ? dedupe(verts) : dedupe(verts).reverse()
    const region = triangulate(ccw).reduce((s, [a, b, c]) => s + triangleIntegral((x, y) => greenCurl(f, x, y), a, b, c), 0)
    double = signedArea > 0 ? region : -region
    if (!Number.isFinite(double)) {
      double = null
      doubleNote = 'undefined'
    }
  }
  const difference = line !== null && double !== null ? line - double : null
  return { ...base, kind: 'ok', line, lineNote, double, doubleNote, difference, message: null }
}

/* ───────── i14-2: planimeter ───────── */

export type ShapeId = 'ellipse' | 'cycloid' | 'pentagon'
export const SHAPES: ShapeId[] = ['ellipse', 'cycloid', 'pentagon']
export const SHAPE_TEXT: Record<ShapeId, string> = { ellipse: 'Ellipse', cycloid: 'Cycloid region', pentagon: 'Pentagon' }
export const I142_DEFAULT = { shape: 'ellipse' as ShapeId, a: 3, b: 2, s: 1, clockwise: false }
export const I142_A_RANGE: Record<ShapeId, [number, number]> = { ellipse: [0.5, 4], cycloid: [0.5, 2], pentagon: [0.5, 4] }
export const I142_B_RANGE: [number, number] = [0.5, 4]
export const PENTAGON: V2[] = [[0, 0], [3, 0], [4, 2], [2, 4], [-1, 2]]

interface Piece {
  s0: number
  s1: number
  pos: (s: number) => V2
  vel: (s: number) => V2
}
/** The counterclockwise curve as pieces, each smooth on its s-interval (s ∈ [0, 1]). */
export function shapePieces(shape: ShapeId, a: number, b: number): Piece[] {
  if (shape === 'ellipse') {
    return [{ s0: 0, s1: 1, pos: (s) => [a * Math.cos(2 * Math.PI * s), b * Math.sin(2 * Math.PI * s)], vel: (s) => [-2 * Math.PI * a * Math.sin(2 * Math.PI * s), 2 * Math.PI * b * Math.cos(2 * Math.PI * s)] }]
  }
  if (shape === 'cycloid') {
    const th = (s: number) => 4 * Math.PI * (1 - s)
    return [
      { s0: 0, s1: 0.5, pos: (s) => [4 * Math.PI * a * s, 0], vel: () => [4 * Math.PI * a, 0] },
      {
        s0: 0.5,
        s1: 1,
        pos: (s) => [a * (th(s) - Math.sin(th(s))), a * (1 - Math.cos(th(s)))],
        vel: (s) => [-4 * Math.PI * a * (1 - Math.cos(th(s))), -4 * Math.PI * a * Math.sin(th(s))],
      },
    ]
  }
  return PENTAGON.map((p, i) => {
    const q = PENTAGON[(i + 1) % PENTAGON.length]
    return { s0: i / 5, s1: (i + 1) / 5, pos: (s: number): V2 => { const u = 5 * s - i; return [p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])] }, vel: (): V2 => [5 * (q[0] - p[0]), 5 * (q[1] - p[1])] }
  })
}
/** Pieces of the traversal in the chosen direction: clockwise replaces s by 1 − s from the same start point. */
export function directedPieces(shape: ShapeId, a: number, b: number, clockwise: boolean): Piece[] {
  const ccw = shapePieces(shape, a, b)
  if (!clockwise) return ccw
  return ccw
    .map((p) => ({ s0: 1 - p.s1, s1: 1 - p.s0, pos: (s: number) => p.pos(1 - s), vel: (s: number): V2 => { const v = p.vel(1 - s); return [-v[0], -v[1]] } }))
    .sort((u, v) => u.s0 - v.s0)
}
export function penPoint(shape: ShapeId, a: number, b: number, clockwise: boolean, s: number): V2 {
  const pieces = directedPieces(shape, a, b, clockwise)
  const p = pieces.find((q) => s <= q.s1 + 1e-12) ?? pieces[pieces.length - 1]
  return p.pos(Math.min(Math.max(s, p.s0), p.s1))
}
export interface Planimeter {
  X: number
  Y: number
  H: number
  pen: V2
  xyPen: number
  exactArea: number
}
export const exactArea = (shape: ShapeId, a: number, b: number): number => (shape === 'ellipse' ? Math.PI * a * b : shape === 'cycloid' ? 3 * Math.PI * a * a : 13)
/** Running integrals X = ∫ x dy, Y = −∫ y dx, H = ½∫(x dy − y dx) from s = 0 to s (Simpson, ≥ 400 points per piece). */
export function planimeter(shape: ShapeId, a: number, b: number, clockwise: boolean, s: number): Planimeter {
  const pieces = directedPieces(shape, a, b, clockwise)
  let X = 0
  let Y = 0
  for (const p of pieces) {
    if (s <= p.s0) break
    const hi = Math.min(s, p.s1)
    // ≥ 1200 Simpson sub-intervals per full smooth piece (the spec asks for 400; the finer grid keeps X − Y = Δ(xy) to 1e-9)
    const n = Math.max(16, 2 * Math.ceil((1200 * (hi - p.s0)) / (p.s1 - p.s0) / 2))
    X += simpson((u) => p.pos(u)[0] * p.vel(u)[1], p.s0, hi, n)
    Y += simpson((u) => -p.pos(u)[1] * p.vel(u)[0], p.s0, hi, n)
  }
  const pen = penPoint(shape, a, b, clockwise, s)
  const sign = clockwise ? -1 : 1
  return { X, Y, H: (X + Y) / 2, pen, xyPen: pen[0] * pen[1], exactArea: sign * exactArea(shape, a, b) }
}
/** Points of the whole curve (for the faint outline) or of the part from 0 to s. */
export function tracePoints(shape: ShapeId, a: number, b: number, clockwise: boolean, s: number, perPiece = 160): V2[] {
  const out: V2[] = []
  for (const p of directedPieces(shape, a, b, clockwise)) {
    if (s <= p.s0) break
    const hi = Math.min(s, p.s1)
    const n = Math.max(2, Math.ceil((perPiece * (hi - p.s0)) / (p.s1 - p.s0)))
    for (let i = 0; i <= n; i++) out.push(p.pos(p.s0 + ((hi - p.s0) * i) / n))
  }
  return out
}
