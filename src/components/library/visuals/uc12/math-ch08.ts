import { add, fr, mul, ONE, sub, toNumber, ZERO, type Fr } from '../uc04/fraction'

/**
 * Pure maths for UC12 chapter 8 (i8-1, f8-1 … f8-4, i8-2): the red-and-black card game (exact rational arithmetic),
 * the marriage problem, callable-bond / mortgage valuation on the binomial rate tree, and the per-dollar agent model
 * of mortgage prepayment (burnout, negative convexity). No React; checked against the chapter's Python verification.
 */

/* ───────────── i8-1: red and black ───────────── */

export const DECK = 26

export interface RedBlack {
  /** V[B][R] exact value of the optimal game. */
  V: Fr[][]
  /** Cont[B][R] exact value of drawing now (B, R ≥ 1 only; null on the edges). */
  C: (Fr | null)[][]
  v: number[][]
  c: (number | null)[][]
  /** stop[B][R]: B, R ≥ 1 and Cont ≤ 0 (decided exactly on the fraction). */
  stop: boolean[][]
}

let cache: RedBlack | null = null
/** Full 27 × 27 table by V(B, 0) = B, V(0, R) = 0, V = max{0, Cont}; rational arithmetic so Cont = 0 is exact. */
export function redBlack(): RedBlack {
  if (cache) return cache
  const V: Fr[][] = []
  const C: (Fr | null)[][] = []
  for (let b = 0; b <= DECK; b++) {
    V.push([])
    C.push([])
    for (let r = 0; r <= DECK; r++) {
      if (r === 0) {
        V[b][r] = fr(b)
        C[b][r] = null
      } else if (b === 0) {
        V[b][r] = ZERO
        C[b][r] = null
      } else {
        const cont = add(mul(fr(b, b + r), add(ONE, V[b - 1][r])), mul(fr(r, b + r), sub(V[b][r - 1], ONE)))
        C[b][r] = cont
        V[b][r] = cont.n > 0n ? cont : ZERO
      }
    }
  }
  cache = {
    V,
    C,
    v: V.map((row) => row.map(toNumber)),
    c: C.map((row) => row.map((x) => (x ? toNumber(x) : null))),
    stop: C.map((row) => row.map((x) => x !== null && x.n <= 0n)),
  }
  return cache
}

export type RbDecision = 'draw' | 'stop' | 'indifferent' | 'empty' | 'only-red' | 'only-black'
export function rbDecision(b: number, r: number): RbDecision {
  if (b === 0 && r === 0) return 'empty'
  if (b === 0) return 'only-red'
  if (r === 0) return 'only-black'
  const cont = redBlack().C[b][r] as Fr
  return cont.n > 0n ? 'draw' : cont.n < 0n ? 'stop' : 'indifferent'
}
/** (B − R)/(B + R); null when the deck is empty. */
export const singleDraw = (b: number, r: number): number | null => (b + r === 0 ? null : (b - r) / (b + r))

/** Largest B at which you stop for a given R (null: never stop). */
export function stopThreshold(r: number): number | null {
  const { stop } = redBlack()
  let best: number | null = null
  for (let b = 1; b <= DECK; b++) if (stop[b][r]) best = b
  return best
}
export function stopCount(): number {
  const { stop } = redBlack()
  let n = 0
  for (let b = 1; b <= DECK; b++) for (let r = 1; r <= DECK; r++) if (stop[b][r]) n++
  return n
}

/* ───────────── f8-1: marriage problem ───────────── */

/** V(t) for t = 1..n (index 0 unused): V(1) = 1/2, V(t) = (1 + V(t − 1)²)/2. */
export function marriage(n: number): number[] {
  const v = [NaN, 0.5]
  for (let t = 2; t <= n; t++) v.push((1 + v[t - 1] ** 2) / 2)
  return v
}
export const best = (t: number): number => t / (t + 1)
/** Second best of t, defined as 0 at t = 1. */
export const second = (t: number): number => (t <= 1 ? 0 : (t - 1) / (t + 1))

/* ───────────── f8-2, i8-2: binomial rate tree with an exercise option ───────────── */

export type Mode = 'bond' | 'mortgage'
export interface TreeParams {
  mode: Mode
  /** Coupon (bond) or mortgage rate, percent. */
  rate: number
  /** Starting rate, percent. */
  r0: number
  /** Volatility, percent. */
  sigma: number
  /** Drift, percent per year. */
  drift: number
  N: number
}
export const TREE_DEFAULTS: Record<Mode, TreeParams> = {
  bond: { mode: 'bond', rate: 9, r0: 8, sigma: 16, drift: 0, N: 30 },
  mortgage: { mode: 'mortgage', rate: 7, r0: 6, sigma: 20, drift: 0, N: 30 },
}

