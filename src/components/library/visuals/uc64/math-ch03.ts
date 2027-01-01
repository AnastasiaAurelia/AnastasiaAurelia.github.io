/** UC64 chapter 3 — BM25, reciprocal rank fusion, chunking, HNSW walk, MaxSim (pure maths, unit-tested). */

// ---- i3-1 BM25 ----
export const DOCS = [
  'audit report for larchfield audit',
  'larchfield budget meeting',
  'lunch menu for friday',
  'audit schedule for friday meeting notes',
  'weekly report',
]
export const QUERIES = ['larchfield audit', 'audit', 'larchfield'] as const
export type Query = (typeof QUERIES)[number]

const tokens = DOCS.map((d) => d.split(' '))
export const N_DOCS = DOCS.length
export const DOC_LEN = tokens.map((t) => t.length)
export const AVGDL = DOC_LEN.reduce((a, b) => a + b, 0) / N_DOCS

export const termFreq = (term: string, d: number): number => tokens[d].filter((t) => t === term).length
export const docFreq = (term: string): number => tokens.filter((t) => t.includes(term)).length
export const idf = (term: string): number => {
  const n = docFreq(term)
  return Math.log(1 + (N_DOCS - n + 0.5) / (n + 0.5))
}
/** K = 1 − b + b L / avgdl. */
export const lengthNorm = (b: number, L: number): number => 1 - b + (b * L) / AVGDL
/** g(f) = f (k1 + 1) / (f + k1 K); 0 when f = 0. */
export function tfFactor(f: number, k1: number, K: number): number {
  if (f <= 0) return 0
  const den = f + k1 * K
  return den === 0 ? 0 : (f * (k1 + 1)) / den
}

export function bm25(d: number, query: Query, k1: number, b: number): number {
  const K = lengthNorm(b, DOC_LEN[d])
  return [...new Set(query.split(' '))].reduce((s, t) => s + idf(t) * tfFactor(termFreq(t, d), k1, K), 0)
}

export interface Ranked {
  doc: number
  score: number
}

/** Documents by score descending, ties by lower document number. */
export function rankDocs(query: Query, k1: number, b: number): Ranked[] {
  return DOCS.map((_, doc) => ({ doc, score: bm25(doc, query, k1, b) })).sort((a, c) => {
    const x = Math.round(a.score * 1e9)
    const y = Math.round(c.score * 1e9)
    return y - x || a.doc - c.doc
  })
}

// ---- i3-2 reciprocal rank fusion ----
export const LIST_BM25 = ['A', 'B', 'C', 'D']
export const LIST_DENSE = ['C', 'E', 'F', 'A', 'B']
export const LIST_DENSE_REVERSED = ['B', 'A', 'F', 'E', 'C']
export const RRF_DOCS = ['A', 'B', 'C', 'D', 'E', 'F']

export interface Fused {
  doc: string
  /** Contribution of each input list (0 when absent). */
  parts: number[]
  score: number
  rank: number
  tie: boolean
}

export function rrf(lists: string[][], k: number): Fused[] {
  const rows = RRF_DOCS.map((doc) => {
    const parts = lists.map((l) => {
      const i = l.indexOf(doc)
      return i < 0 ? 0 : 1 / (k + i + 1)
    })
    return { doc, parts, score: parts.reduce((a, b) => a + b, 0) }
  })
  const key = (s: number) => Math.round(s * 1e12)
  rows.sort((a, b) => key(b.score) - key(a.score) || a.doc.localeCompare(b.doc))
  return rows.map((r, i) => ({
    ...r,
    rank: i + 1,
    tie: rows.some((o, j) => j !== i && key(o.score) === key(r.score)),
  }))
}

// ---- f3-2 chunking ----
export const TEXT = ['Refunds', 'are', 'available', 'within', '30', 'days', 'of', 'purchase', 'After', '30', 'days', 'only', 'store', 'credit', 'is', 'offered']

/** 1-based inclusive token spans of fixed-size chunks (size c, overlap o, stride c − o); the last chunk may be shorter. */
export function fixedChunks(n: number, c: number, o: number): [number, number][] {
  const stride = c - o
  const out: [number, number][] = []
  for (let s = 1; s <= n; s += stride) {
    out.push([s, Math.min(n, s + c - 1)])
    if (s + c - 1 >= n) break
  }
  return out
}

