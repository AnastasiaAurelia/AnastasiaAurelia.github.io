/** UC06 chapter 3 — pure maths for f3-1 … f3-4, i3-1 (the density machine) and i3-2 (Cantor's diagonal on decimals). */
import { fr, fromDecimal, mul, neg, sub, toNumber, type Fr } from '../uc04/fraction'

/* ───────────── shared helpers ───────────── */

const clean = (v: number): number => Number(v.toFixed(10))
const floorDiv = (a: bigint, b: bigint): bigint => {
  // b > 0
  const q = a / b
  return a % b !== 0n && a < 0n ? q - 1n : q
}
const frFloor = (a: Fr): bigint => floorDiv(a.n, a.d)
/** Sign of a − b for fractions. */
const frCmp = (a: Fr, b: Fr): number => {
  const d = sub(a, b).n
  return d > 0n ? 1 : d < 0n ? -1 : 0
}

/* ───────────── f3-1: the Archimedean steps ───────────── */

export const F31 = { x: 0.7, y: 4.5 }

/** Smallest natural n with n·x > y (x > 0), by exact decimal arithmetic. */
export function archimedeanN(x: number, y: number): number {
  const fx = fromDecimal(x)
  const fy = fromDecimal(y)
  if (fy.n < 0n) return 1
  return Number(frFloor(mul(fy, fr(fx.d, fx.n)))) + 1
}
export const multiples = (x: number, n: number): number[] => Array.from({ length: n }, (_, k) => clean((k + 1) * x))

/* ───────────── f3-2: the supremum test for {1 − 1/n} ───────────── */

export const elementA = (n: number): number => 1 - 1 / n
/** First n with 1/n < ε, i.e. first element of {1 − 1/n} inside (1 − ε, 1]. */
export function firstInBand(eps: number): number {
  const e = fromDecimal(eps)
  return Number(floorDiv(e.d, e.n)) + 1
}
export const F32_PANELS = [
  { eps: 0.15, n: 7, value: 6 / 7 },
  { eps: 0.05, n: 21, value: 20 / 21 },
]

/* ───────────── f3-3: absolute value ───────────── */

export function absFacts(x: number, y: number) {
  return { ax: Math.abs(x), ay: Math.abs(y), dist: Math.abs(x - y), sum: x + y, absSum: Math.abs(x + y), sumAbs: Math.abs(x) + Math.abs(y), rev: Math.abs(Math.abs(x) - Math.abs(y)) }
}

/* ───────────── f3-4: open and not open ───────────── */

export const F34_POINTS = [0.1, 0.5, 0.9, 0.97]
/** Room at x inside (0, 1): ε = min(x, 1 − x). */
export const roomIn01 = (x: number): number => clean(Math.min(x, 1 - x))
export const F34_U = [1, 2, 3, 4, 5].map((n) => ({ n, hi: clean(1 + 1 / n) }))

/* ───────────── i3-1: the density machine ───────────── */

/** A real number with whatever exact information we have (a rational value, or "exactly √2"). */
export interface Real {
  v: number
  q?: Fr
  sqrt2?: true
}
export const ratReal = (n: bigint | number, d: bigint | number = 1): Real => {
  const q = fr(n, d)
  return { v: toNumber(q), q }
}
export const decReal = (v: number): Real => ({ v, q: fromDecimal(v) })
export const SQRT2: Real = { v: Math.SQRT2, sqrt2: true }
export const SQRT3: Real = { v: Math.sqrt(3) }
export const PI: Real = { v: Math.PI }

const negReal = (a: Real): Real => ({ v: -a.v, q: a.q ? neg(a.q) : undefined })
/** a − √2, exactly 0 when a is exactly √2. */
const minusSqrt2 = (a: Real): Real => (a.sqrt2 ? ratReal(0) : { v: a.v - Math.SQRT2 })

export interface Preset {
  id: string
  label: string
  x: Real
  y: Real
}
export const PRESETS: Preset[] = [
  { id: 'p1', label: '√2 and 10/7', x: SQRT2, y: ratReal(10, 7) },
  { id: 'p2', label: '−√3 and −1.7', x: { v: -Math.sqrt(3) }, y: decReal(-1.7) },
  { id: 'p3', label: '3.14 and π', x: decReal(3.14), y: PI },
  { id: 'p4', label: '0.333 and 1/3', x: decReal(0.333), y: ratReal(1, 3) },
]

export interface ChainItem {
  label: string
  lhs: number
  rhs: number
  /** Relation between lhs and rhs ('<' or '≤' or the two-sided x < r < y rendered by the component). */
  rel: '<' | '≤'
  ok: boolean
}

