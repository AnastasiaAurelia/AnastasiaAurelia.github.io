/**
 * UC05 chapter 19 — pure mathematics for i19-1 (zoom on a critical point: nonlinear field against its linearization),
 * f19-1 (damped pendulum portrait), f19-2 (contours of h = x e^-x y e^-y), f19-3 (predator–prey portrait),
 * f19-4 (one linearized centre, three fates) and i19-2 (structural stability in the trace–determinant plane).
 */
import { eig2, flow, isScalar, isZeroMatrix, TOL, fmtAny, type Mat2, type Pt } from './lin2'
import { planarTrajectory } from './nl'

/* ───────────────────────── classification (Theorem 17.2) ───────────────────────── */

export type TypeKey = 'spiral-sink' | 'spiral-source' | 'nodal-sink' | 'nodal-source' | 'saddle' | 'centre' | 'star' | 'defective' | 'zero' | 'zero-matrix'

export interface TypeInfo {
  key: TypeKey
  /** Plain-text type, e.g. "spiral sink", "star node (stable)". */
  label: string
  /** Structurally stable: the type survives every small change of the matrix (the first five kinds). */
  stable: boolean
  T: number
  D: number
  delta: number
}

/** Type of the critical point u = 0 of u' = A u with the thresholds of the specification (all 1e-9). */
export function typeOf(A: Mat2): TypeInfo {
  const e = eig2(A)
  const { T, D, delta } = e
  const mk = (key: TypeKey, label: string, stable: boolean): TypeInfo => ({ key, label, stable, T, D, delta })
  if (isZeroMatrix(A)) return mk('zero-matrix', 'zero matrix (every point critical)', false)
  if (Math.abs(D) <= TOL) return mk('zero', 'zero eigenvalue', false)
  if (D < 0) return mk('saddle', 'saddle', true)
  if (Math.abs(T) <= TOL) return mk('centre', 'centre', false)
  if (Math.abs(delta) <= TOL) {
    if (isScalar(A)) return mk('star', `star node (${T < 0 ? 'stable' : 'unstable'})`, false)
    return mk('defective', `defective node (${T < 0 ? 'stable' : 'unstable'})`, false)
  }
  if (delta > 0) return T < 0 ? mk('nodal-sink', 'nodal sink', true) : mk('nodal-source', 'nodal source', true)
  return T < 0 ? mk('spiral-sink', 'spiral sink', true) : mk('spiral-source', 'spiral source', true)
}

/** Eigenvalues as text: "−0.500, −2.000", "−0.500 ± 1.323 i" or "repeated eigenvalue −1.000". */
export function eigLine(A: Mat2, digits = 3): string {
  const e = eig2(A)
  if (e.kind === 'complex') return `${fmtAny(e.re, digits)} ± ${fmtAny(e.im, digits)} i`
  if (e.kind === 'repeated') return `repeated eigenvalue ${fmtAny(e.l1, digits)}`
  return `${fmtAny(e.l1, digits)}, ${fmtAny(e.l2, digits)}`
}

/** Eigenvalue plane points (real part, imaginary part) of A, two entries. */
export function eigPoints(A: Mat2): Pt[] {
  const e = eig2(A)
  if (e.kind === 'complex') return [[e.re, e.im], [e.re, -e.im]]
  if (e.kind === 'repeated') return [[e.l1, 0], [e.l2, 0]]
  return [[e.l1, 0], [e.l2, 0]]
}

/* ───────────────────────── i19-1 ───────────────────────── */

export type PresetId = 'A' | 'B' | 'C'

export interface Preset {
  id: PresetId
  label: string
  /** Text of the system for the caption and aria-label. */
  system: string
  P0: Pt
  A: Mat2
  F: (x: number, y: number) => Pt
}

