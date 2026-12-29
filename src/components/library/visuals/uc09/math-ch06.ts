import { tTwoSided, tUpper } from '../uc03/special'
import { BEERS } from './data-ch06'
import { ols, quad } from './ols'

export { BEERS }

/**
 * UC09 chapter 6 — pure mathematics for i6-1 (slope interval width), f6-1 … f6-3 and i6-2 (model builder) on the
 * 50-beer table. Checked against verification/ch06_verify.py in __tests__/uc09-ch06-math.test.ts.
 */

export const VARS = ['hops', 'malt', 'advertising', 'bitterness', 'investment'] as const
export type BeerVar = (typeof VARS)[number]
export const VAR_LABEL: Record<BeerVar, string> = { hops: 'Hops', malt: 'Malt', advertising: 'Advertising', bitterness: 'Bitterness', investment: 'Investment' }
export const VAR_UNIT: Record<BeerVar, string> = { hops: 'oz', malt: 'lb', advertising: '$', bitterness: 'scale pts', investment: '$ million' }

export const N_BEER = BEERS.length
export const SALES = BEERS.map((r) => r[0])
export const COL = (v: BeerVar) => BEERS.map((r) => r[1 + VARS.indexOf(v)])
export const SST_BEER = (() => {
  const m = SALES.reduce((s, v) => s + v, 0) / N_BEER
  return SALES.reduce((s, v) => s + (v - m) ** 2, 0)
})()

/** Sample standard deviation (n − 1 divisor) of each variable. */
export const SD: Record<BeerVar, number> = Object.fromEntries(
  VARS.map((v) => {
    const c = COL(v)
    const m = c.reduce((s, x) => s + x, 0) / c.length
    return [v, Math.sqrt(c.reduce((s, x) => s + (x - m) ** 2, 0) / (c.length - 1))]
  }),
) as Record<BeerVar, number>

/* ───────────── i6-1: width of a slope confidence interval ───────────── */

export const I61_B = 1665.0
export const I61_DEFAULT = { n: 50, s: 990.0973, sdx: 0.6998542, conf: 0.95 } // unrounded data fit: margin 406.35
export const I61_LIMITS = { n: [5, 500], s: [100, 2000], sdx: [0.1, 2] } as const

export interface I61Result {
  sxx: number
  se: number
  df: number
  tStar: number
  margin: number
  lo: number
  hi: number
  excludesZero: boolean
  ratio: number
}

/** Margin of error of a one-variable regression slope: t*(1 − conf, n − 2) · s / sqrt((n − 1) sd_x²). */
export function marginOf(n: number, s: number, sdx: number, conf: number): { sxx: number; se: number; df: number; tStar: number; margin: number } {
  const sxx = (n - 1) * sdx * sdx
  const se = s / Math.sqrt(sxx)
  const df = n - 2
  const tStar = tUpper(1 - conf, df)
  return { sxx, se, df, tStar, margin: tStar * se }
}

export const I61_DEFAULT_MARGIN = marginOf(I61_DEFAULT.n, I61_DEFAULT.s, I61_DEFAULT.sdx, I61_DEFAULT.conf).margin

export function i61(n: number, s: number, sdx: number, conf: number): I61Result {
  const m = marginOf(n, s, sdx, conf)
  const lo = I61_B - m.margin
  const hi = I61_B + m.margin
  return { ...m, lo, hi, excludesZero: lo > 0 || hi < 0, ratio: m.margin / I61_DEFAULT_MARGIN }
}

/** Margin against n (n from 5 to 500) at fixed s, sd_x, conf. */
export const marginCurve = (s: number, sdx: number, conf: number): [number, number][] =>
  Array.from({ length: 100 }, (_, k) => {
    const n = Math.round(5 + (k * 495) / 99)
    return [n, marginOf(n, s, sdx, conf).margin] as [number, number]
  })

/* ───────────── regression of sales on a subset of the five variables ───────────── */

export interface BeerTerm {
  name: string
  variable: BeerVar | null
  b: number
  se: number
  t: number
  p: number
  lo: number
  hi: number
  /** Effect of +1 sd (central, lower, upper); null for the intercept. */
  perSd: { c: number; lo: number; hi: number } | null
}

export interface BeerFit {
  vars: BeerVar[]
  k: number
  df: number
  tStar: number
  r2: number
  adjR2: number
  s: number
  sse: number
  terms: BeerTerm[]
  inv: number[][]
}

