/**
 * Chapter 14 maths — complex vectors and the FFT (figures f14-1, f14-2; interactives i14-1, i14-2).
 * Complex numbers are [re, im] pairs. Parity with the chapter's Python checks is asserted in uc01-ch14-math.test.ts.
 */
import { fmtTrim } from '@/components/library/format'

export type C = [number, number]
export const C0: C = [0, 0]
export const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]]
export const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
export const cconj = (a: C): C => [a[0], -a[1]]
export const cabs2 = (a: C): number => a[0] * a[0] + a[1] * a[1]
export const cabs = (a: C): number => Math.hypot(a[0], a[1])
export const cexp = (theta: number): C => [Math.cos(theta), Math.sin(theta)]

/* ───────────────────────── f14-1: roots of unity ───────────────────────── */

/** W^k for W = e^{2πi/n}. */
export const rootOfUnity = (n: number, k: number): C => cexp((2 * Math.PI * k) / n)

/** The eight eighth roots of 1 and their squares (angles 0°, 90°, 180°, 270°, 0°, …). */
export function eighthRoots(): { k: number; w: C; deg: number; square: C; squareDeg: number }[] {
  return Array.from({ length: 8 }, (_, k) => ({ k, w: rootOfUnity(8, k), deg: 45 * k, square: rootOfUnity(8, 2 * k), squareDeg: (90 * k) % 360 }))
}

/** Which fourth root (index 0…3: 1, i, −1, −i) the square of W^k lands on. */
export const squareTarget = (k: number): number => (2 * k) % 8 / 2

export const FOURTH_ROOT_LABELS = ['1', 'i', '−1', '−i']

/* ───────────────────────── f14-2: F8 = S8 S4 S2 P ───────────────────────── */

export type CM = C[][]
const zeros = (n: number): CM => Array.from({ length: n }, () => Array.from({ length: n }, () => [0, 0] as C))
export const identity = (n: number): CM => zeros(n).map((r, i) => r.map((_, j) => (i === j ? ([1, 0] as C) : ([0, 0] as C))))

export function matmul(a: CM, b: CM): CM {
  const n = a.length
  const out = zeros(n)
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) out[i][j] = cadd(out[i][j], cmul(a[i][k], b[k][j]))
  return out
}

/** Fourier matrix F_n with entries W^{jk}, W = e^{2πi/n}. */
export const fourier = (n: number): CM => Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, k) => rootOfUnity(n, (j * k) % n)))

/**
 * Block-diagonal matrix of size `n` made of copies of the butterfly [[I_m, D_m], [I_m, −D_m]] of size 2m,
 * where D_m = diag(1, w, …, w^{m−1}) and w = e^{2πi/(2m)} (so n/(2m) copies; for m = 1 the butterfly is F_2).
 */
export function butterfly(n: number, blockSize: number): CM {
  const m = blockSize / 2
  const out = zeros(n)
  for (let b = 0; b < n; b += blockSize) {
    for (let j = 0; j < m; j++) {
      const w = rootOfUnity(blockSize, j)
      out[b + j][b + j] = [1, 0]
      out[b + j][b + j + m] = w
      out[b + j + m][b + j] = [1, 0]
      out[b + j + m][b + j + m] = [-w[0], -w[1]]
    }
  }
  return out
}

/** Bit-reversal order for n = 2^p: 0, 4, 2, 6, 1, 5, 3, 7 for n = 8. */
export function bitReversal(n: number): number[] {
  const p = Math.round(Math.log2(n))
  return Array.from({ length: n }, (_, i) => {
    let r = 0
    for (let b = 0; b < p; b++) if (i & (1 << b)) r |= 1 << (p - 1 - b)
    return r
  })
}

/** Permutation matrix whose row i picks component perm[i]. */
export function permutationMatrix(perm: number[]): CM {
  const out = zeros(perm.length)
  perm.forEach((c, i) => {
    out[i][c] = [1, 0]
  })
  return out
}

