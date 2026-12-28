/**
 * UC03 chapter 10 — pure mathematics for f10-1 … f10-4, i10-1 and i10-2 (testing goodness of fit).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { mulberry32 } from '../uc02/math-ch01'
import { normCdf, normInv, normPdf, normSf } from '../uc02/math-ch10'

export { normCdf, normInv, normPdf, normSf }

/* ───────────────────────── f10-1: Bin(2, p) inside the simplex ───────────────────────── */

export type V3 = [number, number, number]
export const SQRT3_2 = Math.sqrt(3) / 2
/** Barycentric → plane coordinates of a probability vector on {0, 1, 2}: x = p2 + p1/2, y = (√3/2) p1. */
export const bary = (p: V3): [number, number] => [p[2] + p[1] / 2, SQRT3_2 * p[1]]
/** Bin(2, p) as a probability vector ((1 − p)², 2p(1 − p), p²). */
export const binom2 = (p: number): V3 => [(1 - p) ** 2, 2 * p * (1 - p), p * p]
export const F101_DATA: V3 = [0.3, 0.3, 0.4]
export const F101_N = 100
/** Binomial MLE of p from cell frequencies: (p1 + 2 p2)/2. */
export const binomMle = (p: V3) => (p[1] + 2 * p[2]) / 2
/** Composite Pearson statistic n Σ (p̂_k − p_k)²/p_k. */
export const pearson = (phat: V3, p: V3, n: number) => n * phat.reduce((s, v, k) => s + (v - p[k]) ** 2 / p[k], 0)
export const F101_TICKS = [0.1, 0.3, 0.5, 0.7, 0.9]
export const F101_EXTRA: V3 = [0.5, 0, 0.5]

/* ───────────────────────── distributions for the ECDF figures ───────────────────────── */

export type Dist10 = 'unif' | 'norm' | 'exp'
export const DIST10_NAMES: Record<Dist10, string> = { unif: 'U(0, 1)', norm: 'N(0, 1)', exp: 'Exp(1)' }
export const DIST10_RANGE: Record<Dist10, [number, number]> = { unif: [-0.1, 1.1], norm: [-3.5, 3.5], exp: [-0.2, 6] }
export const cdf10 = (d: Dist10, t: number): number => (d === 'unif' ? Math.min(1, Math.max(0, t)) : d === 'norm' ? normCdf(t) : t <= 0 ? 0 : -Math.expm1(-t))
export const quantile10 = (d: Dist10, u: number): number => (d === 'unif' ? u : d === 'norm' ? normInv(u) : -Math.log1p(-u))

/* ───────────────────────── i10-1 / f10-2: the Kolmogorov–Smirnov distance ───────────────────────── */

/** Worked example 10.4: eight p-values against the uniform distribution. */
export const F102_DATA = [0.03, 0.11, 0.18, 0.21, 0.36, 0.52, 0.58, 0.95]
export const KOLMOGOROV_5 = 1.358

export interface KsResult {
  /** D_n = sup |F_n − F|. */
  d: number
  /** Order statistic where the maximum is attained. */
  at: number
  /** 'upper': the gap is i/n − F(X_(i)) (F_n above F); 'lower': F(X_(i)) − (i − 1)/n. */
  side: 'upper' | 'lower'
  /** 1-based index of that order statistic. */
  index: number
}

/** Exact D_n = max_i max{ i/n − F(X_(i)), F(X_(i)) − (i − 1)/n } for sorted data (ties handled by the formula itself). */
export function ksStat(sorted: ArrayLike<number>, F: (t: number) => number): KsResult {
  const n = sorted.length
  let best: KsResult = { d: -1, at: NaN, side: 'upper', index: 0 }
  for (let i = 1; i <= n; i++) {
    const f = F(sorted[i - 1])
    const up = i / n - f
    const lo = f - (i - 1) / n
    if (up > best.d) best = { d: up, at: sorted[i - 1], side: 'upper', index: i }
    if (lo > best.d) best = { d: lo, at: sorted[i - 1], side: 'lower', index: i }
  }
  return best
}

