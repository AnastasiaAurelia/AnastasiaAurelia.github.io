/**
 * Pure maths for UC12 chapter 11 (f11-1 … f11-5, i11-1, i11-2): tranche attachment against severity, the two-period
 * leverage equilibrium (marginal buyer, price, leverage), the three-period crash, the waterfall accounting of the fall
 * and the lecture-quoted housing numbers. No React; every number is checked against the chapter's Python verification.
 */

/* ───────────── f11-1: default fraction needed to reach a tranche ───────────── */

export const TRANCHES = [
  { name: 'residual', from: 0, to: 0.05 },
  { name: 'BBB', from: 0.05, to: 0.09 },
  { name: 'A', from: 0.09, to: 0.14 },
  { name: 'AA', from: 0.14, to: 0.19 },
  { name: 'AAA', from: 0.19, to: 1 },
] as const

/** Default fraction f needed for the pool loss f·s to reach attachment `a` at severity s (capped at 1 = cannot be reached). */
export const defaultNeeded = (a: number, s: number): number => Math.min(1, a / s)
/** True when f ≤ 1 can reach the attachment point at severity s. */
export const reachable = (a: number, s: number): boolean => a / s <= 1 + 1e-12

export const SEVERITY_GRID: number[] = Array.from({ length: 91 }, (_, i) => Math.round((0.1 + i * 0.01) * 100) / 100)
export const AAA_POINTS: [number, number][] = [
  [0.2, 0.95],
  [0.5, 0.38],
  [0.75, 0.2533],
]

/* ───────────── f11-2 / i11-1: two-period leverage equilibrium ───────────── */

export interface Equilibrium2 {
  a: number
  p: number
  leverage: number
}

/** Marginal buyer, price and leverage for bad-state payoff d and borrowing limit L (0 ≤ L ≤ d). */
export function equilibrium2(d: number, L: number): Equilibrium2 {
  const a = (-(1 + d) + Math.sqrt((1 + d) ** 2 + 4 * (1 - d) * (1 + L))) / (2 * (1 - d))
  const p = d + (1 - d) * a
  return { a, p, leverage: p / (p - L) }
}

export interface Leverage2 extends Equilibrium2 {
  p0: number
  gain: number
  spendOwn: number
  spending: number
  priceTimesA: number
  buyers: number
}

export function leverageSummary(d: number, L: number): Leverage2 {
  const e = equilibrium2(d, L)
  const e0 = equilibrium2(d, 0)
  return { ...e, p0: e0.p, gain: e.p / e0.p - 1, spendOwn: 1 - e.a, spending: 1 - e.a + L, priceTimesA: e.p * e.a, buyers: 1 - e.a }
}

/** Curve of price against L for L in [0, d] (n + 1 points). */
export function priceCurve(d: number, n = 100): [number, number][] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const L = (d * i) / n
    return [L, equilibrium2(d, L).p] as [number, number]
  })
}

/* ───────────── f11-3 / f11-5 / i11-2: three-period economy ───────────── */

/** Node-D market clearing p c = b − c + L b with p = d + (1 − d) c, i.e. (1 − d) c² + (1 + d) c − (1 + L) b = 0 (L = d gives the chapter's equation). */
export function nodeD(b: number, L: number, d: number): { c: number; p: number } {
  // (d + (1-d)c) c = b - c + L b  ⇒  (1-d) c² + (d + 1) c − (1 + L) b = 0
  const A = 1 - d
  const B = 1 + d
  const C = -(1 + L) * b
  const c = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A)
  return { c, p: d + (1 - d) * c }
}

export interface Strategies {
  gold: number
  unlevered: number
  buyNow: number
  wait: number
}

export interface Crash {
  d: number
  b: number
  c: number
  p0: number
  pD: number
  fall: number
  fallPct: number
  leverage0: number
  leverageD: number
  wipedOut: number
  largestRevision: number
  overshoot: number
  /** Expected return of buying now with maximal leverage / waiting, for agent h. */
  B: (h: number) => number
  W: (h: number) => number
  strategies: (h: number) => Strategies
}

