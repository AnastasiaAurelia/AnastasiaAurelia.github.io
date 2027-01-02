/**
 * UC31 chapter 10 — pure mathematics for f10-1 … f10-5, i10-1 and i10-2 (op-amp limitations): single- and two-pole
 * open-loop model, closed-loop response, loop-gain crossover and phase margin, slew-rate limiting, output swing.
 * Parity: verification/ch10_verify.py and the spec numbers (see __tests__/uc31-ch10-12-math.test.ts).
 */

export type Cx = [number, number]
const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
const cdiv = (a: Cx, b: Cx): Cx => {
  const d = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]
}
export const cabs = (a: Cx): number => Math.hypot(a[0], a[1])
/** Phase in degrees. */
export const cdeg = (a: Cx): number => (Math.atan2(a[1], a[0]) * 180) / Math.PI
export const toDb = (x: number): number => 20 * Math.log10(x)

/** Op-amp model: DC gain a0 (ratio), dominant pole fp (Hz), optional second pole f2 (Hz). */
export interface OpModel {
  a0: number
  fp: number
  f2?: number
}

/** Open-loop gain A(f) = A0 / ((1 + j f/fp)(1 + j f/f2)). */
export function openLoop(f: number, m: OpModel): Cx {
  let den: Cx = [1, f / m.fp]
  if (m.f2) den = cmul(den, [1, f / m.f2])
  return cdiv([m.a0, 0], den)
}

/** Non-inverting closed-loop gain Av = A / (1 + A beta). */
export function closedLoop(f: number, m: OpModel, beta: number): Cx {
  const a = openLoop(f, m)
  return cdiv(a, [1 + a[0] * beta, a[1] * beta])
}

/** The handout's "real arithmetic" gain |A| / (1 + |A| beta) (phase ignored). */
export const realArithmetic = (aMag: number, beta: number): number => aMag / (1 + aMag * beta)

/* ───────────────────────── f10-1 ───────────────────────── */

export const F101_MODEL: OpModel = { a0: 1e5, fp: 10 }
export const F101_BETA = 0.01
export const F101_DOTS: [number, number][] = [[1, 100], [1e3, 60], [1e4, 42]]

export function f101OpenDb(f: number): number {
  return toDb(cabs(openLoop(f, F101_MODEL)))
}
export function f101ClosedDb(f: number): number {
  return toDb(cabs(closedLoop(f, F101_MODEL, F101_BETA)))
}

/* ───────────────────────── i10-1: gain-bandwidth explorer ───────────────────────── */

export interface GbState {
  /** dB */
  a0Db: number
  /** Hz */
  ft: number
  second: boolean
  /** Hz */
  f2: number
  gn: number
  /** test frequency, Hz */
  fTest: number
}
export const GB_DEFAULT: GbState = { a0Db: 100, ft: 1e6, second: false, f2: 2e6, gn: 100, fTest: 1e3 }
export const GB_F_MIN = 1
export const GB_F_MAX = 1e8

export interface GbResult {
  a0: number
  fp: number
  beta: number
  model: OpModel
  /** |A(ft)| and its dB value */
  aTest: number
  aTestDb: number
  loopGain: number
  loopGainDb: number
  real: number
  avTest: number
  avPhase: number
  dc: number
  /** numerical -3 dB bandwidth (null if none below 100 MHz) */
  bw: number | null
  bwFormula: number
  /** loop-gain crossover (null if the loop gain never exceeds 1) */
  fc: number | null
  pm: number | null
  q: number | null
  peakingDb: number
  /** noise gain reaches or exceeds the DC open-loop gain */
  noFeedback: boolean
}

/** First frequency (log grid, then bisection) at which g(f) changes from `>= 0` to `< 0`; null if none in [lo, hi]. */
export function firstDownCrossing(g: (f: number) => number, lo = GB_F_MIN, hi = GB_F_MAX, n = 3000): number | null {
  const l0 = Math.log10(lo)
  const step = (Math.log10(hi) - l0) / n
  let prev = g(lo)
  if (prev < 0) return lo
  for (let k = 1; k <= n; k++) {
    const f = 10 ** (l0 + k * step)
    const cur = g(f)
    if (cur < 0) {
      let a = Math.log10(10 ** (l0 + (k - 1) * step))
      let b = Math.log10(f)
      for (let i = 0; i < 60; i++) {
        const m = (a + b) / 2
        if (g(10 ** m) >= 0) a = m
        else b = m
      }
      return 10 ** ((a + b) / 2)
    }
    prev = cur
  }
  void prev
  return null
}