export interface DensityOk {
  status: 'ok'
  case: 1 | 2 | 3
  gap: number
  /** Case 1 has no n, m. */
  n: number | null
  nGap: number | null
  nx: number | null
  m: number | null
  r: Fr
  rVal: number
  chain: ChainItem[]
  /** x < r < y verified. */
  inside: boolean
  tiny: boolean
  window: [number, number]
  ticks: number[]
  thinned: boolean
  /** The interval whose grid is drawn on the secondary line in Case 3: (−y, −x). */
  reflected: [number, number] | null
  internalError: boolean
}
export type DensityResult = { status: 'order' } | DensityOk

const NOT_BOTH = (x: Real, y: Real) => !(x.q && y.q)

interface Case2 {
  gap: number
  n: number
  nGap: number
  nx: number
  m: number
  r: Fr
  chain: ChainItem[]
  tiny: boolean
}

/** The proof's algorithm for 0 ≤ x < y. */
function case2(x: Real, y: Real): Case2 {
  const gap = y.v - x.v
  const exact = !NOT_BOTH(x, y)
  let nBig: bigint
  if (exact) {
    const g = sub(y.q!, x.q!)
    nBig = floorDiv(g.d, g.n) + 1n
  } else {
    nBig = BigInt(Math.floor(1 / gap)) + 1n
  }
  const n = Number(nBig)
  const mBig = x.q ? frFloor(mul(fr(nBig), x.q)) + 1n : BigInt(Math.floor(n * x.v)) + 1n
  const m = Number(mBig)
  const r = fr(mBig, nBig)
  const nx = n * x.v
  const nGap = n * gap
  const eps = 1e-9
  let chain: ChainItem[]
  if (exact) {
    const nxF = mul(fr(nBig), x.q!)
    const nyF = mul(fr(nBig), y.q!)
    const nx1 = fr(nxF.n + nxF.d, nxF.d)
    chain = [
      { label: 'nx < m', lhs: nx, rhs: m, rel: '<', ok: frCmp(nxF, fr(mBig)) < 0 },
      { label: 'm ≤ nx + 1', lhs: m, rhs: nx + 1, rel: '≤', ok: frCmp(fr(mBig), nx1) <= 0 },
      { label: 'nx + 1 < ny', lhs: nx + 1, rhs: n * y.v, rel: '<', ok: frCmp(nx1, nyF) < 0 },
    ]
  } else {
    chain = [
      { label: 'nx < m', lhs: nx, rhs: m, rel: '<', ok: nx < m + eps },
      { label: 'm ≤ nx + 1', lhs: m, rhs: nx + 1, rel: '≤', ok: m <= nx + 1 + eps },
      { label: 'nx + 1 < ny', lhs: nx + 1, rhs: n * y.v, rel: '<', ok: nx + 1 < n * y.v + eps },
    ]
  }
  return { gap, n, nGap, nx, m, r, chain, tiny: gap < 1e-6 }
}

const GRID_LIMIT = 400

/** Run the three-case algorithm of Theorem 3.3 on (x, y). */
export function density(x: Real, y: Real): DensityResult {
  if (!(x.v < y.v) || (x.q && y.q && frCmp(x.q, y.q) >= 0)) return { status: 'order' }
  const gap = y.v - x.v
  const window: [number, number] = [x.v - 0.6 * gap, y.v + 0.6 * gap]
  const neg0 = x.q ? x.q.n < 0n : x.v < 0
  const pos0 = y.q ? y.q.n > 0n : y.v > 0
  if (neg0 && pos0) {
    return { status: 'ok', case: 1, gap, n: null, nGap: null, nx: null, m: null, r: fr(0), rVal: 0, chain: [], inside: true, tiny: false, window, ticks: [], thinned: false, reflected: null, internalError: false }
  }
  const reflect = y.q ? y.q.n <= 0n : y.v <= 0
  const c = reflect ? case2(negReal(y), negReal(x)) : case2(x, y)
  const r = reflect ? neg(c.r) : c.r
  const rVal = toNumber(r)
  const insideExact = x.q && y.q ? frCmp(x.q, r) < 0 && frCmp(r, y.q) < 0 : rVal > x.v - 1e-12 && rVal < y.v + 1e-12
  const chain: ChainItem[] = [...c.chain]
  const chainOk = chain.every((k) => k.ok) && insideExact
  // grid ticks k/n in the window
  let ticks: number[] = []
  let thinned = false
  if (!c.tiny) {
    const kLo = Math.ceil(window[0] * c.n - 1e-9)
    const kHi = Math.floor(window[1] * c.n + 1e-9)
    if (kHi - kLo + 1 > GRID_LIMIT) {
      thinned = true
      const k0 = Math.round(rVal * c.n)
      for (let k = k0 - 3; k <= k0 + 3; k++) ticks.push(k / c.n)
    } else {
      for (let k = kLo; k <= kHi; k++) ticks.push(k / c.n)
    }
    ticks = ticks.filter((t) => t >= window[0] - 1e-12 && t <= window[1] + 1e-12)
  }
  return {
    status: 'ok',
    case: reflect ? 3 : 2,
    gap,
    n: c.n,
    nGap: c.nGap,
    nx: c.nx,
    m: c.m,
    r,
    rVal,
    chain,
    inside: insideExact,
    tiny: c.tiny,
    window,
    ticks,
    thinned,
    reflected: reflect ? [-y.v, -x.v] : null,
    internalError: !chainOk,
  }
}

