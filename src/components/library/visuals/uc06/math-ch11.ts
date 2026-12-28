/**
 * UC06 chapter 11 — pointwise and uniform convergence: pure maths for f11-1 … f11-4, i11-1 (ε–M explorer for x^n)
 * and i11-2 (uniform-convergence tester, sequences A–E). Plain TypeScript so it can be unit-tested.
 */

export type Pt = [number, number]

/* ───────────── f11-1 ───────────── */

export const F111 = {
  ns: [1, 2, 5, 10, 25, 100],
  /** values of x^n at x = 0.9 */
  atGuide: [0.9, 0.81, 0.59049, 0.348678, 0.07179, 0.0000265614],
}

/** The curve of x^n on [0, 1] sampled at 1001 equally spaced points (x = 1 included exactly). */
export function powerCurve(n: number, N = 1000): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i <= N; i++) {
    const x = i === N ? 1 : i / N
    pts.push([x, x ** n])
  }
  return pts
}

/* ───────────── i11-1 ───────────── */

export const DEFAULT111 = { x0: 0.9, eps: 0.01, n: 10 }

/** Pointwise limit of x^n on [0, 1]. */
export const limit111 = (x: number): number => (x >= 1 ? 1 : 0)

/** Smallest M with x0^n < ε for every n ≥ M (M = 1 at x0 = 0 and 1). An exact integer ln ε / ln x0 does not subtract 1. */
export function smallestM111(x0: number, eps: number): number {
  if (x0 <= 0 || x0 >= 1) return 1
  const r = Math.log(eps) / Math.log(x0)
  const k = Math.round(r)
  return Math.abs(r - k) < 1e-9 ? k + 1 : Math.floor(r) + 1
}

export interface Read111 {
  fn: number
  gap: number
  M: number
  inside: boolean
}

export function read111(x0: number, eps: number, n: number): Read111 {
  const fn = n === 0 ? 1 : x0 ** n
  const gap = Math.abs(fn - limit111(x0))
  return { fn, gap, M: smallestM111(x0, eps), inside: gap < eps }
}

/** Curve M(x, ε) for x in [0.01, 0.999] (step 0.001). */
export function mCurve111(eps: number): Pt[] {
  const pts: Pt[] = []
  for (let i = 10; i <= 999; i++) pts.push([i / 1000, smallestM111(i / 1000, eps)])
  return pts
}

/* ───────────── f11-2 ───────────── */

export const F112 = { eps: 0.1, n: 22, maxOn09: 0.9 ** 22, escape: 0.1 ** (1 / 22) }

/* ───────────── i11-2 ───────────── */

export type Seq112 = 'A' | 'B' | 'C' | 'D' | 'E'

export interface Def112 {
  id: Seq112
  label: string
  param: null | { name: string; label: string; min: number; max: number; step: number; def: number }
}

export const DEFS112: Def112[] = [
  { id: 'A', label: 'x^n on [0, b]', param: { name: 'b', label: 'Right end b', min: 0.5, max: 1, step: 0.001, def: 0.9 } },
  { id: 'B', label: 'x/(1 + n x²) on [−L, L]', param: { name: 'L', label: 'Half-width L', min: 0.1, max: 5, step: 0.1, def: 2 } },
  { id: 'C', label: 'tents of height 2n on [0, 1]', param: null },
  { id: 'D', label: 'n x/(1 + n²x²) on [a, 1]', param: { name: 'a', label: 'Left end a', min: 0, max: 1, step: 0.01, def: 0.5 } },
  { id: 'E', label: 'geometric partial sums on [−c, c]', param: { name: 'c', label: 'Half-width c', min: 0.1, max: 0.99, step: 0.01, def: 0.5 } },
]
export const def112 = (id: Seq112): Def112 => DEFS112.find((d) => d.id === id) ?? DEFS112[0]
export const DEFAULT112 = { seq: 'A' as Seq112, n: 10, eps: 0.1 }

/** Domain [lo, hi] of the sequence for parameter p. */
export function domain112(id: Seq112, p: number): [number, number] {
  switch (id) {
    case 'A':
      return [0, p]
    case 'B':
      return [-p, p]
    case 'C':
      return [0, 1]
    case 'D':
      return [p, 1]
    case 'E':
      return [-p, p]
  }
}

/** The n-th function f_n(x). */
export function fn112(id: Seq112, n: number, x: number): number {
  switch (id) {
    case 'A':
      return x ** n
    case 'B':
      return x / (1 + n * x * x)
    case 'C':
      return x <= 1 / (2 * n) ? 4 * n * n * x : x <= 1 / n ? 4 * n - 4 * n * n * x : 0
    case 'D':
      return (n * x) / (1 + n * n * x * x)
    case 'E':
      return (1 - x ** (n + 1)) / (1 - x)
  }
}

/** The pointwise limit f(x). */
export function lim112(id: Seq112, x: number): number {
  switch (id) {
    case 'A':
      return x >= 1 ? 1 : 0
    case 'E':
      return 1 / (1 - x)
    default:
      return 0
  }
}

