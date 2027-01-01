/** UC29 chapter 2 — pure mathematics for f2-1, f2-2, f2-3, f2-4, f2-5, f2-6, i2-1 and i2-2 (V, kΩ, mA, mW). */

export interface Bridge2 {
  V0: number
  R1: number
  R2: number
  R3: number
  R4: number
  R5: number
  /** Current source from ground (C) into node D, mA (0 for f2-1). */
  I1: number
}

/** Text-book bridge of f2-1 / f2-2. */
export const BRIDGE2: Bridge2 = { V0: 12, R1: 3, R2: 6, R3: 2, R4: 6, R5: 4, I1: 0 }

export interface Bridge2Solution {
  /** Conductance matrix and right-hand side of the node equations for B and D (A known = V0, C = ground). */
  matrix: [[number, number], [number, number]]
  rhs: [number, number]
  e1: number
  e2: number
  /** Element voltages v0..v5 (V) and currents i0..i5 (mA), associated reference directions. */
  v: number[]
  i: number[]
}

export function solveBridge2(c: Bridge2): Bridge2Solution {
  const g = [c.R1, c.R2, c.R3, c.R4, c.R5].map((r) => 1 / r)
  const [g1, g2, g3, g4, g5] = g
  const a = g1 + g2 + g3
  const d = g3 + g4 + g5
  const b = -g3
  const r1 = g1 * c.V0
  const r2 = g4 * c.V0 + c.I1
  const det = a * d - b * b
  const e1 = (r1 * d - b * r2) / det
  const e2 = (a * r2 - b * r1) / det
  const v = [c.V0, c.V0 - e1, e1, e1 - e2, c.V0 - e2, e2]
  const i = [0, v[1] * g1, v[2] * g2, v[3] * g3, v[4] * g4, v[5] * g5]
  i[0] = -(i[1] + i[4])
  return { matrix: [[a, b], [b, d]], rhs: [r1, r2], e1, e2, v, i }
}

export interface Thevenin {
  rTh: number
  vTh: number
  iN: number
}

/** V in series with R1 into node e, R2 from e to ground, current source I into e (mA). */
export function thevenin(V: number, R1: number, R2: number, I: number): Thevenin | null {
  const s = R1 + R2
  if (!(s > 0)) return null
  const rTh = (R1 * R2) / s
  const vTh = (V * R2) / s + I * rTh
  return { rTh, vTh, iN: rTh > 0 ? vTh / rTh : 0 }
}

export interface LoadPoint {
  v: number
  i: number
  p: number
  eff: number
}

/** Load R_L across the Thévenin equivalent: v, load current, load power (mW), efficiency R_L/(R_TH+R_L). */
export function loadPoint(vTh: number, rTh: number, rL: number): LoadPoint {
  const v = (vTh * rL) / (rTh + rL)
  return { v, i: v / rL, p: (v * v) / rL, eff: rL / (rTh + rL) }
}

export function pMax(vTh: number, rTh: number): number {
  return (vTh * vTh) / (4 * rTh)
}

/** f2-6 power curve for v_TH = 8 V, R_TH = 2/3 kΩ: P = 64 R_L / (2/3 + R_L)². */
export function powerF26(rL: number): number {
  const r = 2 / 3
  return (64 * rL) / ((r + rL) * (r + rL))
}

/** Network line of f2-5, current entering the network: i = (v − v_TH) / R_TH. */
export function networkI(v: number, vTh: number, rTh: number): number {
  return (v - vTh) / rTh
}

export interface Superposition {
  eV: number
  eI: number
  e: number
  /** Load power in R2, mW. */
  P: number
  /** Sum of the single-source powers. */
  S: number
  /** Cross term 2 e_V e_I / R2. */
  X: number
  PV: number
  PI: number
}

export function superposition(V: number, I: number, R1: number, R2: number): Superposition {
  const eV = (V * R2) / (R1 + R2)
  const eI = (I * R1 * R2) / (R1 + R2)
  const e = eV + eI
  const PV = (eV * eV) / R2
  const PI = (eI * eI) / R2
  return { eV, eI, e, P: (e * e) / R2, S: PV + PI, X: (2 * eV * eI) / R2, PV, PI }
}
