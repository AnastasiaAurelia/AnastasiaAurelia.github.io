/**
 * UC11 chapter 7 — pure mathematics for f7-1 … f7-3, i7-1 and i7-2 (forward rates, swaps, curve bootstrapping,
 * PV01 and the delta ladder, bond price / duration / convexity). No React; unit-tested in uc11-ch07-math.test.ts
 * against the numbers of Worked examples 7.5–7.9 (verification/ch07_verify.py).
 */

/* ───────────── f7-1: forward rate from two discount factors ───────────── */

export const F71 = { t1: 0.5, t2: 1.0, z1: 0.978, z2: 0.956 } as const

/** Simple forward rate for [t1, t2]: f = (Z(t1)/Z(t2) − 1)/Δ. Null when Δ ≤ 0 or a factor is not positive. */
export function forwardRate(z1: number, z2: number, delta: number): number | null {
  if (!(delta > 0) || !(z1 > 0) || !(z2 > 0)) return null
  return (z1 / z2 - 1) / delta
}

/** Replication of f7-1: the three cash flows (notional 1) and their present values; the sum is zero. */
export function f71Replication() {
  const { t1, t2, z1, z2 } = F71
  const delta = t2 - t1
  const f = forwardRate(z1, z2, delta) as number
  const receive = 1 + f * delta
  return { delta, f, receive, pvPay: -z1, pvLend: -z1, pvReceive: receive * z2, sum: -z1 + receive * z2 }
}

/* ───────────── bootstrapping ───────────── */

export const PAR_DEFAULT = [4.0, 4.2, 4.3, 4.35, 4.4] as const

export interface Curve {
  ok: boolean
  /** Z_1 … Z_n (index 0 = 1 year); only the valid prefix when `ok` is false. */
  z: number[]
  zero: number[]
  fwd: number[]
  /** Index (1-based) of the first knot with non-positive 1 + S or Z, when !ok. */
  badAt: number | null
  /** Some forward rate is negative (Z not decreasing). */
  negativeForward: boolean
}

/**
 * Bootstraps annual discount factors from annual par swap rates (percent): Z_k = (1 − S_k Σ_{j<k} Z_j)/(1 + S_k).
 * The curve is invalid when 1 + S_k ≤ 0 or Z_k ≤ 0.
 */
export function bootstrap(parPercent: readonly number[]): Curve {
  const z: number[] = []
  let sum = 0
  for (let k = 0; k < parPercent.length; k++) {
    const s = parPercent[k] / 100
    const zk = (1 - s * sum) / (1 + s)
    if (!(1 + s > 0) || !(zk > 0) || !Number.isFinite(zk)) {
      return { ok: false, z, zero: zeroRates(z), fwd: forwardRates(z), badAt: k + 1, negativeForward: false }
    }
    z.push(zk)
    sum += zk
  }
  const fwd = forwardRates(z)
  return { ok: true, z, zero: zeroRates(z), fwd, badAt: null, negativeForward: fwd.some((f) => f < 0) }
}

/** Zero rates in percent (annual compounding): z_k = Z_k^(−1/k) − 1. */
export function zeroRates(z: readonly number[]): number[] {
  return z.map((v, i) => (Math.pow(v, -1 / (i + 1)) - 1) * 100)
}

/** Annual forward rates in percent: f_k = Z_{k−1}/Z_k − 1 with Z_0 = 1. */
export function forwardRates(z: readonly number[]): number[] {
  return z.map((v, i) => ((i === 0 ? 1 : z[i - 1]) / v - 1) * 100)
}

/** Annuity A_n = Σ_{j ≤ n} Z_j (n between 1 and z.length). */
export function annuity(z: readonly number[], n: number): number {
  let a = 0
  for (let j = 0; j < n; j++) a += z[j]
  return a
}

/** Log-linear (constant-forward) interpolation of Z(t) through (0, 1) and the knots at 1, 2, …; t beyond the last knot is clamped. */
export function logLinearZ(z: readonly number[], t: number): number {
  if (t <= 0) return 1
  const n = z.length
  const tt = Math.min(t, n)
  const k = Math.min(n - 1, Math.floor(tt))
  const zk = k === 0 ? 1 : z[k - 1]
  const zk1 = z[k]
  const w = tt - k
  return Math.pow(zk, 1 - w) * Math.pow(zk1, w)
}

/* ───────────── swap valuation, PV01, delta ladder ───────────── */

export interface SwapInputs {
  par: readonly number[]
  /** Maturity in years (1 … 5). */
  n: number
  /** Fixed rate, percent. */
  fixed: number
  /** Notional, millions of dollars. */
  notional: number
}

export interface SwapValue {
  ok: boolean
  annuity: number
  parRate: number
  /** Dollars. */
  fixedLeg: number
  floatLeg: number
  payer: number
}

