/**
 * Pure maths for UC12 chapter 6 (f6-1 … f6-4, i6-1, i6-2): generational accounts of a pay-as-you-go system, the
 * overlapping-generations economy with land (stationary equilibrium, Social Security, price-ratio dynamics) and the
 * alternating big/small generations economy. Checked in ../__tests__/uc12-ch06-math.test.ts.
 */

type Pt = [number, number]

/* ───────────── f6-1: generational accounts (decade model) ───────────── */

export const GA = { start: 1940, interest: 0.15, tax: 12, benefit: 24, taxAges: [20, 30, 40, 50], benefitAges: [60, 70] }
export const GA_COHORTS = [1870, 1880, 1890, 1900, 1910, 1920, 1930, 1940, 1950, 1960]

/** Present value at age 10 (at 15 % per decade) of the benefits minus taxes of the cohort born in decade c. */
export function cohortAccount(c: number): number {
  let s = 0
  const flows: [number, number][] = [...GA.taxAges.map((a) => [a, -GA.tax] as [number, number]), ...GA.benefitAges.map((a) => [a, GA.benefit] as [number, number])]
  for (const [age, v] of flows) {
    if (c + age < GA.start) continue
    s += v / (1 + GA.interest) ** ((age - 10) / 10)
  }
  return s
}

/** The account re-expressed at 1940 (the cohort turns 10 in decade c + 10). */
export const accountAt1940 = (c: number): number => cohortAccount(c) * (1 + GA.interest) ** ((GA.start - (c + 10)) / 10)

/** Steady-state loss (cohorts from 1920 on) as a positive number. */
export const STEADY_LOSS = -cohortAccount(1960)

/** Steady-state losses at 1940: 11.95 × 1.15 × 1.15 / 0.15. */
export const steadyTotal1940 = (): number => (STEADY_LOSS * (1 + GA.interest) * (1 + GA.interest)) / GA.interest

/* ───────────── f6-3: one equation for infinitely many markets ───────────── */

export const T0 = (p: number): number => 1.5 / p + 2 + 0.5 * p
export const T1 = (p: number): number => 1 / p + 2 + p
export const SUPPLY6 = 5
/** Crossings with supply 5: [admissible, inadmissible]. */
export const T0_ROOTS: Pt = [3 - Math.sqrt(6), 3 + Math.sqrt(6)]
export const T1_ROOTS: Pt = [(3 - Math.sqrt(5)) / 2, (3 + Math.sqrt(5)) / 2]
/** Interest rate per period at a price p of next-period apples. */
export const rateOf = (p: number): number => 1 / p - 1

/* ───────────── f6-4: price-ratio dynamics ───────────── */

export const hMap = (rho: number): number => 6 - 3 / rho
export const RHO_FIXED: Pt = T0_ROOTS

/** Cobweb path: the successive ratios from rho0, stopping at the first non-positive ratio (included) or after `max` steps. */
export function cobweb(rho0: number, max = 8): number[] {
  const out = [rho0]
  for (let i = 0; i < max; i++) {
    const next = hMap(out[out.length - 1])
    out.push(next)
    if (next <= 0) break
  }
  return out
}

/* ───────────── i6-1: stationary OLG economy with land ───────────── */

export interface OlgParams {
  a: number
  y: number
  o: number
  delta: number
  n: number
  b: number
}
export const OLG_DEFAULTS: OlgParams = { a: 0.5, y: 3, o: 1, delta: 1, n: 1, b: 0 }

export type OlgStatus = 'ok' | 'no-land' | 'tax-too-high' | 'no-equilibrium'

export interface Olg {
  status: OlgStatus
  /** Per-old-person supply S = o + n y + n delta. */
  S: number
  yEff: number
  oEff: number
  /** Roots of g (smaller first); null when the discriminant is negative or the tax is too high. */
  roots: Pt | null
  p: number | null
  oneR: number | null
  r: number | null
  rYear: number | null
  np: number | null
  Y: number | null
  Z: number | null
  land: number | null
  U: number | null
  gen0: number | null
  pvScheme: number | null
}

const NONE: Omit<Olg, 'status' | 'S' | 'yEff' | 'oEff' | 'roots'> = { p: null, oneR: null, r: null, rYear: null, np: null, Y: null, Z: null, land: null, U: null, gen0: null, pvScheme: null }

