/**
 * UC03 special functions shared by chapters 7–9 (and later): log-gamma, digamma, trigamma, the regularised incomplete
 * gamma and beta functions, the chi-square and Student t laws. Pure, no React; checked against SciPy in
 * __tests__/uc03-ch07-math.test.ts and uc03-ch09-math.test.ts.
 */

const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012,
  9.9843695780195716e-6, 1.5056327351493116e-7,
]

/** ln Γ(x) for x > 0 (Lanczos, g = 7; relative error about 1e-15). */
export function lgamma(x: number): number {
  if (!(x > 0)) return NaN
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x)
  const z = x - 1
  let a = LANCZOS[0]
  const t = z + 7.5
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (z + i)
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(a)
}

/** ψ(x) = (ln Γ)'(x) for x > 0: recurrence up to x ≥ 10, then the asymptotic series. */
export function digamma(x: number): number {
  if (!(x > 0)) return NaN
  let s = 0
  while (x < 10) {
    s -= 1 / x
    x += 1
  }
  const i2 = 1 / (x * x)
  return s + Math.log(x) - 0.5 / x - i2 * (1 / 12 - i2 * (1 / 120 - i2 * (1 / 252 - i2 * (1 / 240 - i2 / 132))))
}

/** ψ₁(x) = ψ'(x) for x > 0 (trigamma). */
export function trigamma(x: number): number {
  if (!(x > 0)) return NaN
  let s = 0
  while (x < 10) {
    s += 1 / (x * x)
    x += 1
  }
  const i2 = 1 / (x * x)
  return s + 1 / x + i2 / 2 + (i2 / x) * (1 / 6 - i2 * (1 / 30 - i2 * (1 / 42 - i2 * (1 / 30 - (5 / 66) * i2))))
}

/** Regularised lower incomplete gamma P(a, x), a > 0, x ≥ 0 (series for x < a + 1, continued fraction otherwise). */
export function gammaP(a: number, x: number): number {
  if (!(a > 0) || Number.isNaN(x)) return NaN
  if (x <= 0) return 0
  const front = Math.exp(-x + a * Math.log(x) - lgamma(a))
  if (x < a + 1) {
    let term = 1 / a
    let sum = term
    for (let n = 1; n < 2000; n++) {
      term *= x / (a + n)
      sum += term
      if (Math.abs(term) < Math.abs(sum) * Number.EPSILON) break
    }
    return Math.min(1, front * sum)
  }
  const tiny = 1e-300
  let b = x + 1 - a
  let c = 1 / tiny
  let d = 1 / b
  let h = d
  for (let i = 1; i < 2000; i++) {
    const an = -i * (i - a)
    b += 2
    d = an * d + b
    if (Math.abs(d) < tiny) d = tiny
    c = b + an / c
    if (Math.abs(c) < tiny) c = tiny
    d = 1 / d
    const del = d * c
    h *= del
    if (Math.abs(del - 1) < 1e-16) break
  }
  return Math.max(0, 1 - front * h)
}

/** Chi-square density with d degrees of freedom: +Infinity at 0 for d < 2, 1/2 at 0 for d = 2, 0 below 0. */
export function chi2Pdf(x: number, d: number): number {
  if (x < 0) return 0
  if (x === 0) return d < 2 ? Infinity : d === 2 ? 0.5 : 0
  return Math.exp((d / 2 - 1) * Math.log(x) - x / 2 - (d / 2) * Math.LN2 - lgamma(d / 2))
}

export const chi2Cdf = (x: number, d: number) => gammaP(d / 2, x / 2)

/** Upper-tail probability P(χ²_d > x), computed as 1 − cdf (adequate to ~1e-15 absolute). */
export const chi2Sf = (x: number, d: number) => 1 - chi2Cdf(x, d)

/** (1 − a)-quantile of χ²_d by bisection on the cdf: the usual critical value q_a(χ²_d). */
export function chi2Upper(a: number, d: number): number {
  let lo = 0
  let hi = Math.max(10, 2 * d)
  while (chi2Cdf(hi, d) < 1 - a) hi *= 2
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (chi2Cdf(mid, d) < 1 - a) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Regularised incomplete beta I_x(a, b) (Lentz continued fraction, symmetry for x > (a + 1)/(a + b + 2)). */
export function betaInc(a: number, b: number, x: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const lbeta = lgamma(a + b) - lgamma(a) - lgamma(b)
  const front = Math.exp(lbeta + a * Math.log(x) + b * Math.log1p(-x))
  const cf = (aa: number, bb: number, xx: number) => {
    const tiny = 1e-300
    const qab = aa + bb
    const qap = aa + 1
    const qam = aa - 1
    let c = 1
    let d = 1 - (qab * xx) / qap
    if (Math.abs(d) < tiny) d = tiny
    d = 1 / d
    let h = d
    for (let m = 1; m < 3000; m++) {
      const m2 = 2 * m
      let an = (m * (bb - m) * xx) / ((qam + m2) * (aa + m2))
      d = 1 + an * d
      if (Math.abs(d) < tiny) d = tiny
      c = 1 + an / c
      if (Math.abs(c) < tiny) c = tiny
      d = 1 / d
      h *= d * c
      an = (-(aa + m) * (qab + m) * xx) / ((aa + m2) * (qap + m2))
      d = 1 + an * d
      if (Math.abs(d) < tiny) d = tiny
      c = 1 + an / c
      if (Math.abs(c) < tiny) c = tiny
      d = 1 / d
      const del = d * c
      h *= del
      if (Math.abs(del - 1) < 1e-16) break
    }
    return h
  }
  if (x < (a + 1) / (a + b + 2)) return (front * cf(a, b, x)) / a
  return 1 - (front * cf(b, a, 1 - x)) / b
}

/** Student t density with d degrees of freedom. */
export const tPdf = (t: number, d: number) => Math.exp(lgamma((d + 1) / 2) - lgamma(d / 2) - 0.5 * Math.log(d * Math.PI) - ((d + 1) / 2) * Math.log1p((t * t) / d))

/** Two-sided tail P(|T| > |t|) for T ~ t_d, exact via the incomplete beta (no cancellation for large |t|). */
export const tTwoSided = (t: number, d: number) => (Number.isFinite(t) ? betaInc(d / 2, 0.5, d / (d + t * t)) : 0)

/** Student t cdf. */
export function tCdf(t: number, d: number): number {
  const half = 0.5 * tTwoSided(t, d)
  return t > 0 ? 1 - half : half
}

/** Upper critical value q with P(|T| > q) = alpha for T ~ t_d, i.e. the (1 − alpha/2)-quantile (bisection). */
export function tUpper(alpha: number, d: number): number {
  let lo = 0
  let hi = 2
  while (tTwoSided(hi, d) > alpha && hi < 1e12) hi *= 2
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (tTwoSided(mid, d) > alpha) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
