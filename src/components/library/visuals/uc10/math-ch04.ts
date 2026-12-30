/**
 * UC10 chapter 4 — pure mathematics for f4-1, i4-1, f4-2, i4-2:
 *  - the subscriber stock S_{k+1} = S_k + I_k − O_k (Worked Example 4.1) with revenue 9 S and cost 1800 + 2 S,
 *  - the logistic S(t) = K / (1 + (K/S0 − 1) e^{−r t}) and the exponential fitted to its first w years.
 */

/* ───────────── Worked Example 4.1 (f4-1, i4-1) ───────────── */

export const W41_I = [30, 36, 42, 44, 40, 34, 28, 22]
export const W41_O = [6, 8, 11, 15, 20, 26, 30, 32]
export const W41_S0 = 120
/** Subscribers at quarters 0..8 given in the chapter (thousand). */
export const W41_S = [120, 144, 172, 203, 232, 252, 260, 258, 248]
export const W41_REVENUE = [1080, 1296, 1548, 1827, 2088, 2268, 2340, 2322, 2232]
export const W41_COST = [2040, 2088, 2144, 2206, 2264, 2304, 2320, 2316, 2296]

export const revenueOf = (s: number) => 9 * s
export const costOf = (s: number) => 1800 + 2 * s
/** Break-even subscribers: 9 S = 1800 + 2 S. */
export const BREAK_EVEN = 1800 / 7

export interface StockRun {
  /** Stock at quarters 0..n; once the stock reaches 0 it stays 0 (it cannot be negative). */
  S: number[]
  /** Raw net flow I_k − O_k for k = 1..n. */
  net: number[]
  /** First quarter at which leaving exceeded what was available (stock truncated at 0), or null. */
  emptiedAt: number | null
  /** Quarters (1-based) with I > O. */
  rising: number[]
  /** Index of the highest stock value (quarter), first one if tied; null when there is no interior peak. */
  peakQuarter: number | null
  peakValue: number
  maxNet: number
  /** Quarter k (1-based) with the largest net flow. */
  maxNetQuarter: number
  /** Worded verdict when there is no peak. */
  noPeak: string | null
}

export function runStock(I: number[], O: number[], S0: number): StockRun {
  const n = Math.min(I.length, O.length)
  const S = [S0]
  const net: number[] = []
  let emptiedAt: number | null = null
  for (let k = 0; k < n; k++) {
    const d = I[k] - O[k]
    net.push(d)
    const raw = S[k] + d
    if (emptiedAt !== null) S.push(0)
    else if (raw < 0) {
      emptiedAt = k + 1
      S.push(0)
    } else S.push(raw)
  }
  const rising = net.map((d, k) => (d > 0 ? k + 1 : 0)).filter((q) => q > 0)
  let best = 0
  for (let k = 1; k <= n; k++) if (S[k] > S[best]) best = k
  const interior = best > 0 && best < n
  let noPeak: string | null = null
  if (!interior) {
    const up = net.every((d) => d >= 0)
    const down = net.every((d) => d <= 0)
    if (up && down) noPeak = 'No peak: the stock stays level throughout'
    else if (up) noPeak = 'No peak: stock rises throughout'
    else if (down) noPeak = 'No peak: stock falls throughout'
    else noPeak = best === n ? 'No peak: the stock ends at its highest value' : 'No peak: the stock starts at its highest value'
  }
  let maxNetQuarter = 1
  for (let k = 1; k < n; k++) if (net[k] > net[maxNetQuarter - 1]) maxNetQuarter = k + 1
  return { S, net, emptiedAt, rising, peakQuarter: interior ? best : null, peakValue: S[best], maxNet: Math.max(...net), maxNetQuarter, noPeak }
}

/** Quarters between which the net flow changes sign from + to − (k means between quarter k and k + 1), or null. */
export function signChange(net: number[]): number | null {
  for (let k = 1; k < net.length; k++) if (net[k - 1] > 0 && net[k] <= 0) return k
  return null
}

/* ───────────── logistic and its short-window exponential (f4-2, i4-2) ───────────── */

export const F42 = { K: 1000, S0: 10, r: 0.9, w: 2, T: 8 }

export const logistic = (t: number, K: number, S0: number, r: number) => K / (1 + (K / S0 - 1) * Math.exp(-r * t))
/** Fitted growth rate g = ln(S(w)/S0)/w. */
export const fitRate = (K: number, S0: number, r: number, w: number) => Math.log(logistic(w, K, S0, r) / S0) / w
export const inflectionTime = (K: number, S0: number, r: number) => Math.log(K / S0 - 1) / r

export interface I42State {
  w: number
  T: number
  K: number
  r: number
  S0: number
  log: boolean
}
export const I42_DEFAULT: I42State = { w: 2, T: 8, K: 1000, r: 0.9, S0: 10, log: false }

export interface I42Result {
  valid: boolean
  g: number
  inflection: number
  ST: number
  ET: number
  ratio: number
  /** ET as shown: more than 1,000,000 is capped in words. */
  capped: boolean
  windowIncludesBend: boolean
  note: string | null
}

export function i42(s: I42State): I42Result {
  if (!(s.S0 < s.K)) return { valid: false, g: NaN, inflection: NaN, ST: NaN, ET: NaN, ratio: NaN, capped: false, windowIncludesBend: false, note: 'S0 must be below K' }
  const g = fitRate(s.K, s.S0, s.r, s.w)
  const ST = logistic(s.T, s.K, s.S0, s.r)
  const ET = s.S0 * Math.exp(g * s.T)
  const ratio = ET / ST
  const inflection = inflectionTime(s.K, s.S0, s.r)
  const windowIncludesBend = s.w >= inflection
  const note = windowIncludesBend && ratio < 1.5 ? 'Window includes the bend: extrapolation error is small' : null
  return { valid: true, g, inflection, ST, ET, ratio, capped: ET > 1e6, windowIncludesBend, note }
}

/** Number with thousands separators and the given decimals; "more than 1,000,000" above one million. */
export function thousandsText(v: number, digits = 1, cap = 1e6): string {
  if (!Number.isFinite(v)) return '—'
  if (v > cap) return 'more than 1,000,000'
  return v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

/** Step polyline through values v_i held on [edges_i, edges_{i+1}] (edges has one more element than values). */
export function stepPts(edges: number[], values: number[]): [number, number][] {
  const out: [number, number][] = []
  values.forEach((v, i) => {
    out.push([edges[i], v], [edges[i + 1], v])
  })
  return out
}

/** x where two piecewise-linear series (sampled at 0, 1, 2 …) cross inside each unit interval; sorted. */
export function crossings(a: number[], b: number[]): number[] {
  const xs: number[] = []
  for (let k = 0; k + 1 < a.length; k++) {
    const d0 = a[k] - b[k]
    const d1 = a[k + 1] - b[k + 1]
    if (d0 === 0) xs.push(k)
    else if (d0 * d1 < 0) xs.push(k + d0 / (d0 - d1))
  }
  return xs
}
