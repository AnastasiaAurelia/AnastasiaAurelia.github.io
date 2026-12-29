/**
 * UC08 chapter 8 maths (pure, unit-tested against verification/ch08_verify.py): the two-subsystem example of f8-2,
 * the two-plant allocation of i8-1 (dual price vs primal allocation), the rate-control run of f8-4 / i8-2, the
 * resistive-triangle dual iteration of f8-5 and the queueing conjugate of f8-6.
 */

/* ───────────────────────── f8-2: Example 8.3 ───────────────────────── */

export const phi1 = (y: number): number => 0.5 * (y - 2) ** 2
export const phi2 = (y: number): number => (2 / 3) * (y - 6) ** 2
export const g1 = (nu: number): number => 2 * nu - 0.5 * nu * nu
export const g2 = (nu: number): number => -6 * nu - 0.375 * nu * nu
export const gSum = (nu: number): number => -4 * nu - 0.875 * nu * nu
export const F82_YSTAR = 30 / 7
export const F82_NUSTAR = -16 / 7
export const F82_PSTAR = 32 / 7

/* ───────────────────────── i8-1: two plants, one demand ───────────────────────── */

export type Method81 = 'dual' | 'primal'
export const DIVERGE_LIMIT = 1e9
export const stableLimit = (m: Method81): number => (m === 'dual' ? 8 / 3 : 1 / 3)
export const defaultStep = (m: Method81): number => (m === 'dual' ? 1 : 0.1)

export const pStar = (D: number): number => (2 * D * D) / 3
export const lamStar = (D: number): number => (4 * D) / 3
export const xStar = (D: number): [number, number] => [(2 * D) / 3, D / 3]
/** Dual function g(λ) = Dλ − (3/8)λ². */
export const dualG = (D: number, lam: number): number => D * lam - 0.375 * lam * lam

export interface PlantState {
  /** k = 1 is the starting point. */
  k: number
  /** price λ (dual) or allocation t to plant 1 (primal) */
  v: number
  /** plant outputs (the primal outputs are clamped at 0) */
  x1: number
  x2: number
  /** feasible allocation a1 = D/2 − t, a2 = D/2 + t (dual: t = (x2 − x1)/2) */
  a1: number
  a2: number
  /** feasible cost a1² + 2 a2² (primal with clamped outputs: x1² + 2 x2²) */
  cost: number
  /** dual only: lower bound g(λ), unmet demand D − x1 − x2 */
  bound: number | null
  unmet: number | null
  /** this price came out of the update clipped at zero */
  clipped: boolean
  /** primal only: an allocation was negative and the output clamped */
  negative: boolean
}

export interface PlantRun {
  method: Method81
  states: PlantState[]
  /** k at which a value exceeded 10⁹ (the run stops there), or null */
  divergedAt: number | null
  tooLarge: boolean
}

/** K evaluations k = 1…K of the chosen method (λ⁽¹⁾ = 0 or t⁽¹⁾ = 0). */
export function runPlants(method: Method81, D: number, alpha: number, K: number): PlantRun {
  const states: PlantState[] = []
  let v = 0
  let clipped = false
  let divergedAt: number | null = null
  for (let k = 1; k <= K; k++) {
    let st: PlantState
    if (method === 'dual') {
      const x1 = v / 2
      const x2 = v / 4
      const t = (x2 - x1) / 2
      const a1 = D / 2 - t
      const a2 = D / 2 + t
      st = { k, v, x1, x2, a1, a2, cost: a1 * a1 + 2 * a2 * a2, bound: dualG(D, v), unmet: D - x1 - x2, clipped, negative: false }
    } else {
      const a1 = D / 2 - v
      const a2 = D / 2 + v
      const x1 = Math.max(a1, 0)
      const x2 = Math.max(a2, 0)
      st = { k, v, x1, x2, a1, a2, cost: x1 * x1 + 2 * x2 * x2, bound: null, unmet: null, clipped: false, negative: a1 < 0 || a2 < 0 }
    }
    states.push(st)
    const big = [st.v, st.cost, st.bound ?? 0].some((q) => !Number.isFinite(q) || Math.abs(q) > DIVERGE_LIMIT)
    if (big) {
      divergedAt = k
      break
    }
    if (method === 'dual') {
      const raw = v + alpha * (D - st.x1 - st.x2)
      clipped = raw < 0
      v = Math.max(0, raw)
    } else {
      v = v - alpha * (4 * st.x2 - 2 * st.x1)
    }
  }
  return { method, states, divergedAt, tooLarge: alpha >= stableLimit(method) - 1e-12 }
}

