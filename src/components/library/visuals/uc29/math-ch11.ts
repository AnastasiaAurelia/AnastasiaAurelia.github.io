/** Pure maths for UC29 chapter 11 (operational amplifiers). V, Ω, s unless noted. */

export const clip = (v: number, lim: number): number => Math.max(-lim, Math.min(lim, v))

/* ───────── f11-2 / f11-3 / i11-1 : feedback amplifiers ───────── */

export const betaOf = (R1: number, R2: number): number => R1 / (R1 + R2)

/** Non-inverting closed-loop gain G = A/(1 + Aβ). */
export const ncGain = (A: number, beta: number): number => A / (1 + A * beta)

/** Inverting closed-loop gain −(R2/R1)/(1 + (1 + R2/R1)/A). */
export const invGain = (A: number, R1: number, R2: number): number => -(R2 / R1) / (1 + (1 + R2 / R1) / A)

/** Open-loop transfer v_O = clip(A·v, ±V_S). */
export const openLoop = (A: number, v: number, VS: number): number => clip(A * v, VS)

export const F112 = { As: [0.5e6, 1e6, 2e6], VS: 12, beta: 0.1 } as const

export type Config = 'noninverting' | 'inverting'

export interface Amp {
  config: Config
  vin: number
  R1: number
  R2: number
  A: number
  VS: number
}

export const AMP_DEFAULT: Amp = { config: 'noninverting', vin: 0.5, R1: 1000, R2: 9000, A: 1e6, VS: 12 }

export interface AmpResult {
  beta: number
  ideal: number
  exact: number
  vo: number
  saturated: boolean
  vd: number
  errPpm: number
  loop: number
  small: boolean
}

export function amp(p: Amp): AmpResult {
  const beta = betaOf(p.R1, p.R2)
  const ideal = p.config === 'noninverting' ? 1 + p.R2 / p.R1 : -p.R2 / p.R1
  const exact = p.config === 'noninverting' ? ncGain(p.A, beta) : invGain(p.A, p.R1, p.R2)
  const raw = exact * p.vin
  const saturated = Math.abs(raw) > p.VS
  const vo = saturated ? Math.sign(raw) * p.VS : raw
  let vd: number
  if (!saturated) vd = vo / p.A
  else if (p.config === 'noninverting') vd = p.vin - beta * vo
  else vd = -((p.R2 * p.vin + p.R1 * vo) / (p.R1 + p.R2))
  return { beta, ideal, exact, vo, saturated, vd, errPpm: ((exact - ideal) / ideal) * 1e6, loop: p.A * beta, small: p.A < 10 }
}

/** Gain error in ppm as a function of A (always ≤ 0). */
export function gainErrPpm(config: Config, A: number, R1: number, R2: number): number {
  const ideal = config === 'noninverting' ? 1 + R2 / R1 : -R2 / R1
  const exact = config === 'noninverting' ? ncGain(A, betaOf(R1, R2)) : invGain(A, R1, R2)
  return ((exact - ideal) / ideal) * 1e6
}

/** "1.00e5" style, three significant figures. */
export function expText(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '—'
  return v.toExponential(digits).replace('e+', 'e').replace('-', '−')
}

/* ───────── f11-5 / i11-2 : integrator and differentiator ───────── */

export type Wave = 'square' | 'triangle' | 'sine'
export type Circuit = 'integrator' | 'differentiator'

/** Zero-mean waveform of unit amplitude at phase φ (cycles): starts at 0 rising (sine, triangle) or +1 (square). */
export function waveUnit(w: Wave, cycles: number): number {
  const ph = cycles - Math.floor(cycles)
  if (w === 'square') return ph < 0.5 ? 1 : -1
  if (w === 'sine') return Math.sin(2 * Math.PI * ph)
  return (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * ph))
}

/** d/dt of the unit waveform in units of 1/period (the slope per cycle); square handled separately. */
export function waveSlope(w: Wave, cycles: number): number {
  const ph = cycles - Math.floor(cycles)
  if (w === 'sine') return 2 * Math.PI * Math.cos(2 * Math.PI * ph)
  if (w === 'triangle') return ph < 0.25 || ph >= 0.75 ? 4 : -4
  return 0
}

/** f11-5 waveforms (R = 10 kΩ, C = 10 nF, 1 ms period, 1 V amplitude square). Time in ms. */
export const F115 = { RC_ms: 0.1, period: 1, amp: 1, pulse: 0.02 } as const
export const f115Input = (t: number): number => waveUnit('square', t / F115.period)
/** Integrator: triangle falling at −10 V/ms during +1 V half periods, v(0) = 0. */
export function f115Integrator(t: number): number {
  const ph = (((t / F115.period) % 1) + 1) % 1
  const slope = F115.amp / F115.RC_ms // 10 V/ms
  return ph < 0.5 ? -slope * ph * F115.period : -slope * (1 - ph) * F115.period
}
/** Differentiator pulses (area RC·ΔV = 0.2 V·ms) of width 20 µs starting at each edge. */
export function f115Differentiator(t: number): number {
  const h = (F115.RC_ms * 2) / F115.pulse // 10 V
  const ph = (((t / F115.period) % 1) + 1) % 1
  if (ph >= 0 && ph < F115.pulse / F115.period) return -h
  if (ph >= 0.5 && ph < 0.5 + F115.pulse / F115.period) return h
  return 0
}

