/** UC07 chapter 4 — sensitivity analysis: the bakery LP (f4-1, f4-2, i4-1) and Tern Ceramics (f4-3, f4-4, i4-2). */
import { TOL, solveLp3, vertices2, type Con2, type Vec2, type Vec3 } from './lp-enum'

/* ───────────────────────── Bakery: max c1 x + c2 y, x + y ≤ b1, 3x + y ≤ b2, y ≤ b3, x, y ≥ 0 ───────────────────────── */

export interface Bakery {
  b1: number
  b2: number
  b3: number
  c1: number
  c2: number
}

export const BAKERY_DEFAULT: Bakery = { b1: 10, b2: 18, b3: 8, c1: 5, c2: 4 }
export const BAKERY_CORNER: Vec2 = [4, 6]
/** Names of the five constraint lines; indices 0-2 are the resources (oven, flour, rolls), 3-4 non-negativity. */
export const BAKERY_NAMES = ['oven', 'flour', 'rolls', 'x ≥ 0', 'y ≥ 0'] as const

export const bakeryCons = (p: Bakery): Con2[] => [
  { name: 'oven', a: [1, 1], b: p.b1 },
  { name: 'flour', a: [3, 1], b: p.b2 },
  { name: 'rolls', a: [0, 1], b: p.b3 },
  { name: 'x ≥ 0', a: [-1, 0], b: 0 },
  { name: 'y ≥ 0', a: [0, -1], b: 0 },
]

const obj = (c1: number, c2: number, v: Vec2) => c1 * v[0] + c2 * v[1]

/** Feasible vertices of the bakery polygon (empty only if some right-hand side is negative). */
export const bakeryVertices = (p: Bakery): Vec2[] => vertices2(bakeryCons(p))

/** Feasible polygon in counter-clockwise order (1 or 2 points for degenerate regions). */
export function orderPolygon(vs: Vec2[]): Vec2[] {
  if (vs.length < 3) return vs.slice()
  const cx = vs.reduce((s, v) => s + v[0], 0) / vs.length
  const cy = vs.reduce((s, v) => s + v[1], 0) / vs.length
  return vs.slice().sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx))
}

export type BakeryOpt =
  | { kind: 'infeasible' }
  | {
      kind: 'optimal'
      /** the vertex shown (largest x among ties) */
      x: Vec2
      z: number
      /** all vertices that tie for the best value, largest x first */
      ties: Vec2[]
      /** profit vector is zero: every feasible point is optimal */
      allTie: boolean
    }

export function bakeryOptimum(p: Bakery): BakeryOpt {
  const vs = bakeryVertices(p)
  if (vs.length === 0) return { kind: 'infeasible' }
  const zmax = Math.max(...vs.map((v) => obj(p.c1, p.c2, v)))
  const ties = vs.filter((v) => obj(p.c1, p.c2, v) >= zmax - TOL).sort((a, b) => b[0] - a[0] || b[1] - a[1])
  const allTie = Math.abs(p.c1) < TOL && Math.abs(p.c2) < TOL
  return { kind: 'optimal', x: ties[0], z: zmax, ties, allTie }
}

/** Optimal profit as a function of the three right-hand sides (NaN if infeasible). */
export function bakeryValue(p: Bakery): number {
  const o = bakeryOptimum(p)
  return o.kind === 'optimal' ? o.z : NaN
}

export type RhsKey = 'b1' | 'b2' | 'b3'
export const RHS_KEYS: RhsKey[] = ['b1', 'b2', 'b3']

export type ShadowPrice = { kind: 'price'; value: number } | { kind: 'kink'; left: number; right: number } | { kind: 'one-sided'; value: number }

/**
 * Shadow price of one resource: central difference (z(b + h) − z(b − h)) / 2h with h = 0.001 when the one-sided
 * slopes agree within 1e-6, otherwise a kink. If b − h would be negative (b at its lower end) only the right slope exists.
 */
export function shadowPrice(p: Bakery, key: RhsKey): ShadowPrice {
  const h = 0.001
  const at = (d: number): number => bakeryValue({ ...p, [key]: p[key] + d })
  const z0 = bakeryValue(p)
  const zp = at(h)
  const zm = at(-h)
  const right = (zp - z0) / h
  if (!Number.isFinite(zm)) return { kind: 'one-sided', value: right }
  const left = (z0 - zm) / h
  if (Math.abs(left - right) <= 1e-6) return { kind: 'price', value: (zp - zm) / (2 * h) }
  return { kind: 'kink', left, right }
}

