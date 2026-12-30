/** UC17 chapter 5 — pure maths for f5-1 … f5-5, i5-1 and i5-2 (budget lines, tangency, corner and kink optima, demand). */

import { sampleFn, type Pt } from './math-ch04'

export type { Pt }

/** Budget line y = (I − px·x)/py. */
export const budgetY = (I: number, px: number, py: number, x: number): number => (I - px * x) / py

/* ───────────── f5-1 / f5-2 / f5-3 ───────────── */

export const F51 = { I: 96, px: 8, py: 16, outside: [8, 4] as Pt }
export const cost = (px: number, py: number, b: Pt): number => px * b[0] + py * b[1]

export const F53 = {
  bundles: { A: [2, 5], B: [10, 1], C: [4.5, 2.2], D: [6, 3], E: [8, 4] } as Record<string, Pt>,
  levels: [10, 18, 32],
}

/* ───────────── i5-1: slide along the budget line ───────────── */

export const I51_DEFAULT = { px: 8, py: 16, I: 96, a: 0.5, x: 2 } as const
const EPS = 1e-9

export type Direction = 'more' | 'fewer' | 'optimal'

export interface I51Result {
  xMax: number
  /** The bundle actually used (x clamped to the budget line). */
  x: number
  moved: boolean
  y: number
  /** |MRS| = a/(1−a)·y/x; null at x = 0 (unbounded). */
  R: number | null
  ratio: number
  u: number
  direction: Direction
  xStar: number
  yStar: number
  uStar: number
}

export const utilCD = (x: number, y: number, a: number): number => (x <= 0 || y <= 0 ? 0 : Math.pow(x, a) * Math.pow(y, 1 - a))

export function slideBudget(px: number, py: number, I: number, a: number, xRaw: number): I51Result {
  const xMax = I / px
  const moved = xRaw > xMax + 1e-9
  const x = Math.min(Math.max(xRaw, 0), xMax)
  const yRaw = budgetY(I, px, py, x)
  const y = yRaw < 1e-9 ? 0 : yRaw
  const ratio = px / py
  const R = x <= 0 ? null : (a / (1 - a)) * (y / x)
  const direction: Direction = R === null || R > ratio + EPS ? 'more' : R < ratio - EPS ? 'fewer' : 'optimal'
  const xStar = (a * I) / px
  const yStar = ((1 - a) * I) / py
  return { xMax, x, moved, y, R, ratio, u: utilCD(x, y, a), direction, xStar, yStar, uStar: utilCD(xStar, yStar, a) }
}

/** Utility along the budget line g(x) = u(x, y(x)). */
export const gAlong = (px: number, py: number, I: number, a: number, x: number): number => utilCD(x, Math.max(0, budgetY(I, px, py, x)), a)

/** Cobb–Douglas indifference curve y = (u0 / x^a)^(1/(1−a)). */
export const cdCurve = (u0: number, a: number, x: number): number => Math.pow(u0 / Math.pow(x, a), 1 / (1 - a))

/* ───────────── f5-4: demand from tangencies ───────────── */

export const F54 = {
  I: 96,
  py: 16,
  prices: [8, 12, 16],
  /** Optimum of u = sqrt(xy): x = I/(2px), y = I/(2py). */
  optimum: (px: number): Pt => [48 / px, 3],
  level: (px: number): number => (48 / px) * 3,
}

/* ───────────── f5-5: three failures of interior tangency ───────────── */

export const F55 = {
  subs: { opt: [0, 6] as Pt, levels: [12, 18, 24] },
  comp: { opt: [10, 20] as Pt, corners: [[7, 14], [10, 20], [13, 26]] as Pt[] },
  ql: { opt: [0.6, 0] as Pt, candidate: [1, -0.2] as Pt, level: Math.sqrt(0.6) },
}

/* ───────────── i5-2: preference types and the demand curve ───────────── */

export type PrefType = 'cd' | 'comp' | 'subs' | 'ql'
export type Status = 'interior' | 'kink' | 'corner' | 'tie'

export interface PrefParams {
  a: number
  /** Perfect substitutes: u = αx + βy. */
  subsAlpha: number
  subsBeta: number
  /** Perfect complements: u = min(x/α, y/β). */
  compAlpha: number
  compBeta: number
  /** Quasi-linear: u = c·√x + y. */
  c: number
}

