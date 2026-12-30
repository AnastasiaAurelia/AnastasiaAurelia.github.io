/** UC17 chapter 11 — pure maths for f11-1 … f11-6, i11-1 and i11-2 (surplus, efficiency, controls, taxes, Edgeworth box). */

export type Pt = [number, number]

/* ───────────── linear market: P = a − bQ (demand), P = c0 + cQ (supply). Market M = (20, 1/3, 0, 1/2) ───────────── */

export interface Market {
  a: number
  b: number
  c0: number
  c: number
}
export const MARKET_M: Market = { a: 20, b: 1 / 3, c0: 0, c: 0.5 }

export const demandP = (m: Market, Q: number): number => m.a - m.b * Q
export const supplyP = (m: Market, Q: number): number => m.c0 + m.c * Q
export const qStar = (m: Market): number => (m.a - m.c0) / (m.b + m.c)
export const pStar = (m: Market): number => demandP(m, qStar(m))
/** Total surplus up to Q: ∫(D − S) = (a − c0) Q − (b + c) Q²/2. */
export const surplusAt = (m: Market, Q: number): number => (m.a - m.c0) * Q - ((m.b + m.c) * Q * Q) / 2
/** Deadweight loss at traded quantity Q: (b + c)(Q* − Q)²/2. */
export const dwlAt = (m: Market, Q: number): number => ((m.b + m.c) * (qStar(m) - Q) ** 2) / 2

/* ───────────── f11-1 ───────────── */

export const F111 = {
  demand: (q: number): number => 200 - q,
  cs110: 4050,
  stay: 900,
  dropouts: 50,
  csOld: 5000,
}
/** Area of a triangle from vertices. */
export const triArea = (a: Pt, b: Pt, c: Pt): number => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2

/* ───────────── f11-3: W(Q) = 20Q − 5Q²/12 ───────────── */

export const gainOfUnit = (Q: number): number => 20 - (5 * Q) / 6
export const welfareM = (Q: number): number => 20 * Q - (5 * Q * Q) / 12
export const lossM = (Q: number): number => (5 / 12) * (24 - Q) ** 2
export const F113_POINTS: Pt[] = [0, 12, 15, 18, 24, 30].map((Q) => [Q, welfareM(Q)])
export const F113_LOSSES: Record<number, number> = { 12: 60, 15: 33.75, 18: 15, 24: 0, 30: 15 }

/* ───────────── f11-4 / f11-5 regions in market M ───────────── */

export const F114 = {
  floor: { p: 15, qd: 15, qs: 30, cs: 37.5, ps: 168.75, transfer: 45, dwl: 33.75, dCS: -58.5, dPS: 24.75, dW: -33.75 },
  ceiling: { p: 9, qs: 18, qd: 33, cs: 144, ps: 81, transfer: 54, dwl: 15, dCS: 48, dPS: -63, dW: -15 },
}
export const F115 = { t: 5, q: 18, pb: 14, ps: 9, cs: 54, ps_: 81, revenue: 90, dwl: 15 }

/* ───────────── i11-1: policy engine ───────────── */

export type Policy = 'ceiling' | 'floor' | 'tax' | 'subsidy' | 'quota'
export const POLICIES: Policy[] = ['ceiling', 'floor', 'tax', 'subsidy', 'quota']
export const I111_DEFAULT = { policy: 'tax' as Policy, level: 5, a: 20, b: 1 / 3, c0: 0, c: 0.5 }

export type Flag = 'none' | 'not-binding' | 'no-trade-tax' | 'no-trade-ceiling' | 'no-trade-floor' | 'negative-buyer-price'

export interface Outcome {
  Q: number
  /** Price buyers pay (the controlled price under a ceiling or floor). */
  pBuy: number
  /** Price sellers receive. */
  pSell: number
  /** Buyers' marginal value D(Q) and sellers' marginal cost S(Q) at the traded quantity. */
  dQ: number
  sQ: number
  cs: number
  ps: number
  /** Tax revenue minus subsidy cost (signed); zero for the other policies. */
  gov: number
  /** Licence rent (quota only), already included in `ps`. */
  rent: number
  w: number
  dwl: number
  wStar: number
  qStar: number
  pStar: number
  buyerShare: number | null
  flag: Flag
}

const clip0 = (v: number): number => (v > 0 ? v : 0)

