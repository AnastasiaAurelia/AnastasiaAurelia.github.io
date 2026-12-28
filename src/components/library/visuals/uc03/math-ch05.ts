/**
 * UC03 chapter 5 — pure mathematics for f5-1 … f5-4, i5-1 and i5-2 (distances and maximum likelihood).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { normCdf, normPdf } from '../uc02/math-ch10'
import { logFact } from '../uc02/math-ch08'

export { normCdf, normPdf }

/* ───────────── f5-1 ───────────── */

export const F51_P = [0.5, 0.3, 0.2] as const
export const F51_Q = [0.2, 0.5, 0.3] as const
/** TV between N(0, 1) and N(1, 1): 2Φ(1/2) − 1. */
export const F51_TV = 2 * normCdf(0.5) - 1

/* ───────────── i5-1: TV and KL for three families ───────────── */

export type Family = 'bernoulli' | 'poisson' | 'gaussian'
export const FAMILY_NAMES: Record<Family, string> = { bernoulli: 'Bernoulli', poisson: 'Poisson', gaussian: 'Gaussian' }

export interface Params {
  a: number
  b: number
  l1: number
  l2: number
  m1: number
  s1: number
  m2: number
  s2: number
}
export const I51_DEFAULT: Params = { a: 0.5, b: 0.9, l1: 2, l2: 4, m1: 0, s1: 1, m2: 1, s2: 1 }
export const I51_PRESET_UNEQUAL = { m1: 0, s1: 1, m2: 0, s2: 2 } as const
/** Divergences above this are displayed as "> 99.9999". */
export const KL_DISPLAY_CAP = 99.9999

export interface Distances {
  tv: number
  klPQ: number
  klQP: number
  pinskerPQ: number
  pinskerQP: number
  identical: boolean
}

const xlogxy = (x: number, y: number) => (x === 0 ? 0 : x * Math.log(x / y))

/** KL(Ber(a), Ber(b)) in nats. */
export const klBernoulli = (a: number, b: number) => xlogxy(a, b) + xlogxy(1 - a, 1 - b)
/** KL(Poi(l1), Poi(l2)) = l1 ln(l1/l2) + l2 − l1. */
export const klPoisson = (l1: number, l2: number) => l1 * Math.log(l1 / l2) + l2 - l1
/** KL(N(m1, s1²), N(m2, s2²)). */
export const klGaussian = (m1: number, s1: number, m2: number, s2: number) => Math.log(s2 / s1) + (s1 * s1 + (m1 - m2) ** 2) / (2 * s2 * s2) - 0.5

export const poissonPmf = (l: number, k: number) => Math.exp(-l + k * Math.log(l) - logFact(k))
/** Upper limit K of the Poisson TV sum: ceil(max + 12 sqrt(max) + 20). */
export const poissonK = (l1: number, l2: number) => {
  const m = Math.max(l1, l2)
  return Math.ceil(m + 12 * Math.sqrt(m) + 20)
}
export function tvPoisson(l1: number, l2: number): number {
  const K = poissonK(l1, l2)
  let s = 0
  for (let k = 0; k <= K; k++) s += Math.abs(poissonPmf(l1, k) - poissonPmf(l2, k))
  return s / 2
}

/** Real crossing points of two Gaussian densities, ascending (empty when identical). */
export function gaussianCrossings(m1: number, s1: number, m2: number, s2: number): number[] {
  const a = 1 / (2 * s2 * s2) - 1 / (2 * s1 * s1)
  const b = m1 / (s1 * s1) - m2 / (s2 * s2)
  const c = (m2 * m2) / (2 * s2 * s2) - (m1 * m1) / (2 * s1 * s1) + Math.log(s2 / s1)
  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) < 1e-12) return []
    return [-c / b]
  }
  const disc = b * b - 4 * a * c
  if (disc < 0) return []
  const r = Math.sqrt(disc)
  const x1 = (-b - r) / (2 * a)
  const x2 = (-b + r) / (2 * a)
  return disc === 0 ? [x1] : [Math.min(x1, x2), Math.max(x1, x2)]
}

