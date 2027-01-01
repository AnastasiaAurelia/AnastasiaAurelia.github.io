/** Pure maths for UC29 chapter 9 (second-order RLC circuits). SI units inside; callers convert for display. */

export type Topology = 'series' | 'parallel'
export type Damping = 'lossless' | 'underdamped' | 'critical' | 'overdamped'

export interface Rlc {
  topology: Topology
  R: number // Ω
  L: number // H
  C: number // F
  /** Series: voltage step V_I (V). Parallel: current step I_S (A). */
  input: number
  v0: number // V
  /** Series: loop current; parallel: inductor current (A). */
  i0: number
}

export interface Solution {
  alpha: number
  w0: number
  wd: number | null
  zeta: number
  Q: number | null
  damping: Damping
  vInf: number
  v0: number
  dv0: number
  K1: number
  K2: number
  /** Overdamped roots s1 (slow), s2; underdamped: −α ± jωd stored as re/im. */
  roots: { re: number; im: number }[]
  /** Capacitor voltage and its derivative at time t. */
  v: (t: number) => number
  dv: (t: number) => number
  /** Loop current (series) or inductor current (parallel), in A. */
  i: (t: number) => number
  atRest: boolean
}

const CRIT_TOL = 1e-6

export function solve(p: Rlc): Solution {
  const w0 = 1 / Math.sqrt(p.L * p.C)
  const alpha = p.topology === 'series' ? p.R / (2 * p.L) : 1 / (2 * p.R * p.C)
  const zeta = alpha / w0
  const vInf = p.topology === 'series' ? p.input : 0
  const dv0 = p.topology === 'series' ? p.i0 / p.C : (p.input - p.v0 / p.R - p.i0) / p.C
  const K1 = p.v0 - vInf
  const damping: Damping = alpha === 0 ? 'lossless' : Math.abs(zeta - 1) < CRIT_TOL ? 'critical' : zeta < 1 ? 'underdamped' : 'overdamped'
  let K2 = 0
  let wd: number | null = null
  let vH: (t: number) => number
  let dvH: (t: number) => number
  let roots: { re: number; im: number }[]
  if (damping === 'lossless' || damping === 'underdamped') {
    wd = Math.sqrt(w0 * w0 - alpha * alpha)
    K2 = (dv0 + alpha * K1) / wd
    const w = wd
    vH = (t) => Math.exp(-alpha * t) * (K1 * Math.cos(w * t) + K2 * Math.sin(w * t))
    dvH = (t) => Math.exp(-alpha * t) * ((-alpha * K1 + w * K2) * Math.cos(w * t) + (-alpha * K2 - w * K1) * Math.sin(w * t))
    roots = [{ re: -alpha, im: wd }, { re: -alpha, im: -wd }]
  } else if (damping === 'critical') {
    const B1 = K1
    const B2 = dv0 + alpha * K1
    K2 = B2
    vH = (t) => (B1 + B2 * t) * Math.exp(-alpha * t)
    dvH = (t) => (B2 - alpha * (B1 + B2 * t)) * Math.exp(-alpha * t)
    roots = [{ re: -alpha, im: 0 }, { re: -alpha, im: 0 }]
  } else {
    const d = Math.sqrt(alpha * alpha - w0 * w0)
    const s1 = -alpha + d
    const s2 = -alpha - d
    const A1 = (dv0 - s2 * K1) / (s1 - s2)
    const A2 = K1 - A1
    K2 = A1
    vH = (t) => A1 * Math.exp(s1 * t) + A2 * Math.exp(s2 * t)
    dvH = (t) => A1 * s1 * Math.exp(s1 * t) + A2 * s2 * Math.exp(s2 * t)
    roots = [{ re: s1, im: 0 }, { re: s2, im: 0 }]
  }
  const v = (t: number) => vInf + vH(t)
  const dv = (t: number) => dvH(t)
  const i =
    p.topology === 'series' ? (t: number) => p.C * dv(t) : (t: number) => p.input - v(t) / p.R - p.C * dv(t)
  return {
    alpha,
    w0,
    wd: damping === 'underdamped' || damping === 'lossless' ? wd : null,
    zeta,
    Q: alpha === 0 ? null : w0 / (2 * alpha),
    damping,
    vInf,
    v0: p.v0,
    dv0,
    K1,
    K2,
    roots,
    v,
    dv,
    i,
    atRest: Math.abs(K1) < 1e-12 && Math.abs(dv0) < 1e-9,
  }
}