/** Right-continuous staircase of F_n over [lo, hi] as a polyline ((x, F_n) corners). */
export function staircase(sorted: ArrayLike<number>, lo: number, hi: number): [number, number][] {
  const n = sorted.length
  const pts: [number, number][] = [[lo, 0]]
  for (let i = 0; i < n; i++) {
    const x = Math.min(hi, Math.max(lo, sorted[i]))
    pts.push([x, i / n], [x, (i + 1) / n])
  }
  pts.push([hi, 1])
  return pts
}

/** Scaled error process √n (F_n(t) − F(t)) against u = F(t): points u_i = F(X_(i)), with the jumps drawn vertically. */
export function bridgePath(us: ArrayLike<number>): [number, number][] {
  const n = us.length
  const r = Math.sqrt(n)
  const pts: [number, number][] = [[0, 0]]
  for (let i = 0; i < n; i++) {
    const u = us[i]
    pts.push([u, r * (i / n - u)], [u, r * ((i + 1) / n - u)])
  }
  pts.push([1, 0])
  return pts
}

export const I101_DEFAULT = { dist: 'unif' as Dist10, n: 8 }
export const I101_N_RANGE: [number, number] = [5, 2000]

/** n sorted i.i.d. draws from the chosen distribution; seeded so a given (dist, n, seed) always gives the same sample. */
export function drawSample(dist: Dist10, n: number, seed: number): number[] {
  const rng = mulberry32(seed * 2654435761 + n * 97 + 17)
  const xs: number[] = []
  for (let i = 0; i < n; i++) {
    let u = rng()
    if (u <= 0) u = 1e-12
    xs.push(quantile10(dist, u))
  }
  return xs.sort((a, b) => a - b)
}

/* ───────────────────────── exact Kolmogorov distribution (Marsaglia–Tsang–Wang) ───────────────────────── */

function matMul(A: Float64Array, B: Float64Array, m: number): Float64Array {
  const C = new Float64Array(m * m)
  for (let i = 0; i < m; i++) {
    for (let k = 0; k < m; k++) {
      const a = A[i * m + k]
      if (a === 0) continue
      for (let j = 0; j < m; j++) C[i * m + j] += a * B[k * m + j]
    }
  }
  return C
}

function matPower(A: Float64Array, eA: number, m: number, n: number): { V: Float64Array; e: number } {
  if (n === 1) return { V: A.slice(), e: eA }
  const half = matPower(A, eA, m, Math.floor(n / 2))
  const B = matMul(half.V, half.V, m)
  let V: Float64Array
  let e = 2 * half.e
  if (n % 2 === 0) V = B
  else {
    V = matMul(A, B, m)
    e += eA
  }
  const mid = Math.floor(m / 2)
  if (V[mid * m + mid] > 1e140) {
    for (let i = 0; i < V.length; i++) V[i] *= 1e-140
    e += 140
  }
  return { V, e }
}

/** P(D_n < d) for the one-sample KS statistic with a continuous null (exact; n ≥ 1). */
export function ksCdf(n: number, d: number): number {
  if (d <= 1 / (2 * n)) return 0
  if (d >= 1) return 1
  const k = Math.floor(n * d) + 1
  const m = 2 * k - 1
  const h = k - n * d
  const H = new Float64Array(m * m)
  for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) H[i * m + j] = i - j + 1 < 0 ? 0 : 1
  for (let i = 0; i < m; i++) {
    H[i * m] -= h ** (i + 1)
    H[(m - 1) * m + i] -= h ** (m - i)
  }
  H[(m - 1) * m] += 2 * h - 1 > 0 ? (2 * h - 1) ** m : 0
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
      if (i - j + 1 > 0) for (let g = 1; g <= i - j + 1; g++) H[i * m + j] /= g
    }
  }
  const { V: Q, e } = matPower(H, 0, m, n)
  let s = Q[(k - 1) * m + k - 1]
  let eQ = e
  for (let i = 1; i <= n; i++) {
    s = (s * i) / n
    if (s < 1e-140) {
      s *= 1e140
      eQ -= 140
    }
  }
  return s * 10 ** eQ
}

const ksQuantileCache = new Map<number, number>()
/** Exact 0.95 quantile of D_n under the null (the KS 5 % critical value), by bisection on ksCdf. */
export function ksQuantile95(n: number): number {
  const hit = ksQuantileCache.get(n)
  if (hit !== undefined) return hit
  let lo = 1 / (2 * n)
  let hi = 1
  for (let it = 0; it < 48; it++) {
    const mid = (lo + hi) / 2
    if (ksCdf(n, mid) < 0.95) lo = mid
    else hi = mid
  }
  const q = (lo + hi) / 2
  ksQuantileCache.set(n, q)
  return q
}