/**
 * The set A* = {f1 > f2} of two Gaussians as disjoint intervals (±Infinity at the unbounded ends).
 * Equal variances: a half line cut at the midpoint; unequal: outside or between the two crossings.
 */
export function gaussianAStar(m1: number, s1: number, m2: number, s2: number): [number, number][] {
  const same = Math.abs(s1 - s2) < 1e-12
  if (same) {
    if (Math.abs(m1 - m2) < 1e-12) return []
    const mid = (m1 + m2) / 2
    return m1 < m2 ? [[-Infinity, mid]] : [[mid, Infinity]]
  }
  const xs = gaussianCrossings(m1, s1, m2, s2)
  if (xs.length < 2) return []
  const a = 1 / (2 * s2 * s2) - 1 / (2 * s1 * s1)
  // f1 > f2 ⇔ Q(x) = (x − m2)²/(2 s2²) − (x − m1)²/(2 s1²) + ln(s2/s1) > 0: outside the roots when a > 0, between them when a < 0.
  return a > 0
    ? [
        [-Infinity, xs[0]],
        [xs[1], Infinity],
      ]
    : [[xs[0], xs[1]]]
}

/**
 * TV of two Gaussians. Equal variances: the closed form 2Φ(|Δ|/(2s)) − 1. Otherwise P(A*) − Q(A*) with A* the
 * exact set {f1 > f2} (the integral of (f1 − f2) over A*, which equals half the integral of |f1 − f2|).
 */
export function tvGaussian(m1: number, s1: number, m2: number, s2: number): number {
  if (Math.abs(s1 - s2) < 1e-12) return 2 * normCdf(Math.abs(m1 - m2) / (2 * s1)) - 1
  let tv = 0
  for (const [lo, hi] of gaussianAStar(m1, s1, m2, s2)) {
    const p = normCdf((hi - m1) / s1) - normCdf((lo - m1) / s1)
    const q = normCdf((hi - m2) / s2) - normCdf((lo - m2) / s2)
    tv += p - q
  }
  return Math.max(0, tv)
}

const mkDist = (tv: number, klPQ: number, klQP: number, identical: boolean): Distances => {
  const z = identical
  return {
    tv: z ? 0 : tv,
    klPQ: z ? 0 : Math.max(0, klPQ),
    klQP: z ? 0 : Math.max(0, klQP),
    pinskerPQ: z ? 0 : Math.sqrt(Math.max(0, klPQ) / 2),
    pinskerQP: z ? 0 : Math.sqrt(Math.max(0, klQP) / 2),
    identical,
  }
}

export function distances(family: Family, p: Params): Distances {
  switch (family) {
    case 'bernoulli':
      return mkDist(Math.abs(p.a - p.b), klBernoulli(p.a, p.b), klBernoulli(p.b, p.a), p.a === p.b)
    case 'poisson':
      return mkDist(tvPoisson(p.l1, p.l2), klPoisson(p.l1, p.l2), klPoisson(p.l2, p.l1), p.l1 === p.l2)
    case 'gaussian':
      return mkDist(tvGaussian(p.m1, p.s1, p.m2, p.s2), klGaussian(p.m1, p.s1, p.m2, p.s2), klGaussian(p.m2, p.s2, p.m1, p.s1), p.m1 === p.m2 && p.s1 === p.s2)
  }
}

/** Plot range for Poisson bars: k = 0 … max(12, ceil(max + 4 sqrt(max))). */
export const poissonPlotK = (l1: number, l2: number) => {
  const m = Math.max(l1, l2)
  return Math.max(12, Math.ceil(m + 4 * Math.sqrt(m)))
}

