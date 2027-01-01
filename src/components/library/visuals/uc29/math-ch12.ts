/** Pure maths for UC29 chapter 12 (positive feedback and mixed-signal systems). */

/* ───────── f12-1 : dynamic op-amp model, 1/T = (1 + A(γ⁻ − γ⁺))/RC ───────── */

export const F121 = { A: 1e5, RC: 0.01, gm: 0.5, K: 1e-3, rail: 12 } as const

/** Inverse time constant 1/T (s⁻¹). Positive: decays; negative: grows; zero: neutral. */
export const invT = (A: number, RC: number, gMinus: number, gPlus: number): number => (1 + A * (gMinus - gPlus)) / RC

/** v_O(t) = K e^{−t/T}, with K in mV and t in μs here to match the figure (output in mV). */
export const f121Curve = (gPlus: number, tUs: number): number => 1e3 * F121.K * Math.exp(-invT(F121.A, F121.RC, F121.gm, gPlus) * tUs * 1e-6)

/** Exactly neutral: 1 + A(γ⁻ − γ⁺) = 0 ⇒ γ⁺ = γ⁻ + 1/A (the visual spec's "0.5 − 10⁻⁵" has the sign the wrong way round; see chapter 12.2). */
export const NEUTRAL_GAMMA = 0.5 + 1e-5

/** Time (μs) when K e^{t/|T|} reaches the rail (unstable case). */
export const f121RailTime = (gPlus: number): number => (Math.log(F121.rail / F121.K) / -invT(F121.A, F121.RC, F121.gm, gPlus)) * 1e6

/* ───────── f12-2 : comparator ───────── */

export const comparatorOut = (v: number, VS: number, A: number): number => -VS * Math.max(-1, Math.min(1, (A * v) / VS))

/* ───────── f12-3 / i12-1 : Schmitt trigger ───────── */

export interface Transitions {
  count: number
  /** Times (s, relative to the window start −2 ms) at which the output flips. */
  times: number[]
  /** Sign of the output (+1 or −1) after each transition. */
  levels: (1 | -1)[]
}

export const SCHMITT = { slope: 100, fn: 5000, window: 4e-3, VS: 12 } as const

/** Input at sample k of n (window −2 ms … 2 ms), integer arithmetic so t = 0 is exact. */
export function schmittInput(k: number, n: number, a: number): number {
  const t = ((k - n / 2) * SCHMITT.window) / n
  return SCHMITT.slope * t + a * Math.sin(2 * Math.PI * SCHMITT.fn * t)
}

/**
 * Output state machine on n+1 samples: starts at +V_S; goes to −V_S when v_IN > h while high; back to +V_S when
 * v_IN < −h while low. With h = 0 this is the plain comparator.
 */
export function countTransitions(a: number, h: number, n: number): Transitions {
  const times: number[] = []
  const levels: (1 | -1)[] = []
  let high = true
  for (let k = 0; k <= n; k++) {
    const v = schmittInput(k, n, a)
    if (high && v > h) {
      high = false
      times.push((k * SCHMITT.window) / n)
      levels.push(-1)
    } else if (!high && v < -h) {
      high = true
      times.push((k * SCHMITT.window) / n)
      levels.push(1)
    }
  }
  return { count: times.length, times, levels }
}

/** Output level (±1) at time t (s from window start) given the transition list. */
export function levelAt(tr: Transitions, t: number): 1 | -1 {
  let lv: 1 | -1 = 1
  for (let i = 0; i < tr.times.length && tr.times[i] <= t; i++) lv = tr.levels[i]
  return lv
}

/* ───────── f12-4 / i12-2 : relaxation oscillator ───────── */

export interface Relax {
  RC: number
  g: number
  VS: number
  /** First rise time RC ln 1/(1−γ). */
  t1: number
  /** Half period RC ln (1+γ)/(1−γ). */
  th: number
  /** Period 2·th. */
  T: number
}

export function relax(RC: number, g: number, VS: number): Relax {
  const th = RC * Math.log((1 + g) / (1 - g))
  return { RC, g, VS, t1: RC * Math.log(1 / (1 - g)), th, T: 2 * th }
}

/** Index of the arc t lies on: −1 = first rise; k ≥ 0 = k-th arc after the first flip (even: heading to −V_S). */
export function arcIndex(r: Relax, t: number): number {
  return t < r.t1 ? -1 : Math.floor((t - r.t1) / r.th)
}

export function relaxVc(r: Relax, t: number): number {
  const k = arcIndex(r, t)
  if (k < 0) return r.VS * (1 - Math.exp(-t / r.RC))
  const s = t - r.t1 - k * r.th
  const e = Math.exp(-s / r.RC)
  return k % 2 === 0 ? -r.VS + (1 + r.g) * r.VS * e : r.VS - (1 + r.g) * r.VS * e
}

export function relaxVo(r: Relax, t: number): number {
  const k = arcIndex(r, t)
  return k < 0 ? r.VS : k % 2 === 0 ? -r.VS : r.VS
}

/** The k-th flip time (k = 0 is the first, at t1). */
export const flipTime = (r: Relax, k: number): number => r.t1 + k * r.th

/** The undisturbed exponential of arc k (−1 = first rise) evaluated at t ≥ its start. */
export function arcContinuation(r: Relax, k: number, t: number): number {
  if (k < 0) return r.VS * (1 - Math.exp(-t / r.RC))
  const s = t - r.t1 - k * r.th
  const e = Math.exp(-s / r.RC)
  return k % 2 === 0 ? -r.VS + (1 + r.g) * r.VS * e : r.VS - (1 + r.g) * r.VS * e
}

/* ───────── f12-6 : D/A converter ───────── */

export const dacVoltage = (N: number): number => 1.25 - (2.5 * N) / 255
export const DAC_STEP = 2.5 / 255
export const bitVolts = (i: number): number => (2.5 * 2 ** i) / 255

/* ───────── f12-7 : playback filters ───────── */

export const F_LPF = 4081
export const F_AMP = 72.3

/** Double-pole low-pass magnitude 1/(1 + (f/f_c)²) and phase −2 atan(f/f_c). */
export const lpfMag = (f: number): number => 1 / (1 + (f / F_LPF) ** 2)
export const lpfPhase = (f: number): number => (-2 * Math.atan(f / F_LPF) * 180) / Math.PI
export const ampMag = (f: number): number => f / F_AMP / Math.sqrt(1 + (f / F_AMP) ** 2)
export const ampPhase = (f: number): number => -90 - (Math.atan(f / F_AMP) * 180) / Math.PI
export const dB = (m: number): number => 20 * Math.log10(m)