export function olg(q: OlgParams): Olg {
  const { a, y, o, delta, n, b } = q
  const yEff = y - b / n
  const oEff = o + b
  const S = o + n * y + n * delta
  if (b >= n * y) return { status: 'tax-too-high', S, yEff, oEff, roots: null, ...NONE }
  const A2 = n * a * oEff
  const A1 = n * a * yEff + (1 - a) * oEff - S
  const A0 = (1 - a) * yEff
  const disc = A1 * A1 - 4 * A2 * A0
  if (disc < 0) return { status: 'no-equilibrium', S, yEff, oEff, roots: null, ...NONE }
  const sq = Math.sqrt(disc)
  const small = (2 * A0) / (-A1 + sq)
  const big = (-A1 + sq) / (2 * A2)
  const roots: Pt = [Math.min(small, big), Math.max(small, big)]
  if (delta === 0) return { status: 'no-land', S, yEff, oEff, roots, ...NONE }
  const p = small
  const W = yEff + oEff * p
  const Y = a * W
  const Z = ((1 - a) * W) / p
  const np = n * p
  if (!(np < 1 - 1e-9)) return { status: 'no-equilibrium', S, yEff, oEff, roots, ...NONE }
  const land = (n * delta * np) / (1 - np)
  return {
    status: 'ok',
    S,
    yEff,
    oEff,
    roots,
    p,
    oneR: 1 / p,
    r: 1 / p - 1,
    rYear: (1 / p) ** (1 / 30) - 1,
    np,
    Y,
    Z,
    land,
    U: Y ** a * Z ** (1 - a),
    gen0: Z,
    pvScheme: (b / n) * (np - 1),
  }
}

/** Total demand for apples per old person at the price ratio p: (1 − a) W(p)/p + n a W(p). */
export function olgDemand(q: OlgParams, p: number): number {
  const W = q.y - q.b / q.n + (q.o + q.b) * p
  return ((1 - q.a) * W) / p + q.n * q.a * W
}

/* ───────────── i6-2: alternating big and small generations ───────────── */

export const ALT_Y = 3
export const ALT_O = 1

export interface AltParams {
  m: number
  D: number
  a: number
}
export const ALT_DEFAULTS: AltParams = { m: 2, D: 1, a: 0.5 }

export interface Alt {
  pS: number
  pB: number
  rS: number
  rB: number
  rSYear: number
  rBYear: number
  piS: number
  piB: number
  prod: number
  Us: number
  Ub: number
  /** (pi_B + D)/pi_S and (pi_S + D)/pi_B (equal 1/p_s and 1/p_b). */
  retS: number
  retB: number
}

const altPb = (q: AltParams, S2: number, ps: number): number => (S2 - q.m * q.a * ALT_Y - (1 - q.a) * (ALT_Y / ps + ALT_O)) / (q.m * q.a * ALT_O)

/** Stationary two-cycle equilibrium with a finite land price, or null if the scan finds no admissible bracket. */
export function alternating(q: AltParams): Alt | null {
  const { m, D, a } = q
  const S1 = m * ALT_O + ALT_Y + D
  const S2 = ALT_O + m * ALT_Y + D
  const den = S2 - m * a * ALT_Y - (1 - a) * ALT_O
  if (!(den > 0)) return null
  const lo = ((1 - a) * ALT_Y) / den
  const hi = 3
  if (!(lo < hi)) return null
  const F = (ps: number): number => {
    const pb = altPb(q, S2, ps)
    return (m * (1 - a) * (ALT_Y + ALT_O * pb)) / pb + a * (ALT_Y + ALT_O * ps) - S1
  }
  const ok = (ps: number): boolean => {
    const pb = altPb(q, S2, ps)
    return pb > 0 && ps * pb < 1
  }
  const N = 2000
  let prev = lo + ((hi - lo) * 1) / N
  let found: Pt | null = null
  for (let i = 2; i <= N; i++) {
    const cur = lo + ((hi - lo) * i) / N
    if (ok(prev) && ok(cur) && F(prev) * F(cur) <= 0) {
      found = [prev, cur]
      break
    }
    prev = cur
  }
  if (!found) return null
  let [x0, x1] = found
  const f0 = F(x0)
  for (let i = 0; i < 200; i++) {
    const mid = (x0 + x1) / 2
    if (F(mid) * f0 > 0) x0 = mid
    else x1 = mid
  }
  const pS = (x0 + x1) / 2
  const pB = altPb(q, S2, pS)
  if (!(pB > 0) || !(pS * pB < 1)) return null
  const piS = ALT_Y - a * (ALT_Y + ALT_O * pS)
  const piB = m * (ALT_Y - a * (ALT_Y + ALT_O * pB))
  const util = (p: number): number => {
    const W = ALT_Y + ALT_O * p
    return (a * W) ** a * (((1 - a) * W) / p) ** (1 - a)
  }
  return {
    pS,
    pB,
    rS: 1 / pS - 1,
    rB: 1 / pB - 1,
    rSYear: (1 / pS) ** (1 / 30) - 1,
    rBYear: (1 / pB) ** (1 / 30) - 1,
    piS,
    piB,
    prod: pS * pB,
    Us: util(pS),
    Ub: util(pB),
    retS: (piB + D) / piS,
    retB: (piS + D) / piB,
  }
}

/** Time path for dates 1…T: small generation young at odd t, big at even t. */
export function altPath(e: Alt, T = 12): { t: number; price: number; rate: number }[] {
  return Array.from({ length: T }, (_, k) => {
    const t = k + 1
    return t % 2 === 1 ? { t, price: e.piS, rate: e.rS } : { t, price: e.piB, rate: e.rB }
  })
}
