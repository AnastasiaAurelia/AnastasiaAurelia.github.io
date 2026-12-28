/**
 * UC04 chapter 12 — pure mathematics for f12-1 … f12-4 and i12-1 (vector fields and line integrals).
 */

type V2 = [number, number]

/* ───────── f12-1: four standard fields ───────── */

export type PanelId = 'a' | 'b' | 'c' | 'd'
export const F121_PANELS: PanelId[] = ['a', 'b', 'c', 'd']
export const F121_TITLE: Record<PanelId, string> = {
  a: '(a) constant F = <0, −1>',
  b: '(b) radial F = <x, y>',
  c: '(c) swirl F = <−y, x>',
  d: '(d) shrinking radial F = <x, y>/r²',
}
/** Field of panel a–d; null where it is undefined (the origin in d). */
export function f121Field(p: PanelId, x: number, y: number): V2 | null {
  if (p === 'a') return [0, -1]
  if (p === 'b') return [x, y]
  if (p === 'c') return [-y, x]
  const r2 = x * x + y * y
  return r2 < 1e-12 ? null : [x / r2, y / r2]
}
/** Plane units of arrow length per unit |F| in panels b, c, d. */
export const F121_SCALE = 0.2
/** Arrow length of the field vector in plane units: constant 0.2 in (a), 0.2·|F| elsewhere. */
export function f121ArrowLength(p: PanelId, x: number, y: number): number {
  const F = f121Field(p, x, y)
  if (!F) return 0
  return p === 'a' ? 0.2 : F121_SCALE * Math.hypot(F[0], F[1])
}
/** Arrow (tail, tip) at a lattice point, or null where it is omitted (undefined or zero field). */
export function f121Arrow(p: PanelId, x: number, y: number): [V2, V2] | null {
  const F = f121Field(p, x, y)
  if (!F) return null
  const n = Math.hypot(F[0], F[1])
  if (n < 1e-12) return null
  const L = f121ArrowLength(p, x, y)
  return [[x, y], [x + (F[0] / n) * L, y + (F[1] / n) * L]]
}
export const F121_LATTICE: number[] = Array.from({ length: 9 }, (_, k) => -2 + 0.5 * k)
export const f121Magnitude = (p: PanelId, x: number, y: number): number | null => { const F = f121Field(p, x, y); return F ? Math.hypot(F[0], F[1]) : null }

/* ───────── fields of i12-1, f12-2, f12-3 ───────── */

export type FieldId = 'A' | 'B' | 'C'
export const FIELD_IDS: FieldId[] = ['A', 'B', 'C']
export const FIELD_TEXT: Record<FieldId, string> = { A: 'A: F = <y², x>', B: 'B: F = <y, x>', C: 'C: F = <−y, x>' }
export function fieldVec(f: FieldId, x: number, y: number): V2 {
  return f === 'A' ? [y * y, x] : f === 'B' ? [y, x] : [-y, x]
}
export const fA = (x: number, y: number): V2 => fieldVec('A', x, y)

/** Composite Simpson rule of g on [a, b] with n (even) panels. */
export function simpson(g: (t: number) => number, a: number, b: number, n = 2000): number {
  const h = (b - a) / n
  let s = g(a) + g(b)
  for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * g(a + k * h)
  return (s * h) / 3
}
/** ∫ F · dr along r(t), t ∈ [t0, t1]. */
export function lineIntegral(F: (x: number, y: number) => V2, r: (t: number) => V2, rp: (t: number) => V2, t0: number, t1: number, n = 2000): number {
  return simpson((t) => { const p = r(t); const f = F(p[0], p[1]); const d = rp(t); return f[0] * d[0] + f[1] * d[1] }, t0, t1, n)
}

/* ───────── f12-2: eight displacements along the parabola ───────── */

