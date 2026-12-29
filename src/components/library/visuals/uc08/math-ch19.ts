/**
 * UC08 chapter 19 — pure mathematics for f19-1 … f19-6, i19-1 and i19-2: the scalar integrator x⁺ = x + u with
 * stage cost x² + u² (greedy control, Riccati feedback, finite-horizon plans with a box input limit, MPC,
 * explicit MPC), the block-banded KKT pattern, output tracking with a bounded input, and the scalar LQ stochastic
 * recursion. The same numbers are recomputed by `production/courses/UC08/verification/ch19_verify.py`.
 */

/* ───────────────────────── small dense linear algebra ───────────────────────── */

/** Solve M v = b (dense, partial pivoting). Returns null when M is numerically singular. */
export function solveLinear(M: number[][], b: number[]): number[] | null {
  const n = b.length
  const A = M.map((row, i) => [...row, b[i]])
  let scale = 0
  for (const row of M) for (const v of row) scale = Math.max(scale, Math.abs(v))
  if (scale === 0) return null
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    if (Math.abs(A[p][c]) < 1e-13 * scale) return null
    if (p !== c) [A[p], A[c]] = [A[c], A[p]]
    for (let r = c + 1; r < n; r++) {
      const f = A[r][c] / A[c][c]
      if (f !== 0) for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let r = n - 1; r >= 0; r--) {
    let s = A[r][n]
    for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k]
    x[r] = s / A[r][r]
  }
  return x
}

/** Least-squares solution of min ‖A x − b‖ for an m × k matrix (m ≥ k) by Householder QR; rank-deficient columns get 0. */
export function lstsqQR(A: number[][], b: number[]): number[] {
  const m = A.length
  const k = m ? A[0].length : 0
  const R = A.map((r) => [...r])
  const y = [...b]
  const diagMax = (() => {
    let s = 0
    for (let j = 0; j < k; j++) {
      let c = 0
      for (let i = 0; i < m; i++) c += R[i][j] * R[i][j]
      s = Math.max(s, Math.sqrt(c))
    }
    return s
  })()
  for (let j = 0; j < k && j < m; j++) {
    let norm = 0
    for (let i = j; i < m; i++) norm += R[i][j] * R[i][j]
    norm = Math.sqrt(norm)
    if (norm < 1e-14 * Math.max(1, diagMax)) continue
    const alpha = R[j][j] > 0 ? -norm : norm
    const v = new Array<number>(m).fill(0)
    for (let i = j; i < m; i++) v[i] = R[i][j]
    v[j] -= alpha
    let vn = 0
    for (let i = j; i < m; i++) vn += v[i] * v[i]
    if (vn === 0) continue
    for (let c = j; c < k; c++) {
      let d = 0
      for (let i = j; i < m; i++) d += v[i] * R[i][c]
      const f = (2 * d) / vn
      for (let i = j; i < m; i++) R[i][c] -= f * v[i]
    }
    let d = 0
    for (let i = j; i < m; i++) d += v[i] * y[i]
    const f = (2 * d) / vn
    for (let i = j; i < m; i++) y[i] -= f * v[i]
  }
  const x = new Array<number>(k).fill(0)
  for (let j = Math.min(k, m) - 1; j >= 0; j--) {
    if (Math.abs(R[j][j]) < 1e-12 * Math.max(1, diagMax)) continue
    let s = y[j]
    for (let c = j + 1; c < k; c++) s -= R[j][c] * x[c]
    x[j] = s / R[j][j]
  }
  return x
}

/* ───────────────────────── f19-1: greedy against Riccati feedback ───────────────────────── */

export const PHI = (1 + Math.sqrt(5)) / 2
/** Riccati gain of x⁺ = x + u with cost x² + u²: u = K x. */
export const LQR_GAIN = -PHI / (1 + PHI)
/** Closed-loop factor 1 + K. */
export const LQR_DECAY = 1 + LQR_GAIN
/** Optimal infinite-horizon cost from x(0) = 1. */
export const LQR_VALUE = PHI

/** x(t), t = 0..T and u(t), t = 0..T for the greedy (u = 0) and the optimal feedback policies, x(0) = 1. */
export function greedyVsOptimal(T = 15) {
  const t = Array.from({ length: T + 1 }, (_, i) => i)
  return {
    t,
    greedyX: t.map(() => 1),
    greedyU: t.map(() => 0),
    optimalX: t.map((i) => Math.pow(LQR_DECAY, i)),
    optimalU: t.map((i) => LQR_GAIN * Math.pow(LQR_DECAY, i)),
  }
}