export function gbResult(s: GbState): GbResult {
  const a0 = 10 ** (s.a0Db / 20)
  const fp = s.ft / a0
  const beta = 1 / s.gn
  const model: OpModel = { a0, fp, f2: s.second ? s.f2 : undefined }
  const aT = openLoop(s.fTest, model)
  const avT = closedLoop(s.fTest, model, beta)
  const dc = a0 / (1 + a0 * beta)
  const target = dc / Math.SQRT2
  const bw = firstDownCrossing((f) => cabs(closedLoop(f, model, beta)) - target)
  const bwOk = bw !== null && bw < GB_F_MAX * 0.9999 ? bw : null
  const fc = a0 * beta > 1 ? firstDownCrossing((f) => cabs(openLoop(f, model)) * beta - 1) : null
  const pm = fc === null ? null : 180 + cdeg(openLoop(fc, model))
  let q: number | null = null
  if (s.second) {
    const w1 = 2 * Math.PI * fp
    const w2 = 2 * Math.PI * s.f2
    q = Math.sqrt(w1 * w2 * (1 + a0 * beta)) / (w1 + w2)
  }
  let peak = dc
  for (let k = 0; k <= 1200; k++) peak = Math.max(peak, cabs(closedLoop(10 ** (k / 150), model, beta)))
  return {
    a0,
    fp,
    beta,
    model,
    aTest: cabs(aT),
    aTestDb: toDb(cabs(aT)),
    loopGain: cabs(aT) * beta,
    loopGainDb: toDb(cabs(aT) * beta),
    real: realArithmetic(cabs(aT), beta),
    avTest: cabs(avT),
    avPhase: cdeg(avT),
    dc,
    bw: bwOk,
    bwFormula: fp * (1 + a0 * beta),
    fc,
    pm,
    q,
    peakingDb: toDb(peak / dc),
    noFeedback: s.gn >= a0,
  }
}

/* ───────────────────────── slew-rate limiting (f10-2, i10-2) ───────────────────────── */

export const RAIL = 13

export type SlewWave = 'sine' | 'square'

export interface SlewParams {
  wave: SlewWave
  /** Hz */
  f: number
  /** demanded peak, V */
  vp: number
  /** V/µs */
  sr: number
  /** closed-loop small-signal bandwidth f_H, Hz */
  fH: number
  /** rail, V */
  rail?: number
}

/** Demanded output, clipped at the rails; t in seconds. */
export function slewTarget(t: number, p: SlewParams): number {
  const rail = p.rail ?? RAIL
  const s = Math.sin(2 * Math.PI * p.f * t)
  const v = p.wave === 'sine' ? p.vp * s : p.vp * (s > 0 ? 1 : s < 0 ? -1 : 0)
  return Math.max(-rail, Math.min(rail, v))
}

export interface SlewTrace {
  /** time in µs */
  t: number[]
  target: number[]
  out: number[]
  /** true where |dv/dt| has reached SR */
  slewing: boolean[]
}

/**
 * Integrates dv/dt = clip(2π f_H (target − v), −SR, +SR) with at least `perPeriod` steps per period. The linear part is
 * advanced with the exact exponential so that a very large f_H cannot make the fixed step unstable. Returns `shown`
 * periods after discarding `settle` periods (time restarts at 0).
 */
export function slewSimulate(p: SlewParams, perPeriod = 2000, settle = 2, shown = 3): SlewTrace {
  const T = 1 / p.f
  const dt = T / perPeriod
  const srSec = p.sr * 1e6
  const w = 2 * Math.PI * p.fH
  const decay = Math.exp(-w * dt)
  const lim = srSec * dt
  const total = (settle + shown) * perPeriod
  const t: number[] = []
  const target: number[] = []
  const out: number[] = []
  const slewing: boolean[] = []
  let v = 0
  for (let k = 0; k <= total; k++) {
    const tg = slewTarget(k * dt, p)
    if (k >= settle * perPeriod) {
      t.push((k - settle * perPeriod) * dt * 1e6)
      target.push(tg)
      out.push(v)
    }
    const lin = tg + (v - tg) * decay
    const d = lin - v
    const step = Math.max(-lim, Math.min(lim, d))
    if (k >= settle * perPeriod) slewing.push(Math.abs(d) > lim * (1 + 1e-12))
    v += step
  }
  return { t, target, out, slewing }
}

