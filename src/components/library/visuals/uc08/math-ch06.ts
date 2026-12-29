/**
 * UC08 chapter 6 — pure mathematics for f6-1 … f6-6, i6-1 and i6-2 (localization and cutting-plane methods).
 *
 * Planar convex polygons (counter-clockwise vertex lists), half-plane clipping, the four classical centers
 * (center of gravity, Chebyshev, analytic, maximum-volume inscribed ellipsoid), the running example
 * f(x) = max{x1 + x2, −2x1 + x2 + 1, x1 − 2x2 + 2} and the cutting-plane run used by the interactive lab.
 * Parity-tested in __tests__/uc08-ch06-math.test.ts against verification/ch06_verify.py.
 */
import type { Pt } from './math-shared'

export type P2 = Pt
export type Poly = P2[]
/** The half-plane a·z ≤ b. */
export interface Cut {
  a: P2
  b: number
}

/* ───────────────────────── polygons ───────────────────────── */

/** Clip a convex counter-clockwise polygon to {z : a·z ≤ b} (Sutherland–Hodgman; same rule as the Python check). */
export function clipPoly(poly: Poly, a: P2, b: number): Poly {
  const out: Poly = []
  const n = poly.length
  for (let i = 0; i < n; i++) {
    const p = poly[i]
    const q = poly[(i + 1) % n]
    const fp = a[0] * p[0] + a[1] * p[1] - b
    const fq = a[0] * q[0] + a[1] * q[1] - b
    if (fp <= 0) out.push(p)
    if ((fp < 0 && fq > 0) || (fq < 0 && fp > 0)) {
      const t = fp / (fp - fq)
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  }
  return out
}

/** Signed shoelace area (positive for counter-clockwise), taken relative to the first vertex to avoid cancellation. */
export function signedArea(poly: Poly): number {
  if (poly.length < 3) return 0
  const [ox, oy] = poly[0]
  let s = 0
  for (let i = 1; i < poly.length - 1; i++) {
    const ax = poly[i][0] - ox
    const ay = poly[i][1] - oy
    const bx = poly[i + 1][0] - ox
    const by = poly[i + 1][1] - oy
    s += ax * by - bx * ay
  }
  return s / 2
}

export function polyArea(poly: Poly): number {
  return Math.abs(signedArea(poly))
}

/** Center of gravity by the shoelace formula; null for a polygon with fewer than 3 vertices or zero area. */
export function centroid(poly: Poly): P2 | null {
  const A = signedArea(poly)
  if (poly.length < 3 || !(Math.abs(A) > 0)) return null
  const [ox, oy] = poly[0]
  let cx = 0
  let cy = 0
  for (let i = 1; i < poly.length - 1; i++) {
    const ax = poly[i][0] - ox
    const ay = poly[i][1] - oy
    const bx = poly[i + 1][0] - ox
    const by = poly[i + 1][1] - oy
    const cr = ax * by - bx * ay
    cx += (ax + bx) * cr
    cy += (ay + by) * cr
  }
  return [ox + cx / (6 * A), oy + cy / (6 * A)]
}

/** Edge half-planes of a counter-clockwise polygon (outward normal (dy, −dx)). */
export function polyCuts(poly: Poly): Cut[] {
  return poly.map((p, i) => {
    const q = poly[(i + 1) % poly.length]
    const a: P2 = [q[1] - p[1], -(q[0] - p[0])]
    return { a, b: a[0] * p[0] + a[1] * p[1] }
  })
}

/** Intersection of half-planes inside a starting polygon. */
export function clipAll(start: Poly, cuts: Cut[]): Poly {
  let p = start
  for (const c of cuts) p = clipPoly(p, c.a, c.b)
  return p
}

/** Kept fraction ρ of the polygon for the neutral cut through q with normal a (kept side a·(z − q) ≤ 0); 0 when degenerate. */
export function keptFraction(poly: Poly, q: P2, a: P2): number {
  const kept = clipPoly(poly, a, a[0] * q[0] + a[1] * q[1])
  const total = polyArea(poly)
  if (kept.length < 3 || !(total > 0)) return 0
  return polyArea(kept) / total
}

/** Move q to be at least `margin` inside every edge of the convex polygon (each edge normalised); reports whether it moved. */
export function clampInside(cuts: Cut[], q: P2, margin = 0.001): { q: P2; clamped: boolean } {
  let p: P2 = [q[0], q[1]]
  let clamped = false
  for (let pass = 0; pass < 60; pass++) {
    let moved = false
    for (const c of cuts) {
      const nn = Math.hypot(c.a[0], c.a[1])
      if (nn === 0) continue
      const slack = (c.b - c.a[0] * p[0] - c.a[1] * p[1]) / nn
      if (slack < margin - 1e-12) {
        const push = margin - slack
        p = [p[0] - (c.a[0] / nn) * push, p[1] - (c.a[1] / nn) * push]
        moved = true
        clamped = true
      }
    }
    if (!moved) break
  }
  return { q: p, clamped }
}

/* ───────────────────────── the four centers ───────────────────────── */

export interface ChebyshevResult {
  center: P2
  r: number
  /** True when the maximizers form a segment (non-unique Chebyshev center); `center` is then the midpoint. */
  tie: boolean
}

/** Largest r for which the polygon shrunk by r (constraint offsets b_i − r‖a_i‖) is non-empty, with the region at that r. */
export function chebyshev(cuts: Cut[], poly: Poly): ChebyshevResult | null {
  if (poly.length < 3) return null
  const norms = cuts.map((c) => Math.hypot(c.a[0], c.a[1]))
  const region = (r: number): Poly => {
    let p = poly
    for (let i = 0; i < cuts.length; i++) {
      p = clipPoly(p, cuts[i].a, cuts[i].b - r * norms[i])
      if (p.length === 0) return p
    }
    return p
  }
  const xs = poly.map((p) => p[0])
  const ys = poly.map((p) => p[1])
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
  let lo = 0
  let hi = span
  let best = region(0)
  if (best.length === 0) return null
  for (let it = 0; it < 200; it++) {
    const mid = (lo + hi) / 2
    const reg = region(mid)
    if (reg.length > 0) {
      lo = mid
      best = reg
    } else hi = mid
    if (hi - lo < 1e-15 * Math.max(1, span)) break
  }
  const bx = best.map((p) => p[0])
  const by = best.map((p) => p[1])
  const wx = Math.max(...bx) - Math.min(...bx)
  const wy = Math.max(...by) - Math.min(...by)
  const center: P2 = [(Math.max(...bx) + Math.min(...bx)) / 2, (Math.max(...by) + Math.min(...by)) / 2]
  return { center, r: lo, tie: Math.max(wx, wy) > 1e-7 * span }
}

/** Constraints scaled so that the Chebyshev disk becomes the unit disk about the origin: unit normals n_i, offsets h_i ≥ 1. */
function normalised(cuts: Cut[], xc: P2, r: number): { n: P2; h: number }[] {
  const out: { n: P2; h: number }[] = []
  for (const c of cuts) {
    const nn = Math.hypot(c.a[0], c.a[1])
    if (!(nn > 0)) continue
    out.push({ n: [c.a[0] / nn, c.a[1] / nn], h: (c.b - c.a[0] * xc[0] - c.a[1] * xc[1]) / (nn * r) })
  }
  return out
}

/** Analytic center (damped Newton on −Σ log(b_i − a_i·x), started at the Chebyshev center); null if it does not converge. */
export function analyticCenter(cuts: Cut[], xc: P2, r: number): P2 | null {
  const cs = normalised(cuts, xc, r)
  let u: P2 = [0, 0]
  const phi = (p: P2) => {
    let s = 0
    for (const c of cs) {
      const sl = c.h - c.n[0] * p[0] - c.n[1] * p[1]
      if (!(sl > 0)) return Infinity
      s -= Math.log(sl)
    }
    return s
  }
  for (let it = 0; it < 200; it++) {
    let g0 = 0
    let g1 = 0
    let h00 = 0
    let h01 = 0
    let h11 = 0
    for (const c of cs) {
      const s = c.h - c.n[0] * u[0] - c.n[1] * u[1]
      g0 += c.n[0] / s
      g1 += c.n[1] / s
      h00 += (c.n[0] * c.n[0]) / (s * s)
      h01 += (c.n[0] * c.n[1]) / (s * s)
      h11 += (c.n[1] * c.n[1]) / (s * s)
    }
    const det = h00 * h11 - h01 * h01
    if (!(det > 0)) return null
    const dx0 = -(h11 * g0 - h01 * g1) / det
    const dx1 = -(-h01 * g0 + h00 * g1) / det
    const lam2 = -(g0 * dx0 + g1 * dx1)
    if (lam2 / 2 < 1e-24) break
    let t = 1
    const f0 = phi(u)
    while (!Number.isFinite(phi([u[0] + t * dx0, u[1] + t * dx1])) && t > 1e-12) t /= 2
    while (phi([u[0] + t * dx0, u[1] + t * dx1]) > f0 - 0.25 * t * lam2 && t > 1e-8) t /= 2
    u = [u[0] + t * dx0, u[1] + t * dx1]
    if (Math.hypot(t * dx0, t * dx1) < 1e-16) break
  }
  const out: P2 = [xc[0] + r * u[0], xc[1] + r * u[1]]
  return Number.isFinite(out[0]) && Number.isFinite(out[1]) ? out : null
}

export interface MveResult {
  center: P2
  /** Symmetric 2×2 matrix [[b11, b12], [b12, b22]]: the ellipse is {B u + center : ‖u‖ ≤ 1}. */
  B: [number, number, number]
}

type Vec5 = [number, number, number, number, number]

function solve5(H: number[][], g: number[]): number[] | null {
  const n = g.length
  const M = H.map((row, i) => [...row, g[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    if (!(Math.abs(M[p][c]) > 1e-300)) return null
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c]
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n]
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]
    x[r] = s / M[r][r]
  }
  return x.every(Number.isFinite) ? x : null
}

