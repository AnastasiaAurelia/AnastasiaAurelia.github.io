/**
 * UC11 chapter 19 — pure mathematics for f19-1 … f19-5, i19-1 and i19-2 (polynomial under- and over-fitting with a
 * training / validation / test split, a two-neuron network and its back-propagated gradients, gradient descent on a
 * quadratic, exploration decay and the exact Q values of Nim). No React; unit-tested in uc11-ch19-math.test.ts
 * against the numbers of verification/ch19_verify.py.
 */
import { lstsq } from './math-ch06'

/* ───────────── shared data (Worked example 19.1) ───────────── */

export const AGES = [22, 26, 30, 34, 38, 42, 46, 50, 54, 58] as const
export const SALARIES = [124, 134, 145, 147, 159, 160, 163, 167, 161, 156] as const
export type SplitName = 'train' | 'val' | 'test'
/** Index of each person in the data above. */
export const SPLIT: Record<SplitName, number[]> = { train: [0, 2, 3, 5, 7, 9], val: [1, 6], test: [4, 8] }

/** Feature u = (age − 40)/10. */
export const feature = (age: number): number => (age - 40) / 10

export interface Person {
  age: number
  salary: number
  split: SplitName
}
export const PEOPLE: Person[] = AGES.map((age, i) => ({ age, salary: SALARIES[i], split: (Object.keys(SPLIT) as SplitName[]).find((k) => SPLIT[k].includes(i))! }))

/** Polynomial of degree d fitted by ordinary least squares on the given people (coefficients in ascending powers of u). */
export function fitPolynomial(degree: number, people: Person[]): number[] {
  const X = people.map((p) => Array.from({ length: degree + 1 }, (_, k) => feature(p.age) ** k))
  return lstsq(
    X,
    people.map((p) => p.salary),
  ).beta
}

/** Evaluates sum c_k u^k at the given age. */
export function polyAt(coeffs: number[], age: number): number {
  const u = feature(age)
  let s = 0
  for (let k = coeffs.length - 1; k >= 0; k--) s = s * u + coeffs[k]
  return s
}

export const mse = (coeffs: number[], people: Person[]): number => (people.length === 0 ? NaN : people.reduce((s, p) => s + (p.salary - polyAt(coeffs, p.age)) ** 2, 0) / people.length)

export interface FitResult {
  degree: number
  coeffs: number[]
  train: number
  val: number
  test: number
}

/**
 * Fits degree d on the training set; with `moveValidation` the two validation people join the training set (eight
 * training points). `val` is then an in-sample number (no longer held out).
 */
export function fitDegree(degree: number, moveValidation = false): FitResult {
  const train = PEOPLE.filter((p) => p.split === 'train' || (moveValidation && p.split === 'val'))
  const coeffs = fitPolynomial(degree, train)
  const clean = (v: number) => (Math.abs(v) < 1e-9 ? 0 : v)
  return {
    degree,
    coeffs,
    train: clean(mse(coeffs, train)),
    val: clean(mse(coeffs, PEOPLE.filter((p) => p.split === 'val'))),
    test: clean(mse(coeffs, PEOPLE.filter((p) => p.split === 'test'))),
  }
}

/** Fits of degree 0 … 5 on the six training people. */
export const fitTable = (): FitResult[] => [0, 1, 2, 3, 4, 5].map((d) => fitDegree(d))

/** Degree with the lowest validation MSE among the six-point fits. */
export function bestDegree(): number {
  const t = fitTable()
  return t.reduce((b, r) => (r.val < t[b].val ? r.degree : b), 0)
}

/** MSE display: values below 0.005 show as 0.00. */
export const mseText = (v: number): string => (!Number.isFinite(v) ? '—' : v < 0.005 ? '0.00' : v.toFixed(2))

/* ───────────── f19-3: the two-neuron network ───────────── */

export const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z))

export interface Net {
  W: number[][]
  b: number[]
  v: number[]
  c: number
}
export const F193_NET: Net = {
  W: [
    [0.5, -0.25],
    [-0.4, 0.3],
  ],
  b: [0.1, 0],
  v: [0.8, -0.5],
  c: 0.2,
}
export const F193_X = [1, 2]
export const F193_Y = 1

export interface NetPass {
  z: number[]
  h: number[]
  yhat: number
  loss: number
  dYhat: number
  dv: number[]
  dc: number
  dz: number[]
  dW: number[][]
  db: number[]
}

/** Forward and backward pass for loss L = (ŷ − y)². */
export function netPass(net: Net, x: number[], y: number): NetPass {
  const z = net.W.map((row, i) => row[0] * x[0] + row[1] * x[1] + net.b[i])
  const h = z.map(sigmoid)
  const yhat = net.v[0] * h[0] + net.v[1] * h[1] + net.c
  const loss = (yhat - y) ** 2
  const dYhat = 2 * (yhat - y)
  const dv = h.map((hi) => dYhat * hi)
  const dz = h.map((hi, i) => dYhat * net.v[i] * hi * (1 - hi))
  return { z, h, yhat, loss, dYhat, dv, dc: dYhat, dz, dW: dz.map((d) => x.map((xi) => d * xi)), db: dz.slice() }
}