export const I191_PRESETS: Preset[] = [
  { id: 'A', label: 'A: damped pendulum', system: "x′ = y, y′ = −2 sin x − y", P0: [0, 0], A: [[0, 1], [-2, -1]], F: (x, y) => [y, -2 * Math.sin(x) - y] },
  { id: 'B', label: 'B: predator and prey', system: "x′ = 2x − x² − xy, y′ = −y + xy", P0: [1, 1], A: [[-1, -1], [1, 0]], F: (x, y) => [2 * x - x * x - x * y, -y + x * y] },
  { id: 'C', label: 'C: a linearized centre', system: "x′ = y, y′ = −x − y³", P0: [0, 0], A: [[0, 1], [-1, 0]], F: (x, y) => [y, -x - y * y * y] },
]

/** Half-width of the window, grid spacing and number of grid steps each side. */
export const I191_W = 1.6
export const I191_H = 0.4
export const I191_N = 4
export const I191_ARROW = 0.3
export const I191_DEFAULT = { preset: 'A' as PresetId, r: 1.0, phi: 45 }

export const presetOf = (id: PresetId): Preset => I191_PRESETS.find((p) => p.id === id) ?? I191_PRESETS[0]

/** The linear field A (p − P0). */
export function linField(P: Preset, p: Pt): Pt {
  const u = p[0] - P.P0[0]
  const v = p[1] - P.P0[1]
  return [P.A[0][0] * u + P.A[0][1] * v, P.A[1][0] * u + P.A[1][1] * v]
}

/** The 81 grid points P0 + (i, j)·0.4 for i, j in −4 … 4 (row-major, j fastest). */
export function gridPoints(P: Preset): Pt[] {
  const out: Pt[] = []
  for (let i = -I191_N; i <= I191_N; i++) for (let j = -I191_N; j <= I191_N; j++) out.push([P.P0[0] + i * I191_H, P.P0[1] + j * I191_H])
  return out
}

/** Arrow scale: the longest TRUE arrow on the grid is 0.3 units; the same factor is used for the linear field. 0 when the true field vanishes on the grid. */
export function arrowScale(P: Preset): number {
  let m = 0
  for (const p of gridPoints(P)) {
    const F = P.F(p[0], p[1])
    m = Math.max(m, Math.hypot(F[0], F[1]))
  }
  return m < 1e-9 ? 0 : I191_ARROW / m
}

export const probePoint = (P: Preset, r: number, phiDeg: number): Pt => [P.P0[0] + r * Math.cos((phiDeg * Math.PI) / 180), P.P0[1] + r * Math.sin((phiDeg * Math.PI) / 180)]

export interface ProbeInfo {
  Q: Pt
  trueV: Pt
  linV: Pt
  diff: Pt
  /** |F(Q) − A(Q − P0)| / |A(Q − P0)|, or null when A(Q − P0) = 0. */
  err: number | null
  /** |F(Q) − A(Q − P0)|, always defined. */
  absErr: number
}

export function probe(P: Preset, r: number, phiDeg: number): ProbeInfo {
  const Q = probePoint(P, r, phiDeg)
  const trueV = P.F(Q[0], Q[1])
  const linV = linField(P, Q)
  const diff: Pt = [trueV[0] - linV[0], trueV[1] - linV[1]]
  const absErr = Math.hypot(diff[0], diff[1])
  const nl = Math.hypot(linV[0], linV[1])
  return { Q, trueV, linV, diff, absErr, err: nl < 1e-9 ? null : absErr / nl }
}

/* ───────────────────────── f19-1 : pendulum ───────────────────────── */

export const F191_SYS = (x: number, y: number): Pt => [y, -2 * Math.sin(x) - y]
export const F191_A_SINK: Mat2 = [[0, 1], [-2, -1]]
export const F191_A_SADDLE: Mat2 = [[0, 1], [2, -1]]
export const F191_K = [-2, -1, 0, 1, 2, 3, 4]
export const F191_STARTS: { id: string; p: Pt }[] = [
  { id: 'T1', p: [0, 6] },
  { id: 'T2', p: [0, 4] },
  { id: 'T3', p: [0.8, 0] },
  { id: 'T4', p: [-3, 2] },
  { id: 'T5', p: [7, -3] },
]

