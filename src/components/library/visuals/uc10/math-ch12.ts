/**
 * UC10 chapter 12 — pure mathematics for the closed VCR model of Section 12.5 (Euler, step 1/32 year,
 * order-6 retirement delay), the synthetic history, the calibration loss (SSE) and the sensitivity experiments
 * (f12-2 … f12-5, i12-1, i12-2).
 */

export interface VcrParams {
  a: number
  q: number
  Pref: number
  life: number
  f: number
  E0: number
  g: number
  N0: number
  C0: number
  markup: number
  AT: number
  u: number
  FC: number
}
export const VCR_BASE: VcrParams = { a: 0.008, q: 0.65, Pref: 2500, life: 8, f: 0.2, E0: 0.1, g: 0.016, N0: 71, C0: 1900, markup: 0.2, AT: 1 / 12, u: 1, FC: 300 }
export const VCR_DT = 1 / 32
export const VCR_T = 20
export const VCR_ORDER = 6
/** Launch price (E = E0): (1 + markup) C0 = 2280. */
export const LAUNCH_PRICE = 2280

export interface VcrSwitches {
  /** Replace the price by `testPrice`. */
  price?: boolean
  testPrice?: number
  /** Replace the purchase rate by STEP(testPurchases, 2). */
  purchases?: boolean
  testPurchases?: number
  /** Feed 1·exp(0.3 t) into cumulative experience instead of purchases. */
  experience?: boolean
}

export interface VcrRun {
  t: number[]
  N: number[]
  A: number[]
  B: number[]
  price: number[]
  fwa: number[]
  sales: number[]
  R: number[]
  E: number[]
  cost: number[]
  /** Net income per year ($ million per year): sales (price − cost) − FC. */
  ni: number[]
}

export function simulateVcr(over: Partial<VcrParams> = {}, sw: VcrSwitches = {}): VcrRun {
  const p = { ...VCR_BASE, ...over }
  const n = Math.round(VCR_T / VCR_DT)
  const k = VCR_ORDER
  const lam = p.f > 0 ? Math.log(1 - p.f) / Math.LN2 : 0
  let N = p.N0
  let A = 0
  let E = p.E0
  const S = new Array<number>(k).fill(0)
  const out: VcrRun = { t: [], N: [], A: [], B: [], price: [], fwa: [], sales: [], R: [], E: [], cost: [], ni: [] }
  for (let s = 0; s <= n; s++) {
    const t = s * VCR_DT
    const cost = p.C0 * Math.pow(E / p.E0, lam)
    const price = sw.price ? (sw.testPrice ?? 800) : cost * (1 + p.markup)
    const fwa = Math.max(0, Math.min(1, (p.Pref - price) / p.Pref))
    const M = fwa * N
    const P = Math.max(0, M - A)
    const AR = (p.a + (p.q * A) / N) * P
    const B = S.reduce((x, y) => x + y, 0)
    const R = (S[k - 1] * k) / p.life
    const endo = Math.max(0, R + (p.u * A - B) / p.AT)
    const sales = sw.purchases ? (t >= 2 - 1e-12 ? (sw.testPurchases ?? 5) : 0) : endo
    const ni = sales * (price - cost) - p.FC
    out.t.push(t)
    out.N.push(N)
    out.A.push(A)
    out.B.push(B)
    out.price.push(price)
    out.fwa.push(fwa)
    out.sales.push(sales)
    out.R.push(R)
    out.E.push(E)
    out.cost.push(cost)
    out.ni.push(ni)
    if (s === n) break
    const flows = [sales, ...S.map((v) => (v * k) / p.life)]
    for (let j = 0; j < k; j++) S[j] += VCR_DT * (flows[j] - flows[j + 1])
    N += VCR_DT * p.g * N
    A += VCR_DT * AR
    E += VCR_DT * (sw.experience ? Math.exp(0.3 * t) : sales)
  }
  return out
}

/** Trapezoid integral of a series over the run. */
export function integrate(t: number[], y: number[]): number {
  let s = 0
  for (let i = 1; i < t.length; i++) s += ((y[i] + y[i - 1]) / 2) * (t[i] - t[i - 1])
  return s
}

export interface SalesExtrema {
  peak: { i: number; t: number; v: number } | null
  trough: { i: number; t: number; v: number } | null
}

/**
 * First local peak of sales (searching from year 1) and the next local minimum, as in the verification script:
 * peak = first index i ≥ 32 with s[i] ≥ s[i+1]; trough = first j ≥ i with s[j] ≤ s[j+1].
 */
export function salesExtrema(sales: number[]): SalesExtrema {
  const n = sales.length
  let ip = -1
  for (let i = 32; i < n - 1; i++) {
    // sales that never started (dead start) have no peak
    if (sales[i] > 1e-12 && sales[i] >= sales[i + 1]) {
      ip = i
      break
    }
  }
  if (ip < 0) return { peak: null, trough: null }
  let it = -1
  for (let j = ip; j < n - 1; j++) {
    if (sales[j] <= sales[j + 1]) {
      it = j
      break
    }
  }
  const at = (i: number) => ({ i, t: i * VCR_DT, v: sales[i] })
  return { peak: at(ip), trough: it >= 0 ? at(it) : null }
}

export interface VcrMetrics {
  adoptionYear10: number
  adoptionShare20: number
  cumNet: number
  sales20: number
  price20: number
  doublings20: number
  extrema: SalesExtrema
  fallPct: number | null
}

