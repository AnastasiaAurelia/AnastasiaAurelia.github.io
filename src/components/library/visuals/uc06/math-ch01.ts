/** UC06 chapter 1 — pure maths for f1-1 … f1-4, i1-1, i1-2 (sets, functions, Cantor–Schröder–Bernstein, prime-exponent bijection). */

/* ───────────── f1-1: two sets in a universe of twelve ───────────── */

export const U12 = Array.from({ length: 12 }, (_, i) => i + 1)
export const SET_A = [2, 4, 6, 8, 10, 12]
export const SET_B = [3, 6, 9, 12]
export type Region4 = 'neither' | 'aOnly' | 'bOnly' | 'both'

export function region4(n: number): Region4 {
  const a = SET_A.includes(n)
  const b = SET_B.includes(n)
  return a && b ? 'both' : a ? 'aOnly' : b ? 'bOnly' : 'neither'
}

/** The elements of U lying in each of the four regions, in increasing order. */
export function regions4(): Record<Region4, number[]> {
  const out: Record<Region4, number[]> = { neither: [], aOnly: [], bOnly: [], both: [] }
  for (const n of U12) out[region4(n)].push(n)
  return out
}

/** (A ∪ B)^c and A^c ∩ B^c computed independently (De Morgan's first law). */
export function deMorganSets(): { left: number[]; right: number[] } {
  const left = U12.filter((n) => !(SET_A.includes(n) || SET_B.includes(n)))
  const right = U12.filter((n) => !SET_A.includes(n) && !SET_B.includes(n))
  return { left, right }
}

export const braces = (xs: number[]): string => (xs.length ? `{${xs.join(', ')}}` : '∅')

/* ───────────── i1-1: identities on the eight regions of three sets ───────────── */

export type Pattern = readonly [0 | 1, 0 | 1, 0 | 1]
/** Region index 0..7 ↔ pattern (a, b, c) with a the most significant bit. */
export const PATTERNS: Pattern[] = Array.from({ length: 8 }, (_, i) => [(i >> 2) & 1, (i >> 1) & 1, i & 1] as unknown as Pattern)

/** "A B^c C" style label for a membership pattern (used in the cells and in the status line). */
export const patternText = (p: Pattern): string => `${p[0] ? 'A' : 'A^c'} ${p[1] ? 'B' : 'B^c'} ${p[2] ? 'C' : 'C^c'}`

type Pred = (a: boolean, b: boolean, c: boolean) => boolean
export interface Identity {
  id: number
  lhs: string
  rhs: string
  holds: boolean
  left: Pred
  right: Pred
}

export const IDENTITIES: Identity[] = [
  { id: 1, lhs: '(B ∪ C)^c', rhs: 'B^c ∩ C^c', holds: true, left: (_a, b, c) => !(b || c), right: (_a, b, c) => !b && !c },
  { id: 2, lhs: '(B ∩ C)^c', rhs: 'B^c ∪ C^c', holds: true, left: (_a, b, c) => !(b && c), right: (_a, b, c) => !b || !c },
  { id: 3, lhs: 'A \\ (B ∪ C)', rhs: '(A \\ B) ∩ (A \\ C)', holds: true, left: (a, b, c) => a && !(b || c), right: (a, b, c) => a && !b && a && !c },
  { id: 4, lhs: 'A \\ (B ∩ C)', rhs: '(A \\ B) ∪ (A \\ C)', holds: true, left: (a, b, c) => a && !(b && c), right: (a, b, c) => (a && !b) || (a && !c) },
  { id: 5, lhs: 'A ∩ (B ∪ C)', rhs: '(A ∩ B) ∪ (A ∩ C)', holds: true, left: (a, b, c) => a && (b || c), right: (a, b, c) => (a && b) || (a && c) },
  { id: 6, lhs: 'A ∪ (B ∩ C)', rhs: '(A ∪ B) ∩ (A ∪ C)', holds: true, left: (a, b, c) => a || (b && c), right: (a, b, c) => (a || b) && (a || c) },
  { id: 7, lhs: 'A \\ (B ∩ C)', rhs: '(A \\ B) ∩ (A \\ C)', holds: false, left: (a, b, c) => a && !(b && c), right: (a, b, c) => a && !b && a && !c },
]

export interface IdentityResult {
  left: boolean[]
  right: boolean[]
  leftCount: number
  rightCount: number
  differ: number[]
}

/** Region-by-region truth of both sides of identity `id` (1–7). */
export function evalIdentity(id: number): IdentityResult {
  const I = IDENTITIES.find((x) => x.id === id) ?? IDENTITIES[0]
  const left = PATTERNS.map((p) => I.left(!!p[0], !!p[1], !!p[2]))
  const right = PATTERNS.map((p) => I.right(!!p[0], !!p[1], !!p[2]))
  const differ = PATTERNS.map((_, i) => i).filter((i) => left[i] !== right[i])
  return { left, right, leftCount: left.filter(Boolean).length, rightCount: right.filter(Boolean).length, differ }
}

/** Status line exactly as the spec words it. */
export function identityStatus(r: IdentityResult): string {
  if (r.differ.length === 0) return 'Same on all 8 regions: the identity holds for all sets'
  return `Differs on ${r.differ.length} region(s): ${r.differ.map((i) => patternText(PATTERNS[i])).join(', ')}`
}

/* ───────────── f1-2: arrow diagrams ───────────── */

