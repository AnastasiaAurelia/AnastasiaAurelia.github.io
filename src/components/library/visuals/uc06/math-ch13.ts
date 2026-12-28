/**
 * UC06 chapter 13 — proof review: pure maths for i13-1 (uniform-continuity game), f13-1 (compact image), f13-2
 * (glued function), i13-2 (Taylor bound for e^x), f13-3 (x log x improper integral) and f13-4 (translates).
 * Plain TypeScript so it can be unit-tested against the chapter's Python verification.
 */

export type Pt = [number, number]

/* ───────────── i13-1: the uniform continuity game ───────────── */

export type Fn131 = 'sq' | 'rat'

/** Lipschitz constant of 1/(1 + x²): max |f′| = 3√3/8 at x = ±1/√3. */
export const K131 = (3 * Math.sqrt(3)) / 8
export const SAMPLES131 = 4001
export const BORDER131 = 1e-12
export const DEFAULT131 = { fn: 'sq' as Fn131, eps: 0.5, delta: 0.1, c: 1 }
export const RANGE131 = { eps: [0.01, 2] as [number, number], delta: [0.01, 2] as [number, number], c: [-20, 20] as [number, number] }

export const f131 = (fn: Fn131, x: number): number => (fn === 'sq' ? x * x : 1 / (1 + x * x))
export const label131 = (fn: Fn131): string => (fn === 'sq' ? 'x²' : '1/(1 + x²)')

export interface Worst131 {
  W: number
  xStar: number
  exact: boolean
}

/** Worst gap sup |f(x) − f(c)| over |x − c| < δ: exact for x², the maximum over 4001 samples for 1/(1 + x²). */
export function worst131(fn: Fn131, c: number, delta: number): Worst131 {
  if (fn === 'sq') {
    const s = c < 0 ? -1 : 1
    return { W: 2 * Math.abs(c) * delta + delta * delta, xStar: c + s * delta, exact: true }
  }
  const fc = f131('rat', c)
  let W = -1
  let xStar = c
  for (let i = 0; i < SAMPLES131; i++) {
    const x = c - delta + (2 * delta * i) / (SAMPLES131 - 1)
    const g = Math.abs(f131('rat', x) - fc)
    if (g > W) {
      W = g
      xStar = x
    }
  }
  return { W, xStar, exact: false }
}

/** x²: δ fails at c exactly when |c| > c* = (ε − δ²)/(2δ); null when δ² ≥ ε (fails already at c = 0). */
export function cStar131(eps: number, delta: number): number | null {
  return eps > delta * delta ? (eps - delta * delta) / (2 * delta) : null
}

/** 1/(1 + x²): the guaranteed radius ε/K that works at every c. */
export const deltaG131 = (eps: number): number => eps / K131

export type Status131 = 'works' | 'bad' | 'border'

export function status131(W: number, eps: number): Status131 {
  if (Math.abs(W - eps) < BORDER131) return 'border'
  return W < eps ? 'works' : 'bad'
}

/** y-window of the graph of f over the x-window, with 10 % padding (independent of ε and δ). */
export function yWindow131(fn: Fn131, x0: number, x1: number): [number, number] {
  let lo = Infinity
  let hi = -Infinity
  for (let i = 0; i <= 200; i++) {
    const v = f131(fn, x0 + ((x1 - x0) * i) / 200)
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  const pad = 0.1 * (hi - lo || 1)
  return [lo - pad, hi + pad]
}

/** The graph over the strip (c − δ, c + δ) cut into maximal runs that stay inside / leave the band f(c) ± ε. */
export function stripRuns131(fn: Fn131, c: number, delta: number, eps: number, n = 240): { inside: boolean; pts: Pt[] }[] {
  const fc = f131(fn, c)
  const runs: { inside: boolean; pts: Pt[] }[] = []
  for (let i = 0; i <= n; i++) {
    const x = c - delta + (2 * delta * i) / n
    const y = f131(fn, x)
    const inside = Math.abs(y - fc) < eps
    const last = runs[runs.length - 1]
    if (last && last.inside === inside) last.pts.push([x, y])
    else {
      const p: Pt = [x, y]
      runs.push({ inside, pts: last ? [last.pts[last.pts.length - 1], p] : [p] })
    }
  }
  return runs
}

/* ───────────── f13-1: compactness of the image ───────────── */

export const f131c = (x: number): number => x * x + x
export const xn132 = (n: number): number => (n % 2 === 0 ? 1 : -1) * (1 + 1 / n)
export const yn132 = (n: number): number => f131c(xn132(n))
export const IMAGE132: Pt = [-0.25, 6]

/* ───────────── f13-2: the glued function ───────────── */

export const g132 = (x: number): number => (x < 0 ? x * x + 1 : Math.sqrt(x * x + 1))
export const dg132 = (x: number): number => (x < 0 ? 2 * x : x / Math.sqrt(x * x + 1))

export function sample132(f: (x: number) => number, a: number, b: number, n = 400): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const x = a + ((b - a) * i) / (n - 1)
    return [x, f(x)] as Pt
  })
}

/* ───────────── i13-2: Taylor bound for e^x ───────────── */

export const DEFAULT132 = { R: 2, n: 5 }
export const FLOOR132 = 1e-14
export const CEIL132 = 1e3
export const TARGET132 = 1e-6

/** Σ_{j=n+1}^{n+80} x^j/j! (the Taylor tail, summed directly so nothing cancels). */
export function tail132(x: number, n: number): number {
  let t = 1
  for (let j = 1; j <= n; j++) t *= x / j
  let s = 0
  for (let j = n + 1; j <= n + 80; j++) {
    t *= x / j
    s += t
  }
  return s
}

/** Error |e^x − P_n(x)| as the absolute tail. */
export const err132 = (x: number, n: number): number => Math.abs(tail132(x, n))

/** Theorem 13.5 bound e^R R^{n+1}/(n+1)!. */
export function bound132(R: number, n: number): number {
  let t = Math.exp(R)
  for (let j = 1; j <= n + 1; j++) t *= R / j
  return t
}

/** Smallest n with B(R, n) < 10^-6. */
export function n6of132(R: number): number {
  for (let n = 0; n < 500; n++) if (bound132(R, n) < TARGET132) return n
  return 500
}

/** 801 error samples over [−R, R]. */
export function curve132(R: number, n: number, m = 801): Pt[] {
  return Array.from({ length: m }, (_, i) => {
    const x = -R + (2 * R * i) / (m - 1)
    return [x, err132(x, n)] as Pt
  })
}

/** 6 significant figures, scientific below 1e-3, true minus. */
export function fmt132(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  if (Math.abs(v) < 1e-3) {
    const [m, e] = v.toExponential(5).split('e')
    return `${m.replace(/\.?0+$/, '')}e${Number(e)}`.replace('-', '−')
  }
  return String(Number(v.toPrecision(6))).replace('-', '−')
}

/* ───────────── f13-3: x log x ───────────── */

export const g133 = (x: number): number => (x > 0 ? x * Math.log(x) : 0)
export const I133 = (a: number): number => (a > 0 ? -((a * a) / 2) * Math.log(a) - (1 - a * a) / 4 : -0.25)

/* ───────────── f13-4: translates ───────────── */

export const Gsin134 = (x: number): number => Math.sin(x + 0.2) - Math.sin(x)
export const Gsq134 = (x: number): number => (x + 0.2) * (x + 0.2) - x * x
