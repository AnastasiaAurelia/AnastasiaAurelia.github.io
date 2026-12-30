/** UC17 chapter 4 — pure maths for f4-1 … f4-5, i4-1 and i4-2 (preferences, indifference curves, MRS, ordinal utility). */

export type Pt = [number, number]

/** Samples f at n + 1 points on [a, b]. */
export const sampleFn = (f: (x: number) => number, a: number, b: number, n = 120): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)

/** Cobb–Douglas utility x^a y^(1−a). */
export const cobbDouglas = (x: number, y: number, a = 0.5): number => Math.pow(x, a) * Math.pow(y, 1 - a)

/* ───────────── f4-1 ───────────── */

export const F41 = {
  A: [1, 2] as Pt,
  B: [2, 1] as Pt,
  C: [2, 2] as Pt,
  /** Levels of x·y through the bundles. */
  lower: 2,
  upper: 4,
}
export const f41Utility = (p: Pt): number => Math.sqrt(p[0] * p[1])

/* ───────────── f4-2 ───────────── */

export const F42 = {
  /** Left panel: the forbidden upward line y = x through (1, 1) and (2, 2). */
  left: { p1: [1, 1] as Pt, p2: [2, 2] as Pt },
  /** Right panel: I1: y = 4 − x and I2: y = 3.2 − 0.5x cross at X; B on I1, C on I2, same x. */
  i1: (x: number): number => 4 - x,
  i2: (x: number): number => 3.2 - 0.5 * x,
  X: [1.6, 2.4] as Pt,
  B: [2.4, 1.6] as Pt,
  C: [2.4, 2.0] as Pt,
}

/* ───────────── f4-3 ───────────── */

/** Utility of x movies with y = 2 pizzas: sqrt(2x). */
export const f43Utility = (x: number): number => Math.sqrt(2 * x)
export const F43_XS = [0, 1, 2, 3, 4] as const
/** Marginal utility of the n-th movie (n = 1 … 4). */
export const f43Marginal = (n: number): number => f43Utility(n) - f43Utility(n - 1)

/* ───────────── f4-4 ───────────── */

export const F44 = {
  P: [[1, 4], [2, 2], [4, 1]] as Pt[],
  curve: (x: number): number => 4 / x,
}
export const chordSlope = (a: Pt, b: Pt): number => (b[1] - a[1]) / (b[0] - a[0])
/** MRS of u = sqrt(xy) at (x, y) = −y/x. */
export const mrsCD = (x: number, y: number): number => -y / x
/** Tangent segment of the curve through (x, y), horizontal half-length `half` (data units). */
export const tangentSegment = (x: number, y: number, slope: number, half = 0.6): [Pt, Pt] => [
  [x - half, y - slope * half],
  [x + half, y + slope * half],
]

/* ───────────── f4-5: six shapes ───────────── */

export interface F45Panel {
  key: string
  title: string
  utility: string
  mrs: string
  curves: Pt[][]
  /** The dashed helper (the corner ray of the L-shapes), if any. */
  ray?: Pt[]
  /** Direction of higher utility. */
  arrow: [Pt, Pt]
}

const big = 7
export const F45_PANELS: F45Panel[] = [
  {
    key: 'subs',
    title: 'Perfect substitutes',
    utility: 'u = 2x + y',
    mrs: 'MRS = −2 everywhere',
    curves: [4, 8, 12].map((k) => [[0, k], [k / 2, 0]] as Pt[]),
    arrow: [[4.6, 0.7], [5.6, 1.2]],
  },
  {
    key: 'comp',
    title: 'Perfect complements',
    utility: 'u = min(x/3, y)',
    mrs: 'MRS not defined at the corner',
    curves: [0.5, 1, 2].map((L) => [[3 * L, big], [3 * L, L], [big, L]] as Pt[]),
    ray: [[0, 0], [big, big / 3]],
    arrow: [[1.2, 3.8], [2.2, 4.8]],
  },
  {
    key: 'cd',
    title: 'Cobb–Douglas',
    utility: 'u = √(xy)',
    mrs: 'MRS = −y/x',
    curves: [1, 4, 9].map((k) => sampleFn((x) => k / x, 0.12, big, 160)),
    arrow: [[4.4, 3.2], [5.4, 4.2]],
  },
  {
    key: 'ql',
    title: 'Quasi-linear',
    utility: 'u = √x + y',
    mrs: 'MRS = −1/(2√x)',
    curves: [3, 4, 5].map((k) => sampleFn((x) => k - Math.sqrt(x), 0, big, 160)),
    arrow: [[4.6, 4.3], [5.1, 5.3]],
  },
  {
    key: 'neutral',
    title: 'Neutral good y',
    utility: 'u = x',
    mrs: 'vertical (MRS not defined)',
    curves: [1, 2, 3].map((k) => [[k, 0], [k, big]] as Pt[]),
    arrow: [[3.8, 3], [5.4, 3]],
  },
  {
    key: 'bad',
    title: 'A bad y',
    utility: 'u = x − y',
    mrs: 'MRS = +1',
    curves: [0, 1, 2].map((k) => [[k, 0], [big, big - k]] as Pt[]),
    arrow: [[3.3, 4.7], [4.3, 3.7]],
  },
]