/* ───────────────────────── finite-horizon plans with a box limit ───────────────────────── */

/**
 * Strictly convex QP  min ½ uᵀ H u + qᵀ u  s.t.  aᵀ u = b,  lo ≤ u ≤ hi  (primal–dual active-set iteration; the
 * Hessian is positive definite). Returns null when the iteration does not settle (callers treat that as a solver failure).
 */
export function solveBoxEqQP(H: number[][], q: number[], a: number[], b: number, lo: number, hi: number): number[] | null {
  const n = q.length
  const state = new Int8Array(n) // -1 at lower, +1 at upper, 0 free
  const u = new Array<number>(n).fill(0)
  const seen = new Set<string>()
  for (let iter = 0; iter < 200; iter++) {
    const key = Array.from(state).join('')
    if (seen.has(key)) return null
    seen.add(key)
    const F: number[] = []
    for (let i = 0; i < n; i++) {
      if (state[i] === 0) F.push(i)
      else u[i] = state[i] < 0 ? lo : hi
    }
    let nu = 0
    // right-hand side contributions of the fixed variables
    const fixedPart = (i: number) => {
      let s = q[i]
      for (let j = 0; j < n; j++) if (state[j] !== 0) s += H[i][j] * u[j]
      return s
    }
    let aFixed = 0
    for (let j = 0; j < n; j++) if (state[j] !== 0) aFixed += a[j] * u[j]
    if (F.length > 0) {
      const m = F.length
      const M: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(m + 1).fill(0))
      const rhs = new Array<number>(m + 1).fill(0)
      for (let r = 0; r < m; r++) {
        for (let s = 0; s < m; s++) M[r][s] = H[F[r]][F[s]]
        M[r][m] = a[F[r]]
        M[m][r] = a[F[r]]
        rhs[r] = -fixedPart(F[r])
      }
      rhs[m] = b - aFixed
      const sol = solveLinear(M, rhs)
      if (!sol) return null
      for (let r = 0; r < m; r++) u[F[r]] = sol[r]
      nu = sol[m]
    } else {
      // all variables at a bound: pick ν inside the interval that keeps every multiplier non-negative
      let nuLo = -Infinity
      let nuHi = Infinity
      for (let i = 0; i < n; i++) {
        let gi = q[i]
        for (let j = 0; j < n; j++) gi += H[i][j] * u[j]
        if (a[i] > 0) {
          if (state[i] < 0) nuLo = Math.max(nuLo, -gi / a[i])
          else nuHi = Math.min(nuHi, -gi / a[i])
        }
      }
      nu = Number.isFinite(nuLo) && Number.isFinite(nuHi) ? (nuLo + nuHi) / 2 : Number.isFinite(nuLo) ? nuLo : Number.isFinite(nuHi) ? nuHi : 0
    }
    let changed = false
    for (let i = 0; i < n; i++) {
      let gi = q[i]
      for (let j = 0; j < n; j++) gi += H[i][j] * u[j]
      const r = state[i] === 0 ? 0 : gi + nu * a[i]
      const sLo = Math.max(0, r)
      const sHi = Math.max(0, -r)
      let next: -1 | 0 | 1 = 0
      if (state[i] === 0) {
        if (u[i] < lo - 1e-12) next = -1
        else if (u[i] > hi + 1e-12) next = 1
      } else if (state[i] < 0) next = sLo > 1e-12 ? -1 : 0
      else next = sHi > 1e-12 ? 1 : 0
      if (next !== state[i]) {
        changed = true
        state[i] = next
      }
    }
    if (!changed) return u
  }
  return null
}

export interface Plan {
  feasible: boolean
  /** Planned inputs u(0) … u(T−1) (zeros when infeasible). */
  u: number[]
  /** Planned states x(0) … x(T) (x(T) = 0 for a feasible plan). */
  x: number[]
  /** Σ_{k<T} (x_k² + u_k²). */
  cost: number
}

/**
 * One-shot plan from state z over horizon T: minimise Σ_{k=0}^{T−1} (x_k² + u_k²) with x(0) = z, x(k+1) = x(k) + u(k),
 * terminal constraint x(T) = 0 and |u| ≤ umax (umax = Infinity removes the limit). Feasible iff T·umax ≥ |z| (tolerance 1e-9).
 */
