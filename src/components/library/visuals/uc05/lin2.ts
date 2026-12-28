/**
 * UC05 chapters 16–18 — shared pure mathematics for real 2 by 2 linear systems u' = A u: eigen-data, the exact flow
 * e^{At} (via the exact 2 by 2 formula of UC01), exact orbits as polylines, and window clipping of polylines.
 */
import { expm2 } from '@/components/library/visuals/uc01/math-ch12'
import type { Mat2 } from '@/components/library/visuals/uc01/math-ch11'

export type { Mat2 }
export type Pt = [number, number]

/** Absolute tolerance for "discriminant is zero", "entry is zero". */
export const TOL = 1e-9

export interface Eig {
  T: number
  D: number
  delta: number
  kind: 'real' | 'complex' | 'repeated'
  /** Real eigenvalues, l1 ≥ l2 (both T/2 when repeated). */
  l1: number
  l2: number
  /** Complex pair re ± i·im (im = 0 otherwise; re = T/2 always). */
  re: number
  im: number
}

export function eig2(A: Mat2): Eig {
  const T = A[0][0] + A[1][1]
  const D = A[0][0] * A[1][1] - A[0][1] * A[1][0]
  const delta = T * T - 4 * D
  if (delta > TOL) {
    const s = Math.sqrt(delta)
    return { T, D, delta, kind: 'real', l1: (T + s) / 2, l2: (T - s) / 2, re: T / 2, im: 0 }
  }
  if (delta < -TOL) return { T, D, delta, kind: 'complex', l1: T / 2, l2: T / 2, re: T / 2, im: Math.sqrt(-delta) / 2 }
  return { T, D, delta, kind: 'repeated', l1: T / 2, l2: T / 2, re: T / 2, im: 0 }
}

/** e^{At} p, exact. */
export function flow(A: Mat2, t: number, p: Pt): Pt {
  const E = expm2(A, t)
  return [E[0][0] * p[0] + E[0][1] * p[1], E[1][0] * p[0] + E[1][1] * p[1]]
}

/** An eigenvector of A for the (real) eigenvalue λ: (b, λ − a), else (λ − d, c), else the coordinate vector. */
export function eigvec(A: Mat2, lambda: number): Pt {
  const [[a, b], [c, d]] = A
  if (Math.abs(b) > TOL) return [b, lambda - a]
  if (Math.abs(c) > TOL) return [lambda - d, c]
  return Math.abs(lambda - a) <= Math.abs(lambda - d) ? [1, 0] : [0, 1]
}

/** True when A = λ I within TOL (every nonzero vector is an eigenvector). */
export function isScalar(A: Mat2): boolean {
  return Math.abs(A[0][1]) <= TOL && Math.abs(A[1][0]) <= TOL && Math.abs(A[0][0] - A[1][1]) <= TOL
}

export function isZeroMatrix(A: Mat2): boolean {
  return A.flat().every((v) => Math.abs(v) <= TOL)
}

/** Real eigenlines of A (direction vectors with eigenvalue): two for distinct real, one for a defective repeated, none otherwise. */
export function eigenLines(A: Mat2): { lambda: number; v: Pt }[] {
  const e = eig2(A)
  if (e.kind === 'real') return [{ lambda: e.l1, v: eigvec(A, e.l1) }, { lambda: e.l2, v: eigvec(A, e.l2) }]
  if (e.kind === 'repeated' && !isScalar(A)) return [{ lambda: e.l1, v: defective(A).v1 }]
  return []
}

/**
 * Defective repeated eigenvalue λ = T/2 (A ≠ λI): v1 is the first nonzero column of N = A − λI (N² = 0, so N v1 = 0) and
 * w solves N w = v1 with the other component 0 (w = (coefficient) e_m along the last largest column of N).
 */
export function defective(A: Mat2): { lambda: number; v1: Pt; w: Pt } {
  const lambda = (A[0][0] + A[1][1]) / 2
  const N: Mat2 = [[A[0][0] - lambda, A[0][1]], [A[1][0], A[1][1] - lambda]]
  const cols: Pt[] = [[N[0][0], N[1][0]], [N[0][1], N[1][1]]]
  const norm = (v: Pt) => Math.hypot(v[0], v[1])
  const v1 = norm(cols[0]) > TOL ? cols[0] : cols[1]
  const m = norm(cols[1]) >= norm(cols[0]) ? 1 : 0
  const cm = cols[m]
  const coef = (v1[0] * cm[0] + v1[1] * cm[1]) / (cm[0] * cm[0] + cm[1] * cm[1])
  const w: Pt = m === 0 ? [coef, 0] : [0, coef]
  return { lambda, v1, w }
}

/* ───────────────────────── orbits ───────────────────────── */

export interface OrbitOpts {
  /** Stop when |u| exceeds this (default 1e3). */
  rMax?: number
  /** Stop when |u| falls below this (default 0.05; 0 disables). */
  rMin?: number
  /** Maximum time forward / backward (defaults 30 / 30; 0 disables that direction). */
  fwd?: number
  bwd?: number
  /** Maximum number of samples per direction (default 1500). */
  maxPts?: number
}

/** The orbit through p of u' = A u as a polyline ordered by increasing time (backward part first), from exact e^{At}. */
export function orbit(A: Mat2, p: Pt, o: OrbitOpts = {}): Pt[] {
  const rMax = o.rMax ?? 1e3
  const rMin = o.rMin ?? 0.05
  const fwd = o.fwd ?? 30
  const bwd = o.bwd ?? 30
  const maxPts = o.maxPts ?? 1500
  const rho = Math.max(1, Math.hypot(A[0][0], A[0][1], A[1][0], A[1][1]))
  const side = (tMax: number, sign: 1 | -1): Pt[] => {
    const out: Pt[] = []
    if (tMax <= 0) return out
    const h = Math.max(0.03 / rho, tMax / maxPts)
    for (let k = 1; k * h <= tMax + 1e-12; k++) {
      const q = flow(A, sign * k * h, p)
      if (!Number.isFinite(q[0]) || !Number.isFinite(q[1])) break
      out.push(q)
      const r = Math.hypot(q[0], q[1])
      if (r > rMax || (rMin > 0 && r < rMin)) break
    }
    return out
  }
  return [...side(bwd, -1).reverse(), p, ...side(fwd, 1)]
}

