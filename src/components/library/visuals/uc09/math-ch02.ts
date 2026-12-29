/**
 * UC09 chapter 2 — pure mathematics for f2-1 … f2-3, i2-1 and i2-2 (Bayes' rule, decision trees, value of
 * information). Checked against exact Python in __tests__/uc09-ch02-math.test.ts.
 */

export const WIN = 1_000_000
export const LOSE = 32_000

/* ───────────── f2-1: the divided box ───────────── */

export const F21 = { prior: 0.6, reliability: 0.8 }
export const f21Cells = (p = F21.prior, q = F21.reliability) => ({
  aSaysA: p * q,
  aSaysB: p * (1 - q),
  bSaysA: (1 - p) * (1 - q),
  bSaysB: (1 - p) * q,
})

/* ───────────── i2-1: phone a friend ───────────── */

export interface I21State {
  /** Prior P(answer a). */
  p: number
  /** Reliability P(says the true letter). */
  q: number
  /** Walk-away amount in dollars. */
  w: number
}
export const I21_DEFAULT: I21State = { p: 0.6, q: 0.8, w: 500_000 }
export const I21_RANGES = { p: [0.5, 0.95], q: [0.5, 1], w: [0, 1_000_000] } as const

export type Act = 'a' | 'b' | 'walk'
export const ACT_LABEL: Record<Act, string> = { a: 'Answer a', b: 'Answer b', walk: 'Walk away' }
const TIE = 1e-9

export interface ReplyResult {
  /** P(reply). */
  prob: number
  /** Value of each act, joint-weighted: Σ over states cell × payoff, or W × P(reply). */
  values: Record<Act, number>
  best: Act
  /** More than one act attains the maximum. */
  tie: boolean
  value: number
  /** Posterior of the state the reply names: P(a | says a) or P(b | says b); null when P(reply) = 0. */
  posterior: number | null
}

export interface I21Result {
  cells: ReturnType<typeof f21Cells>
  says: { a: ReplyResult; b: ReplyResult }
  /** EMV without a call for each act, and the best of them. */
  noCall: Record<Act, number>
  noCallBest: Act
  noCallTie: boolean
  emvNoFriend: number
  emvFriend: number
  voi: number
  /** The strategy with the largest EMV (walk, best answer without a call, phone a friend). */
  strategies: { key: 'walk' | 'noCall' | 'friend'; label: string; value: number }[]
  bestStrategy: 'walk' | 'noCall' | 'friend'
  strategyTie: boolean
  noInformation: boolean
  noValue: boolean
}

function bestOf(v: Record<Act, number>): { best: Act; tie: boolean; value: number } {
  const order: Act[] = ['a', 'b', 'walk']
  let best: Act = 'a'
  for (const k of order) if (v[k] > v[best]) best = k
  const tie = order.filter((k) => Math.abs(v[k] - v[best]) <= TIE * Math.max(1, Math.abs(v[best]))).length > 1
  return { best, tie, value: v[best] }
}

export function i21(s: I21State): I21Result {
  const { p, q, w } = s
  const c = f21Cells(p, q)
  const pa = c.aSaysA + c.bSaysA
  const pb = c.aSaysB + c.bSaysB
  const reply = (says: 'a' | 'b'): ReplyResult => {
    const prob = says === 'a' ? pa : pb
    // cells for the reply: state a / state b
    const ca = says === 'a' ? c.aSaysA : c.aSaysB
    const cb = says === 'a' ? c.bSaysA : c.bSaysB
    const values: Record<Act, number> = { a: ca * WIN + cb * LOSE, b: cb * WIN + ca * LOSE, walk: w * prob }
    const r = bestOf(values)
    const named = says === 'a' ? ca : cb
    return { prob, values, ...r, posterior: prob > 0 ? named / prob : null }
  }
  const a = reply('a')
  const b = reply('b')
  const noCall: Record<Act, number> = { a: p * WIN + (1 - p) * LOSE, b: (1 - p) * WIN + p * LOSE, walk: w }
  const nb = bestOf(noCall)
  const emvFriend = a.value + b.value
  const voi = emvFriend - nb.value
  const strategies = [
    { key: 'walk' as const, label: 'Walk away', value: w },
    { key: 'noCall' as const, label: 'Best answer, no call', value: Math.max(noCall.a, noCall.b) },
    { key: 'friend' as const, label: 'Phone a friend', value: emvFriend },
  ]
  const top = Math.max(...strategies.map((x) => x.value))
  const winners = strategies.filter((x) => Math.abs(x.value - top) <= 1e-6 * Math.max(1, top))
  return {
    cells: c,
    says: { a, b },
    noCall,
    noCallBest: nb.best,
    noCallTie: nb.tie,
    emvNoFriend: nb.value,
    emvFriend,
    voi,
    strategies,
    bestStrategy: winners[winners.length - 1].key,
    strategyTie: winners.length > 1,
    noInformation: Math.abs(q - 0.5) < 1e-9,
    noValue: Math.abs(voi) < 0.5,
  }
}