/** Chunk count formula ceil((n − c)/(c − o)) + 1 for n > c. */
export const chunkCount = (n: number, c: number, o: number): number => (n <= c ? 1 : Math.ceil((n - c) / (c - o)) + 1)

// ---- f3-3 HNSW ----
export type P2 = [number, number]
export const NODES: Record<string, P2> = {
  A: [1, 8], B: [2, 5], C: [3, 2], D: [4, 7], E: [5, 4], F: [6, 9],
  G: [6, 1], H: [7, 6], I: [8, 3], J: [9, 8], K: [9, 1], L: [5, 6.5],
}
export const QUERY_POINT: P2 = [7.6, 5]
export const LAYER_NODES: string[][] = [
  Object.keys(NODES),
  ['A', 'D', 'E', 'H', 'I'],
  ['A', 'I'],
]
export const LAYER_EDGES: [string, string][][] = [
  [['A', 'B'], ['A', 'D'], ['B', 'C'], ['B', 'E'], ['C', 'G'], ['D', 'L'], ['D', 'H'], ['E', 'L'], ['E', 'G'], ['E', 'I'], ['F', 'D'], ['F', 'H'], ['F', 'J'], ['G', 'K'], ['H', 'J'], ['H', 'I'], ['H', 'L'], ['I', 'K'], ['J', 'I']],
  [['A', 'D'], ['D', 'E'], ['E', 'I'], ['I', 'H'], ['D', 'H']],
  [['A', 'I']],
]
export const distToQuery = (node: string): number => Math.hypot(NODES[node][0] - QUERY_POINT[0], NODES[node][1] - QUERY_POINT[1])

export interface WalkStep {
  layer: number
  node: string
  dist: number
}

export interface HnswWalk {
  /** The nodes the path visits, in order, one per layer entry/hop. */
  path: WalkStep[]
  /** Every node whose distance to Q was computed, per layer. */
  examined: Set<string>[]
  result: string
}

/** Greedy walk: from the entry node of the top layer, hop to a strictly closer neighbour until none exists, then drop a layer. */
export function hnswWalk(entry = 'A'): HnswWalk {
  const examined: Set<string>[] = [new Set(), new Set(), new Set()]
  const path: WalkStep[] = []
  let cur = entry
  for (let layer = 2; layer >= 0; layer--) {
    examined[layer].add(cur)
    path.push({ layer, node: cur, dist: distToQuery(cur) })
    for (;;) {
      const nbrs = LAYER_EDGES[layer].flatMap(([a, b]) => (a === cur ? [b] : b === cur ? [a] : []))
      nbrs.forEach((n) => examined[layer].add(n))
      const best = nbrs.reduce<string | null>((m, n) => (distToQuery(n) < (m === null ? distToQuery(cur) : distToQuery(m)) ? n : m), null)
      if (best === null || distToQuery(best) >= distToQuery(cur)) break
      cur = best
      path.push({ layer, node: cur, dist: distToQuery(cur) })
    }
  }
  return { path, examined, result: cur }
}

// ---- f3-4 MaxSim ----
export const COLBERT_Q = [
  [1, 0],
  [0, 1],
]
export const COLBERT_DOC_A = [
  [0.9, 0.1],
  [0.2, 0.8],
  [0.5, 0.5],
]
export const COLBERT_DOC_B = [
  [0.7, 0.7],
  [0.6, 0.6],
]
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)
/** Dot-product grid (rows = query tokens, columns = document tokens). */
export const simGrid = (q: number[][], d: number[][]): number[][] => q.map((qi) => d.map((dj) => dot(qi, dj)))
export const maxSim = (grid: number[][]): number => grid.reduce((s, row) => s + Math.max(...row), 0)

export const LATENCIES: { name: string; ms: number | null; lo?: number; hi?: number; note: string }[] = [
  { name: 'BM25', ms: 62, note: '62 ms' },
  { name: 'DPR', ms: null, lo: 10, hi: 99, note: 'tens of ms (no exact figure given)' },
  { name: 'ColBERT', ms: 458, note: '458 ms' },
  { name: 'Cross-encoder', ms: 10700, note: '10,700 ms per 1,000 passages' },
]
