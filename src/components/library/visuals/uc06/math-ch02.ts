/** UC06 chapter 2 — pure maths for f2-1, i2-1 (Cantor's diagonal on {1,…,4}), i2-2 (the step h), f2-3, f2-4. */

/* ───────────── f2-1 / i2-1: the diagonal set ───────────── */

export type Bits = number[][] // 4 × 4, entries 0/1: M[x][y] = 1 iff y+1 ∈ g(x+1)

export const DIAG_N = 4
/** g(1) = {1,2}, g(2) = {3}, g(3) = {1,3,4}, g(4) = ∅. */
export const DIAG_DEFAULT: Bits = [
  [1, 1, 0, 0],
  [0, 0, 1, 0],
  [1, 0, 1, 1],
  [0, 0, 0, 0],
]

export const cloneBits = (m: Bits): Bits => m.map((r) => [...r])
export const diagonal = (m: Bits): number[] => m.map((r, x) => r[x])
/** Indicator row of B = {x : x ∉ g(x)}. */
export const flippedDiagonal = (m: Bits): number[] => diagonal(m).map((d) => 1 - d)
export const bToSet = (b: number[]): number[] => b.flatMap((v, i) => (v ? [i + 1] : []))
export const rowToSet = bToSet
export const rowCode = (r: number[]): string => r.join('')
export const setText = (xs: number[]): string => (xs.length ? `{${xs.join(', ')}}` : '∅')

export interface DiagAnalysis {
  diag: number[]
  b: number[]
  bSet: number[]
  /** Number of distinct rows (values of g). */
  k: number
  missed: number
  /** Row index (0-based) of the first row equal to B, or −1 (never happens). */
  bIsValue: boolean
  /** Subset codes 0..15 (binary strings) that are values of g. */
  values: Set<string>
  bCode: string
}

export function analyzeDiagonal(m: Bits): DiagAnalysis {
  const diag = diagonal(m)
  const b = flippedDiagonal(m)
  const values = new Set(m.map(rowCode))
  const bCode = rowCode(b)
  return { diag, b, bSet: bToSet(b), k: values.size, missed: 16 - values.size, bIsValue: values.has(bCode), values, bCode }
}

/** Copy B into row `row` (0-based): returns the new matrix (the old B is the new row; the diagonal entry flips). */
export function copyBIntoRow(m: Bits, row: number): Bits {
  const b = flippedDiagonal(m)
  const out = cloneBits(m)
  out[row] = b
  return out
}

/** All 16 subsets as 4-bit strings in binary order 0000 … 1111 (leftmost bit = element 1). */
export const ALL_SUBSETS: string[] = Array.from({ length: 16 }, (_, i) => i.toString(2).padStart(4, '0'))

/* ───────────── i2-2: the step h for E = {q > 0 : q^n < 2} ───────────── */

export const X_MIN = 0.5
export const X_MAX = 2.5
export const I22_DEFAULT = { x: 1.4, n: 2 as 2 | 3 }
export const ROOT2 = Math.SQRT2
export const ROOT3_2 = Math.cbrt(2)

export const powN = (x: number, n: 2 | 3): number => (n === 2 ? x * x : x * x * x)
export const rootN2 = (n: 2 | 3): number => (n === 2 ? ROOT2 : ROOT3_2)

export type StepKind = 'below' | 'above' | 'exact'
export interface StepInfo {
  kind: StepKind
  xn: number
  /** Step size (undefined when kind = 'exact'). */
  h: number | null
  /** x + h (below) or x − h (above). */
  point: number | null
  pointN: number | null
  /** (x^n + 2)/2, only for kind = 'below'. */
  bound: number | null
  formula: string
}

export function stepInfo(x: number, n: 2 | 3): StepInfo {
  const xn = powN(x, n)
  if (Math.abs(xn - 2) < 1e-12) return { kind: 'exact', xn, h: null, point: null, pointN: null, bound: null, formula: '' }
  if (xn < 2) {
    const h = Math.min(0.5, n === 2 ? (2 - xn) / (2 * (2 * x + 1)) : (2 - xn) / (2 * (3 * x * x + 3 * x + 1)))
    const p = x + h
    return {
      kind: 'below',
      xn,
      h,
      point: p,
      pointN: powN(p, n),
      bound: (xn + 2) / 2,
      formula: n === 2 ? 'h = min(1/2, (2 − x²) / (2(2x + 1)))' : 'h = min(1/2, (2 − x³) / (2(3x² + 3x + 1)))',
    }
  }
  const h = n === 2 ? (xn - 2) / (2 * x) : (xn - 2) / (3 * x * x)
  const p = x - h
  return { kind: 'above', xn, h, point: p, pointN: powN(p, n), bound: null, formula: n === 2 ? 'h = (x² − 2) / (2x)' : 'h = (x³ − 2) / (3x²)' }
}

/* ───────────── f2-3: sample points ───────────── */

export const F23_IN_E = [1.4, 1.41, 1.414]
export const F23_UPPER = [1.5, 1.42, 1.415]
export const F23_AXIS: [number, number] = [0, 2.2]
export const F23_ZOOM: [number, number] = [1.4, 1.43]

/* ───────────── f2-4: reflection through 0 ───────────── */

export const F24 = {
  range: [-4, 4] as [number, number],
  aLo: 1,
  aHi: 3, // A = (1, 3]
  b: 0.5,
  supNegA: -1,
  /** −A = [−3, −1). */
  negA: [-3, -1] as [number, number],
}
/** inf A = −sup(−A). */
export const infFromSup = (supNeg: number): number => -supNeg
