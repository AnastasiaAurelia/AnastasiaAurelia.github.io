/**
 * UC06 chapter 10 — Riemann integral and the Fundamental Theorem: pure maths for f10-1 … f10-5, i10-1 (Riemann sum
 * explorer) and i10-2 (FTC explorer). Plain TypeScript so it can be unit-tested against the chapter's numbers.
 */

export type Pt = [number, number]

/* ───────────── i10-1 / f10-1 / f10-3: Riemann sums ───────────── */

export type Fn101 = 'F1' | 'F2' | 'F3'
export type Tag101 = 'left' | 'right' | 'midpoint' | 'random'

export interface Def101 {
  id: Fn101
  label: string
  a: number
  b: number
  f: (x: number) => number
  exact: number
  /** modulus of continuity ω_f(η) on [a, b] */
  omega: (eta: number) => number
  /** minimum and maximum of f over [lo, hi] ⊆ [a, b] */
  minOn: (lo: number, hi: number) => number
  maxOn: (lo: number, hi: number) => number
  yRange: [number, number]
}

export const DEFS101: Def101[] = [
  {
    id: 'F1',
    label: 'f(x) = x² on [0, 2]',
    a: 0,
    b: 2,
    f: (x) => x * x,
    exact: 8 / 3,
    omega: (e) => (e <= 2 ? 4 * e - e * e : 4),
    minOn: (lo) => lo * lo,
    maxOn: (_lo, hi) => hi * hi,
    yRange: [-0.2, 4.3],
  },
  {
    id: 'F2',
    label: 'f(x) = sin x on [0, π]',
    a: 0,
    b: Math.PI,
    f: (x) => Math.sin(x),
    exact: 2,
    omega: (e) => (e <= Math.PI / 2 ? Math.sin(e) : 1),
    minOn: (lo, hi) => Math.min(Math.sin(lo), Math.sin(hi)),
    maxOn: (lo, hi) => (lo <= Math.PI / 2 && hi >= Math.PI / 2 ? 1 : Math.max(Math.sin(lo), Math.sin(hi))),
    yRange: [-0.2, 1.3],
  },
  {
    id: 'F3',
    label: 'f(x) = √x on [0, 1]',
    a: 0,
    b: 1,
    f: (x) => Math.sqrt(Math.max(0, x)),
    exact: 2 / 3,
    omega: (e) => (e <= 1 ? Math.sqrt(e) : 1),
    minOn: (lo) => Math.sqrt(Math.max(0, lo)),
    maxOn: (_lo, hi) => Math.sqrt(Math.max(0, hi)),
    yRange: [-0.2, 1.3],
  },
]

export const def101 = (id: Fn101): Def101 => DEFS101.find((d) => d.id === id) ?? DEFS101[0]

export const N101 = { min: 1, max: 400, default: 4 }
export const DEFAULT101 = { fn: 'F1' as Fn101, n: 4, tag: 'left' as Tag101, seed: 1, bounds: false }

/** Parse the text of the n field: a whole number from 1 to 400, otherwise null. */
export function parseN101(raw: string): number | null {
  const t = raw.trim().replace('−', '-')
  if (t === '' || !/^[+-]?\d+(\.0*)?$/.test(t)) return null
  const v = Number(t)
  return Number.isInteger(v) && v >= N101.min && v <= N101.max ? v : null
}
export const N101_MESSAGE = 'n must be a whole number from 1 to 400'

