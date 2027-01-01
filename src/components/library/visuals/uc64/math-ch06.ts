/** UC64 chapter 6 — majority voting, ReAct vs ReWOO token cost, context compaction simulation (pure maths, unit-tested). */

// ---- i6-2 majority voting ----
export function binom(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  const kk = Math.min(k, n - k)
  let r = 1
  for (let i = 1; i <= kk; i++) r = (r * (n - kk + i)) / i
  return r
}
/** P_n(p) = Σ_{k=(n+1)/2}^{n} C(n,k) p^k (1−p)^(n−k) for odd n. */
export function majority(n: number, p: number): number {
  if (n < 1) return 0
  let s = 0
  for (let k = (n + 1) / 2; k <= n; k++) s += binom(n, k) * p ** k * (1 - p) ** (n - k)
  return Math.min(1, Math.max(0, s))
}
/** Effective independent calls with correlation ρ: 1 + (1 − ρ)(n − 1), rounded down to an odd integer (≥ 1). */
export function effectiveCalls(n: number, rho: number): number {
  let e = Math.floor(1 + (1 - rho) * (n - 1) + 1e-9)
  if (e % 2 === 0) e -= 1
  return Math.max(1, e)
}
export const majorityCorrelated = (n: number, p: number, rho: number): number => majority(effectiveCalls(n, rho), p)
export const oddCalls = (maxN: number): number[] => Array.from({ length: Math.floor((maxN + 1) / 2) }, (_, i) => 2 * i + 1)
/** Smallest n whose accuracy is the maximum (tolerance 1e-9). */
export function bestCalls(values: [number, number][]): number {
  let best = values[0]
  for (const v of values) if (v[1] > best[1] + 1e-9) best = v
  return best[0]
}

// ---- f6-2 ReAct vs ReWOO ----
export const PROMPT = 1000
export const REACT_STEP = 300
/** ReAct input tokens over k tool steps: (k+1)·P + t·k(k+1)/2. */
export const reactTokens = (k: number): number => (k + 1) * PROMPT + (REACT_STEP * k * (k + 1)) / 2
/** ReWOO: planner call (P + 50k) plus solver call (P + 100k): 2000 + 150k. */
export const rewooTokens = (k: number): number => 2 * PROMPT + (50 + 100) * k

// ---- f6-3 / i6-1 context compaction ----
export type Policy = 'none' | 'summarise' | 'mask'
export const SYS = 1000
export const USER = 120
export const ACTION = 60

export interface CompactParams {
  policy: Policy
  B: number
  r: number
  k: number
  stub: number
  M: number
  N: number
  S?: number
  U?: number
  a?: number
}
export interface CompactRun {
  context: number[]
  uncached: number[]
  /** 1-based call numbers where compaction fired. */
  maskCalls: number[]
  summaryCalls: number[]
  peak: number
  aboveBudget: number
  totalUncached: number
}
interface Step {
  id: number
  masked: boolean
}

/**
 * Simulation of Section 6.10. Before each call j: if the context exceeds B, "mask first" masks every full step except the
 * last k (one mask event if any step changed), then, if still over B and the policy is not "none", every step except the
 * last k is replaced by a summary of M tokens (one summary event). "Summarise only" skips the masking stage. The cache
 * keeps the longest common prefix with the previous call's context (items: system, user, summary version, step id and state).
 */
export function simulateCompaction(p: CompactParams): CompactRun {
  const S = p.S ?? SYS
  const U = p.U ?? USER
  const a = p.a ?? ACTION
  let steps: Step[] = []
  let summaryVersion = 0
  let prev: { key: string; tokens: number }[] = []
  const context: number[] = []
  const uncached: number[] = []
  const maskCalls: number[] = []
  const summaryCalls: number[] = []
  const items = () => {
    const out: { key: string; tokens: number }[] = [
      { key: 'S', tokens: S },
      { key: 'U', tokens: U },
    ]
    if (summaryVersion > 0) out.push({ key: `M${summaryVersion}`, tokens: p.M })
    for (const s of steps) out.push({ key: `s${s.id}${s.masked ? 'm' : 'f'}`, tokens: s.masked ? a + p.stub : a + p.r })
    return out
  }
  const size = () => items().reduce((t, i) => t + i.tokens, 0)
  for (let j = 1; j <= p.N; j++) {
    if (p.policy !== 'none' && size() > p.B) {
      if (p.policy === 'mask') {
        const cut = steps.length - p.k
        let changed = false
        steps = steps.map((s, i) => {
          if (i < cut && !s.masked) {
            changed = true
            return { ...s, masked: true }
          }
          return s
        })
        if (changed) maskCalls.push(j)
      }
      if (size() > p.B) {
        steps = steps.slice(Math.max(0, steps.length - p.k))
        summaryVersion += 1
        summaryCalls.push(j)
      }
    }
    const cur = items()
    let shared = 0
    for (let i = 0; i < cur.length && i < prev.length && cur[i].key === prev[i].key; i++) shared += cur[i].tokens
    const total = cur.reduce((t, i) => t + i.tokens, 0)
    context.push(total)
    uncached.push(total - shared)
    prev = cur
    steps.push({ id: j, masked: false })
  }
  return {
    context,
    uncached,
    maskCalls,
    summaryCalls,
    peak: Math.max(0, ...context),
    aboveBudget: context.filter((c) => c > p.B).length,
    totalUncached: uncached.reduce((t, v) => t + v, 0),
  }
}

/** S + U + M + k(a + r): the context right after a summary event. */
export const postCompactionSize = (p: Pick<CompactParams, 'M' | 'k' | 'r'>): number => SYS + USER + p.M + p.k * (ACTION + p.r)
/** Calls that fit before the next event: floor((B − post)/(a + r)); never negative. */
export const callsBeforeNext = (p: Pick<CompactParams, 'M' | 'k' | 'r' | 'B'>): number => Math.max(0, Math.floor((p.B - postCompactionSize(p)) / (ACTION + p.r)))

export type CompactionBlock = 'ok' | 'tiny-budget' | 'cannot-hold'
/** Edge cases of i6-1: the budget cannot hold the system prompt and user message, or the kept steps and summary. */
export function compactionBlock(p: Pick<CompactParams, 'policy' | 'M' | 'k' | 'r' | 'B'>): CompactionBlock {
  if (p.policy === 'none') return 'ok'
  if (p.B < SYS + USER) return 'tiny-budget'
  if (postCompactionSize(p) > p.B) return 'cannot-hold'
  return 'ok'
}

/** Fixed toy session of f6-3 (step 460 tokens, k = 2, summary 250, stub 20, B = 4000). */
export const TOY: CompactParams = { policy: 'none', B: 4000, r: 400, k: 2, stub: 20, M: 250, N: 10 }
