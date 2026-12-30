/**
 * UC10 chapter 9 — pure mathematics for delays and stock management:
 * Erlang (order-n) delays (f9-2, f9-3, i9-1), the stock-management rule (f9-4) and the
 * inventory / supply-line model with a delivery delay (f9-5, i9-2; RK4 integration).
 */

/* ───────────── order-n delays ───────────── */

/** Survival function Q(n, x) = exp(−x) Σ_{k<n} x^k / k! (probability that a unit is still inside, x = λ t). */
export function erlangSurvival(n: number, x: number): number {
  if (x <= 0) return 1
  let term = 1
  let sum = 1
  for (let k = 1; k < n; k++) {
    term *= x / k
    sum += term
  }
  return Math.exp(-x) * sum
}

/** Fraction retired by time t for an order-n delay with mean tau. */
export const erlangCdf = (n: number, tau: number, t: number) => 1 - erlangSurvival(n, (n / tau) * t)

/** Outflow rate after a pulse P at t = 0: P λ^n t^(n−1) exp(−λ t) / (n−1)!. */
export function erlangPulse(n: number, tau: number, P: number, t: number): number {
  const lam = n / tau
  if (t < 0) return 0
  let fact = 1
  for (let k = 2; k < n; k++) fact *= k
  return (P * Math.pow(lam, n) * Math.pow(t, n - 1) * Math.exp(-lam * t)) / fact
}

/** Peak time of the pulse response: tau (n − 1) / n (0 for n = 1). */
export const erlangPeakTime = (n: number, tau: number) => (tau * (n - 1)) / n

/** Stock inside a step-fed delay: H ∫0^t Q(n, λ s) ds, cumulative trapezoid on `steps` intervals over [0, tEnd]. */
export function stepStockSeries(n: number, tau: number, H: number, tEnd: number, steps = 600): { t: number[]; B: number[] } {
  const dt = tEnd / steps
  const t: number[] = [0]
  const B: number[] = [0]
  let prev = 1
  for (let i = 1; i <= steps; i++) {
    const cur = erlangSurvival(n, (n / tau) * i * dt)
    t.push(i * dt)
    B.push(B[i - 1] + (H * dt * (prev + cur)) / 2)
    prev = cur
  }
  return { t, B }
}

export type DelayMode = 'pulse' | 'step'

export interface I91State {
  n: number
  tau: number
  mode: DelayMode
  P: number
  H: number
}

export const I91_DEFAULT: I91State = { n: 6, tau: 8, mode: 'pulse', P: 1200, H: 100 }

export interface I91Result {
  tEnd: number
  sd: number
  peakTime: number
  peakOut: number
  outAtTau: number
  fractionByTau: number
  /** Step mode only. */
  finalStock: number
  stockAtTau: number
  notes: string[]
}

export function i91(s: I91State): I91Result {
  const tEnd = 3 * s.tau
  const peakTime = erlangPeakTime(s.n, s.tau)
  const outAtTau = s.mode === 'pulse' ? erlangPulse(s.n, s.tau, s.P, s.tau) : s.H * erlangCdf(s.n, s.tau, s.tau)
  const stepAtTau = stepStockSeries(s.n, s.tau, s.H, tEnd, 600)
  const notes: string[] = []
  if (s.mode === 'pulse') {
    if (s.n === 1) notes.push('peak at t = 0 (no rise)')
  } else notes.push('no peak: monotone rise')
  return {
    tEnd,
    sd: s.tau / Math.sqrt(s.n),
    peakTime,
    peakOut: erlangPulse(s.n, s.tau, s.P, peakTime),
    outAtTau,
    fractionByTau: erlangCdf(s.n, s.tau, s.tau),
    finalStock: s.H * s.tau,
    stockAtTau: stepAtTau.B[200],
    notes,
  }
}

/* ───────────── f9-3 (step in purchases into an empty base) ───────────── */

/** Retirement rate after a purchase step of 1000 / year into an empty base (order n, mean 8). */
export const f93Retire = (n: number, t: number) => 1000 * erlangCdf(n, 8, t)
/** Installed base B(t) = 1000 ∫ survival. */
export function f93Base(n: number, t: number): number {
  const steps = Math.max(1, Math.ceil(t * 40))
  return stepStockSeries(n, 8, 1000, t, steps).B[steps]
}

/* ───────────── f9-4 (stock-management rule, immediate delivery) ───────────── */

export const f94Inventory = (t: number) => 600 - 150 * Math.exp(-t / 2)
export const f94Orders = (t: number) => 100 + 75 * Math.exp(-t / 2)

/* ───────────── f9-5 / i9-2 ───────────── */

export const F95 = { Sd: 400, s0: 100, s1: 120 }

/** Closed forms of f9-5 (runs A, B: AT = 2, 1 with D = 2, no supply-line term; run C: critical). */
export const runA = (t: number) => 400 - 46.19 * Math.exp(-0.25 * t) * Math.sin(0.433 * t)
export const runB = (t: number) => 400 - 30.24 * Math.exp(-0.25 * t) * Math.sin(0.6614 * t)
export const runC = (t: number) => 400 - 20 * t * Math.exp(-t / 2)

/** Exact closed forms with unrounded coefficients (used for parity against the RK4 integrator). */
export function oscillatory(AT: number, D: number, dShip: number, t: number): number {
  const zeta = 0.5 * Math.sqrt(AT / D)
  const w = Math.sqrt(1 / (AT * D)) * Math.sqrt(1 - zeta * zeta)
  const a = 1 / (2 * D)
  return 400 - (dShip / w) * Math.exp(-a * t) * Math.sin(w * t)
}

