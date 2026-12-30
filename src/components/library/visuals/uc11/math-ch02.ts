/**
 * UC11 chapter 2 — pure mathematics for the linear-algebra figures: replication of the call (f2-1), the 2 × 2
 * eigen/SVD explorer (i2-1), eigenvalue locations (f2-2), Fibonacci (f2-3), the two-state chain (f2-4, i2-2) and
 * the variance ellipses (f2-5).
 */

export type V2 = [number, number]
const EPS = 1e-9

/* ── f2-1: replication of the call in the (down, up) payoff plane ── */

/** Solves M x = c for a 2 × 2 matrix [[m11, m12], [m21, m22]]; null when singular. */
export function solve2(m: [[number, number], [number, number]], c: V2): V2 | null {
  const det = m[0][0] * m[1][1] - m[0][1] * m[1][0]
  if (Math.abs(det) < 1e-12) return null
  return [(c[0] * m[1][1] - m[0][1] * c[1]) / det, (m[0][0] * c[1] - c[0] * m[1][0]) / det]
}

export const REPLICATION = {
  bond: [102, 102] as V2,
  stock: [90, 120] as V2,
  call: [0, 20] as V2,
}

export function replication() {
  const { bond, stock, call } = REPLICATION
  const x = solve2([[bond[0], stock[0]], [bond[1], stock[1]]], call)!
  const det = bond[0] * stock[1] - stock[0] * bond[1]
  return { b: x[0], s: x[1], det, bondScaled: [x[0] * bond[0], x[0] * bond[1]] as V2, stockScaled: [x[1] * stock[0], x[1] * stock[1]] as V2 }
}

/* ── i2-1: 2 × 2 matrix, eigen and singular data ── */

export interface Mat {
  a: number
  b: number
  c: number
  d: number
}

export const PRESETS: { name: string; m: Mat }[] = [
  { name: 'Buy/sell', m: { a: 0.8, b: 0.3, c: 0.2, d: 0.7 } },
  { name: 'Fibonacci', m: { a: 1, b: 1, c: 1, d: 0 } },
  { name: 'Symmetric', m: { a: 2, b: 1, c: 1, d: 2 } },
  { name: 'Rotation 90°', m: { a: 0, b: -1, c: 1, d: 0 } },
  { name: 'Nilpotent N', m: { a: 0, b: 1, c: 0, d: 0 } },
  { name: 'Shear J2', m: { a: 1, b: 1, c: 0, d: 1 } },
]
export const DEFAULT_MAT: Mat = PRESETS[0].m

/** A v for v = (cos θ, sin θ), θ in degrees. */
export const unitVector = (deg: number): V2 => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]
export const applyMat = (m: Mat, v: V2): V2 => [m.a * v[0] + m.b * v[1], m.c * v[0] + m.d * v[1]]

export interface EigenInfo {
  trace: number
  det: number
  disc: number
  /** 'real' (two distinct real), 'complex', 'repeated-scalar' (A = λI), 'repeated-defective', 'zero' (A = 0). */
  kind: 'real' | 'complex' | 'repeated-scalar' | 'repeated-defective' | 'zero'
  /** Real eigenvalues (two distinct, or one entry for a repeated eigenvalue); empty for complex. */
  values: number[]
  /** Complex pair p ± qi (q > 0) when kind is 'complex'. */
  complex: { p: number; q: number } | null
  /** Directions of the real eigen-lines as angles in degrees in [0, 360) with x > 0 (or x = 0 and y > 0), paired with the eigenvalue. */
  lines: { value: number; angle: number; vec: V2 }[]
  /** max |λ| over the (possibly complex) eigenvalues. */
  maxAbs: number
}

/** Direction angle in degrees, in [0, 360), of the representative of ±v with x > 0 (x = 0: y > 0). */
export function directionAngle(v: V2): number {
  let [x, y] = v
  if (x < -EPS || (Math.abs(x) <= EPS && y < 0)) {
    x = -x
    y = -y
  }
  const deg = (Math.atan2(y, x) * 180) / Math.PI
  return Number(((deg + 360) % 360).toFixed(10))
}

