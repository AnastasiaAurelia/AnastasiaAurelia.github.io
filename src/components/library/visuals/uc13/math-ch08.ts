/**
 * UC13 chapter 8 — pure mathematics for f8-1 … f8-3, i8-1 and i8-2 (NPV profiles and IRRs, free cash flow waterfall,
 * Turbo Widgets, asset betas from comparables). No React.
 */

/* ───────────── NPV and IRR ───────────── */

export function npv(cfs: readonly number[], r: number): number {
  let s = 0
  for (let t = 0; t < cfs.length; t++) s += cfs[t] / (1 + r) ** t
  return s
}

/** dNPV/dr at r. */
export function npvSlope(cfs: readonly number[], r: number): number {
  let s = 0
  for (let t = 1; t < cfs.length; t++) s -= (t * cfs[t]) / (1 + r) ** (t + 1)
  return s
}

export const IRR_RANGE: [number, number] = [-0.5, 3]

/** Number of sign changes along the nonzero cash flows. */
export function signChanges(cfs: readonly number[]): number {
  let n = 0
  let prev = 0
  for (const c of cfs) {
    if (c === 0) continue
    const s = Math.sign(c)
    if (prev !== 0 && s !== prev) n++
    prev = s
  }
  return n
}

/** All roots of NPV(r) = 0 on (−50 %, 300 %): grid of 0.1 %, sign changes refined by bisection to 1e-8. */
export function irrRoots(cfs: readonly number[]): number[] {
  const steps = Math.round((IRR_RANGE[1] - IRR_RANGE[0]) / 0.001)
  const grid = (i: number) => IRR_RANGE[0] + i * 0.001
  const roots: number[] = []
  const push = (r: number) => {
    if (!roots.some((q) => Math.abs(q - r) < 1e-7)) roots.push(r)
  }
  let fPrev = npv(cfs, grid(0))
  for (let i = 1; i <= steps; i++) {
    const b = grid(i)
    const fb = npv(cfs, b)
    const a = grid(i - 1)
    if (fb === 0) push(b)
    else if (fPrev !== 0 && Math.sign(fPrev) !== Math.sign(fb)) {
      let lo = a
      let hi = b
      let flo = fPrev
      for (let k = 0; k < 80 && hi - lo > 1e-10; k++) {
        const mid = (lo + hi) / 2
        const fm = npv(cfs, mid)
        if (fm === 0) {
          lo = hi = mid
          break
        }
        if (Math.sign(fm) === Math.sign(flo)) {
          lo = mid
          flo = fm
        } else hi = mid
      }
      push((lo + hi) / 2)
    }
    fPrev = fb
  }
  return roots.sort((x, y) => x - y)
}

export type IrrState = 'empty' | 'nosign' | 'noroot' | 'ok'

export interface Profile {
  state: IrrState
  roots: number[]
  npvAt: number
  /** Intervals of r inside the plotted range where NPV > 0. */
  positive: [number, number][]
  curve: [number, number][]
  yRange: [number, number]
  /** What the IRR rule says: accept/reject when it is reliable, otherwise null. */
  irrRule: 'accept' | 'reject' | null
  npvRule: 'accept' | 'reject'
  /** Sign of NPV between the two roots when there are exactly two. */
  betweenSign: 1 | -1 | null
}

export const PLOT_R: [number, number] = [-0.2, 1]

export function profile(cfs: readonly number[], r: number): Profile {
  const nonzero = cfs.some((c) => c !== 0)
  const npvAt = npv(cfs, r)
  const npvRule = npvAt > 0 ? 'accept' : 'reject'
  if (!nonzero) return { state: 'empty', roots: [], npvAt, positive: [], curve: [], yRange: [-1, 1], irrRule: null, npvRule, betweenSign: null }
  const roots = irrRoots(cfs)
  const state: IrrState = signChanges(cfs) === 0 ? 'nosign' : roots.length === 0 ? 'noroot' : 'ok'
  const n = 240
  const curve: [number, number][] = Array.from({ length: n + 1 }, (_, i) => {
    const x = PLOT_R[0] + ((PLOT_R[1] - PLOT_R[0]) * i) / n
    return [x, npv(cfs, x)]
  })
  let lo = Math.min(0, ...curve.map((p) => p[1]))
  let hi = Math.max(0, ...curve.map((p) => p[1]))
  if (hi - lo < 1e-9) {
    lo -= 1
    hi += 1
  }
  const pad = (hi - lo) * 0.06
  const grid = 1200
  const positive: [number, number][] = []
  let start: number | null = null
  for (let i = 0; i <= grid; i++) {
    const x = PLOT_R[0] + ((PLOT_R[1] - PLOT_R[0]) * i) / grid
    const pos = npv(cfs, x) > 0
    if (pos && start === null) start = x
    if ((!pos || i === grid) && start !== null) {
      positive.push([start, pos ? x : x - (PLOT_R[1] - PLOT_R[0]) / grid])
      start = null
    }
  }
  let irrRule: 'accept' | 'reject' | null = null
  if (roots.length === 1 && npvSlope(cfs, roots[0]) < 0) irrRule = roots[0] > r ? 'accept' : 'reject'
  let betweenSign: 1 | -1 | null = null
  if (roots.length === 2) betweenSign = npv(cfs, (roots[0] + roots[1]) / 2) > 0 ? 1 : -1
  return { state, roots, npvAt, positive, curve, yRange: [lo - pad, hi + pad], irrRule, npvRule, betweenSign }
}

