/** Pure maths for UC64 chapter 10 (benchmarks): leaky-verifier model (i10-1), trial/task variance (i10-2), trajectory and versioning figures. */

const EPS = 1e-9

// ---- i10-1: a verifier with sensitivity s and specificity t ----
/** Observed pass rate (1 − t) + p (s + t − 1). */
export const observedRate = (p: number, s: number, t: number): number => 1 - t + p * (s + t - 1)

export type VerifierKind = 'perfect' | 'noInfo' | 'anti' | 'normal'
export function verifierKind(s: number, t: number): VerifierKind {
  if (s >= 1 - EPS && t >= 1 - EPS) return 'perfect'
  if (Math.abs(s + t - 1) < EPS) return 'noInfo'
  if (s + t < 1) return 'anti'
  return 'normal'
}

/** Crossing point p* = (1 − t)/(2 − s − t); null for a perfect verifier ("any p") and when s + t = 1 (no information). */
export function crossingPoint(s: number, t: number): number | null {
  const k = verifierKind(s, t)
  if (k === 'perfect' || k === 'noInfo') return null
  return (1 - t) / (2 - s - t)
}

/** Rogan–Gladen corrected estimate; null when s + t − 1 ≤ 0 (undefined or unreliable). */
export function correctedEstimate(obs: number, s: number, t: number): number | null {
  const d = s + t - 1
  if (d <= EPS) return null
  return (obs + t - 1) / d
}

/** Precision p s / (p s + (1 − p)(1 − t)); null when nothing passes. */
export function precision(p: number, s: number, t: number): number | null {
  const den = p * s + (1 - p) * (1 - t)
  return den < EPS ? null : (p * s) / den
}

export interface Confusion {
  tp: number
  fn: number
  fp: number
  tn: number
}
/** Expected confusion counts for N trials. */
export const confusion = (p: number, s: number, t: number, N = 200): Confusion => ({
  tp: N * p * s,
  fn: N * p * (1 - s),
  fp: N * (1 - p) * (1 - t),
  tn: N * (1 - p) * t,
})

// ---- i10-2: variance of a benchmark score ----
export interface Groups {
  g0: number
  g1: number
  gh: number
}
export interface VarianceModel {
  n: number
  pbar: number
  epq: number // E[p(1-p)]
  sigma2: number // variance of the per-task pass probability
  floorSe: number
}
export function varianceModel({ g0, g1, gh }: Groups): VarianceModel | null {
  const n = g0 + g1 + gh
  if (n <= 0) return null
  const pbar = (g1 + 0.5 * gh) / n
  const epq = (0.25 * gh) / n
  const ep2 = (g1 + 0.25 * gh) / n
  const sigma2 = Math.max(0, ep2 - pbar * pbar)
  return { n, pbar, epq, sigma2, floorSe: Math.sqrt(sigma2 / n) }
}
export const varianceAt = (m: VarianceModel, k: number): number => (m.sigma2 + m.epq / k) / m.n
export const seAt = (m: VarianceModel, k: number): number => Math.sqrt(varianceAt(m, k))
export const trialOnlySe = (m: VarianceModel, k: number): number => Math.sqrt(m.epq / (m.n * k))
/** Share of the variance that comes from trials (rest from task sampling); 0 when there is no variance at all. */
export function trialShare(m: VarianceModel, k: number): number {
  const trials = m.epq / k
  const total = m.sigma2 + trials
  return total <= 1e-15 ? 0 : trials / total
}

// ---- f10-3: cost of a change ----
export const TRIALS = 1335
export const COST_RERUN = 0.8
export const COST_REGRADE = 0.02
export const costFor = (kind: 'rerun' | 'regrade' | 'reuse', trials = TRIALS): number => (kind === 'rerun' ? trials * COST_RERUN : kind === 'regrade' ? trials * COST_REGRADE : 0)

// ---- f10-4: trajectory classification ----
export type Category = 'inspect' | 'edit' | 'test'
export const COMMANDS = ['ls', 'cat a.py', 'grep -n bug .', 'cat t.py', 'grep -n f a.py', 'sed -i', 'pytest', 'sed -i', 'pytest', 'pytest', 'sed -i', 'pytest']
/** Rule of Section 10.11: the leading program decides the category. */
export function classify(cmd: string): Category {
  const prog = cmd.trim().split(/\s+/)[0]
  if (prog === 'sed') return 'edit'
  if (prog === 'pytest') return 'test'
  return 'inspect'
}
export function trajectoryStats(cmds: string[]) {
  const cats = cmds.map(classify)
  const n = cats.length
  const share = (c: Category) => cats.filter((x) => x === c).length / n
  const first = cats.indexOf('edit')
  return { cats, share: { inspect: share('inspect'), edit: share('edit'), test: share('test') }, firstEdit: first < 0 ? null : first + 1, transition: first < 0 ? null : (first + 1) / n }
}