/** An eigenvector of A for the real eigenvalue λ, taking the better-conditioned of the two row formulas. */
export function eigenvectorFor(m: Mat, lambda: number): V2 {
  const c1: V2 = [m.b, lambda - m.a]
  const c2: V2 = [lambda - m.d, m.c]
  const n1 = Math.hypot(c1[0], c1[1])
  const n2 = Math.hypot(c2[0], c2[1])
  const v = n1 >= n2 ? c1 : c2
  if (Math.hypot(v[0], v[1]) < EPS) return Math.abs(m.a - lambda) < Math.abs(m.d - lambda) ? [1, 0] : [0, 1]
  const n = Math.hypot(v[0], v[1])
  return [v[0] / n, v[1] / n]
}

export function eigenInfo(m: Mat): EigenInfo {
  const trace = m.a + m.d
  const det = m.a * m.d - m.b * m.c
  const scale = Math.max(1, trace * trace, Math.abs(det))
  let disc = trace * trace - 4 * det
  if (Math.abs(disc) < 1e-9 * scale) disc = 0
  const zero = Math.abs(m.a) < EPS && Math.abs(m.b) < EPS && Math.abs(m.c) < EPS && Math.abs(m.d) < EPS
  if (zero) return { trace, det, disc, kind: 'zero', values: [0], complex: null, lines: [], maxAbs: 0 }
  if (disc < 0) {
    const p = trace / 2
    const q = Math.sqrt(-disc) / 2
    return { trace, det, disc, kind: 'complex', values: [], complex: { p, q }, lines: [], maxAbs: Math.hypot(p, q) }
  }
  if (disc === 0) {
    const lam = trace / 2
    const scalar = Math.abs(m.a - lam) < EPS && Math.abs(m.d - lam) < EPS && Math.abs(m.b) < EPS && Math.abs(m.c) < EPS
    if (scalar) return { trace, det, disc, kind: 'repeated-scalar', values: [lam], complex: null, lines: [], maxAbs: Math.abs(lam) }
    const v = eigenvectorFor(m, lam)
    return { trace, det, disc, kind: 'repeated-defective', values: [lam], complex: null, lines: [{ value: lam, angle: directionAngle(v), vec: v }], maxAbs: Math.abs(lam) }
  }
  const r = Math.sqrt(disc)
  const l1 = (trace + r) / 2
  const l2 = (trace - r) / 2
  const values = [l1, l2]
  const lines = values.map((value) => {
    const v = eigenvectorFor(m, value)
    return { value, angle: directionAngle(v), vec: v }
  })
  return { trace, det, disc, kind: 'real', values, complex: null, lines, maxAbs: Math.max(Math.abs(l1), Math.abs(l2)) }
}

export interface SvdInfo {
  /** A^T A entries. */
  ata: [[number, number], [number, number]]
  sigma1: number
  sigma2: number
  /** Angle in degrees in [0, 180) of the right singular vector v1 (max stretch); null if σ1 = σ2 or A = 0. */
  angle1: number | null
  /** Right singular vector v1 (unit, x ≥ 0 convention) and A v1; null when undefined. */
  v1: V2 | null
  av1: V2 | null
  equal: boolean
  zero: boolean
}

export function svdInfo(m: Mat): SvdInfo {
  const p = m.a * m.a + m.c * m.c
  const q = m.a * m.b + m.c * m.d
  const r = m.b * m.b + m.d * m.d
  const half = (p + r) / 2
  const rad = Math.hypot((p - r) / 2, q)
  const mu1 = half + rad
  const mu2 = Math.max(0, half - rad)
  const sigma1 = Math.sqrt(mu1)
  const sigma2 = Math.sqrt(mu2)
  const zero = sigma1 < EPS
  const equal = !zero && rad < 1e-9 * Math.max(1, p + r)
  let angle1: number | null = null
  let v1: V2 | null = null
  let av1: V2 | null = null
  if (!zero && !equal) {
    const deg = (0.5 * Math.atan2(2 * q, p - r) * 180) / Math.PI
    angle1 = ((deg % 180) + 180) % 180
    v1 = unitVector(angle1)
    av1 = applyMat(m, v1)
  }
  return { ata: [[p, q], [q, r]], sigma1, sigma2, angle1, v1, av1, equal, zero }
}

