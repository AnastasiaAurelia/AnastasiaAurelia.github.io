/** UC29 chapter 5 — pure mathematics for f5-2…f5-5, i5-1 (large-signal explorer) and i5-2 (bias explorer). V, kΩ, mA, mA/V². */

export interface AmpParams {
  VS: number
  RL: number
  K: number
  VT: number
}

export const AMP_DEFAULT: AmpParams = { VS: 8, RL: 4, K: 2, VT: 1 }

/** Edge of saturation: v_O* = (−1 + √(1 + 2 K R_L V_S))/(K R_L), v_I* = V_T + v_O*. */
export function edge(p: AmpParams) {
  const KR = p.K * p.RL
  const vO = (-1 + Math.sqrt(1 + 2 * KR * p.VS)) / KR
  return {
    vO,
    vI: p.VT + vO,
    iDS: (p.VS - vO) / p.RL,
    gain: -(Math.sqrt(1 + 2 * KR * p.VS) - 1),
    /** |gain| ≤ 1 everywhere in the valid range exactly when K R_L V_S ≤ 3/2 */
    lowGain: KR * p.VS <= 1.5 + 1e-12,
  }
}

/** The saturation formula, extended below V_T by cut-off (v_O = V_S) and NOT limited above v_I* (the formula, whether or not valid). */
export const transfer = (p: AmpParams, vI: number): number => (vI < p.VT ? p.VS : p.VS - (p.K / 2) * p.RL * (vI - p.VT) ** 2)

export type Region = 'cutoff' | 'saturation' | 'triode'

export function region(p: AmpParams, vI: number): Region {
  if (vI < p.VT) return 'cutoff'
  return vI <= edge(p).vI + 1e-12 ? 'saturation' : 'triode'
}

export interface AmpPoint {
  region: Region
  /** null = not defined (triode: the saturation formula is invalid) */
  vO: number | null
  iDS: number | null
  gain: number | null
}

export function ampPoint(p: AmpParams, vI: number): AmpPoint {
  const r = region(p, vI)
  if (r === 'cutoff') return { region: r, vO: p.VS, iDS: 0, gain: 0 }
  if (r === 'triode') return { region: r, vO: null, iDS: null, gain: null }
  const vO = transfer(p, vI)
  return { region: r, vO, iDS: (p.VS - vO) / p.RL, gain: -p.K * p.RL * (vI - p.VT) }
}

/** Running example of f5-2: V_S = 12 V, K = 1 mA/V², R_L = 6 kΩ, so v_O = 12 − 3 (v_I − 1)². */
export const EX52: AmpParams = { VS: 12, RL: 6, K: 1, VT: 1 }

/* ───────────────────────── i5-2: bias explorer ───────────────────────── */

export const BIAS_AMP: AmpParams = { VS: 8, RL: 4, K: 2, VT: 1 }
/** Illustrative triode on-resistance (kΩ) of the SR model. */
export const R_ON = 0.5

/** Full transfer function including cut-off and the SR-model triode region. */
export function fullTransfer(vI: number, p: AmpParams = BIAS_AMP): number {
  const r = region(p, vI)
  if (r === 'cutoff') return p.VS
  if (r === 'saturation') return transfer(p, vI)
  return (p.VS * R_ON) / (R_ON + p.RL)
}

/** Unit-amplitude triangle wave of period 1, zero at t = 0, rising first. */
export const tri = (t: number): number => (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * t))

export type SwingStatus = 'saturation' | 'cutoff-part' | 'triode-part' | 'both' | 'off' | 'triode-all'

export interface BiasResult {
  lo: number
  hi: number
  status: SwingStatus
  vOMin: number
  vOMax: number
  pp: number
  /** negative ratio output p-p / input p-p; null when the output has no swing */
  ratio: number | null
  vOCentre: number
  above: number
  below: number
  /** A larger than half of v_O-star: no offset keeps the swing inside saturation */
  tooBig: boolean
}

export function bias(VI: number, A: number, p: AmpParams = BIAS_AMP): BiasResult {
  const e = edge(p)
  const lo = VI - A
  const hi = VI + A
  let status: SwingStatus
  if (hi < p.VT) status = 'off'
  else if (lo > e.vI) status = 'triode-all'
  else if (lo < p.VT && hi > e.vI) status = 'both'
  else if (lo < p.VT) status = 'cutoff-part'
  else if (hi > e.vI) status = 'triode-part'
  else status = 'saturation'
  // dense sampling over one triangle period (extremes included at t = 1/4 and 3/4)
  let vOMin = Infinity
  let vOMax = -Infinity
  for (let k = 0; k <= 800; k++) {
    const v = fullTransfer(VI + A * tri(k / 800), p)
    vOMin = Math.min(vOMin, v)
    vOMax = Math.max(vOMax, v)
  }
  const pp = vOMax - vOMin
  const vOCentre = fullTransfer(VI, p)
  return {
    lo,
    hi,
    status,
    vOMin,
    vOMax,
    pp,
    ratio: pp > 1e-9 && A > 0 ? -pp / (2 * A) : null,
    vOCentre,
    above: vOMax - vOCentre,
    below: vOCentre - vOMin,
    tooBig: A > e.vO / 2 + 1e-12,
  }
}

/* ───────────────────────── f5-3: waveform pair ───────────────────────── */

/** Deterministic noise in [−amp, amp] (LCG), the same sequence every call. */
export function noise(n: number, amp: number, seed = 7): number[] {
  let s = seed >>> 0
  const out: number[] = []
  for (let k = 0; k < n; k++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    out.push((s / 4294967296 * 2 - 1) * amp)
  }
  return out
}

/** Power balance of the running example at v_I = 2 V (V_S = 8 V, R_L = 4 kΩ, K = 2, V_T = 1): mW. */
export function powerBalance(vI = 2, p: AmpParams = AMP_DEFAULT) {
  const i = (p.K / 2) * (vI - p.VT) ** 2
  const vO = p.VS - p.RL * i
  return { i, vO, supply: p.VS * i, load: p.RL * i * i, device: vO * i }
}

/* ───────────────────────── f5-4: MOSFET characteristics ───────────────────────── */

/** i_DS (mA) from the SR/SCS pieces: triode below the knee, saturation above. */
export function iDS(vGS: number, vDS: number, K = 2, VT = 1): number {
  const u = vGS - VT
  if (u <= 0) return 0
  return vDS < u ? K * (u * vDS - (vDS * vDS) / 2) : (K / 2) * u * u
}
export const knee = (vGS: number, VT = 1): number => Math.max(0, vGS - VT)