/* ───────────────────────── f8-4 / i8-2: rate control ───────────────────────── */

export const R_MATRIX = [[1, 1, 0], [1, 0, 1]] as const
export type V3 = [number, number, number]
export type V2 = [number, number]

export interface RateState {
  k: number
  lam: V2
  /** route prices R^T λ; null entries when the run stopped at a zero price */
  Lam: V3
  /** the run stopped here because a route price is 0 (the log-utility flow is unbounded) */
  zero: boolean
  f: V3 | null
  s: V2 | null
  Rf: V2 | null
  /** upper bound −g(λ) */
  upper: number | null
  /** best upper bound so far */
  best: number | null
  /** utility of the rescaled feasible flows */
  lower: number | null
  /** max_i (Rf − c)_i */
  viol: number | null
}

export interface RateRun {
  states: RateState[]
  stoppedAt: number | null
  cap: V2
  alpha: number
}

const routePrices = (l: V2): V3 => [l[0] + l[1], l[0], l[1]]

/** k = 0…K price updates λ⁽ᵏ⁺¹⁾ = (λ⁽ᵏ⁾ − α s)₊; the run stops at the first state whose route price is 0. */
export function runRate(alpha: number, K: number, lam0: V2 = [1, 1], cap: V2 = [1, 2]): RateRun {
  const states: RateState[] = []
  let lam: V2 = [lam0[0], lam0[1]]
  let best = Infinity
  let stoppedAt: number | null = null
  for (let k = 0; k <= K; k++) {
    const Lam = routePrices(lam)
    if (Lam.some((q) => !(q > 0))) {
      states.push({ k, lam, Lam, zero: true, f: null, s: null, Rf: null, upper: null, best: states.length ? best : null, lower: null, viol: null })
      stoppedAt = k
      break
    }
    const f: V3 = [1 / Lam[0], 1 / Lam[1], 1 / Lam[2]]
    const Rf: V2 = [f[0] + f[1], f[0] + f[2]]
    const s: V2 = [cap[0] - Rf[0], cap[1] - Rf[1]]
    const upper = lam[0] * cap[0] + lam[1] * cap[1] - (3 + Math.log(Lam[0]) + Math.log(Lam[1]) + Math.log(Lam[2]))
    best = Math.min(best, upper)
    const eta: V2 = [Rf[0] / cap[0], Rf[1] / cap[1]]
    const ff: V3 = [f[0] / Math.max(eta[0], eta[1]), f[1] / eta[0], f[2] / eta[1]]
    const lower = Math.log(ff[0]) + Math.log(ff[1]) + Math.log(ff[2])
    states.push({ k, lam, Lam, zero: false, f, s, Rf, upper, best, lower, viol: Math.max(Rf[0] - cap[0], Rf[1] - cap[1]) })
    lam = [Math.max(lam[0] - alpha * s[0], 0), Math.max(lam[1] - alpha * s[1], 0)]
  }
  return { states, stoppedAt, cap, alpha }
}

