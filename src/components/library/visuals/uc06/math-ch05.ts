/** UC06 chapter 5 — pure maths for f5-1 … f5-3, i5-1 and i5-2 (parity-tested in __tests__/uc06-ch05-math.test.ts). */

const range = (a: number, b: number): number[] => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)
const MINUS = (s: string): string => s.replace('-', '−')

/** e(n) / o(n) / q(n): smallest even / odd / (≡ 1 mod 4) integer ≥ n. */
export const evenGE = (n: number): number => (n % 2 === 0 ? n : n + 1)
export const oddGE = (n: number): number => (n % 2 === 1 ? n : n + 1)
export const q1GE = (n: number): number => n + ((((1 - n) % 4) + 4) % 4)

/* ───────────── f5-1: x_n = (−1)^n (1 + 1/n) ───────────── */

export const xP = (n: number): number => (n % 2 === 0 ? 1 : -1) * (1 + 1 / n)
export const supP = (n: number): number => 1 + 1 / evenGE(n)
export const infP = (n: number): number => -(1 + 1 / oddGE(n))

/* ───────────── i5-1 ───────────── */

export type Seq51 = 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
export const SEQ51: { id: Seq51; label: string }[] = [
  { id: 'A', label: 'x_n = (−1)^n (1 + 1/n)' },
  { id: 'B', label: 'x_n = (−1)^n + 1/n' },
  { id: 'C', label: 'x_n = 1 − 1/n' },
  { id: 'D', label: 'x_(2m−1) = 1 + 1/m, x_(2m) = −1/m' },
  { id: 'E', label: 'x_n = sin(nπ/2) + 1/n' },
  { id: 'F', label: 'x_n = 1/n' },
]

/** sin(nπ/2) exactly: 1, 0, −1, 0 for n ≡ 1, 2, 3, 0 (mod 4). */
export const sinQuarter = (n: number): number => [0, 1, 0, -1][((n % 4) + 4) % 4]

export function term51(k: Seq51, n: number): number {
  switch (k) {
    case 'A':
      return xP(n)
    case 'B':
      return (n % 2 === 0 ? 1 : -1) + 1 / n
    case 'C':
      return 1 - 1 / n
    case 'D':
      return n % 2 === 1 ? 1 + 1 / ((n + 1) / 2) : -1 / (n / 2)
    case 'E':
      return sinQuarter(n) + 1 / n
    case 'F':
      return 1 / n
  }
}

/** A tail extreme: its value and the first index k ≥ n attaining it (null = not attained). */
export interface Extreme {
  value: number
  at: number | null
}

/** Closed-form a_n = sup{x_k : k ≥ n} (not a finite maximum: some suprema are not attained). */
export function tailSup(k: Seq51, n: number): Extreme {
  switch (k) {
    case 'A':
    case 'B': {
      const e = evenGE(n)
      return { value: 1 + 1 / e, at: e }
    }
    case 'C':
      return { value: 1, at: null }
    case 'D': {
      const m = Math.ceil((n + 1) / 2)
      return { value: 1 + 1 / m, at: 2 * m - 1 }
    }
    case 'E': {
      const q = q1GE(n)
      return { value: 1 + 1 / q, at: q }
    }
    case 'F':
      return { value: 1 / n, at: n }
  }
}

/** Closed-form b_n = inf{x_k : k ≥ n}. */
export function tailInf(k: Seq51, n: number): Extreme {
  switch (k) {
    case 'A': {
      const o = oddGE(n)
      return { value: -(1 + 1 / o), at: o }
    }
    case 'B':
      return { value: -1, at: null }
    case 'C':
      return { value: 1 - 1 / n, at: n }
    case 'D': {
      const m = Math.ceil(n / 2)
      return { value: -1 / m, at: 2 * m }
    }
    case 'E':
      return { value: -1, at: null }
    case 'F':
      return { value: 0, at: null }
  }
}

export const LIMITS51: Record<Seq51, { limsup: number; liminf: number }> = {
  A: { limsup: 1, liminf: -1 },
  B: { limsup: 1, liminf: -1 },
  C: { limsup: 1, liminf: 1 },
  D: { limsup: 1, liminf: 0 },
  E: { limsup: 1, liminf: -1 },
  F: { limsup: 0, liminf: 0 },
}