export function planQP(z: number, T: number, umax: number): Plan {
  const none: Plan = { feasible: false, u: new Array(T).fill(0), x: new Array(T + 1).fill(0), cost: NaN }
  if (T < 1) return none
  if (Math.abs(z) > T * umax + 1e-9) return none
  if (Math.abs(z) < 1e-15) return { feasible: true, u: new Array(T).fill(0), x: new Array(T + 1).fill(0), cost: 0 }
  const H: number[][] = Array.from({ length: T }, (_, i) => Array.from({ length: T }, (_, j) => 2 * (T - 1 - Math.max(i, j)) + (i === j ? 2 : 0)))
  const q = Array.from({ length: T }, (_, i) => 2 * z * (T - 1 - i))
  const a = new Array<number>(T).fill(1)
  const lim = Number.isFinite(umax) ? umax : 1e12
  let u = solveBoxEqQP(H, q, a, -z, -lim, lim)
  if (!u) u = projectedFallback(H, q, -z, lim)
  // snap the sum exactly onto −z (removes 1e-16 round-off) without leaving the box
  const x = [z]
  let cost = 0
  for (let k = 0; k < T; k++) {
    cost += x[k] * x[k] + u[k] * u[k]
    x.push(x[k] + u[k])
  }
  x[T] = 0
  return { feasible: true, u, x, cost }
}

/** Slow but safe fallback: projected gradient onto {Σu = b, |u| ≤ lim} (bisection on the shift). */
function projectedFallback(H: number[][], q: number[], b: number, lim: number): number[] {
  const n = q.length
  const proj = (v: number[]) => {
    let lo = -1e6
    let hi = 1e6
    const sum = (tau: number) => v.reduce((s, vi) => s + Math.min(lim, Math.max(-lim, vi - tau)), 0)
    for (let k = 0; k < 200; k++) {
      const mid = (lo + hi) / 2
      if (sum(mid) > b) lo = mid
      else hi = mid
    }
    const tau = (lo + hi) / 2
    return v.map((vi) => Math.min(lim, Math.max(-lim, vi - tau)))
  }
  const L = 4 * n * n + 4
  let u = proj(new Array<number>(n).fill(b / n))
  let y = u
  let tk = 1
  for (let it = 0; it < 4000; it++) {
    const g = y.map((_, i) => q[i] + H[i].reduce((s, h, j) => s + h * y[j], 0))
    const un = proj(y.map((yi, i) => yi - g[i] / L))
    const tn = (1 + Math.sqrt(1 + 4 * tk * tk)) / 2
    y = un.map((v, i) => v + ((tk - 1) / tn) * (v - u[i]))
    u = un
    tk = tn
  }
  return u
}

export interface MpcRun {
  feasible: boolean
  /** Executed states x(0) … x(steps) and inputs u(0) … u(steps−1). */
  x: number[]
  u: number[]
  /** Σ_{t<steps} (x² + u²). */
  cost: number
}

/** Closed-loop MPC: re-solve the T-step plan at every step, apply its first input. Cost summed over `steps` steps. */
export function mpcRun(z: number, T: number, umax: number, steps = 120): MpcRun {
  if (Math.abs(z) > T * umax + 1e-9) return { feasible: false, x: [], u: [], cost: NaN }
  const x = [z]
  const u: number[] = []
  let cost = 0
  for (let t = 0; t < steps; t++) {
    const p = planQP(x[t], T, umax)
    if (!p.feasible) return { feasible: false, x, u, cost: NaN }
    u.push(p.u[0])
    cost += x[t] * x[t] + p.u[0] * p.u[0]
    x.push(x[t] + p.u[0])
  }
  return { feasible: true, x, u, cost }
}

/** ceil(|z| / umax) with a tolerance so that 0.9 / 0.3 is 3, not 4. */
export function smallestFeasibleT(z: number, umax: number): number {
  return Math.max(0, Math.ceil(Math.abs(z) / umax - 1e-9))
}

export const REFERENCE_HORIZON = 60

/** i19-1 readouts for a state z, limit umax and horizon T (feasible case only). */
export function mpcSummary(z: number, T: number, umax: number) {
  const feasible = Math.abs(z) <= T * umax + 1e-9
  if (!feasible) return { feasible, smallestT: smallestFeasibleT(z, umax) }
  const plan0 = planQP(z, T, umax)
  const run = mpcRun(z, T, umax, 120)
  const ref = planQP(z, REFERENCE_HORIZON, umax)
  return { feasible, smallestT: smallestFeasibleT(z, umax), plan: plan0, run, ref, firstMove: plan0.u[0] }
}