/**
 * The optimum of Example 8.7 for capacities c: both links are always tight (each has a flow that only uses it), with
 * 1/(λ₁+λ₂) + 1/λ₁ = c₁ and 1/(λ₁+λ₂) + 1/λ₂ = c₂. With t = 1/(λ₁+λ₂) this is 1/t = 1/(c₁ − t) + 1/(c₂ − t) on
 * 0 < t < min c, whose left side minus right side is increasing, so bisection finds it to machine precision
 * (the same fixed point the damped dual iteration of the chapter reaches).
 */
export function rateOptimum(cap: V2): { lam: V2; f: V3; U: number } {
  let lo = 0
  let hi = Math.min(cap[0], cap[1])
  for (let i = 0; i < 200; i++) {
    const t = (lo + hi) / 2
    if (1 / (cap[0] - t) + 1 / (cap[1] - t) - 1 / t > 0) hi = t
    else lo = t
  }
  const t = (lo + hi) / 2
  const lam: V2 = [1 / (cap[0] - t), 1 / (cap[1] - t)]
  const Lam = routePrices(lam)
  const f: V3 = [1 / Lam[0], 1 / Lam[1], 1 / Lam[2]]
  return { lam, f, U: Math.log(f[0]) + Math.log(f[1]) + Math.log(f[2]) }
}

/** The optimal price of a link is 0 (the link is slack at the optimum). Never true for this problem, kept for the note. */
export const slackLinks = (lam: V2): [boolean, boolean] => [lam[0] <= 1e-9, lam[1] <= 1e-9]

/* ───────────────────────── f8-5: the resistive triangle ───────────────────────── */

/** Node-arc incidence of arcs 1→2, 2→3, 1→3 (rows = nodes). */
export const TRI_A = [[-1, 0, -1], [1, -1, 0], [0, 1, 1]] as const
export const TRI_R = [1, 2, 1] as const
export const TRI_S = [2, 0, -2] as const
export const TRI_X = [0.5, 0.5, 1.5] as const
export const TRI_NU = [1.5, 1, 0] as const
export const TRI_PSTAR = 1.5

/** g(ν) = νᵀs − Σ (Aᵀν)ᵢ² /(2 rᵢ) */
export function triG(nu: readonly number[]): number {
  const AtNu = [0, 1, 2].map((j) => TRI_A[0][j] * nu[0] + TRI_A[1][j] * nu[1] + TRI_A[2][j] * nu[2])
  return nu[0] * TRI_S[0] + nu[1] * TRI_S[1] + nu[2] * TRI_S[2] - AtNu.reduce((a, v, j) => a + (v * v) / (2 * TRI_R[j]), 0)
}

/** ν⁽⁰⁾ = 0, ν⁽ᵏ⁺¹⁾ = ν⁽ᵏ⁾ + α (A x + s) with x = −Aᵀν/r; returns g(ν⁽ᵏ⁾) for k = 0…K. */
export function triRun(alpha: number, K: number): number[] {
  let nu = [0, 0, 0]
  const out: number[] = []
  for (let k = 0; k <= K; k++) {
    out.push(triG(nu))
    const AtNu = [0, 1, 2].map((j) => TRI_A[0][j] * nu[0] + TRI_A[1][j] * nu[1] + TRI_A[2][j] * nu[2])
    const x = AtNu.map((v, j) => -v / TRI_R[j])
    const S = [0, 1, 2].map((i) => TRI_A[i][0] * x[0] + TRI_A[i][1] * x[1] + TRI_A[i][2] * x[2] + TRI_S[i])
    nu = nu.map((v, i) => v + alpha * S[i])
  }
  return out
}

/* ───────────────────────── f8-6: queueing delay (c = 1) ───────────────────────── */

export const delayCost = (x: number, c = 1): number => x / (c - x)
export const delayConj = (y: number, c = 1): number => (y > 1 / c ? (Math.sqrt(c * y) - 1) ** 2 : 0)
export const delayFlow = (y: number, c = 1): number => (y > 1 / c ? c - Math.sqrt(c / y) : 0)