/* ───────────────────────── i10-2: plug-in KS statistic (Lilliefors) ───────────────────────── */

export const I102_DEFAULT = { n: 10, M: 10000 as number, scale: 'D' as 'D' | 'sqrtn', seed: 1 }
export const M_OPTIONS = [2000, 10000, 50000] as const
export const I102_BINS = 50
export const I102_X_MAX = { D: 0.6, sqrtn: 2.2 }
/** Default threshold: the exact KS 5 % quantile for n, rounded to the field's step 0.001. */
export const defaultThreshold = (n: number) => Math.round(ksQuantile95(n) * 1000) / 1000

/**
 * Fill A[from .. from + count) and B[...] with D (true μ = 0, σ = 1) and D′ (sample mean and variance with
 * denominator n plugged in) for `count` further replications drawn from `rng`.
 */
export function ksReplicate(n: number, count: number, rng: () => number, A: Float64Array, B: Float64Array, from: number): void {
  const z = new Float64Array(n)
  for (let r = 0; r < count; r++) {
    for (let i = 0; i < n; i += 2) {
      const u1 = 1 - rng()
      const u2 = rng()
      const rad = Math.sqrt(-2 * Math.log(u1))
      z[i] = rad * Math.cos(2 * Math.PI * u2)
      if (i + 1 < n) z[i + 1] = rad * Math.sin(2 * Math.PI * u2)
    }
    z.sort()
    let mean = 0
    for (let i = 0; i < n; i++) mean += z[i]
    mean /= n
    let ss = 0
    for (let i = 0; i < n; i++) ss += (z[i] - mean) ** 2
    const s = Math.sqrt(ss / n)
    let da = 0
    let db = 0
    for (let i = 1; i <= n; i++) {
      const fa = normCdf(z[i - 1])
      da = Math.max(da, i / n - fa, fa - (i - 1) / n)
      if (s > 0) {
        const fb = normCdf((z[i - 1] - mean) / s)
        db = Math.max(db, i / n - fb, fb - (i - 1) / n)
      }
    }
    A[from + r] = da
    B[from + r] = db
  }
}

/** Replications per chunk so one chunk costs roughly the same wall time whatever n is. */
export const chunkSize = (n: number) => Math.max(50, Math.floor(120000 / n))

export const simSeed = (n: number, M: number, seed: number) => mulberry32(seed * 1000003 + n * 31 + M)

/** Fraction of values strictly above c, and the count. */
export function exceed(values: ArrayLike<number>, c: number): { count: number; frac: number } {
  let count = 0
  for (let i = 0; i < values.length; i++) if (values[i] > c) count++
  return { count, frac: values.length ? count / values.length : 0 }
}

/** Empirical 0.95-quantile (linear interpolation, numpy's default). Copies and sorts. */
export function quantile95(values: ArrayLike<number>): number {
  const s = Float64Array.from(values as ArrayLike<number>).sort()
  const pos = 0.95 * (s.length - 1)
  const i = Math.floor(pos)
  const f = pos - i
  return i + 1 < s.length ? s[i] * (1 - f) + s[i + 1] * f : s[i]
}

/** Density histogram of `values` (scaled by `mult`) on [0, xMax] with `bins` bins; values beyond xMax are counted in `beyond`. */
export function densityHist(values: ArrayLike<number>, mult: number, xMax: number, bins = I102_BINS): { centres: number[]; dens: number[]; beyond: number } {
  const w = xMax / bins
  const counts = new Array<number>(bins).fill(0)
  let beyond = 0
  for (let i = 0; i < values.length; i++) {
    const v = values[i] * mult
    const j = Math.floor(v / w)
    if (j >= bins || j < 0) beyond++
    else counts[j]++
  }
  const total = Math.max(1, values.length)
  return { centres: counts.map((_, j) => (j + 0.5) * w), dens: counts.map((c) => c / (total * w)), beyond }
}

