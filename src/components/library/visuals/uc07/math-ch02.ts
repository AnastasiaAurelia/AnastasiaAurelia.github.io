/** UC07 chapter 2 — pure maths for f2-1 … f2-4 and i2-1 (geometry of linear programs). */

export type V2 = [number, number]

const EPS = 1e-9

/** Half-plane a·p ≤ b. */
export interface HalfPlane {
  name: string
  a: V2
  b: number
}

/** The running LP (P): max 2x + 3y subject to (1) x + 2y ≤ 10, (2) 3x + y ≤ 15, (3) x + y ≤ 8, (4) y ≤ 4, x, y ≥ 0. */
export const P_CONSTRAINTS: HalfPlane[] = [
  { name: '(1)', a: [1, 2], b: 10 },
  { name: '(2)', a: [3, 1], b: 15 },
  { name: '(3)', a: [1, 1], b: 8 },
  { name: '(4)', a: [0, 1], b: 4 },
]
export const P_NONNEG: HalfPlane[] = [
  { name: 'x ≥ 0', a: [-1, 0], b: 0 },
  { name: 'y ≥ 0', a: [0, -1], b: 0 },
]
export const P_CORNERS: V2[] = [
  [0, 0],
  [5, 0],
  [4, 3],
  [2, 4],
  [0, 4],
]
export const P_OPT: V2 = [4, 3]

/** Sutherland–Hodgman clip of a convex polygon by one half-plane. */
export function clipPolygon(poly: V2[], h: HalfPlane): V2[] {
  const out: V2[] = []
  const f = (p: V2) => h.a[0] * p[0] + h.a[1] * p[1] - h.b
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i]
    const q = poly[(i + 1) % poly.length]
    const fp = f(p)
    const fq = f(q)
    if (fp <= EPS) out.push(p)
    if ((fp < -EPS && fq > EPS) || (fp > EPS && fq < -EPS)) {
      const t = fp / (fp - fq)
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  }
  return out
}

/** Remove repeated consecutive vertices (distance ≤ 1e-9). */
export function dedupe(poly: V2[]): V2[] {
  const out: V2[] = []
  for (const p of poly) if (!out.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) <= 1e-7)) out.push(p)
  return out
}

/** Region of x, y ≥ 0 and the given half-planes, clipped from a large box. Vertices are counterclockwise and distinct. */
export function regionOf(hs: HalfPlane[]): V2[] {
  let poly: V2[] = [
    [0, 0],
    [100, 0],
    [100, 100],
    [0, 100],
  ]
  for (const h of hs) {
    poly = clipPolygon(poly, h)
    if (poly.length === 0) return []
  }
  return dedupe(poly)
}

export interface RegionP {
  /** Constraint (1) right-hand side is 10 + D. */
  D: number
  poly: V2[]
  /** 'empty' | 'point' | 'polygon' */
  kind: 'empty' | 'point' | 'polygon'
  /** Constraint (3) never touches the region. */
  redundant3: boolean
}

export function constraintsWithD(D: number): HalfPlane[] {
  return [{ ...P_CONSTRAINTS[0], b: 10 + D }, P_CONSTRAINTS[1], P_CONSTRAINTS[2], P_CONSTRAINTS[3]]
}

export function regionP(D: number): RegionP {
  // x + 2y ≤ 10 + D with D < −10 contradicts x, y ≥ 0 exactly; the clipper would otherwise keep float dust.
  if (D < -10 - EPS) return { D, poly: [], kind: 'empty', redundant3: true }
  const all = constraintsWithD(D)
  const poly = regionOf(all)
  const without3 = regionOf(all.filter((h) => h.name !== '(3)'))
  const redundant3 = without3.every((p) => P_CONSTRAINTS[2].a[0] * p[0] + P_CONSTRAINTS[2].a[1] * p[1] <= P_CONSTRAINTS[2].b + EPS)
  const kind = poly.length === 0 ? 'empty' : poly.length === 1 ? 'point' : 'polygon'
  return { D, poly, kind, redundant3 }
}

/** (c1, c2) = √13 (cos t, sin t), t in degrees. */
export const objectiveOf = (tDeg: number): V2 => {
  const t = (tDeg * Math.PI) / 180
  return [Math.sqrt(13) * Math.cos(t), Math.sqrt(13) * Math.sin(t)]
}
export const T_DEFAULT = (Math.atan2(3, 2) * 180) / Math.PI

