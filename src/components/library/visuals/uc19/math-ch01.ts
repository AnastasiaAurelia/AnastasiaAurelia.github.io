/** UC19 chapter 1 — pure maths for f1-1 … f1-3, i1-1 and i1-2 (joint distributions, Bayes' rule, the geometric distribution). */

/* ───────── f1-1: the 1000-worker mosaic ───────── */

export interface RaceRow {
  race: string
  men: number
  women: number
}
/** Invented counts (men, women) of Worked example 1.1. */
export const F11_ROWS: RaceRow[] = [
  { race: 'White', men: 380, women: 330 },
  { race: 'Black', men: 55, women: 65 },
  { race: 'Other', men: 85, women: 85 },
]

export interface MosaicColumn {
  race: string
  /** Marginal P(race) = column width. */
  width: number
  /** Left edge of the column in [0, 1]. */
  x0: number
  /** P(man | race): the height of the men's rectangle (bottom). */
  pMan: number
  /** Joint probabilities P(race, man), P(race, woman). */
  jointMen: number
  jointWomen: number
}

/** Mosaic columns for a table of counts: widths are marginals, heights are conditionals, areas are joint probabilities. */
export function mosaic(rows: RaceRow[]): MosaicColumn[] {
  const total = rows.reduce((s, r) => s + r.men + r.women, 0)
  let x0 = 0
  return rows.map((r) => {
    const n = r.men + r.women
    const col: MosaicColumn = { race: r.race, width: n / total, x0, pMan: n > 0 ? r.men / n : 0, jointMen: r.men / total, jointWomen: r.women / total }
    x0 += col.width
    return col
  })
}

/* ───────── f1-2: CEF of weekly earnings ───────── */

export const F12_AGES = ['20-24', '25-34', '35-44', '45-54', '55-64'] as const
export const F12_MEN = [520, 850, 1020, 1060, 990]
export const F12_WOMEN = [480, 740, 840, 820, 770]
/** Overall means over the population's age mix, as given in the visual spec (dashed reference lines). */
export const F12_MEAN_MEN = 927.0
export const F12_MEAN_WOMEN = 759.3
export const f12Gaps = (): number[] => F12_MEN.map((m, i) => m - F12_WOMEN[i])
export const mean = (v: number[]): number => v.reduce((s, x) => s + x, 0) / v.length

/* ───────── i1-1: Bayes' rule with 1000 imagined people ───────── */

export const BAYES_N = 1000
export interface BayesResult {
  N: number
  users: number
  nonUsers: number
  TP: number
  FN: number
  FP: number
  TN: number
  /** P(positive) = (TP + FP) / N. */
  pPositive: number
  /** P(user | positive), or null when no positive result is possible (TP + FP = 0). */
  posterior: number | null
}

export function bayes(prior: number, sens: number, fpr: number, N = BAYES_N): BayesResult {
  const users = N * prior
  const nonUsers = N - users
  const TP = users * sens
  const FN = users - TP
  const FP = nonUsers * fpr
  const TN = nonUsers - FP
  const pos = TP + FP
  return { N, users, nonUsers, TP, FN, FP, TN, pPositive: pos / N, posterior: pos > 1e-12 ? TP / pos : null }
}

/** A count rounded to one decimal, printed as an integer when it is one ("180", "17.5"). */
export function countText(v: number): string {
  const r = Math.round(v * 10) / 10
  const s = Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : r.toFixed(1)
  return s === '-0' ? '0' : s
}

/* ───────── f1-3, i1-2: geometric waiting time ───────── */

/** P(T = t) = (1 − p)^(t − 1) p. */
export const geomPmf = (p: number, t: number): number => (t >= 1 ? (1 - p) ** (t - 1) * p : 0)
/** P(T ≤ t) = 1 − (1 − p)^t. */
export const geomCdf = (p: number, t: number): number => (t >= 1 ? 1 - (1 - p) ** t : 0)
/** P(T > s) = (1 − p)^s. */
export const geomTail = (p: number, s: number): number => (1 - p) ** s
export const geomMean = (p: number): number => 1 / p
export const geomVar = (p: number): number => (1 - p) / (p * p)

/** Median = smallest t with 1 − (1 − p)^t ≥ 0.5 (1 when p = 1). */
export function geomMedian(p: number): number {
  if (p >= 1) return 1
  let t = Math.max(1, Math.ceil(Math.log(0.5) / Math.log(1 - p) - 1e-12))
  while (t > 1 && geomCdf(p, t - 1) >= 0.5) t--
  while (geomCdf(p, t) < 0.5) t++
  return t
}

export const GEOM_HORIZON = 40

export interface GeomSummary {
  mean: number
  variance: number
  sd: number
  median: number
  /** P(T > s). */
  tail: number
  /** Probability mass beyond the displayed horizon of 40 periods. */
  beyond: number
  certain: boolean
}
export function geomSummary(p: number, s: number): GeomSummary {
  return { mean: geomMean(p), variance: geomVar(p), sd: Math.sqrt(geomVar(p)), median: geomMedian(p), tail: geomTail(p, s), beyond: geomTail(p, GEOM_HORIZON), certain: p >= 1 }
}

export const I12_DEFAULT = { p: 0.2, s: 5 }
