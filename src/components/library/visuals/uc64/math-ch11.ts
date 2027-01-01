/** Pure maths for UC64 chapter 11 (data for agentic systems). */

// ---- f11-3 / f12-2: mixed-group probability ----
/** Probability that a group of G independent rollouts with pass rate p holds at least one pass and one fail. */
export const mixedGroup = (p: number, G: number): number => 1 - p ** G - (1 - p) ** G

// ---- f11-2: token strip ----
export type TokenKind = 'system' | 'task' | 'thought' | 'action' | 'observation'
export interface TokenSegment {
  kind: TokenKind
  tokens: number
  step?: number
}
export const SEGMENTS: TokenSegment[] = [
  { kind: 'system', tokens: 400 },
  { kind: 'task', tokens: 150 },
  { kind: 'thought', tokens: 60, step: 1 },
  { kind: 'action', tokens: 25, step: 1 },
  { kind: 'observation', tokens: 300, step: 1 },
  { kind: 'thought', tokens: 70, step: 2 },
  { kind: 'action', tokens: 20, step: 2 },
  { kind: 'observation', tokens: 500, step: 2 },
  { kind: 'thought', tokens: 40, step: 3 },
  { kind: 'action', tokens: 15, step: 3 },
  { kind: 'observation', tokens: 50, step: 3 },
]
export const STEP_LOSS = [0.8, 0.5, 0.3]
export const isLearned = (k: TokenKind): boolean => k === 'thought' || k === 'action'
export function tokenSummary(segs: TokenSegment[] = SEGMENTS, stepLoss: number[] = STEP_LOSS) {
  const total = segs.reduce((t, s) => t + s.tokens, 0)
  const learned = segs.filter((s) => isLearned(s.kind)).reduce((t, s) => t + s.tokens, 0)
  const lossSum = segs.filter((s) => isLearned(s.kind)).reduce((t, s) => t + s.tokens * stepLoss[(s.step ?? 1) - 1], 0)
  return { total, learned, context: total - learned, share: learned / total, lossSum, masked: lossSum / learned }
}

// ---- f11-4: best of K identical checkpoints ----
function binomialCdf(n: number, p: number): number[] {
  const pmf: number[] = []
  let lp = n * Math.log(1 - p)
  pmf.push(Math.exp(lp))
  for (let k = 1; k <= n; k++) {
    lp += Math.log((n - k + 1) / k) + Math.log(p / (1 - p))
    pmf.push(Math.exp(lp))
  }
  const cdf: number[] = []
  let acc = 0
  for (const v of pmf) {
    acc += v
    cdf.push(Math.min(1, acc))
  }
  return cdf
}
/** E[max of K iid Binomial(n, p)] / n = (1/n) Σ_k k (F(k)^K − F(k−1)^K). */
export function expectedBestScore(n: number, K: number, p = 0.5): number {
  const F = binomialCdf(n, p)
  let e = 0
  for (let k = 0; k <= n; k++) e += k * (F[k] ** K - (k === 0 ? 0 : F[k - 1] ** K))
  return e / n
}

// ---- i11-1: filter economics ----
export interface FilterInput {
  N: number
  c: number
  s: number
  alpha: number
  f: number
}
export interface FilterResult {
  good: number
  bad: number
  kept: number
  precision: number | null
  totalCost: number
  costPerKept: number | null
  costPerGood: number | null
}
export function filterEconomics({ N, c, s, alpha, f }: FilterInput): FilterResult {
  const good = N * s * alpha
  const bad = N * (1 - s) * f
  const kept = good + bad
  return {
    good,
    bad,
    kept,
    precision: kept > 1e-12 ? good / kept : null,
    totalCost: N * c,
    costPerKept: kept > 1e-12 ? (N * c) / kept : null,
    costPerGood: s * alpha > 1e-12 ? c / (s * alpha) : null,
  }
}

// ---- i11-2: data flywheel ----
export interface FlywheelInput {
  q0: number
  qmax: number
  U0: number
  f: number
  a: number
  K: number
  beta: number
}
export interface FlywheelRound {
  t: number
  q: number
  U: number
  n: number
  sigma: number
}
export const ROUNDS = 6
export type FlywheelState = 'ok' | 'chance' | 'noCeiling'
export function flywheelState({ q0, qmax, a }: FlywheelInput): FlywheelState {
  if (qmax <= q0) return 'noCeiling'
  if (a <= 0.5) return 'chance'
  return 'ok'
}
/** Rounds t = 0..6; q is quality at the START of round t (so q[6] is the final quality after six rounds). */
export function flywheel(inp: FlywheelInput): FlywheelRound[] {
  const out: FlywheelRound[] = []
  const state = flywheelState(inp)
  let q = inp.q0
  for (let t = 0; t <= ROUNDS; t++) {
    const U = inp.U0 * (1 + (inp.beta * (q - inp.q0)) / inp.q0)
    const n = inp.f * U
    const sigma = Math.max(0, (2 * inp.a - 1) * n)
    out.push({ t, q, U, n, sigma })
    const share = sigma === 0 || state !== 'ok' ? 0 : sigma / (sigma + inp.K)
    q = q + (inp.qmax - q) * share
  }
  return out
}
