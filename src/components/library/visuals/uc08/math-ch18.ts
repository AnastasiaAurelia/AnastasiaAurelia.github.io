/**
 * UC08 chapter 18 maths (pure, unit-tested against verification/ch18_verify.py): convex majorants of the step
 * function (f18-1), VaR and CVaR of the standard normal (f18-2), the three Gaussian safety multipliers (f18-3), the
 * two-asset portfolio of i18-1, the random-sign tail bounds of i18-2 and the coverage data of f18-4.
 */
import { normCdf, normInv, normPdf } from '../uc02/math-ch10'

export { normCdf, normInv, normPdf }

/* ───────────────────────── f18-1: majorants and probability bounds for Z ~ N(−2, 1) ───────────────────────── */

export const step = (z: number): number => (z >= 0 ? 1 : 0)
/** Hinge [1 + z/α]₊. */
export const hinge = (z: number, alpha: number): number => Math.max(0, 1 + z / alpha)
/** Exponential e^{z/α}. */
export const expMajorant = (z: number, alpha: number): number => Math.exp(z / alpha)

/** Hinge bound g(α) = E[1 + Z/α]₊ = ((α − 2)Φ(α − 2) + φ(α − 2))/α for Z ~ N(−2, 1). */
export const hingeBound = (alpha: number): number => ((alpha - 2) * normCdf(alpha - 2) + normPdf(alpha - 2)) / alpha
/** Exponential bound e(α) = E e^{Z/α} = exp(−2/α + 1/(2α²)). */
export const expBound = (alpha: number): number => Math.exp(-2 / alpha + 1 / (2 * alpha * alpha))
/** True value Prob(Z ≥ 0) = Φ(−2). */
export const TRUE_TAIL = normCdf(-2)
export const ALPHA_RANGE: [number, number] = [0.3, 4]

/** Minimiser of a unimodal function on [lo, hi] by golden-section search. */
export function goldenMin(f: (x: number) => number, lo: number, hi: number): { x: number; f: number } {
  const g = (Math.sqrt(5) - 1) / 2
  let a = lo
  let b = hi
  for (let i = 0; i < 120; i++) {
    const c = b - g * (b - a)
    const d = a + g * (b - a)
    if (f(c) < f(d)) b = d
    else a = c
  }
  const x = (a + b) / 2
  return { x, f: f(x) }
}
export const bestHinge = () => goldenMin(hingeBound, ...ALPHA_RANGE)
export const bestExp = () => goldenMin(expBound, ...ALPHA_RANGE)

/* ───────────────────────── f18-2 / f18-3: VaR, CVaR, multipliers ───────────────────────── */

/** z_ε = Φ⁻¹(1 − ε): the exact Gaussian multiplier (and the VaR of N(0, 1) at level ε). */
export const kappaExact = (eps: number): number => normInv(1 - eps)
/** φ(z_ε)/ε: the CVaR multiplier (and the CVaR of N(0, 1) at level ε). */
export const kappaCvar = (eps: number): number => normPdf(kappaExact(eps)) / eps
/** √(2 ln 1/ε): the moment-generating-function multiplier. */
export const kappaMgf = (eps: number): number => Math.sqrt(2 * Math.log(1 / eps))

export const EPS_TAIL = 0.1
export const VAR_01 = kappaExact(EPS_TAIL)
export const CVAR_01 = kappaCvar(EPS_TAIL)

/** n log-spaced values from lo to hi (inclusive). */
export const logSpace = (lo: number, hi: number, n: number): number[] =>
  Array.from({ length: n }, (_, i) => Math.pow(10, Math.log10(lo) + ((Math.log10(hi) - Math.log10(lo)) * i) / (n - 1)))

/* ───────────────────────── i18-1: two-asset portfolio ───────────────────────── */

export const PF = { m1: 1.12, s1: 0.12, m2: 1.04, s2: 0.05 } as const
export const PF_A = PF.s1 ** 2 // 0.0144
export const PF_B = PF.s2 ** 2 // 0.0025
export const PF_S = PF_A + PF_B // 0.0169
export const PF_C = PF.m1 - PF.m2 // 0.08
/** κ at or below this value puts everything in asset 1: c/√a = 0.6667. */
export const PF_CORNER = PF_C / Math.sqrt(PF_A)
export const EPS_MIN = 0.001
export const EPS_MAX = 0.5
export const EPS_DEFAULT = 0.05

export const pfMean = (theta: number): number => PF.m2 + PF_C * theta
export const pfSd = (theta: number): number => Math.sqrt(PF_A * theta * theta + PF_B * (1 - theta) * (1 - theta))
export const pfLevel = (theta: number, kappa: number): number => pfMean(theta) - kappa * pfSd(theta)