/** "< 1/M" instead of 0, otherwise `digits` decimals. */
export function fmtFrac(count: number, M: number, digits: number): string {
  if (!(M > 0)) return '—'
  if (count === 0) return `< ${String(1 / M)}`
  return (count / M).toFixed(digits)
}

/* ───────────────────────── f10-3: population normal QQ curves ───────────────────────── */

export type QQKey = 'gauss' | 'uniform' | 'cauchy' | 'exponential' | 'laplace'
export const qqCurve: Record<QQKey, (x: number) => number> = {
  gauss: (x) => x,
  uniform: (x) => Math.sqrt(3) * (2 * normCdf(x) - 1),
  cauchy: (x) => Math.tan(Math.PI * (normCdf(x) - 0.5)),
  exponential: (x) => -Math.log(normSf(x)),
  laplace: (x) => (x < 0 ? Math.log(2 * normCdf(x)) / Math.SQRT2 : -Math.log(2 * normSf(x)) / Math.SQRT2),
}
/** Reference line: the Gaussian with the same mean and standard deviation (Cauchy has none: the line y = x is used). */
export const qqLine: Record<QQKey, (x: number) => number> = {
  gauss: (x) => x,
  uniform: (x) => x,
  cauchy: (x) => x,
  exponential: (x) => 1 + x,
  laplace: (x) => x,
}
export const QQ_X: [number, number] = [-2.5, 2.5]
export const QQ_Y: Record<QQKey, [number, number]> = {
  gauss: [-3, 3],
  uniform: [-3, 3],
  cauchy: [-15, 15],
  exponential: [-2, 5],
  laplace: [-3, 3],
}
/** x > 0 where the monotone curve first reaches y = yMax (bisection on [0, 2.5]); null if it stays inside. */
export function exitX(f: (x: number) => number, yMax: number): number | null {
  if (f(QQ_X[1]) <= yMax) return null
  let lo = 0
  let hi = QQ_X[1]
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (f(mid) < yMax) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/* ───────────────────────── f10-4: two-sample KS ───────────────────────── */

export const F104_X = [1.2, 2.8, 3.1, 4.6, 5.0, 6.3]
export const F104_Y = [4.1, 5.5, 6.8, 7.2, 8.9]

export const ecdfAt = (sorted: ArrayLike<number>, t: number): number => {
  let c = 0
  for (let i = 0; i < sorted.length; i++) if (sorted[i] <= t) c++
  return c / sorted.length
}

export interface Ks2 {
  /** Gap numerator 30·T-style integer: max |m i − n j| over pooled points (T = num / (n m)). */
  num: number
  t: number
  at: number
  fAt: number
  gAt: number
}
/** Two-sample KS statistic, attained at a pooled observation. */
export function ksTwoSample(x: number[], y: number[]): Ks2 {
  const n = x.length
  const m = y.length
  const pooled = [...x, ...y].sort((a, b) => a - b)
  let best: Ks2 = { num: -1, t: -1, at: NaN, fAt: 0, gAt: 0 }
  for (const t of pooled) {
    const i = x.filter((v) => v <= t).length
    const j = y.filter((v) => v <= t).length
    const num = Math.abs(m * i - n * j)
    if (num > best.num) best = { num, t: num / (n * m), at: t, fAt: i / n, gAt: j / m }
  }
  return best
}

/** Exact permutation distribution: counts of the 462 (n + m choose n) labellings with numerator ≥ `num`. */
export function permutationCount(x: number[], y: number[], num: number): { atLeast: number; total: number } {
  const n = x.length
  const m = y.length
  const N = n + m
  let atLeast = 0
  let total = 0
  const pick: boolean[] = new Array<boolean>(N).fill(false)
  const rec = (pos: number, left: number) => {
    if (left === 0) {
      let i = 0
      let j = 0
      let best = 0
      for (let p = 0; p < N; p++) {
        if (pick[p]) i++
        else j++
        // pooled values are distinct here, so every pooled point is its own jump
        best = Math.max(best, Math.abs(m * i - n * j))
      }
      total++
      if (best >= num) atLeast++
      return
    }
    if (N - pos < left) return
    pick[pos] = true
    rec(pos + 1, left - 1)
    pick[pos] = false
    rec(pos + 1, left)
  }
  rec(0, n)
  return { atLeast, total }
}