/** f19-2: costs for T = 1 … 10 (null = infeasible), one-shot plan and MPC, with and without the |u| ≤ 0.3 limit. */
export interface HorizonRow {
  T: number
  free: { oneShot: number; mpc: number }
  limited: { oneShot: number | null; mpc: number | null }
}

export function horizonSweep(umax = 0.3): HorizonRow[] {
  const rows: HorizonRow[] = []
  for (let T = 1; T <= 10; T++) {
    const free = { oneShot: planQP(1, T, Infinity).cost, mpc: mpcRun(1, T, Infinity, 120).cost }
    const feasible = T * umax >= 1 - 1e-9
    rows.push({
      T,
      free,
      limited: { oneShot: feasible ? planQP(1, T, umax).cost : null, mpc: feasible ? mpcRun(1, T, umax, 120).cost : null },
    })
  }
  return rows
}

/** Exact unconstrained one-shot cost F(2T+1)/F(2T) for A = B = 1, x(0) = 1 (Fibonacci ratio). */
export function fibonacciCost(T: number): number {
  const fib = (n: number) => {
    let a = 0
    let b = 1
    for (let i = 0; i < n; i++) [a, b] = [b, a + b]
    return a
  }
  return fib(2 * T + 1) / fib(2 * T)
}

/* ───────────────────────── f19-3: explicit MPC ───────────────────────── */

export const EXPLICIT_LIMIT = 0.5
/** |x| ≤ this keeps the LQR input inside the limit: 0.5 / 0.618034. */
export const EXPLICIT_BREAK = EXPLICIT_LIMIT / -LQR_GAIN

/** One-step MPC with terminal cost φ x² and |u| ≤ 0.5: the saturated Riccati feedback. */
export function explicitMpc(x: number): number {
  return Math.min(EXPLICIT_LIMIT, Math.max(-EXPLICIT_LIMIT, LQR_GAIN * x))
}

/** The three affine pieces (K, g): u = K x + g. */
export const EXPLICIT_PIECES: { name: 'R1' | 'R2' | 'R3'; K: number; g: number; x: [number, number] }[] = [
  { name: 'R1', K: 0, g: EXPLICIT_LIMIT, x: [-2, -EXPLICIT_BREAK] },
  { name: 'R2', K: LQR_GAIN, g: 0, x: [-EXPLICIT_BREAK, EXPLICIT_BREAK] },
  { name: 'R3', K: 0, g: -EXPLICIT_LIMIT, x: [EXPLICIT_BREAK, 2] },
]

/* ───────────────────────── f19-4: block-banded KKT pattern ───────────────────────── */

export interface KktPattern {
  names: string[]
  sizes: number[]
  /** cells[i][j]: 'H' (Hessian block), 'A' (dynamics block A_eq or its transpose), null (structural zero). */
  cells: ('H' | 'A' | null)[][]
}

/** KKT matrix [[H, A_eqᵀ], [A_eq, 0]] of the T-step plan with n states and m inputs (variables u0, x1, u1, x2, …). */
export function kktPattern(n = 2, m = 1, T = 4): KktPattern {
  const names: string[] = []
  const sizes: number[] = []
  for (let k = 0; k < T; k++) {
    names.push(`u${k}`, `x${k + 1}`)
    sizes.push(m, n)
  }
  for (let k = 1; k <= T; k++) {
    names.push(`ν${k}`)
    sizes.push(n)
  }
  const N = names.length
  const cells: ('H' | 'A' | null)[][] = Array.from({ length: N }, () => new Array<'H' | 'A' | null>(N).fill(null))
  for (let i = 0; i < 2 * T; i++) cells[i][i] = 'H'
  for (let k = 1; k <= T; k++) {
    const row = 2 * T + k - 1
    const link = (col: number) => {
      cells[row][col] = 'A'
      cells[col][row] = 'A'
    }
    link(2 * k - 1) // identity at x_k
    link(2 * (k - 1)) // −B at u_{k−1}
    if (k >= 2) link(2 * k - 3) // −A at x_{k−1}
  }
  return { names, sizes, cells }
}

/* ───────────────────────── f19-5: output tracking with a bounded input ───────────────────────── */