/**
 * Maximum-volume inscribed ellipse {B u + d : ‖u‖ ≤ 1}: maximise log det B subject to ‖B n_i‖ + n_i·d ≤ h_i, by a
 * log-barrier method with the self-concordant barrier −log(c² − ‖B n‖²) per constraint (all derivatives analytic).
 * Works in coordinates where the Chebyshev disk is the unit disk, so tiny polygons are as well conditioned as big ones.
 */
export function mveCenter(cuts: Cut[], xc: P2, r: number): MveResult | null {
  const cs = normalised(cuts, xc, r)
  const m = cs.length
  const evalAt = (v: Vec5, t: number, withDerivs: boolean) => {
    const [b11, b12, b22, d1, d2] = v
    const D = b11 * b22 - b12 * b12
    if (!(D > 0) || !(b11 > 0)) return null
    let val = -t * Math.log(D)
    const g = new Array<number>(5).fill(0)
    const H = Array.from({ length: 5 }, () => new Array<number>(5).fill(0))
    if (withDerivs) {
      const gd = [b22, -2 * b12, b11]
      for (let i = 0; i < 3; i++) g[i] += (-t * gd[i]) / D
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) H[i][j] += (t * gd[i] * gd[j]) / (D * D)
      H[0][2] += (-t * 1) / D
      H[2][0] += (-t * 1) / D
      H[1][1] += (-t * -2) / D
    }
    for (const c of cs) {
      const [n1, n2] = c.n
      const l = c.h - n1 * d1 - n2 * d2
      const l1 = b11 * n1 + b12 * n2
      const l2 = b12 * n1 + b22 * n2
      const q = l * l - l1 * l1 - l2 * l2
      if (!(l > 0) || !(q > 0)) return null
      val -= Math.log(q)
      if (withDerivs) {
        const gl = [0, 0, 0, -n1, -n2]
        const g1 = [n1, n2, 0, 0, 0]
        const g2 = [0, n1, n2, 0, 0]
        const gq = gl.map((_, i) => 2 * l * gl[i] - 2 * l1 * g1[i] - 2 * l2 * g2[i])
        for (let i = 0; i < 5; i++) {
          g[i] -= gq[i] / q
          for (let j = 0; j < 5; j++) {
            const hq = 2 * (gl[i] * gl[j] - g1[i] * g1[j] - g2[i] * g2[j])
            H[i][j] += -hq / q + (gq[i] * gq[j]) / (q * q)
          }
        }
      }
    }
    return { val, g, H }
  }
  let v: Vec5 = [0.5, 0, 0.5, 0, 0]
  if (!evalAt(v, 1, false)) return null
  let t = 1
  const target = 1e-12
  for (let outer = 0; outer < 40; outer++) {
    for (let it = 0; it < 80; it++) {
      const cur = evalAt(v, t, true)
      if (!cur) return null
      const step = solve5(cur.H, cur.g.map((x) => -x))
      if (!step) break
      const lam2 = -cur.g.reduce((s, gi, i) => s + gi * step[i], 0)
      if (lam2 / 2 < 1e-13) break
      let a = 1
      let moved = false
      for (let ls = 0; ls < 60; ls++, a /= 2) {
        const cand = v.map((x, i) => x + a * step[i]) as Vec5
        const e = evalAt(cand, t, false)
        if (e && e.val <= cur.val - 0.25 * a * lam2) {
          v = cand
          moved = true
          break
        }
      }
      if (!moved) break
    }
    if ((2 * m + 2) / t < target) break
    t *= 8
  }
  if (!evalAt(v, t, false)) return null
  const B: [number, number, number] = [r * v[0], r * v[1], r * v[2]]
  const center: P2 = [xc[0] + r * v[3], xc[1] + r * v[4]]
  return [B[0], B[1], B[2], center[0], center[1]].every(Number.isFinite) ? { center, B } : null
}

