/** UC06 chapter 4 — pure maths for f4-1 … f4-5, i4-1 and i4-2 (parity-tested in __tests__/uc06-ch04-math.test.ts). */

const TOL = 1e-9
/** floor with a tolerance so that quotients that are mathematically integers (3/(4·0.15) = 5) are not floored down. */
export const floorTol = (v: number): number => Math.floor(v + TOL)
const range = (a: number, b: number): number[] => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)

/* ───────────── f4-1 ───────────── */

/** x_n = 1 + (−1)^n / n. */
export const xA = (n: number): number => 1 + (n % 2 === 0 ? 1 : -1) / n
export const F41 = { eps: 0.15, limit: 1, M: 7, N: 30 } as const

/* ───────────── i4-1 ───────────── */

export type Seq41 = 'A' | 'B' | 'C' | 'D' | 'E'
export const SEQ41: { id: Seq41; label: string; latex: string; L: number | null }[] = [
  { id: 'A', label: 'x_n = 1 + (−1)^n/n', latex: 'x_n = 1 + (-1)^n/n', L: 1 },
  { id: 'B', label: 'x_n = (4n² − 1)/(n² + 3n + 2)', latex: 'x_n = (4n^2-1)/(n^2+3n+2)', L: 4 },
  { id: 'C', label: 'x_n = (n + 1)/(n² − 5)', latex: 'x_n = (n+1)/(n^2-5)', L: 0 },
  { id: 'D', label: 'x_n = (n + sin n)/(2n + 1)', latex: 'x_n = (n+\\sin n)/(2n+1)', L: 0.5 },
  { id: 'E', label: 'x_n = (−1)^n (candidate limit L is editable)', latex: 'x_n = (-1)^n', L: null },
]

export function term41(k: Seq41, n: number): number {
  switch (k) {
    case 'A':
      return xA(n)
    case 'B':
      return (4 * n * n - 1) / (n * n + 3 * n + 2)
    case 'C':
      return (n + 1) / (n * n - 5)
    case 'D':
      return (n + Math.sin(n)) / (2 * n + 1)
    case 'E':
      return n % 2 === 0 ? 1 : -1
  }
}

/** The proposed limit: fixed for A–D, the editable `L` for E. */
export const limit41 = (k: Seq41, L: number): number => SEQ41.find((s) => s.id === k)?.L ?? L
export const dist41 = (k: Seq41, n: number, L: number): number => Math.abs(term41(k, n) - limit41(k, L))
/** n is a "violation" when d(n) ≥ ε (a tiny tolerance keeps exact ties on the violating side). */
const violates = (k: Seq41, n: number, eps: number, L: number): boolean => dist41(k, n, L) >= eps - 1e-12

export type MinM = { status: 'ok'; M: number } | { status: 'none' }

/** Smallest M with |x_n − L| < ε for all n ≥ M (certified computation of the spec). */
export function minM41(k: Seq41, eps: number, L: number): MinM {
  switch (k) {
    case 'A':
      return { status: 'ok', M: floorTol(1 / eps) + 1 }
    case 'B': {
      // d(n) = (12n + 9)/(n² + 3n + 2) is strictly decreasing for n ≥ 1: first n with d < ε (binary search)
      let hi = 1
      while (violates('B', hi, eps, L)) hi *= 2
      let lo = 0
      while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2)
        if (violates('B', mid, eps, L)) lo = mid
        else hi = mid
      }
      return { status: 'ok', M: hi }
    }
    case 'C': {
      // |x_n| strictly decreasing for n ≥ 3; x_1 = −0.5, x_2 = −3 are checked directly
      let hi = 3
      while (violates('C', hi, eps, L)) hi *= 2
      let lo = 2
      while (hi - lo > 1) {
        const mid = Math.floor((lo + hi) / 2)
        if (violates('C', mid, eps, L)) lo = mid
        else hi = mid
      }
      let M = hi
      for (const n of [2, 1]) if (violates('C', n, eps, L)) M = Math.max(M, n + 1)
      return { status: 'ok', M }
    }
    case 'D': {
      const N0 = Math.max(1, floorTol((3 / (2 * eps) - 1) / 2) + 1)
      let last = 0
      for (let n = 1; n <= N0; n++) if (violates('D', n, eps, L)) last = n
      return { status: 'ok', M: last + 1 }
    }
    case 'E':
      return eps > Math.max(Math.abs(1 - L), Math.abs(-1 - L)) ? { status: 'ok', M: 1 } : { status: 'none' }
  }
}

/** M produced by the proof in the chapter (null for E). */
export function proofM41(k: Seq41, eps: number): number | null {
  switch (k) {
    case 'A':
      return floorTol(1 / eps) + 1
    case 'B':
      return floorTol(21 / eps) + 1
    case 'C':
      return Math.max(4, floorTol(4 / eps) + 1)
    case 'D':
      return floorTol(3 / (4 * eps)) + 1
    case 'E':
      return null
  }
}

/** Number of n < M with d(n) ≥ ε. */
export function outsideBefore(k: Seq41, M: number, eps: number, L: number): number {
  let c = 0
  for (let n = 1; n < M; n++) if (violates(k, n, eps, L)) c++
  return c
}