export interface TreeNode {
  t: number
  j: number
  /** Interest rate as a fraction. */
  r: number
  /** Value without the option / continuation value of the callable (before the min) / callable value. */
  vnc: number
  cont: number
  vc: number
  exercise: boolean
  balance: number
}
export interface TreeResult {
  nodes: TreeNode[][]
  vnc: number
  vc: number
  option: number
  exerciseCount: number
  firstExercise: number | null
  X: number | null
  immediate: boolean
}

/** Level payment of a 100 loan at mortgage rate M (fraction) over N years, and balances B_0 … B_N (B_N = 0). */
export function mortgageSchedule(M: number, N: number): { X: number; B: number[] } {
  const X = (100 * M) / (1 - Math.pow(1 + M, -N))
  const B = [100]
  for (let t = 1; t <= N; t++) B.push((1 + M) * B[t - 1] - X)
  B[N] = 0
  return { X, B }
}

/**
 * Backward induction on r(t, j) = r0 exp(sigma (2j − t) + d t), t = 0..N−1. With sigma = 0 the tree is a single path
 * (one node per date). Exercise node: continuation ≥ balance.
 */
export function treeValue(p: TreeParams): TreeResult {
  const N = p.N
  const sigma = p.sigma / 100
  const d = p.drift / 100
  const r0 = p.r0 / 100
  const rate = p.rate / 100
  const sched = p.mode === 'mortgage' ? mortgageSchedule(rate, N) : null
  const width = (t: number): number => (sigma === 0 ? 1 : t + 1)
  const nodes: TreeNode[][] = Array.from({ length: N }, () => [])
  let nextNc: number[] = [0, 0]
  let nextC: number[] = [0, 0]
  for (let t = N - 1; t >= 0; t--) {
    const pay = sched ? sched.X : 100 * rate + (t === N - 1 ? 100 : 0)
    const balance = sched ? sched.B[t] : 100
    const nowNc: number[] = []
    const nowC: number[] = []
    const w = width(t)
    const wn = t === N - 1 ? 1 : width(t + 1)
    for (let j = 0; j < w; j++) {
      const r = r0 * Math.exp(sigma * (2 * j - t) + d * t)
      const up = Math.min(j + 1, wn - 1)
      const dn = Math.min(j, wn - 1)
      const nc = (0.5 * (pay + nextNc[up]) + 0.5 * (pay + nextNc[dn])) / (1 + r)
      const cont = (0.5 * (pay + nextC[up]) + 0.5 * (pay + nextC[dn])) / (1 + r)
      const vc = Math.min(balance, cont)
      nodes[t].push({ t, j, r, vnc: nc, cont, vc, exercise: cont >= balance, balance })
      nowNc.push(nc)
      nowC.push(vc)
    }
    nextNc = nowNc
    nextC = nowC
  }
  const root = nodes[0][0]
  let count = 0
  let first: number | null = null
  for (const row of nodes)
    for (const n of row)
      if (n.exercise) {
        count++
        if (first === null || n.t < first) first = n.t
      }
  return { nodes, vnc: root.vnc, vc: root.vc, option: root.vnc - root.vc, exerciseCount: count, firstExercise: first, X: sched ? sched.X : null, immediate: root.exercise }
}

/** Highest-rate call node per date (rate in percent) or null; for f8-2's boundary. */
export function callBoundary(res: TreeResult): (TreeNode | null)[] {
  return res.nodes.map((row) => {
    let hi: TreeNode | null = null
    for (const n of row) if (n.exercise && (hi === null || n.r > hi.r)) hi = n
    return hi
  })
}

/* ───────────── f8-3, f8-4: per-dollar agent model of mortgage prepayment ───────────── */

export interface AgentType {
  c: number
  a: number
}
export const POOL_TYPES: AgentType[] = [
  { c: 0, a: 1 },
  { c: 0.03, a: 0.5 },
  { c: 0.08, a: 0.2 },
]
export const MORTGAGE_8 = { M: 0.08, N: 30, r0: 0.06, sigma: 0.2 }

export interface AgentResult {
  /** Lender's value per dollar of balance, W[t][j]. */
  W: number[][]
  /** Whether the type exercises at node (t, j). */
  EX: boolean[][]
}

/**
 * Per-dollar recursion of Section 8.10 for a borrower type (cost c, attention a). `g` (when given) lets attention
 * rise with the gain: a + (1 − a) min{1, gain/g}. `rootEx` allows exercise at date 0 (used by the f8-4 curves).
 */
