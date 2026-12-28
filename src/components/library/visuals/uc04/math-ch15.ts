/**
 * UC04 chapter 15 — pure mathematics for f15-1 … f15-4, i15-1 and i15-2 (flux in the plane, simply connected regions).
 */
import { lineIntegral } from './math-ch12'
import { lattice } from './math-ch13'

export type V2 = [number, number]

/* ───────── f15-1: flux across a segment ───────── */

export const F151_FIELD: V2 = [2, 1]
export const F151_LATTICE_X = [-1.5, -0.5, 0.5, 1.5]
export const F151_LATTICE_Y = [-0.5, 0.5, 1.5, 2.5]
export const F151_SCALE = 0.4
export const F151_DT = 0.5
export const F151_A: V2 = [0, 0]
export const F151_B: V2 = [0, 2]
/** Crossing parallelogram: C translated by −F Δt. */
export const F151_PARALLELOGRAM: V2[] = [[0, 0], [0, 2], [-1, 1.5], [-1, -0.5]]
export const F151_HEIGHT_FOOT: V2 = [0, 1.5]
export const F151_HEIGHT_TIP: V2 = [-1, 1.5]
export const shoelaceArea = (pts: V2[]): number => {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % pts.length]
    s += a[0] * b[1] - b[0] * a[1]
  }
  return Math.abs(s) / 2
}
/** Unit normal = unit tangent turned a quarter turn clockwise: ⟨Δy, −Δx⟩/L. */
export const normalOf = (t: V2): V2 => [t[1], -t[0]]
/** Eight points of the unit circle (angle kπ/4): point, unit tangent, outward unit normal. */
export const F151_CIRCLE = Array.from({ length: 8 }, (_, k) => {
  const a = (k * Math.PI) / 4
  const T: V2 = [-Math.sin(a), Math.cos(a)]
  return { p: [Math.cos(a), Math.sin(a)] as V2, T, n: normalOf(T) }
})
/** The arc (0.9 + s, −1.2 + s²) and its right-hand unit normal ⟨2s, −1⟩/√(1 + 4s²). */
export const f151ArcPoint = (s: number): V2 => [0.9 + s, -1.2 + s * s]
export const f151ArcNormal = (s: number): V2 => {
  const L = Math.sqrt(1 + 4 * s * s)
  return [(2 * s) / L, -1 / L]
}
export const F151_ARC_S = [0.25, 0.5, 0.75]

/* ───────── i15-1: flux of a uniform field across a segment ───────── */

export const I151_DEFAULT = { M: 1, N: 2, P: [0, 0] as V2, Q: [3, 1] as V2 }
export const I151_LATTICE = lattice(-4, 4, 1)
export const I151_SCALE = 0.3
export const I151_CAP = 0.9
export const I151_DT = 0.25
export interface Flux {
  dx: number
  dy: number
  L: number
  /** Unit tangent and normal, or null for a zero-length segment. */
  T: V2 | null
  n: V2 | null
  /** F · n, or null for a zero-length segment. */
  fn: number | null
  flux: number
  /** Parallelogram P, Q, Q − Δt F, P − Δt F and its signed area (2D cross product of Q − P with −Δt F). */
  parallelogram: V2[]
  signedArea: number
  state: 'zero-length' | 'zero-field' | 'normal'
  direction: 'left-to-right' | 'right-to-left' | 'none'
}
export function fluxOf(M: number, N: number, P: V2, Q: V2): Flux {
  const dx = Q[0] - P[0]
  const dy = Q[1] - P[1]
  const L = Math.hypot(dx, dy)
  const flux = M * dy - N * dx
  const zeroLen = L < 0.001
  const T: V2 | null = zeroLen ? null : [dx / L, dy / L]
  const n: V2 | null = zeroLen ? null : [dy / L, -dx / L]
  const parallelogram: V2[] = [P, Q, [Q[0] - I151_DT * M, Q[1] - I151_DT * N], [P[0] - I151_DT * M, P[1] - I151_DT * N]]
  const signedArea = dx * (-I151_DT * N) - dy * (-I151_DT * M)
  return {
    dx,
    dy,
    L,
    T,
    n,
    fn: zeroLen ? null : flux / L,
    flux: zeroLen ? 0 : flux,
    parallelogram,
    signedArea,
    state: zeroLen ? 'zero-length' : M === 0 && N === 0 ? 'zero-field' : 'normal',
    direction: zeroLen || Math.abs(flux) < 0.0005 ? 'none' : flux > 0 ? 'left-to-right' : 'right-to-left',
  }
}