export type Method = 'cg' | 'mve' | 'cheb' | 'ac'
export const METHOD_NAMES: Record<Method, string> = { cg: 'Center of gravity', mve: 'MVE center', cheb: 'Chebyshev center', ac: 'Analytic center' }

export interface CenterInfo {
  center: P2
  /** Chebyshev disk (centre, radius) when the method is 'cheb'. */
  disk?: { c: P2; r: number }
  /** Inscribed ellipse when the method is 'mve'. */
  ellipse?: MveResult
  tie?: boolean
}

/** All four centers of a polygon given by its inequality description (the polygon must be the exact intersection). */
export function centerOf(method: Method, cuts: Cut[], poly: Poly): CenterInfo | null {
  if (method === 'cg') {
    const c = centroid(poly)
    return c ? { center: c } : null
  }
  const ch = chebyshev(cuts, poly)
  if (!ch) return null
  if (method === 'cheb') return { center: ch.center, disk: { c: ch.center, r: ch.r }, tie: ch.tie }
  if (method === 'ac') {
    const c = analyticCenter(cuts, ch.center, ch.r)
    return c ? { center: c } : null
  }
  const e = mveCenter(cuts, ch.center, ch.r)
  return e ? { center: e.center, ellipse: e } : null
}

/* ───────────────────────── the running example ───────────────────────── */

