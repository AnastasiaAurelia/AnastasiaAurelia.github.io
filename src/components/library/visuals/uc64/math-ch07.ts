/** UC64 chapter 7 — two-threshold eviction policy (i7-1) and the recency / importance / relevance score (i7-2). Pure maths, unit-tested. */

// ---- i7-1 eviction policy ----
export const WINDOW = 8000
export const FIXED = 2000
export const SUMMARY0 = 400
export const QUEUE0 = [900, 1200, 700, 1500, 800, 1100, 600]

export interface MemState {
  queue: number[]
  recall: number[]
  sigma: number
  evictions: number
}
export const initialMem = (): MemState => ({ queue: [...QUEUE0], recall: [], sigma: SUMMARY0, evictions: 0 })

export interface PolicyParams {
  alpha: number
  beta: number
  sNew: number
}
export const sum = (a: number[]): number => a.reduce((t, v) => t + v, 0)
/** T = phi + sigma + sum of queued message tokens. */
export const totalTokens = (s: MemState): number => FIXED + s.sigma + sum(s.queue)

export type PolicyOutcome = 'no-op-empty' | 'below-trigger' | 'evicted' | 'evicted-all'
export interface PolicyResult {
  state: MemState
  outcome: PolicyOutcome
  /** Messages moved to recall storage by this event. */
  moved: number[]
  before: number
  after: number
}

/** The target must lie below the trigger for the policy to make sense. */
export const policyValid = (p: PolicyParams): boolean => p.beta < p.alpha - 1e-9

/**
 * Section 7.6: when T > alpha W, remove messages from the front (oldest first) into recall storage until
 * phi + s_new + sum(remaining) <= beta W (the new summary counted at its cap); then sigma = s_new.
 * "Even an empty queue is above the target" evicts the entire queue (outcome 'evicted-all').
 */
export function applyPolicy(s: MemState, p: PolicyParams): PolicyResult {
  const before = totalTokens(s)
  if (s.queue.length === 0) return { state: s, outcome: 'no-op-empty', moved: [], before, after: before }
  if (before <= p.alpha * WINDOW + 1e-9) return { state: s, outcome: 'below-trigger', moved: [], before, after: before }
  const target = p.beta * WINDOW
  const queue = [...s.queue]
  const moved: number[] = []
  while (queue.length > 0 && FIXED + p.sNew + sum(queue) > target + 1e-9) moved.push(queue.shift() as number)
  const state: MemState = { queue, recall: [...s.recall, ...moved], sigma: p.sNew, evictions: s.evictions + 1 }
  const outcome: PolicyOutcome = FIXED + p.sNew > target + 1e-9 ? 'evicted-all' : 'evicted'
  return { state, outcome, moved, before, after: totalTokens(state) }
}

/** Percent of the window, e.g. 51.9. */
export const percentOfWindow = (t: number): number => (100 * t) / WINDOW

// ---- i7-2 memory scoring ----
export interface Memory {
  key: 'A' | 'B' | 'C' | 'D'
  age: number
  importance: number
  cosine: number
  text: string
}
export const MEMORIES: Memory[] = [
  { key: 'A', age: 48, importance: 8, cosine: 0.62, text: 'user is on the firmware team; the spec means the firmware spec' },
  { key: 'B', age: 1, importance: 2, cosine: 0.1, text: 'lunch with Sam at noon' },
  { key: 'C', age: 6, importance: 5, cosine: 0.48, text: 'debugged the UART driver' },
  { key: 'D', age: 100, importance: 6, cosine: 0.2, text: 'user prefers short answers' },
]
export interface Weights {
  wr: number
  wi: number
  wv: number
  rho: number
}
export const DEFAULT_WEIGHTS: Weights = { wr: 1, wi: 1, wv: 1, rho: 0.98 }

export interface Scored {
  memory: Memory
  recency: number
  importance: number
  relevance: number
  total: number
}
/** Score(m) = wr rho^age + wi importance/10 + wv cosine, split into its three weighted terms. */
export function scoreMemory(m: Memory, w: Weights): Scored {
  const recency = w.wr * w.rho ** m.age
  const importance = (w.wi * m.importance) / 10
  const relevance = w.wv * m.cosine
  return { memory: m, recency, importance, relevance, total: recency + importance + relevance }
}
const r4 = (v: number) => Math.round(v * 1e4)
/** Ranking: totals descending; totals equal to 4 decimals keep the original order A, B, C, D. */
export function rankMemories(w: Weights): { scored: Scored[]; ties: boolean; allZero: boolean } {
  const scored = MEMORIES.map((m) => scoreMemory(m, w))
  const allZero = w.wr === 0 && w.wi === 0 && w.wv === 0
  const order = scored.map((s, i) => ({ s, i }))
  if (!allZero) order.sort((a, b) => r4(b.s.total) - r4(a.s.total) || a.i - b.i)
  const keys = scored.map((s) => r4(s.total))
  const ties = new Set(keys).size < keys.length
  return { scored: order.map((o) => o.s), ties, allZero }
}
/** Relevance weight at which memory A overtakes C (other weights as given); null when it never does or the other terms are equal. */
export function crossoverRelevance(w: Pick<Weights, 'wr' | 'wi' | 'rho'>): number | null {
  const [A, , C] = MEMORIES
  const base = (m: Memory) => w.wr * w.rho ** m.age + (w.wi * m.importance) / 10
  const dv = A.cosine - C.cosine
  const gap = base(C) - base(A)
  if (gap <= 0) return null
  return gap / dv
}