/* ───────── i15-2: divergence as flux per unit area ───────── */

export const I152_DEFAULT = { x0: 1, y0: 1, h: 0.5 }
export const I152_LATTICE = lattice(-3, 3, 0.5)
export const I152_SCALE = 0.15
export const I152_CAP = 0.45
export const I152_DIV_RANGE: [number, number] = [-6, 15]
export const i152Field = (x: number, y: number): V2 => [x * x, (y * y * y) / 3 + x]
export const i152Div = (x: number, y: number) => 2 * x + y * y
export interface SquareFlux {
  right: number
  left: number
  top: number
  bottom: number
  total: number
  area: number
  ratio: number
  div: number
  error: number
}
/** Exact outward fluxes through the four sides of the square of side h centred at (x0, y0). */
export function squareFlux(x0: number, y0: number, h: number): SquareFlux {
  const right = h * (x0 + h / 2) ** 2
  const left = -h * (x0 - h / 2) ** 2
  const top = (h * (y0 + h / 2) ** 3) / 3 + h * x0
  const bottom = -(h * (y0 - h / 2) ** 3) / 3 - h * x0
  const total = right + left + top + bottom
  const area = h * h
  const ratio = total / area
  const div = i152Div(x0, y0)
  return { right, left, top, bottom, total, area, ratio, div, error: ratio - div }
}
/** Same fluxes by numerical line integration of F · n over each side (parity check). */
export function squareFluxNumeric(x0: number, y0: number, h: number): Omit<SquareFlux, 'area' | 'ratio' | 'div' | 'error'> {
  const F = i152Field
  const x1 = x0 - h / 2
  const x2 = x0 + h / 2
  const y1 = y0 - h / 2
  const y2 = y0 + h / 2
  // F · n ds with n ds = ⟨dy, −dx⟩ along the counterclockwise boundary: ∫ M dy − N dx = ∫ ⟨−N, M⟩ · dr
  const side = (r: (t: number) => V2, rp: V2) => lineIntegral((x, y) => [-F(x, y)[1], F(x, y)[0]] as V2, r, () => rp, 0, 1)
  const bottom = side((t) => [x1 + t * h, y1], [h, 0])
  const right = side((t) => [x2, y1 + t * h], [0, h])
  const top = side((t) => [x2 - t * h, y2], [-h, 0])
  const left = side((t) => [x1, y2 - t * h], [0, -h])
  return { right, left, top, bottom, total: right + left + top + bottom }
}
/** Ratio total/area as a function of h (the inset curve). */
export const i152Ratio = (x0: number, y0: number, h: number) => squareFlux(x0, y0, h).ratio

/* ───────── f15-2: regions with holes ───────── */

export const F152_ELLIPSE = (t: number): V2 => [4 * Math.cos(t), 3 * Math.sin(t)]
export const F152_HOLES: { c: V2; r: number }[] = [
  { c: [-1.6, 0], r: 0.7 },
  { c: [1.6, 0], r: 0.7 },
]
export const F152_CUTS: [V2, V2][] = [
  [[-4, 0], [-2.3, 0]],
  [[-0.9, 0], [0.9, 0]],
  [[2.3, 0], [4, 0]],
]
/** Outward normal of the ellipse x²/16 + y²/9 = 1 at parameter t (away from the region R, i.e. out of the ellipse). */
export const f152EllipseNormal = (t: number): V2 => {
  const nx = Math.cos(t) / 4
  const ny = Math.sin(t) / 3
  const L = Math.hypot(nx, ny)
  return [nx / L, ny / L]
}
export const F152_NORMAL_ANGLES = [45, 135, 225, 315].map((d) => (d * Math.PI) / 180)
export const F152_ANNULUS = { r1: 0.7, r2: 2 }
export const F152_SLIT_OFFSET = 0.06

/* ───────── f15-3: winding numbers of the swirl ───────── */

