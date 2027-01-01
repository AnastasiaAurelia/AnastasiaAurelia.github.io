/**
 * UC29 chapter 1 — pure mathematics for f1-3, f1-5, i1-1 (Ohm's law, rating) and i1-2 (five-resistor bridge).
 * Units throughout: V, kΩ, mA, mW.
 */

/** Assumed power rating of the resistor in i1-1, mW (0.25 W). */
export const P_MAX_MW = 250

export interface OhmPoint {
  /** Current i = v/R, mA. */
  i: number
  /** Conductance G = 1/R, mS. */
  g: number
  /** Power p = v i, mW. */
  p: number
  /** p / P_MAX as a percentage. */
  pct: number
  /** Voltage at which the assumed rating is reached, V. */
  vMax: number
  over: boolean
}

export function ohmPoint(R: number, v: number): OhmPoint {
  const i = v / R
  const p = v * i
  const pct = (p / P_MAX_MW) * 100
  return { i, g: 1 / R, p, pct, vMax: Math.sqrt(0.25 * 1000 * R), over: pct > 100 + 1e-9 }
}

/** Idealised diode of f1-3: i = 0 below 0.6 V, then 20 (v − 0.6) mA (clipped by the axis). */
export function diodeI(v: number): number {
  return v < 0.6 ? 0 : 20 * (v - 0.6)
}

/** Worn battery of f1-3 (Worked example 1.4): i = (1.5 − v) / 4.8 amperes. */
export function batteryI(v: number): number {
  return (1.5 - v) / 4.8
}

export interface BridgeInput {
  V: number
  R1: number
  R2: number
  R3: number
  R4: number
  R5: number
}

export const BRIDGE_DEFAULT: BridgeInput = { V: 12, R1: 2, R2: 3, R3: 6, R4: 4, R5: 2 }

export interface BridgeSolution {
  eb: number
  ed: number
  i1: number
  i2: number
  i3: number
  i4: number
  i5: number
  is: number
  v1: number
  v2: number
  v3: number
  v4: number
  v5: number
  /** KVL loop sums. */
  L1: number
  L2: number
  L3: number
  /** KCL node sums. */
  Na: number
  Nb: number
  Nd: number
  pSource: number
  pResistors: number
  /** V / is, kΩ (NaN-free: null when the source current is zero). */
  Req: number | null
}

/** Solve the bridge of f1-4 by the node method: unknown potentials e_b, e_d (c is the reference). */
export function solveBridge(c: BridgeInput): BridgeSolution | null {
  const { V, R1, R2, R3, R4, R5 } = c
  const g1 = 1 / R1
  const g2 = 1 / R2
  const g3 = 1 / R3
  const g4 = 1 / R4
  const g5 = 1 / R5
  const a = g1 + g2 + g3
  const b = -g3
  const d = g3 + g4 + g5
  const r1 = V * g1
  const r2 = V * g4
  const det = a * d - b * b
  if (!Number.isFinite(det) || Math.abs(det) < 1e-12) return null
  const eb = (r1 * d - b * r2) / det
  const ed = (a * r2 - b * r1) / det
  const i1 = (V - eb) / R1
  const i2 = eb / R2
  const i3 = (eb - ed) / R3
  const i4 = (V - ed) / R4
  const i5 = ed / R5
  const is = i1 + i4
  const v1 = V - eb
  const v2 = eb
  const v3 = eb - ed
  const v4 = V - ed
  const v5 = ed
  const pResistors = v1 * i1 + v2 * i2 + v3 * i3 + v4 * i4 + v5 * i5
  return {
    eb, ed, i1, i2, i3, i4, i5, is, v1, v2, v3, v4, v5,
    L1: -V + v1 + v2,
    L2: -V + v4 + v5,
    L3: v1 + v3 - v4,
    Na: is - i1 - i4,
    Nb: i1 - i2 - i3,
    Nd: i4 + i3 - i5,
    pSource: V * is,
    pResistors,
    Req: Math.abs(is) > 1e-12 ? V / is : null,
  }
}

export const R_MIN = 0.5
export const R_MAX = 10

/** R5 that balances the bridge: R5 = R2 R4 / R1, and whether it lies in the slider range. */
export function balanceR5(R1: number, R2: number, R4: number): { r5: number; ok: boolean } {
  const r5 = (R2 * R4) / R1
  return { r5, ok: r5 >= R_MIN - 1e-9 && r5 <= R_MAX + 1e-9 }
}

/** Zero-looking display: magnitudes below 5e-10 read exactly 0. */
export function cleanZero(x: number): number {
  return Math.abs(x) < 5e-10 ? 0 : x
}

/** f1-5 / Worked example 1.9: R1 in series with R2 ∥ R3 across V. */
export function seriesParallel(V: number, R1: number, R2: number, R3: number) {
  const rPar = (R2 * R3) / (R2 + R3)
  const rEq = R1 + rPar
  const i = V / rEq
  const vPair = i * rPar
  return { rPar, rEq, i, vPair, i2: vPair / R2, i3: vPair / R3 }
}