export interface Range {
  lo: number
  hi: number
}

/**
 * Allowable range of resource `key` for the current optimal basis (the binding constraints at the optimum): the
 * right-hand-side values for which that basis stays feasible, by the ratio test. If the resource is not binding the
 * vertex does not move and the range is [lhs, ∞). `degenerate` is true if more than two lines pass through the corner.
 */
export function rhsRange(p: Bakery, key: RhsKey): { range: Range; degenerate: boolean } | null {
  const opt = bakeryOptimum(p)
  if (opt.kind !== 'optimal') return null
  const cons = bakeryCons(p)
  const v = opt.x
  const slack = cons.map((c) => c.b - (c.a[0] * v[0] + c.a[1] * v[1]))
  const binding = cons.map((_, i) => i).filter((i) => slack[i] <= 1e-7)
  // first pair of independent binding lines is the basis
  let basis: [number, number] | null = null
  for (let i = 0; i < binding.length && !basis; i++) {
    for (let j = i + 1; j < binding.length && !basis; j++) {
      const a = cons[binding[i]].a
      const b = cons[binding[j]].a
      if (Math.abs(a[0] * b[1] - a[1] * b[0]) > 1e-12) basis = [binding[i], binding[j]]
    }
  }
  if (!basis) return null
  const idx = RHS_KEYS.indexOf(key)
  const degenerate = binding.length > 2
  // d = how the corner moves per unit change of this right-hand side (zero if the resource is not in the basis)
  let d: Vec2 = [0, 0]
  const pos = basis.indexOf(idx)
  if (pos >= 0) {
    const [r, s] = basis
    const A = cons[r].a
    const B = cons[s].a
    const det = A[0] * B[1] - A[1] * B[0]
    const e: Vec2 = pos === 0 ? [1, 0] : [0, 1]
    d = [(e[0] * B[1] - A[1] * e[1]) / det, (A[0] * e[1] - e[0] * B[0]) / det]
  }
  let lo = -Infinity
  let hi = Infinity
  cons.forEach((c, k) => {
    if (basis!.includes(k)) return
    // slack_k(t) = slack_k + t (δ_k,idx − a_k·d) ≥ 0
    const rate = (k === idx ? 1 : 0) - (c.a[0] * d[0] + c.a[1] * d[1])
    if (Math.abs(rate) < 1e-12) return
    const t = -slack[k] / rate
    if (rate > 0) lo = Math.max(lo, t)
    else hi = Math.min(hi, t)
  })
  const b0 = p[key]
  return { range: { lo: b0 + lo, hi: b0 + hi }, degenerate }
}

/**
 * Interval of one profit coefficient (the other held fixed) for which the currently shown vertex stays optimal:
 * c · (w − v) ≤ 0 for every other feasible vertex w.
 */
export function objRange(p: Bakery, which: 'c1' | 'c2'): Range | null {
  const opt = bakeryOptimum(p)
  if (opt.kind !== 'optimal') return null
  const v = opt.x
  let lo = -Infinity
  let hi = Infinity
  for (const w of bakeryVertices(p)) {
    const dx = w[0] - v[0]
    const dy = w[1] - v[1]
    if (Math.abs(dx) < TOL && Math.abs(dy) < TOL) continue
    // which-coefficient t: t·dm + other·dn ≤ 0
    const dm = which === 'c1' ? dx : dy
    const dn = which === 'c1' ? dy : dx
    const other = which === 'c1' ? p.c2 : p.c1
    const rhs = -other * dn
    if (Math.abs(dm) < 1e-12) continue
    if (dm > 0) hi = Math.min(hi, rhs / dm)
    else lo = Math.max(lo, rhs / dm)
  }
  return { lo, hi }
}

/** "[lo, hi]" with "unbounded" at infinite ends (bracket becomes a parenthesis). */
export function fmtRange(r: Range, f: (v: number) => string): string {
  const lo = Number.isFinite(r.lo) ? `[${f(r.lo)}` : '(unbounded'
  const hi = Number.isFinite(r.hi) ? `${f(r.hi)}]` : 'unbounded)'
  return `${lo}, ${hi}`
}

