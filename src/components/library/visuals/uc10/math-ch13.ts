/**
 * UC10 chapter 13 — pure mathematics for f13-1 (reference-mode sketches), f13-3 and i13-1 (staffing ratio under
 * steady fleet growth with a hiring delay, perceived quality, hiring ahead) and f13-4 (loop dominance map).
 * The sketches are ILLUSTRATIVE hypotheses (only the three dates come from the course).
 */

/* ───────────── f13-1: reference modes ───────────── */

export const T_PTS = [1981.25, 1982.0, 1983.0, 1984.0, 1985.8, 1986.7] as const
export const T_START = 1981.25
export const T_END = 1986.7
export const X_RANGE: [number, number] = [1981, 1987]
export const DATES = [
  { t: 1981.25, short: 'a', text: 'first flight, Apr 1981' },
  { t: 1985.8, short: 'b', text: '5th largest carrier, Oct 1985' },
  { t: 1986.71, short: 'c', text: 'sold to Texas Air, 15 Sep 1986' },
] as const

export const TARGET_PER_AIRCRAFT = 55
export const BASE_WEEK = 40
export const PEAK_RATIO = 38

export const FLEET = [3, 10, 25, 50, 100, 60] as const
export const RATIO = [55, 55, 50, 44, 38, 45] as const
/** Employees index = ratio × fleet / 38 (so that 100 at the peak, consistent with panels 1 and 3). */
export const EMPLOYEES = RATIO.map((r, i) => (r * FLEET[i]) / PEAK_RATIO)
/** Workweek = 40 × 55 / ratio. */
export const WEEK = RATIO.map((r) => (BASE_WEEK * TARGET_PER_AIRCRAFT) / r)
export const Q_PERCEIVED = [1.0, 1.0, 0.99, 0.93, 0.78, 0.55] as const
/** Actual quality q = ratio / 55. */
export const Q_ACTUAL = RATIO.map((r) => r / TARGET_PER_AIRCRAFT)
export const LOAD = [0.55, 0.65, 0.72, 0.75, 0.72, 0.58] as const
export const PROFIT = [-5, 5, 20, 45, 60, -100] as const
export const FARE_PE = 0.09
export const FARE_COMP = 0.16

export type Pts = [number, number][]
/** Points (t, v) of a sketch curve at the six key times. */
export const keyPts = (v: readonly number[]): Pts => T_PTS.map((t, i) => [t, v[i]] as [number, number])

/** Piecewise-linear interpolation through the key times (held constant outside the range). */
export function sketchAt(v: readonly number[], t: number): number {
  if (t <= T_PTS[0]) return v[0]
  for (let i = 1; i < T_PTS.length; i++) {
    if (t <= T_PTS[i]) {
      const u = (t - T_PTS[i - 1]) / (T_PTS[i] - T_PTS[i - 1])
      return v[i - 1] + u * (v[i] - v[i - 1])
    }
  }
  return v[v.length - 1]
}

/* ───────────── f13-3, i13-1: staffing ratio ───────────── */

export const W_TARGET = 55
export const ADEQUATE = 0.95

export interface StaffParams {
  /** Annual fleet growth G as a fraction (1 = 100 percent). */
  G: number
  /** Hiring delay (years). */
  tauH: number
  /** Perception time (years). */
  tauP: number
  /** Hire-ahead time T (years). */
  T: number
}
export const I131_DEFAULT: StaffParams = { G: 1, tauH: 0.5, tauP: 1, T: 0 }

export const growthRate = (G: number) => Math.log(1 + G)
export const rStar = (g: number, tauH: number, T = 0) => Math.exp(g * T) / (1 + g * tauH)
export const lambdaOf = (g: number, tauH: number) => (1 + g * tauH) / tauH
export const ratioAt = (rs: number, lam: number, t: number) => rs + (1 - rs) * Math.exp(-lam * t)
/** Optimal hire-ahead time ln(1 + g τh) / g (τh when g = 0). */
export const optimalAhead = (g: number, tauH: number) => (g === 0 ? tauH : Math.log(1 + g * tauH) / g)
/** Fleet growth (fraction per year) at which r* = 0.95 with no hiring ahead: exp((1/0.95 − 1)/τh) − 1. */
export const growthCap = (tauH: number) => Math.exp((1 / ADEQUATE - 1) / tauH) - 1

/** Closed-form perceived quality for actual quality q = r (valid when r* ≤ 1). Uses the limit formula near λτP = 1. */
export function perceivedClosed(rs: number, lam: number, tauP: number, t: number): number {
  if (rs >= 1) return 1
  const k = lam * tauP
  const a = Math.exp(-lam * t)
  const b = Math.exp(-t / tauP)
  if (Math.abs(k - 1) < 0.001) return rs + (1 - rs) * (1 + t / tauP) * b
  return rs + ((1 - rs) * (a - k * b)) / (1 - k)
}

/**
 * Perceived quality by RK4 on dQ/dt = (min(1, r(t)) − Q)/τP, Q(0) = 1, `steps` steps over [0, tMax].
 * Returns the sampled values at steps + 1 equal intervals.
 */
export function perceivedNumeric(rs: number, lam: number, tauP: number, tMax: number, steps = 2000): number[] {
  const q = (t: number) => Math.min(1, ratioAt(rs, lam, t))
  const fn = (t: number, Q: number) => (q(t) - Q) / tauP
  const h = tMax / steps
  const out = [1]
  let Q = 1
  for (let i = 0; i < steps; i++) {
    const t = i * h
    const k1 = fn(t, Q)
    const k2 = fn(t + h / 2, Q + (h / 2) * k1)
    const k3 = fn(t + h / 2, Q + (h / 2) * k2)
    const k4 = fn(t + h, Q + h * k3)
    Q += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4)
    out.push(Q)
  }
  return out
}

