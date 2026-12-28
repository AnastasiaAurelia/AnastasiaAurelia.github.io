/**
 * UC01 chapter 7 — pure mathematics for the graph figures: incidence matrix of the running example,
 * potentials / currents / sources (i7-1), loop currents, connected pieces by union–find, the 3×3 street
 * grid (f7-3), the solved network of Worked example 7.6 (f7-4) and the small-world ring (f7-5).
 */
import type { V2 } from '../../geometry'

/* ───────────────────────── running example ───────────────────────── */

export const NODE_POS: V2[] = [[0, 0], [4, 0], [4, 3], [0, 3]]
/** Directed edges as 1-based [start, end] node numbers. */
export const EDGES: [number, number][] = [[1, 2], [2, 3], [3, 4], [4, 1], [2, 4]]
export const NODE_R = 0.22

/** Edge-by-node incidence matrix: −1 at the start node, +1 at the end node. */
export function incidence(edges: [number, number][], n: number): number[][] {
  return edges.map(([s, t]) => Array.from({ length: n }, (_, j) => (j + 1 === t ? 1 : 0) - (j + 1 === s ? 1 : 0)))
}
export const A_RUN: number[][] = incidence(EDGES, 4)

export const dot = (a: number[], b: number[]): number => a.reduce((s, v, i) => s + v * b[i], 0)
export const matVec = (m: number[][], x: number[]): number[] => m.map((row) => dot(row, x))
export const transposeVec = (m: number[][], y: number[]): number[] => (m[0] ?? []).map((_, j) => m.reduce((s, row, k) => s + row[j] * y[k], 0))
/** Negative zero is shown and compared as zero. */
export const clean = (v: number): number => (Math.abs(v) < 1e-12 ? 0 : v)
export const cleanAll = (v: number[]): number[] => v.map(clean)

/* ───────────────────────── i7-1: potentials and currents ───────────────────────── */

export const POT_DEFAULT = { x: [4, 1, 3, 0], c: [1, 1, 1, 1, 1], grounded: true }
export const POT_PRESET_76 = { x: [3, 1, 0, 2], c: [1, 3, 1, 3, 1], grounded: false }

export interface PotentialState {
  e: number[]
  y: number[]
  f: number[]
  fSum: number
  power: number
  powerFromF: number
  allEqual: boolean
}

/** e = A x, y = −C e, f = Aᵀ C A x, P = Σ c e² = fᵀ x. */
export function potentials(x: number[], c: number[]): PotentialState {
  const e = cleanAll(matVec(A_RUN, x))
  const y = cleanAll(e.map((v, k) => -c[k] * v))
  const f = cleanAll(transposeVec(A_RUN, e.map((v, k) => c[k] * v)))
  const power = e.reduce((s, v, k) => s + c[k] * v * v, 0)
  return {
    e,
    y,
    f,
    fSum: clean(f.reduce((s, v) => s + v, 0)),
    power,
    powerFromF: dot(f, x),
    allEqual: Math.max(...x) - Math.min(...x) < 1e-9,
  }
}

/* ───────────────────────── loop currents ───────────────────────── */

export const L1 = [1, 0, 0, 1, 1]
export const L2 = [0, 1, 1, 0, -1]
export const LOOP_DEFAULT = { w1: 1, w2: 0 }
export const loopCurrents = (w1: number, w2: number): number[] => cleanAll(L1.map((v, k) => w1 * v + w2 * L2[k]))
/** Node balances Aᵀ y (zero for every loop current). */
export const nodeBalance = (y: number[]): number[] => cleanAll(transposeVec(A_RUN, y))

/* ───────────────────────── trees and Euler ───────────────────────── */

export interface Pieces {
  pieces: number
  /** Piece index (0-based, in order of first node) of each node. */
  label: number[]
}

/** Connected pieces of `n` nodes using the edges flagged `on` (union–find with path halving). */
export function connectedPieces(edges: [number, number][], on: boolean[], n: number): Pieces {
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = (a: number): number => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]]
      a = parent[a]
    }
    return a
  }
  edges.forEach(([s, t], k) => {
    if (!on[k]) return
    const a = find(s - 1)
    const b = find(t - 1)
    if (a !== b) parent[Math.max(a, b)] = Math.min(a, b)
  })
  const roots: number[] = []
  const label = Array.from({ length: n }, (_, i) => {
    const r = find(i)
    let idx = roots.indexOf(r)
    if (idx < 0) {
      roots.push(r)
      idx = roots.length - 1
    }
    return idx
  })
  return { pieces: roots.length, label }
}

export interface EulerCounts {
  m: number
  p: number
  r: number
  loops: number
  /** nodes − edges + loops = 4 − m + (m − r) */
  count: number
  label: number[]
  kind: 'none' | 'tree' | 'forest' | 'loops-connected' | 'loops-pieces'
}

export function eulerCounts(edges: [number, number][], on: boolean[], n: number): EulerCounts {
  const m = on.filter(Boolean).length
  const { pieces: p, label } = connectedPieces(edges, on, n)
  const r = n - p
  const loops = m - r
  const kind: EulerCounts['kind'] = m === 0 ? 'none' : loops === 0 ? (p === 1 ? 'tree' : 'forest') : p === 1 ? 'loops-connected' : 'loops-pieces'
  return { m, p, r, loops, count: n - m + loops, label, kind }
}

