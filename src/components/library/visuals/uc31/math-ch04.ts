/** UC31 chapter 4 — pure maths: BJT characteristics, the curve-tracer betas, the region models, fixed bias and the bias-stability explorer. mA, V, kΩ unless noted. */

export const IS_BJT = 1e-14
export const VT4 = 0.026
export const BETA_F = 150
export const VA_DEFAULT = 100
/** Soft-knee scale of the saturation edge in the output-family model, V. */
export const KNEE = 0.1
export const VCE_SAT = 0.2

/* ─────────── f4-2 ─────────── */

/** I_B = (I_S/β_F) exp(V_BE/V_T), amperes. */
export const baseCurrent = (vbe: number, is = IS_BJT, beta = BETA_F, vt = VT4): number => (is / beta) * Math.exp(vbe / vt)
/** V_BE that gives base current ib (A): V_T ln(ib β_F / I_S). */
export const vbeForBase = (ib: number, is = IS_BJT, beta = BETA_F, vt = VT4): number => vt * Math.log((ib * beta) / is)
/** Volts of V_BE per decade of base current: V_T ln 10. */
export const VBE_PER_DECADE = VT4 * Math.LN10

/** Output family with Early effect: I_C = β_F I_B (1 + V_CE/V_A)(1 − exp(−V_CE/0.1 V)); I_B in mA, result in mA. */
export const outputIc = (ibMa: number, vce: number, beta = BETA_F, va = VA_DEFAULT): number => beta * ibMa * (1 + vce / va) * (1 - Math.exp(-vce / KNEE))

/** Broken-axis coordinate for f4-2's V_CE axis: −110…−5 V takes 20 % of the width, −5…20 V the other 80 %. */
export function brokenU(v: number): number {
  return v <= -5 ? (0.2 * (v + 110)) / 105 : 0.2 + (0.8 * (v + 5)) / 25
}

/* ─────────── i4-1 : curve tracer ─────────── */

export interface TracerParams {
  /** step size, µA */
  dIb: number
  /** number of steps N */
  steps: number
  /** a (dimensionless) */
  a: number
  /** b, per mA */
  b: number
  /** Early voltage, V */
  va: number
  /** ignore the Early effect */
  noEarly: boolean
  /** step-zero offset δ, µA */
  delta: number
  /** cursor V_CE, V */
  v: number
  /** selected step n */
  n: number
}

export const TRACER_DEFAULT: TracerParams = { dIb: 5, steps: 10, a: 150, b: 0, va: 100, noEarly: false, delta: 0, v: 5, n: 4 }

/** True base current of step n, mA (clipped at 0 from below). */
export const trueBase = (p: Pick<TracerParams, 'dIb' | 'delta'>, n: number): number => Math.max(0, (n * p.dIb + p.delta) / 1000)

/** b·i ≥ 0.95 at step n: the model a i/(1 − b i) is no longer usable. */
export const overLimit = (p: TracerParams, n: number): boolean => p.b * trueBase(p, n) >= 0.95

/** Collector current (mA) of step n at V_CE = v; NaN for a step beyond the model limit. */
export function tracerIc(p: TracerParams, n: number, v: number): number {
  const i = trueBase(p, n)
  if (p.b * i >= 0.95) return NaN
  const act = (p.a * i) / (1 - p.b * i)
  const early = p.noEarly ? 1 : 1 + v / p.va
  return act * early * (1 - Math.exp(-v / KNEE))
}

export interface TracerReadout {
  ic: number
  betaComputed: number | null
  betaTrue: number | null
  betaO: number | null
  errorPct: number | null
  /** the selected step lies beyond b·i < 0.95 */
  modelLimit: boolean
  /** n ΔI_B + δ ≤ 0: beta undefined */
  noBase: boolean
}

export function tracerReadout(p: TracerParams): TracerReadout {
  const n = Math.max(1, Math.min(p.steps, p.n))
  const ic = tracerIc(p, n, p.v)
  const modelLimit = overLimit(p, n) || !Number.isFinite(ic)
  const noBase = n * p.dIb + p.delta <= 0
  if (modelLimit) return { ic: NaN, betaComputed: null, betaTrue: null, betaO: null, errorPct: null, modelLimit, noBase }
  if (noBase) return { ic, betaComputed: null, betaTrue: null, betaO: null, errorPct: null, modelLimit, noBase }
  const nominal = (n * p.dIb) / 1000
  const betaComputed = ic / nominal
  const betaTrue = ic / ((n * p.dIb + p.delta) / 1000)
  const betaO = (ic - tracerIc(p, n - 1, p.v)) / (p.dIb / 1000)
  return { ic, betaComputed, betaTrue, betaO, errorPct: 100 * (betaComputed / betaTrue - 1), modelLimit, noBase }
}

/** Vertical axis top: 1.1 × the largest I_C drawn (over valid traces at V_CE = 20 V), mA. */
export function tracerYMax(p: TracerParams): number {
  let m = 0
  for (let n = 0; n <= p.steps; n++) {
    const v = tracerIc(p, n, 20)
    if (Number.isFinite(v) && v > m) m = v
  }
  return m > 0 ? 1.1 * m : 1
}