/** Finite-window brute force used by the parity tests only: max / min of x_k over n ≤ k ≤ n + span. */
export function bruteTail(k: Seq51, n: number, span = 4000): { max: number; min: number; argMax: number; argMin: number } {
  let max = -Infinity
  let min = Infinity
  let argMax = n
  let argMin = n
  for (let j = n; j <= n + span; j++) {
    const v = term51(k, j)
    if (v > max) {
      max = v
      argMax = j
    }
    if (v < min) {
      min = v
      argMin = j
    }
  }
  return { max, min, argMax, argMin }
}

/** If the user types a start position beyond N_plot, raise N_plot to the next multiple of 10 that is ≥ n. */
export const raisePlot = (nPlot: number, n: number): number => (n <= nPlot ? nPlot : Math.ceil(n / 10) * 10)

/** 4-decimal text with a true minus sign (never "−0.0000"). */
export const f4 = (v: number): string => {
  const t = v.toFixed(4)
  return MINUS(Number(t) === 0 ? '0.0000' : t)
}

/* ───────────── f5-2 ───────────── */

export const xTri = (n: number): number => sinQuarter(n) + 1 / n
export const subClass = (n: number): 1 | 0 | -1 => (n % 4 === 1 ? 1 : n % 4 === 3 ? -1 : 0)

/* ───────────── f5-3: bisection ───────────── */

/** For x_n = (−1)^n (1 + 1/n): does the closed interval [lo, hi] contain x_n for infinitely many n? */
export function infinitelyManyP(lo: number, hi: number): boolean {
  const evens = lo <= 1 && hi > 1 // 1 + 1/n ↓ 1, never equal to 1
  const odds = lo < -1 && hi >= -1 // −1 − 1/n ↑ −1, never equal to −1
  return evens || odds
}

export const membersP = (lo: number, hi: number, N: number): number[] => range(1, N).filter((n) => xP(n) >= lo && xP(n) <= hi)

export interface BisectRow {
  j: number
  lo: number
  hi: number
  len: number
  /** the half of the previous interval that was not kept (null in row 0) */
  discarded: { lo: number; hi: number; why: 'left half preferred' | 'finitely many terms' | 'no terms' } | null
  /** indices n (up to 2000) of the terms inside the discarded half when it is finite */
  discardedN: number[]
  chosen: number | null
}

export function bisection(steps = 6, start: [number, number] = [-2, 2]): BisectRow[] {
  const rows: BisectRow[] = [{ j: 0, lo: start[0], hi: start[1], len: start[1] - start[0], discarded: null, discardedN: [], chosen: null }]
  let prev = 0
  for (let j = 1; j <= steps; j++) {
    const p = rows[j - 1]
    const mid = (p.lo + p.hi) / 2
    const keepLeft = infinitelyManyP(p.lo, mid)
    const kept: [number, number] = keepLeft ? [p.lo, mid] : [mid, p.hi]
    const other: [number, number] = keepLeft ? [mid, p.hi] : [p.lo, mid]
    const members = membersP(other[0], other[1], 2000)
    const why = keepLeft && infinitelyManyP(other[0], other[1]) ? 'left half preferred' : members.length === 0 ? 'no terms' : 'finitely many terms'
    let n = prev + 1
    while (!(xP(n) >= kept[0] && xP(n) <= kept[1])) n++
    prev = n
    rows.push({ j, lo: kept[0], hi: kept[1], len: kept[1] - kept[0], discarded: { lo: other[0], hi: other[1], why }, discardedN: why === 'finitely many terms' ? members : [], chosen: n })
  }
  return rows
}

/* ───────────── i5-2: series ───────────── */

export type Series52 = 'G' | 'T1' | 'T2' | 'S' | 'H' | 'A'
export const SERIES52: { id: Series52; label: string }[] = [
  { id: 'G', label: 'geometric Σ r^n (n ≥ 0)' },
  { id: 'T1', label: 'Σ 1/(n(n+1)) (telescoping)' },
  { id: 'T2', label: 'Σ 1/(n(n+2)) (telescoping)' },
  { id: 'S', label: 'Σ 1/n²' },
  { id: 'H', label: 'harmonic Σ 1/n' },
  { id: 'A', label: 'Σ (−1)^n' },
]