export const isInside41 = (k: Seq41, n: number, eps: number, L: number): boolean => !violates(k, n, eps, L)

/** 4 significant figures with a true minus sign; '—' for non-finite. */
export const sig4 = (v: number): string => (Number.isFinite(v) ? String(Number(v.toPrecision(4))).replace('-', '−') : '—')

/* ───────────── f4-2 / i4-2 ───────────── */

export type Seq42 = 'P' | 'Q' | 'R'
export const SEQ42: { id: Seq42; label: string }[] = [
  { id: 'P', label: 'x_n = (−1)^n (1 + 1/n)' },
  { id: 'Q', label: 'x_n = (−1)^n' },
  { id: 'R', label: 'x_n = 1 + (−1)^n/n (converges to 1)' },
]

export function term42(k: Seq42, n: number): number {
  const s = n % 2 === 0 ? 1 : -1
  if (k === 'P') return s * (1 + 1 / n)
  if (k === 'Q') return s
  return 1 + s / n
}

/** Both parity subsequences have the form c + σ/n: (even: c, σ), (odd: c, σ). */
const FORM: Record<Seq42, { even: [number, number]; odd: [number, number] }> = {
  P: { even: [1, 1], odd: [-1, -1] },
  Q: { even: [1, 0], odd: [-1, 0] },
  R: { even: [1, 1], odd: [1, -1] },
}

const h100 = (v: number): number => Math.round(v * 100)

/** Exact test |x_n − x| ≥ ε0 in integer hundredths (x and ε0 are multiples of 0.01 / 0.05). */
export function isWitness(k: Seq42, n: number, x: number, eps0: number): boolean {
  const [c, s] = n % 2 === 0 ? FORM[k].even : FORM[k].odd
  // |100c − 100x + 100σ/n| ≥ 100ε0  ⇔  |(100c − 100x)·n + 100σ| ≥ 100ε0·n
  return Math.abs((100 * c - h100(x)) * n + 100 * s) >= h100(eps0) * n
}

export const dist42 = (k: Seq42, n: number, x: number): number => Math.abs(term42(k, n) - x)

/** Smallest n ≥ M (searching M … M + 100000) with |x_n − x| ≥ ε0, or null. */
export function findWitness(k: Seq42, x: number, eps0: number, M: number, span = 100000): number | null {
  for (let n = M; n <= M + span; n++) if (isWitness(k, n, x, eps0)) return n
  return null
}

export type Status42 = { infinite: true } | { infinite: false; K: number }

/** Analytic status: witnesses exist beyond every M, or none from index K on (K = last witness + 1). */
export function status42(k: Seq42, x: number, eps0: number): Status42 {
  const x100 = h100(x)
  const e100 = h100(eps0)
  let last = 0
  for (const [par, [c, s]] of [
    [0, FORM[k].even],
    [1, FORM[k].odd],
  ] as [number, [number, number]][]) {
    const a = 100 * c - x100
    if (Math.abs(a) > e100) return { infinite: true }
    if (Math.abs(a) === e100) {
      if (s === 0) return { infinite: true }
      if (a > 0 && s > 0) return { infinite: true }
      if (a < 0 && s < 0) return { infinite: true }
    }
    // finite case: largest n with |a + 100σ/n| ≥ e100 (in hundredths)
    let bound = 0
    if (s > 0 && e100 - a > 0) bound = Math.floor(100 / (e100 - a))
    if (s < 0 && a + e100 > 0) bound = Math.floor(100 / (a + e100))
    // largest n ≤ bound with the right parity
    let n = bound
    while (n >= 1 && n % 2 !== par) n--
    while (n >= 1 && !isWitness(k, n, x, eps0)) n -= 2
    if (n >= 1) last = Math.max(last, n)
  }
  return { infinite: false, K: last + 1 }
}

/** f4-2 data: terms (−1)^n (1 + 1/n), n = 1..20, with the "inside the band x ± 1" test. */
export const terms42 = (N = 20): number[] => range(1, N).map((n) => term42('P', n))
export const insideBand = (v: number, centre: number, half: number): boolean => Math.abs(v - centre) < half

/* ───────────── f4-3 ───────────── */

/** s_n = Σ_{k≤n} 1/k² for n = 1..N. */
export function partialSquares(N: number): number[] {
  const out: number[] = []
  let s = 0
  for (let k = 1; k <= N; k++) {
    s += 1 / (k * k)
    out.push(s)
  }
  return out
}
export const SUP43 = (Math.PI * Math.PI) / 6

/* ───────────── f4-4 ───────────── */

export const xD = (n: number): number => (n + Math.sin(n)) / (2 * n + 1)
export const envLow = (n: number): number => 0.5 - 3 / (2 * (2 * n + 1))
export const envHigh = (n: number): number => 0.5 + 3 / (2 * (2 * n + 1))

/* ───────────── f4-5 ───────────── */

export const elemE = (n: number): number => (n % 2 === 0 ? 1 : -1) + 1 / n
/** Number of elements (−1)^n + 1/n with n ≤ N lying strictly inside (lo, hi). */
export const countIn = (lo: number, hi: number, N: number): number => range(1, N).filter((n) => elemE(n) > lo && elemE(n) < hi).length
