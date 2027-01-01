/** Pure maths for UC64 chapter 14 (LLM-as-judge and evaluation infrastructure). */

// ---- f14-1: grader confusion (Worked example 14.1) ----
export interface GraderResult {
  tp: number
  fn: number
  fp: number
  tn: number
  accepted: number
  reported: number
}
export function graderResult(total: number, trulyCorrect: number, sensitivity: number, fpr: number): GraderResult {
  const tp = trulyCorrect * sensitivity
  const fn = trulyCorrect - tp
  const wrong = total - trulyCorrect
  const fp = wrong * fpr
  const tn = wrong - fp
  return { tp, fn, fp, tn, accepted: tp + fp, reported: (tp + fp) / total }
}

// ---- f14-2: ordinal scores 1..3 (cost plotted as cost-efficiency) ----
export const GRADER_AXES = ['Cost', 'Speed', 'Reliability', 'Flexibility', 'Scale', 'Nuance'] as const
export const GRADER_WORDS: [string, string][] = [
  ['Expensive', 'Cheap'],
  ['Slow', 'Fast'],
  ['No', 'Yes'],
  ['Low', 'High'],
  ['Low', 'High'],
  ['Low', 'High'],
]
export const GRADER_SCORES: Record<'Code' | 'Human' | 'LM judge', number[]> = {
  Code: [3, 3, 3, 1, 3, 1],
  Human: [1, 1, 2, 3, 1, 3],
  'LM judge': [2, 3, 2, 3, 3, 3],
}

// ---- f14-3 / i14-1: position bias ----
export interface SwapCounts {
  aa: number
  bb: number
  first: number
  second: number
}
export interface SwapStats {
  n: number
  aFirst: number
  aSecond: number
  firstPick: number
  swap: number
  inconsistency: number
  ties: number
}
/** null when there are no prompts. */
export function swapStats(c: SwapCounts): SwapStats | null {
  const n = c.aa + c.bb + c.first + c.second
  if (n === 0) return null
  return {
    n,
    aFirst: (c.aa + c.first) / n,
    aSecond: (c.aa + c.second) / n,
    firstPick: (c.aa + c.first + (n - (c.aa + c.second))) / (2 * n),
    swap: (c.aa + 0.5 * (c.first + c.second)) / n,
    inconsistency: (c.first + c.second) / n,
    ties: c.first + c.second,
  }
}
export const swapSe = (s: number, n: number): number => Math.sqrt((s * (1 - s)) / n)
/** Distance of the A-first rate from the swap score, in standard errors at sample size n; null if the SE is 0. */
export function biasInSe(s: SwapStats, multiplier = 1): number | null {
  const se = swapSe(s.swap, s.n * multiplier)
  return se === 0 ? null : (s.aFirst - s.swap) / se
}
export const SWAP_DEFAULT: SwapCounts = { aa: 70, bb: 40, first: 70, second: 20 }

// ---- f14-4 / i14-2: pass@k and pass^k ----
/** Binomial coefficient as a double (0 when b > a or b < 0). */
export function choose(a: number, b: number): number {
  if (b < 0 || b > a) return 0
  let r = 1
  for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i
  return Math.round(r)
}
/** Probability that at least one of k draws (without replacement) from n recorded trials with c successes succeeds. */
export const passAtK = (n: number, c: number, k: number): number => 1 - choose(n - c, k) / choose(n, k)
/** Probability that all k draws succeed. */
export const passHatK = (n: number, c: number, k: number): number => choose(c, k) / choose(n, k)

export interface Groups {
  n: number
  k: number
  c1: number
  c2: number
  w: number
}
export interface GroupValues {
  average: number
  passAt: number
  passHat: number
  g1: { avg: number; passAt: number; passHat: number }
  g2: { avg: number; passAt: number; passHat: number }
}
export function groupValues({ n, k, c1, c2, w }: Groups): GroupValues {
  const one = (c: number) => ({ avg: c / n, passAt: passAtK(n, c, k), passHat: passHatK(n, c, k) })
  const g1 = one(c1)
  const g2 = one(c2)
  const mix = (a: number, b: number) => w * a + (1 - w) * b
  return { average: mix(g1.avg, g2.avg), passAt: mix(g1.passAt, g2.passAt), passHat: mix(g1.passHat, g2.passHat), g1, g2 }
}

/** Wilson score interval for c successes out of n at z = 1.96. */
export function wilson(c: number, n: number, z = 1.96): [number, number] {
  const p = c / n
  const z2 = z * z
  const denom = 1 + z2 / n
  const centre = (p + z2 / (2 * n)) / denom
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom
  return [Math.max(0, centre - half), Math.min(1, centre + half)]
}