export interface ArrowPanel {
  title: string
  domain: string[]
  codomain: string[]
  map: number[] // index in codomain for each domain element
}
export const ARROW_PANELS: ArrowPanel[] = [
  { title: 'injective, not surjective', domain: ['1', '2', '3'], codomain: ['a', 'b', 'c', 'd'], map: [0, 1, 2] },
  { title: 'surjective, not injective', domain: ['1', '2', '3', '4'], codomain: ['a', 'b', 'c'], map: [0, 0, 1, 2] },
  { title: 'bijective', domain: ['1', '2', '3'], codomain: ['a', 'b', 'c'], map: [1, 2, 0] },
  { title: 'neither', domain: ['1', '2', '3'], codomain: ['a', 'b', 'c'], map: [0, 0, 1] },
]

export function analyzeMap(p: ArrowPanel): { injective: boolean; surjective: boolean; hits: number[]; doubled: number[]; missed: number[] } {
  const hits = p.codomain.map((_, j) => p.map.filter((t) => t === j).length)
  const doubled = hits.flatMap((h, j) => (h >= 2 ? [j] : []))
  const missed = hits.flatMap((h, j) => (h === 0 ? [j] : []))
  return { injective: doubled.length === 0, surjective: missed.length === 0, hits, doubled, missed }
}

/* ───────────── f1-3: Cantor–Schröder–Bernstein for f(n) = 2n, g(m) = 3m ───────────── */

/** x ∈ X iff x = j·6^k with k ≥ 0 and 3 ∤ j. */
export function inX(x: number): boolean {
  let y = x
  for (;;) {
    if (y % 3 !== 0) return true
    if (y % 6 !== 0) return false
    y /= 6
  }
}

/** h(x) = 2x on X, x/3 off X. */
export const hCSB = (x: number): number => (inX(x) ? 2 * x : x / 3)

/** The unique x (any size) with h(x) = t: t/2 if t is even and t/2 ∈ X, otherwise 3t (which is then outside X). */
export function hInverse(t: number): number {
  if (t % 2 === 0 && inX(t / 2)) return t / 2
  return 3 * t
}

export const CSB_N = 24

/* ───────────── f1-4: three pairings with N ───────────── */

export const evenPartner = (n: number): number => 2 * n
export const oddPartner = (n: number): number => 2 * n - 1
export const intPartner = (n: number): number => (n % 2 === 0 ? n / 2 : (1 - n) / 2)

/* ───────────── i1-2: the prime-exponent bijection ───────────── */

export const phi = (e: number): number => (e > 0 ? 2 * e : e === 0 ? 0 : -2 * e - 1)
export const phiInv = (a: number): number => (a % 2 === 0 ? a / 2 : -(a + 1) / 2)

/** Prime factorisation by trial division: [prime, exponent] ascending. n ≥ 1 (n = 1 gives []). */
export function factorize(n: number): [number, number][] {
  const out: [number, number][] = []
  let m = n
  for (let p = 2; p * p <= m; p += p === 2 ? 1 : 2) {
    if (m % p === 0) {
      let e = 0
      while (m % p === 0) {
        m /= p
        e++
      }
      out.push([p, e])
    }
  }
  if (m > 1) out.push([m, 1])
  return out
}

export function gcdNum(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y) [x, y] = [y, x % y]
  return x
}

export const FRAC_MAX = 99999
export const NAT_MAX = 999999999

export interface FracRow {
  prime: number
  e: number
  phi: number
  /** prime^phi(e) as an exact integer. */
  power: bigint
}
export type FracResult =
  | { ok: false; message: string }
  | { ok: true; p: number; d: number; reducedFrom: [number, number] | null; rows: FracRow[]; value: bigint }

const isWhole = (v: number) => Number.isInteger(v)

/** Fraction → natural number. Denominator 0 and out-of-range entries are refused with the spec's wording. */
export function fracToNat(num: number, den: number): FracResult {
  if (isWhole(den) && den === 0) return { ok: false, message: 'A fraction needs a nonzero denominator' }
  if (![num, den].every((v) => isWhole(v) && v >= 1 && v <= FRAC_MAX)) return { ok: false, message: 'Use whole numbers from 1 to 99999' }
  const g = gcdNum(num, den)
  const p = num / g
  const d = den / g
  const rows: FracRow[] = [...factorize(p).map(([q, e]) => [q, e] as [number, number]), ...factorize(d).map(([q, e]) => [q, -e] as [number, number])]
    .sort((a, b) => a[0] - b[0])
    .map(([q, e]) => ({ prime: q, e, phi: phi(e), power: BigInt(q) ** BigInt(phi(e)) }))
  const value = rows.reduce((acc, r) => acc * r.power, 1n)
  return { ok: true, p, d, reducedFrom: g > 1 ? [num, den] : null, rows, value }
}

export interface NatRow {
  prime: number
  a: number
  e: number
}
export type NatResult = { ok: false; message: string } | { ok: true; rows: NatRow[]; p: bigint; d: bigint; isSquare: boolean; one: boolean }

/** Natural number → positive fraction (inverse map). */
export function natToFrac(n: number): NatResult {
  if (!isWhole(n) || n < 1 || n > NAT_MAX) return { ok: false, message: 'Use whole numbers from 1 to 999999999' }
  const rows = factorize(n).map(([prime, a]) => ({ prime, a, e: phiInv(a) }))
  let p = 1n
  let d = 1n
  for (const r of rows) {
    if (r.e > 0) p *= BigInt(r.prime) ** BigInt(r.e)
    else if (r.e < 0) d *= BigInt(r.prime) ** BigInt(-r.e)
  }
  const isSquare = rows.every((r) => r.a % 2 === 0)
  return { ok: true, rows, p, d, isSquare, one: n === 1 }
}

export const I12_DEFAULT = { num: 7, den: 12, n: 450 }