/** Plot window in seconds: [0, 8/α] clipped to [0.5, 20] ms; 5 ms for a lossless circuit. */
export function window(s: Solution): number {
  if (s.alpha === 0) return 5e-3
  return Math.min(20e-3, Math.max(0.5e-3, 8 / s.alpha))
}

/** Peak-envelope amplitude |K| = √(K1² + K2²) for an underdamped response (K2 as defined by the solution). */
export const envelopeAmp = (s: Solution): number => Math.hypot(s.K1, s.K2)

/** Overshoot e^{−απ/ω_d}: relative to the final value for a zero-state step. null unless underdamped/lossless. */
export function overshoot(s: Solution): number | null {
  return s.wd === null ? null : Math.exp((-s.alpha * Math.PI) / s.wd)
}

/** First time (t > 0) at which dv/dt changes sign, found on a grid then bisected. null if none before tMax. */
export function firstExtreme(s: Solution, tMax: number, n = 6000): { t: number; v: number } | null {
  let prev = s.dv(tMax / n)
  if (prev === 0) prev = s.dv((tMax / n) * 1.0001)
  for (let k = 2; k <= n; k++) {
    const t = (tMax * k) / n
    const cur = s.dv(t)
    if (prev !== 0 && cur !== 0 && Math.sign(cur) !== Math.sign(prev)) {
      let a = (tMax * (k - 1)) / n
      let b = t
      for (let it = 0; it < 60; it++) {
        const m = (a + b) / 2
        if (Math.sign(s.dv(m)) === Math.sign(prev)) a = m
        else b = m
      }
      const te = (a + b) / 2
      return { t: te, v: s.v(te) }
    }
    if (cur !== 0) prev = cur
  }
  return null
}

/** All extrema (sign changes of dv/dt for t > 0) in (0, tMax], in order, up to `max` of them. */
export function extremes(s: Solution, tMax: number, max = 6, n = 6000): { t: number; v: number }[] {
  const out: { t: number; v: number }[] = []
  let prev = s.dv(tMax / n)
  let tPrev = tMax / n
  for (let k = 2; k <= n && out.length < max; k++) {
    const t = (tMax * k) / n
    const cur = s.dv(t)
    if (prev !== 0 && cur !== 0 && Math.sign(cur) !== Math.sign(prev)) {
      let a = tPrev
      let b = t
      for (let it = 0; it < 60; it++) {
        const m = (a + b) / 2
        if (Math.sign(s.dv(m)) === Math.sign(prev)) a = m
        else b = m
      }
      const te = (a + b) / 2
      out.push({ t: te, v: s.v(te) })
    }
    if (cur !== 0) {
      prev = cur
      tPrev = t
    }
  }
  return out
}

export type Settling = { kind: 'time'; t: number } | { kind: 'never' } | { kind: 'rest' } | { kind: 'already' }

/**
 * 2% settling time: the last instant at which |v − v(∞)| exceeds 0.02|K1| (0.02 V when K1 = 0). Searched over
 * a horizon taken from the decay envelope, independent of the plot window.
 */
export function settling(s: Solution): Settling {
  if (s.atRest) return { kind: 'rest' }
  if (s.damping === 'lossless') return { kind: 'never' }
  const tol = Math.abs(s.K1) > 1e-12 ? 0.02 * Math.abs(s.K1) : 0.02
  const rate = s.damping === 'overdamped' ? -s.roots[0].re : s.alpha
  // Horizon: where the slowest-decaying term is surely below tol (e^{−8} margin also covers the t·e^{−αt} factor).
  const M = Math.abs(s.K1) + Math.abs(s.K2) + Math.abs(s.dv0) / rate
  const H = Math.min(60 / rate, (Math.log(Math.max(M / tol, 1)) + 8) / rate)
  const per = s.wd ? (2 * Math.PI) / s.wd : H
  const n = Math.min(120_000, Math.max(4000, Math.ceil((H / per) * 48)))
  let last = -1
  for (let k = 0; k <= n; k++) {
    const t = (H * k) / n
    if (Math.abs(s.v(t) - s.vInf) > tol) last = k
  }
  if (last < 0) return { kind: 'already' }
  if (last === n) return { kind: 'never' }
  let a = (H * last) / n
  let b = (H * (last + 1)) / n
  for (let it = 0; it < 60; it++) {
    const m = (a + b) / 2
    if (Math.abs(s.v(m) - s.vInf) > tol) a = m
    else b = m
  }
  return { kind: 'time', t: (a + b) / 2 }
}