export function vcrMetrics(r: VcrRun, E0 = VCR_BASE.E0): VcrMetrics {
  const last = r.t.length - 1
  const ex = salesExtrema(r.sales)
  return {
    adoptionYear10: r.A[320] / r.N[320],
    adoptionShare20: r.A[last] / r.N[last],
    cumNet: integrate(r.t, r.ni),
    sales20: r.sales[last],
    price20: r.price[last],
    doublings20: Math.log2(r.E[last] / E0),
    extrema: ex,
    fallPct: ex.peak && ex.trough ? (1 - ex.trough.v / ex.peak.v) * 100 : null,
  }
}

/** Reference price at or below the launch price: nobody is willing and the model never starts. */
export const isDeadStart = (Pref: number, priceSwitch = false) => !priceSwitch && Pref <= LAUNCH_PRICE

/* ───────────── synthetic history and calibration ───────────── */

export const HISTORY_YEARS = Array.from({ length: 20 }, (_, i) => i + 1)
const PHASES = [0.3, 1.7, 2.9] as const

export interface History {
  sales: number[]
  price: number[]
  share: number[]
}

/** Yearly BASE-run values times 1 + 0.03 sin(1.7 t + phase), t = 1..20. */
export const HISTORY: History = (() => {
  const base = simulateVcr()
  const wob = (ph: number, t: number) => 1 + 0.03 * Math.sin(1.7 * t + ph)
  const at = (i: number) => i * 32
  return {
    sales: HISTORY_YEARS.map((t) => base.sales[at(t)] * wob(PHASES[0], t)),
    price: HISTORY_YEARS.map((t) => base.price[at(t)] * wob(PHASES[1], t)),
    share: HISTORY_YEARS.map((t) => (base.A[at(t)] / base.N[at(t)]) * wob(PHASES[2], t)),
  }
})()

export type CalibParams = Pick<VcrParams, 'a' | 'q' | 'Pref' | 'life' | 'f' | 'E0'>
export const CALIB_KEYS = ['a', 'q', 'Pref', 'life', 'f', 'E0'] as const
export const CALIB_START: CalibParams = { a: 0.015, q: 0.4, Pref: 3000, life: 5, f: 0.15, E0: 0.3 }
export const CALIB_TRUTH: CalibParams = { a: 0.008, q: 0.65, Pref: 2500, life: 8, f: 0.2, E0: 0.1 }
export const CALIB_FIT: CalibParams = { a: 0.0077, q: 0.651, Pref: 2522, life: 7.98, f: 0.198, E0: 0.096 }
export const SSE_TRUTH = 0.00596
export const SSE_FIT = 0.00581
export const NOISE_FLOOR = 0.0058

/** Yearly (t = 1..20) model values of a run, for comparison with the history. */
export function yearly(r: VcrRun) {
  return {
    sales: HISTORY_YEARS.map((t) => r.sales[t * 32]),
    price: HISTORY_YEARS.map((t) => r.price[t * 32]),
    share: HISTORY_YEARS.map((t) => r.A[t * 32] / r.N[t * 32]),
  }
}

/** SSE = Σ ((S − S*)/16)² + ((P − P*)/2280)² + (x − x*)² over t = 1..20. */
export function sse(r: VcrRun): number {
  const y = yearly(r)
  let s = 0
  for (let i = 0; i < 20; i++) {
    s += ((y.sales[i] - HISTORY.sales[i]) / 16) ** 2 + ((y.price[i] - HISTORY.price[i]) / 2280) ** 2 + (y.share[i] - HISTORY.share[i]) ** 2
  }
  return s
}

export const sseOf = (c: CalibParams) => sse(simulateVcr(c))

/** Loss (SSE) when exactly one parameter of the best fit is moved to `value`. */
export function oneAtATime(key: (typeof CALIB_KEYS)[number], value: number): number {
  return sseOf({ ...CALIB_FIT, [key]: value })
}

/* ───────────── sensitivity experiments (f12-4, f12-5) ───────────── */

export interface SensCase {
  label: string
  over: Partial<VcrParams>
}

export const SENS_SPEED: SensCase[] = [0.5, 1, 2].map((s) => ({ label: `s = ${s}`, over: { a: 0.008 * s, q: 0.65 * s } }))
export const SENS_LEARN: SensCase[] = [0, 0.1, 0.2, 0.3].map((f) => ({ label: `f = ${f}`, over: { f } }))
export const SENS_LIFE: SensCase[] = [4, 8, 12, 16].map((life) => ({ label: `τ = ${life}`, over: { life } }))

export interface TornadoRow {
  key: 'Pref' | 'f' | 'life' | 'q' | 'E0' | 'a'
  name: string
  lo: number
  hi: number
  loValue: number
  hiValue: number
  swing: number
}
const TORNADO_NAMES: Record<TornadoRow['key'], string> = { Pref: 'reference price', f: 'cost reduction per doubling f', life: 'useful life', q: 'word-of-mouth strength q', E0: 'initial experience E0', a: 'advertising a' }

/** Cumulative net income with each parameter 20 percent below / above its base value, sorted by swing. */
export function tornado(): TornadoRow[] {
  const keys = Object.keys(TORNADO_NAMES) as TornadoRow['key'][]
  return keys
    .map((key) => {
      const lo = integrate(...cum(simulateVcr({ [key]: VCR_BASE[key] * 0.8 })))
      const hi = integrate(...cum(simulateVcr({ [key]: VCR_BASE[key] * 1.2 })))
      return { key, name: TORNADO_NAMES[key], lo, hi, loValue: VCR_BASE[key] * 0.8, hiValue: VCR_BASE[key] * 1.2, swing: Math.abs(hi - lo) }
    })
    .sort((x, y) => y.swing - x.swing)
}
const cum = (r: VcrRun): [number[], number[]] => [r.t, r.ni]