/** Pendulum trajectory for t in [0, 60], stopped when |ω| < 1e-4 within 0.01 of a sink or when it comes within 0.01 of a saddle. */
export function f191Trajectory(p0: Pt): { pts: Pt[]; end: Pt } {
  const stop = (_t: number, u: number[]) => {
    const k = Math.round(u[0] / Math.PI)
    const near = Math.hypot(u[0] - k * Math.PI, u[1])
    if (k % 2 === 0) return Math.abs(u[1]) < 1e-4 && near < 0.01
    return near < 0.01
  }
  const r = planarTrajectory(F191_SYS, p0, 60, { stop, hMax: 0.05 })
  return { pts: r.pts, end: r.pts[r.pts.length - 1] }
}

/** The sink k π with k even: index of the sink nearest to p. */
export const nearestSink = (p: Pt): number => 2 * Math.round(p[0] / (2 * Math.PI))

/** Eigenline segments through a saddle (kπ, 0), each half-length 0.9 in θ: stable (1, −2) and unstable (1, 1). */
export function saddleLines(theta0: number): { stable: [Pt, Pt]; unstable: [Pt, Pt] } {
  const h = 0.9
  return {
    stable: [[theta0 - h, 2 * h], [theta0 + h, -2 * h]],
    unstable: [[theta0 - h, -h], [theta0 + h, h]],
  }
}

/** Clockwise spiral around the sink (θ0, 0): solution of the linearization from (0.55, 0), t in [0, 6]. */
export function sinkSpiral(theta0: number, n = 160): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const q = flow(F191_A_SINK, (6 * i) / n, [0.55, 0])
    return [theta0 + q[0], q[1]] as Pt
  })
}

/* ───────────────────────── f19-2 : contours of h ───────────────────────── */

export const pOf = (u: number): number => u * Math.exp(-u)
export const hOf = (x: number, y: number): number => pOf(x) * pOf(y)
export const F192_LEVELS = [0.13, 0.1, 0.07, 0.04, 0.02, 0.01]
export const F192_HIGHLIGHT = 2 * Math.exp(-3)
export const F192_PEAK = 1 / Math.E

/** Root of p(u) = q on the rising branch (0, 1] (q in (0, 1/e]). */
export function pLow(q: number): number {
  let lo = 0
  let hi = 1
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2
    if (pOf(m) < q) lo = m
    else hi = m
  }
  return (lo + hi) / 2
}

/** Root of p(u) = q on the falling branch [1, ∞). */
export function pHigh(q: number): number {
  let lo = 1
  let hi = 60
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2
    if (pOf(m) > q) lo = m
    else hi = m
  }
  return (lo + hi) / 2
}

/** The closed contour h = C (0 < C < e⁻²) as one polyline (counterclockwise in the (x, y) plane, first point repeated at the end). */
export function contourClosed(C: number, n = 240): Pt[] {
  const q = C * Math.E
  const xm = pLow(q)
  const xp = pHigh(q)
  const xs = Array.from({ length: n + 1 }, (_, i) => (xm + xp) / 2 - ((xp - xm) / 2) * Math.cos((Math.PI * i) / n))
  const lower: Pt[] = xs.map((x) => [x, pLow(Math.min(1 / Math.E, C / pOf(x)))])
  const upper: Pt[] = xs.map((x) => [x, pHigh(Math.min(1 / Math.E, C / pOf(x)))])
  const out = [...lower, ...upper.reverse()]
  out.push(out[0])
  return out
}

/** Volterra's velocity at (x, y): x′ = −x + xy, y′ = y − xy. */
export const f192Field = (x: number, y: number): Pt => [-x + x * y, y - x * y]

/** The point of the contour h = C directly above the centre (x = 1, y > 1). */
export const topOfContour = (C: number): Pt => [1, pHigh(Math.min(1 / Math.E, (C * Math.E)))]