const A3 = [
  [1, 1, 0],
  [0, 1, 1],
  [0, 0, 1],
]
const B3 = [0, 0.5, 1]
const C3 = [-1, 0, 1]
export const TRACK_T = 100
export const TRACK_UMAX = 0.1
export const TRACK_LOOKAHEADS = [8, 10, 12] as const

/** Desired output y_des(t): 0 for t < 30, 10 for 30 ≤ t < 70, 0 afterwards. */
export const yDesired = (t: number) => (t >= 30 && t < 70 ? 10 : 0)

const mulA = (x: number[]) => A3.map((row) => row[0] * x[0] + row[1] * x[1] + row[2] * x[2])
/** Markov parameters h_k = C Aᵏ B, k = 0..K. */
export function markov(K: number): number[] {
  const out: number[] = []
  let v = [...B3]
  for (let k = 0; k <= K; k++) {
    out.push(C3[0] * v[0] + C3[1] * v[1] + C3[2] * v[2])
    v = mulA(v)
  }
  return out
}
const MARKOV = markov(TRACK_T + 2)

/** Free response f_i = C A^{i+1} x, i = 0..n−1. */
function freeResponse(x: number[], n: number): number[] {
  const out: number[] = []
  let v = x
  for (let i = 0; i < n; i++) {
    v = mulA(v)
    out.push(C3[0] * v[0] + C3[1] * v[1] + C3[2] * v[2])
  }
  return out
}

/**
 * Box-constrained least squares  min ‖G u − y‖²,  |u| ≤ bound  for a lower-triangular Toeplitz G (rows i, columns j ≤ i
 * with entries h_{i−j}); primal–dual active set with Householder-QR sub-solves. Null when it does not settle.
 */
export function boxLeastSquares(G: number[][], y: number[], bound: number): number[] | null {
  const m = G.length
  const n = m ? G[0].length : 0
  const colNorm = Array.from({ length: n }, (_, j) => Math.sqrt(G.reduce((s, row) => s + row[j] * row[j], 0)) || 1)
  // state: -1 at the lower bound, +1 at the upper bound, 0 free. Start with everything at the lower bound.
  const state = new Int8Array(n).fill(-1)
  const u = new Array<number>(n).fill(-bound)
  const residual = () => G.map((row, i) => row.reduce((s, g, j) => s + g * u[j], 0) - y[i])
  for (let iter = 0; iter < 20 * n + 100; iter++) {
    // release the bound variable whose gradient most strongly asks to leave it
    const res = residual()
    let best = -1
    let bestScore = 1e-9
    for (let j = 0; j < n; j++) {
      if (state[j] === 0) continue
      let g = 0
      for (let i = 0; i < m; i++) g += G[i][j] * res[i]
      const score = (state[j] < 0 ? -g : g) / colNorm[j]
      if (score > bestScore) {
        bestScore = score
        best = j
      }
    }
    if (best < 0) return u
    state[best] = 0
    // inner loop: solve on the free set, shortening the step when a free variable would leave the box
    for (let inner = 0; inner < 4 * n + 20; inner++) {
      const F: number[] = []
      for (let j = 0; j < n; j++) if (state[j] === 0) F.push(j)
      const rhs = y.map((yi, i) => {
        let s = yi
        for (let j = 0; j < n; j++) if (state[j] !== 0) s -= G[i][j] * u[j]
        return s
      })
      const sol = lstsqQR(G.map((row) => F.map((j) => row[j])), rhs)
      let alpha = 1
      let block = -1
      F.forEach((j, r) => {
        const d = sol[r] - u[j]
        if (sol[r] > bound + 1e-12 && d > 0) {
          const a = (bound - u[j]) / d
          if (a < alpha) {
            alpha = a
            block = j
          }
        } else if (sol[r] < -bound - 1e-12 && d < 0) {
          const a = (-bound - u[j]) / d
          if (a < alpha) {
            alpha = a
            block = j
          }
        }
      })
      F.forEach((j, r) => {
        u[j] += alpha * (sol[r] - u[j])
      })
      if (block < 0) break
      state[block] = u[block] > 0 ? 1 : -1
      u[block] = state[block] * bound
      // any other free variable that landed on a bound by round-off is fixed as well
      for (const j of F) {
        if (j !== block && state[j] === 0 && Math.abs(Math.abs(u[j]) - bound) < 1e-12) {
          state[j] = u[j] > 0 ? 1 : -1
          u[j] = state[j] * bound
        }
      }
    }
  }
  return null
}

