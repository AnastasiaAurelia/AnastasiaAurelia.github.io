/**
 * Shared, dependency-free wealth mathematics for code-backed finance articles.
 *
 * Every function mirrors a reference implementation in the private research
 * project (verification/model.py); a parity test feeds both the same inputs.
 * Conventions: annual periods; rates are decimals per year; contributions are
 * made at the END of each year (ordinary annuity) unless a function says
 * otherwise. "Real" means today's purchasing power via the Fisher relation.
 */

export function fvLump(p: number, r: number, n: number): number {
  return p * (1 + r) ** n
}

/** Level end-of-year contributions: C[(1+r)^n - 1] / r. */
export function fvLevelAnnuity(c: number, r: number, n: number): number {
  if (Math.abs(r) < 1e-12) return c * n
  return (c * ((1 + r) ** n - 1)) / r
}

/** First contribution c1 at end of year 1, growing at g: c1[(1+r)^n - (1+g)^n]/(r - g). */
export function fvGrowingAnnuity(c1: number, r: number, g: number, n: number): number {
  if (Math.abs(r - g) < 1e-12) return n * c1 * (1 + r) ** (n - 1)
  return (c1 * ((1 + r) ** n - (1 + g) ** n)) / (r - g)
}

/** (1 + r_real) = (1 + r_nominal) / (1 + inflation). */
export function realRate(rNominal: number, inflation: number): number {
  return (1 + rNominal) / (1 + inflation) - 1
}

/** Continuous-n years for start(1+r)^n + C[(1+r)^n - 1]/r to reach target. */
export function yearsToTargetLevel(c: number, r: number, target: number, start = 0): number {
  if (target <= start) return 0
  if (c <= 0 && r <= 0) return Number.POSITIVE_INFINITY
  if (Math.abs(r) < 1e-12) return c > 0 ? (target - start) / c : Number.POSITIVE_INFINITY
  const num = target * r + c
  const den = start * r + c
  if (num <= 0 || den <= 0) return Number.POSITIVE_INFINITY
  return Math.log(num / den) / Math.log(1 + r)
}

export interface PathInputs {
  salary0: number
  years: number
  saveRate: number
  rNominal: number
  raiseNominal: number
  inflation: number
  fee?: number
  startBalance?: number
  /** Employer matches this fraction of each dollar the employee saves... */
  matchRate?: number
  /** ...up to this fraction of salary. */
  matchCap?: number
}

export interface PathRow {
  t: number
  salary: number
  contrib: number
  balance: number
  balanceReal: number
  cumContrib: number
  cumSalary: number
  growth: number
}

/**
 * Year-by-year path. Salary in year t is salary0(1+raise)^(t-1); the balance
 * grows at (r - fee) during the year and the year's contribution is added at
 * year end. Real balance = nominal / (1+inflation)^t.
 */
export function simulatePath(p: PathInputs): PathRow[] {
  const fee = p.fee ?? 0
  const matchRate = p.matchRate ?? 0
  const matchCap = p.matchCap ?? 0
  const rows: PathRow[] = []
  let w = p.startBalance ?? 0
  let cumContrib = w
  let cumSalary = 0
  for (let t = 1; t <= p.years; t++) {
    const salary = p.salary0 * (1 + p.raiseNominal) ** (t - 1)
    const contrib = p.saveRate * salary + matchRate * Math.min(p.saveRate, matchCap) * salary
    w = w * (1 + p.rNominal - fee) + contrib
    cumContrib += contrib
    cumSalary += salary
    rows.push({
      t,
      salary,
      contrib,
      balance: w,
      balanceReal: w / (1 + p.inflation) ** t,
      cumContrib,
      cumSalary,
      growth: w - cumContrib,
    })
  }
  return rows
}

export function firstYearReaching(rows: PathRow[], target: number, real: boolean): number | null {
  for (const row of rows) if ((real ? row.balanceReal : row.balance) >= target) return row.t
  return null
}

/** Share of final wealth lost to an annual fee, for a contribution stream growing at g. */
export function feeDragShare(r: number, fee: number, n: number, g = 0): number {
  return 1 - fvGrowingAnnuity(1, r - fee, g, n) / fvGrowingAnnuity(1, r, g, n)
}

/**
 * Constant real income, saving fraction s, spending (1-s); independent when a
 * withdrawal rate w on the portfolio covers spending:
 * n = ln(1 + r(1-s)/(s w)) / ln(1+r).
 */