/** Signed angle in degrees from v to A v (null when A v = 0 or v = 0). */
export function angleBetween(v: V2, w: V2): number | null {
  const nv = Math.hypot(v[0], v[1])
  const nw = Math.hypot(w[0], w[1])
  if (nv < EPS || nw < EPS) return null
  return (Math.atan2(v[0] * w[1] - v[1] * w[0], v[0] * w[0] + v[1] * w[1]) * 180) / Math.PI
}

/** "Aligned" badge: v and A v within 0.5° of parallel or antiparallel. */
export function isAligned(angleDeg: number | null): boolean {
  if (angleDeg === null) return false
  const a = Math.abs(angleDeg)
  return a < 0.5 || Math.abs(a - 180) < 0.5
}

/** Half-width of the plot window: 2.5, or 1.1 σ1 when the ellipse would leave it. */
export function viewHalfWidth(sigma1: number): number {
  return sigma1 > 2.5 ? 1.1 * sigma1 : 2.5
}

/* ── f2-2: eigenvalues in the complex plane ── */

export interface EigenPoint {
  matrix: string
  re: number
  im: number
}

const phi = (1 + Math.sqrt(5)) / 2
export const EIGENPOINTS: EigenPoint[] = [
  { matrix: 'buysell', re: 1, im: 0 },
  { matrix: 'buysell', re: 0.5, im: 0 },
  { matrix: 'fibonacci', re: phi, im: 0 },
  { matrix: 'fibonacci', re: 1 - phi, im: 0 },
  { matrix: 'rotation', re: 0, im: 1 },
  { matrix: 'rotation', re: 0, im: -1 },
  { matrix: 'alternating', re: 1, im: 0 },
  { matrix: 'alternating', re: -1, im: 0 },
  { matrix: 'shear', re: 1, im: 0 },
  { matrix: 'credit', re: 1, im: 0 },
  { matrix: 'credit', re: 0.95247, im: 0 },
  { matrix: 'credit', re: 0.74753, im: 0 },
]

/** Where an eigenvalue sits: inside the open unit disk, at 1, on the circle elsewhere, or outside. */
export function unitCircleZone(re: number, im: number): 'inside' | 'one' | 'circle' | 'outside' {
  const r = Math.hypot(re, im)
  if (Math.abs(re - 1) < 1e-9 && Math.abs(im) < 1e-9) return 'one'
  if (Math.abs(r - 1) < 1e-9) return 'circle'
  return r < 1 ? 'inside' : 'outside'
}

/* ── f2-3: Fibonacci ── */

/** F_1 … F_n with F_1 = F_2 = 1. */
export function fibonacci(n: number): number[] {
  const out: number[] = []
  let a = 1
  let b = 1
  for (let k = 1; k <= n; k++) {
    out.push(a)
    ;[a, b] = [b, a + b]
  }
  return out
}
export const GOLDEN = phi
export const PSI = 1 - phi
/** Ratios F_{k+1}/F_k for k = 1 … n. */
export function fibRatios(n: number): number[] {
  const f = fibonacci(n + 1)
  return Array.from({ length: n }, (_, i) => f[i + 1] / f[i])
}
/** ln F_k for k = 1 … n. */
export const fibLogs = (n: number): number[] => fibonacci(n).map(Math.log)
/** Reference line ln(φ^k/√5) = k ln φ − ½ ln 5. */
export const fibReference = (k: number): number => k * Math.log(phi) - 0.5 * Math.log(5)

/* ── f2-4 / i2-2: two-state Markov chain ── */

export interface ChainParams {
  /** P(buy | buy) */
  a: number
  /** P(buy | sell) */
  b: number
  /** Starting buy probability π1(0) */
  p0: number
  /** Horizon */
  T: number
}

export type ChainKind = 'identity' | 'alternating' | 'instant' | 'general'

