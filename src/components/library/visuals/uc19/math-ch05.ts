/** UC19 chapter 5 — pure maths for f5-1 … f5-5, i5-1 and i5-2 (group dummies, interactions, F tests). */
import { lgamma } from '../uc03/special'
import { fUpper } from '../uc11/math-ch06'
import { ols, type Pt } from './math-ch03'

const EPS = 1e-12

/* ───────── f5-1: dummy regression = group means ───────── */

export interface Group {
  name: string
  values: number[]
  /** Horizontal offsets of the points inside the category. */
  offsets: number[]
}
export const F51_GROUPS: Group[] = [
  { name: 'White', values: [3.0, 3.2, 3.4, 3.2], offsets: [-0.15, -0.05, 0.05, 0.15] },
  { name: 'Black', values: [2.9, 3.0, 3.1], offsets: [-0.1, 0, 0.1] },
  { name: 'Other', values: [3.3, 3.5], offsets: [-0.05, 0.05] },
]
const mean = (v: number[]) => v.reduce((s, q) => s + q, 0) / v.length
export const groupMeans = (g: Group[] = F51_GROUPS): number[] => g.map((q) => mean(q.values))
/** Dummy coefficients when group `base` is the omitted group: constant = base mean, others = mean − base mean. */
export function dummyCoefficients(base: number, g: Group[] = F51_GROUPS) {
  const m = groupMeans(g)
  return { constant: m[base], diffs: m.map((v, i) => (i === base ? null : v - m[base])) }
}
export const groupSsr = (g: Group[] = F51_GROUPS): number => g.reduce((s, q) => s + q.values.reduce((t, v) => t + (v - mean(q.values)) ** 2, 0), 0)

/* ───────── f5-2 / i5-1: interacted regression on ten workers ───────── */

export const WOMEN: Pt[] = [
  { x: 2, y: 2.4 },
  { x: 4, y: 2.46 },
  { x: 6, y: 2.46 },
  { x: 8, y: 2.56 },
  { x: 10, y: 2.58 },
]
export const MEN: Pt[] = [
  { x: 4, y: 2.66 },
  { x: 6, y: 2.8 },
  { x: 8, y: 2.84 },
  { x: 10, y: 3.02 },
  { x: 12, y: 3.1 },
]

export interface Interacted {
  b0: number
  b1: number
  d: number
  g: number
  ssr: number
}
/** Separate regressions per group = the fully interacted model (Theorem 5.2). */
export function interactedFit(): Interacted {
  const w = ols(WOMEN)
  const m = ols(MEN)
  return { b0: w.alpha as number, b1: w.beta as number, d: (m.alpha as number) - (w.alpha as number), g: (m.beta as number) - (w.beta as number), ssr: (w.ssr as number) + (m.ssr as number) }
}
export const pooledFit = () => ols([...WOMEN, ...MEN])

/** Solve the 3×3 normal equations for y = a + b x + d D (parallel lines). */
export function parallelFit(): { b0: number; b1: number; d: number; ssr: number } {
  const rows = [...WOMEN.map((p) => ({ x: p.x, D: 0, y: p.y })), ...MEN.map((p) => ({ x: p.x, D: 1, y: p.y }))]
  const cols = (r: { x: number; D: number }) => [1, r.x, r.D]
  const A = [0, 1, 2].map(() => [0, 0, 0])
  const b = [0, 0, 0]
  for (const r of rows) {
    const c = cols(r)
    for (let i = 0; i < 3; i++) {
      b[i] += c[i] * r.y
      for (let j = 0; j < 3; j++) A[i][j] += c[i] * c[j]
    }
  }
  const beta = solve3(A, b)
  const ssr = rows.reduce((s, r) => s + (r.y - beta[0] - beta[1] * r.x - beta[2] * r.D) ** 2, 0)
  return { b0: beta[0], b1: beta[1], d: beta[2], ssr }
}
function solve3(A: number[][], b: number[]): number[] {
  const M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < 3; c++) {
    let p = c
    for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let r = 0; r < 3; r++) {
      if (r === c) continue
      const f = M[r][c] / M[c][c]
      for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k]
    }
  }
  return [0, 1, 2].map((i) => M[i][3] / M[i][i])
}

export const I51_DEFAULT = { b0: 2.354, b1: 0.023, d: 0.09, g: 0.032, at: 7 } as const
/** Least-squares SSR of the ten workers (0.00504). */
export const I51_LS_SSR = 0.00504

/** SSR of the two lines y = b0 + b1 X (women) and y = (b0 + d) + (b1 + g) X (men). */
export function ssrTwoLines(b0: number, b1: number, d: number, g: number): number {
  const w = WOMEN.reduce((s, p) => s + (p.y - b0 - b1 * p.x) ** 2, 0)
  const m = MEN.reduce((s, p) => s + (p.y - (b0 + d) - (b1 + g) * p.x) ** 2, 0)
  return w + m
}

/** Crossing point of the two lines, or null for parallel lines. */
export const crossing = (d: number, g: number): number | null => (Math.abs(g) < EPS ? null : -d / g)

/** Ratio text of SSR / least-squares SSR: 1 decimal, or "more than 9999". */
export function ssrRatioText(ssr: number): string {
  const r = ssr / I51_LS_SSR
  if (!Number.isFinite(r) || r > 9999) return 'more than 9999'
  return r.toFixed(1)
}

/* ───────── f5-3 / i5-2: F distribution ───────── */

