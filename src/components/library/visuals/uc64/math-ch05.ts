/** UC64 chapter 5 — quadratic history cost, context-flood policies, restart vs retry, trace waterfall (pure maths, unit-tested). */

// ---- f5-3 linear-history agent ----
export const S0 = 1000
export const STEP_GROWTH = 700
/** Input(T) = S0·T + c·T(T−1)/2: every step re-sends the whole history. */
export const inputTokens = (T: number, s0 = S0, c = STEP_GROWTH): number => s0 * T + (c * T * (T - 1)) / 2
export const LOOP_START = 12
export const DETECTOR_STOP = 15
export const STEP_CAP = 50

// ---- i5-1 what the model sees when a command prints too much ----
export const NOTE_CHARS = 120

export interface FloodInput {
  C: number
  k: number
  B: number
  H: number
  Tl: number
  L: number
}
export interface FloodResult {
  empty: boolean
  /** H + Tl ≥ C: nothing is cut. */
  fits: boolean
  lines: number
  verbatimTokens: number
  headTailTokens: number
  saveTokens: number
  /** Percent of the output the model sees under head-and-tail (0–100). */
  fractionSeen: number
  visibleLines: number
  /** Percent chance that a given line is visible (same as fractionSeen). */
  pVisible: number
  overBy: number
  headTailOver: boolean
  headTailExceedsBudget: boolean
}

export function floodPolicies(i: FloodInput): FloodResult {
  const C = Math.max(0, i.C)
  const k = i.k > 0 ? i.k : 4
  const L = i.L > 0 ? i.L : 1
  const kept = Math.max(0, i.H) + Math.max(0, i.Tl)
  const empty = C === 0
  const fits = !empty && kept >= C
  const verbatimTokens = C / k
  const headTailTokens = (fits ? C : kept) / k
  const saveTokens = fits ? verbatimTokens : headTailTokens + NOTE_CHARS / k
  const lines = C / L
  const fractionSeen = empty ? 0 : Math.min(1, kept / C) * 100
  const visibleLines = empty ? 0 : Math.min(lines, kept / L)
  return {
    empty,
    fits,
    lines,
    verbatimTokens,
    headTailTokens,
    saveTokens,
    fractionSeen,
    visibleLines,
    pVisible: fractionSeen,
    overBy: Math.max(0, verbatimTokens - i.B),
    headTailOver: headTailTokens > i.B,
    headTailExceedsBudget: !fits && headTailTokens > i.B,
  }
}

// ---- i5-2 restart vs retry ----
/** Expected executions when any failure restarts the whole run: ((1 − s^m)/(1 − s)) / s^m; m when f = 0. */
export function restartExecutions(m: number, f: number): number {
  if (f <= 0) return m
  const s = 1 - f
  const sm = s ** m
  return (1 - sm) / (1 - s) / sm
}
/** Probability that one restart attempt (all m activities) succeeds: s^m. */
export const restartSuccess = (m: number, f: number): number => (1 - f) ** m
/** Unlimited per-activity retry: m / s. */
export const retryExecutions = (m: number, f: number): number => m / (1 - f)
/** Executions of one reached activity under a cap of k attempts: (1 − f^k)/(1 − f); 1 when f = 0. */
export const cappedPerActivity = (f: number, k: number): number => (f <= 0 ? 1 : (1 - f ** k) / (1 - f))
/** Upper bound m · per-activity (as if every activity were reached). */
export const cappedAtMost = (m: number, f: number, k: number): number => m * cappedPerActivity(f, k)
/** Probability that one activity finishes within k attempts. */
export const cappedActivitySuccess = (f: number, k: number): number => 1 - f ** k
/** Workflow completion probability (1 − f^k)^m. */
export const cappedCompletion = (m: number, f: number, k: number): number => cappedActivitySuccess(f, k) ** m
/** Exact total: a later activity is reached only if the earlier ones succeeded: per · (1 − q^m)/(1 − q), q = 1 − f^k. */
export function cappedExact(m: number, f: number, k: number): number {
  const q = cappedActivitySuccess(f, k)
  if (f <= 0 || q >= 1) return m
  return (cappedPerActivity(f, k) * (1 - q ** m)) / (1 - q)
}

// ---- f5-5 trace waterfall ----
export interface Span {
  name: string
  kind: 'model' | 'tool'
  start: number
  end: number
  tokensIn?: number
  tokensOut?: number
}
export const SPANS: Span[] = [
  { name: 'model call 1', kind: 'model', start: 0, end: 1.8, tokensIn: 1200, tokensOut: 80 },
  { name: 'tool call', kind: 'tool', start: 1.8, end: 2.2 },
  { name: 'model call 2', kind: 'model', start: 2.2, end: 4.4, tokensIn: 1500, tokensOut: 60 },
  { name: 'tool call', kind: 'tool', start: 4.4, end: 4.8 },
  { name: 'model call 3', kind: 'model', start: 4.8, end: 7.9, tokensIn: 1700, tokensOut: 150 },
]
export const traceSummary = (spans: Span[] = SPANS, priceIn = 3, priceOut = 15) => {
  const model = spans.filter((s) => s.kind === 'model').reduce((a, s) => a + (s.end - s.start), 0)
  const tool = spans.filter((s) => s.kind === 'tool').reduce((a, s) => a + (s.end - s.start), 0)
  const tin = spans.reduce((a, s) => a + (s.tokensIn ?? 0), 0)
  const tout = spans.reduce((a, s) => a + (s.tokensOut ?? 0), 0)
  const total = Math.max(...spans.map((s) => s.end))
  return { model, tool, total, modelShare: (model / total) * 100, cost: (tin * priceIn + tout * priceOut) / 1e6, tin, tout }
}