export interface IrrationalResult {
  xs: Real
  ys: Real
  inner: DensityOk
  sVal: number
  /** The irrational number s = r′ + √2 lies in (x, y). */
  inside: boolean
}

/** Irrational mode: run the algorithm on (x − √2, y − √2) and shift back (Theorem 3.10). */
export function irrationalShift(x: Real, y: Real): IrrationalResult | null {
  const xs = minusSqrt2(x)
  const ys = minusSqrt2(y)
  const inner = density(xs, ys)
  if (inner.status !== 'ok') return null
  const sVal = inner.rVal + Math.SQRT2
  return { xs, ys, inner, sVal, inside: sVal > x.v && sVal < y.v }
}

export const fracText = (r: Fr): string => (r.d === 1n ? `${r.n}` : `${r.n}/${r.d}`)

/** Significant-digit formatter with a true minus. */
export function sig(v: number, digits = 8): string {
  if (!Number.isFinite(v)) return '—'
  return String(Number(v.toPrecision(digits))).replace('-', '−')
}

/* ───────────── i3-2: Cantor's diagonal on decimals ───────────── */

export const ROWS = 6
export const COLS = 8
export type Digits = number[][]
export type Rule = 'course' | 'student'

export const WORKED: Digits = [
  [3, 3, 3, 3, 3, 3, 3, 3],
  [4, 9, 9, 9, 9, 9, 9, 9],
  [1, 4, 1, 5, 9, 2, 6, 5],
  [1, 4, 2, 8, 5, 7, 1, 4],
  [4, 1, 4, 2, 1, 3, 5, 6],
  [1, 1, 1, 1, 1, 1, 1, 1],
]
export const ALL_ONES: Digits = Array.from({ length: ROWS }, () => Array(COLS).fill(1))
/** Row 1 = 0 9 9 9 9 9 9 9; row n (n ≥ 2) = n nines, then 7, then 9s, truncated to 8 digits. */
export const EX316: Digits = Array.from({ length: ROWS }, (_, i) => {
  if (i === 0) return [0, 9, 9, 9, 9, 9, 9, 9]
  const n = i + 1
  return Array.from({ length: COLS }, (_, j) => (j === n ? 7 : 9))
})

export const cloneDigits = (D: Digits): Digits => D.map((r) => [...r])
export const diagDigits = (D: Digits): number[] => Array.from({ length: ROWS }, (_, i) => D[i][i])
export const ruleDigit = (d: number, rule: Rule): number => (rule === 'course' ? (d === 1 ? 2 : 1) : (d + 1) % 10)
export const yDigits = (D: Digits, rule: Rule): number[] => diagDigits(D).map((d) => ruleDigit(d, rule))
export const digitsText = (xs: number[]): string => xs.join('')

/** E_6 = 0.e1…e6 and E_6 + 10⁻⁶ as 6-decimal strings (integer arithmetic, no rounding). */
export function rangeText(e: number[]): { lo: string; hi: string } {
  const E = BigInt(e.join(''))
  const pad = (v: bigint) => `0.${v.toString().padStart(6, '0')}`
  return { lo: pad(E), hi: pad(E + 1n) }
}

/** Write y's six digits into columns 1–6 of row k (0-based), keeping columns 7–8. */
export function copyYIntoRow(D: Digits, y: number[], k: number): Digits {
  const out = cloneDigits(D)
  for (let j = 0; j < ROWS; j++) out[k][j] = y[j]
  return out
}

export interface Chip {
  row: number
  d: number
  e: number
  differs: boolean
}
export const chips = (D: Digits, rule: Rule): Chip[] => {
  const d = diagDigits(D)
  const e = yDigits(D, rule)
  return d.map((v, i) => ({ row: i, d: v, e: e[i], differs: v !== e[i] }))
}

export const hasZeroOrNine = (y: number[]): boolean => y.some((v) => v === 0 || v === 9)
export const rowAllZero = (r: number[]): boolean => r.every((v) => v === 0)
/** The Exercise 3.16 situation: y = 0.100000… against x(1) = 0.0999…. */
export function isEx316Case(D: Digits, y: number[]): boolean {
  return digitsText(y) === '100000' && digitsText(D[0]) === '09999999'
}
