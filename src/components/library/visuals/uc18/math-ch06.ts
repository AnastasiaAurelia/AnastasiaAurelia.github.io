/** UC18 chapter 6 — measuring output: pure maths for f6-1 … i6-2 (parity in __tests__/uc18-ch06-math.test.ts). */

/* ───────── f6-1 / i6-1: three-stage economy ───────── */

export interface Firms {
  /** Revenues R_1..R_3 (firm 3 sells to final buyers). */
  R: [number, number, number]
  /** Wages W_1..W_3. */
  W: [number, number, number]
}
/** Example A: the bread economy (farm, mill, bakery). */
export const BREAD: Firms = { R: [40, 100, 220], W: [30, 35, 80] }

export interface ThreeCounts {
  /** Inputs M_i: 0, R_1, R_2. */
  M: [number, number, number]
  valueAdded: [number, number, number]
  profit: [number, number, number]
  gdpFinal: number
  gdpValueAdded: number
  gdpIncome: number
  wages: number
  profits: number
  sumRevenues: number
  doubleCounted: number
  agree: boolean
}

export function threeCounts({ R, W }: Firms): ThreeCounts {
  const M: [number, number, number] = [0, R[0], R[1]]
  const va = R.map((r, i) => r - M[i]) as [number, number, number]
  const profit = va.map((v, i) => v - W[i]) as [number, number, number]
  const gdpValueAdded = va[0] + va[1] + va[2]
  const wages = W[0] + W[1] + W[2]
  const profits = profit[0] + profit[1] + profit[2]
  const gdpIncome = wages + profits
  const sumRevenues = R[0] + R[1] + R[2]
  return {
    M,
    valueAdded: va,
    profit,
    gdpFinal: R[2],
    gdpValueAdded,
    gdpIncome,
    wages,
    profits,
    sumRevenues,
    doubleCounted: sumRevenues - R[2],
    agree: Math.abs(R[2] - gdpValueAdded) < 1e-9 && Math.abs(R[2] - gdpIncome) < 1e-9,
  }
}

/* ───────── f6-2: one good ───────── */

export const TABLETS = { years: [2019, 2020, 2021], quantity: [50, 55, 66], price: [1000, 1100, 1150], base: 2020 } as const
export function tabletSeries() {
  const basePrice = TABLETS.price[TABLETS.years.indexOf(TABLETS.base)]
  const nominal = TABLETS.quantity.map((q, i) => q * TABLETS.price[i])
  const real = TABLETS.quantity.map((q) => q * basePrice)
  const deflator = nominal.map((n, i) => (100 * n) / real[i])
  return { nominal, real, deflator, gap: nominal.map((n, i) => n - real[i]) }
}

/* ───────── f6-3 / i6-2: two goods, three years ───────── */

export interface Panel2 {
  /** price[i][t], quantity[i][t] for goods i = 0, 1 and years t = 0, 1, 2. */
  price: number[][]
  quantity: number[][]
}
/** Example C: computers and rice. */
export const EXAMPLE_C: Panel2 = {
  price: [
    [100, 60, 50],
    [10, 11, 12],
  ],
  quantity: [
    [10, 30, 60],
    [100, 102, 103],
  ],
}

/** Σ_i P_{i,tp}·Q_{i,tq}: quantities of year tq valued at prices of year tp. */
export const valued = (d: Panel2, tp: number, tq: number): number => d.price[0][tp] * d.quantity[0][tq] + d.price[1][tp] * d.quantity[1][tq]

/** Growth factor of real GDP as a function of the relative price ρ = P1/P2 for quantities A (new) over B (old). */
export const growthFactor = (rho: number, A: [number, number], B: [number, number]): number => (A[0] * rho + A[1]) / (B[0] * rho + B[1])
export const F63 = { A: [30, 102] as [number, number], B: [10, 100] as [number, number] }

export interface Links {
  /** Laspeyres (old prices) L_{t+1/t}, Paasche (new prices) Pa_{t+1/t} and their average g. */
  L: number
  Pa: number
  g: number
}
export function link(d: Panel2, t: number): Links {
  const L = valued(d, t, t + 1) / valued(d, t, t)
  const Pa = valued(d, t + 1, t + 1) / valued(d, t + 1, t)
  return { L, Pa, g: (L + Pa) / 2 }
}

export interface IndexSet {
  nominal: number[]
  /** Fixed-base real GDP at year-1 prices and year-3 prices, normalised to 100 in year 1. */
  fixed1: number[]
  fixed3: number[]
  chain: number[]
  links: Links[]
  /** Growth (percent) from year 1 to year 3 of each series. */
  growth: { fixed1: number; fixed3: number; chain: number }
  /** |fixed1 − fixed3| growth gap in percentage points. */
  spread: number
  /** Largest absolute difference among the three index series over the three years. */
  maxDiff: number
  /** Largest absolute difference between the two fixed-base series. */
  fixedDiff: number
}

export function indexes(d: Panel2): IndexSet {
  const nominal = [0, 1, 2].map((t) => valued(d, t, t))
  const fixed1 = [0, 1, 2].map((t) => (100 * valued(d, 0, t)) / valued(d, 0, 0))
  const fixed3 = [0, 1, 2].map((t) => (100 * valued(d, 2, t)) / valued(d, 2, 0))
  const links = [link(d, 0), link(d, 1)]
  const chain = [100, 100 * links[0].g, 100 * links[0].g * links[1].g]
  const gr = (s: number[]) => s[2] - 100
  const diff = (a: number[], b: number[]) => Math.max(...a.map((v, i) => Math.abs(v - b[i])))
  return {
    nominal,
    fixed1,
    fixed3,
    chain,
    links,
    growth: { fixed1: gr(fixed1), fixed3: gr(fixed3), chain: gr(chain) },
    spread: Math.abs(gr(fixed1) - gr(fixed3)),
    maxDiff: Math.max(diff(fixed1, fixed3), diff(fixed1, chain), diff(fixed3, chain)),
    fixedDiff: diff(fixed1, fixed3),
  }
}

/** Override the good-2 prices so the relative price P1/P2 stays at 10: P_{2,t} = P_{1,t}/10. */
export function withConstantRelativePrice(d: Panel2): Panel2 {
  return { ...d, price: [d.price[0], d.price[0].map((p) => p / 10)] }
}

/** Parse a table entry: ok with the value, or the rejection message (the previous value is kept by the caller). */
export function parseEntry(raw: string): { ok: true; value: number } | { ok: false; message: string } {
  const text = raw.trim().replace(/[,\s]/g, '').replace('−', '-')
  const v = text === '' ? Number.NaN : Number(text)
  if (!Number.isFinite(v) || v <= 0) return { ok: false, message: 'Enter a positive number' }
  if (v < 1 || v > 1000) return { ok: false, message: 'Enter a number from 1 to 1000' }
  return { ok: true, value: v }
}
