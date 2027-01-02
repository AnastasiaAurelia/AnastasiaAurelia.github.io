/** UC31 chapter 6 — pure maths: the JFET square law (saturation and ohmic), self-bias, the series switch and the chopper. mA, V, kΩ, mS unless noted. */

/** Reference device "D". V_off is negative. */
export const D = { idss: 9, voff: -5.8 }

export type JfetRegion = 'cutoff' | 'ohmic' | 'saturation'

/** Drain current (mA): saturation I_DSS (1 − V_GS/V_off)², ohmic (2 I_DSS/V_off²)[(V_GS − V_off) V_DS − V_DS²/2], 0 at or below cutoff. */
export function drainCurrent(vgs: number, vds: number, idss = D.idss, voff = D.voff): number {
  if (vgs <= voff) return 0
  const v = Math.max(0, vds)
  const vp = vgs - voff
  if (v >= vp) return idss * (1 - vgs / voff) ** 2
  return ((2 * idss) / (voff * voff)) * (vp * v - (v * v) / 2)
}

export function jfetRegion(vgs: number, vds: number, voff = D.voff): JfetRegion {
  if (vgs <= voff) return 'cutoff'
  return vds < vgs - voff ? 'ohmic' : 'saturation'
}

/** Saturation-only transfer law I_DSS (1 − V_GS/V_off)² (0 at or below V_off). */
export const transfer = (vgs: number, idss = D.idss, voff = D.voff): number => (vgs <= voff ? 0 : idss * (1 - vgs / voff) ** 2)

/** g_m = (2 I_DSS/|V_off|)(1 − V_GS/V_off), 0 when cut off; mS. */
export const gm = (vgs: number, idss = D.idss, voff = D.voff): number => (vgs <= voff ? 0 : ((2 * idss) / Math.abs(voff)) * (1 - vgs / voff))

/** r_ds at small V_DS in the ohmic region, kΩ (Infinity when V_GS ≤ V_off). */
export const rdsOn = (vgs: number, idss = D.idss, voff = D.voff): number => (vgs <= voff ? Infinity : 1 / (((2 * idss) / (voff * voff)) * (vgs - voff)))

/** Boundary parabola through the knees: I_D = (2 I_DSS/V_off²) V_DS²/2 = I_DSS V_DS²/V_off² (mA). */
export const boundary = (vds: number, idss = D.idss, voff = D.voff): number => (idss * vds * vds) / (voff * voff)

/** Five gate voltages of the i6-1 / i6-2 output families: 0, −1, …, −4 V for V_off = −5.8 V, scaled with V_off otherwise. */
export const familyVgs = (voff: number): number[] => [0, 1, 2, 3, 4].map((j) => (j === 0 ? 0 : (-j * Math.abs(voff)) / 5.8))

/* ─────────── i6-2 self-bias ─────────── */

export interface SelfBias {
  /** I_DQ, mA */
  id: number
  vgs: number
  vds: number
  vdsSat: number
  gm: number
  /** −g_m R_D (R_S bypassed) */
  av: number
  lower: number
  upper: number
  swing: number
  saturated: boolean
}

/** x = I/I_DSS solves k²x² − (2k + 1)x + 1 = 0 with k = I_DSS R_S/|V_off|; the root with x ≤ 1 written stably as 2/((2k + 1) + √(4k + 1)). */
export function selfBiasX(k: number): number {
  return 2 / (2 * k + 1 + Math.sqrt(4 * k + 1))
}

export function selfBias(rs: number, rd: number, vdd: number, idss = D.idss, vo = Math.abs(D.voff)): SelfBias {
  const k = (idss * rs) / vo
  const id = idss * selfBiasX(k)
  const vgs = -id * rs
  const vds = vdd - id * (rd + rs)
  const vdsSat = vgs + vo
  const g = (2 * Math.sqrt(idss * id)) / vo
  const lower = vds - vdsSat
  const upper = vdd - vds
  return { id, vgs, vds, vdsSat, gm: g, av: -g * rd, lower, upper, swing: Math.min(lower, upper), saturated: vds >= vdsSat }
}

/* ─────────── i6-3 series switch ─────────── */

export interface SwitchInput {
  /** signal amplitude, V */
  a: number
  /** gate level, V */
  vg: number
  /** load, kΩ */
  rl: number
  on: boolean
}
export const SWITCH_DEFAULT: SwitchInput = { a: 1, vg: -1, rl: 47, on: true }

export interface SwitchPoint {
  /** r_ds(on) in kΩ; Infinity when the channel is pinched off */
  rds: number
  /** transmission */
  t: number
  open: boolean
  /** V_G − v_s > 0: the gate junction would conduct */
  forward: boolean
}

export function switchPoint(vs: number, s: SwitchInput, idss = D.idss, voff = D.voff): SwitchPoint {
  const vgs = s.vg - vs
  if (vgs <= voff) return { rds: Infinity, t: 0, open: true, forward: false }
  const rds = rdsOn(vgs, idss, voff)
  return { rds, t: s.rl / (s.rl + rds), open: false, forward: vgs > 0 }
}

export interface SwitchSummary {
  neg: SwitchPoint
  pos: SwitchPoint
  /** (T_max − T_min)/T_max over a full period, percent */
  spreadPct: number
  anyOpen: boolean
  anyForward: boolean
  /** off needs V_G ≤ −A + V_off */
  offLevel: number
  /** the gate is low enough to hold the switch off over the whole waveform */
  fullyOff: boolean
}

export function switchSummary(s: SwitchInput, samples = 361): SwitchSummary {
  let tMax = -Infinity
  let tMin = Infinity
  let anyOpen = false
  let anyForward = false
  for (let k = 0; k < samples; k++) {
    const p = switchPoint(s.a * Math.sin((2 * Math.PI * k) / (samples - 1)), s)
    tMax = Math.max(tMax, p.t)
    tMin = Math.min(tMin, p.t)
    anyOpen ||= p.open
    anyForward ||= p.forward
  }
  const offLevel = -s.a + D.voff
  return {
    neg: switchPoint(-s.a, s),
    pos: switchPoint(s.a, s),
    spreadPct: tMax > 0 ? (100 * (tMax - tMin)) / tMax : 0,
    anyOpen,
    anyForward,
    offLevel,
    fullyOff: s.vg <= offLevel,
  }
}

/* ─────────── f6-3 / f6-5 ─────────── */

/** Curve-tracer gate steps of f6-3: 0, −0.5, …, −5.0 V. */
export const TRACER_VGS = Array.from({ length: 11 }, (_, k) => -0.5 * k)

/** Chopper of Worked example 6.10 (R_L = 100 kΩ, r_ds(on) = 0.322 kΩ, 5 mV in). */
export function chopper(vinMv = 5, rl = 100, rds = 0.322): { transmission: number; high: number; coupled: number; fundamental: number } {
  const transmission = rl / (rl + rds)
  const high = vinMv * transmission
  return { transmission, high, coupled: high / 2, fundamental: (2 / Math.PI) * high }
}