/** f4-1: the optimal profit curve z(b1) with b2 = 18, b3 = 8, c = (5, 4); breakpoints 6 and 34/3. */
export const F41_BREAKS: Vec2[] = [[0, 0], [6, 30], [34 / 3, 146 / 3], [14, 146 / 3]]
export const F41_TANGENT = (b1: number): number => 44 + 3.5 * (b1 - 10)

/* ───────────────────────── Tern Ceramics (f4-3, f4-4, i4-2) ───────────────────────── */

export const TERN_C: Vec3 = [6, 4, 4]
export const TERN_BASE_RHS = { kiln: 30, glaze: 24, clay: 40 }
export const TERN_PRICES = { kiln: 0, glaze: 2.5, clay: 0.5 }
/** Allowable decreases/increases of kiln, glaze, clay (Infinity = unbounded). */
export const TERN_LIMITS = {
  kiln: { dec: 14, inc: Infinity },
  glaze: { dec: 32 / 3, inc: 16 },
  clay: { dec: 16, inc: 32 },
}

export interface TernChange {
  h: number
  g: number
  k: number
}

export const ternPredicted = ({ h, g, k }: TernChange): number => 80 + TERN_PRICES.kiln * h + TERN_PRICES.glaze * g + TERN_PRICES.clay * k

/** The six constraints of the re-solved LP: kiln, glaze, clay, then x1, x2, x3 ≥ 0. */
export function ternSolve({ h, g, k }: TernChange) {
  const A = [[1, 1, 1], [2, 4, 1], [2, 0, 3], [-1, 0, 0], [0, -1, 0], [0, 0, -1]]
  const b = [30 + h, 24 + g, 40 + k, 0, 0, 0]
  if (b[0] < -TOL || b[1] < -TOL || b[2] < -TOL) return { kind: 'infeasible' as const }
  return solveLp3(TERN_C, A, b)
}

/** Basic quantities of the base-case basis: x1, x3 and the kiln slack s1. */
export const ternBasic = ({ h, g, k }: TernChange) => ({ x1: 8 + 0.75 * g - 0.25 * k, x3: 8 - 0.5 * g + 0.5 * k, s1: 14 + h - 0.25 * g - 0.25 * k })

export const ternBasisFeasible = (c: TernChange): boolean => {
  const q = ternBasic(c)
  return q.x1 >= -TOL && q.x3 >= -TOL && q.s1 >= -TOL
}

/** The 100 % sum: kiln r = max(0, −h)/14, glaze g/16 or −g/(32/3), clay k/32 or −k/16. */
export function ternSum({ h, g, k }: TernChange): number {
  const rk = Math.max(0, -h) / TERN_LIMITS.kiln.dec
  const rg = g > 0 ? g / TERN_LIMITS.glaze.inc : -g / TERN_LIMITS.glaze.dec
  const rc = k > 0 ? k / TERN_LIMITS.clay.inc : -k / TERN_LIMITS.clay.dec
  return rk + rg + rc
}

export type TernVerdict = 'certified' | 'silent' | 'changed'
export function ternVerdict(c: TernChange): TernVerdict {
  if (ternSum(c) <= 1 + 1e-9) return 'certified'
  return ternBasisFeasible(c) ? 'silent' : 'changed'
}

/** Gap = prediction − re-solved, shown as 0 when |gap| < 0.005 (never negative beyond rounding). */
export const ternGap = (pred: number, solved: number): number => {
  const gap = pred - solved
  return Math.abs(gap) < 0.005 ? 0 : gap
}

/** Triangle (basis feasible) in the (g, k) plane for a given kiln change h. */
export const ternTriangle = (h: number): Vec2[] => [[-24, -40], [6 + h, 50 + 3 * h], [36 + 2 * h, 20 + 2 * h]]

/** Diamond (100 % rule) in the (g, k) plane for a given kiln change h (shrunk by the kiln's share; null if it is gone). */
export function ternDiamond(h: number): Vec2[] | null {
  const s = 1 - Math.max(0, -h) / TERN_LIMITS.kiln.dec
  if (s < 0) return null
  return [[-(32 / 3) * s, 0], [0, 32 * s], [16 * s, 0], [0, -16 * s]]
}

export const F43_POINTS: { id: 'a' | 'b' | 'c'; g: number; k: number }[] = [
  { id: 'a', g: -5, k: 8 },
  { id: 'b', g: -8, k: -8 },
  { id: 'c', g: 10, k: -12 },
]