export const F153_LATTICE = lattice(-3.5, 3.5, 0.5)
export const F153_SCALE = 0.25
export const F153_CAP = 0.4
export const F153_MIN_R = 0.3
const swirlG = (x: number, y: number): V2 => {
  const r2 = x * x + y * y
  return [-y / r2, x / r2]
}
/** Arrow of the swirl at a lattice point: scale 0.25 per unit |G|, capped at 0.4; null for r < 0.3. */
export function f153Arrow(x: number, y: number): [V2, V2] | null {
  const r = Math.hypot(x, y)
  if (r < F153_MIN_R) return null
  const L = Math.min(F153_CAP, F153_SCALE / r)
  const G = swirlG(x, y)
  const n = Math.hypot(G[0], G[1])
  return [[x, y], [x + (G[0] / n) * L, y + (G[1] / n) * L]]
}
export interface F153Curve {
  id: 1 | 2 | 3 | 4
  label: string
  /** Exact integral of G round the curve. */
  exact: number
  /** Parameter interval, point and velocity of the curve. */
  t: [number, number]
  p: (t: number) => V2
  v: (t: number) => V2
}
const square = (t: number): { p: V2; v: V2 } => {
  // counterclockwise square (±1, ±1), t ∈ [0, 4): each side has unit parameter length and length 2
  const k = Math.min(3, Math.floor(t))
  const u = t - k
  const c: V2[] = [[1, -1], [1, 1], [-1, 1], [-1, -1]]
  const d: V2[] = [[0, 2], [-2, 0], [0, -2], [2, 0]]
  return { p: [c[k][0] + u * d[k][0], c[k][1] + u * d[k][1]], v: d[k] }
}
const rho = (t: number) => 1.6 + 0.6 * Math.cos(t / 2)
export const F153_CURVES: F153Curve[] = [
  { id: 1, label: '0', exact: 0, t: [0, 2 * Math.PI], p: (t) => [2.5 + 0.6 * Math.cos(t), 2.5 + 0.6 * Math.sin(t)], v: (t) => [-0.6 * Math.sin(t), 0.6 * Math.cos(t)] },
  { id: 2, label: '2π', exact: 2 * Math.PI, t: [0, 4], p: (t) => square(t).p, v: (t) => square(t).v },
  { id: 3, label: '2π', exact: 2 * Math.PI, t: [0, 2 * Math.PI], p: (t) => [3 * Math.cos(t), 1.6 * Math.sin(t)], v: (t) => [-3 * Math.sin(t), 1.6 * Math.cos(t)] },
  {
    id: 4,
    label: '4π',
    exact: 4 * Math.PI,
    t: [0, 4 * Math.PI],
    p: (t) => [rho(t) * Math.cos(t), rho(t) * Math.sin(t)],
    v: (t) => [-0.3 * Math.sin(t / 2) * Math.cos(t) - rho(t) * Math.sin(t), -0.3 * Math.sin(t / 2) * Math.sin(t) + rho(t) * Math.cos(t)],
  },
]
/** Numerical integral of G round the curve (per smooth piece for the square). */
export function f153Integral(c: F153Curve): number {
  const G = (x: number, y: number) => swirlG(x, y)
  if (c.id === 2) return [0, 1, 2, 3].reduce((s, k) => s + lineIntegral(G, c.p, c.v, k, k + 1, 400), 0)
  return lineIntegral(G, c.p, c.v, c.t[0], c.t[1], 4000)
}
/** Smallest distance of a curve from the origin (the spec requires ≥ 0.9). */
export function f153MinDistance(c: F153Curve, n = 4000): number {
  let m = Infinity
  for (let i = 0; i <= n; i++) {
    const p = c.p(c.t[0] + ((c.t[1] - c.t[0]) * i) / n)
    m = Math.min(m, Math.hypot(p[0], p[1]))
  }
  return m
}

/* ───────── f15-4: simply connected or not ───────── */

export type RegionId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f'
export const F154_PANELS: RegionId[] = ['a', 'b', 'c', 'd', 'e', 'f']
export const F154_TITLE: Record<RegionId, string> = {
  a: '(a) simply connected',
  b: '(b) not: a loop surrounds the missing point',
  c: '(c) not',
  d: '(d) simply connected',
  e: '(e) simply connected',
  f: '(f) not',
}
export const F154_SIMPLY: Record<RegionId, boolean> = { a: true, b: false, c: false, d: true, e: true, f: false }
/** Radius of the marked loop in each panel that is not simply connected. */
export const F154_LOOP: Partial<Record<RegionId, number>> = { b: 1, c: 1.5, f: 1.8 }
/** Membership of a point in the (open) region of each panel. */
export function inRegion(p: RegionId, x: number, y: number): boolean {
  const r2 = x * x + y * y
  switch (p) {
    case 'a': return r2 < 4
    case 'b': return r2 > 0 && r2 < 4
    case 'c': return r2 > 1 && r2 < 4
    case 'd': return r2 < 4 && !(Math.abs(y) < 1e-12 && x >= 0)
    case 'e': return x > 0 && y > 0
    default: return !(Math.abs(x) <= 1 && Math.abs(y) <= 1)
  }
}