export const F122_N = 8
export const F122_EXACT = 176 / 15
export const F122_ARROW_SCALE = 0.04
export const F122_ARROW_CAP = 0.9
export const parabolaPoint = (x: number): V2 => [x, x * x]
export interface Piece {
  i: number
  start: V2
  end: V2
  dr: V2
  F: V2
  contribution: number
}
/** The n pieces of the parabola y = x², 0 ≤ x ≤ 2 (equal steps in x), with F(start) · Δr. */
export function parabolaPieces(n: number): Piece[] {
  return Array.from({ length: n }, (_, i) => {
    const start = parabolaPoint((2 * i) / n)
    const end = parabolaPoint((2 * (i + 1)) / n)
    const dr: V2 = [end[0] - start[0], end[1] - start[1]]
    const F = fA(start[0], start[1])
    return { i, start, end, dr, F, contribution: F[0] * dr[0] + F[1] * dr[1] }
  })
}
export const parabolaSum = (n: number) => parabolaPieces(n).reduce((s, p) => s + p.contribution, 0)
export const F122_REFINEMENT = [4, 8, 16, 100, 10000]
/** Arrow length (plane units) of F drawn at reduced scale, capped. */
export function f122ArrowLength(F: V2): number {
  return Math.min(F122_ARROW_CAP, F122_ARROW_SCALE * Math.hypot(F[0], F[1]))
}

/* ───────── f12-3: four routes from (0, 0) to (2, 4) ───────── */

export interface Route {
  id: string
  name: string
  series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'
  /** Corner points of the (piecewise linear) route, or null for the parabola. */
  pts: V2[] | null
  work: number
  workText: string
  /** Parameter point 0 ≤ t ≤ 1 on the route. */
  at: (t: number) => V2
}
export const ROUTES: Route[] = [
  { id: 'parabola', name: 'parabola', series: 'lib-c1', pts: null, work: 176 / 15, workText: '176/15', at: (t) => parabolaPoint(2 * t) },
  { id: 'line', name: 'straight line', series: 'lib-c2', pts: [[0, 0], [2, 4]], work: 44 / 3, workText: '44/3', at: (t) => [2 * t, 4 * t] },
  { id: 'right-up', name: 'right then up', series: 'lib-c3', pts: [[0, 0], [2, 0], [2, 4]], work: 8, workText: '8', at: (t) => (t < 0.5 ? [4 * t, 0] : [2, 8 * (t - 0.5)]) },
  { id: 'up-right', name: 'up then right', series: 'lib-c4', pts: [[0, 0], [0, 4], [2, 4]], work: 32, workText: '32', at: (t) => (t < 0.5 ? [0, 8 * t] : [4 * (t - 0.5), 4]) },
]
/** Numerical work of field A along a route (to cross-check the exact values). */
export function routeWorkNumeric(route: Route): number {
  if (!route.pts) return lineIntegral(fA, (t) => [t, t * t], (t) => [1, 2 * t], 0, 2)
  let s = 0
  for (let k = 0; k + 1 < route.pts.length; k++) {
    const a = route.pts[k]
    const b = route.pts[k + 1]
    s += lineIntegral(fA, (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], () => [b[0] - a[0], b[1] - a[1]], 0, 1)
  }
  return s
}
export const F123_ARROW_SCALE = 0.02
export const F123_ARROW_CAP = 0.35
export function capArrow(F: V2, scale: number, cap: number): V2 {
  const n = Math.hypot(F[0], F[1])
  if (n < 1e-12) return [0, 0]
  const L = Math.min(cap, scale * n)
  return [(F[0] / n) * L, (F[1] / n) * L]
}

/* ───────── f12-4: reading line integrals from geometry ───────── */