/* ───────────────────────── f19-3 : predator–prey portrait ───────────────────────── */

export const F193_SYS = (x: number, y: number): Pt => [2 * x - x * x - x * y, -y + x * y]
export const F193_STARTS: Pt[] = [[0.1, 0.1], [0.1, 2.5], [2.8, 1.5], [0.5, 0.05], [2.5, 2.8]]
export const F193_LEAVE: Pt = [1.998, 0.003]
export const F193_A_SINK: Mat2 = [[-1, -1], [1, 0]]

export function f193Trajectory(p0: Pt): Pt[] {
  const stop = (_t: number, u: number[]) => Math.hypot(u[0] - 1, u[1] - 1) < 1e-3
  return planarTrajectory(F193_SYS, p0, 40, { stop, hMax: 0.05 }).pts
}

/** Counterclockwise spiral of the sink's linearization around (1, 1): u(t) = e^{At}(0.2, 0), t in [0, 7]. */
export function f193Spiral(n = 200): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const q = flow(F193_A_SINK, (7 * i) / n, [0.2, 0])
    return [1 + q[0], 1 + q[1]] as Pt
  })
}

/* ───────────────────────── f19-4 : one linearization, three fates ───────────────────────── */

export const F194_A: Mat2 = [[0, 1], [-1, 0]]
export const F194_CUBIC = [-1, 0, 1] as const

export const f194Sys = (c: number) => (x: number, y: number): Pt => [y, -x + c * y * y * y]

/** Panel (a): trajectory from (0.5, 0) for t in [0, 100]. Returns the drawn part (≤ 12 turns) and the end state at t = 100. */
export function f194A(): { drawn: Pt[]; end: Pt; V0: number; V1: number; turns: number } {
  const r = planarTrajectory(f194Sys(-1), [0.5, 0], 100, { hMax: 0.05 })
  let ang = Math.atan2(r.pts[0][1], r.pts[0][0])
  let total = 0
  let cut = r.pts.length
  for (let i = 1; i < r.pts.length; i++) {
    const a = Math.atan2(r.pts[i][1], r.pts[i][0])
    let d = a - ang
    while (d > Math.PI) d -= 2 * Math.PI
    while (d < -Math.PI) d += 2 * Math.PI
    total += -d // clockwise: the polar angle decreases
    ang = a
    if (cut === r.pts.length && total >= 12 * 2 * Math.PI) cut = i + 1
  }
  const end = r.pts[r.pts.length - 1]
  return { drawn: r.pts.slice(0, cut), end, V0: 0.25, V1: end[0] * end[0] + end[1] * end[1], turns: total / (2 * Math.PI) }
}

/** Panel (b): the circle of radius 0.5 traversed clockwise. */
export function f194B(n = 200): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = -(2 * Math.PI * i) / n
    return [0.5 * Math.cos(a), 0.5 * Math.sin(a)] as Pt
  })
}

/** Panel (c): from (0.3, 0) until the distance to the origin reaches 1.5. Returns the points and the stopping time. */
export function f194C(): { pts: Pt[]; tStop: number } {
  const r = planarTrajectory(f194Sys(1), [0.3, 0], 100, { stop: (_t, u) => Math.hypot(u[0], u[1]) >= 1.5, hMax: 0.05 })
  return { pts: r.pts, tStop: r.t[r.t.length - 1] }
}

/** V′ = 2xx′ + 2yy′ for x′ = y, y′ = −x + c y³. */
export const vPrime = (c: number, x: number, y: number): number => 2 * x * y + 2 * y * (-x + c * y * y * y)

/* ───────────────────────── i19-2 : structural stability ───────────────────────── */

export type BaseId = 'saddle' | 'sink' | 'centre' | 'zero' | 'star' | 'defective'
export type ShapeId = 'identity' | 'diag2' | 'lowerleft'