/** Largest gap d_n = sup |f_n − f| on the domain (exact formula). For A with b = 1 the supremum 1 is approached, not attained. */
export function d112(id: Seq112, p: number, n: number): number {
  switch (id) {
    case 'A':
      return p >= 1 ? 1 : p ** n
    case 'B':
      return p >= 1 / Math.sqrt(n) ? 1 / (2 * Math.sqrt(n)) : p / (1 + n * p * p)
    case 'C':
      return 2 * n
    case 'D':
      return p <= 1 / n ? 0.5 : (n * p) / (1 + n * n * p * p)
    case 'E':
      return p ** (n + 1) / (1 - p)
  }
}

/** Where the largest gap occurs (for A with b = 1: x = ε^(1/n), where the gap first reaches ε; label notes gap → 1). */
export function argmax112(id: Seq112, p: number, n: number, eps: number): number {
  switch (id) {
    case 'A':
      return p >= 1 ? eps ** (1 / n) : p
    case 'B':
      return p >= 1 / Math.sqrt(n) ? 1 / Math.sqrt(n) : p
    case 'C':
      return 1 / (2 * n)
    case 'D':
      return p <= 1 / n ? 1 / n : p
    case 'E':
      return p
  }
}

/** True when no index M can exist for any ε ≤ 0.5 (d_n does not tend to 0). */
export function diverges112(id: Seq112, p: number): boolean {
  return (id === 'A' && p >= 1) || id === 'C' || (id === 'D' && p <= 0)
}

export const SCAN_MAX = 1e6
export type MResult = { kind: 'M'; M: number } | { kind: 'none' } | { kind: 'beyond' }

/** Smallest M such that d_m < ε for every m ≥ M (d_m is eventually non-increasing: binary search on 1 … 10^6). */
export function smallestM112(id: Seq112, p: number, eps: number): MResult {
  if (diverges112(id, p)) return { kind: 'none' }
  const ok = (m: number) => d112(id, p, m) < eps
  if (!ok(SCAN_MAX)) return { kind: 'beyond' }
  let lo = 1
  let hi = SCAN_MAX
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (ok(mid)) hi = mid
    else lo = mid + 1
  }
  return { kind: 'M', M: lo }
}

/** Plot window y-range following the spec (limit ± max(ε, d_n) with the stated caps). */
export function yRange112(id: Seq112, p: number, n: number, eps: number): [number, number] {
  const d = d112(id, p, n)
  const m = Math.max(eps, d)
  switch (id) {
    case 'B':
      return [Math.max(-3, -1.1 * m), Math.min(3, 1.1 * m)]
    case 'C': {
      const hi = Math.min(2.2 * n, 50)
      return [-0.04 * hi, hi]
    }
    case 'E':
      return [0, 1 / (1 - p) + 1]
    case 'A': {
      const top = p >= 1 ? 1 : 0
      return [-1.1 * m, top + 1.1 * m]
    }
    default:
      return [-1.1 * m, 1.1 * m]
  }
}

/** f_n and f sampled on the domain (1001 points; A with b = 1 includes x = 1 exactly; E never reaches x = 1). */
export function samples112(id: Seq112, p: number, n: number, N = 1000): { x: number; y: number; lim: number; gap: number }[] {
  const [lo, hi] = domain112(id, p)
  const out: { x: number; y: number; lim: number; gap: number }[] = []
  const xs = new Set<number>()
  for (let i = 0; i <= N; i++) xs.add(lo + ((hi - lo) * i) / N)
  if (id === 'C') for (const x of [1 / (2 * n), 1 / n]) if (x >= lo && x <= hi) xs.add(x)
  if (id === 'B' || id === 'D') xs.add(argmax112(id, p, n, 0))
  for (const x of [...xs].sort((a, b) => a - b)) {
    const y = fn112(id, n, x)
    const lim = lim112(id, x)
    out.push({ x, y, lim, gap: Math.abs(y - lim) })
  }
  return out
}

/* ───────────── f11-3 ───────────── */

export const F113 = {
  tents: [1, 2, 4, 8].map((n) => ({ n, peak: [1 / (2 * n), 2 * n] as Pt, area: 1 })),
  powers: [1, 3, 9],
}
/** Antiderivative-type family x^(n+1)/(n+1) and its derivative x^n. */
export const fam113 = (n: number, x: number): number => x ** (n + 1) / (n + 1)
export const dfam113 = (n: number, x: number): number => x ** n

/* ───────────── f11-4 ───────────── */

/** Partial sum s_n(x) = Σ_{j=1}^n cos(3^j x)/2^j. */
export function s114(n: number, x: number): number {
  let s = 0
  for (let j = 1; j <= n; j++) s += Math.cos(3 ** j * x) / 2 ** j
  return s
}

export const F114 = { halfWidth: 0.25, bound: 0.24609375, N: 24000 }

/** Dense samples of s_n on [0, π] (≥ 20000 points so cos(6561x) is resolved). */
export function dense114(n: number, N = F114.N): { xs: Float64Array; ys: Float64Array } {
  const xs = new Float64Array(N + 1)
  const ys = new Float64Array(N + 1)
  for (let i = 0; i <= N; i++) {
    const x = (Math.PI * i) / N
    xs[i] = x
    ys[i] = s114(n, x)
  }
  return { xs, ys }
}
