/** UC29 chapter 6 — pure mathematics for f6-1…f6-6, i6-1 (bias and signal explorer) and i6-2 (load-line explorer). V, kΩ, mA, mA/V². */

export interface CsParams {
  VS: number
  RL: number
  K: number
  VT: number
}

export const CS_DEFAULT: CsParams = { VS: 10, RL: 4, K: 1, VT: 1 }

/** u_max = (−1 + √(1 + 2 K R_L V_S))/(K R_L): overdrive at the edge of saturation. */
export const uMax = (p: CsParams): number => (-1 + Math.sqrt(1 + 2 * p.K * p.RL * p.VS)) / (p.K * p.RL)

export type Zone = 'cutoff' | 'saturation' | 'triode'

export function zone(p: CsParams, vI: number): Zone {
  const u = vI - p.VT
  if (u < 0) return 'cutoff'
  return u <= uMax(p) + 1e-12 ? 'saturation' : 'triode'
}

/** Exact transfer function: cut-off, saturation, and the triode branch (continuous at u_max). null = "model error" (cannot occur). */
export function transfer(p: CsParams, vI: number): number | null {
  const u = vI - p.VT
  if (u < 0) return p.VS
  const KR = p.K * p.RL
  if (u <= uMax(p) + 1e-12) return p.VS - (KR / 2) * u * u
  const a = 1 + KR * u
  const disc = a * a - 2 * KR * p.VS
  return disc < 0 ? null : (a - Math.sqrt(disc)) / KR
}

export type Wave = 'sine' | 'triangle'
/** Unit-amplitude waveform of period 1 (ms). */
export const wave = (kind: Wave, t: number): number => (kind === 'sine' ? Math.sin(2 * Math.PI * t) : (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * t)))

export interface Bias {
  VO: number | null
  IDS: number
  gm: number
  A: number
  u: number
  umax: number
  lo: number
  hi: number
  /** largest symmetric saturation swing */
  swing: number
  linearity: number
  hd2: number
  /** exact output peaks relative to V_O for the sine: below (at V_I + V_m), above (at V_I − V_m) */
  below: number | null
  above: number | null
  zone: Zone
  clipLow: boolean
  clipHigh: boolean
}

export function bias(p: CsParams, VI: number, Vm: number): Bias {
  const u = VI - p.VT
  const um = uMax(p)
  const z = zone(p, VI)
  const gm = z === 'saturation' ? p.K * u : 0
  const VO = transfer(p, VI)
  const top = transfer(p, VI + Vm)
  const bot = transfer(p, VI - Vm)
  return {
    VO,
    IDS: z === 'saturation' ? (p.K / 2) * u * u : 0,
    gm,
    A: -gm * p.RL,
    u,
    umax: um,
    lo: p.VT,
    hi: p.VT + um,
    swing: Math.min(u, p.VT + um - VI),
    linearity: u > 0 ? (Vm / (2 * u)) * 100 : NaN,
    hd2: u > 0 ? (Vm / (4 * u)) * 100 : NaN,
    below: VO !== null && top !== null ? top - VO : null,
    above: VO !== null && bot !== null ? bot - VO : null,
    zone: z,
    clipLow: VI - Vm < p.VT,
    clipHigh: VI + Vm > p.VT + um,
  }
}

/* ───────────────────────── i6-2: load-line explorer ───────────────────────── */

/** Saturation current (mA) at gate voltage v_GS. */
export const iSat = (p: CsParams, vGS: number): number => (vGS < p.VT ? 0 : (p.K / 2) * (vGS - p.VT) ** 2)

export interface Sweep {
  /** (v_DS, i_DS) of the operating point as drawn (clamped into the valid range) */
  op: [number, number]
  /** swept segment ends after clamping: [at V_I − V_m, at V_I + V_m] */
  a: [number, number]
  b: [number, number]
  /** unclamped exact outputs */
  vOHigh: number
  vOLow: number
  length: number
  estimate: number
  gain: number
  corner: [number, number]
  clamped: boolean
  zone: Zone
}

/** (v_DS, i_DS) on the load line for gate voltage v_GS, clamped into the valid range (cut-off end (V_S, 0), triode end at the corner). */
export function sweepPoint(p: CsParams, vGS: number): [number, number] {
  const u = Math.min(Math.max(vGS - p.VT, 0), uMax(p))
  const i = (p.K / 2) * u * u
  return [p.VS - p.RL * i, i]
}

export function sweep(p: CsParams, VI: number, Vm: number): Sweep {
  const um = uMax(p)
  const pt = (vGS: number) => sweepPoint(p, vGS)
  const a = pt(VI - Vm)
  const b = pt(VI + Vm)
  const gm = p.K * Math.max(VI - p.VT, 0)
  return {
    op: pt(VI),
    a,
    b,
    vOHigh: a[0],
    vOLow: b[0],
    length: Math.abs(a[0] - b[0]),
    estimate: 2 * gm * p.RL * Vm,
    gain: -gm * p.RL,
    corner: [p.VS - p.RL * (p.K / 2) * um * um, (p.K / 2) * um * um],
    clamped: VI - Vm < p.VT || VI + Vm > p.VT + um,
    zone: zone(p, VI),
  }
}

/* ───────────────────────── f6-1…f6-4 running amplifier ───────────────────────── */

export const RUN = CS_DEFAULT
/** f6-3 exact and small-signal perturbation about (2 V, 8 V). */
export const exactPert = (vi: number): number => -4 * vi - 2 * vi * vi
export const linePert = (vi: number): number => -4 * vi
/** f6-2 waveforms. t in ms. */
export const f62In = (t: number): number => 2 + 0.1 * Math.sin(2 * Math.PI * t)
export const f62Out = (t: number): number => 10 - 2 * (1 + 0.1 * Math.sin(2 * Math.PI * t)) ** 2
/** f6-4 trade-off curves for V_I in [1, 3]. */
export const gainMag = (vI: number): number => 4 * (vI - 1)
export const satSwing = (vI: number): number => Math.min(vI - 1, 3 - vI)
export const linAmp = (vI: number): number => 0.1 * (vI - 1)

/** f6-6 gains. */
export const par = (a: number, b: number): number => (a * b) / (a + b)
export const gainCs = (gm: number, RL: number, RX: number): number => -gm * par(RL, RX)
export const gainDegen = (gm: number, RD: number, RS: number): number => (-gm * RD) / (1 + gm * RS)
export const gainFollower = (gm: number, RL: number): number => (gm * RL) / (1 + gm * RL)
export const rOutFollower = (gm: number, RL: number): number => par(RL, 1 / gm)