export const I52_DEFAULT = {
  type: 'cd' as PrefType,
  px: 8,
  py: 16,
  I: 96,
  params: { a: 0.5, subsAlpha: 1, subsBeta: 3, compAlpha: 1, compBeta: 2, c: 2 } as PrefParams,
}

export interface Choice {
  /** null for a tie: no single optimum. */
  x: number | null
  y: number | null
  status: Status
  /** Perfect substitutes: α/px and β/py. */
  bangs?: [number, number]
  /** Quasi-linear: interior candidate x0 and threshold income px·x0. */
  x0?: number
  threshold?: number
}

export function choose(type: PrefType, p: PrefParams, px: number, py: number, I: number): Choice {
  switch (type) {
    case 'cd':
      return { x: (p.a * I) / px, y: ((1 - p.a) * I) / py, status: 'interior' }
    case 'comp': {
      const den = p.compAlpha * px + p.compBeta * py
      return { x: (p.compAlpha * I) / den, y: (p.compBeta * I) / den, status: 'kink' }
    }
    case 'subs': {
      const bx = p.subsAlpha / px
      const by = p.subsBeta / py
      if (Math.abs(bx - by) < EPS) return { x: null, y: null, status: 'tie', bangs: [bx, by] }
      return bx > by ? { x: I / px, y: 0, status: 'corner', bangs: [bx, by] } : { x: 0, y: I / py, status: 'corner', bangs: [bx, by] }
    }
    case 'ql': {
      const x0 = Math.pow((p.c * py) / (2 * px), 2)
      const threshold = px * x0
      return threshold <= I ? { x: x0, y: (I - threshold) / py, status: 'interior', x0, threshold } : { x: I / px, y: 0, status: 'corner', x0, threshold }
    }
  }
}

/** Quantity of movies demanded at price px (null at an exact substitutes tie). */
export const demandX = (type: PrefType, p: PrefParams, px: number, py: number, I: number): number | null => choose(type, p, px, py, I).x

export interface DemandCurve {
  /** Continuous pieces, each a list of [quantity, price] points. */
  pieces: Pt[][]
  /** Perfect substitutes: the price at which demand jumps and the two quantities. */
  jump: { price: number; from: number; to: number } | null
}

/** Demand for x over px ∈ [1, 30] (step 0.1) with py, I and the preferences fixed. */
export function demandCurve(type: PrefType, p: PrefParams, py: number, I: number): DemandCurve {
  const prices = Array.from({ length: 291 }, (_, i) => Math.round((1 + i * 0.1) * 10) / 10)
  if (type === 'subs') {
    const pj = (p.subsAlpha * py) / p.subsBeta
    const lo: Pt[] = []
    const hi: Pt[] = []
    for (const pr of prices) {
      if (pr < pj - EPS) lo.push([I / pr, pr])
      else if (pr > pj + EPS) hi.push([0, pr])
    }
    const jump = pj >= 1 && pj <= 30 ? { price: pj, from: I / pj, to: 0 } : null
    if (jump) {
      lo.push([I / pj, pj])
      hi.unshift([0, pj])
    }
    return { pieces: [lo, hi].filter((s) => s.length > 0), jump }
  }
  return { pieces: [prices.map((pr) => [demandX(type, p, pr, py, I) ?? 0, pr] as Pt)], jump: null }
}

/** Indifference curve through the optimum, as pieces in the (x, y) plane up to xMax. */
export function indifferencePieces(type: PrefType, p: PrefParams, opt: Choice, xMax: number, yMax: number): Pt[][] {
  if (opt.x === null || opt.y === null) return []
  const { x, y } = { x: opt.x, y: opt.y }
  switch (type) {
    case 'cd': {
      const u0 = utilCD(x, y, p.a)
      return u0 > 0 ? [sampleFn((t) => cdCurve(u0, p.a, t), Math.max(xMax * 0.01, 1e-6), xMax, 200)] : []
    }
    case 'comp':
      return [[[x, yMax], [x, y], [xMax, y]]]
    case 'subs': {
      const u0 = p.subsAlpha * x + p.subsBeta * y
      return [[[0, u0 / p.subsBeta], [u0 / p.subsAlpha, 0]]]
    }
    case 'ql': {
      const u0 = p.c * Math.sqrt(x) + y
      return [sampleFn((t) => u0 - p.c * Math.sqrt(t), 0, xMax, 200)]
    }
  }
}
