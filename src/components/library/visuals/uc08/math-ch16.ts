/**
 * UC08 chapter 16 maths (pure, unit-tested against verification/ch16_verify.py): the one-dimensional Lipschitz
 * branch and bound of f16-1 / i16-1, the exact relaxations of the three-supplier coverage tree (f16-2) and the
 * recorded run of the minimum-cardinality instance (f16-3).
 */

/* ───────────────────────── the wiggly curve ───────────────────────── */

export const X_LO = 2.7
export const X_HI = 7.5
export const X_LEN = X_HI - X_LO
/** Proved Lipschitz constant: |f'| ≤ 1 + 10/3. */
export const K_SAFE = 13 / 3

export const wiggly = (x: number): number => Math.sin(x) + Math.sin((10 * x) / 3)

/** Global minimum of f on [2.7, 7.5] (dense grid, then golden-section refinement): (x⋆, f⋆) = (5.1457, −1.8996). */
export function globalMin(): { x: number; f: number } {
  const n = 96000
  let bi = 0
  let bf = Infinity
  for (let i = 0; i <= n; i++) {
    const f = wiggly(X_LO + (X_LEN * i) / n)
    if (f < bf) {
      bf = f
      bi = i
    }
  }
  let a = X_LO + (X_LEN * Math.max(0, bi - 1)) / n
  let b = X_LO + (X_LEN * Math.min(n, bi + 1)) / n
  const g = (Math.sqrt(5) - 1) / 2
  for (let it = 0; it < 80; it++) {
    const c = b - g * (b - a)
    const d = a + g * (b - a)
    if (wiggly(c) < wiggly(d)) b = d
    else a = c
  }
  const x = (a + b) / 2
  return { x, f: wiggly(x) }
}
export const F_STAR = globalMin()

/* ───────────────────────── branch and bound on an interval ───────────────────────── */

export interface Leaf {
  a: number
  b: number
  /** f at the centre = upper bound of the leaf. */
  ub: number
  /** ub − K (b − a)/2 = lower bound of the leaf. */
  lb: number
}

export const makeLeaf = (a: number, b: number, K: number): Leaf => {
  const ub = wiggly((a + b) / 2)
  return { a, b, ub, lb: ub - (K * (b - a)) / 2 }
}

export type SplitRule = 'lb' | 'width'
export type BBStatus = 'running' | 'converged' | 'allPruned' | 'limit'
export const MAX_ITER = 5000

export interface BBParams {
  K: number
  eps: number
  rule: SplitRule
  prune: boolean
}

export const BB_DEFAULT: BBParams = { K: K_SAFE, eps: 0.5, rule: 'lb', prune: true }

export interface BBState {
  /** Iteration number (1 = the root leaf only). */
  k: number
  L: number
  U: number
  /** Unpruned leaves (with pruning off: all leaves). */
  leaves: Leaf[]
  /** Pruned leaves, in the order they were cut off. */
  pruned: Leaf[]
  prunedLen: number
  /** [k, L_k, U_k] for every iteration so far. */
  hist: [number, number, number][]
  status: BBStatus
}

function statusOf(s: Pick<BBState, 'k' | 'L' | 'U' | 'leaves'>, p: BBParams): BBStatus {
  if (s.leaves.length === 0) return 'allPruned'
  if (s.U - s.L <= p.eps) return 'converged'
  if (s.k >= MAX_ITER) return 'limit'
  return 'running'
}

export function bbInit(p: BBParams): BBState {
  const root = makeLeaf(X_LO, X_HI, p.K)
  const s = { k: 1, L: root.lb, U: root.ub, leaves: [root] }
  return { ...s, pruned: [], prunedLen: 0, hist: [[1, root.lb, root.ub]], status: statusOf(s, p) }
}

/** Index of the leaf the rule splits next (smallest lower bound, or widest interval; ties → smaller lower bound). */
export function pickLeaf(leaves: Leaf[], rule: SplitRule): number {
  let best = 0
  for (let i = 1; i < leaves.length; i++) {
    const q = leaves[i]
    const r = leaves[best]
    if (rule === 'lb') {
      if (q.lb < r.lb) best = i
    } else {
      const wq = q.b - q.a
      const wr = r.b - r.a
      if (wq > wr + 1e-12 || (Math.abs(wq - wr) <= 1e-12 && q.lb < r.lb)) best = i
    }
  }
  return best
}

/** One iteration, mutating `s` (internal; `bbStep` is the immutable wrapper). */
function stepInPlace(s: BBState, p: BBParams): void {
  const best = pickLeaf(s.leaves, p.rule)
  const [leaf] = s.leaves.splice(best, 1)
  const m = (leaf.a + leaf.b) / 2
  const l1 = makeLeaf(leaf.a, m, p.K)
  const l2 = makeLeaf(m, leaf.b, p.K)
  s.leaves.push(l1, l2)
  s.U = Math.min(s.U, l1.ub, l2.ub)
  if (p.prune) {
    const keep: Leaf[] = []
    for (const q of s.leaves) {
      if (q.lb > s.U) {
        s.pruned.push(q)
        s.prunedLen += q.b - q.a
      } else keep.push(q)
    }
    s.leaves = keep
  }
  s.L = s.leaves.length ? Math.min(...s.leaves.map((q) => q.lb)) : s.U
  s.k += 1
  s.hist.push([s.k, s.L, s.U])
  s.status = statusOf(s, p)
}