export interface Factor142 {
  id: 'F8' | 'S8' | 'S4' | 'S2' | 'P'
  /** Title prefix used between panels ("=", "×"). */
  op: string
  name: string
  m: CM
  /** Block size of the butterfly (for twiddle positions) or 0. */
  block: number
  label: string
  /** Multiplications by D entries this factor performs. */
  mults: number
}

export function factors142(): Factor142[] {
  return [
    { id: 'F8', op: '', name: 'F₈', m: fourier(8), block: 0, label: 'F₈: 64 nonzero entries', mults: 64 },
    { id: 'S8', op: '=', name: 'S₈', m: butterfly(8, 8), block: 8, label: 'S₈: 16 nonzero entries, 4 multiplications', mults: 4 },
    { id: 'S4', op: '×', name: 'S₄', m: butterfly(8, 4), block: 4, label: 'S₄: 16 nonzero entries, 2 + 2 multiplications', mults: 4 },
    { id: 'S2', op: '×', name: 'S₂', m: butterfly(8, 2), block: 2, label: 'S₂: 16 nonzero entries, 4 × 1 multiplications by W⁰ = 1', mults: 4 },
    { id: 'P', op: '×', name: 'P', m: permutationMatrix(bitReversal(8)), block: 0, label: 'P: bit-reversal permutation, no arithmetic', mults: 0 },
  ]
}

export const nonzeroCount = (m: CM): number => m.flat().filter((z) => cabs(z) > 1e-12).length

/** Is cell (i, j) of a butterfly factor in a twiddle position (the right-hand half of its block)? */
export const isTwiddleCell = (block: number, j: number): boolean => block > 0 && j % block >= block / 2

/** Exponent m such that z = W^m (W = e^{2πi/8}), or null when z is not a power of W. */
export function powerOfW8(z: C): number | null {
  for (let m = 0; m < 8; m++) {
    const w = rootOfUnity(8, m)
    if (Math.abs(w[0] - z[0]) < 1e-9 && Math.abs(w[1] - z[1]) < 1e-9) return m
  }
  return null
}

const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷']
/**
 * Text of a matrix entry in the sparsity diagrams (W = e^{2πi/8}); null for a zero entry.
 * Plain mode names every entry W^m (m = 0…7, so −W³ = W⁷). `signed` writes the upper half-turn powers as a sign
 * times a power with exponent below 4 ("−W³" instead of "W⁷"), as the butterfly factors S₈, S₄, S₂ are written.
 */
export function entryText(z: C, signed = false): string | null {
  if (cabs(z) < 1e-12) return null
  const m = powerOfW8(z)
  if (m === 0) return '1'
  if (m === 4) return '−1'
  if (m === null) return 'z'
  return signed && m > 4 ? `−W${SUP[m - 4]}` : `W${SUP[m]}`
}

/** Complex multiplications: the direct product costs n², the FFT (n/2)·log₂ n. */
export const fftCount = (n: number): number => (n / 2) * Math.round(Math.log2(n))

/* ───────────────────────── i14-1: conjugate or not ───────────────────────── */

export const innerH = (y: C[], x: C[]): C => y.reduce<C>((s, yk, k) => cadd(s, cmul(cconj(yk), x[k])), C0)
export const innerT = (y: C[], x: C[]): C => y.reduce<C>((s, yk, k) => cadd(s, cmul(yk, x[k])), C0)
export const normSq = (z: C[]): number => z.reduce((s, zk) => s + cabs2(zk), 0)
export const selfT = (z: C[]): C => innerT(z, z)
export const isZeroVec = (z: C[]): boolean => z.every((zk) => cabs(zk) < 1e-12)

export interface Conj141 {
  yHx: C
  xHy: C
  yTx: C
  yy: number
  xx: number
  yTy: C
  xTx: C
  orthogonal: boolean
  csLeft: number
  csRight: number
  yZero: boolean
  xZero: boolean
}

