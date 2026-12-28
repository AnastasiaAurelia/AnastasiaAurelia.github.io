/**
 * UC07 chapter 8 — pure maths for f8-1 … f8-4, i8-1 and i8-2 (shortest paths: network vocabulary, representations,
 * Königsberg, Dijkstra's algorithm, memory of matrix versus lists).
 */

export type Arc = [number, number, number]

/* ───────────────────────── Net A (f8-2, f8-4, i8-1) ───────────────────────── */

export const NET_A_NODES: { id: number; x: number; y: number }[] = [
  { id: 1, x: 0, y: 2 },
  { id: 2, x: 3, y: 4 },
  { id: 3, x: 3, y: 2 },
  { id: 4, x: 3, y: 0 },
  { id: 5, x: 6, y: 3 },
  { id: 6, x: 6, y: 0.5 },
  { id: 7, x: 9, y: 2 },
]
/** (tail, head, length), in the order of the chapter. */
export const NET_A_ARCS: Arc[] = [
  [1, 2, 6], [1, 3, 2], [1, 4, 5], [3, 2, 3], [3, 4, 2], [2, 5, 2], [4, 5, 6], [4, 6, 3], [5, 7, 4], [6, 7, 1],
]
export const NET_A_LENGTHS = NET_A_ARCS.map((a) => a[2])

/** 7 × 7 matrix of lengths (null = no arc). */
export function lengthMatrix(arcs: Arc[], n = 7): (number | null)[][] {
  const M: (number | null)[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => null))
  for (const [i, j, c] of arcs) M[i - 1][j - 1] = c
  return M
}

/** Adjacency lists "1: (1,2)6, (1,3)2, (1,4)5" (text per node, "none" for an empty list). */
export function adjacencyLists(arcs: Arc[], n = 7): string[] {
  return Array.from({ length: n }, (_, k) => {
    const out = arcs.filter((a) => a[0] === k + 1)
    return `${k + 1}: ${out.length ? out.map((a) => `(${a[0]},${a[1]})${a[2]}`).join(', ') : 'none'}`
  })
}

/* ───────────────────────── f8-1 (Worked example 8.1) ───────────────────────── */

export const F81_NODES = [
  { id: 1, x: 0, y: 1 },
  { id: 2, x: 2, y: 2 },
  { id: 3, x: 4, y: 1 },
  { id: 4, x: 6, y: 2 },
  { id: 5, x: 6, y: 0 },
]
export const F81_ARCS: [number, number][] = [[1, 2], [2, 3], [3, 1], [3, 4], [4, 5], [5, 3], [2, 5]]
export const F81_PATH = [1, 2, 3, 4, 5]
export const F81_CYCLE = [1, 2, 3, 1]
export const F81_WALK = [2, 3, 4, 5, 3, 1]
export const F81_TREE_ROOT = 2
export const F81_TREE_ARCS: [number, number][] = [[2, 3], [3, 1], [3, 4], [4, 5]]

/** Arcs [i, j] traversed by a node sequence; throws when a step is not an arc of the network. */
export function sequenceArcs(seq: number[], arcs: [number, number][] = F81_ARCS): [number, number][] {
  const out: [number, number][] = []
  for (let k = 0; k + 1 < seq.length; k++) {
    if (!arcs.some((a) => a[0] === seq[k] && a[1] === seq[k + 1])) throw new Error(`(${seq[k]},${seq[k + 1]}) is not an arc`)
    out.push([seq[k], seq[k + 1]])
  }
  return out
}
export const hasRepeatedNode = (seq: number[]): boolean => new Set(seq).size < seq.length
/** Nodes visited more than once in a walk. */
export const repeatedNodes = (seq: number[]): number[] => Array.from(new Set(seq.filter((v, i) => seq.indexOf(v) !== i)))
/** Out-tree: every node except the root has exactly one incoming tree arc and the root has none. */
export function isOutTree(root: number, nodes: number[], tree: [number, number][]): boolean {
  return nodes.every((v) => tree.filter((a) => a[1] === v).length === (v === root ? 0 : 1))
}

/* ───────────────────────── f8-3: Königsberg ───────────────────────── */

export const KONIG_NODES = [
  { id: 'A', x: 3, y: 4 },
  { id: 'B', x: 1, y: 2 },
  { id: 'C', x: 5, y: 2 },
  { id: 'D', x: 3, y: 0 },
]
/** [bridge number, end, end]. */
export const KONIG_BRIDGES: [number, string, string][] = [
  [1, 'A', 'B'], [2, 'A', 'B'], [3, 'A', 'C'], [4, 'B', 'C'], [5, 'B', 'D'], [6, 'B', 'D'], [7, 'C', 'D'],
]
export const KONIG_REPAIR: [number, string, string][] = [[8, 'A', 'C'], [9, 'B', 'D']]
export const KONIG_WALK = ['A', 1, 'B', 5, 'D', 6, 'B', 4, 'C', 8, 'A', 3, 'C', 7, 'D', 9, 'B', 2, 'A'] as const

export function degrees(bridges: [number, string, string][]): Record<string, number> {
  const d: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 }
  for (const [, u, v] of bridges) {
    d[u] += 1
    d[v] += 1
  }
  return d
}
export const oddNodes = (bridges: [number, string, string][]): string[] => Object.entries(degrees(bridges)).filter(([, v]) => v % 2 === 1).map(([k]) => k)