export interface SimParams {
  circuit: Circuit
  wave: Wave
  Vin: number // V
  f: number // Hz
  R: number // Ω
  C: number // F
  Vos: number // V
  shunt: boolean
  Rp: number // Ω
  VS: number
}

export const SIM_DEFAULT = { circuit: 'integrator' as Circuit, wave: 'square' as Wave, Vin: 1, f: 1000, R: 10, C: 10, Vos: 0, shunt: false, Rp: 1000 } // R kΩ, C nF, Vos mV, Rp kΩ

export const STEPS_PER_PERIOD = 2000
export const PERIODS = 5

export interface SimResult {
  t: number[] // s
  vin: number[]
  vo: number[]
  /** Ideal differentiator output before the chart limit (equal to vo for the integrator). */
  ideal: number[]
  tRail: number | null
  pp: number
  peakIdeal: number
  idealisedSpikes: boolean
}

/** Input at time t (s). */
export function inputAt(p: SimParams, t: number): number {
  return p.Vin * waveUnit(p.wave, t * p.f)
}

/** Simulate 5 periods with midpoint forcing (exact for piecewise-constant/linear inputs). */
export function simulate(p: SimParams): SimResult {
  const T = 1 / p.f
  const n = STEPS_PER_PERIOD * PERIODS
  const dt = T / STEPS_PER_PERIOD
  const t: number[] = new Array(n + 1)
  const vin: number[] = new Array(n + 1)
  const vo: number[] = new Array(n + 1)
  const ideal: number[] = new Array(n + 1)
  const rc = p.R * p.C
  let tRail: number | null = null
  let peakIdeal = 0
  if (p.circuit === 'integrator') {
    let y = p.Vos
    const a = p.shunt ? Math.exp(-dt / (p.Rp * p.C)) : 1
    for (let k = 0; k <= n; k++) {
      t[k] = k * dt
      vin[k] = inputAt(p, t[k])
      vo[k] = y
      ideal[k] = y
      peakIdeal = Math.max(peakIdeal, Math.abs(y))
      if (k === n) break
      const mid = inputAt(p, (k + 0.5) * dt)
      let next: number
      if (p.shunt) {
        const vInf = -(p.Rp / p.R) * mid + (1 + p.Rp / p.R) * p.Vos
        next = a * y + (1 - a) * vInf
      } else next = y + (dt * (-mid + p.Vos)) / rc
      if (Math.abs(next) >= p.VS && tRail === null) tRail = (k + 1) * dt
      y = Math.max(-p.VS, Math.min(p.VS, next))
    }
  } else {
    const spikeW = T / 200
    for (let k = 0; k <= n; k++) {
      t[k] = k * dt
      vin[k] = inputAt(p, t[k])
      let v: number
      if (p.wave === 'square') {
        // Integer phase (samples into the period) keeps the edges exact: a pulse of 1/200 period starts at each edge.
        const s = k % STEPS_PER_PERIOD
        const w = STEPS_PER_PERIOD / 200
        const h = (rc * 2 * p.Vin) / spikeW
        v = s < w ? -h : s >= STEPS_PER_PERIOD / 2 && s < STEPS_PER_PERIOD / 2 + w ? h : 0
      } else {
        v = -rc * p.Vin * p.f * waveSlope(p.wave, t[k] * p.f)
      }
      ideal[k] = v
      peakIdeal = Math.max(peakIdeal, Math.abs(v))
      vo[k] = Math.max(-p.VS, Math.min(p.VS, v))
    }
  }
  // peak-to-peak over the last period
  let lo = Infinity
  let hi = -Infinity
  for (let k = n - STEPS_PER_PERIOD; k <= n; k++) {
    lo = Math.min(lo, vo[k])
    hi = Math.max(hi, vo[k])
  }
  return { t, vin, vo, ideal, tRail, pp: hi - lo, peakIdeal, idealisedSpikes: p.circuit === 'differentiator' && p.wave === 'square' }
}

/** Slope of the integrator output during the +V_in half period (V/s) for the square wave. */
export const integratorSlope = (Vin: number, R: number, C: number, Vos: number): number => (-Vin + Vos) / (R * C)

/** Sine amplitude gain: 1/(ωRC) for the integrator, ωRC for the differentiator. */
export const sineGain = (circuit: Circuit, f: number, R: number, C: number): number => {
  const x = 2 * Math.PI * f * R * C
  return circuit === 'integrator' ? 1 / x : x
}