/** One gradient-descent step of size eta on every weight and bias. */
export function netStep(net: Net, p: NetPass, eta: number): Net {
  return {
    W: net.W.map((row, i) => row.map((w, j) => w - eta * p.dW[i][j])),
    b: net.b.map((bi, i) => bi - eta * p.db[i]),
    v: net.v.map((vi, i) => vi - eta * p.dv[i]),
    c: net.c - eta * p.dYhat,
  }
}

/* ───────────── f19-4 / i19-1: gradient descent on x² − 8x + 20 ───────────── */

export const quad = (x: number): number => x * x - 8 * x + 20
export const quadSlope = (x: number): number => 2 * x - 8
export const QUAD_MIN = { x: 4, y: 4 }

/** Gradient-descent iterates x_0 … x_k. */
export function gdIterates(x0: number, eta: number, steps: number): number[] {
  const out = [x0]
  for (let k = 0; k < steps; k++) out.push(out[k] - eta * quadSlope(out[k]))
  return out
}

export const F194 = { eta: 0.2, x0: 1, steps: 3 }

/** Contraction factor r = 1 − 2η, snapped to 0 / ±1 when within round-off (the slider steps are 0.01). */
export function factorR(eta: number): number {
  const r = 1 - 2 * eta
  return Math.abs(r) < 1e-9 ? 0 : Math.abs(Math.abs(r) - 1) < 1e-9 ? Math.sign(r) : r
}

/** Closed form x_k = 4 + r^k (x0 − 4). */
export const gdClosed = (x0: number, eta: number, k: number): number => 4 + factorR(eta) ** k * (x0 - 4)

export type GdRegime = 'at-minimum' | 'one-step' | 'smooth' | 'oscillating' | 'stuck' | 'diverging'

export interface I191Result {
  r: number
  regime: GdRegime
  xk: number
  Lk: number
  /** Steps until the error is below 1 % of the initial error (null when it never is, or at once). */
  stepsFor1pct: number | null
  iterates: number[]
  /** |x_k − 4| for k = 0 … 30. */
  errors: number[]
}

export const I191_DEFAULT = { eta: 0.2, x0: 1, steps: 2 }

export function analyzeGd(eta: number, x0: number, steps: number): I191Result {
  const r = factorR(eta)
  const ar = Math.abs(r)
  let regime: GdRegime
  if (Math.abs(x0 - 4) < 1e-9) regime = 'at-minimum'
  else if (r === 0) regime = 'one-step'
  else if (ar < 1) regime = r > 0 ? 'smooth' : 'oscillating'
  else if (ar === 1) regime = 'stuck'
  else regime = 'diverging'
  const xk = gdClosed(x0, eta, steps)
  return {
    r,
    regime,
    xk,
    Lk: quad(xk),
    stepsFor1pct: ar > 0 && ar < 1 && regime !== 'at-minimum' ? Math.ceil(Math.log(0.01) / Math.log(ar)) : null,
    iterates: Array.from({ length: steps + 1 }, (_, k) => gdClosed(x0, eta, k)),
    errors: Array.from({ length: 31 }, (_, k) => Math.abs(gdClosed(x0, eta, k) - 4)),
  }
}

/** Display for a possibly huge value: "very large" above 1e6 in magnitude. */
export function bigText(v: number, digits = 4): string {
  if (!Number.isFinite(v) || Math.abs(v) > 1e6) return 'very large'
  return v.toFixed(digits).replace('-', '−')
}

/* ───────────── f19-5: exploration decay and the exact Q values of Nim ───────────── */

export const EPS_DECAY = 0.9995
export const epsilonAt = (n: number): number => EPS_DECAY ** n
export const HALF_LIFE = Math.log(0.5) / Math.log(EPS_DECAY)

/**
 * Exact expected reward Q(n, a) of taking a ∈ {1,2,3} matches from n when the opponent plays uniformly at random
 * among legal moves and the player who takes the last match loses; the player then continues optimally.
 * Returns null for an illegal action (a > n).
 */
export function nimQ(n: number, a: number): number | null {
  if (a < 1 || a > 3 || a > n) return null
  const memo = new Map<number, number>()
  const value = (k: number): number => {
    const hit = memo.get(k)
    if (hit !== undefined) return hit
    let best = -Infinity
    for (let x = 1; x <= Math.min(3, k); x++) best = Math.max(best, q(k, x))
    memo.set(k, best)
    return best
  }
  function q(k: number, x: number): number {
    const m = k - x
    if (m === 0) return -1
    const moves = Math.min(3, m)
    let s = 0
    for (let b = 1; b <= moves; b++) s += m - b === 0 ? 1 : value(m - b)
    return s / moves
  }
  return q(n, a)
}

/** Q table for n = 1 … 8 and a = 1, 2, 3 (null where the action is illegal). */
export const nimTable = (): (number | null)[][] => Array.from({ length: 8 }, (_, i) => [1, 2, 3].map((a) => nimQ(i + 1, a)))