export const F6_PIECES: P2[] = [[1, 1], [-2, 1], [1, -2]]
export const F6_OFFSETS = [0, 1, 2]
export const F6_XSTAR: P2 = [1 / 3, 2 / 3]
export const F6_FSTAR = 1
export const P0_BOX: Poly = [[-2, -2], [2, -2], [2, 2], [-2, 2]]
export const P0_CUTS: Cut[] = [
  { a: [1, 0], b: 2 },
  { a: [-1, 0], b: 2 },
  { a: [0, 1], b: 2 },
  { a: [0, -1], b: 2 },
]

/** f(x) with the first maximizing piece (1-based) and its gradient. */
export function oracle(x: P2): { f: number; piece: number; g: P2 } {
  let best = 0
  let fv = -Infinity
  for (let j = 0; j < 3; j++) {
    const v = F6_PIECES[j][0] * x[0] + F6_PIECES[j][1] * x[1] + F6_OFFSETS[j]
    if (v > fv) {
      fv = v
      best = j
    }
  }
  return { f: fv, piece: best + 1, g: F6_PIECES[best] }
}

export const f6Value = (x: P2): number => oracle(x).f

/** Boundary of the level set {f ≤ c} (a triangle) clipped to a window, as a polygon. */
export function levelPolygon(c: number, window: Poly): Poly {
  let p = window
  for (let j = 0; j < 3; j++) p = clipPoly(p, F6_PIECES[j], c - F6_OFFSETS[j])
  return p
}