/** The Poisson set A* = {k : p1(k) > p2(k)} within 0 … plotK, with its description. */
export function poissonAStar(l1: number, l2: number): { ks: number[]; text: string } {
  if (l1 === l2) return { ks: [], text: 'empty' }
  const K = poissonK(l1, l2)
  const ks: number[] = []
  for (let k = 0; k <= K; k++) if (poissonPmf(l1, k) > poissonPmf(l2, k) * (1 + 1e-12)) ks.push(k)
  if (ks.length === 0) return { ks, text: 'empty' }
  if (l1 > l2) return { ks, text: `k ≥ ${ks[0]}` }
  return { ks, text: ks.length <= 8 ? `{${ks.join(', ')}}` : `k ≤ ${ks[ks.length - 1]}` }
}

export function bernoulliAStar(a: number, b: number): { ks: number[]; text: string } {
  if (a === b) return { ks: [], text: 'empty' }
  return a > b ? { ks: [1], text: '{1}' } : { ks: [0], text: '{0}' }
}

/** "(−∞, 0.500)" style text; endpoints to 3 decimals, true minus sign. */
export function intervalsText(sets: [number, number][]): string {
  if (sets.length === 0) return 'empty'
  const f = (v: number) => v.toFixed(3).replace('-', '−')
  return sets.map(([lo, hi]) => `${lo === -Infinity ? '(−∞' : `(${f(lo)}`}, ${hi === Infinity ? '∞)' : `${f(hi)})`}`).join(' ∪ ')
}

/** Divergence text: 4 decimals, "> 99.9999" above the cap, never NaN. */
export function fmtKl(v: number): string {
  if (!Number.isFinite(v)) return '> 99.9999'
  if (v > KL_DISPLAY_CAP) return '> 99.9999'
  return Math.abs(v) < 5e-5 ? '0.0000' : v.toFixed(4)
}

/* ───────────── f5-2: estimated divergence curves ───────────── */

export const F52_TRUE = 3
export const F52_SAMPLES = [
  { n: 10, xbar: 2.6 },
  { n: 100, xbar: 3.15 },
  { n: 1000, xbar: 2.98 },
] as const
export const klTrue = (lam: number) => F52_TRUE * Math.log(F52_TRUE / lam) + lam - F52_TRUE
export const klHat = (lam: number, xbar: number) => lam - F52_TRUE + xbar * Math.log(F52_TRUE / lam)

/* ───────────── i5-2: Gaussian likelihood ───────────── */

export const I52_DEFAULT = { data: [0.6, 1.9, 2.4, 3.3, 4.3], theta: 1 } as const
export const I52_RANGE: [number, number] = [-2, 7]
export const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length
export const heights = (xs: readonly number[], theta: number) => xs.map((x) => normPdf(x - theta))
/** l(θ) = −(n/2) ln(2π) − ½ Σ (x_i − θ)². */
export const logLik = (xs: readonly number[], theta: number) => -(xs.length / 2) * Math.log(2 * Math.PI) - 0.5 * xs.reduce((s, x) => s + (x - theta) ** 2, 0)
export const LOG_FLOOR = -690

/** L as scientific text with 3 significant figures; "< 1e-300" below the floor. */
export function fmtLik(l: number): string {
  if (!Number.isFinite(l) || l < LOG_FLOOR) return '< 1e-300'
  return Math.exp(l).toExponential(2)
}

/** Ratio L(xbar)/L(θ) = exp(l(xbar) − l(θ)): 1 decimal, scientific above 1e6, "> 1e300" beyond. */
export function fmtRatio(lMax: number, l: number): string {
  const d = lMax - l
  if (!Number.isFinite(d) || d > 690 || l < LOG_FLOOR) return '> 1e300'
  const r = Math.exp(d)
  return r > 1e6 ? r.toExponential(2) : r.toFixed(1)
}

/** Snap a dragged observation to 0.1 within [−2, 7]. */
export const snapData = (v: number) => Math.min(I52_RANGE[1], Math.max(I52_RANGE[0], Math.round(v * 10) / 10 + 0))

/* ───────────── f5-3: concave and non-concave examples ───────────── */

