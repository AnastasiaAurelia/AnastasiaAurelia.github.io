/**
 * UC08 chapter 7 maths (pure, unit-tested against verification/ch07_verify.py): the 2-D deep-cut ellipsoid update,
 * ellipse geometry, the two worked problems of i7-2 (A: Worked example 7.3, B: Worked example 7.6) and the arcs of f7-4.
 */

export type V2 = [number, number]
/** Symmetric 2×2 matrix [[a, b], [b, c]] stored as [a, b, c]. */
export type Sym = [number, number, number]

export const det2 = (P: Sym): number => P[0] * P[2] - P[1] * P[1]
export const mulSym = (P: Sym, v: V2): V2 => [P[0] * v[0] + P[1] * v[1], P[1] * v[0] + P[2] * v[1]]
export const quad = (P: Sym, g: V2): number => g[0] * (P[0] * g[0] + P[1] * g[1]) + g[1] * (P[1] * g[0] + P[2] * g[1])

/** Eigenvalues (λ₁ ≥ λ₂) of a symmetric 2×2 matrix and a unit eigenvector for λ₁. */
export function eig2(P: Sym): { l1: number; l2: number; v1: V2 } {
  const m = (P[0] + P[2]) / 2
  const d = Math.hypot((P[0] - P[2]) / 2, P[1])
  const l1 = m + d
  const l2 = m - d
  let v: V2 = Math.abs(P[1]) > 1e-300 ? [l1 - P[2], P[1]] : P[0] >= P[2] ? [1, 0] : [0, 1]
  const n = Math.hypot(v[0], v[1])
  v = [v[0] / n, v[1] / n]
  return { l1, l2, v1: v }
}

/** Semi-axes of {z : (z − x)ᵀ P⁻¹ (z − x) ≤ 1}: √λ(P), longest first; never NaN (tiny negative round-off is lifted to 0). */
export function semiAxes(P: Sym): [number, number] {
  const e = eig2(P)
  return [Math.sqrt(Math.max(e.l1, 0)), Math.sqrt(Math.max(e.l2, 0))]
}

/** Symmetric square root of a symmetric positive semi-definite 2×2 matrix (closed form), as [b11, b12, b22]. */
export function symSqrt(P: Sym): Sym {
  const s = Math.sqrt(Math.max(det2(P), 0))
  const t = Math.sqrt(Math.max(P[0] + P[2] + 2 * s, 0))
  if (t < 1e-300) return [0, 0, 0]
  return [(P[0] + s) / t, P[1] / t, (P[2] + s) / t]
}

/** Closed polygon x + P^{1/2}(cos t, sin t), `n` vertices (first vertex not repeated). */
export function ellipsePts(x: V2, P: Sym, n = 160): V2[] {
  const B = symSqrt(P)
  return Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n
    const c = Math.cos(t)
    const s = Math.sin(t)
    return [x[0] + B[0] * c + B[1] * s, x[1] + B[1] * c + B[2] * s] as V2
  })
}

/** (z − x)ᵀ P⁻¹ (z − x); Infinity for a singular P (never NaN). */
export function mahal(z: V2, x: V2, P: Sym): number {
  const d = det2(P)
  if (!(d > 0)) return Infinity
  const dx = z[0] - x[0]
  const dy = z[1] - x[1]
  return (P[2] * dx * dx - 2 * P[1] * dx * dy + P[0] * dy * dy) / d
}

/** Volume ratio of the minimum-volume update in the plane (n = 2) at depth α ∈ (−½, 1): 2(1 − α)/3 · √(4(1 − α²)/3). */
export function r2(alpha: number): number {
  if (alpha <= -0.5) return 1
  if (alpha >= 1) return 0
  return ((2 * (1 - alpha)) / 3) * Math.sqrt((4 * (1 - alpha * alpha)) / 3)
}
export const R2_NEUTRAL = r2(0)
/** Guaranteed bound e^(−1/(2n)) with n = 2. */
export const R2_BOUND = Math.exp(-1 / 4)

export type UpdateStatus = 'ok' | 'skipped' | 'point' | 'empty'
export interface Update {
  status: UpdateStatus
  x: V2
  P: Sym
  /** √(gᵀPg) */
  gn: number
  /** The tip of the kept part, x − P g̃ (valid when gn > 0). */
  tip: V2
}

/**
 * Deep-cut update, n = 2: kept set {z : gᵀ(z − x) + α√(gᵀPg) ≤ 0}.
 *   x⁺ = x − (1 + 2α)/3 · P g̃,   P⁺ = 4(1 − α²)/3 · (P − 2(1 + 2α)/(3(1 + α)) · P g̃ g̃ᵀ P),   g̃ = g/√(gᵀPg).
 * α < −½ is skipped (the old ellipsoid is returned, ratio 1); α = 1 leaves one point; α > 1 leaves nothing.
 * Returns the old ellipsoid with status 'ok' only when g ≠ 0; g = 0 (gn ≤ 1e-12) is reported as 'skipped' with gn = 0.
 */