function trackingMatrix(n: number): number[][] {
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j <= i ? MARKOV[i - j] : 0)))
}

export interface TrackingResult {
  u: number[]
  /** y(1) … y(T). */
  y: number[]
  cost: number
}

const costOf = (y: number[]) => y.reduce((s, v, i) => s + (v - yDesired(i + 1)) ** 2, 0)

/** The optimal input over the whole horizon (look-ahead sees all of y_des), x(0) = 0. */
export function optimalTracking(): TrackingResult | null {
  const G = trackingMatrix(TRACK_T)
  const target = Array.from({ length: TRACK_T }, (_, i) => yDesired(i + 1))
  const u = boxLeastSquares(G, target, TRACK_UMAX)
  if (!u) return null
  const y = G.map((row) => row.reduce((s, g, j) => s + g * u[j], 0))
  return { u, y, cost: costOf(y) }
}

/** Rolling look-ahead: at each step solve the bounded least-squares problem over the next N desired outputs, apply u(t). */
export function rollingTracking(N: number): TrackingResult | null {
  let x = [0, 0, 0]
  const us: number[] = []
  const ys: number[] = []
  for (let t = 0; t < TRACK_T; t++) {
    const n = Math.min(N, TRACK_T - t)
    const f = freeResponse(x, n)
    const target = Array.from({ length: n }, (_, i) => yDesired(t + 1 + i) - f[i])
    const sol = boxLeastSquares(trackingMatrix(n), target, TRACK_UMAX)
    if (!sol) return null
    const u0 = sol[0]
    us.push(u0)
    const ax = mulA(x)
    x = [ax[0] + B3[0] * u0, ax[1] + B3[1] * u0, ax[2] + B3[2] * u0]
    ys.push(C3[0] * x[0] + C3[1] * x[1] + C3[2] * x[2])
  }
  return { u: us, y: ys, cost: costOf(ys) }
}

/* ───────────────────────── i19-2: scalar LQ stochastic control ───────────────────────── */

export interface LqParams {
  a: number
  b: number
  q: number
  r: number
  qT: number
  T: number
  S: number
  W: number
}

export const LQ_DEFAULTS: LqParams = { a: 1, b: 1, q: 1, r: 1, qT: 1, T: 3, S: 1, W: 0.25 }

export interface LqResult {
  /** True when some denominator b² P + r is not positive. */
  undefinedGain: boolean
  P: number[]
  qv: number[]
  K: number[]
  /** J* = P_0 S + q_0. */
  J: number
}

/** The recursion P_T = qT, q_T = 0, K_t = −a b P_{t+1}/s, P_t, q_t = q_{t+1} + W P_{t+1}, J* = P_0 S + q_0. */
export function lqStochastic(p: LqParams): LqResult {
  const P = new Array<number>(p.T + 1).fill(0)
  const qv = new Array<number>(p.T + 1).fill(0)
  const K = new Array<number>(p.T).fill(0)
  P[p.T] = p.qT
  let bad = false
  for (let t = p.T - 1; t >= 0; t--) {
    const s = p.b * p.b * P[t + 1] + p.r
    if (!(s > 1e-12) || !Number.isFinite(s)) {
      bad = true
      break
    }
    K[t] = (-p.a * p.b * P[t + 1]) / s
    P[t] = p.q + p.a * p.a * P[t + 1] - (p.a * p.b * P[t + 1]) ** 2 / s
    qv[t] = qv[t + 1] + p.W * P[t + 1]
  }
  return { undefinedGain: bad, P, qv, K, J: bad ? NaN : P[0] * p.S + qv[0] }
}

/** J*(W) over the grid W = 0 … 1 (it is linear in W: P_0 S + W Σ P_{t+1}). */
export function lqCostVsNoise(p: LqParams, points = 21): [number, number][] {
  return Array.from({ length: points }, (_, i) => {
    const W = i / (points - 1)
    return [W, lqStochastic({ ...p, W }).J] as [number, number]
  })
}

/** Display of a possibly huge value: "> 1e6" above a million, never NaN or infinity. */
export function clampDisplay(v: number, digits = 5): string {
  if (!Number.isFinite(v)) return '> 1e6'
  if (Math.abs(v) > 1e6) return '> 1e6'
  const s = v.toFixed(digits)
  return (Number(s) === 0 ? (0).toFixed(digits) : s).replace('-', '−')
}