export function yearsToIndependence(s: number, rReal: number, w: number): number {
  if (s <= 0) return Number.POSITIVE_INFINITY
  if (s >= 1) return 0
  const m = (1 - s) / w
  if (Math.abs(rReal) < 1e-12) return m / s
  const arg = 1 + (rReal * m) / s
  if (arg <= 0) return Number.POSITIVE_INFINITY
  return Math.log(arg) / Math.log(1 + rReal)
}

/** Stanley & Danko: expected net worth = age x realized pretax household income / 10. */
export function stanleyExpectedNetWorth(age: number, pretaxIncome: number): number {
  return (age * pretaxIncome) / 10
}

/** (m, s) of ln(1+R) for a lognormal R with arithmetic mean mu and s.d. sigma. */
export function lognormalParams(mu: number, sigma: number): [number, number] {
  const v = Math.log(1 + (sigma / (1 + mu)) ** 2)
  return [Math.log(1 + mu) - v / 2, Math.sqrt(v)]
}

/** Median (geometric) growth implied by arithmetic mean mu and s.d. sigma. */
export function geometricFromArithmetic(mu: number, sigma: number): number {
  const [m] = lognormalParams(mu, sigma)
  return Math.exp(m) - 1
}

/** Deterministic PRNG (identical to the Python reference) so results are reproducible. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0
    t = (t ^ (t + (Math.imul(t ^ (t >>> 7), t | 61) >>> 0))) >>> 0
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface MonteCarloInputs {
  salary0Real: number
  years: number
  saveRate: number
  realRaise: number
  muReal: number
  sigma: number
  fee: number
  trials: number
  seed?: number
}

/**
 * Real end-of-year balances for every trial and year: paths[trial][year-1].
 * Returns are iid lognormal (a modelling assumption, not a market forecast).
 */
export function monteCarloReal(p: MonteCarloInputs): Float64Array[] {
  const [m, s] = lognormalParams(p.muReal, p.sigma)
  const rnd = mulberry32(p.seed ?? 7)
  const paths: Float64Array[] = []
  for (let i = 0; i < p.trials; i++) {
    const path = new Float64Array(p.years)
    let w = 0
    for (let t = 1; t <= p.years; t++) {
      const u1 = Math.max(rnd(), 1e-12)
      const u2 = rnd()
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
      const ret = Math.exp(m + s * z) - 1 - p.fee
      w = w * (1 + ret) + p.saveRate * p.salary0Real * (1 + p.realRaise) ** (t - 1)
      path[t - 1] = w
    }
    paths.push(path)
  }
  return paths
}

/** Linear-interpolated quantile, same definition as the Python reference. */
export function quantile(values: ArrayLike<number>, q: number): number {
  const ys = Array.from(values).sort((a, b) => a - b)
  if (ys.length === 0) return Number.NaN
  const k = (ys.length - 1) * q
  const f = Math.floor(k)
  const c = Math.min(f + 1, ys.length - 1)
  return ys[f] + (ys[c] - ys[f]) * (k - f)
}

/** PV of n end-of-year payments starting at c1, growing at g, discounted at d. */
export function pvGrowingAnnuity(c1: number, d: number, g: number, n: number): number {
  if (Math.abs(d - g) < 1e-12) return (n * c1) / (1 + d)
  return (c1 / (d - g)) * (1 - ((1 + g) / (1 + d)) ** n)
}

/**
 * Historical replay: a saver with a constant real salary of 1 contributes
 * `saveRate` at the end of each year into a portfolio rebalanced annually to
 * `stockShare` stocks / rest 10-year Treasuries. Returns real balances in
 * multiples of salary, one per year.
 */
export function historicalReplay(
  data: { years: number[]; stocks: number[]; bonds: number[]; cpi: number[] },
  startYear: number,
  horizon: number,
  saveRate: number,
  stockShare: number,
  fee = 0,
): { year: number; wealth: number }[] {
  const i0 = data.years.indexOf(startYear)
  if (i0 < 0) return []
  const out: { year: number; wealth: number }[] = []
  let w = 0
  for (let k = 0; k < horizon && i0 + k < data.years.length; k++) {
    const i = i0 + k
    const nominal = stockShare * data.stocks[i] + (1 - stockShare) * data.bonds[i]
    const real = (1 + nominal) / (1 + data.cpi[i]) - 1
    w = w * (1 + real - fee) + saveRate
    out.push({ year: data.years[i], wealth: w })
  }
  return out
}

/** Clamp helper for validated numeric inputs. */
export function clamp(v: number, lo: number, hi: number): number {
  if (!Number.isFinite(v)) return lo
  return Math.min(hi, Math.max(lo, v))
}