export const I192_BASES: { id: BaseId; label: string; A: Mat2 }[] = [
  { id: 'saddle', label: 'saddle [[1, 2], [3, −1]]', A: [[1, 2], [3, -1]] },
  { id: 'sink', label: 'sink node [[−1, 0], [0, −2]]', A: [[-1, 0], [0, -2]] },
  { id: 'centre', label: 'centre [[0, 1], [−1, 0]]', A: [[0, 1], [-1, 0]] },
  { id: 'zero', label: 'zero eigenvalue [[3, −1], [−6, 2]]', A: [[3, -1], [-6, 2]] },
  { id: 'star', label: 'star node [[−1, 0], [0, −1]]', A: [[-1, 0], [0, -1]] },
  { id: 'defective', label: 'defective node [[−1, 1], [0, −1]]', A: [[-1, 1], [0, -1]] },
]
export const I192_SHAPES: { id: ShapeId; label: string; E: Mat2 }[] = [
  { id: 'identity', label: 'identity', E: [[1, 0], [0, 1]] },
  { id: 'diag2', label: 'second diagonal entry', E: [[0, 0], [0, 1]] },
  { id: 'lowerleft', label: 'lower-left entry', E: [[0, 0], [1, 0]] },
]
export const I192_DEFAULT = { base: 'centre' as BaseId, shape: 'identity' as ShapeId, eps: 0 }
export const I192_T = [-6, 6] as [number, number]
export const I192_D = [-4, 8] as [number, number]

export const baseOf = (id: BaseId): Mat2 => (I192_BASES.find((b) => b.id === id) ?? I192_BASES[2]).A
export const shapeOf = (id: ShapeId): Mat2 => (I192_SHAPES.find((s) => s.id === id) ?? I192_SHAPES[0]).E

/** A(eps) = A0 + eps E. */
export function perturbed(A0: Mat2, E: Mat2, eps: number): Mat2 {
  return [
    [A0[0][0] + eps * E[0][0], A0[0][1] + eps * E[0][1]],
    [A0[1][0] + eps * E[1][0], A0[1][1] + eps * E[1][1]],
  ]
}

/** (T, D) of A(eps) for eps from −1 to 1 in `n` steps (the faint trail). */
export function tdTrail(A0: Mat2, E: Mat2, n = 100): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const e = eig2(perturbed(A0, E, -1 + (2 * i) / n))
    return [e.T, e.D] as Pt
  })
}

export interface I192Info {
  A: Mat2
  A0: Mat2
  now: TypeInfo
  base: TypeInfo
  changed: boolean
  /** Per-turn growth factor exp(2π Re λ / Im λ) for a complex pair (null otherwise). */
  turn: number | null
  /** Worded note for special combinations, else null. */
  note: string | null
  /** (T, D) lies outside the plotted T–D window. */
  outside: boolean
  eigenOutside: boolean
}

export function i192Info(baseId: BaseId, shapeId: ShapeId, eps: number): I192Info {
  const A0 = baseOf(baseId)
  const E = shapeOf(shapeId)
  const A = perturbed(A0, E, eps)
  const now = typeOf(A)
  const base = typeOf(A0)
  const e = eig2(A)
  const turn = e.kind === 'complex' && e.im > 0 ? Math.exp((2 * Math.PI * e.re) / e.im) : null
  let note: string | null = null
  if (baseId === 'centre' && shapeId === 'lowerleft') note = 'with this shape T stays 0 for every eps: the centre remains a centre while eps < 1 (D = 1 − eps > 0)'
  else if (baseId === 'star' && shapeId === 'identity' && now.key === 'star') note = `A(eps) = (−1 + eps) I stays a multiple of the identity: star node, ${now.T < 0 ? 'stable' : 'unstable'}`
  const outside = now.T < I192_T[0] || now.T > I192_T[1] || now.D < I192_D[0] || now.D > I192_D[1]
  const pts = eigPoints(A)
  const eigenOutside = pts.some((p) => Math.abs(p[0]) > 6 || Math.abs(p[1]) > 6)
  return { A, A0, now, base, changed: now.key !== base.key, turn, note, outside, eigenOutside }
}