/** Segment of the line a·z = b inside a rectangle window (two endpoints) or null. */
export function lineInWindow(a: P2, b: number, x: [number, number], y: [number, number]): [P2, P2] | null {
  const pts: P2[] = []
  const push = (p: P2) => {
    if (!pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-9)) pts.push(p)
  }
  if (Math.abs(a[1]) > 1e-12) {
    for (const xv of x) {
      const yv = (b - a[0] * xv) / a[1]
      if (yv >= y[0] - 1e-9 && yv <= y[1] + 1e-9) push([xv, yv])
    }
  }
  if (Math.abs(a[0]) > 1e-12) {
    for (const yv of y) {
      const xv = (b - a[1] * yv) / a[0]
      if (xv >= x[0] - 1e-9 && xv <= x[1] + 1e-9) push([xv, yv])
    }
  }
  return pts.length >= 2 ? [pts[0], pts[1]] : null
}

/* ───────────────────────── the cutting-plane run (i6-1) ───────────────────────── */

export const RUN_MAX = 25
export const AREA_FLOOR = 1e-12
export const CG_RATE = 1 - 1 / Math.E

export interface RunState {
  /** Queries made so far. */
  k: number
  /** Localization polygon P_k in z coordinates. */
  poly: Poly
  area: number
  /** All inequalities so far in z coordinates (box + one cut per query). */
  cuts: Cut[]
  /** Index in `cuts` of the newest cut, or −1 at k = 0. */
  newest: number
  /** The k queries made so far (z coordinates). */
  queries: P2[]
  fbest: number | null
  /** The center that the next query will use, with oracle data at it. */
  next: { center: P2; f: number; piece: number; info: CenterInfo } | null
  /** Why the run cannot continue from this state (worded), or null. */
  stop: string | null
}

export interface RunOptions {
  method: Method
  deep: boolean
  /** Stretch s: the method runs in y = (z1, s z2). */
  s: number
}

/** The whole run for k = 0 … until the run stops or RUN_MAX queries (states[k] is the state after k queries). */
export function cuttingRun(opt: RunOptions): RunState[] {
  const { method, deep, s } = opt
  const toY = (z: P2): P2 => [z[0], s * z[1]]
  const toZ = (y: P2): P2 => [y[0], y[1] / s]
  let polyY: Poly = P0_BOX.map(toY)
  const cutsY: Cut[] = P0_CUTS.map((c) => ({ a: [c.a[0], c.a[1] / s] as P2, b: c.b }))
  const cutsZ: Cut[] = P0_CUTS.map((c) => ({ a: c.a, b: c.b }))
  const states: RunState[] = []
  const queries: P2[] = []
  let fbest: number | null = null
  for (let k = 0; k <= RUN_MAX; k++) {
    const polyZ = polyY.map(toZ)
    const area = polyArea(polyZ)
    let stop: string | null = null
    let next: RunState['next'] = null
    if (area < AREA_FLOOR) stop = 'localization polygon too small to draw (area below 1e-12)'
    else if (polyY.length < 3) stop = 'polygon became degenerate'
    else {
      const info = centerOf(method, cutsY, polyY)
      if (!info) stop = 'center not computed: solver did not converge'
      else {
        const zc = toZ(info.center)
        const o = oracle(zc)
        next = { center: zc, f: o.f, piece: o.piece, info }
      }
    }
    states.push({ k, poly: polyZ, area, cuts: cutsZ.slice(), newest: k === 0 ? -1 : cutsZ.length - 1, queries: queries.slice(), fbest, next, stop })
    if (stop || !next || k === RUN_MAX) break
    // query: one subgradient, one cut
    const x = next.center
    const o = oracle(x)
    fbest = fbest === null ? o.f : Math.min(fbest, o.f)
    queries.push(x)
    const gap = deep ? o.f - fbest : 0
    // z-space cut g·z ≤ g·x − gap; y-space cut (g1, g2/s)·y ≤ same right-hand side
    const rhs = o.g[0] * x[0] + o.g[1] * x[1] - gap
    cutsZ.push({ a: o.g, b: rhs })
    const gy: P2 = [o.g[0], o.g[1] / s]
    cutsY.push({ a: gy, b: rhs })
    polyY = clipPoly(polyY, gy, rhs)
  }
  return states
}

