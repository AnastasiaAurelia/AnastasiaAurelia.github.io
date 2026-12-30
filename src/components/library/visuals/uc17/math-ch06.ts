/** UC17 chapter 6 — pure maths for f6-1 … f6-6, i6-1 and i6-2 (food stamps, demand derivation, Engel curves, Slutsky split, market demand). */

import type { Pt } from './math-ch04'

export type { Pt }

/* ───────────── f6-1 / i6-1: cash versus food stamps (u = o + k·ln f) ───────────── */

export const I61_DEFAULT = { G: 500, M: 1000, k: 400 } as const

export interface StampResult {
  /** Cash choice (f_c, o_c) and stamp choice (f_s, o_s). */
  cash: Pt
  stamps: Pt
  uCash: number
  uStamps: number
  binds: boolean
  loss: number
  /** G − loss, or null where the formula does not apply (M + G_eq < k). */
  equivalent: number | null
  /** True when the household would like more food than M + G can buy. */
  cornerCash: boolean
}

export const quasiU = (f: number, o: number, k: number): number => o + k * Math.log(f)

export function stampChoice(G: number, M: number, k: number): StampResult {
  const total = M + G
  const fc = Math.min(k, total)
  const oc = total - fc
  const fs = Math.max(fc, G)
  const os = total - fs
  const uCash = quasiU(fc, oc, k)
  const uStamps = quasiU(fs, os, k)
  const binds = fc < G
  const loss = binds ? uCash - uStamps : 0
  const eq = G - loss
  return { cash: [fc, oc], stamps: [fs, os], uCash, uStamps, binds, loss, equivalent: M + eq >= k ? eq : null, cornerCash: k > total }
}

/** Indifference curve o = u − k·ln f. */
export const quasiCurveO = (u: number, k: number, f: number): number => u - k * Math.log(f)

/** Stamp budget line: o = M for f ≤ G, then f + o = M + G. */
export const stampLine = (G: number, M: number, fMax: number): Pt[] => [[0, M], [G, M], [Math.min(fMax, M + G), Math.max(0, M + G - fMax)]]

export const F61 = {
  G: 500,
  M: 1000,
  k: 400,
  x1: [400, 600] as Pt,
  x2: [400, 1100] as Pt,
  x3: [500, 1000] as Pt,
  y1: [900, 100] as Pt,
  y2: [1200, 300] as Pt,
}

/* ───────────── f6-2 / f6-3 / f6-4 / i6-2: Cobb–Douglas demand and Slutsky ───────────── */

export const demandCD = (s: number, I: number, px: number, py: number): Pt => [(s * I) / px, ((1 - s) * I) / py]

export const F62 = {
  I: 96,
  py: 16,
  prices: [6, 8, 12],
  bundles: { C: [8, 3], A: [6, 3], B: [4, 3] } as Record<string, Pt>,
  levels: { C: 24, A: 18, B: 12 },
}
/** Demand curve p = 48/x for u = sqrt(xy), I = 96, py = 16. */
export const price62 = (x: number): number => 48 / x

export const F63 = {
  px: 8,
  py: 16,
  incomes: [64, 96, 128],
  bundles: { C: [4, 2], A: [6, 3], B: [8, 4] } as Record<string, Pt>,
}
/** Demand curve at income I: p = I/(2x). */
export const price63 = (I: number, x: number): number => I / (2 * x)
export const engel63 = (x: number): number => 16 * x

export const I62_DEFAULT = { px0: 8, px1: 12, py: 16, I: 96, s: 0.5 } as const

export interface SlutskyResult {
  a: Pt
  b: Pt
  c: Pt
  uBar: number
  /** Income that buys the compensated bundle at the new price. */
  e: number
  compensation: number
  subX: number
  subY: number
  incX: number
  incY: number
  totX: number
  totY: number
  /** |(sub + income) − total| for movies and pizzas. */
  checkX: number
  checkY: number
  noChange: boolean
}

export function slutsky(px0: number, px1: number, py: number, I: number, s: number): SlutskyResult {
  const a = demandCD(s, I, px0, py)
  const uBar = Math.pow(a[0], s) * Math.pow(a[1], 1 - s)
  const bx = uBar * Math.pow((s * py) / ((1 - s) * px1), 1 - s)
  const by = uBar * Math.pow(((1 - s) * px1) / (s * py), s)
  const c = demandCD(s, I, px1, py)
  const e = px1 * bx + py * by
  const subX = bx - a[0]
  const subY = by - a[1]
  const incX = c[0] - bx
  const incY = c[1] - by
  const totX = c[0] - a[0]
  const totY = c[1] - a[1]
  return { a, b: [bx, by], c, uBar, e, compensation: e - I, subX, subY, incX, incY, totX, totY, checkX: Math.abs(subX + incX - totX), checkY: Math.abs(subY + incY - totY), noChange: px1 === px0 }
}

/** Cobb–Douglas indifference curve through utility u with share s: y = (u / x^s)^(1/(1−s)). */
export const cdY = (u: number, s: number, x: number): number => Math.pow(u / Math.pow(x, s), 1 / (1 - s))

/* ───────────── f6-5: rice with a calorie floor ───────────── */

/** Rice demand at income 7 as a function of the price: x = 11/(6 − p). */
export const rice = (p: number): number => 11 / (6 - p)
export const F65_POINTS: Pt[] = [[2, 0.5], [2.2, 1], [2.292, 1.2], [2.75, 2], [3, 7 / 3]]
/** Rice Engel curve at price 1: x = 3.6 − 0.2·I for I in [3, 18]. */
export const riceEngel = (I: number): number => 3.6 - 0.2 * I

/* ───────────── f6-6: market demand as a horizontal sum ───────────── */

export const qA = (p: number): number => 48 / p
export const qB = (p: number): number => Math.max(0, 20 - p)
export const qMarket = (p: number): number => qA(p) + qB(p)
export const F66_PRICES = [6, 8, 12, 16, 24]