/** n + 1 samples of a parametric curve t ↦ f(t) on [a, b]; non-finite samples are skipped. */
export function sampleParam(f: (t: number) => Pt, a: number, b: number, n = 400): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const q = f(a + ((b - a) * i) / n)
    if (Number.isFinite(q[0]) && Number.isFinite(q[1])) out.push(q)
  }
  return out
}

/** Time of one full turn of a centre (2π/β), or null when the orbits are not closed. */
export function period(A: Mat2): number | null {
  const e = eig2(A)
  return e.kind === 'complex' && Math.abs(e.re) <= TOL ? (2 * Math.PI) / e.im : null
}

/* ───────────────────────── clipping ───────────────────────── */

/** Liang–Barsky: the part of segment a→b inside the box, or null. */
export function clipSeg(a: Pt, b: Pt, x: [number, number], y: [number, number]): [Pt, Pt] | null {
  let t0 = 0
  let t1 = 1
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const edges: [number, number][] = [[-dx, a[0] - x[0]], [dx, x[1] - a[0]], [-dy, a[1] - y[0]], [dy, y[1] - a[1]]]
  for (const [p, q] of edges) {
    if (Math.abs(p) < 1e-300) {
      if (q < 0) return null
    } else {
      const r = q / p
      if (p < 0) {
        if (r > t1) return null
        t0 = Math.max(t0, r)
      } else {
        if (r < t0) return null
        t1 = Math.min(t1, r)
      }
    }
  }
  return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]]
}

/** A polyline cut to the box: separate pieces wherever the path leaves it. Never rescales. */
export function clipPolyline(pts: Pt[], x: [number, number], y: [number, number]): Pt[][] {
  const pieces: Pt[][] = []
  let cur: Pt[] = []
  const flush = () => {
    if (cur.length > 1) pieces.push(cur)
    cur = []
  }
  if (pts.length === 1) {
    const q = pts[0]
    return q[0] >= x[0] && q[0] <= x[1] && q[1] >= y[0] && q[1] <= y[1] ? [[q, q]] : []
  }
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i]
    const b = pts[i + 1]
    const c = clipSeg(a, b, x, y)
    if (!c) {
      flush()
      continue
    }
    const last = cur[cur.length - 1]
    if (last && (Math.abs(last[0] - c[0][0]) > 1e-12 || Math.abs(last[1] - c[0][1]) > 1e-12)) flush()
    if (cur.length === 0) cur.push(c[0])
    cur.push(c[1])
    if (c[1][0] !== b[0] || c[1][1] !== b[1]) flush()
  }
  flush()
  return pieces
}

/** Point at fraction `frac` of the arc length of the longest piece, with the unit tangent there; null if the piece is tiny. */
export function headOn(pieces: Pt[][], frac = 0.5, minLen = 0): { at: Pt; dir: Pt } | null {
  let best: Pt[] | null = null
  let bestLen = 0
  for (const pc of pieces) {
    let len = 0
    for (let i = 0; i + 1 < pc.length; i++) len += Math.hypot(pc[i + 1][0] - pc[i][0], pc[i + 1][1] - pc[i][1])
    if (len > bestLen) {
      bestLen = len
      best = pc
    }
  }
  if (!best || bestLen <= minLen || bestLen === 0) return null
  const target = bestLen * frac
  let acc = 0
  for (let i = 0; i + 1 < best.length; i++) {
    const a = best[i]
    const b = best[i + 1]
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (seg > 0 && acc + seg >= target) {
      const s = (target - acc) / seg
      return { at: [a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])], dir: [(b[0] - a[0]) / seg, (b[1] - a[1]) / seg] }
    }
    acc += seg
  }
  return null
}

/** n starting points on a ring: angles 360°·k/n, radius alternating through `radii`. */
export function ringStarts(n: number, radii: number[]): Pt[] {
  return Array.from({ length: n }, (_, k) => {
    const th = (2 * Math.PI * k) / n
    const r = radii[k % radii.length]
    return [r * Math.cos(th), r * Math.sin(th)] as Pt
  })
}

/* ───────────────────────── formatting ───────────────────────── */

/** Fixed decimals with a true minus; scientific for |v| ≥ 1e6 or a tiny nonzero value; "—" if not finite; never "−0.000". */
export function fmtAny(v: number, digits = 3): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return (0).toFixed(digits)
  const a = Math.abs(v)
  if (a >= 1e6 || a < 10 ** -(digits + 1)) return v.toExponential(Math.max(1, digits - 1)).replace('e+', 'e').replace(/-/g, '−')
  const s = v.toFixed(digits)
  return (Number(s) === 0 ? (0).toFixed(digits) : s).replace('-', '−')
}

/** Eigenvalue pair text: "−1.000 and −4.000" or "−1.000 ± 2.000 i". */
export function eigText(e: Eig, digits = 3): string {
  if (e.kind === 'complex') return `${fmtAny(e.re, digits)} ± ${fmtAny(e.im, digits)} i`
  if (e.kind === 'repeated') return `${fmtAny(e.l1, digits)} (repeated)`
  return `${fmtAny(e.l1, digits)} and ${fmtAny(e.l2, digits)}`
}
