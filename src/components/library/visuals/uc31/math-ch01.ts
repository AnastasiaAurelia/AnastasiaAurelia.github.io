/** UC31 chapter 1 — pure maths: preferred-number series, decibels, impedance geometry, the 10X probe, the real source. */

export const E24 = [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1] as const

/** Ideal geometric position 10^(k/24) of the k-th E24 value. */
export const idealE24 = (k: number): number => 10 ** (k / 24)

/** Tolerance band [v(1 - t), v(1 + t)]. */
export const tolBand = (v: number, t = 0.05): [number, number] => [v * (1 - t), v * (1 + t)]

/** Half-width of the band in log10 units: log10(1 + t) for the upper edge, -log10(1 - t) for the lower edge. */
export const bandLogEdges = (v: number, t = 0.05): [number, number] => {
  const [a, b] = tolBand(v, t)
  return [Math.log10(a), Math.log10(b)]
}

/** The widest gap between neighbouring 5 percent bands in one decade (1.3 to 1.5: 1.365 to 1.425). */
export function largestBandGap(): { lowerValue: number; upperValue: number; from: number; to: number; ratio: number } {
  let best = { lowerValue: 0, upperValue: 0, from: 0, to: 0, ratio: 0 }
  for (let k = 0; k < E24.length - 1; k++) {
    const from = E24[k] * 1.05
    const to = E24[k + 1] * 0.95
    const ratio = to / from
    if (ratio > best.ratio) best = { lowerValue: E24[k], upperValue: E24[k + 1], from, to, ratio }
  }
  return best
}

/* ─────────────────────────── decibels ─────────────────────────── */

/** 20 log10 |r| (voltage or current ratio); null for a zero ratio (undefined). */
export const dbVoltage = (r: number): number | null => (r === 0 || !Number.isFinite(r) ? null : 20 * Math.log10(Math.abs(r)))
/** 10 log10 p (power ratio); null for p <= 0. */
export const dbPower = (p: number): number | null => (p <= 0 || !Number.isFinite(p) ? null : 10 * Math.log10(p))

/** Voltage-ratio marks of the decibel ladder (dB, exact ratio 10^(dB/20)). */
export const LADDER_VOLTAGE_DB = [-40, -20, -10, -6.0206, -3.0103, 0, 3.0103, 6.0206, 10, 20, 40] as const
export const LADDER_POWER_DB = [-40, -20, -10, -3.0103, 0, 3.0103, 10, 20, 40] as const
export const ladderVoltageRatio = (db: number): number => 10 ** (db / 20)
export const ladderPowerRatio = (db: number): number => 10 ** (db / 10)
/** dB levels joined by dotted lines between the two columns. */
export const LADDER_JOINS = [-3.0103, 0, 3.0103, 6.0206, 20] as const

export interface DbCalc {
  /** magnitudes actually used (negative entries replaced by their magnitude) */
  vin: number
  vout: number
  usedMagnitude: boolean
  undefinedZero: boolean
  av: number | null
  gv: number | null
  pin: number
  pout: number
  gp: number | null
  diff: number | null
}

export function dbCalc(vinIn: number, voutIn: number, rin: number, rout: number): DbCalc {
  const vin = Math.abs(vinIn)
  const vout = Math.abs(voutIn)
  const usedMagnitude = vinIn < 0 || voutIn < 0
  const undefinedZero = vin === 0 || vout === 0
  const pin = vin * vin / rin
  const pout = vout * vout / rout
  if (undefinedZero) return { vin, vout, usedMagnitude, undefinedZero, av: vin === 0 ? null : vout / vin, gv: null, pin, pout, gp: null, diff: null }
  const av = vout / vin
  const gv = 20 * Math.log10(av)
  const gp = 10 * Math.log10(pout / pin)
  return { vin, vout, usedMagnitude, undefinedZero, av, gv, pin, pout, gp, diff: gp - gv }
}

export const chainGain = (gs: number[]): { totalDb: number; ratio: number } => {
  const totalDb = gs.reduce((a, b) => a + b, 0)
  return { totalDb, ratio: 10 ** (totalDb / 20) }
}

/* ─────────────────────────── impedance plane ─────────────────────────── */