export function eulerMessage(c: EulerCounts, n = 4): string {
  switch (c.kind) {
    case 'none':
      return `No edges: every node is its own piece. ${n} − 0 + 0 = ${n}.`
    case 'tree':
      return `Spanning tree: connected, no loops, n − 1 = ${n - 1} edges.`
    case 'forest':
      return `Forest: no loops, but the graph is in ${c.p} pieces, so the count is ${c.p}.`
    case 'loops-pieces':
      return `The graph is in ${c.p} pieces: nodes − edges + loops = ${c.p}.`
    default:
      return `Connected with ${c.loops} independent ${c.loops === 1 ? 'loop' : 'loops'}: nodes − edges + loops = 1.`
  }
}

/* ───────────────────────── f7-3: street grid ───────────────────────── */

export const GRID_NODE = (r: number, c: number): number => 3 * r + c + 1
export const GRID_POS = (node: number): V2 => [(node - 1) % 3, Math.floor((node - 1) / 3)]
/** Horizontal edges (rightwards) then vertical edges (upwards), 12 in all. */
export const GRID_EDGES: [number, number][] = [
  ...[0, 1, 2].flatMap((r) => [0, 1].map((c) => [GRID_NODE(r, c), GRID_NODE(r, c + 1)] as [number, number])),
  ...[0, 1].flatMap((r) => [0, 1, 2].map((c) => [GRID_NODE(r, c), GRID_NODE(r + 1, c)] as [number, number])),
]
const sameEdge = (a: [number, number], b: [number, number]) => a[0] === b[0] && a[1] === b[1]
export const GRID_TREE: [number, number][] = [...GRID_EDGES.slice(0, 6), [1, 4], [4, 7]]
export const GRID_NON_TREE: [number, number][] = [[2, 5], [5, 8], [3, 6], [6, 9]]
export const isGridTreeEdge = (e: [number, number]): boolean => GRID_TREE.some((t) => sameEdge(t, e))
export const GRID_BLOCKS: V2[] = [[0.5, 0.5], [1.5, 0.5], [0.5, 1.5], [1.5, 1.5]]

/* ───────────────────────── f7-4: solved network ───────────────────────── */

export const F74_X = [3, 1, 0, 2]
export const F74_C = [1, 3, 1, 3, 1]
export interface Flow {
  /** 1-based start and end node of the physical flow. */
  from: number
  to: number
  size: number
}
/** Physical flow of each edge: along the arrow when y > 0, against it when y < 0. */
export function physicalFlows(edges: [number, number][], y: number[]): Flow[] {
  return edges.map(([s, t], k) => (y[k] >= 0 ? { from: s, to: t, size: y[k] } : { from: t, to: s, size: -y[k] }))
}

/* ───────────────────────── f7-5: small world ───────────────────────── */

export const RING_N = 12
export const RING_EDGES: [number, number][] = Array.from({ length: RING_N }, (_, i) => [i + 1, ((i + 1) % RING_N) + 1])
export const SHORTCUTS: [number, number][] = [[1, 7], [4, 10]]
/** Node k at angle 90° − 30°(k − 1): node 1 at the top, clockwise. */
export const ringPos = (k: number, radius = 1): V2 => {
  const th = ((90 - 30 * (k - 1)) * Math.PI) / 180
  return [radius * Math.cos(th), radius * Math.sin(th)]
}

/** Breadth-first distances from `src` (1-based) in an undirected graph; Infinity if unreachable. */
export function bfsDistances(edges: [number, number][], n: number, src: number): number[] {
  const adj: number[][] = Array.from({ length: n + 1 }, () => [])
  edges.forEach(([a, b]) => {
    adj[a].push(b)
    adj[b].push(a)
  })
  const d = Array(n + 1).fill(Infinity)
  d[src] = 0
  const q = [src]
  for (let h = 0; h < q.length; h++) {
    for (const w of adj[q[h]]) {
      if (d[w] === Infinity) {
        d[w] = d[q[h]] + 1
        q.push(w)
      }
    }
  }
  return d
}

export interface DistanceStats {
  largest: number
  /** Sum of distances over all unordered pairs and the number of pairs: mean = sum / pairs. */
  sum: number
  pairs: number
  mean: number
  farthest: [number, number][]
}

export function distanceStats(edges: [number, number][], n: number): DistanceStats {
  let sum = 0
  let pairs = 0
  let largest = 0
  const dist = Array.from({ length: n + 1 }, (_, s) => (s === 0 ? [] : bfsDistances(edges, n, s)))
  for (let a = 1; a <= n; a++) {
    for (let b = a + 1; b <= n; b++) {
      sum += dist[a][b]
      pairs++
      largest = Math.max(largest, dist[a][b])
    }
  }
  const farthest: [number, number][] = []
  for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (dist[a][b] === largest) farthest.push([a, b])
  return { largest, sum, pairs, mean: sum / pairs, farthest }
}

export const PATH_RING: number[] = [1, 2, 3, 4, 5, 6, 7]
export const PATH_SHORT: number[] = [2, 1, 7, 8, 9]
export const pathEdges = (path: number[]): [number, number][] => path.slice(1).map((v, i) => [path[i], v])
