/** UC06 chapter 6 — pure maths for f6-1 … f6-4, i6-1 and i6-2 (parity-tested in __tests__/uc06-ch06-math.test.ts). */

const range = (a: number, b: number): number[] => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)

/* ───────────── f6-1: dyadic blocks of the harmonic series ───────────── */

export const harmonic = (n: number): number => range(1, n).reduce((s, k) => s + 1 / k, 0)
/** Block λ: n = 2^(λ−1)+1 … 2^λ. */
export const blockRange = (lambda: number): [number, number] => [2 ** (lambda - 1) + 1, 2 ** lambda]
export const blockSum = (lambda: number): number => {
  const [a, b] = blockRange(lambda)
  return range(a, b).reduce((s, n) => s + 1 / n, 0)
}
/** Lower-estimate rectangle of block λ: width 2^(λ−1) on [2^(λ−1), 2^λ], height 1/2^λ (area exactly 1/2). */
export const blockRect = (lambda: number): { x0: number; x1: number; h: number; area: number } => ({
  x0: 2 ** (lambda - 1),
  x1: 2 ** lambda,
  h: 1 / 2 ** lambda,
  area: (2 ** (lambda - 1)) * (1 / 2 ** lambda),
})

/* ───────────── f6-2: terms 5^n/n! ───────────── */

export function factorialTerms(a: number, N: number): number[] {
  const out = [1]
  for (let n = 1; n <= N; n++) out.push((out[n - 1] * a) / n)
  return out
}
export const F62 = { a: 5, M0: 10, alpha: 0.5, N: 30 } as const
/** Envelope E_n = x_10 (1/2)^(n − 10), n ≥ 10. */
export const envelope62 = (x10: number, n: number): number => x10 * 0.5 ** (n - 10)

/* ───────────── i6-1: ratio and root tests ───────────── */

export type Series61 = 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
export interface Def61 {
  id: Series61
  label: string
  n0: number
  ratioLimit: string
  rootLimit: string
  /** numeric limit L used for the dashed line (null if it does not exist or is infinite) */
  L: number | null
  /** text of the dashed-line label */
  Ltext: string | null
  sum: number | null
}

export const SERIES61: Def61[] = [
  { id: 'A', label: 'x_n = 5^n / n!', n0: 0, ratioLimit: '0', rootLimit: '0', L: 0, Ltext: 'L = 0', sum: Math.exp(5) },
  { id: 'B', label: 'x_n = n·2^n / ((n² + 1)·3^(n−1))', n0: 1, ratioLimit: '2/3', rootLimit: '2/3', L: 2 / 3, Ltext: 'L = 2/3', sum: 2.119 },
  { id: 'C', label: 'x_n = (n / (2n + 1))^n', n0: 1, ratioLimit: '1/2', rootLimit: '1/2', L: 0.5, Ltext: 'L = 1/2', sum: 0.64976 },
  { id: 'D', label: 'x_n = 2^((−1)^n − n)', n0: 1, ratioLimit: 'does not exist (ratios alternate 2 and 1/8)', rootLimit: '1/2', L: 0.5, Ltext: 'root limit 1/2', sum: 1 },
  { id: 'E', label: 'x_n = 1/n^p', n0: 1, ratioLimit: '1', rootLimit: '1', L: 1, Ltext: 'L = 1', sum: null },
  { id: 'F', label: 'x_n = n! / 10^n', n0: 1, ratioLimit: '∞', rootLimit: '∞', L: null, Ltext: null, sum: null },
]

/** ln n! by exact summation (integers only; n ≤ a few hundred here). */
function lnFact(n: number): number {
  let s = 0
  for (let k = 2; k <= n; k++) s += Math.log(k)
  return s
}

/** ln |x_n| computed with logarithms (no overflow). */
export function logTerm(k: Series61, n: number, p: number): number {
  switch (k) {
    case 'A':
      return n * Math.log(5) - lnFact(n)
    case 'B':
      return Math.log(n) + n * Math.log(2) - Math.log(n * n + 1) - (n - 1) * Math.log(3)
    case 'C':
      return n * Math.log(n / (2 * n + 1))
    case 'D':
      return ((n % 2 === 0 ? 1 : -1) - n) * Math.log(2)
    case 'E':
      return -p * Math.log(n)
    case 'F':
      return lnFact(n) - n * Math.log(10)
  }
}

export interface Run61 {
  n0: number
  n: number[]
  /** r_n = |x_(n+1)/x_n| for n0 ≤ n ≤ N */
  r: number[]
  /** ρ_n = |x_n|^(1/n) for max(n0, 1) ≤ n ≤ N, aligned with `rhoN` */
  rhoN: number[]
  rho: number[]
  /** partial sums s_n for n0 ≤ n ≤ N, aligned with `n` */
  s: number[]
}

export function run61(k: Series61, N: number, p: number): Run61 {
  const def = SERIES61.find((d) => d.id === k)!
  const n0 = def.n0
  const n = range(n0, N)
  const lg = range(n0, N + 1).map((i) => logTerm(k, i, p))
  const r = n.map((_, i) => Math.exp(lg[i + 1] - lg[i]))
  const rhoN = n.filter((i) => i >= 1)
  const rho = rhoN.map((i) => Math.exp(lg[i - n0] / i))
  const s: number[] = []
  let acc = 0
  n.forEach((_, i) => {
    acc += Math.exp(lg[i])
    s.push(acc)
  })
  return { n0, n, r, rhoN, rho, s }
}