/** Density of F(d1, d2) at x ≥ 0 (0 below 0). */
export function fPdf(x: number, d1: number, d2: number): number {
  if (x < 0) return 0
  if (x === 0) return d1 < 2 ? Number.POSITIVE_INFINITY : d1 === 2 ? 1 : 0
  const l = 0.5 * d1 * Math.log(d1 / d2) + (0.5 * d1 - 1) * Math.log(x) - 0.5 * (d1 + d2) * Math.log1p((d1 / d2) * x) - (lgamma(d1 / 2) + lgamma(d2 / 2) - lgamma((d1 + d2) / 2))
  return Math.exp(l)
}
/** Closed form for F(2, 6): f(x) = (1 + x/3)^−4 (f5-3). */
export const f26Pdf = (x: number): number => (x < 0 ? 0 : (1 + x / 3) ** -4)
/** Closed-form upper tail for F(2, 6): (1 + x/3)^−3. */
export const f26Upper = (x: number): number => (x <= 0 ? 1 : (1 + x / 3) ** -3)
export const F26_CRIT = 20 ** (1 / 3) * 3 - 3 // 5.1433

/** Upper tail P(F > x). Re-exported from UC11 (regularised incomplete beta). */
export const fTail = fUpper

/** 95th percentile of F(d1, d2) (bisection on the upper tail). */
export function fCritical(d1: number, d2: number, alpha = 0.05): number {
  let lo = 0
  let hi = 1
  while (fUpper(hi, d1, d2) > alpha && hi < 1e12) hi *= 2
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (fUpper(mid, d1, d2) > alpha) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export interface FInputs {
  ssrR: number
  ssrUr: number
  n: number
  K: number
  q: number
}
export const I52_DEFAULT: FInputs = { ssrR: 0.24462, ssrUr: 0.00504, n: 10, K: 3, q: 2 }
export const I52_PRESETS: { name: string; v: FInputs }[] = [
  { name: 'Worked example 5.4, Test A', v: { ssrR: 0.02552, ssrUr: 0.00504, n: 10, K: 3, q: 1 } },
  { name: 'Worked example 5.4, Test B', v: I52_DEFAULT },
  { name: 'Worked example 5.5', v: { ssrR: 1500, ssrUr: 1486, n: 5000, K: 10, q: 2 } },
  { name: 'Union test, Section 5.8', v: { ssrR: 650.616, ssrUr: 648.838, n: 4000, K: 7, q: 2 } },
]

export type FCalc =
  | { state: 'ssr-order' | 'df' | 'q-too-big' }
  | { state: 'ok'; F: number; df1: number; df2: number; crit: number; p: number; reject: boolean; removed: number }
export function fTest(v: FInputs): FCalc {
  const df2 = v.n - v.K - 1
  if (df2 < 1) return { state: 'df' }
  if (v.q > v.K) return { state: 'q-too-big' }
  if (v.ssrR < v.ssrUr) return { state: 'ssr-order' }
  const F = (v.ssrR - v.ssrUr) / v.q / (v.ssrUr / df2)
  const crit = fCritical(v.q, df2)
  const p = fUpper(F, v.q, df2)
  return { state: 'ok', F, df1: v.q, df2, crit, p, reject: F > crit, removed: v.ssrR > 0 ? (v.ssrR - v.ssrUr) / v.ssrR : 0 }
}

/** F with 3 significant digits (one decimal from 100 up, so 142.6 stays 142.6). */
export const fText = (F: number): string => (!Number.isFinite(F) ? '—' : F >= 100 ? F.toFixed(1) : String(Number(F.toPrecision(3))).replace(/^(\d)$/, '$1'))
/** p-value: scientific below 0.0001, else 4 decimals. */
export const pText = (p: number): string => (!Number.isFinite(p) ? '—' : p < 0.0001 ? (p === 0 ? '< 1e-300' : p.toExponential(1).replace('e-', 'e−')) : p.toFixed(4))

/* ───────── f5-4: race-by-sex predicted log wages ───────── */

export const F54_ROWS = [
  { race: 'White', women: 2.0657, men: 2.2657 },
  { race: 'Black', women: 1.9857, men: 2.1357 },
  { race: 'American Indian', women: 1.9157, men: 2.1457 },
  { race: 'Asian', women: 2.0457, men: 2.3057 },
  { race: 'Other', women: 2.0057, men: 2.1857 },
] as const
export const f54Gap = (i: number): number => F54_ROWS[i].men - F54_ROWS[i].women
export const f54Interaction = (i: number): number => f54Gap(i) - f54Gap(0)

/* ───────── f5-5: standardised gap ───────── */

export const zGap = (mine: number, published: number, se: number): number => (mine - published) / se
export const F55_ROWS = [
  { label: '0.090 (se 0.02) vs 0.098', z: zGap(0.09, 0.098, 0.02) },
  { label: '0.050 (se 0.02) vs 0.098', z: zGap(0.05, 0.098, 0.02) },
  { label: 'Computer use, 0.1152 (0.0134) vs 0.105', z: zGap(0.1152, 0.105, 0.0134) },
  { label: 'Schooling, 0.0753 (0.0028) vs 0.074', z: zGap(0.0753, 0.074, 0.0028) },
  { label: 'Union, −0.1244 (0.0165) vs −0.110', z: zGap(-0.1244, -0.11, 0.0165) },
] as const
export const isClose = (z: number): boolean => Math.abs(z) <= 1