export interface ChainResult {
  kind: ChainKind
  lambda2: number
  /** Stationary buy probability b/(1 − a + b); null for A = I (not unique). */
  stationary: number | null
  /** Trajectory computed by iterating π(t+1) = Aπ(t), t = 0 … T. */
  traj: number[]
  /** Closed-form trajectory π* + (π(0) − π*) λ2^t, or null when π* is not unique. */
  formula: number[] | null
  at5: number
  atT: number
  /** Smallest t with |π1(0) − π*| |λ2|^t < tol; number, or 'never' for the alternating chain, or null for A = I. */
  steps: number | 'never' | null
  /** Gap |π1(0) − π*| ≤ tol (already stationary). */
  already: boolean
}

export const TOLERANCE = 1e-6

export function chainTrajectory(a: number, b: number, p0: number, T: number): number[] {
  const out = [p0]
  let p = p0
  for (let t = 0; t < T; t++) {
    p = a * p + b * (1 - p)
    out.push(p)
  }
  return out
}

export function stepsToTolerance(lambda2: number, gap: number, tol = TOLERANCE): number {
  if (gap < tol) return 0
  const r = Math.abs(lambda2)
  if (r === 0) return 1
  let t = Math.max(0, Math.ceil(Math.log(tol / gap) / Math.log(r)))
  while (gap * r ** t >= tol) t++
  while (t > 0 && gap * r ** (t - 1) < tol) t--
  return t
}

export function analyzeChain({ a, b, p0, T }: ChainParams): ChainResult {
  const lambda2 = a - b
  const traj = chainTrajectory(a, b, p0, T)
  const at = (t: number) => traj[Math.min(t, traj.length - 1)]
  const identity = Math.abs(a - 1) < 1e-12 && Math.abs(b) < 1e-12
  if (identity) return { kind: 'identity', lambda2, stationary: null, traj, formula: null, at5: at(5), atT: at(T), steps: null, already: false }
  const stationary = b / (1 - a + b)
  const formula = Array.from({ length: T + 1 }, (_, t) => stationary + (p0 - stationary) * lambda2 ** t)
  const gap = Math.abs(p0 - stationary)
  const already = gap <= TOLERANCE
  const alternating = Math.abs(a) < 1e-12 && Math.abs(b - 1) < 1e-12
  let steps: number | 'never'
  if (already) steps = 0
  else if (alternating) steps = 'never'
  else steps = stepsToTolerance(lambda2, gap)
  const kind: ChainKind = alternating ? 'alternating' : Math.abs(lambda2) < 1e-12 ? 'instant' : 'general'
  return { kind, lambda2, stationary, traj, formula, at5: at(5), atT: at(T), steps, already }
}

/* ── f2-5: variance ellipses ── */

export const SIGMA = { s11: 0.05, s12: 0.02, s22: 0.08 }
export const SIGMA_EIGEN = {
  big: { value: 0.09, vec: [1 / Math.sqrt(5), 2 / Math.sqrt(5)] as V2 },
  small: { value: 0.04, vec: [2 / Math.sqrt(5), -1 / Math.sqrt(5)] as V2 },
}
export const variance = (w: V2): number => SIGMA.s11 * w[0] * w[0] + 2 * SIGMA.s12 * w[0] * w[1] + SIGMA.s22 * w[1] * w[1]

/** Point of the level curve wᵀΣw = c at parameter φ (radians): semi-axes √(c/0.09) along q1 and √(c/0.04) along q2. */
export function ellipsePoint(c: number, phiRad: number): V2 {
  const a1 = Math.sqrt(c / SIGMA_EIGEN.big.value)
  const a2 = Math.sqrt(c / SIGMA_EIGEN.small.value)
  const q1 = SIGMA_EIGEN.big.vec
  const q2 = SIGMA_EIGEN.small.vec
  return [a1 * Math.cos(phiRad) * q1[0] + a2 * Math.sin(phiRad) * q2[0], a1 * Math.cos(phiRad) * q1[1] + a2 * Math.sin(phiRad) * q2[1]]
}
export const semiAxes = (c: number): V2 => [Math.sqrt(c / 0.09), Math.sqrt(c / 0.04)]
export const LEVELS = [0.01, 0.02, 0.04, 0.06, 0.09] as const
export const MIN_VAR_WEIGHTS: V2 = [2 / 3, 1 / 3]
export const EQUAL_WEIGHTS: V2 = [0.5, 0.5]