export function agentModel(type: AgentType, o: { M?: number; N?: number; r0?: number; sigma?: number; g?: number; rootEx?: boolean } = {}): AgentResult {
  const M = o.M ?? MORTGAGE_8.M
  const N = o.N ?? MORTGAGE_8.N
  const r0 = o.r0 ?? MORTGAGE_8.r0
  const sigma = o.sigma ?? MORTGAGE_8.sigma
  const { X, B } = mortgageSchedule(M, N)
  const W: number[][] = Array.from({ length: N }, () => [])
  const U: number[][] = Array.from({ length: N }, () => [])
  const EX: boolean[][] = Array.from({ length: N }, () => [])
  for (let t = N - 1; t >= 0; t--) {
    for (let j = 0; j <= t; j++) {
      const r = r0 * Math.exp(sigma * (2 * j - t))
      let lc: number
      let uc: number
      if (t === N - 1) {
        lc = X / B[t] / (1 + r)
        uc = lc
      } else {
        const q = B[t + 1] / B[t]
        lc = (X / B[t] + q * 0.5 * (W[t + 1][j + 1] + W[t + 1][j])) / (1 + r)
        uc = (X / B[t] + q * 0.5 * (U[t + 1][j + 1] + U[t + 1][j])) / (1 + r)
      }
      const ex = (t >= 1 || o.rootEx === true) && uc > 1 + type.c
      let ae = type.a
      if (o.g !== undefined && ex) ae = type.a + (1 - type.a) * Math.min(1, (uc - 1 - type.c) / o.g)
      EX[t][j] = ex
      U[t][j] = ex ? ae * (1 + type.c) + (1 - ae) * uc : uc
      W[t][j] = ex ? ae + (1 - ae) * lc : lc
    }
  }
  return { W, EX }
}

/** Prepayment function psi(r) = 0.10 + min{0.60, 15 max{0, M − r − sigma/133}} (rates as fractions). */
export const psi = (M: number, r: number, sigma: number): number => 0.1 + Math.min(0.6, 15 * Math.max(0, M - r - sigma / 133))

export interface BurnoutRow {
  date: number
  /** Interest rate in percent. */
  rate: number
  pool: number
  psi: number
}
export const BURNOUT_PATH = 'DDUUDDUU'
/** Pool prepayment rate (percent) and psi (percent) along the path of moves D, D, U, U, D, D, U, U. */
export function burnout(): BurnoutRow[] {
  const res = POOL_TYPES.map((ty) => agentModel(ty).EX)
  let alive = POOL_TYPES.map(() => 1 / POOL_TYPES.length)
  let j = 0
  const rows: BurnoutRow[] = []
  for (let t = 1; t <= BURNOUT_PATH.length; t++) {
    if (BURNOUT_PATH[t - 1] === 'U') j++
    const tot = alive.reduce((a, b) => a + b, 0)
    let pre = 0
    const next = alive.map((al, k) => {
      const frac = res[k][t][j] ? POOL_TYPES[k].a : 0
      pre += al * frac
      return al * (1 - frac)
    })
    const r = MORTGAGE_8.r0 * Math.exp(MORTGAGE_8.sigma * (2 * j - t))
    rows.push({ date: t, rate: 100 * r, pool: (100 * pre) / tot, psi: 100 * psi(MORTGAGE_8.M, r, MORTGAGE_8.sigma) })
    alive = next
  }
  return rows
}

export type ConvexityCurve = 'never' | 'optimal' | 'pool' | 'variant'
/** Lender's value per 100 of balance for a fresh 8 % mortgage at starting rate r (fraction), exercise allowed at the root. */
export function convexityValue(curve: ConvexityCurve, r: number): number {
  const o = { r0: r, rootEx: true }
  switch (curve) {
    case 'never':
      return 100 * agentModel({ c: 0, a: 0 }, o).W[0][0]
    case 'optimal':
      return 100 * agentModel({ c: 0, a: 1 }, o).W[0][0]
    case 'pool':
      return (100 * POOL_TYPES.reduce((s, ty) => s + agentModel(ty, o).W[0][0], 0)) / POOL_TYPES.length
    case 'variant':
      return (100 * POOL_TYPES.reduce((s, ty) => s + agentModel(ty, { ...o, g: 0.1 }).W[0][0], 0)) / POOL_TYPES.length
  }
}
/** Starting rates 1 … 14 percent in steps of 0.25 (as percent). */
export const CONVEXITY_RATES: number[] = Array.from({ length: 53 }, (_, i) => 1 + i * 0.25)