export function designRow(r: readonly number[], vars: readonly BeerVar[]): number[] {
  return [1, ...vars.map((v) => r[1 + VARS.indexOf(v)])]
}

const cache = new Map<string, BeerFit>()

/** Fit sales on the chosen variables (kept in VARS order) plus an intercept; null for an empty choice. */
export function fitBeer(chosen: readonly BeerVar[]): BeerFit | null {
  const vars = VARS.filter((v) => chosen.includes(v))
  if (!vars.length) return null
  const key = vars.join(',')
  const hit = cache.get(key)
  if (hit) return hit
  const f = ols(BEERS.map((r) => designRow(r, vars)), SALES)
  if (!f) return null
  const tStar = tUpper(0.05, f.df)
  const terms: BeerTerm[] = f.b.map((b, j) => {
    const v = j === 0 ? null : vars[j - 1]
    const t = b / f.se[j]
    const lo = b - tStar * f.se[j]
    const hi = b + tStar * f.se[j]
    return {
      name: v ? VAR_LABEL[v] : 'Intercept',
      variable: v,
      b,
      se: f.se[j],
      t,
      p: tTwoSided(t, f.df),
      lo,
      hi,
      perSd: v ? { c: b * SD[v], lo: lo * SD[v], hi: hi * SD[v] } : null,
    }
  })
  const out: BeerFit = { vars, k: vars.length, df: f.df, tStar, r2: f.r2, adjR2: f.adjR2, s: f.s, sse: f.sse, terms, inv: f.inv }
  cache.set(key, out)
  return out
}

export const FULL_VARS: readonly BeerVar[] = VARS
export const I62_PRESETS: Record<string, readonly BeerVar[]> = {
  'Full model': VARS,
  'Malt + advertising': ['malt', 'advertising'],
  'Bitterness only': ['bitterness'],
  'Hops + bitterness': ['hops', 'bitterness'],
}

/** p-value text: "< 0.0001" below 0.0001, else 4 decimals. */
export const fmtP = (p: number) => (p < 0.0001 ? '< 0.0001' : p.toFixed(4))

/* ───────────── f6-2: bitterness coefficient in five models ───────────── */

export const F62_MODELS: readonly { key: string; vars: readonly BeerVar[] }[] = [
  { key: 'A', vars: ['bitterness'] },
  { key: 'B', vars: ['hops', 'bitterness'] },
  { key: 'C', vars: ['hops', 'malt', 'advertising', 'bitterness', 'investment'] },
  { key: 'D', vars: ['hops', 'malt', 'advertising', 'bitterness'] },
  { key: 'E', vars: ['malt', 'advertising', 'bitterness'] },
]

export function f62() {
  return F62_MODELS.map((m) => {
    const f = fitBeer(m.vars) as BeerFit
    const t = f.terms.find((x) => x.variable === 'bitterness') as BeerTerm
    return { ...m, df: f.df, b: t.b, lo: t.lo, hi: t.hi, significant: t.lo > 0 || t.hi < 0 }
  })
}

/* ───────────── f6-1: effect of +1 sd, full model ───────────── */

export const F61_ORDER: readonly BeerVar[] = ['malt', 'advertising', 'hops', 'bitterness', 'investment']
export function f61() {
  const f = fitBeer(VARS) as BeerFit
  return F61_ORDER.map((v) => {
    const t = f.terms.find((x) => x.variable === v) as BeerTerm
    const p = t.perSd as { c: number; lo: number; hi: number }
    return { variable: v, sd: SD[v], ...p, excludesZero: p.lo > 0 || p.hi < 0 }
  })
}

/* ───────────── f6-3: confidence and prediction bands (malt + advertising, malt = 7) ───────────── */

export const F63_MALT = 7
export const F63_ADV: [number, number] = [130000, 190000]

export function f63Bands(adv: number) {
  const f = fitBeer(['malt', 'advertising']) as BeerFit
  const x0 = [1, F63_MALT, adv]
  const h0 = quad(x0, f.inv)
  const fit = f.terms[0].b + f.terms[1].b * F63_MALT + f.terms[2].b * adv
  const conf = f.tStar * f.s * Math.sqrt(h0)
  const pred = f.tStar * f.s * Math.sqrt(1 + h0)
  return { adv, fit, h0, conf, pred }
}

/** Beers whose malt is exactly 7 pounds: [beer number, advertising, sales]. */
export const F63_POINTS: [number, number, number][] = BEERS.map((r, i) => [i + 1, r[3], r[0]] as [number, number, number]).filter((_, i) => BEERS[i][2] === F63_MALT)