export function impedance(r: number, x: number): { mag: number; angleDeg: number } {
  return { mag: Math.hypot(r, x), angleDeg: (Math.atan2(x, r) * 180) / Math.PI }
}

/** Example 1.8: 100 ohm in series with 10 mH and 1 uF at 1 kHz, Z = 100 - j96.32 ohm (exact reactance, not the rounded one). */
export const EXAMPLE_1_8_X = 2 * Math.PI * 1000 * 10e-3 - 1 / (2 * Math.PI * 1000 * 1e-6)

/* ─────────────────────────── 10X probe ─────────────────────────── */

export const PROBE = { R1: 9e6, R2: 1e6, C2: 20e-12, Vstep: 5, period: 1e-3 } as const

/** Trimmer capacitance that compensates the divider: Cx = C2 R2 / R1 (2.222 pF). */
export const compensatedCx = (c2 = PROBE.C2, r1 = PROBE.R1, r2 = PROBE.R2): number => (c2 * r2) / r1

export interface ProbeStep {
  /** instantaneous capacitive division Cx / (Cx + C2) */
  edgeRatio: number
  /** low-frequency resistive division R2 / (R1 + R2) */
  finalRatio: number
  /** tau = (R1 || R2)(Cx + C2) in seconds */
  tau: number
}

export function probeStep(cx: number, c2 = PROBE.C2, r1 = PROBE.R1, r2 = PROBE.R2): ProbeStep {
  return { edgeRatio: cx / (cx + c2), finalRatio: r2 / (r1 + r2), tau: ((r1 * r2) / (r1 + r2)) * (cx + c2) }
}

/**
 * Probe output for a square wave 0 -> Vstep -> 0 with the rising edge at t = 0 (input low before), period `period`,
 * 50 percent duty. Each edge jumps the output by edgeRatio x (input step) and it then relaxes to finalRatio x (input level).
 */
export function probeOutput(t: number, cx: number, vstep = PROBE.Vstep, period = PROBE.period): number {
  const { edgeRatio, finalRatio, tau } = probeStep(cx)
  const half = period / 2
  if (t < 0) return 0
  const k = Math.floor(t / half + 1e-12)
  let v = 0
  let uPrev = 0
  for (let j = 0; j <= k; j++) {
    const u = j % 2 === 0 ? vstep : 0
    v += edgeRatio * (u - uPrev)
    if (j < k) {
      // relax for one half period
      const target = finalRatio * u
      v = target + (v - target) * Math.exp(-half / tau)
    }
    uPrev = u
  }
  const uk = k % 2 === 0 ? vstep : 0
  const target = finalRatio * uk
  return target + (v - target) * Math.exp(-(t - k * half) / tau)
}

/* ─────────────────────────── real source and load ─────────────────────────── */

export interface SourceLoad {
  i: number
  vl: number
  pl: number
  ps: number
  eff: number
  isc: number
  pmax: number
  ratio: number
}

export function sourceLoad(e: number, rs: number, rl: number): SourceLoad {
  const i = e / (rs + rl)
  const vl = (e * rl) / (rs + rl)
  const pl = vl * i
  const pmax = (e * e) / (4 * rs)
  return { i, vl, pl, ps: i * i * rs, eff: rl / (rs + rl), isc: e / rs, pmax, ratio: pl / pmax }
}

/** PL(RL) for the power curve. */
export const loadPower = (e: number, rs: number, rl: number): number => (e * e * rl) / ((rs + rl) * (rs + rl))

export type UnitPick = { k: number; unit: string }
/** Auto-scale a current in amperes for display. */
export function currentUnit(a: number): UnitPick {
  const m = Math.abs(a)
  if (m >= 1) return { k: 1, unit: 'A' }
  if (m >= 1e-4) return { k: 1e3, unit: 'mA' }
  return { k: 1e6, unit: 'µA' }
}
/** Auto-scale a power in watts for display. */
export function powerUnit(w: number): UnitPick {
  const m = Math.abs(w)
  if (m >= 1) return { k: 1, unit: 'W' }
  if (m >= 1e-4) return { k: 1e3, unit: 'mW' }
  return { k: 1e6, unit: 'µW' }
}