export const F124_R = 2
export const swirl = (x: number, y: number): V2 => [-y, x]
/** 24 arrows tangent to the circle of radius 2 at angles 15k° (tail, tip), length 0.4. */
export function f124Circle(): [V2, V2][] {
  return Array.from({ length: 24 }, (_, k) => {
    const t = (15 * k * Math.PI) / 180
    const p: V2 = [F124_R * Math.cos(t), F124_R * Math.sin(t)]
    const F = swirl(p[0], p[1])
    return [p, [p[0] + 0.2 * F[0], p[1] + 0.2 * F[1]]] as [V2, V2]
  })
}
export const F124_FT = 2
export const F124_LAP = 8 * Math.PI
export const F124_LENGTH = 4 * Math.PI
export const F124_ARC = (4 * Math.PI) / 3
export const F124_SECTOR_TOTAL = F124_ARC
export const F124_S = [0.4, 0.8, 1.2, 1.6, 2.0]
/** Field arrows on the legs of the sector (tail, tip), scale 0.2 per unit |F|. */
export function f124Leg(leg: 1 | 2 | 3): [V2, V2][] {
  const a60 = Math.PI / 3
  const pts: V2[] = leg === 1 ? F124_S.map((s) => [s, 0] as V2) : leg === 3 ? F124_S.map((s) => [s * Math.cos(a60), s * Math.sin(a60)] as V2) : Array.from({ length: 5 }, (_, k) => { const t = (a60 * (k + 1)) / 6; return [F124_R * Math.cos(t), F124_R * Math.sin(t)] as V2 })
  return pts.map((p) => { const F = swirl(p[0], p[1]); return [p, [p[0] + 0.2 * F[0], p[1] + 0.2 * F[1]]] as [V2, V2] })
}
/** F · T along each leg (leg 1: 0, arc: 2, leg 3: 0) and the leg contributions. */
export const F124_CONTRIB: [number, number, number] = [0, F124_ARC, 0]
export function sectorWorkNumeric(): number {
  const F = swirl
  const leg1 = lineIntegral(F, (t) => [2 * t, 0], () => [2, 0], 0, 1)
  const arc = lineIntegral(F, (t) => [2 * Math.cos(t), 2 * Math.sin(t)], (t) => [-2 * Math.sin(t), 2 * Math.cos(t)], 0, Math.PI / 3)
  const leg3 = lineIntegral(F, (t) => [2 * (1 - t) * Math.cos(Math.PI / 3), 2 * (1 - t) * Math.sin(Math.PI / 3)], () => [-2 * Math.cos(Math.PI / 3), -2 * Math.sin(Math.PI / 3)], 0, 1)
  return leg1 + arc + leg3
}

/* ───────── i12-1: route family y = 4 (x/2)^p ───────── */

export const I121_DEFAULT = { field: 'A' as FieldId, p: 2 }
export const I121_P_RANGE: V2 = [0.25, 4]
/** Exact work of field `f` along x = 2s, y = 4 s^p, 0 ≤ s ≤ 1. */
export function work(f: FieldId, p: number): number {
  if (f === 'A') return 32 / (2 * p + 1) + (8 * p) / (p + 1)
  if (f === 'B') return 8
  return (8 * (p - 1)) / (p + 1)
}
/** Limits of W(p) as p → 0 and p → ∞, ordered [min, max] (field A: 8 to 32, field C: −8 to 8, field B: 8 to 8). */
export function workLimits(f: FieldId): V2 {
  if (f === 'A') return [8, 32]
  if (f === 'B') return [8, 8]
  return [-8, 8]
}
export const routePoint = (p: number, s: number): V2 => [2 * s, 4 * Math.pow(s, p)]
export const routeVelocity = (p: number, s: number): V2 => [2, 4 * p * Math.pow(s, p - 1)]
/** Numerical work along the route, by Simpson with a substitution that tames the s^(p−1) endpoint when p < 1. */
export function workNumeric(f: FieldId, p: number, n = 4000): number {
  // s = w^k removes the endpoint singularity of s^(p−1): choose k so that the integrand is smooth in w.
  const k = p < 1 ? Math.ceil(2 / p) : 1
  return simpson((w) => {
    if (w === 0) return 0 // the integrand behaves like w^(k·p − 1) with k·p ≥ 2, so its limit at 0 is 0
    const s = Math.pow(w, k)
    const F = fieldVec(f, ...routePoint(p, s))
    const v = routeVelocity(p, s)
    return (F[0] * v[0] + F[1] * v[1]) * k * Math.pow(w, k - 1)
  }, 0, 1, n)
}
/** Parts of the field-A formula, 32/(2p+1) and 8p/(p+1). */
export const workPartsA = (p: number): [number, number] => [32 / (2 * p + 1), (8 * p) / (p + 1)]
/** Scale that makes the longest arrow of field f on the lattice 0.35 plane units. */
export function i121Scale(f: FieldId): number {
  let m = 0
  for (let x = 0; x <= 2.0001; x += 0.5) for (let y = 0; y <= 4.0001; y += 0.5) { const F = fieldVec(f, x, y); m = Math.max(m, Math.hypot(F[0], F[1])) }
  return 0.35 / m
}
export const I121_LATTICE_X = [0, 0.5, 1, 1.5, 2]
export const I121_LATTICE_Y = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]
