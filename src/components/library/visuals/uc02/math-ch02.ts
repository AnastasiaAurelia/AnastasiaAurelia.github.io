/** UC02 chapter 2 — pure maths for f2-1 … f2-5, i2-1, i2-2 (conditioning, Bayes, independence). */

/* ───────────── f2-1: two dice, conditioning on "sum at most 4" ───────────── */

export const DICE36: [number, number][] = [1, 2, 3, 4, 5, 6].flatMap((a) => [1, 2, 3, 4, 5, 6].map((b) => [a, b] as [number, number]))
export const inB = (a: number, b: number) => a + b <= 4
export const isDouble = (a: number, b: number) => a === b

/* ───────────── i2-1 / f2-2: Bayes' rule with a prior and two likelihoods ───────────── */

export interface BayesState {
  a: number
  s: number
  f: number
  /** P(B) = a s + (1−a) f. */
  pB: number
  /** P(A | B), or null when P(B) = 0. */
  post: number | null
  /** P(A | Bᶜ), or null when P(B) = 1. */
  postNeg: number | null
  /** s / f, or null when f = 0. */
  lr: number | null
  /** Leaf probabilities A∩B, A∩Bᶜ, Aᶜ∩B, Aᶜ∩Bᶜ. */
  leaves: [number, number, number, number]
}

const EPS = 1e-12

export function bayes(a: number, s: number, f: number): BayesState {
  const pB = a * s + (1 - a) * f
  const leaves: [number, number, number, number] = [a * s, a * (1 - s), (1 - a) * f, (1 - a) * (1 - f)]
  return {
    a,
    s,
    f,
    pB,
    post: pB > EPS ? (a * s) / pB : null,
    postNeg: 1 - pB > EPS ? (a * (1 - s)) / (1 - pB) : null,
    lr: f > EPS ? s / f : null,
    leaves,
  }
}

export interface Frequencies {
  N: number
  planted: number
  detected: number
  missed: number
  falseAlarms: number
  trueNegatives: number
}

/** Natural frequencies for N trials (rounded to whole counts). */
export function naturalFrequencies(a: number, s: number, f: number, N = 20000): Frequencies {
  const r = Math.round
  const detected = r(N * a * s)
  const missed = r(N * a * (1 - s))
  const falseAlarms = r(N * (1 - a) * f)
  const trueNegatives = r(N * (1 - a) * (1 - f))
  return { N, planted: detected + missed, detected, missed, falseAlarms, trueNegatives }
}

/** Plain-language notes for the degenerate parameter values of i2-1 (empty when none applies). */
export function bayesNotes(st: BayesState): string[] {
  const notes: string[] = []
  if (st.post === null) notes.push('P(A | B) is not defined: the blip cannot happen')
  if (st.postNeg === null) notes.push('P(A | Bᶜ) is not defined: no blip is impossible')
  if (st.a === 0 || st.a === 1) notes.push('the evidence cannot change a certain belief')
  return notes
}

export const BAYES_RADAR = { a: 0.05, s: 0.99, f: 0.1 } as const
export const BAYES_SCREENING = { a: 0.01, s: 0.9, f: 0.08 } as const

/* ───────────── f2-5: series / parallel reliability ───────────── */

export const series = (...p: number[]) => p.reduce((acc, x) => acc * x, 1)
export const parallel = (...p: number[]) => 1 - p.reduce((acc, x) => acc * (1 - x), 1)

export function networkReliability(p = 0.9) {
  const stage1 = p
  const branch = series(p, p)
  const stage2 = parallel(branch, branch)
  const stage3 = parallel(p, p)
  return { stage1, branch, stage2, stage3, total: series(stage1, stage2, stage3) }
}

/* ───────────── i2-2: one unknown coin ───────────── */

export interface CoinState {
  /** P(A | data), or null when the data are impossible under both coins. */
  posterior: number | null
  /** P(next = H | data), or null likewise. */
  predictive: number | null
  priorPredictive: number
  /** P(first two tosses are heads) and P(H)². */
  twoHeads: number
  product: number
  independent: boolean
  /** Likelihoods of the observed data under coin A and coin B. */
  likelihoods: [number, number]
}

const pow = (b: number, e: number) => Math.pow(b, e) // 0^0 = 1 in JS, as the formulas need

export function coinState(pA: number, pB: number, q: number, n: number, k: number): CoinState {
  const LA = pow(pA, k) * pow(1 - pA, n - k)
  const LB = pow(pB, k) * pow(1 - pB, n - k)
  const den = q * LA + (1 - q) * LB
  const posterior = den > 0 ? (q * LA) / den : null
  const priorPredictive = q * pA + (1 - q) * pB
  const twoHeads = q * pA * pA + (1 - q) * pB * pB
  const product = priorPredictive ** 2
  return {
    posterior,
    predictive: posterior === null ? null : posterior * pA + (1 - posterior) * pB,
    priorPredictive,
    twoHeads,
    product,
    independent: Math.abs(twoHeads - product) <= 1e-9,
    likelihoods: [LA, LB],
  }
}

/** Predictive probability of heads after j consecutive heads (null if undefined). */
export function predictiveAfterHeads(pA: number, pB: number, q: number, j: number): number | null {
  return coinState(pA, pB, q, j, j).predictive
}

export function coinNotes(pA: number, pB: number, q: number, st: CoinState): string[] {
  const notes: string[] = []
  if (st.posterior === null) notes.push('these data are impossible under both coins; the posterior is not defined')
  if (Math.abs(pA - pB) < 1e-12) notes.push('the two coins are identical; tosses are independent unconditionally')
  if (q === 0 || q === 1) notes.push('the prior is certain; the data cannot change it')
  return notes
}