export interface SlewState {
  sr: number
  /** Hz */
  ft: number
  gn: number
  wave: SlewWave
  f: number
  vp: number
}
export const SLEW_DEFAULT: SlewState = { sr: 0.5, ft: 1e6, gn: 1, wave: 'sine', f: 2e4, vp: 2 }
export const SLEW_PRESETS = {
  LM741: { sr: 0.5, ft: 1e6 },
  LF356: { sr: 12, ft: 5e6 },
} as const

export interface SlewResult {
  fH: number
  /** demanded maximum slope, V/µs (sine); for the square wave the slope is not finite and this is 2π f Vp anyway */
  s: number
  ratio: number
  /** largest undistorted sine amplitude, V (may exceed the rails) */
  vpMax: number
  vpMaxAboveRails: boolean
  /** full-power bandwidth, Hz */
  fpbw: number
  /** small-step slew threshold, V */
  stepThreshold: number
  /** ramp time 2 Vp / SR, µs (square) */
  rampTime: number
  halfPeriod: number
  /** square wave never reaches the target */
  triangle: boolean
  triangleHeight: number
  slews: boolean
  atRails: boolean
}

export function slewResult(s: SlewState): SlewResult {
  const fH = s.ft / s.gn
  const slope = (2 * Math.PI * s.f * s.vp) / 1e6
  const vpMax = (s.sr * 1e6) / (2 * Math.PI * s.f)
  const rampTime = (2 * s.vp) / s.sr
  const halfPeriod = 1e6 / (2 * s.f)
  const triangle = s.wave === 'square' && rampTime > halfPeriod
  return {
    fH,
    s: slope,
    ratio: slope / s.sr,
    vpMax,
    vpMaxAboveRails: vpMax > RAIL,
    fpbw: (s.sr * 1e6) / (2 * Math.PI * RAIL),
    stepThreshold: (s.sr * 1e6) / (2 * Math.PI * fH),
    rampTime,
    halfPeriod,
    triangle,
    triangleHeight: (s.sr * 1e6) / (4 * s.f),
    slews: s.wave === 'square' ? true : slope > s.sr,
    atRails: s.vp >= RAIL - 1e-9,
  }
}

/* ───────────────────────── f10-4: output swing ───────────────────────── */

export const I_LIM = 0.025
export const V_SAT_CONV = 13
export const V_SAT_RTR = 14.9
export const swing = (rl: number, vsat: number, ilim = I_LIM): number => Math.min(vsat, ilim * rl)
export const swingCrossover = (vsat: number, ilim = I_LIM): number => vsat / ilim

/* ───────────────────────── f10-5: compensation ───────────────────────── */

export const F105_STABLE: OpModel = { a0: 200000, fp: 5, f2: 2e6 }
export const F105_DECOMP: OpModel = { a0: 100000, fp: 200, f2: 8e6 }

export function crossover(model: OpModel, gn: number): { fc: number; pm: number } | null {
  const beta = 1 / gn
  if (model.a0 * beta <= 1) return null
  const fc = firstDownCrossing((f) => cabs(openLoop(f, model)) * beta - 1, 1, 1e10, 4000)
  if (fc === null) return null
  return { fc, pm: 180 + cdeg(openLoop(fc, model)) }
}

/** Closed-loop quality factor of the two-pole model at noise gain gn. */
export function twoPoleQ(model: OpModel, gn: number): number {
  const w1 = 2 * Math.PI * model.fp
  const w2 = 2 * Math.PI * (model.f2 ?? Infinity)
  return Math.sqrt(w1 * w2 * (1 + model.a0 / gn)) / (w1 + w2)
}

/** Overshoot in per cent of a second-order step response with quality factor q (0 when q <= 0.5). */
export function overshootPct(q: number): number {
  if (q <= 0.5) return 0
  const z = 1 / (2 * q)
  return 100 * Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z))
}

/** Normalised step response v/v_final of the exact two-pole closed loop A/(1 + A beta); t in seconds. */
export function twoPoleStep(t: number, model: OpModel, gn: number): number {
  if (t <= 0) return 0
  const w1 = 2 * Math.PI * model.fp
  const w2 = 2 * Math.PI * (model.f2 as number)
  const wn = Math.sqrt(w1 * w2 * (1 + model.a0 / gn))
  const z = (w1 + w2) / (2 * wn)
  if (z < 1 - 1e-9) {
    const wd = wn * Math.sqrt(1 - z * z)
    return 1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + ((z * wn) / wd) * Math.sin(wd * t))
  }
  if (z > 1 + 1e-9) {
    const r = Math.sqrt(z * z - 1)
    const s1 = -wn * (z - r)
    const s2 = -wn * (z + r)
    return 1 - (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1)
  }
  return 1 - Math.exp(-wn * t) * (1 + wn * t)
}