export function outcome(m: Market, policy: Policy, x: number): Outcome {
  const { a, b, c0, c } = m
  const Qs = qStar(m)
  const Ps = pStar(m)
  const wStar = surplusAt(m, Qs)
  const base = { qStar: Qs, pStar: Ps, wStar }
  const efficient = (flag: Flag): Outcome => ({
    ...base,
    Q: Qs,
    pBuy: Ps,
    pSell: Ps,
    dQ: Ps,
    sQ: Ps,
    cs: (b * Qs * Qs) / 2,
    ps: (c * Qs * Qs) / 2,
    gov: 0,
    rent: 0,
    w: wStar,
    dwl: 0,
    buyerShare: policy === 'tax' ? b / (b + c) : null,
    flag,
  })
  const wedge = (Q: number, flag: Flag, govSign: 0 | 1 | -1): Outcome => {
    const dQ = demandP(m, Q)
    const sQ = supplyP(m, Q)
    const gov = govSign === 0 ? 0 : govSign === 1 ? x * Q : -x * Q
    const cs = (b * Q * Q) / 2
    const ps = (c * Q * Q) / 2
    return { ...base, Q, pBuy: dQ, pSell: sQ, dQ, sQ, cs, ps, gov, rent: 0, w: cs + ps + gov, dwl: dwlAt(m, Q), buyerShare: policy === 'tax' ? b / (b + c) : null, flag }
  }
  const EPS = 1e-9
  switch (policy) {
    case 'ceiling': {
      if (x >= Ps - EPS) return efficient('not-binding')
      if (x <= c0) {
        return { ...base, Q: 0, pBuy: x, pSell: x, dQ: a, sQ: c0, cs: 0, ps: 0, gov: 0, rent: 0, w: 0, dwl: wStar, buyerShare: null, flag: 'no-trade-ceiling' }
      }
      const Q = clip0((x - c0) / c)
      const cs = a * Q - (b * Q * Q) / 2 - x * Q
      const ps = x * Q - c0 * Q - (c * Q * Q) / 2
      return { ...base, Q, pBuy: x, pSell: x, dQ: demandP(m, Q), sQ: supplyP(m, Q), cs, ps, gov: 0, rent: 0, w: cs + ps, dwl: dwlAt(m, Q), buyerShare: null, flag: 'none' }
    }
    case 'floor': {
      if (x <= Ps + EPS) return efficient('not-binding')
      if (x >= a) {
        return { ...base, Q: 0, pBuy: x, pSell: x, dQ: a, sQ: c0, cs: 0, ps: 0, gov: 0, rent: 0, w: 0, dwl: wStar, buyerShare: null, flag: 'no-trade-floor' }
      }
      const Q = clip0((a - x) / b)
      const cs = a * Q - (b * Q * Q) / 2 - x * Q
      const ps = x * Q - c0 * Q - (c * Q * Q) / 2
      return { ...base, Q, pBuy: x, pSell: x, dQ: demandP(m, Q), sQ: supplyP(m, Q), cs, ps, gov: 0, rent: 0, w: cs + ps, dwl: dwlAt(m, Q), buyerShare: null, flag: 'none' }
    }
    case 'tax': {
      const Q = Qs - x / (b + c)
      if (Q <= 0) {
        // Q* − t/(b + c) ≤ 0 ⇔ t ≥ a − c0 (the whole gap between demand and supply at zero)
        return { ...base, Q: 0, pBuy: a, pSell: c0, dQ: a, sQ: c0, cs: 0, ps: 0, gov: 0, rent: 0, w: 0, dwl: wStar, buyerShare: b / (b + c), flag: 'no-trade-tax' }
      }
      return wedge(Q, 'none', 1)
    }
    case 'subsidy': {
      const Q = Qs + x / (b + c)
      return wedge(Q, demandP(m, Q) < 0 ? 'negative-buyer-price' : 'none', -1)
    }
    case 'quota': {
      if (x >= Qs - EPS) return efficient('not-binding')
      const Q = clip0(x)
      const dQ = demandP(m, Q)
      const sQ = supplyP(m, Q)
      const rent = (dQ - sQ) * Q
      const cs = (b * Q * Q) / 2
      const ps = (c * Q * Q) / 2 + rent
      return { ...base, Q, pBuy: dQ, pSell: sQ, dQ, sQ, cs, ps, gov: 0, rent, w: cs + ps, dwl: dwlAt(m, Q), buyerShare: null, flag: 'none' }
    }
  }
}