/* ───────────────────────── i6-2 and f6-3 ───────────────────────── */

export interface PolygonSpec {
  id: 'triangle' | 'square' | 'trapezoid'
  name: string
  verts: Poly
  /** The inequality description used for the analytic center (the trapezoid keeps the redundant box edge). */
  cons: Cut[]
}

const TRI: Poly = [[0, 0], [1, 0], [0, 1]]
const SQ: Poly = [[0, 0], [1, 0], [1, 1], [0, 1]]
export const TRAP: Poly = [[-2, -1], [2, 1], [2, 2], [-2, 2]]

export const POLYGONS: Record<PolygonSpec['id'], PolygonSpec> = {
  triangle: { id: 'triangle', name: 'Triangle', verts: TRI, cons: polyCuts(TRI) },
  square: { id: 'square', name: 'Square', verts: SQ, cons: polyCuts(SQ) },
  trapezoid: { id: 'trapezoid', name: 'Trapezoid', verts: TRAP, cons: [...P0_CUTS, { a: [1, -2], b: 0 }] },
}

/** Centers of a polygon spec by name. */
export function polygonCenters(spec: PolygonSpec): { cg: P2; cheb: P2; ac: P2; mve: P2 } {
  const cg = centroid(spec.verts) as P2
  const ch = chebyshev(polyCuts(spec.verts), spec.verts) as ChebyshevResult
  const ac = (analyticCenter(spec.cons, ch.center, ch.r) ?? cg) as P2
  const mv = mveCenter(polyCuts(spec.verts), ch.center, ch.r)
  return { cg, cheb: ch.center, ac, mve: mv ? mv.center : cg }
}

/** ρ(θ) for θ in degrees (normal (cos θ, sin θ)). */
export const rhoAt = (poly: Poly, q: P2, thetaDeg: number): number => {
  const t = (thetaDeg * Math.PI) / 180
  // exact axis directions avoid cos(90°) = 6e-17 noise in the readouts
  const c = Math.abs(Math.cos(t)) < 1e-15 ? 0 : Math.cos(t)
  const s = Math.abs(Math.sin(t)) < 1e-15 ? 0 : Math.sin(t)
  return keptFraction(poly, q, [c, s])
}

export const RHO_GRID = 3600

/** ρ on the 0.1° grid. */
export function rhoCurve(poly: Poly, q: P2): number[] {
  const out = new Array<number>(RHO_GRID)
  for (let i = 0; i < RHO_GRID; i++) out[i] = rhoAt(poly, q, i / 10)
  return out
}

export interface Extremes {
  worst: number
  worstAt: number
  best: number
  bestAt: number
}

