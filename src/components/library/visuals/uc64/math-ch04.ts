/** UC64 chapter 4 — Toolformer filter, retrieval ceiling, two-call token budget, pass@k vs pass^k (pure maths, unit-tested). */

// ---- f4-2 / i4-1 Toolformer filter ----
export const TF_TOKENS = ['the', 'Steel', 'City'] as const
export const TF_WEIGHTS = [1, 0.6, 0.2] as const
export type Probs = [number, number, number]

export const TF_A: Probs = [0.4, 0.02, 0.5]
export const TF_B: Probs = [0.35, 0.02, 0.45]
export const TF_C: Probs = [0.45, 0.6, 0.9]
export const TF_C_UNHELPFUL: Probs = [0.4, 0.03, 0.5]
export const TF_TAU = 1.0

/** Per-token weighted losses −w_i ln p_i. */
export const lossParts = (p: Probs): [number, number, number] => [-TF_WEIGHTS[0] * Math.log(p[0]), -TF_WEIGHTS[1] * Math.log(p[1]), -TF_WEIGHTS[2] * Math.log(p[2])]
export const loss = (p: Probs): number => lossParts(p).reduce((a, b) => a + b, 0)

export interface FilterResult {
  la: number
  lb: number
  lc: number
  /** Baseline L− = min(L(A), L(B)). */
  baseline: number
  baselineRow: 'no call' | 'call without result'
  /** The two baselines are equal (within 1e-9): "no call" is shown. */
  tie: boolean
  gain: number
  kept: boolean
}

/** Keep the call iff gain = L− − L(C) ≥ τf (tolerance 1e-9). A tie between the two baselines names "no call". */
export function toolformerFilter(a: Probs, b: Probs, c: Probs, tau: number): FilterResult {
  const la = loss(a)
  const lb = loss(b)
  const lc = loss(c)
  const tie = Math.abs(la - lb) < 1e-9
  const baselineRow = tie || la < lb ? 'no call' : 'call without result'
  const baseline = Math.min(la, lb)
  const gain = baseline - lc
  return { la, lb, lc, baseline, baselineRow, tie, gain, kept: gain >= tau - 1e-9 }
}

/** A typed probability is valid iff 0.001 ≤ p ≤ 1 (and finite). */
export const validProbability = (v: number): boolean => Number.isFinite(v) && v >= 0.001 && v <= 1

// ---- f4-3 retrieval ----
export const WINDOW = 128000
export const TOOL_COUNT = 1000
export const TOOL_TOKENS = 150
export const allToolsTokens = (): number => TOOL_COUNT * TOOL_TOKENS
export const topKTokens = (k: number): number => k * TOOL_TOKENS
export const shareOfWindow = (tokens: number): number => (tokens / WINDOW) * 100
/** End-to-end success is capped by recall × selection accuracy. */
export const ceiling = (recall: number, selection: number): number => recall * selection
export const RETRIEVAL_DEPTHS = [
  { k: 5, recall: 0.8, selection: 0.9 },
  { k: 10, recall: 0.95, selection: 0.85 },
] as const

// ---- f4-6 two-call loop ----
export interface TwoCallBlock {
  call: number
  input: number
  reply: number
  /** Cumulative tokens at the start of the call, after the input and after the reply. */
  start: number
  afterInput: number
  end: number
}
export const TWO_CALL: TwoCallBlock[] = [
  { call: 1, input: 26, reply: 15, start: 0, afterInput: 26, end: 41 },
  { call: 2, input: 46, reply: 4, start: 41, afterInput: 87, end: 91 },
]
export const CALL2_CHIPS = [
  { name: 'system', tokens: 21 },
  { name: 'user', tokens: 5 },
  { name: 'call', tokens: 15 },
  { name: 'result', tokens: 5 },
] as const

/** The harness checks `used >= budget` before every call (never during one). */
export function twoCallRun(budget: number): { calls: number; used: number; status: 'done' | 'token_budget' } {
  let used = 0
  let calls = 0
  for (const b of TWO_CALL) {
    if (used >= budget) return { calls, used, status: 'token_budget' }
    used += b.input + b.reply
    calls += 1
  }
  return { calls, used, status: 'done' }
}

// ---- i4-2 pass@k and pass^k (exact, BigInt) ----
export function choose(m: number, k: number): bigint {
  if (k < 0 || k > m) return 0n
  const kk = Math.min(k, m - k)
  let r = 1n
  for (let i = 1; i <= kk; i++) r = (r * BigInt(m - kk + i)) / BigInt(i)
  return r
}
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcd(b, a % b))

export interface Frac {
  num: bigint
  den: bigint
}
const reduce = (num: bigint, den: bigint): Frac => {
  if (num === 0n) return { num: 0n, den: 1n }
  const g = gcd(num, den)
  return { num: num / g, den: den / g }
}
export const fracValue = (f: Frac): number => Number(f.num) / Number(f.den)
/** "5/14", or "1" / "0" for whole numbers. */
export const fracText = (f: Frac): string => (f.den === 1n ? f.num.toString() : `${f.num}/${f.den}`)

/** pass^k = C(c,k) / C(n,k): all k draws succeed. */
export const passCaret = (n: number, c: number, k: number): Frac => reduce(choose(c, k), choose(n, k))
/** pass@k = 1 − C(n−c,k) / C(n,k): at least one of k draws succeeds. */
export function passAt(n: number, c: number, k: number): Frac {
  const total = choose(n, k)
  return reduce(total - choose(n - c, k), total)
}
export const indepAll = (p: number, k: number): number => p ** k
export const indepAny = (p: number, k: number): number => 1 - (1 - p) ** k

export interface PassCurves {
  atK: [number, number][]
  caret: [number, number][]
  indep: [number, number][]
}
export function passCurves(n: number, c: number): PassCurves {
  const p = c / n
  const atK: [number, number][] = []
  const caret: [number, number][] = []
  const indep: [number, number][] = []
  for (let k = 1; k <= n; k++) {
    atK.push([k, fracValue(passAt(n, c, k))])
    caret.push([k, fracValue(passCaret(n, c, k))])
    indep.push([k, indepAll(p, k)])
  }
  return { atK, caret, indep }
}