export const I131_T_MAX = 4

export interface I131Result {
  g: number
  rs: number
  lam: number
  noGrowth: boolean
  /** Percent of overstaffing when r* > 1 (else 0). */
  overstaffedPct: number
  empPerAircraft: number
  workweek: number
  tauConst: number
  r1: number
  Q1: number
  Q2: number
  fleet1: number
  fleet2: number
  Tstar: number
  TstarQuarters: number
  Gcap: number
}

export function i131(p: StaffParams): I131Result {
  const g = growthRate(p.G)
  const rs = rStar(g, p.tauH, p.T)
  const lam = lambdaOf(g, p.tauH)
  const Tstar = optimalAhead(g, p.tauH)
  return {
    g,
    rs,
    lam,
    noGrowth: p.G === 0,
    overstaffedPct: rs > 1 ? (rs - 1) * 100 : 0,
    empPerAircraft: W_TARGET * rs,
    workweek: BASE_WEEK / Math.min(1, rs),
    tauConst: 1 / lam,
    r1: ratioAt(rs, lam, 1),
    Q1: perceivedClosed(rs, lam, p.tauP, 1),
    Q2: perceivedClosed(rs, lam, p.tauP, 2),
    fleet1: Math.exp(g),
    fleet2: Math.exp(2 * g),
    Tstar,
    TstarQuarters: Tstar * 4,
    Gcap: growthCap(p.tauH) * 100,
  }
}

/** Curves of i13-1 at `n + 1` equal steps over [0, 4]: staffing ratio, perceived quality, fleet multiple. */
export function i131Curves(p: StaffParams, n = 240) {
  const g = growthRate(p.G)
  const rs = rStar(g, p.tauH, p.T)
  const lam = lambdaOf(g, p.tauH)
  const r: Pts = []
  const Q: Pts = []
  const A: Pts = []
  for (let i = 0; i <= n; i++) {
    const t = (I131_T_MAX * i) / n
    r.push([t, ratioAt(rs, lam, t)])
    Q.push([t, perceivedClosed(rs, lam, p.tauP, t)])
    A.push([t, Math.exp(g * t)])
  }
  return { r, Q, A }
}

/** Polygons (closed point lists) between r and Q where Q > r (the "hidden gap"). */
export function hiddenGap(r: Pts, Q: Pts, eps = 1e-6): Pts[] {
  const out: Pts[] = []
  let lo: Pts = []
  let hi: Pts = []
  const flush = () => {
    if (lo.length >= 2) out.push([...hi, ...lo.reverse()])
    lo = []
    hi = []
  }
  for (let i = 0; i < r.length; i++) {
    if (Q[i][1] > r[i][1] + eps) {
      hi.push(Q[i])
      lo.push(r[i])
    } else flush()
  }
  flush()
  return out
}

/** f13-3 curves: [G as fraction, plateau, rate]. */
export const F133_GROWTHS = [0.25, 0.5, 1] as const
export const F133_TAU = 0.5

/* ───────────── f13-4: loop dominance ───────────── */

export const DOM_T = [1981.25, 1983.0, 1984.5, 1985.8, 1986.7] as const
export const TURN_T = 1985.5
export const PHASES = [
  { name: 'rise', from: 1981.25, to: 1984.5 },
  { name: 'turn', from: 1984.5, to: 1985.5 },
  { name: 'collapse', from: 1985.5, to: 1986.7 },
] as const
export interface LoopBand {
  code: string
  kind: 'R' | 'B'
  s: readonly number[]
}
export const DOMINANCE: LoopBand[] = [
  { code: 'R1', kind: 'R', s: [0.8, 1.0, 0.9, 0.5, 0.9] },
  { code: 'R2', kind: 'R', s: [0.7, 0.8, 0.7, 0.4, 0.6] },
  { code: 'R3', kind: 'R', s: [0.0, 0.1, 0.3, 0.6, 0.8] },
  { code: 'B1', kind: 'B', s: [0.1, 0.1, 0.2, 0.5, 0.8] },
  { code: 'B2', kind: 'B', s: [0.0, 0.1, 0.3, 0.7, 1.0] },
  { code: 'B3', kind: 'B', s: [0.6, 0.5, 0.4, 0.4, 0.2] },
]

/** Dominance strength at calendar time t (linear between the key times, held outside). */
export function dominanceAt(s: readonly number[], t: number): number {
  if (t <= DOM_T[0]) return s[0]
  for (let i = 1; i < DOM_T.length; i++) {
    if (t <= DOM_T[i]) {
      const u = (t - DOM_T[i - 1]) / (DOM_T[i] - DOM_T[i - 1])
      return s[i - 1] + u * (s[i] - s[i - 1])
    }
  }
  return s[s.length - 1]
}

/** Sample times of a ribbon: the key times, the turn time and a regular grid (so that corners are exact). */
export function ribbonTimes(step = 0.1): number[] {
  const set = new Set<number>([...DOM_T, TURN_T])
  for (let t = DOM_T[0]; t < DOM_T[DOM_T.length - 1]; t += step) set.add(Math.round(t * 1000) / 1000)
  return [...set].sort((a, b) => a - b)
}

/** Negative-link counts of the six loops of Figure 13.2 (legend table). */
export const NEG_LINKS: Record<string, number> = { R1: 0, R2: 0, R3: 2, B1: 1, B2: 3, B3: 1 }