const cloneState = (s: BBState): BBState => ({ ...s, leaves: s.leaves.slice(), pruned: s.pruned.slice(), hist: s.hist.slice() })

export function bbStep(s: BBState, p: BBParams): BBState {
  if (s.status !== 'running') return s
  const c = cloneState(s)
  stepInPlace(c, p)
  return c
}

/** Step until U − L ≤ ε, every leaf is pruned, or 5000 iterations (optionally stop earlier at iteration `untilK`). */
export function bbRun(s: BBState, p: BBParams, untilK = Infinity): BBState {
  if (s.status !== 'running') return s
  const c = cloneState(s)
  while (c.status === 'running' && c.k < untilK) stepInPlace(c, p)
  return c
}

/** The state after exactly k iterations (or earlier if the run ends first). */
export const bbAt = (p: BBParams, k: number): BBState => bbRun(bbInit(p), p, k)

/** Merge pruned leaves into disjoint intervals sorted by position. */
export function mergeIntervals(ls: { a: number; b: number }[]): [number, number][] {
  const sorted = ls.map((l) => [l.a, l.b] as [number, number]).sort((u, v) => u[0] - v[0])
  const out: [number, number][] = []
  for (const iv of sorted) {
    const last = out[out.length - 1]
    if (last && iv[0] <= last[1] + 1e-12) last[1] = Math.max(last[1], iv[1])
    else out.push([iv[0], iv[1]])
  }
  return out
}

export interface BBFacts {
  /** True minimum lies in [L, U] (false for a wrong certificate). */
  containsTruth: boolean
  wrong: boolean
  /** K is below the proved bound 13/3. */
  kBelowSafe: boolean
}
export function bbFacts(s: BBState, p: BBParams): BBFacts {
  const containsTruth = s.L <= F_STAR.f + 1e-9 && F_STAR.f <= s.U + 1e-9
  return { containsTruth, wrong: s.status === 'allPruned' || !containsTruth, kBelowSafe: p.K < K_SAFE - 1e-9 }
}

/** y-range of the main plot: [−14, 2], extended downward when a large K pushes the root tent lower. */
export function mainYRange(K: number): [number, number] {
  const root = makeLeaf(X_LO, X_HI, K)
  return [Math.floor(Math.min(-14, root.lb - 1)), 2]
}

/** Tent of a leaf as a polyline (a, lb) → (c, f(c)) → (b, lb). */
export const tentPts = (l: Leaf): [number, number][] => [[l.a, l.lb], [(l.a + l.b) / 2, l.ub], [l.b, l.lb]]

/* ───────────────────────── f16-2: three-supplier coverage ───────────────────────── */

export const COV_COST = [4, 5, 6] as const
export const COV_AMT = [3, 4, 5] as const
export const COV_DEMAND = 7
export const COV_X_COST = 2

export interface CoverRelax {
  z: [number, number, number]
  x: number
  value: number
}

/**
 * Exact LP relaxation of  min 4z₁ + 5z₂ + 6z₃ + 2x  s.t.  3z₁ + 4z₂ + 5z₃ + x ≥ 7, x ≥ 0, z ∈ [0, 1]³ with some z fixed
 * (fixed: index → 0/1). Every z has a cost per unit of coverage below 2, so the free ones are filled cheapest-first
 * (fractional knapsack) and only a leftover shortfall is bought through x.
 */
export function coverRelax(fixed: Record<number, 0 | 1>): CoverRelax {
  const z: [number, number, number] = [0, 0, 0]
  let cover = 0
  let cost = 0
  for (const i of [0, 1, 2]) {
    if (fixed[i] !== undefined) {
      z[i] = fixed[i]
      cover += COV_AMT[i] * fixed[i]
      cost += COV_COST[i] * fixed[i]
    }
  }
  let need = Math.max(0, COV_DEMAND - cover)
  const free = [0, 1, 2].filter((i) => fixed[i] === undefined).sort((i, j) => COV_COST[i] / COV_AMT[i] - COV_COST[j] / COV_AMT[j])
  for (const i of free) {
    if (need <= 0) break
    const take = Math.min(1, need / COV_AMT[i])
    z[i] = take
    need -= take * COV_AMT[i]
    cost += take * COV_COST[i]
  }
  const x = Math.max(0, need)
  return { z, x, value: cost + COV_X_COST * x }
}