/** Payer swap on a bootstrapped curve: V = N[(1 − Z_n) − C A_n]; legs N·C·A and N(1 − Z_n). Dollars. */
export function swapValue(par: readonly number[], n: number, fixedPct: number, notionalMillions: number): SwapValue {
  const c = bootstrap(par)
  const nn = Math.min(Math.max(Math.round(n), 1), par.length)
  if (!c.ok || c.z.length < nn) return { ok: false, annuity: NaN, parRate: NaN, fixedLeg: NaN, floatLeg: NaN, payer: NaN }
  const a = annuity(c.z, nn)
  const N = notionalMillions * 1e6
  const fixedLeg = N * (fixedPct / 100) * a
  const floatLeg = N * (1 - c.z[nn - 1])
  return { ok: a > 0, annuity: a, parRate: ((1 - c.z[nn - 1]) / a) * 100, fixedLeg, floatLeg, payer: floatLeg - fixedLeg }
}

/** Central-difference swap value change from bumping the listed par rates by ±b bp, divided by b (dollars per bp). */
function bumped(inp: SwapInputs, bpBump: number, which: number[] | 'all'): number | null {
  const up = inp.par.map((s, i) => (which === 'all' || which.includes(i) ? s + bpBump / 100 : s))
  const dn = inp.par.map((s, i) => (which === 'all' || which.includes(i) ? s - bpBump / 100 : s))
  const a = swapValue(up, inp.n, inp.fixed, inp.notional)
  const b = swapValue(dn, inp.n, inp.fixed, inp.notional)
  if (!a.ok || !b.ok) return null
  return (a.payer - b.payer) / 2 / bpBump
}

/**
 * Parallel PV01 and delta ladder (dollars per bp), central differences with bump b bp. For b = 1 this is exactly
 * [V(S + b) − V(S − b)]/2; for other b it is divided by b so it stays "dollars per bp". Null entries when a bumped
 * curve is invalid.
 */
export function pv01(inp: SwapInputs, bpBump: number): { parallel: number | null; ladder: (number | null)[] } {
  if (!(bpBump > 0)) return { parallel: null, ladder: inp.par.map(() => null) }
  return { parallel: bumped(inp, bpBump, 'all'), ladder: inp.par.map((_, k) => bumped(inp, bpBump, [k])) }
}

/* ───────────── f7-2 (3-year swap on the Worked example 7.7 curve) ───────────── */

export const F72 = { c: 3.5, z: [0.961538, 0.920936, 0.881164], f: [4.0, 4.4088, 4.5136] } as const

/* ───────────── i7-2: price, duration, convexity of a 5-year annual bond ───────────── */

export const BOND_YEARS = 5

/** Price per 100 par of the annual-pay 5-year bond with coupon rate c (percent) at yield y (percent). */
export function bondPrice(cPct: number, yPct: number): number {
  const c = cPct
  const y = yPct / 100
  let p = 0
  for (let k = 1; k <= BOND_YEARS; k++) p += c / Math.pow(1 + y, k)
  return p + 100 / Math.pow(1 + y, BOND_YEARS)
}

/** dP/dy per unit of yield (y as a decimal). */
export function bondDeriv(cPct: number, yPct: number): number {
  const y = yPct / 100
  let d = 0
  for (let k = 1; k <= BOND_YEARS; k++) d -= (k * (cPct + (k === BOND_YEARS ? 100 : 0))) / Math.pow(1 + y, k + 1)
  return d
}

/** d²P/dy² per unit of yield squared. */
export function bondSecond(cPct: number, yPct: number): number {
  const y = yPct / 100
  let d = 0
  for (let k = 1; k <= BOND_YEARS; k++) d += (k * (k + 1) * (cPct + (k === BOND_YEARS ? 100 : 0))) / Math.pow(1 + y, k + 2)
  return d
}

export interface BondExpansion {
  p0: number
  d1: number
  d2: number
  modDur: number
  macDur: number
  dv01: number
  convexity: number
  /** Linear and quadratic estimates, and the exact price, at yield y. */
  exact: number
  linear: number
  quadratic: number
  linearError: number
  quadraticError: number
}

export function bondExpansion(cPct: number, y0Pct: number, yPct: number): BondExpansion {
  const p0 = bondPrice(cPct, y0Pct)
  const d1 = bondDeriv(cPct, y0Pct)
  const d2 = bondSecond(cPct, y0Pct)
  const dy = (yPct - y0Pct) / 100
  const exact = bondPrice(cPct, yPct)
  const linear = p0 + d1 * dy
  const quadratic = linear + 0.5 * d2 * dy * dy
  const modDur = -d1 / p0
  return { p0, d1, d2, modDur, macDur: modDur * (1 + y0Pct / 100), dv01: -d1 * 1e-4, convexity: d2 / p0, exact, linear, quadratic, linearError: exact - linear, quadraticError: exact - quadratic }
}
