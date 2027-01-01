/** UC29 chapter 3 — pure mathematics for f3-2, f3-4, i3-1 (noise margins) and i3-2 (SR gate design). V, kΩ, mW. */

export interface Thresholds {
  vol: number
  vil: number
  vih: number
  voh: number
}

export const THRESH_DEFAULT: Thresholds = { vol: 0.5, vil: 0.9, vih: 4.1, voh: 4.5 }

export const validOrder = (t: Thresholds): boolean => t.vol < t.vil && t.vil < t.vih && t.vih < t.voh

export function margins(t: Thresholds) {
  const nml = t.vil - t.vol
  const nmh = t.voh - t.vih
  return { nml, nmh, bound: Math.min(nml, nmh) }
}

/** The fixed bit sequence of i3-1. */
export const BITS = [0, 1, 0, 1, 1, 0, 0, 1] as const

export type Decision = '0' | '1' | '?'
export type Quality = 'worst' | 'ideal'

export interface BitResult {
  bit: number
  sent: number
  noise: number
  received: number
  decision: Decision
  /** Received voltage sits exactly on the receiver threshold (not guaranteed either way). */
  boundary: boolean
  correct: boolean
}

/** S model of f3-2: the inverter output for V_S = 5 V and V_T = 1 V. */
export function inverterS(vin: number, vS = 5, vT = 1): number {
  return vin < vT ? vS : 0
}

const EPS = 1e-9

/** Adversarial noise: every 1 receives −A, every 0 receives +A. */
export function runBits(t: Thresholds, A: number, quality: Quality): BitResult[] {
  return BITS.map((bit) => {
    const sent = bit === 1 ? (quality === 'worst' ? t.voh : 5) : quality === 'worst' ? t.vol : 0
    const noise = bit === 1 ? -A : A
    const received = sent + noise
    const decision: Decision = received < t.vil - EPS ? '0' : received > t.vih + EPS ? '1' : '?'
    const boundary = Math.abs(received - t.vil) <= EPS || Math.abs(received - t.vih) <= EPS
    return { bit, sent, noise, received, decision, boundary, correct: decision === String(bit) }
  })
}

export type GateKind = 'inverter' | 'nand' | 'nor'

export interface GateInput {
  kind: GateKind
  /** Number of inputs (1 for the inverter). */
  n: number
  vS: number
  rOn: number
  rL: number
  vT: number
  spec: Thresholds
}

export const GATE_DEFAULT: GateInput = { kind: 'inverter', n: 2, vS: 5, rOn: 1, rL: 10, vT: 1, spec: THRESH_DEFAULT }

export const inputsOf = (kind: GateKind, n: number): number => (kind === 'inverter' ? 1 : n)

/** Worst-case (largest) conducting pull-down resistance, kΩ. */
export function worstPulldown(kind: GateKind, n: number, rOn: number): number {
  return kind === 'nand' ? n * rOn : rOn
}

/** Output of the divider R_L / R_pd, volts. */
export function divider(vS: number, rL: number, rPd: number): number {
  return (vS * rPd) / (rL + rPd)
}

/** Pull-down resistance for one input pattern (bit k of `mask` = input k is 1), or null if the output is pulled high. */
export function pulldownFor(kind: GateKind, n: number, rOn: number, mask: number): number | null {
  const m = inputsOf(kind, n)
  const ones = Array.from({ length: m }, (_, k) => (mask >> k) & 1).reduce((a, b) => a + b, 0)
  if (kind === 'inverter') return ones === 1 ? rOn : null
  if (kind === 'nand') return ones === m ? m * rOn : null
  return ones === 0 ? null : rOn / ones
}

export interface GateAnalysis {
  rPd: number
  vLow: number
  vHigh: number
  pLow: number
  /** R_L,min = R_pd (V_S / V_OL − 1); null when V_OL ≤ 0. */
  rLMin: number | null
  checks: { threshold: boolean; supply: boolean; low: boolean }
  specOk: boolean
  /** Output for every input pattern 0 … 2^m − 1. */
  rows: { mask: number; inputs: number[]; vOut: number; pd: number | null }[]
}

export function analyseGate(g: GateInput): GateAnalysis {
  const m = inputsOf(g.kind, g.n)
  const rPd = worstPulldown(g.kind, g.n, g.rOn)
  const vLow = divider(g.vS, g.rL, rPd)
  const t = g.spec
  const rows = Array.from({ length: 2 ** m }, (_, mask) => {
    const pd = pulldownFor(g.kind, g.n, g.rOn, mask)
    return { mask, inputs: Array.from({ length: m }, (_, k) => (mask >> k) & 1), pd, vOut: pd === null ? g.vS : divider(g.vS, g.rL, pd) }
  })
  return {
    rPd,
    vLow,
    vHigh: g.vS,
    pLow: (g.vS * g.vS) / (g.rL + rPd),
    rLMin: t.vol > 0 ? rPd * (g.vS / t.vol - 1) : null,
    checks: { threshold: t.vil <= g.vT && g.vT <= t.vih, supply: g.vS >= t.voh, low: vLow <= t.vol },
    specOk: t.vol > 0 && validOrder(t),
    rows,
  }
}