export const FLAG_TEXT: Record<Flag, string> = {
  none: '',
  'not-binding': 'Not binding: the market clears at Q*',
  'no-trade-tax': 'Tax exceeds the gap between demand and supply: no trade',
  'no-trade-ceiling': 'No seller will supply at this price',
  'no-trade-floor': 'No buyer will buy at this price: no trade',
  'negative-buyer-price': "Subsidy so large that the buyers' price D(Q) is below zero (the straight demand line is extended)",
}

/* ───────────── i11-2: tax on market M ───────────── */

export const I112_DEFAULT = { t: 5 } as const
export const I112_MAX = 20
const tidy = (v: number): number => (Math.abs(v) < 1e-9 ? 0 : v)
export const taxQ = (t: number): number => tidy(24 - 1.2 * t)
export const taxRevenue = (t: number): number => tidy(t * taxQ(t))
export const taxDwl = (t: number): number => 0.6 * t * t
export const taxCS = (t: number): number => taxQ(t) ** 2 / 6
export const taxPS = (t: number): number => taxQ(t) ** 2 / 4
export const taxBuyerPrice = (t: number): number => 12 + 0.4 * t
export const taxSellerPrice = (t: number): number => 12 - 0.6 * t
export const REVENUE_PEAK: Pt = [10, 120]
export const I112_MARKS: { t: number; R: number; dwl: number }[] = [
  { t: 5, R: 90, dwl: 15 },
  { t: 10, R: 120, dwl: 60 },
  { t: 15, R: 90, dwl: 135 },
  { t: 20, R: 0, dwl: 240 },
]

/* ───────────── f11-6: Edgeworth box (width 8 of x, height 6 of y) ───────────── */

export const BOX = { w: 8, h: 6 }
/** Contract curve in Ann's coordinates. */
export const contractY = (x: number): number => (6 * x) / (16 - x)
/** Budget line through Ann's endowment (8, 0), price ratio 2. */
export const budgetY = (x: number): number => (8 - x) / 2
/** Ann's indifference curve x y = U. */
export const annY = (x: number, U: number): number => U / x
/** Bob's indifference curve x_B y_B² = V in Ann's coordinates (lower branch, y_A = 6 − sqrt(V/(8 − x))). */
export const bobY = (x: number, V: number): number => 6 - Math.sqrt(V / (8 - x))
export const utilA = (x: number, y: number): number => x * y
export const utilB = (x: number, y: number): number => (8 - x) * (6 - y) ** 2
export const F116 = { eq: [4, 2] as Pt, endowment: [8, 0] as Pt, trade: [6, 2] as Pt }

/** Lens of mutual gains at the trade point: U_A ≥ 12 and U_B ≥ 32. Returns a closed polygon (lower curve left→right, upper right→left). */
export function lens(UA = 12, UB = 32, n = 400): Pt[] {
  const lower: Pt[] = []
  const upper: Pt[] = []
  for (let i = 1; i < n; i++) {
    const x = (BOX.w * i) / n
    const lo = annY(x, UA)
    const hi = bobY(x, UB)
    if (lo <= hi && lo >= 0 && hi <= BOX.h) {
      lower.push([x, lo])
      upper.push([x, hi])
    }
  }
  return [...lower, ...upper.reverse()]
}
/** Polygon area (shoelace). */
export const polyArea = (p: Pt[]): number => {
  let s = 0
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i]
    const [x2, y2] = p[(i + 1) % p.length]
    s += x1 * y2 - x2 * y1
  }
  return Math.abs(s) / 2
}

/* ───────────── chart windows ───────────── */

/** A "nice" tick step (1, 2, 2.5, 5 × 10^k) giving about `target` ticks over `span`. */
export function niceStep(span: number, target = 6): number {
  if (!(span > 0)) return 1
  const raw = span / target
  const mag = 10 ** Math.floor(Math.log10(raw))
  return [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw) ?? 10 * mag
}
/** Smallest multiple of the nice step that is at least `v`. */
export const niceMax = (v: number, target = 6): number => {
  const step = niceStep(v, target)
  return Math.ceil(v / step - 1e-9) * step
}
/** Ticks 0, step, … up to `max` (inclusive). */
export const niceTicks0 = (max: number, target = 6): number[] => {
  const step = niceStep(max, target)
  const out: number[] = []
  for (let v = 0; v <= max + step * 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}
