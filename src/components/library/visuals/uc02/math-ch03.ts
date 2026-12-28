/** UC02 chapter 3 — pure maths for f3-1 … f3-3, i3-1, i3-2 (counting and the discrete uniform law). */

/** Exact C(n, k) for the small n of the chapter's figures (integer arithmetic; n ≤ 60 stays below 2^53 in every step used here). */
export function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  const m = Math.min(k, n - k)
  let r = 1
  for (let i = 1; i <= m; i++) r = (r * (n - m + i)) / i
  return Math.round(r)
}

/* ───────────── f3-1: ordered lists of 3 from {A, B, C, D} ───────────── */

export const LETTERS = ['A', 'B', 'C', 'D'] as const

export interface ListNode {
  id: string
  parent: string | null
  letter?: string
  depth: number
}

/** The tree of f3-1: 1 + 4 + 12 + 24 nodes; ids are the letters chosen so far ('' is the root). */
export function listTree(): ListNode[] {
  const out: ListNode[] = [{ id: '', parent: null, depth: 0 }]
  const grow = (prefix: string, depth: number) => {
    if (depth === 3) return
    for (const l of LETTERS) {
      if (prefix.includes(l)) continue
      const id = prefix + l
      out.push({ id, parent: prefix, letter: l, depth: depth + 1 })
      grow(id, depth + 1)
    }
  }
  grow('', 0)
  return out
}

/* ───────────── f3-2: rooks ───────────── */

export function factorialBig(n: number): bigint {
  let r = 1n
  for (let i = 2n; i <= BigInt(n); i++) r *= i
  return r
}

export const ROOK_CHOICES = [64, 49, 36, 25, 16, 9, 4, 1] as const

export function rookNumbers() {
  const safe = ROOK_CHOICES.reduce((acc, c) => acc * BigInt(c), 1n)
  let all = 1n
  for (let i = 0; i < 8; i++) all *= BigInt(64 - i)
  return { safe, all, ratio: Number(safe) / Number(all) }
}

/** Squares attacked by rooks at the given (col 0–7, row 0–7) positions: any square sharing a row or a column. */
export function attacked(rooks: [number, number][]): boolean[][] {
  const g = Array.from({ length: 8 }, () => new Array<boolean>(8).fill(false)) // g[row][col]
  for (const [c, r] of rooks) {
    for (let i = 0; i < 8; i++) {
      g[r][i] = true
      g[i][c] = true
    }
  }
  return g
}

export const countSafe = (g: boolean[][]) => g.flat().filter((x) => !x).length

/** 1 234 567 style grouping with narrow no-break spaces (the chapter's printed form). */
export function groupDigits(v: bigint | number): string {
  return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f')
}

/* ───────────── f3-3: Pascal's triangle ───────────── */

export function pascalRows(maxN = 8): number[][] {
  const rows: number[][] = [[1]]
  for (let n = 1; n <= maxN; n++) {
    const prev = rows[n - 1]
    rows.push(Array.from({ length: n + 1 }, (_, k) => (k === 0 || k === n ? 1 : prev[k - 1] + prev[k])))
  }
  return rows
}

/* ───────────── i3-1: binomial probabilities ───────────── */

export function binomialPmf(n: number, p: number): number[] {
  const out: number[] = []
  for (let k = 0; k <= n; k++) out.push(choose(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k)) // 0^0 = 1
  return out
}

/** Indices of the largest P(k) (two when they tie to 12 significant digits). */
export function binomialModes(pmf: number[]): number[] {
  const max = Math.max(...pmf)
  return pmf.map((v, k) => [v, k] as const).filter(([v]) => Math.abs(v - max) <= max * 1e-12).map(([, k]) => k)
}

/** "9.766e-4" below 0.001, else 4 decimals; exact zero prints "0". */
export function probText(v: number): string {
  if (v === 0) return '0'
  if (v < 0.001) return v.toExponential(3).replace('e-', 'e−')
  return v.toFixed(4)
}

/* ───────────── i3-2: birthdays ───────────── */

/** Q(m) = P(m people all have different birthdays among d equally likely days), by the running product; m = 0…maxM. */
export function birthdayQ(d: number, maxM: number): number[] {
  const q = [1]
  for (let m = 1; m <= maxM; m++) q.push(m > d ? 0 : q[m - 1] * ((d - (m - 1)) / d))
  return q
}

/** Smallest m with S(m) = 1 − Q(m) ≥ 1/2, searched up to d + 1 (always found there); null only if absent. */
export function birthdayThreshold(d: number): number | null {
  const q = birthdayQ(d, d + 1)
  for (let m = 1; m < q.length; m++) if (1 - q[m] >= 0.5) return m
  return null
}

export const pairs = (n: number) => (n * (n - 1)) / 2