/** True when the sequence is a closed walk that uses every bridge exactly once. */
export function isEulerianWalk(walk: readonly (string | number)[], bridges: [number, string, string][]): boolean {
  if (walk.length !== 2 * bridges.length + 1 || walk[0] !== walk[walk.length - 1]) return false
  const used = new Set<number>()
  for (let k = 1; k < walk.length; k += 2) {
    const b = bridges.find((x) => x[0] === walk[k])
    if (!b || used.has(b[0])) return false
    const u = walk[k - 1]
    const v = walk[k + 1]
    if (!((b[1] === u && b[2] === v) || (b[2] === u && b[1] === v))) return false
    used.add(b[0])
  }
  return used.size === bridges.length
}

/* ───────────────────────── Dijkstra (f8-4, i8-1) ───────────────────────── */

export const NEG_MIN = -5

export interface Scan {
  from: number
  to: number
  len: number
  /** label of the head before and the candidate d(i) + c; old = null means ∞ */
  old: number | null
  cand: number
  /** the label improved and was updated */
  improved: boolean
  /** the head was already permanent and the candidate would have lowered its label (only with negative lengths) */
  violation: boolean
}

export interface DState {
  /** number of iterations done */
  k: number
  d: (number | null)[]
  pred: (number | null)[]
  perm: boolean[]
  /** nodes of LIST (finite label, not permanent) */
  list: number[]
  /** node made permanent in the last iteration */
  selected: number | null
  scans: Scan[]
  tie: { a: number; b: number; label: number } | null
  violation: boolean
}

const N = 7

/** Every state k = 0, 1, … until LIST is empty (state[k] is the situation after k iterations). */
export function dijkstraStates(lengths: number[], arcs: Arc[] = NET_A_ARCS, source = 1): DState[] {
  const d: (number | null)[] = Array.from({ length: N }, () => null)
  const pred: (number | null)[] = Array.from({ length: N }, () => null)
  const perm: boolean[] = Array.from({ length: N }, () => false)
  d[source - 1] = 0
  const listOf = () => d.map((v, i) => (v !== null && !perm[i] ? i + 1 : 0)).filter(Boolean)
  const snap = (k: number, selected: number | null, scans: Scan[], tie: DState['tie'], violation: boolean): DState => ({
    k,
    d: d.slice(),
    pred: pred.slice(),
    perm: perm.slice(),
    list: listOf(),
    selected,
    scans,
    tie,
    violation,
  })
  const out: DState[] = [snap(0, null, [], null, false)]
  for (let k = 1; k <= N; k++) {
    const list = listOf()
    if (list.length === 0) break
    let i = list[0]
    for (const v of list) if (d[v - 1]! < d[i - 1]!) i = v
    const equal = list.filter((v) => d[v - 1] === d[i - 1])
    const tie = equal.length > 1 ? { a: equal[0], b: equal[1], label: d[i - 1]! } : null
    perm[i - 1] = true
    const scans: Scan[] = []
    let violation = false
    arcs.forEach((arc, idx) => {
      if (arc[0] !== i) return
      const j = arc[1]
      const len = lengths[idx]
      const cand = d[i - 1]! + len
      const old = d[j - 1]
      const lower = old === null || cand < old
      const bad = perm[j - 1] && lower
      if (bad) violation = true
      const improved = lower && !perm[j - 1]
      if (improved) {
        d[j - 1] = cand
        pred[j - 1] = i
      }
      scans.push({ from: i, to: j, len, old, cand, improved, violation: bad })
    })
    out.push(snap(k, i, scans, tie, violation))
  }
  return out
}

/** Node sequence of the tree path from the source to `target`, or null when unreached. */
export function pathTo(pred: (number | null)[], d: (number | null)[], target: number, source = 1): number[] | null {
  if (d[target - 1] === null) return null
  const path = [target]
  let cur = target
  for (let g = 0; g < N && cur !== source; g++) {
    const p = pred[cur - 1]
    if (p === null) return null
    path.unshift(p)
    cur = p
  }
  return cur === source ? path : null
}

/** Arcs (tail, head, index in the arc list) that are predecessor arcs of the state. */
export function predArcs(pred: (number | null)[], arcs: Arc[] = NET_A_ARCS): number[] {
  const out: number[] = []
  pred.forEach((p, j) => {
    if (p === null) return
    const idx = arcs.findIndex((a) => a[0] === p && a[1] === j + 1)
    if (idx >= 0) out.push(idx)
  })
  return out
}

export const treeLength = (pred: (number | null)[], lengths: number[], arcs: Arc[] = NET_A_ARCS): number => predArcs(pred, arcs).reduce((s, i) => s + lengths[i], 0)

/** The fixed snapshots of f8-4 (iterations 1, 2, 4 and the end). */
export const F84_SNAPSHOTS = [1, 2, 4, 7]

/* ───────────────────────── i8-2: memory of matrix and lists ───────────────────────── */

export const MEM_DEFAULT = { n: 10000, m: 40000 }
export const MEM_LIMITS = { nMin: 10, nMax: 100000, mMin: 9, mMax: 5000000 }

export interface MemFacts {
  matrix: number
  list: number
  ratio: number
  /** 2m / n² as a percentage */
  density: number
  /** the road count is below n − 1 (cannot be connected) */
  tooFew: boolean
  /** the road count exceeds n(n − 1)/2 (parallel roads) */
  tooMany: boolean
  mMin: number
  mMax: number
}
export function memoryFacts(n: number, m: number): MemFacts {
  const matrix = n * n
  const list = 2 * m
  return {
    matrix,
    list,
    ratio: matrix / list,
    density: (list / matrix) * 100,
    tooFew: m < n - 1,
    tooMany: m > (n * (n - 1)) / 2,
    mMin: n - 1,
    mMax: (n * (n - 1)) / 2,
  }
}
/** "100,000,000". */
export const withCommas = (v: number): string => Math.round(v).toLocaleString('en-US')
