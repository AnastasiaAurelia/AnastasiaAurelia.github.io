/**
 * UC10 chapter 10 — pure mathematics for diffusion and S-curves:
 * the exact Bass solution and its loop gains (f10-2, i10-1), the fraction willing to adopt (f10-4) and the
 * modified Bass model with a moving carrying capacity (Euler, f10-5, i10-2).
 */

/* ───────────── Bass model, exact solution ───────────── */

/** Adopter share x(t) = (1 − e^{−(a+q)t}) / (1 + (q/a) e^{−(a+q)t}) for x(0) = 0. */
export function bassShare(a: number, q: number, t: number): number {
  if (t <= 0) return 0
  const e = Math.exp(-(a + q) * t)
  return (1 - e) / (1 + (q / a) * e)
}

/** Time to reach the share s (0 ≤ s < 1): ln((a + q s) / ((1 − s) a)) / (a + q). */
export const bassTimeToShare = (a: number, q: number, s: number) => Math.log((a + q * s) / ((1 - s) * a)) / (a + q)

export interface BassPoint {
  t: number
  /** Adopters A = N x. */
  A: number
  AR: number
  AA: number
  AW: number
  /** Reinforcing gain q (1 − x) and balancing gain a + q x (per year). */
  GR: number
  GB: number
}

export function bassPoint(a: number, q: number, N: number, t: number): BassPoint {
  const x = bassShare(a, q, t)
  return { t, A: N * x, AR: (a + q * x) * (1 - x) * N, AA: a * (1 - x) * N, AW: q * x * (1 - x) * N, GR: q * (1 - x), GB: a + q * x }
}

export interface I101State {
  a: number
  q: number
  N: number
}
export const I101_DEFAULT: I101State = { a: 0.02, q: 0.5, N: 100 }

export interface I101Result {
  ratio: number
  /** Time to 99 percent of N and the end of the time axis (years). */
  t99: number
  tMax: number
  /** Interior peak of the adoption rate; null when q ≤ a. */
  peak: { t: number; x: number; A: number; AR: number } | null
  t50: number
  t90: number
  /** Time when word of mouth overtakes advertising, t(a/q); null when q ≤ a. */
  tCross: number | null
}

export function i101({ a, q, N }: I101State): I101Result {
  const t99 = bassTimeToShare(a, q, 0.99)
  const tMax = Math.ceil(Math.max(10, 1.15 * t99) - 1e-9)
  const interior = q > a
  const xs = (q - a) / (2 * q)
  return {
    ratio: q / a,
    t99,
    tMax,
    peak: interior ? { t: Math.log(q / a) / (a + q), x: xs, A: N * xs, AR: ((a + q) * (a + q) * N) / (4 * q) } : null,
    t50: bassTimeToShare(a, q, 0.5),
    t90: bassTimeToShare(a, q, 0.9),
    tCross: interior ? bassTimeToShare(a, q, a / q) : null,
  }
}

/* ───────────── fraction willing to adopt ───────────── */

/** Unclipped linear fraction (Pref − price) / Pref. */
export const fwaLinear = (price: number, pref: number) => (pref - price) / pref

/** FWA = max(0, min(1, (Pref − price) / Pref)). */
export const fwa = (price: number, pref: number) => Math.max(0, Math.min(1, fwaLinear(price, pref)))

/* ───────────── modified Bass model (Euler) ───────────── */

export const MB_DT = 0.0625

export interface MbParams {
  Pend: number
  /** Ramp length in years. */
  L: number
  Pref: number
  q: number
  a: number
  g: number
  /** Simulated horizon in years. */
  T: number
}
export const MB_BASE: MbParams = { Pend: 240, L: 20, Pref: 2500, q: 0.5, a: 0.02, g: 0.016, T: 40 }

export const mbPrice = (p: MbParams, t: number) => Math.max(p.Pend, 2400 - ((2400 - p.Pend) / p.L) * t)

export interface MbRun {
  dt: number
  t: number[]
  price: number[]
  N: number[]
  M: number[]
  A: number[]
  P: number[]
  AR: number[]
  /** True when M < A at some step (the willing population fell below the adopters). */
  overAdopted: boolean
  /** Index of the peak of AR (first maximum). */
  peakIndex: number
  peak: { t: number; AR: number }
  maxP: { t: number; P: number }
  /** max |P + A + (N − M) − N| over the run. */
  balanceError: number
}

export function simulateMb(p: MbParams): MbRun {
  const n = Math.round(p.T / MB_DT)
  const t: number[] = []
  const price: number[] = []
  const Ns: number[] = []
  const M: number[] = []
  const As: number[] = []
  const P: number[] = []
  const AR: number[] = []
  let N = 71
  let A = 0
  let over = false
  let balance = 0
  let peakIndex = 0
  let pMaxIndex = 0
  for (let k = 0; k <= n; k++) {
    const tt = k * MB_DT
    const pr = mbPrice(p, tt)
    const m = fwa(pr, p.Pref) * N
    if (m < A - 1e-12) over = true
    const pa = Math.max(0, m - A)
    const ar = p.a * pa + (p.q * pa * A) / N
    t.push(tt)
    price.push(pr)
    Ns.push(N)
    M.push(m)
    As.push(A)
    P.push(pa)
    AR.push(ar)
    balance = Math.max(balance, Math.abs(pa + A + (N - m) - N))
    if (ar > AR[peakIndex]) peakIndex = k
    if (pa > P[pMaxIndex]) pMaxIndex = k
    A += MB_DT * ar
    N += MB_DT * p.g * N
  }
  return { dt: MB_DT, t, price, N: Ns, M, A: As, P, AR, overAdopted: over, peakIndex, peak: { t: t[peakIndex], AR: AR[peakIndex] }, maxP: { t: t[pMaxIndex], P: P[pMaxIndex] }, balanceError: balance }
}

/** Value of a series at an exact year (the run is on a 1/16-year grid). */
export const mbAt = (run: MbRun, series: number[], year: number) => series[Math.round(year / run.dt)]

export interface I102Result {
  run: MbRun
  /** Peak is the last time step (the maximum may lie beyond the horizon). */
  peakAtEnd: boolean
  /** AR stays at zero for the whole run. */
  noAdoption: boolean
  startsAtZero: boolean
}

export function i102(p: MbParams): I102Result {
  const run = simulateMb(p)
  return {
    run,
    peakAtEnd: run.peakIndex === run.t.length - 1 && run.peak.AR > 1e-12,
    noAdoption: run.peak.AR <= 1e-12,
    startsAtZero: p.Pref <= 2400,
  }
}
export const I102_DEFAULT: MbParams = { ...MB_BASE }