export function ellipsoidUpdate(x: V2, P: Sym, g: V2, alpha: number): Update {
  const gn = Math.sqrt(Math.max(quad(P, g), 0))
  if (!(gn > 1e-12)) return { status: 'skipped', x, P, gn: 0, tip: x }
  const gt: V2 = [g[0] / gn, g[1] / gn]
  const Pg = mulSym(P, gt)
  const tip: V2 = [x[0] - Pg[0], x[1] - Pg[1]]
  if (alpha < -0.5 - 1e-9) return { status: 'skipped', x, P, gn, tip }
  if (alpha > 1 + 1e-9) return { status: 'empty', x, P, gn, tip }
  if (Math.abs(alpha - 1) <= 1e-9) return { status: 'point', x: tip, P: [0, 0, 0], gn, tip }
  const c = (1 + 2 * alpha) / 3
  const xn: V2 = [x[0] - c * Pg[0], x[1] - c * Pg[1]]
  const sc = (4 * (1 - alpha * alpha)) / 3
  const k = (2 * (1 + 2 * alpha)) / (3 * (1 + alpha))
  const Pn: Sym = [sc * (P[0] - k * Pg[0] * Pg[0]), sc * (P[1] - k * Pg[0] * Pg[1]), sc * (P[2] - k * Pg[1] * Pg[1])]
  return { status: 'ok', x: xn, P: Pn, gn, tip }
}

/**
 * The two points where the cut line gᵀ(z − x) + α√(gᵀPg) = 0 meets the old ellipse (|α| ≤ 1):
 * z = x + P^{1/2}(−α ĝ ± √(1 − α²) ĝ⊥) with ĝ = P^{1/2}g/‖P^{1/2}g‖.
 */
export function rimPoints(x: V2, P: Sym, g: V2, alpha: number): [V2, V2] | null {
  if (Math.abs(alpha) > 1) return null
  const B = symSqrt(P)
  const Bg: V2 = [B[0] * g[0] + B[1] * g[1], B[1] * g[0] + B[2] * g[1]]
  const n = Math.hypot(Bg[0], Bg[1])
  if (!(n > 1e-12)) return null
  const gh: V2 = [Bg[0] / n, Bg[1] / n]
  const gp: V2 = [-gh[1], gh[0]]
  const s = Math.sqrt(1 - alpha * alpha)
  const pt = (sg: number): V2 => {
    const u: V2 = [-alpha * gh[0] + sg * s * gp[0], -alpha * gh[1] + sg * s * gp[1]]
    return [x[0] + B[0] * u[0] + B[1] * u[1], x[1] + B[1] * u[0] + B[2] * u[1]]
  }
  return [pt(1), pt(-1)]
}

/* ───────────────────────── i7-2: the two problems ───────────────────────── */

export type ProblemId = 'A' | 'B'
export const RUN_LIMIT = 200
export const EPS = 1e-3
export const XSTAR: Record<ProblemId, V2> = { A: [1, 1], B: [-Math.SQRT1_2, -Math.SQRT1_2] }
export const START: Record<ProblemId, { x: V2; P: Sym }> = { A: { x: [0, 0], P: [4, 0, 4] }, B: { x: [1.5, 0], P: [9, 0, 9] } }
export const fA = (x: V2): number => 1.5 * (x[0] - 1) ** 2 + 2 * (x[1] - 1) ** 2

export interface EState {
  k: number
  x: V2
  P: Sym
  /** 'objective' for A and for feasible iterates of B; 'constraint' when B's iterate is infeasible. */
  kind: 'objective' | 'constraint'
  /** f(x) (A), f₀(x) = x₁ + x₂ (B). */
  f0: number
  /** f₁(x) = ‖x‖² − 1 (B only; null for A). */
  f1: number | null
  g: V2
  gn: number
  /** Depth of the cut that this state would apply. */
  alpha: number
  /** u_k, l_k over the iterates so far; null before the first one. */
  u: number | null
  l: number | null
  areaRatio: number
  axes: [number, number]
  inside: boolean
  /** Both stopping criteria of the chapter (ε = 10⁻³): √(gᵀPg) ≤ ε at an objective iterate, and u − l ≤ ε. */
  simpleStop: boolean
  combinedStop: boolean
  /** Why no further step is possible from this state (null when stepping continues). */
  stop: string | null
}

export const MSG_ZERO = 'g = 0: current point is optimal'
export const MSG_COLLAPSE = 'ellipsoid has collapsed to numerical precision; Reset'
export const MSG_INFEASIBLE = 'cut misses the ellipsoid: problem infeasible'
export const MSG_LIMIT = '200 iterations shown'

/** Positive definite and not collapsed (det P ≥ 1e-30, Cholesky succeeds). */
export function healthy(P: Sym): boolean {
  return P.every(Number.isFinite) && P[0] > 0 && det2(P) > 0 && det2(P) >= 1e-30
}