/** Maximiser of T_κ(θ) on [0, 1]: 1 when κ ≤ c/√a, else min{1, (b + c√(ab/D))/S} with D = κ²S − c². */
export function pfTheta(kappa: number): number {
  if (kappa <= PF_CORNER) return 1
  const D = kappa * kappa * PF_S - PF_C * PF_C
  if (!(D > 0)) return 1
  return Math.min(1, (PF_B + PF_C * Math.sqrt((PF_A * PF_B) / D)) / PF_S)
}

export type Method = 'exact' | 'cvar' | 'mgf'
export const METHODS: Method[] = ['exact', 'cvar', 'mgf']
export const METHOD_NAME: Record<Method, string> = { exact: 'exact', cvar: 'CVaR', mgf: 'MGF' }
export const kappaOf = (m: Method, eps: number): number => (m === 'exact' ? kappaExact(eps) : m === 'cvar' ? kappaCvar(eps) : kappaMgf(eps))

export interface MethodResult {
  method: Method
  kappa: number
  theta: number
  t: number
  mean: number
  sd: number
  /** Φ(−κ): the true failure probability of the solution. */
  failure: number
  /** ε / Φ(−κ). */
  ratio: number
  corner: boolean
  zeroKappa: boolean
}

export function methodResult(m: Method, eps: number): MethodResult {
  const kappa = kappaOf(m, eps)
  const theta = pfTheta(kappa)
  const failure = normCdf(-kappa)
  return {
    method: m,
    kappa,
    theta,
    t: pfLevel(theta, kappa),
    mean: pfMean(theta),
    sd: pfSd(theta),
    failure,
    ratio: eps / failure,
    corner: kappa <= PF_CORNER,
    zeroKappa: Math.abs(kappa) < 1e-9,
  }
}

/* ───────────────────────── i18-2: sum of random signs ───────────────────────── */

export const SIGN_N_RANGE: [number, number] = [1, 200]
export const SIGN_DEFAULT = { n: 50, t: 15 } as const

/** pmf of Binomial(n, 1/2), k = 0 … n (recurrence from 2⁻ⁿ; n ≤ 200 stays far above underflow). */
export function binomHalfPmf(n: number): number[] {
  const p = new Array<number>(n + 1)
  p[0] = Math.pow(2, -n)
  for (let k = 0; k < n; k++) p[k + 1] = (p[k] * (n - k)) / (k + 1)
  return p
}

/** Exact Prob(S_n ≥ t) = Σ_{k ≥ ⌈(n + t)/2⌉} C(n, k) 2⁻ⁿ (0 when t > n). */
export function exactTail(n: number, t: number, pmf: number[] = binomHalfPmf(n)): number {
  const k0 = Math.max(0, Math.ceil((n + t) / 2 - 1e-12))
  let s = 0
  for (let k = n; k >= k0; k--) s += pmf[k]
  return Math.min(1, s)
}
/** Hoeffding exp(−t²/(2n)). */
export const hoeffdingBound = (n: number, t: number): number => Math.exp((-t * t) / (2 * n))
/** Cantelli n/(n + t²). */
export const cantelliBound = (n: number, t: number): number => n / (n + t * t)
/** Normal approximation Φ(−t/√n) (not a bound). */
export const normalApprox = (n: number, t: number): number => normCdf(-t / Math.sqrt(n))
/** Upper end of the threshold axis: min(n, 4√n) rounded up. */
export const signAxisMax = (n: number): number => Math.max(1, Math.ceil(Math.min(n, 4 * Math.sqrt(n)) - 1e-9))
export const SIGN_FLOOR = 1e-8

export interface SignFacts {
  exact: number
  hoeffding: number
  cantelli: number
  normal: number
  /** Hoeffding / exact; null when the exact tail is 0. */
  ratio: number | null
  exceeds: boolean
  normalBelow: boolean
}
export function signFacts(n: number, t: number): SignFacts {
  const exact = t > n ? 0 : exactTail(n, t)
  const normal = normalApprox(n, t)
  const hoeffding = hoeffdingBound(n, t)
  return {
    exact,
    hoeffding,
    cantelli: cantelliBound(n, t),
    normal,
    ratio: exact > 0 ? hoeffding / exact : null,
    exceeds: t > n,
    normalBelow: exact > 0 && normal < exact,
  }
}

/* ───────────────────────── f18-4: coverage (Worked example 18.12, seed 364) ───────────────────────── */

export const COVERAGE_M = [20, 50, 100, 200, 500, 1000, 5000] as const
export const COVERAGE_SAA = [0.178, 0.257, 0.338, 0.418, 0.496, 0.483, 0.501] as const
export const COVERAGE_DRO = [0.829, 0.87, 0.91, 0.933, 0.949, 0.95, 0.947] as const
export const COVERAGE_SETS = 4000
export const COVERAGE_NOMINAL = 0.95
/** Half-width 1.96 √(c(1 − c)/4000) of the Monte-Carlo error bar. */
export const coverageErr = (c: number): number => 1.96 * Math.sqrt((c * (1 - c)) / COVERAGE_SETS)
