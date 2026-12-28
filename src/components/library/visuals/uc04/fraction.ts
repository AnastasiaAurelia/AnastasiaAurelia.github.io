/**
 * Exact rational arithmetic on BigInt (UC04 chapter 3: classification of 3 × 3 systems must never be decided by
 * floating-point round-off). A typed decimal such as 0.3 becomes the fraction 3/10, not the double 0.299999….
 */
export interface Fr {
  n: bigint
  d: bigint
}

const babs = (a: bigint): bigint => (a < 0n ? -a : a)
function gcd(a: bigint, b: bigint): bigint {
  let x = babs(a)
  let y = babs(b)
  while (y) [x, y] = [y, x % y]
  return x
}

export function fr(n: bigint | number, d: bigint | number = 1): Fr {
  let N = BigInt(n)
  let D = BigInt(d)
  if (D === 0n) throw new Error('zero denominator')
  if (D < 0n) {
    N = -N
    D = -D
  }
  const g = gcd(N, D) || 1n
  return { n: N / g, d: D / g }
}

/** Decimal number → exact fraction through its (at most 6-decimal) text, so 0.1 is exactly 1/10. */
export function fromDecimal(v: number): Fr {
  const s = Number(v.toFixed(6)).toString()
  if (/e/i.test(s)) return fr(Math.round(v))
  const neg = s.startsWith('-')
  const [i, f = ''] = s.replace('-', '').split('.')
  const num = BigInt(i + f) * (neg ? -1n : 1n)
  return fr(num, 10n ** BigInt(f.length))
}

export const ZERO = fr(0)
export const ONE = fr(1)
export const add = (a: Fr, b: Fr): Fr => fr(a.n * b.d + b.n * a.d, a.d * b.d)
export const sub = (a: Fr, b: Fr): Fr => fr(a.n * b.d - b.n * a.d, a.d * b.d)
export const mul = (a: Fr, b: Fr): Fr => fr(a.n * b.n, a.d * b.d)
export const neg = (a: Fr): Fr => ({ n: -a.n, d: a.d })
export const div = (a: Fr, b: Fr): Fr => {
  if (b.n === 0n) throw new Error('division by zero')
  return fr(a.n * b.d, a.d * b.n)
}
export const isZero = (a: Fr): boolean => a.n === 0n
export const eq = (a: Fr, b: Fr): boolean => a.n === b.n && a.d === b.d
export const toNumber = (a: Fr): number => Number(a.n) / Number(a.d)

/** "−3/4", "5", "0" (true minus sign). */
export function frText(a: Fr): string {
  const t = a.d === 1n ? a.n.toString() : `${a.n}/${a.d}`
  return t.replace('-', '−')
}

/** Reduced row echelon form of an m × n matrix; returns the matrix, the pivot columns and the rank. */
export function rref(M: Fr[][]): { rows: Fr[][]; pivots: number[]; rank: number } {
  const rows = M.map((r) => r.slice())
  const pivots: number[] = []
  const cols = rows[0]?.length ?? 0
  let r = 0
  for (let c = 0; c < cols && r < rows.length; c++) {
    let p = -1
    for (let i = r; i < rows.length; i++) {
      if (!isZero(rows[i][c])) {
        p = i
        break
      }
    }
    if (p < 0) continue
    ;[rows[r], rows[p]] = [rows[p], rows[r]]
    const pv = rows[r][c]
    rows[r] = rows[r].map((x) => div(x, pv))
    for (let i = 0; i < rows.length; i++) {
      if (i !== r && !isZero(rows[i][c])) {
        const f = rows[i][c]
        rows[i] = rows[i].map((x, k) => sub(x, mul(f, rows[r][k])))
      }
    }
    pivots.push(c)
    r++
  }
  return { rows, pivots, rank: pivots.length }
}

/** Basis of the null space {x : M x = 0}. */
export function nullSpace(M: Fr[][]): Fr[][] {
  const cols = M[0]?.length ?? 0
  const { rows, pivots } = rref(M)
  const free = Array.from({ length: cols }, (_, c) => c).filter((c) => !pivots.includes(c))
  return free.map((f) => {
    const x: Fr[] = Array.from({ length: cols }, () => ZERO)
    x[f] = ONE
    pivots.forEach((pc, i) => {
      x[pc] = neg(rows[i][f])
    })
    return x
  })
}

export function det3Fr(A: Fr[][]): Fr {
  const t = (a: number, b: number, c: number): Fr => mul(mul(A[0][a], A[1][b]), A[2][c])
  return sub(add(add(t(0, 1, 2), t(1, 2, 0)), t(2, 0, 1)), add(add(t(0, 2, 1), t(1, 0, 2)), t(2, 1, 0)))
}

export const crossFr = (a: Fr[], b: Fr[]): Fr[] => [sub(mul(a[1], b[2]), mul(a[2], b[1])), sub(mul(a[2], b[0]), mul(a[0], b[2])), sub(mul(a[0], b[1]), mul(a[1], b[0]))]