export const I81_DEFAULT = [-100, 230, -132, 0, 0, 0]
export const I81_PRESETS: { label: string; cfs: number[] }[] = [
  { label: 'Ordinary (-100, 60, 60)', cfs: [-100, 60, 60, 0, 0, 0] },
  { label: 'Land project 1 (-10, 20)', cfs: [-10, 20, 0, 0, 0, 0] },
  { label: 'Land project 2 (-20, 35)', cfs: [-20, 35, 0, 0, 0, 0] },
  { label: 'Two IRRs (-100, 230, -132)', cfs: [-100, 230, -132, 0, 0, 0] },
  { label: 'Loan (+100, -120)', cfs: [100, -120, 0, 0, 0, 0] },
]

/* ───────────── f8-1: land projects ───────────── */

export const npv1 = (r: number): number => -10 + 20 / (1 + r)
export const npv2 = (r: number): number => -20 + 35 / (1 + r)
export const F81 = { cost: 0.1, crossover: 0.5, irr1: 1, irr2: 0.75 } as const

/* ───────────── f8-2: free cash flow ───────────── */

export function freeCashFlow(p: { sales: number; cogs: number; dep: number; t: number; capex: number; nwcOld: number; nwcNew: number }) {
  const ebit = p.sales - p.cogs - p.dep
  const tax = p.t * ebit
  const nopat = ebit - tax
  const afterDep = nopat + p.dep
  const afterCapex = afterDep - p.capex
  const dNwc = p.nwcNew - p.nwcOld
  const fcf = afterCapex - dNwc
  return { ebit, tax, nopat, afterDep, afterCapex, dNwc, fcf }
}
export const F82 = { sales: 1200, cogs: 850, dep: 35, t: 0.38, capex: 40, nwcOld: 80, nwcNew: 95 }

/* ───────────── f8-3: Turbo Widgets ───────────── */

export const TURBO_RATE = 0.12
export const TURBO_CFS: number[] = [-22, 26.784, 26.784, 26.784, 26.784, 26.784, 25.344, 25.344, 25.344, 25.344, 30.544]
export const discounted = (cfs: readonly number[], r: number): number[] => cfs.map((c, t) => c / (1 + r) ** t)

/* ───────────── i8-2: asset betas of comparables ───────────── */

export interface Comp {
  include: boolean
  d: number
  e: number
  bd: number
  be: number
}
export const COMPS_DEFAULT: Comp[] = [
  { include: true, d: 200, e: 800, bd: 0.2, be: 1.5 },
  { include: true, d: 500, e: 500, bd: 0.2, be: 1.8 },
  { include: false, d: 500, e: 500, bd: 0.3, be: 1.2 },
  { include: false, d: 0, e: 0, bd: 0, be: 0 },
]

export function assetBeta(c: Comp): number | null {
  const v = c.d + c.e
  if (!(v > 0)) return null
  return (c.d / v) * c.bd + (c.e / v) * c.be
}

export function comparables(comps: Comp[], rf: number, mrp: number, zeroDebtBeta: boolean) {
  const rows = comps.map((c0) => {
    const c = zeroDebtBeta ? { ...c0, bd: 0 } : c0
    const ba = assetBeta(c)
    return { comp: c, assetBeta: ba, invalid: c0.include && ba === null, unusual: c0.include && ba !== null && c.be < c.bd }
  })
  const used = rows.filter((r) => r.comp.include && r.assetBeta !== null)
  const anyIncluded = rows.some((r) => r.comp.include)
  const avg = used.length ? used.reduce((a, r) => a + (r.assetBeta as number), 0) / used.length : null
  const avgEquity = used.length ? used.reduce((a, r) => a + r.comp.be, 0) / used.length : null
  return {
    rows,
    used: used.length,
    anyIncluded,
    avg,
    rA: avg === null ? null : rf + avg * mrp,
    avgEquity,
    rEquity: avgEquity === null ? null : rf + avgEquity * mrp,
  }
}
