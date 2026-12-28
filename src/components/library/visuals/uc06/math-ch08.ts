/**
 * UC06 chapter 8 — extreme values, IVT, uniform continuity: pure maths for f8-1 … f8-4, i8-1 (bisection stepper)
 * and i8-2 (largest δ at a point). Unit-tested against the chapter's reference numbers.
 */
import { sig, type Pt } from './math-ch07'

/* ───────────── f8-1 ───────────── */

export const f81 = (x: number): number => x ** 3 - 3 * x
/** x_n = −1 + (−1)ⁿ·0.6/n. */
export const xn81 = (n: number): number => -1 + ((n % 2 === 0 ? 1 : -1) * 0.6) / n
export const F81 = { a: -2, b: 1.5, L: 2, d: -1, N: 8 }

/* ───────────── f8-2 ───────────── */

/** (b) f(x) = 1/x − 1/(1 − x) on (0, 1). */
export const f82b = (x: number): number => 1 / x - 1 / (1 - x)
/** (c) f(x) = x/(1 + |x|). */
export const f82c = (x: number): number => x / (1 + Math.abs(x))
/** (d) f(x) = x on [0, 1/2), x + 1 on [1/2, 1]. */
export const f82d = (x: number): number => (x < 0.5 ? x : x + 1)

/* ───────────── bisection (f8-3, i8-1) ───────────── */

export type Fn81 = 'A' | 'B' | 'C' | 'D' | 'E'

export interface BisectFn {
  id: Fn81
  label: string
  a: number
  b: number
  f: (x: number) => number
  y: [number, number]
  /** Reference limit (root, or the jump for E). */
  root: number
}

export const BISECT_FNS: BisectFn[] = [
  { id: 'A', label: 'f(x) = x³ − x − 1 on [1, 2]', a: 1, b: 2, f: (x) => x ** 3 - x - 1, y: [-1.5, 5.5], root: 1.3247179572 },
  { id: 'B', label: 'f(x) = x² − 3 on [1, 2]', a: 1, b: 2, f: (x) => x * x - 3, y: [-2.5, 1.5], root: 1.7320508076 },
  { id: 'C', label: 'f(x) = cos x − x on [0, 1]', a: 0, b: 1, f: (x) => Math.cos(x) - x, y: [-0.6, 1.1], root: 0.7390851332 },
  { id: 'D', label: 'f(x) = x⁵ − 3x + 1 on [1, 2]', a: 1, b: 2, f: (x) => x ** 5 - 3 * x + 1, y: [-3, 28], root: 1.2146480427 },
  { id: 'E', label: 'discontinuous step: −1 for x < 1.3, 1 for x ≥ 1.3, on [1, 2]', a: 1, b: 2, f: (x) => (x < 1.3 ? -1 : 1), y: [-1.5, 1.5], root: 1.3 },
]

export const bisectFn = (id: Fn81): BisectFn => BISECT_FNS.find((d) => d.id === id)!

export interface Step81 {
  n: number
  a: number
  b: number
  fa: number
  fb: number
  m: number
  fm: number
  exactZero: boolean
}

export const MAX_STEP81 = 41

/** States n = 1 … 41 of the bisection rule; if f(a) > 0 > f(b) the rule is applied to −f. */
export function bisect81(id: Fn81, upTo = MAX_STEP81): Step81[] {
  const d = bisectFn(id)
  const sgn = d.f(d.a) > 0 ? -1 : 1
  const out: Step81[] = []
  let a = d.a
  let b = d.b
  for (let n = 1; n <= upTo; n++) {
    const m = (a + b) / 2
    const fm = d.f(m)
    out.push({ n, a, b, fa: d.f(a), fb: d.f(b), m, fm, exactZero: fm === 0 })
    if (sgn * fm >= 0) b = m
    else a = m
  }
  return out
}

export const flipped81 = (id: Fn81): boolean => {
  const d = bisectFn(id)
  return d.f(d.a) > 0
}

/** Width of the n-th interval: (b − a)/2^(n−1). */
export const width81 = (id: Fn81, n: number): number => {
  const d = bisectFn(id)
  return (d.b - d.a) / 2 ** (n - 1)
}

/** x-window of the i7/i8 graph: 5 % margins, or [a_n − w, b_n + w] with w = b_n − a_n when zoomed. */
export function window81(id: Fn81, s: Step81, zoom: boolean): [number, number] {
  const d = bisectFn(id)
  if (zoom) {
    const w = s.b - s.a
    return [s.a - w, s.b + w]
  }
  const m = 0.05 * (d.b - d.a)
  return [d.a - m, d.b + m]
}

/** The limit of the nested intervals for a continuous menu item, found by 200 steps of the same rule (double precision). */
export function limit81(id: Fn81): number {
  const d = bisectFn(id)
  const sgn = d.f(d.a) > 0 ? -1 : 1
  let a = d.a
  let b = d.b
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2
    if (m <= a || m >= b) break
    if (sgn * d.f(m) >= 0) b = m
    else a = m
  }
  return (a + b) / 2
}