export interface SeriesData {
  /** first index (0 for G, 1 otherwise) */
  m0: number
  m: number[]
  s: number[]
  /** the terms x_n, same indexing as `m` */
  x: number[]
  /** known sum, or null when there is none (divergent, or |r| ≥ 1) */
  sum: number | null
  diverges: boolean
}

export function seriesData(kind: Series52, r: number, mmax: number): SeriesData {
  const m0 = kind === 'G' ? 0 : 1
  const m = range(m0, mmax)
  const s: number[] = []
  const x: number[] = []
  let acc = 0
  let p = 1
  for (const k of m) {
    let t: number
    switch (kind) {
      case 'G':
        t = p
        p *= r
        break
      case 'T1':
        t = 1 / (k * (k + 1))
        break
      case 'T2':
        t = 1 / (k * (k + 2))
        break
      case 'S':
        t = 1 / (k * k)
        break
      case 'H':
        t = 1 / k
        break
      case 'A':
        t = k % 2 === 0 ? 1 : -1
        break
    }
    x.push(t)
    if (kind === 'T1') s.push(1 - 1 / (k + 1))
    else if (kind === 'T2') s.push(0.5 * (1.5 - 1 / (k + 1) - 1 / (k + 2)))
    else {
      acc += t
      s.push(acc)
    }
  }
  let sum: number | null = null
  if (kind === 'G' && Math.abs(r) < 1) sum = 1 / (1 - r)
  if (kind === 'T1') sum = 1
  if (kind === 'T2') sum = 0.75
  if (kind === 'S') sum = (Math.PI * Math.PI) / 6
  return { m0, m, s, x, sum, diverges: kind === 'H' || kind === 'A' || (kind === 'G' && Math.abs(r) >= 1) }
}

/** Largest block in the window: W(M) = max{s_m : M ≤ m ≤ m_max} − min{s_m : M ≤ m ≤ m_max}, for every M (suffix extremes). */
export function windowW(d: SeriesData): number[] {
  const out = new Array<number>(d.s.length)
  let mx = -Infinity
  let mn = Infinity
  for (let i = d.s.length - 1; i >= 0; i--) {
    mx = Math.max(mx, d.s[i])
    mn = Math.min(mn, d.s[i])
    out[i] = mx - mn
  }
  return out
}

/** Smallest M with m0 ≤ M ≤ floor(m_max/2) and W(M) < ε, or null. */
export function mWin(d: SeriesData, eps: number): { M: number; W: number } | null {
  const mmax = d.m[d.m.length - 1]
  const W = windowW(d)
  for (let M = d.m0; M <= Math.floor(mmax / 2); M++) {
    const w = W[M - d.m0]
    if (w < eps) return { M, W: w }
  }
  return null
}

/** Harmonic diagnostic D = s_(2h) − s_h with h = floor(m_max/2). */
export function harmonicDiag(d: SeriesData): { h: number; D: number } {
  const mmax = d.m[d.m.length - 1]
  const h = Math.floor(mmax / 2)
  return { h, D: d.s[2 * h - d.m0] - d.s[h - d.m0] }
}

/** 6 significant figures (trailing zeros kept), exponent form beyond 1e6 / below 1e-4; never NaN/Infinity. */
export function sig6(v: number): string {
  if (!Number.isFinite(v)) return 'too large to display'
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e6 || a < 1e-4) return sci(v, 5)
  return MINUS(v.toPrecision(6))
}

/** Scientific notation with a two-digit exponent and a true minus: 2.98e−08. */
export function sci(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return 'too large to display'
  const [mant, ex] = v.toExponential(digits).split('e')
  const sign = ex.startsWith('-') ? '−' : '+'
  const mag = ex.replace(/^[+-]/, '').padStart(2, '0')
  return `${MINUS(mant)}e${sign}${mag}`
}