export interface Optimum {
  /** Optimal vertices (1 for a unique optimum, 2 end points of an optimal edge). */
  corners: V2[]
  value: number
  unique: boolean
  /** Names of the constraints tight at every optimal point. */
  tight: string[]
}

/** Optimum of c·p over the region; ties within 1e-9 are alternative optima (reported as the two end points). */
export function optimumOf(poly: V2[], c: V2, maximise: boolean, hs: HalfPlane[]): Optimum | null {
  if (poly.length === 0) return null
  const sign = maximise ? 1 : -1
  const val = (p: V2) => c[0] * p[0] + c[1] * p[1]
  const best = Math.max(...poly.map((p) => sign * val(p)))
  const tied = poly.filter((p) => Math.abs(sign * val(p) - best) <= EPS)
  let corners = tied
  if (tied.length > 2) {
    // Collinear extra vertices: keep the two extreme ones along the edge.
    const d: V2 = [-c[1], c[0]]
    const s = tied.map((p) => p[0] * d[0] + p[1] * d[1])
    corners = [tied[s.indexOf(Math.min(...s))], tied[s.indexOf(Math.max(...s))]]
  }
  const all = [...hs, ...P_NONNEG]
  const tight = all.filter((h) => corners.every((p) => Math.abs(h.a[0] * p[0] + h.a[1] * p[1] - h.b) <= 1e-7)).map((h) => h.name)
  return { corners, value: val(corners[0]), unique: corners.length === 1, tight }
}

/** Shadow-price formula z = 17 + 7D/5 for the default objective: valid for −5 ≤ D ≤ 5/3. */
export const SHADOW_LO = -5
export const SHADOW_HI = 5 / 3
export const shadowValid = (D: number): boolean => D >= SHADOW_LO - EPS && D <= SHADOW_HI + EPS
export const shadowValue = (D: number): number => 17 + 1.4 * D

/* ───────── f2-3 / f2-4 helpers ───────── */

/** Panel B of f2-3: region x − y ≤ 2, x, y ≥ 0 cropped to [0, 8]². */
export const UNBOUNDED_REGION: V2[] = [
  [0, 0],
  [2, 0],
  [8, 6],
  [8, 8],
  [0, 8],
]
export const rayPoint = (t: number): V2 => [2 + t, t]

/** f2-4 right panel: triangles where |x1 − x2| ≥ 2 inside the box [0, 4]². */
export const T1: V2[] = [
  [2, 0],
  [4, 0],
  [4, 2],
]
export const T2: V2[] = [
  [0, 2],
  [0, 4],
  [2, 4],
]
export const inGap = (p: V2): boolean => Math.abs(p[0] - p[1]) >= 2 - EPS
/** Parameters s in [0, 1] of the segment a→b where |x1 − x2| ≥ 2: sorted intervals. */
export function segmentInside(a: V2, b: V2): [number, number][] {
  // g(s) = (a0 − a1) + s ((b0 − b1) − (a0 − a1)), want |g| ≥ 2.
  const g0 = a[0] - a[1]
  const g1 = b[0] - b[1]
  const out: [number, number][] = []
  const dg = g1 - g0
  if (Math.abs(dg) < 1e-12) return Math.abs(g0) >= 2 ? [[0, 1]] : []
  const sA = (2 - g0) / dg
  const sB = (-2 - g0) / dg
  const pos: [number, number] = dg > 0 ? [Math.max(0, sA), 1] : [0, Math.min(1, sA)]
  const neg: [number, number] = dg > 0 ? [0, Math.min(1, sB)] : [Math.max(0, sB), 1]
  for (const iv of [neg, pos]) if (iv[1] - iv[0] > 1e-12) out.push(iv)
  return out.sort((p, q) => p[0] - q[0])
}
export const lerp = (a: V2, b: V2, s: number): V2 => [a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])]

/** Worked example 2.3: λ = 1/4 point between p1 = (1, 3) and p2 = (4, 1), and the four constraint values there. */
export const W23_P1: V2 = [1, 3]
export const W23_P2: V2 = [4, 1]
export const W23_POINT = lerp(W23_P1, W23_P2, 0.25)
export const constraintValues = (p: V2): number[] => P_CONSTRAINTS.map((h) => h.a[0] * p[0] + h.a[1] * p[1])