/** Critical resistance: 2√(L/C) series, ½√(L/C) parallel. */
export const criticalR = (topology: Topology, L: number, C: number): number => (topology === 'series' ? 2 : 0.5) * Math.sqrt(L / C)

/* ───────────── f9-1 : root locus ───────────── */

/** Roots of s² + (R/L)s + 1/LC for the running circuit (L = 10 mH, C = 1 μF). */
export function rlcRoots(R: number, L = 0.01, C = 1e-6): { re: number; im: number }[] {
  const a = R / (2 * L)
  const w0sq = 1 / (L * C)
  const disc = a * a - w0sq
  if (disc < 0) return [{ re: -a, im: Math.sqrt(-disc) }, { re: -a, im: -Math.sqrt(-disc) }]
  const d = Math.sqrt(disc)
  return [{ re: -a + d, im: 0 }, { re: -a - d, im: 0 }]
}

/* ───────────── f9-2 / f9-3 / f9-4 : running circuit responses ───────────── */

const RUN = { L: 0.01, C: 1e-6 }
export const runSolution = (R: number, o: { input?: number; v0?: number; i0?: number } = {}): Solution =>
  solve({ topology: 'series', R, L: RUN.L, C: RUN.C, input: o.input ?? 5, v0: o.v0 ?? 0, i0: o.i0 ?? 0 })

export const F92 = { alpha: 1000, wd: Math.sqrt(1e8 - 1e6), amp: 5 / Math.sqrt(1 - 0.01), phase: Math.atan(0.1 / Math.sqrt(1 - 0.01)) }
/** v(t) of the 20 Ω circuit (t in s). */
export const f92V = (t: number): number => 5 - F92.amp * Math.exp(-1000 * t) * Math.cos(F92.wd * t - F92.phase)
export const f92Env = (t: number, sign: 1 | -1): number => 5 + sign * F92.amp * Math.exp(-1000 * t)
/** i(t) = (V_I/(L ω_d)) e^{−αt} sin ω_d t in mA. */
export const f92Imag = (t: number): number => ((5 / (0.01 * F92.wd)) * 1000) * Math.exp(-1000 * t) * Math.sin(F92.wd * t)
/** k-th extremum time k π/ω_d and value. */
export const f92Extremum = (k: number): { t: number; v: number } => {
  const t = (k * Math.PI) / F92.wd
  return { t, v: f92V(t) }
}

export const f93V = {
  r0: (t: number): number => 5 * (1 - Math.cos(1e4 * t)),
  r20: f92V,
  r200: (t: number): number => 5 - 5 * (1 + 1e4 * t) * Math.exp(-1e4 * t),
  r1000: (t: number): number => runSolution(1000).v(t),
}

/** Worked example 9.7 (f9-4): v(0) = 2 V, i(0) = −20 mA, R = 20 Ω. */
export const f94Sol = runSolution(20, { v0: 2, i0: -0.02 })
/** Exact curve (the chapter prints the coefficients rounded: 3 cos + 2.312 sin). */
export const f94V = (t: number): number => f94Sol.v(t)
export const f94Rounded = (t: number): number => 5 - Math.exp(-1000 * t) * (3 * Math.cos(9949.9 * t) + 2.312 * Math.sin(9949.9 * t))
export const f94Tangent = (t: number): number => 2 - 2e4 * t

/* ───────────── f9-5 : resonance curves ───────────── */

/** H(ω) = R/√(R² + (ωL − 1/ωC)²), L = 10 mH, C = 1 μF. */
export function resonanceH(R: number, w: number, L = 0.01, C = 1e-6): number {
  const x = w * L - 1 / (w * C)
  return R / Math.hypot(R, x)
}
/** Half-power frequencies ω₀ ∓ α... exactly: ±α + √(α² + ω₀²). */
export function halfPower(R: number, L = 0.01, C = 1e-6): [number, number] {
  const a = R / (2 * L)
  const w0 = 1 / Math.sqrt(L * C)
  const d = Math.sqrt(a * a + w0 * w0)
  return [d - a, d + a]
}