/* ───────────── f2-2: the folded tree ───────────── */

export const F22 = (() => {
  const r = i21(I21_DEFAULT)
  return {
    pSaysA: r.says.a.prob,
    pSaysB: r.says.b.prob,
    // conditional values after each reply
    afterA: { a: r.says.a.values.a / r.says.a.prob, b: r.says.a.values.b / r.says.a.prob, walk: I21_DEFAULT.w },
    afterB: { a: r.says.b.values.a / r.says.b.prob, b: r.says.b.values.b / r.says.b.prob, walk: I21_DEFAULT.w },
    noCallA: I21_DEFAULT.p * WIN + (1 - I21_DEFAULT.p) * LOSE,
    noCallB: (1 - I21_DEFAULT.p) * WIN + I21_DEFAULT.p * LOSE,
    root: r.emvFriend,
  }
})()

/* ───────────── f2-3, i2-2: screening ───────────── */

export interface Screening {
  /** P(+ after k positives). */
  pPos: number
  posterior: number
  /** Likelihood ratio s / (1 − c) (Infinity when c = 1). */
  lr: number
  /** Test no better than a coin flip: s + c ≤ 1. */
  useless: boolean
}

/** Posterior after k independent positive tests: odds multiply by (s / (1 − c))^k. Hand-checked: p = 0.2, s = 0.94, c = 0.91 → 47/65. */
export function screening(prev: number, sens: number, spec: number, k = 1): Screening {
  const pPos = prev * sens ** k + (1 - prev) * (1 - spec) ** k
  const posterior = pPos > 0 ? (prev * sens ** k) / pPos : 0
  return { pPos, posterior, lr: sens / (1 - spec), useless: sens + spec <= 1 + 1e-12 }
}

export interface PeopleCounts {
  sickPos: number
  sickNeg: number
  healthyPos: number
  healthyNeg: number
}

/** Expected counts among `total` people, rounded to integers (largest-remainder so they add to `total`). */
export function peopleCounts(total: number, prev: number, sens: number, spec: number): PeopleCounts {
  const exact = [total * prev * sens, total * prev * (1 - sens), total * (1 - prev) * (1 - spec), total * (1 - prev) * spec]
  const floor = exact.map(Math.floor)
  let left = total - floor.reduce((a, b) => a + b, 0)
  const order = exact.map((v, i) => [v - floor[i], i] as const).sort((x, y) => y[0] - x[0])
  for (const [, i] of order) {
    if (left <= 0) break
    floor[i] += 1
    left -= 1
  }
  return { sickPos: floor[0], sickNeg: floor[1], healthyPos: floor[2], healthyNeg: floor[3] }
}

export const F23_LEFT = { total: 1000, prev: 0.2, sens: 0.94, fp: 0.09 }
export const F23_RIGHT = { total: 10000, prev: 0.01, sens: 0.95, fp: 0.03 }

export const I22_DEFAULT = { prev: 0.2, sens: 0.94, spec: 0.91, k: 1 }
export const I22_RANGES = { prev: [0.001, 0.5], sens: [0.5, 0.999], spec: [0.5, 0.999] } as const

/** Log-spaced prevalences for the curve of posterior against prevalence. */
export function prevalenceGrid(lo = 0.001, hi = 0.5, n = 120): number[] {
  return Array.from({ length: n + 1 }, (_, i) => lo * (hi / lo) ** (i / n))
}
