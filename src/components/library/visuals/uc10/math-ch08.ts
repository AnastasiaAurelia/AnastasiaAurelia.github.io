/**
 * UC10 chapter 8 — pure mathematics for goal-seeking (first-order balancing) loops:
 * f8-2 (exponential approach), f8-3 / i8-1 / f8-5 (defect-elimination model, exact and Euler),
 * f8-4 / i8-2 (the blackout room).
 */

/* ───────────── f8-2 ───────────── */

export const gapFraction = (x: number) => Math.exp(-x)
export const risingState = (x: number) => 100 - 80 * Math.exp(-x)
export const fallingState = (x: number) => 80 * Math.exp(-x)
export const LN2 = Math.LN2

/* ───────────── defect model (f8-3, i8-1, f8-5) ───────────── */

export interface DefectParams {
  D0: number
  Dmin: number
  I: number
  tau: number
}

export const DEFECT_BASE: DefectParams = { D0: 1500, Dmin: 0, I: 250, tau: 0.75 }

export const dstar = (p: Pick<DefectParams, 'Dmin' | 'I' | 'tau'>) => p.Dmin + p.I * p.tau

/** Exact solution D(t) = D* + (D0 − D*) exp(−t/tau). */
export function exactDefect(p: DefectParams, t: number): number {
  const ds = dstar(p)
  return ds + (p.D0 - ds) * Math.exp(-t / p.tau)
}

/** f8-3 form: D(t) = I tau + (1500 − I tau) exp(−t/tau) (Dmin = 0, D0 = 1500). */
export const defectCurve = (tau: number, t: number) => exactDefect({ D0: 1500, Dmin: 0, I: 250, tau }, t)

export interface EulerRun {
  t: number[]
  D: number[]
  /** Step k at which |D| first exceeded 1e6 (that point is not stored), or null. */
  divergedAt: number | null
  /** Time of the first step with a negative defect rate, or null. */
  firstNegative: number | null
}

export const DIVERGE_LIMIT = 1e6

/** Euler: D_{k+1} = D_k + dt (I − (D_k − Dmin)/tau) for k = 0 … floor(H/dt); points at t = k dt. */
export function eulerDefect(p: DefectParams, dt: number, H: number): EulerRun {
  const n = Math.floor(H / dt + 1e-9)
  const t = [0]
  const D = [p.D0]
  let divergedAt: number | null = null
  let firstNegative: number | null = p.D0 < 0 ? 0 : null
  for (let k = 0; k < n; k++) {
    const next = D[k] + dt * (p.I - (D[k] - p.Dmin) / p.tau)
    if (!Number.isFinite(next) || Math.abs(next) > DIVERGE_LIMIT) {
      divergedAt = k + 1
      break
    }
    t.push((k + 1) * dt)
    D.push(next)
    if (firstNegative === null && next < 0) firstNegative = (k + 1) * dt
  }
  return { t, D, divergedAt, firstNegative }
}

export type StepStatus = 'monotone' | 'one-step' | 'damped' | 'sustained' | 'unstable'

export function stepStatus(x: number): { kind: StepStatus; text: string } {
  const eps = 1e-9
  if (Math.abs(x - 1) < eps) return { kind: 'one-step', text: 'reaches equilibrium in one step' }
  if (Math.abs(x - 2) < eps) return { kind: 'sustained', text: 'sustained oscillation (numerical artefact)' }
  if (x < 1) return { kind: 'monotone', text: 'monotone' }
  if (x < 2) return { kind: 'damped', text: 'overshoots, damped oscillation (numerical artefact)' }
  return { kind: 'unstable', text: 'unstable: diverges (numerical artefact)' }
}

export const DT_OPTIONS = [0.015625, 0.03125, 0.0625, 0.125, 0.25, 0.5, 0.75, 1, 1.5, 2]

export interface I81State extends DefectParams {
  dt: number
  H: number
  euler: boolean
  flows: boolean
}

export const I81_DEFAULT: I81State = { ...DEFECT_BASE, dt: 0.125, H: 5, euler: true, flows: false }

export interface I81Result {
  Dstar: number
  halfLife: number
  halfLifeMonths: number
  t95: number
  exact1: number
  euler: EulerRun
  /** Euler value at the stored step nearest t = 1 (null when the run stopped before it). */
  euler1: { t: number; D: number } | null
  x: number
  factor: number
  status: ReturnType<typeof stepStatus>
  notes: string[]
  yRange: [number, number]
}