export function analyze141(y: C[], x: C[]): Conj141 {
  const yHx = innerH(y, x)
  const yy = normSq(y)
  const xx = normSq(x)
  return {
    yHx,
    xHy: innerH(x, y),
    yTx: innerT(y, x),
    yy,
    xx,
    yTy: selfT(y),
    xTx: selfT(x),
    orthogonal: cabs(yHx) < 1e-9,
    csLeft: cabs(yHx),
    csRight: Math.sqrt(yy) * Math.sqrt(xx),
    yZero: isZeroVec(y),
    xZero: isZeroVec(x),
  }
}

/** Why z^T z is not a length: "0", "negative" or "complex"; null when it is a positive real number. */
export function selfTWarning(t: C): '0' | 'negative' | 'complex' | null {
  if (Math.abs(t[1]) > 5e-4) return 'complex'
  if (Math.abs(t[0]) < 5e-4) return '0'
  return t[0] < 0 ? 'negative' : null
}

/** a + bi with at most 3 decimals, trailing zeros dropped, "0" when both parts are below 5e−4. */
export function fmtComplex(z: C): string {
  const re = Math.abs(z[0]) < 5e-4 ? 0 : z[0]
  const im = Math.abs(z[1]) < 5e-4 ? 0 : z[1]
  if (re === 0 && im === 0) return '0'
  const imagText = (v: number) => (Math.abs(v) === 1 ? 'i' : `${fmtTrim(Math.abs(v), 3)}i`)
  if (im === 0) return fmtTrim(re, 3)
  if (re === 0) return `${im < 0 ? '−' : ''}${imagText(im)}`
  return `${fmtTrim(re, 3)} ${im < 0 ? '−' : '+'} ${imagText(im)}`
}

export const I141_PRESETS: { id: string; label: string; n: 2 | 3; y: C[]; x: C[] }[] = [
  { id: 'default', label: '(1, i) and (1, −i)', n: 2, y: [[1, 0], [0, 1], C0], x: [[1, 0], [0, -1], C0] },
  { id: 'ex142', label: 'Worked example 14.2', n: 3, y: [[0, 1], [1, 0], [1, -1]], x: [[1, 1], [2, -1], [0, 3]] },
  { id: 'ztz', label: 'zᵀz = 0 example', n: 2, y: [[3, 0], [0, 3], C0], x: [[3, 0], [0, 3], C0] },
]

/** Parse a typed real number (true minus accepted); null when blank, non-numeric or outside [−5, 5]. */
export function parseComponent(raw: string): number | null {
  const t = raw.replace('−', '-').trim()
  if (t === '') return null
  const v = Number(t)
  return Number.isFinite(v) && v >= -5 && v <= 5 ? v : null
}

/* ───────────────────────── i14-2: counting multiplications ───────────────────────── */

export const I142_DEFAULT_P = 10

/** C(2m) = 2 C(m) + m, C(1) = 0, evaluated up to n = 2^p. */
export function fftCountByRecurrence(p: number): number {
  let c = 0
  let m = 1
  for (let i = 0; i < p; i++) {
    c = 2 * c + m
    m *= 2
  }
  return c
}

export interface Count142 {
  p: number
  n: number
  direct: number
  fft: number
  recurrence: number
  agrees: boolean
  ratio: number
  levels: number
  perLevel: number
}

export function count142(p: number): Count142 {
  const q = Math.min(20, Math.max(1, Math.round(Number.isFinite(p) ? p : 1)))
  const n = 2 ** q
  const fft = (n / 2) * q
  const rec = fftCountByRecurrence(q)
  return { p: q, n, direct: n * n, fft, recurrence: rec, agrees: rec === fft, ratio: (n * n) / fft, levels: q, perLevel: n / 2 }
}

export const groupInt = (v: number): string => v.toLocaleString('en-US', { maximumFractionDigits: 0 })
export const groupDec1 = (v: number): string => v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