export const sig12 = (v: number): string => sig(v, 12)

/* ───────────── i8-2 ───────────── */

export type Fn82 = 'A' | 'B' | 'C' | 'D'

export interface Def82 {
  id: Fn82
  label: string
  f: (x: number) => number
  cRange: [number, number]
  cStep: number
  cDefault: number
  x: [number, number]
  y: [number, number]
  /** Domain of the function (closed/open end points) within the plot window. */
  dom: [number, number]
  curveFrom: number
  curveTo: number
}

export const DEFS82: Def82[] = [
  { id: 'A', label: 'f(x) = 1/x on (0, 1)', f: (x) => 1 / x, cRange: [0.01, 0.99], cStep: 0.001, cDefault: 0.5, x: [0, 1], y: [0, 30], dom: [0, 1], curveFrom: 0.034, curveTo: 0.999 },
  { id: 'B', label: 'f(x) = x² on [0, 1]', f: (x) => x * x, cRange: [0, 1], cStep: 0.001, cDefault: 0.5, x: [0, 1], y: [0, 1.1], dom: [0, 1], curveFrom: 0, curveTo: 1 },
  { id: 'C', label: 'f(x) = x² on [0, ∞)', f: (x) => x * x, cRange: [0, 20], cStep: 0.01, cDefault: 10, x: [0, 21], y: [0, 450], dom: [0, 21], curveFrom: 0, curveTo: 21 },
  { id: 'D', label: 'f(x) = √x on [0, 1]', f: (x) => Math.sqrt(x), cRange: [0, 1], cStep: 0.001, cDefault: 0.5, x: [0, 1], y: [0, 1.1], dom: [0, 1], curveFrom: 0, curveTo: 1 },
]
export const def82 = (id: Fn82): Def82 => DEFS82.find((d) => d.id === id)!
export const DEFAULT82 = { id: 'A' as Fn82, eps: 0.1 }

export interface DeltaMax82 {
  /** Largest admissible δ, or null when every δ works. */
  delta: number | null
  /** Nearest bad point (|f(x) − f(c)| = ε there), or null. */
  bad: number | null
  side: 'left' | 'right' | null
}

/** Exact δ_max(c) for ε (see the spec's candidate formulas; square roots only where their arguments are ≥ 0). */
export function deltaMax82(id: Fn82, eps: number, c: number): DeltaMax82 {
  const cand: { d: number; side: 'left' | 'right' }[] = []
  switch (id) {
    case 'A':
      cand.push({ d: (eps * c * c) / (1 + eps * c), side: 'left' })
      break
    case 'B':
      if (c * c + eps <= 1) cand.push({ d: Math.sqrt(c * c + eps) - c, side: 'right' })
      if (c * c >= eps) cand.push({ d: c - Math.sqrt(c * c - eps), side: 'left' })
      break
    case 'C':
      cand.push({ d: Math.sqrt(c * c + eps) - c, side: 'right' })
      if (c * c >= eps) cand.push({ d: c - Math.sqrt(c * c - eps), side: 'left' })
      break
    default:
      if ((Math.sqrt(c) + eps) ** 2 <= 1) cand.push({ d: 2 * eps * Math.sqrt(c) + eps * eps, side: 'right' })
      if (Math.sqrt(c) >= eps) cand.push({ d: 2 * eps * Math.sqrt(c) - eps * eps, side: 'left' })
  }
  if (cand.length === 0) return { delta: null, bad: null, side: null }
  const best = cand.reduce((p, q) => (q.d < p.d ? q : p))
  return { delta: best.d, bad: best.side === 'left' ? c - best.d : c + best.d, side: best.side }
}

/** Infimum of δ_max over the domain (exact). */
export function inf82(id: Fn82, eps: number): number {
  switch (id) {
    case 'A':
    case 'C':
      return 0
    case 'B':
      return 1 - Math.sqrt(1 - eps)
    default:
      return eps * eps
  }
}

/** The lecture's δ for 1/x: min{c/2, c²ε/2}. */
export const lectureDelta82 = (eps: number, c: number): number => Math.min(c / 2, (c * c * eps) / 2)

/** δ_max(c) over the slider range (NaN where every δ works), for the inset. */
export function deltaCurve82(id: Fn82, eps: number, n = 300): Pt[] {
  const d = def82(id)
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const c = d.cRange[0] + ((d.cRange[1] - d.cRange[0]) * i) / n
    const r = deltaMax82(id, eps, c)
    out.push([c, r.delta ?? Number.NaN])
  }
  return out
}

/* ───────────── f8-4 ───────────── */

export const F84 = {
  cone1: { x0: 1, y0: Math.cos(1) },
  cone2: { x0: -2, y0: Math.cos(-2) },
  /** Secants of x^(1/3) from the origin: [h, change h^(1/3), slope h^(−2/3)]. */
  rows: [1, 1 / 8, 1 / 64].map((h) => [h, Math.cbrt(h), h ** (-2 / 3)] as [number, number, number]),
}