function crashAt(d: number, b: number): Crash {
  const { c, p } = nodeD(b, d, d)
  const pD = p
  const p0 = (1 - b + pD) / b
  const B = (h: number): number => (h * (1 - pD)) / (p0 - pD)
  const W = (h: number): number => h + (1 - h) * ((h * (1 - d)) / (pD - d))
  const v0 = (h: number): number => h + (1 - h) * (h + (1 - h) * d)
  const fall = p0 - pD
  const largest = (1 - d) / 4
  return {
    d,
    b,
    c,
    p0,
    pD,
    fall,
    fallPct: (100 * fall) / p0,
    leverage0: p0 / (p0 - pD),
    leverageD: pD / (pD - d),
    wipedOut: 1 - b,
    largestRevision: largest,
    overshoot: fall / largest,
    B,
    W,
    strategies: (h) => ({ gold: 1, unlevered: v0(h) / p0, buyNow: B(h), wait: W(h) }),
  }
}

/** Equilibrium b of Section 11.6 for bad-state payoff d, by sign change on a 3000-point grid then bisection; null if none. */
export function solveCrash(d: number): Crash | null {
  const lo = 0.3
  const hi = 0.9995
  const gap = (b: number): number => {
    const e = crashAt(d, b)
    return e.B(b) - e.W(b)
  }
  const N = 3000
  let prevB = lo
  let prevG = gap(lo)
  for (let i = 1; i <= N; i++) {
    const b = lo + ((hi - lo) * i) / N
    const g = gap(b)
    if (Number.isFinite(prevG) && Number.isFinite(g) && prevG * g <= 0) {
      let x0 = prevB
      let x1 = b
      let g0 = prevG
      for (let k = 0; k < 80; k++) {
        const mid = (x0 + x1) / 2
        const gm = gap(mid)
        if (g0 * gm <= 0) x1 = mid
        else {
          x0 = mid
          g0 = gm
        }
      }
      const root = (x0 + x1) / 2
      const out = crashAt(d, root)
      return Number.isFinite(out.p0) && Number.isFinite(out.pD) ? out : null
    }
    prevB = b
    prevG = g
  }
  return null
}

export const CRASH_D = 0.2

/** Pivotal agent b's valuations at node 0 and node D (f11-3 side label). */
export function pivotalRevision(h: number, d: number): { v0: number; vD: number; revision: number } {
  const vD = h + (1 - h) * d
  const v0 = h + (1 - h) * vD
  return { v0, vD, revision: v0 - vD }
}

export interface WaterfallStep {
  label: string
  from: number
  to: number
  change: number
  share: number
}

/** The three-step accounting of f11-5: news, then the borrowing limit, then the survivors. */
export function fallWaterfall(d: number = CRASH_D): { start: number; end: number; total: number; steps: WaterfallStep[] } | null {
  const e = solveCrash(d)
  if (!e) return null
  const s1 = nodeD(1, e.pD, d).p
  const s2 = nodeD(1, d, d).p
  const s3 = nodeD(e.b, d, d).p
  const levels = [e.p0, s1, s2, s3]
  const labels = ['news, leverage and optimists intact', 'leverage collapses', 'optimists wiped out']
  const total = e.p0 - s3
  const steps = labels.map((label, i) => ({ label, from: levels[i], to: levels[i + 1], change: levels[i + 1] - levels[i], share: (100 * (levels[i] - levels[i + 1])) / total }))
  return { start: e.p0, end: s3, total, steps }
}

/* ───────────── f11-4: housing numbers quoted in the lecture ───────────── */

export const HOUSE_PRICE: [number, number][] = [
  [2000, 100],
  [2006, 190],
]
export const HOUSE_DOWN: { year: number; down: number }[] = [
  { year: 2000, down: 14 },
  { year: 2006, down: 3 },
  { year: 2007, down: 25 },
]
/** Leverage = 1 / (down-payment fraction). */
export const housingLeverage = (downPct: number): number => 100 / downPct