/** Small seeded generator (mulberry32): the same seed always gives the same tags. */
export function rng(seed: number): () => number {
  let s = (seed >>> 0) || 1
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Tags ξ_k of the uniform partition with n pieces. */
export function tags101(id: Fn101, n: number, tag: Tag101, seed: number): number[] {
  const d = def101(id)
  const h = (d.b - d.a) / n
  const u = rng(seed)
  const out: number[] = []
  for (let k = 1; k <= n; k++) {
    const l = d.a + (k - 1) * h
    const r = k === n ? d.b : d.a + k * h
    out.push(tag === 'left' ? l : tag === 'right' ? r : tag === 'midpoint' ? (l + r) / 2 : l + u() * h)
  }
  return out
}

export interface Riemann101 {
  n: number
  h: number
  norm: number
  xi: number[]
  heights: number[]
  S: number
  exact: number
  error: number
  lower: number
  upper: number
  spread: number
  bound: number
}

/** Riemann sum S = h Σ f(ξ_k) with lower/upper sums, error and the guaranteed bound ω_f(norm)(b − a). */
export function riemann101(id: Fn101, n: number, tag: Tag101, seed: number): Riemann101 {
  const d = def101(id)
  const h = (d.b - d.a) / n
  const xi = tags101(id, n, tag, seed)
  const heights = xi.map((x) => d.f(x))
  let sum = 0
  let lo = 0
  let hi = 0
  for (let k = 1; k <= n; k++) {
    const l = d.a + (k - 1) * h
    const r = k === n ? d.b : d.a + k * h
    sum += heights[k - 1]
    lo += d.minOn(l, r)
    hi += d.maxOn(l, r)
  }
  const S = h * sum
  const lower = h * lo
  const upper = h * hi
  return { n, h, norm: h, xi, heights, S, exact: d.exact, error: S - d.exact, lower, upper, spread: upper - lower, bound: d.omega(h) * (d.b - d.a) }
}

/** Plot window of i10-1: x over [a, b] with a 5 % margin, y from min(0, min f) − 0.2 to max f + 0.3. */
export function window101(id: Fn101): { x: [number, number]; y: [number, number] } {
  const d = def101(id)
  const m = 0.05 * (d.b - d.a)
  let lo = Infinity
  let hi = -Infinity
  for (let i = 0; i <= 400; i++) {
    const v = d.f(d.a + ((d.b - d.a) * i) / 400)
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  return { x: [d.a - m, d.b + m], y: [Math.min(0, lo) - 0.2, hi + 0.3] }
}

/** f10-1: the three tag rules for x² on [0, 2] with four pieces. */
export const F101 = {
  n: 4,
  panels: [
    { tag: 'left' as const, title: '(a) left: S = 1.75', tags: [0, 0.5, 1, 1.5], heights: [0, 0.25, 1, 2.25], S: 1.75 },
    { tag: 'right' as const, title: '(b) right: S = 3.75', tags: [0.5, 1, 1.5, 2], heights: [0.25, 1, 2.25, 4], S: 3.75 },
    { tag: 'midpoint' as const, title: '(c) midpoint: S = 2.625', tags: [0.25, 0.75, 1.25, 1.75], heights: [0.0625, 0.5625, 1.5625, 3.0625], S: 2.625 },
  ],
}

/** f10-3: coarse right-tag sum on {0, 1, 2} against a midpoint refinement on {0, 0.5, …, 2}. */
export function f103() {
  const f = (x: number) => x * x
  const coarseTags = [1, 2]
  const coarse = coarseTags.map((t) => f(t))
  const fineTags = [0.25, 0.75, 1.25, 1.75]
  const fine = fineTags.map((t) => f(t))
  const S = coarse.reduce((s, v) => s + v * 1, 0)
  const Sp = fine.reduce((s, v) => s + v * 0.5, 0)
  const blocks = [0, 1].map((b) => {
    const area = 0.5 * (fine[2 * b] + fine[2 * b + 1])
    return { coarse: coarse[b], fineArea: area, diff: Math.abs(coarse[b] - area) }
  })
  const omega1 = def101('F1').omega(1)
  return { coarseTags, coarse, fineTags, fine, S, Sp, blocks, total: Math.abs(S - Sp), omega1, bound: omega1 * 2 }
}

/* ───────────── f10-2: modulus of continuity ───────────── */

export const omegaSqrt = (e: number): number => (e <= 1 ? Math.sqrt(e) : 1)
export const omegaSquare = (e: number): number => (e <= 2 ? 4 * e - e * e : 4)
export const omegaAffine = (e: number): number => 2 * Math.min(e, 2)

export const F102 = {
  eta: 0.25,
  windowA: { lo: 0, hi: 0.25, rise: Math.sqrt(0.25) - 0 },
  windowB: { lo: 0.5, hi: 0.75, rise: Math.sqrt(0.75) - Math.sqrt(0.5) },
}

/* ───────────── f10-4 / i10-2: accumulation function ───────────── */

export const g104 = (x: number): number => 2 * x - (x * x) / 2
export const f104 = (t: number): number => 2 - t

export type Fn102 = 'P1' | 'P2' | 'P3'

/** Composite Simpson's rule for ∫_a^b f with `n` (even) subintervals. */
export function simpson(f: (x: number) => number, a: number, b: number, n = 2000): number {
  if (b === a) return 0
  const m = n % 2 === 0 ? n : n + 1
  const h = (b - a) / m
  let s = f(a) + f(b)
  for (let i = 1; i < m; i++) s += f(a + i * h) * (i % 2 === 0 ? 2 : 4)
  return (s * h) / 3
}

export interface Def102 {
  id: Fn102
  label: string
  a: number
  b: number
  f: (t: number) => number
  G: (x: number) => number
  omega: ((eta: number) => number) | null
  gRange: [number, number]
}

export const DEFS102: Def102[] = [
  { id: 'P1', label: 'f(t) = 2 − t on [0, 4]', a: 0, b: 4, f: (t) => 2 - t, G: g104, omega: (e) => Math.min(e, 4), gRange: [-0.2, 2.2] },
  {
    id: 'P2',
    label: 'f(t) = sin t on [0, 2π]',
    a: 0,
    b: 2 * Math.PI,
    f: Math.sin,
    G: (x) => 1 - Math.cos(x),
    omega: (e) => (e <= Math.PI ? 2 * Math.sin(e / 2) : 2),
    gRange: [-0.2, 2.2],
  },
  { id: 'P3', label: 'f(t) = cos(t²) on [0, 3]', a: 0, b: 3, f: (t) => Math.cos(t * t), G: (x) => simpson((t) => Math.cos(t * t), 0, x, 2000), omega: null, gRange: [-0.1, 1.1] },
]

export const def102 = (id: Fn102): Def102 => DEFS102.find((d) => d.id === id) ?? DEFS102[0]
export const DEFAULT102 = { fn: 'P1' as Fn102, x: 1, h: 0.5 }

export interface Quotient102 {
  backward: boolean
  tooLarge: boolean
  /** the other end of the strip: x + h, or x − h when backward */
  other: number
  Gx: number
  Gother: number
  Q: number
  fx: number
  gap: number
  bound: number | null
}

/** Forward quotient (G(x+h) − G(x))/h, or the backward one (G(x) − G(x−h))/h when x + h > b. */
export function quotient102(id: Fn102, x: number, h: number): Quotient102 {
  const d = def102(id)
  const eps = 1e-12
  const backward = x + h > d.b + eps
  const other = backward ? x - h : x + h
  const tooLarge = backward && other < d.a - eps
  const Gx = d.G(x)
  const Gother = tooLarge ? Number.NaN : d.G(other)
  const Q = tooLarge ? Number.NaN : backward ? (Gx - Gother) / h : (Gother - Gx) / h
  const fx = d.f(x)
  return { backward, tooLarge, other, Gx, Gother, Q, fx, gap: Math.abs(Q - fx), bound: d.omega ? d.omega(h) : null }
}

/** y-range of the top panel of i10-2: min f − 0.3 … max f + 0.3. */
export function topRange102(id: Fn102): [number, number] {
  const d = def102(id)
  let lo = Infinity
  let hi = -Infinity
  for (let i = 0; i <= 600; i++) {
    const v = d.f(d.a + ((d.b - d.a) * i) / 600)
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  return [lo - 0.3, hi + 0.3]
}

/* ───────────── f10-5: Riemann–Lebesgue ───────────── */

/** Fourier coefficient b_n = (1/π)∫ x² cos(nx) dx = 4(−1)^n/n². */
export const bn105 = (n: number): number => (4 * (n % 2 === 0 ? 1 : -1)) / (n * n)
export const lemmaBound105 = (n: number): number => (2 * Math.PI) / n
export const ROWS105 = [1, 2, 4, 12].map((n) => ({ n, b: bn105(n), bound: lemmaBound105(n) }))

/** Numerical check of b_n by Simpson's rule. */
export const bn105Numeric = (n: number): number => simpson((x) => x * x * Math.cos(n * x), -Math.PI, Math.PI, 4000) / Math.PI

/** Polygons between the graph of f and the x-axis on [a, b], split at zero crossings (sign +1 above the axis, −1 below). */
export function areaPolys(f: (x: number) => number, a: number, b: number, N = 400): { sign: 1 | -1; pts: Pt[] }[] {
  const out: { sign: 1 | -1; pts: Pt[] }[] = []
  let cur: Pt[] = []
  let sign: 1 | -1 = 1
  let prev: Pt | null = null
  for (let i = 0; i <= N; i++) {
    const x = i === N ? b : a + ((b - a) * i) / N
    const y = f(x)
    const s: 1 | -1 = y >= 0 ? 1 : -1
    if (prev === null) {
      sign = s
      cur = [[x, 0], [x, y]]
    } else if (s !== sign) {
      const t = prev[1] / (prev[1] - y)
      const xc = prev[0] + t * (x - prev[0])
      cur.push([xc, 0])
      out.push({ sign, pts: cur })
      sign = s
      cur = [[xc, 0], [x, y]]
    } else {
      cur.push([x, y])
    }
    prev = [x, y]
  }
  if (prev) {
    cur.push([prev[0], 0])
    out.push({ sign, pts: cur })
  }
  return out
}

/** Lobes of y = x² cos(nx) on [−π, π]: polygons between the curve and the x-axis, split at the zero crossings. */
export const lobes105 = (n: number, N = 4000): { sign: 1 | -1; pts: Pt[] }[] => areaPolys((x) => x * x * Math.cos(n * x), -Math.PI, Math.PI, N)