/** Worst (max) and best (min) ρ over the grid; the first maximizer in increasing θ (ties within 1e-9), refined by golden-section. */
export function extremes(poly: Poly, q: P2, curve: number[]): Extremes {
  let mx = -Infinity
  let mn = Infinity
  for (const v of curve) {
    if (v > mx) mx = v
    if (v < mn) mn = v
  }
  const first = (target: number) => curve.findIndex((v) => Math.abs(v - target) <= 1e-9)
  const iw = first(mx)
  const ib = first(mn)
  const refine = (i: number, sign: 1 | -1): number => {
    const phi = (Math.sqrt(5) - 1) / 2
    let a = i / 10 - 0.1
    let b = i / 10 + 0.1
    let x1 = b - phi * (b - a)
    let x2 = a + phi * (b - a)
    let f1 = sign * rhoAt(poly, q, x1)
    let f2 = sign * rhoAt(poly, q, x2)
    for (let it = 0; it < 60; it++) {
      if (f1 > f2) {
        b = x2
        x2 = x1
        f2 = f1
        x1 = b - phi * (b - a)
        f1 = sign * rhoAt(poly, q, x1)
      } else {
        a = x1
        x1 = x2
        f1 = f2
        x2 = a + phi * (b - a)
        f2 = sign * rhoAt(poly, q, x2)
      }
    }
    return sign * Math.max(f1, f2)
  }
  const worst = Math.max(mx, refine(iw, 1))
  const best = Math.min(mn, refine(ib, -1))
  return { worst, worstAt: iw / 10, best, bestAt: ib / 10 }
}

/** The triangle through its centroid: ρ(θ). */
export const TRI_CENTROID: P2 = [1 / 3, 1 / 3]
export const triRho = (thetaDeg: number): number => rhoAt(TRI, TRI_CENTROID, thetaDeg)

/** Cone cut through its centroid parallel to the base: kept fraction 1 − (n/(n+1))ⁿ. */
export const coneFraction = (n: number): number => 1 - Math.pow(n / (n + 1), n)
/** The stated MVE factor 1 − 1/n. */
export const mveFactor = (n: number): number => 1 - 1 / n

/* ───────────────────────── f6-2 ───────────────────────── */

export interface F62Panel {
  q: P2
  a: P2
  /** Exact kept fraction. */
  kept: number
}

/** Four cuts of f6-2: off-center query (0.1, 0.1) with normals (−1, −1) and (1, 1); centroid with (0, 1) and (0, −1). */
export function f62Panels(): F62Panel[] {
  const spec: [P2, P2][] = [
    [[0.1, 0.1], [-1, -1]],
    [[0.1, 0.1], [1, 1]],
    [[1 / 3, 1 / 3], [0, 1]],
    [[1 / 3, 1 / 3], [0, -1]],
  ]
  return spec.map(([q, a]) => ({ q, a, kept: keptFraction(TRI, q, a) }))
}

/* ───────────────────────── f6-6 Kelley ───────────────────────── */

/** Kelley's method for f(x) = x² on [−1, 2] from x1 = 2: queries, tangents, model minimizers, bounds. */
export function kelley(steps: number): { x: number[]; L: number[]; U: number[] } {
  const lo = -1
  const hi = 2
  const x: number[] = [2]
  const L: number[] = []
  const U: number[] = []
  let best = Infinity
  for (let k = 1; k <= steps; k++) {
    const xs = x.slice(0, k)
    best = Math.min(best, x[k - 1] * x[k - 1])
    // model max_i (2 a_i x − a_i²) minimised over [lo, hi]: candidate points are the ends and tangent intersections
    const model = (v: number) => Math.max(...xs.map((a) => 2 * a * v - a * a))
    const cand = [lo, hi]
    for (let i = 0; i < xs.length; i++)
      for (let j = i + 1; j < xs.length; j++) if (xs[i] !== xs[j]) cand.push((xs[i] + xs[j]) / 2)
    let bx = lo
    let bv = Infinity
    for (const c of cand) {
      if (c < lo || c > hi) continue
      const v = model(c)
      if (v < bv - 1e-15) {
        bv = v
        bx = c
      }
    }
    L.push(bv)
    U.push(best)
    x.push(bx)
  }
  return { x, L, U }
}

export const kelleyGap = (k: number): number => 3 * Math.pow(4, 2 - k)
export const kelleyU = (k: number): number => Math.pow(4, 2 - k)
export const kelleyL = (k: number): number => -2 * Math.pow(4, 2 - k)

/** CG guarantee on the area: 16 (1 − 1/e)^k. */
export const cgBound = (k: number): number => 16 * Math.pow(CG_RATE, k)