/* ─────────── f4-4 : fixed bias ─────────── */

export const FIXED = { vcc: 12, rc: 2.2, rb: 620, vbe: 0.7 }
/** Base current of the fixed-bias circuit, mA. */
export const fixedIb = (f = FIXED): number => (f.vcc - f.vbe) / f.rb

/** Q-point of fixed bias in the active region (Early effect ignored): I_C = β I_B, V_CE = V_CC − I_C R_C. */
export function fixedQ(beta: number, f = FIXED): { ic: number; vce: number } {
  const ic = beta * fixedIb(f)
  return { ic, vce: f.vcc - ic * f.rc }
}

/** Curve of f4-4: I_C = β I_B (1 − exp(−V_CE/0.1)), mA. */
export const fixedCurve = (beta: number, vce: number, f = FIXED): number => beta * fixedIb(f) * (1 - Math.exp(-vce / KNEE))

/** β_F at which I_C = β I_B equals the saturation current (V_CC − 0.2)/R_C. */
export const fixedBetaSat = (f = FIXED): number => (f.vcc - VCE_SAT) / f.rc / fixedIb(f)

/* ─────────── f4-5 / i4-2 : bias schemes ─────────── */

export type Scheme = 'fixed' | 'single' | 'divider'

export interface BiasParams {
  scheme: Scheme
  beta: number
  vcc: number
  rc: number
  re: number
  rb: number
  r1: number
  r2: number
  vbe: number
}

export const BIAS_DEFAULT: BiasParams = { scheme: 'divider', beta: 150, vcc: 15, rc: 6.8, re: 1.0, rb: 1595, r1: 11, r2: 82, vbe: 0.7 }

/** Thevenin source seen from the base, and the emitter resistor actually used (0 in fixed mode). */
export function thevenin(p: BiasParams): { vth: number; rth: number; re: number } {
  if (p.scheme === 'divider') return { vth: (p.vcc * p.r1) / (p.r1 + p.r2), rth: (p.r1 * p.r2) / (p.r1 + p.r2), re: p.re }
  return { vth: p.vcc, rth: p.rb, re: p.scheme === 'fixed' ? 0 : p.re }
}

/** Active-region prediction I_act = β (V_TH − V_BE)/(R_TH + (β + 1) R_E), mA (may be negative when V_TH < V_BE). */
export function activeIc(p: BiasParams, beta = p.beta): number {
  const t = thevenin(p)
  return (beta * (t.vth - p.vbe)) / (t.rth + (beta + 1) * t.re)
}

export type Region = 'active' | 'saturated' | 'cutoff' | 'edge'

export interface BiasSolution {
  vth: number
  rth: number
  re: number
  iAct: number
  iSat: number
  region: Region
  ic: number
  ib: number
  vce: number
  vcg: number
  /** sensitivity S; null outside the active region */
  s: number | null
  /** I_C(400)/I_C(50) with active-region predictions */
  ratio: number
}

export function solveBias(p: BiasParams): BiasSolution {
  const { vth, rth, re } = thevenin(p)
  const k = (p.beta + 1) / p.beta
  const iAct = activeIc(p)
  const iSat = (p.vcc - VCE_SAT) / (p.rc + re * k)
  const ratio = activeIc(p, 400) / activeIc(p, 50)
  const base = { vth, rth, re, iAct, iSat, ratio }
  if (vth <= p.vbe) return { ...base, region: 'cutoff', ic: 0, ib: 0, vce: p.vcc, vcg: p.vcc, s: null }
  if (iAct <= iSat) {
    const ic = iAct
    const vce = p.vcc - ic * p.rc - ic * re * k
    const s = (rth + re) / (rth + (p.beta + 1) * re)
    return { ...base, region: 'active', ic, ib: ic / p.beta, vce, vcg: p.vcc - ic * p.rc, s }
  }
  // saturated: two-loop linear circuit at V_CE = 0.2 V
  const A = vth - p.vbe
  const B = p.vcc - VCE_SAT
  const det = (rth + re) * (p.rc + re) - re * re
  const ib = (A * (p.rc + re) - re * B) / det
  const ic = ((rth + re) * B - re * A) / det
  if (!(ib > 0)) return { ...base, region: 'edge', ic: iSat, ib: iSat / p.beta, vce: VCE_SAT, vcg: p.vcc - iSat * p.rc, s: null }
  return { ...base, region: 'saturated', ic, ib, vce: VCE_SAT, vcg: p.vcc - ic * p.rc, s: null }
}

/** Exact load line of i4-2: V_CE = V_CC − I_C (R_C + R_E (β + 1)/β), as its two axis intercepts. */
export function loadLine(p: BiasParams): { iIntercept: number; vIntercept: number } {
  const { re } = thevenin(p)
  const r = p.rc + (re * (p.beta + 1)) / p.beta
  return { iIntercept: p.vcc / r, vIntercept: p.vcc }
}

/** Sensitivity S for f4-5. */
export const sensitivity = (rth: number, re: number, beta: number): number => (rth + re) / (rth + (beta + 1) * re)