/** Coefficients (ascending powers) of ∏ (θ − r). */
export function polyFromRoots(roots: readonly number[]): number[] {
  let c = [1]
  for (const r of roots) {
    const next = new Array<number>(c.length + 1).fill(0)
    c.forEach((v, i) => {
      next[i + 1] += v
      next[i] -= r * v
    })
    c = next
  }
  return c
}
export const evalPoly = (c: readonly number[], x: number) => c.reduceRight((s, v) => s * x + v, 0)
export const derivPoly = (c: readonly number[]) => c.slice(1).map((v, i) => v * (i + 1))

export const F53_ROOTS = [0.4, 1.1, 1.9, 2.6, 3.4, 4.0] as const
const F53_C = polyFromRoots(F53_ROOTS)
const F53_D = derivPoly(F53_C)
export const f53Poly = (x: number) => evalPoly(F53_C, x)

/** Critical points of the degree-6 polynomial of panel 6: bisection on its derivative's sign changes. */
export function f53Critical(): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = []
  const steps = 4000
  const lo0: number = F53_ROOTS[0]
  const hi0: number = F53_ROOTS[5]
  let prev = lo0
  let fPrev = evalPoly(F53_D, prev)
  for (let i = 1; i <= steps; i++) {
    const x = lo0 + ((hi0 - lo0) * i) / steps
    const f = evalPoly(F53_D, x)
    if (fPrev === 0 || fPrev * f < 0) {
      let a = prev
      let b = x
      for (let j = 0; j < 80; j++) {
        const m = (a + b) / 2
        if (evalPoly(F53_D, a) * evalPoly(F53_D, m) <= 0) b = m
        else a = m
      }
      const r = (a + b) / 2
      out.push({ x: r, y: f53Poly(r) })
    }
    prev = x
    fPrev = f
  }
  return out
}

export interface F53Panel {
  key: string
  title: string
  f: (x: number) => number
  x: [number, number]
  y: [number, number]
  second: string
  note?: string
  crit?: { x: number; y: number }[]
}
export const F53_PANELS: F53Panel[] = [
  { key: 'p1', title: 'h(θ) = −θ²', f: (t) => -t * t, x: [-2, 2], y: [-4, 0.5], second: 'h″ = −2', crit: [{ x: 0, y: 0 }] },
  { key: 'p2', title: 'h(θ) = √θ', f: Math.sqrt, x: [0.001, 4], y: [0, 2.2], second: 'h″ = −1/(4 θ^(3/2))', note: 'no maximum on (0, ∞)' },
  { key: 'p3', title: 'h(θ) = log θ', f: Math.log, x: [0.1, 4], y: [-2.4, 1.6], second: 'h″ = −1/θ²', note: 'no maximum on (0, ∞)' },
  { key: 'p4', title: 'h(θ) = sin θ', f: Math.sin, x: [0, Math.PI], y: [0, 1.1], second: 'h″ = −sin θ', crit: [{ x: Math.PI / 2, y: 1 }] },
  { key: 'p5', title: 'h(θ) = 2θ − 3', f: (t) => 2 * t - 3, x: [0, 3], y: [-3.2, 3.2], second: 'h″ = 0', note: 'concave and convex' },
  { key: 'p6', title: 'degree-6 polynomial', f: f53Poly, x: [0.4, 4], y: [-3, 1.5], second: 'not concave' },
]

/* ───────────── f5-4 ───────────── */

export const F54_DATA = [0.8, 2.3, 1.7, 3.1, 0.4] as const
export const F54_MAX = 3.1
/** Uniform likelihood θ^(−n) 1(θ ≥ max). */
export const uniformLik = (theta: number, n = 5, max = F54_MAX) => (theta < max ? 0 : theta ** -n)
export const bernoulliLogLik = (p: number) => 7 * Math.log(p) + 3 * Math.log(1 - p)
/** Slope of the Bernoulli log-likelihood: 7/p − 3/(1 − p). */
export const bernoulliSlope = (p: number) => 7 / p - 3 / (1 - p)