/**
 * Run the ellipsoid method on problem A or B from k = 0, producing every state up to RUN_LIMIT (or until the run stops).
 * `deep` only matters for A (neutral cuts when false); B always uses the algorithm's own depths.
 */
export function runEllipsoid(problem: ProblemId, deep: boolean): EState[] {
  const states: EState[] = []
  let x = START[problem].x
  let P = START[problem].P
  const P0det = det2(P)
  let u: number | null = null
  let l: number | null = null
  let fbest = Infinity
  for (let k = 0; k <= RUN_LIMIT; k++) {
    let kind: EState['kind'] = 'objective'
    let f0: number
    let f1: number | null = null
    let g: V2
    if (problem === 'A') {
      f0 = fA(x)
      g = [3 * (x[0] - 1), 4 * (x[1] - 1)]
    } else {
      f0 = x[0] + x[1]
      f1 = x[0] * x[0] + x[1] * x[1] - 1
      if (f1 > 0) {
        kind = 'constraint'
        g = [2 * x[0], 2 * x[1]]
      } else g = [1, 1]
    }
    const gn = Math.sqrt(Math.max(quad(P, g), 0))
    let alpha = 0
    if (kind === 'constraint') alpha = gn > 1e-12 ? (f1 as number) / gn : 0
    else {
      fbest = Math.min(fbest, f0)
      u = u === null ? f0 : Math.min(u, f0)
      if (gn > 0) l = l === null ? f0 - gn : Math.max(l, f0 - gn)
      if (problem === 'B' || deep) alpha = gn > 1e-12 ? (f0 - fbest) / gn : 0
    }
    const st: EState = {
      k,
      x,
      P,
      kind,
      f0,
      f1,
      g,
      gn,
      alpha,
      u,
      l,
      areaRatio: Math.sqrt(Math.max(det2(P), 0) / P0det),
      axes: semiAxes(P),
      inside: mahal(XSTAR[problem], x, P) <= 1 + 1e-9,
      simpleStop: kind === 'objective' && gn <= EPS,
      combinedStop: u !== null && l !== null && u - l <= EPS,
      stop: null,
    }
    states.push(st)
    if (!(gn > 1e-12)) {
      st.stop = MSG_ZERO
      break
    }
    if (alpha > 1 + 1e-9) {
      st.stop = MSG_INFEASIBLE
      break
    }
    if (k === RUN_LIMIT) {
      st.stop = MSG_LIMIT
      break
    }
    const up = ellipsoidUpdate(x, P, g, alpha)
    if (up.status !== 'ok' || !healthy(up.P)) {
      st.stop = MSG_COLLAPSE
      break
    }
    x = up.x
    P = up.P
  }
  return states
}

/* ───────────────────────── f7-2 ───────────────────────── */

export const F72_EPS = 0.12
export const F72_R = 2
/** G = max ‖∇f‖ over the ball ‖x‖ ≤ 2 for Worked example 7.3 (12.583). */
export function f72G(): number {
  let best = 0
  for (let i = 0; i <= 4000; i++) {
    const t = (2 * Math.PI * i) / 4000
    best = Math.max(best, Math.hypot(3 * (2 * Math.cos(t) - 1), 4 * (2 * Math.sin(t) - 1)))
  }
  return best
}
/** ln(vol B / vol E⁽⁰⁾) = 2 ln(ε/(G R)) */
export const f72Floor = (): number => 2 * Math.log(F72_EPS / (f72G() * F72_R))
export const F72_LN_R2 = Math.log(R2_NEUTRAL)

/* ───────────────────────── f7-4 ───────────────────────── */

export interface Arc {
  from: number
  to: number
}
export interface Query {
  /** previous arc of consistent classifier directions (degrees) */
  prev: Arc
  next: Arc
  /** direction of the previous arc's center (the boundary line of the queried point) */
  center: number
  /** direction of the queried point, center + 90° */
  query: number
  label: 1 | -1
}

/** The four bisection queries of Worked example 7.9 (true direction 70°). */
export function bisectionQueries(truth = 70): Query[] {
  const out: Query[] = []
  let lo = -90
  let hi = 90
  for (let q = 0; q < 4; q++) {
    const center = (lo + hi) / 2
    const query = center + 90
    const label: 1 | -1 = Math.cos(((truth - query) * Math.PI) / 180) > 0 ? 1 : -1
    const prev = { from: lo, to: hi }
    if (label > 0) lo = Math.max(lo, center)
    else hi = Math.min(hi, center)
    out.push({ prev, next: { from: lo, to: hi }, center, query, label })
  }
  return out
}

/** Sector (origin plus arc) of the unit disk between angles `from` and `to` (degrees). */
export function sectorPts(from: number, to: number, n = 48): V2[] {
  const pts: V2[] = [[0, 0]]
  for (let i = 0; i <= n; i++) {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180
    pts.push([Math.cos(a), Math.sin(a)])
  }
  return pts
}