/* ───────────── i4-1: slide along an indifference curve ───────────── */

export const I41_DEFAULT = { a: 0.5, U: 2, x: 2 } as const
export const I41_STEP = 0.1
export const I41_X_MAX = 8
export const I41_Y_MAX = 8

/** y on the indifference curve u = U at movies x, for u = x^a y^(1−a). */
export const curveY = (U: number, a: number, x: number): number => Math.pow(U / Math.pow(x, a), 1 / (1 - a))

export interface I41Result {
  y: number
  muX: number
  muY: number
  mrs: number
  /** MRS from the formula −(a/(1−a))·(y/x). */
  mrsCheck: number
  yNew: number | null
  /** y − yNew, pizza given up for +0.1 movie; null if x + 0.1 is beyond the edge. */
  trade: number | null
  firstOrder: number
  /** True if y is above the plotted range. */
  offPlot: boolean
  atEdge: boolean
}

export function indifference(a: number, U: number, x: number): I41Result {
  const y = curveY(U, a, x)
  const muX = (a * U) / x
  const muY = ((1 - a) * U) / y
  const mrs = -muX / muY
  const atEdge = x + I41_STEP > I41_X_MAX + 1e-9
  const yNew = atEdge ? null : curveY(U, a, x + I41_STEP)
  return {
    y,
    muX,
    muY,
    mrs,
    mrsCheck: -(a / (1 - a)) * (y / x),
    yNew,
    trade: yNew === null ? null : y - yNew,
    firstOrder: -mrs * I41_STEP,
    offPlot: y > I41_Y_MAX,
    atEdge,
  }
}

/* ───────────── i4-2: ordinal utility ───────────── */

export type TransformKey = 'none' | 'square' | 'ln' | 'linear' | 'reciprocal' | 'negative'

export interface Transform {
  key: TransformKey
  label: string
  formula: string
  f: (u: number) => number
  increasing: boolean
}

export const TRANSFORMS: Transform[] = [
  { key: 'none', label: 'none: f = u', formula: 'u', f: (u) => u, increasing: true },
  { key: 'square', label: 'square: f = u²', formula: 'u²', f: (u) => u * u, increasing: true },
  { key: 'ln', label: 'natural log: f = ln u', formula: 'ln u', f: (u) => Math.log(u), increasing: true },
  { key: 'linear', label: 'linear: f = 3u + 5', formula: '3u + 5', f: (u) => 3 * u + 5, increasing: true },
  { key: 'reciprocal', label: 'reciprocal: f = 1/u (decreasing)', formula: '1/u', f: (u) => 1 / u, increasing: false },
  { key: 'negative', label: 'negative: f = −u (decreasing)', formula: '−u', f: (u) => -u, increasing: false },
]

export const I42_DEFAULT: { bundles: Pt[]; transform: TransformKey } = { bundles: [[1, 2], [2, 1], [2, 2]], transform: 'none' }
export const TIE_TOL = 0.0005
export const baseUtility = (b: Pt): number => Math.sqrt(b[0] * b[1])

export interface I42Row {
  name: string
  bundle: Pt
  u: number
  fu: number
  /** 1 = best; tied bundles share a rank. */
  rank: number
  tied: boolean
}

/** Rank by the transformed value f(u): higher is better; values within TIE_TOL share a rank. */
export function rankValues(values: number[]): { rank: number; tied: boolean }[] {
  return values.map((v, i) => {
    const higher = values.filter((w) => w - v > TIE_TOL).length
    const tied = values.some((w, j) => j !== i && Math.abs(w - v) <= TIE_TOL)
    return { rank: higher + 1, tied }
  })
}

export function ordinal(bundles: Pt[], key: TransformKey): { rows: I42Row[]; ranking: string; increasing: boolean } {
  const t = TRANSFORMS.find((x) => x.key === key) ?? TRANSFORMS[0]
  const names = ['A', 'B', 'C']
  const us = bundles.map(baseUtility)
  const fus = us.map(t.f)
  const rk = rankValues(fus)
  const rows = bundles.map((b, i) => ({ name: names[i], bundle: b, u: us[i], fu: fus[i], rank: rk[i].rank, tied: rk[i].tied }))
  return { rows, ranking: rankingText(rows), increasing: t.increasing }
}

/** "C best, A and B tied" style summary. */
export function rankingText(rows: I42Row[]): string {
  const groups = new Map<number, string[]>()
  for (const r of rows) groups.set(r.rank, [...(groups.get(r.rank) ?? []), r.name])
  const ordered = [...groups.entries()].sort((a, b) => a[0] - b[0])
  const phrase = (names: string[]) => (names.length === 1 ? names[0] : names.length === 2 ? `${names[0]} and ${names[1]}` : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`)
  if (ordered.length === 1) return `${phrase(ordered[0][1])} all tied`
  return ordered
    .map(([, names], i) => {
      const group = phrase(names)
      if (names.length > 1) return `${group} tied`
      return i === 0 ? `${group} best` : i === ordered.length - 1 ? `${group} worst` : `${group} next`
    })
    .join(', ')
}