export interface CoverNode {
  id: string
  parent: string | null
  /** Edge label into the node, e.g. "z₂ = 0". */
  edge?: string
  /** Fixed Booleans of the node (index → value). */
  fixed: Record<number, 0 | 1>
  /** Best rounded value found at this node (the node's own upper bound), or null when none is shown. */
  U: number | null
  pruned?: boolean
  /** 1-based order in which the node was split. */
  order?: number
}

export const COVER_NODES: CoverNode[] = [
  { id: 'root', parent: null, fixed: {}, U: 10, order: 1 },
  { id: 'A', parent: 'root', edge: 'z₂ = 0', fixed: { 1: 0 }, U: 10, order: 3 },
  { id: 'B', parent: 'root', edge: 'z₂ = 1', fixed: { 1: 1 }, U: 11, order: 2 },
  { id: 'A0', parent: 'A', edge: 'z₁ = 0', fixed: { 1: 0, 0: 0 }, U: 10, pruned: true },
  { id: 'E', parent: 'A', edge: 'z₁ = 1', fixed: { 1: 0, 0: 1 }, U: 10, order: 4 },
  { id: 'E0', parent: 'E', edge: 'z₃ = 0', fixed: { 1: 0, 0: 1, 2: 0 }, U: 12, pruned: true },
  { id: 'E1', parent: 'E', edge: 'z₃ = 1', fixed: { 1: 0, 0: 1, 2: 1 }, U: 10, pruned: true },
  { id: 'C', parent: 'B', edge: 'z₃ = 0', fixed: { 1: 1, 2: 0 }, U: 9 },
  { id: 'D', parent: 'B', edge: 'z₃ = 1', fixed: { 1: 1, 2: 1 }, U: 11, pruned: true },
]

/** Global [L, U] after each split (row 0 = the root before any split). */
export const COVER_TABLE: { label: string; L: number; U: number }[] = [
  { label: 'root', L: 8.5, U: 10 },
  { label: 'split 1 (root)', L: 8.6, U: 10 },
  { label: 'split 2 (B)', L: 26 / 3, U: 9 },
  { label: 'split 3 (A)', L: 8.8, U: 9 },
  { label: 'split 4 (E)', L: 9, U: 9 },
]

/** Brute force over the eight Boolean assignments: cost = cz + 2·max(0, 7 − az). */
export function coverBruteForce(): { best: number; z: [number, number, number] } {
  let best = Infinity
  let bz: [number, number, number] = [0, 0, 0]
  for (let m = 0; m < 8; m++) {
    const z: [number, number, number] = [m & 1, (m >> 1) & 1, (m >> 2) & 1]
    const cover = z.reduce((s, v, i) => s + COV_AMT[i] * v, 0)
    const cost = z.reduce((s, v, i) => s + COV_COST[i] * v, 0) + COV_X_COST * Math.max(0, COV_DEMAND - cover)
    if (cost < best - 1e-12) {
      best = cost
      bz = z
    }
  }
  return { best, z: bz }
}

/* ───────────────────────── f16-3: minimum cardinality run ───────────────────────── */

/**
 * The recorded run of the seeded instance (numpy default_rng(0); A 40 × 16 standard normal, b = A x₀ + U(0.2, 1)):
 * [k, ⌈L_k⌉, U_k, unpruned leaves, fraction of the 1024 free sparsity patterns under unpruned leaves]. Produced by
 * verification/ch16_verify.py (32 + 1 + 2 × 31 = 95 LPs); at k = 32 every leaf is pruned (fraction 0).
 */
export const F163_RUN: [number, number, number, number, number][] = [
  [1, 8, 14, 1, 1], [2, 9, 14, 2, 1], [3, 9, 14, 2, 0.75], [4, 9, 14, 3, 0.75], [5, 9, 14, 3, 0.625],
  [6, 10, 14, 4, 0.625], [7, 10, 14, 4, 0.5], [8, 10, 14, 4, 0.4375], [9, 10, 14, 4, 0.375], [10, 10, 14, 5, 0.375],
  [11, 10, 14, 5, 0.3125], [12, 11, 14, 6, 0.3125], [13, 11, 13, 7, 0.3125], [14, 11, 13, 7, 0.28125], [15, 11, 13, 8, 0.28125],
  [16, 11, 13, 8, 0.25], [17, 11, 13, 8, 0.234375], [18, 11, 13, 8, 0.21875], [19, 11, 13, 8, 0.203125], [20, 11, 13, 8, 0.1875],
  [21, 11, 13, 8, 0.171875], [22, 11, 13, 9, 0.171875], [23, 11, 13, 9, 0.15625], [24, 11, 13, 9, 0.1484375], [25, 11, 13, 9, 0.140625],
  [26, 11, 13, 10, 0.140625], [27, 12, 13, 10, 0.13671875], [28, 12, 13, 10, 0.12109375], [29, 12, 13, 10, 0.11328125], [30, 12, 13, 10, 0.10546875],
  [31, 12, 13, 9, 0.08984375], [32, 12, 12, 0, 0],
]
export const F163_LPS = 32 + 1 + 2 * 31