/** dS/dt of the closed forms. */
export function dRunA(t: number): number {
  const w = 0.433
  return -46.19 * Math.exp(-0.25 * t) * (w * Math.cos(w * t) - 0.25 * Math.sin(w * t))
}
export const dRunC = (t: number) => -20 * Math.exp(-t / 2) * (1 - t / 2)

/** Orders for run A (no supply-line term): O = 120 + (400 − S)/AT with AT = 2. */
export const ordersA = (t: number) => 120 + (400 - runA(t)) / 2
/** Orders for run C: O = 120 + (400 − S)/2 + (240 − W)/2 with W = 2 (dS/dt + 120). */
export function ordersC(t: number): number {
  const W = 2 * (dRunC(t) + 120)
  return 120 + (400 - runC(t)) / 2 + (240 - W) / 2
}

export interface I92State {
  AT: number
  D: number
  s1: number
  supply: boolean
  tEnd: number
}

export const I92_DEFAULT: I92State = { AT: 2, D: 2, s1: 120, supply: false, tEnd: 30 }
export const SD = 400
export const S0SHIP = 100

export interface I92Sim {
  t: number[]
  S: number[]
  W: number[]
  /** Orders after the floor at zero. */
  O: number[]
  /** Orders before the floor. */
  Oraw: number[]
}

/** RK4 at dt = 0.01 of dS/dt = W/D − s, dW/dt = O − W/D with O = max(0, s + (Sd − S)/AT + c (D s − W)/AT). */
export function simulate(s: I92State, dt = 0.01): I92Sim {
  const c = s.supply ? 1 : 0
  const ship = s.s1
  const orderRaw = (S: number, W: number) => ship + (SD - S) / s.AT + (c * (s.D * ship - W)) / s.AT
  const deriv = (S: number, W: number): [number, number] => [W / s.D - ship, Math.max(0, orderRaw(S, W)) - W / s.D]
  const n = Math.round(s.tEnd / dt)
  let S = SD
  let W = s.D * S0SHIP
  const out: I92Sim = { t: [], S: [], W: [], O: [], Oraw: [] }
  const push = (k: number) => {
    const raw = orderRaw(S, W)
    out.t.push(k * dt)
    out.S.push(S)
    out.W.push(W)
    out.Oraw.push(raw)
    out.O.push(Math.max(0, raw))
  }
  push(0)
  for (let k = 0; k < n; k++) {
    const [a1, b1] = deriv(S, W)
    const [a2, b2] = deriv(S + (dt / 2) * a1, W + (dt / 2) * b1)
    const [a3, b3] = deriv(S + (dt / 2) * a2, W + (dt / 2) * b2)
    const [a4, b4] = deriv(S + dt * a3, W + dt * b3)
    S += (dt / 6) * (a1 + 2 * a2 + 2 * a3 + a4)
    W += (dt / 6) * (b1 + 2 * b2 + 2 * b3 + b4)
    push(k + 1)
  }
  return out
}

export interface I92Result {
  sim: I92Sim
  zeta: number
  /** First extreme (minimum when s1 > s0, maximum when s1 < s0) and the opposite extreme after it. */
  first: { t: number; value: number; kind: 'min' | 'max' } | null
  second: { t: number; value: number; kind: 'min' | 'max' } | null
  overshoot: boolean
  period: number | null
  floor: boolean
  floorSpans: [number, number][]
  noDisturbance: boolean
  notes: string[]
}

export function i92(s: I92State): I92Result {
  const sim = simulate(s)
  const zeta = 0.5 * Math.sqrt(s.AT / s.D)
  const noDisturbance = s.s1 === S0SHIP
  const floor = sim.Oraw.some((v) => v < -1e-9)
  const spans: [number, number][] = []
  let start: number | null = null
  sim.Oraw.forEach((v, i) => {
    if (v < -1e-9 && start === null) start = sim.t[i]
    if (v >= -1e-9 && start !== null) {
      spans.push([start, sim.t[i]])
      start = null
    }
  })
  if (start !== null) spans.push([start, sim.t[sim.t.length - 1]])
  let first: I92Result['first'] = null
  let second: I92Result['second'] = null
  let overshoot = false
  if (!noDisturbance) {
    const down = s.s1 > S0SHIP
    let idx = 0
    sim.S.forEach((v, i) => {
      if (down ? v < sim.S[idx] : v > sim.S[idx]) idx = i
    })
    first = { t: sim.t[idx], value: sim.S[idx], kind: down ? 'min' : 'max' }
    let jdx = idx
    for (let i = idx; i < sim.S.length; i++) if (down ? sim.S[i] > sim.S[jdx] : sim.S[i] < sim.S[jdx]) jdx = i
    overshoot = down ? sim.S[jdx] > SD + 0.05 : sim.S[jdx] < SD - 0.05
    second = { t: sim.t[jdx], value: sim.S[jdx], kind: down ? 'max' : 'min' }
  }
  const oscillating = !s.supply && !floor && zeta < 1
  const w = Math.sqrt(1 / (s.AT * s.D)) * Math.sqrt(Math.max(0, 1 - zeta * zeta))
  const notes: string[] = []
  if (noDisturbance) notes.push('no disturbance: inventory stays at 400')
  if (floor) notes.push('order floor active: orders would be negative and are held at zero, so the linear formulas no longer apply')
  return { sim, zeta, first, second, overshoot, period: oscillating ? (2 * Math.PI) / w : null, floor, floorSpans: spans, noDisturbance, notes }
}