export function i81(s: I81State): I81Result {
  const Dstar = dstar(s)
  const euler = eulerDefect(s, s.dt, s.H)
  const x = s.dt / s.tau
  let euler1: I81Result['euler1'] = null
  if (euler.t.length) {
    const want = Math.min(Math.round(1 / s.dt), Math.floor(s.H / s.dt + 1e-9))
    if (want < euler.t.length) euler1 = { t: euler.t[want], D: euler.D[want] }
  }
  const notes: string[] = []
  if (Math.abs(s.D0 - Dstar) < 1e-9) notes.push('starts in equilibrium')
  else if (s.D0 < Dstar) notes.push('defects rise to equilibrium (introduction exceeds elimination)')
  if (s.I === 0 && s.Dmin === 0) notes.push('floor is the theoretical minimum')
  if (s.euler && euler.firstNegative !== null) notes.push(`Euler gives a negative defect rate at t = ${euler.firstNegative.toFixed(3)} years, which is impossible`)
  if (s.euler && euler.divergedAt !== null) notes.push(`Euler diverged at step ${euler.divergedAt}; reduce dt below 2 tau = ${(2 * s.tau).toFixed(2)} years`)
  const vals = [0, s.D0, Dstar, s.Dmin, exactDefect(s, s.H)]
  if (s.euler) vals.push(...euler.D)
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const pad = (hi - lo || 1) * 0.1
  return {
    Dstar,
    halfLife: s.tau * LN2,
    halfLifeMonths: s.tau * LN2 * 12,
    t95: 3 * s.tau,
    exact1: exactDefect(s, 1),
    euler,
    euler1,
    x,
    factor: 1 - x,
    status: stepStatus(x),
    notes,
    yRange: [lo - (lo < 0 ? pad : 0), hi + pad],
  }
}

/* ───────────── blackout room (f8-4, i8-2) ───────────── */

export const summerRoom = (t: number) => 90 - 20 * Math.pow(0.5, t / 10)
export const winterRoom = (t: number) => 30 + 40 * Math.pow(0.5, t / 10)
/** Winter room with internal heat q = 0.2 °F/h, tau = 10 / ln 2. */
export const winterWithHeat = (t: number) => 32.885 + 37.115 * Math.exp(-t / 14.427)

export interface I82State {
  Tout: number
  T0: number
  h: number
  q: number
  Ttarget: number
}

export const I82_DEFAULT: I82State = { Tout: 90, T0: 70, h: 10, q: 0, Ttarget: 85 }
export const I82_SUMMER: I82State = { Tout: 90, T0: 70, h: 10, q: 0, Ttarget: 85 }
export const I82_WINTER: I82State = { Tout: 30, T0: 70, h: 10, q: 0, Ttarget: 50 }

export interface I82Result {
  tau: number
  Teq: number
  rate: number
  /** Hours to the target, or null with `note` explaining why not. */
  time: number | null
  halfLives: number | null
  note: string | null
  T1: number
  T2: number
  yRange: [number, number]
}

export function i82(s: I82State): I82Result {
  const tau = s.h / Math.LN2
  const Teq = s.Tout + s.q * tau
  const gap0 = s.T0 - Teq
  const gapT = s.Ttarget - Teq
  const roomAt = (t: number) => Teq + gap0 * Math.exp(-t / tau)
  let time: number | null = null
  let note: string | null = null
  if (gap0 === 0) note = 'the room is already at equilibrium; it will not change'
  else if (s.Ttarget === s.T0) {
    time = 0
    note = '0 hours (already there)'
  } else if (gapT === 0) note = 'the equilibrium is approached but never reached exactly'
  else if (gap0 * gapT < 0 || Math.abs(gapT) > Math.abs(gap0)) note = `the room never reaches this temperature (equilibrium is ${Teq.toFixed(2)})`
  else time = tau * Math.log(gap0 / gapT)
  const vals = [s.T0, Teq, s.Ttarget]
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const pad = (hi - lo || 10) * 0.1
  return { tau, Teq, rate: (Teq - s.T0) / tau, time, halfLives: time === null ? null : time / s.h, note, T1: roomAt(s.h), T2: roomAt(2 * s.h), yRange: [lo - pad, hi + pad] }
}

/* ───────────── f8-5 ───────────── */

export const F85_RUNS = [0.0625, 0.125, 0.5, 1]

/** Euler on the base defect model: D_{k+1} = 187.5 + (1 − dt/0.75)(D_k − 187.5). */
export function f85Run(dt: number, H = 5): { t: number; D: number }[] {
  const e = eulerDefect(DEFECT_BASE, dt, H)
  return e.t.map((t, i) => ({ t, D: e.D[i] }))
}