export function verdict61(k: Series61, p: number): string {
  if (k === 'E') return p > 1 ? 'tests silent (L = 1); converges by the p-series theorem' : 'tests silent (L = 1); diverges by the p-series theorem'
  if (k === 'F') return 'diverges (L > 1)'
  return 'converges absolutely (L < 1)'
}

/** Fixed-decimals text with a true minus; "too large to display" for non-finite or absurd values. */
export function fixed(v: number, d: number): string {
  if (!Number.isFinite(v) || Math.abs(v) > 1e15) return 'too large to display'
  return v.toFixed(d).replace('-', '−')
}

/* ───────────── f6-3: alternating harmonic series ───────────── */

export function altPartial(m: number): number {
  let s = 0
  for (let n = 1; n <= m; n++) s += (n % 2 === 1 ? 1 : -1) / n
  return s
}
export const LN2 = Math.LN2

/* ───────────── i6-2: greedy rearrangement of the alternating harmonic series ───────────── */

export interface RearrTerm {
  /** +1 for 1/(2k−1), −1 for −1/(2k) */
  sign: 1 | -1
  denom: number
}

export interface Rearr {
  terms: RearrTerm[]
  /** S_1 … S_N as numbers (6-decimal accurate) */
  S: number[]
}

const gcd = (a: bigint, b: bigint): bigint => {
  let x = a < 0n ? -a : a
  let y = b < 0n ? -b : b
  while (y) [x, y] = [y, x % y]
  return x
}

/**
 * Greedy rule (Lebl, Example 2.6.4): the first term is +1; then, if the current sum S ≤ L take the next unused positive
 * term, otherwise the next unused negative term. The comparison is done in exact rational arithmetic (L is a
 * multiple of 1/20) so that a partial sum exactly equal to L takes a positive term.
 */
export function rearrange(L: number, N: number): Rearr {
  const L20 = BigInt(Math.round(L * 20)) // L = L20 / 20
  const terms: RearrTerm[] = []
  const S: number[] = []
  let num = 0n
  let den = 1n
  let pos = 0
  let neg = 0
  for (let i = 0; i < N; i++) {
    const takePos = i === 0 || 20n * num <= L20 * den
    let t: RearrTerm
    if (takePos) {
      pos++
      t = { sign: 1, denom: 2 * pos - 1 }
    } else {
      neg++
      t = { sign: -1, denom: 2 * neg }
    }
    terms.push(t)
    const d = BigInt(t.denom)
    num = num * d + BigInt(t.sign) * den
    den = den * d
    const g = gcd(num, den)
    if (g > 1n) {
      num /= g
      den /= g
    }
    // 9-decimal fixed-point of num/den, then to a double
    const scaled = (num * 1_000_000_000n) / den
    S.push(Number(scaled) / 1e9)
  }
  return { terms, S }
}

export interface RearrStats {
  posCount: number
  posMaxDenom: number | null
  negCount: number
  negMaxDenom: number | null
  last: RearrTerm
  crossed: boolean
}

export function rearrStats(r: Rearr, N: number, L: number): RearrStats {
  const used = r.terms.slice(0, N)
  const pos = used.filter((t) => t.sign === 1)
  const neg = used.filter((t) => t.sign === -1)
  let crossed = false
  for (let i = 0; i + 1 < N; i++) if (r.S[i] <= L !== r.S[i + 1] <= L) crossed = true
  return {
    posCount: pos.length,
    posMaxDenom: pos.length ? pos[pos.length - 1].denom : null,
    negCount: neg.length,
    negMaxDenom: neg.length ? neg[neg.length - 1].denom : null,
    last: used[used.length - 1],
    crossed,
  }
}

export const fracText = (t: RearrTerm): string => `${t.sign === 1 ? '+' : '−'}${t.denom === 1 ? '1' : `1/${t.denom}`}`

/* ───────────── f6-4: convergence sets ───────────── */

export type EndKind = 'abs' | 'cond' | 'div'
export interface PowerRow {
  id: number
  series: string
  centre: number
  /** radius ρ, or Infinity */
  radius: number
  axis: [number, number]
  /** left / right endpoint behaviour (null when the radius is 0 or ∞) */
  left: EndKind | null
  right: EndKind | null
  rho: string
  set: string
}

export const POWER_ROWS: PowerRow[] = [
  { id: 1, series: 'Σ x^n  (n ≥ 0)', centre: 0, radius: 1, axis: [-2.5, 2.5], left: 'div', right: 'div', rho: 'ρ = 1', set: 'converges on (−1, 1); both endpoints diverge' },
  { id: 2, series: 'Σ x^n/n²  (n ≥ 1)', centre: 0, radius: 1, axis: [-2.5, 2.5], left: 'abs', right: 'abs', rho: 'ρ = 1', set: 'converges absolutely on [−1, 1]' },
  { id: 3, series: 'Σ (x+2)^n/(√n·3^n)  (n ≥ 1)', centre: -2, radius: 3, axis: [-7, 3], left: 'cond', right: 'div', rho: 'ρ = 3', set: 'converges on [−5, 1), absolutely on (−5, 1); conditional at x = −5, diverges at x = 1' },
  { id: 4, series: 'Σ (x−4)^n/n!  (n ≥ 0)', centre: 4, radius: Infinity, axis: [-1, 9], left: null, right: null, rho: 'ρ = ∞', set: 'converges absolutely for every real x' },
  { id: 5, series: 'Σ n^n x^n  (n ≥ 1)', centre: 0, radius: 0, axis: [-2.5, 2.5], left: null, right: null, rho: 'ρ = 0', set: 'converges only at x = 0' },
]
