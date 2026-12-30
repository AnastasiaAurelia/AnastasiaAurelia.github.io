/**
 * UC11 chapter 9 — pure mathematics for f9-1 … f9-5, i9-1 and i9-2 (VaR and Expected Shortfall, the
 * Rockafellar–Uryasev function, subadditivity, margin periods of risk, netting networks).
 * No React; unit-tested in uc11-ch09-math.test.ts against the numbers of verification/ch09_verify.py.
 */

/* ───────────── f9-1: normal VaR and ES ───────────── */

export const BETA_95 = 0.95
/** Φ⁻¹(0.95). */
export const Z_95 = 1.6448536269514722

export const normalPdf = (x: number): number => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)

/** VaR and ES of a standard-normal loss at level 0.95 (in units of σ): ES = φ(VaR)/(1 − β). */
export function normalVarEs(): { var: number; es: number } {
  return { var: Z_95, es: normalPdf(Z_95) / (1 - BETA_95) }
}

/* ───────────── i9-1: the Rockafellar–Uryasev function ───────────── */

export const I91_LOSSES = [1, 2, 3, 4, 5, 6, 8, 10, 14, 20] as const
export const I91_BETA = 0.8
export const I91_VAR = 10
export const I91_ES = 17
export const I91_DEFAULT = 5

const TOL = 1e-9

/** F(α) = α + (1/(N(1 − β))) Σ [l_i − α]₊ (millions). */
export function ruF(alpha: number, losses: readonly number[] = I91_LOSSES, beta = I91_BETA): number {
  const c = 1 / (losses.length * (1 - beta))
  return alpha + c * losses.reduce((s, l) => s + Math.max(0, l - alpha), 0)
}

export interface RuState {
  f: number
  /** Number of losses strictly above α. */
  above: number
  /** Right-hand slope 1 − above/(N(1 − β)): the slope between kinks, and the right-hand one at a kink. */
  slope: number
  kink: { left: number; right: number } | null
  /** α strictly inside the flat minimum stretch (VaR, 14). */
  flat: boolean
  gap: number
}

export function ruState(alpha: number, losses: readonly number[] = I91_LOSSES, beta = I91_BETA): RuState {
  const k = Number((1 / (1 - beta) / losses.length).toFixed(12))
  const above = losses.filter((l) => l > alpha + TOL).length
  const geq = losses.filter((l) => l >= alpha - TOL).length
  const atKink = geq !== above
  const f = ruF(alpha, losses, beta)
  return {
    f,
    above,
    slope: 1 - above * k,
    kink: atKink ? { left: 1 - geq * k, right: 1 - above * k } : null,
    flat: alpha > I91_VAR + TOL && alpha < 14 - TOL,
    gap: f - I91_ES,
  }
}

/* ───────────── f9-2: subadditivity example ───────────── */

export interface Atom {
  loss: number
  prob: number
}

/** VaR_β of a discrete loss: the smallest loss x with P(L ≤ x) ≥ β. */
export function discreteVar(atoms: readonly Atom[], beta: number): number {
  const s = [...atoms].sort((a, b) => a.loss - b.loss)
  let cum = 0
  for (const a of s) {
    cum += a.prob
    if (cum >= beta - 1e-12) return a.loss
  }
  return s[s.length - 1].loss
}

/** ES_β of a discrete loss: the average of the worst (1 − β) of the probability mass. */
export function discreteEs(atoms: readonly Atom[], beta: number): number {
  const s = [...atoms].sort((a, b) => b.loss - a.loss)
  let need = 1 - beta
  let acc = 0
  for (const a of s) {
    const take = Math.min(a.prob, need)
    acc += take * a.loss
    need -= take
    if (need <= 1e-15) break
  }
  return acc / (1 - beta)
}

export const F92_A: Atom[] = [{ loss: 60, prob: 0.03 }, { loss: 0, prob: 0.97 }]
export const F92_AB: Atom[] = [
  { loss: 120, prob: 0.03 * 0.03 },
  { loss: 60, prob: 2 * 0.03 * 0.97 },
  { loss: 0, prob: 0.97 * 0.97 },
]

export function f92Numbers() {
  return {
    varA: discreteVar(F92_A, BETA_95),
    varAB: discreteVar(F92_AB, BETA_95),
    esA: discreteEs(F92_A, BETA_95),
    esAB: discreteEs(F92_AB, BETA_95),
  }
}

/* ───────────── f9-3: margin period of risk ───────────── */

export const F93 = { vm: 20, im: 4, endValue: 26.5, mpor: 10 } as const

/* ───────────── f9-4: novation to a CCP ───────────── */

/** Directed bilateral edges (from, to, size) A→B 30, B→C 50, C→D 20, D→A 40. */
export const F94_EDGES = [
  ['A', 'B', 30],
  ['B', 'C', 50],
  ['C', 'D', 20],
  ['D', 'A', 40],
] as const

export function f94Nets(): Record<string, number> {
  const n: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 }
  for (const [a, b, v] of F94_EDGES) {
    n[a] += v
    n[b] -= v
  }
  return n
}

/** Gross bilateral exposure of each node (sum of its edge sizes), total over nodes. */
export function f94Gross(): { per: Record<string, number>; total: number } {
  const per: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 }
  for (const [a, b, v] of F94_EDGES) {
    per[a] += v
    per[b] += v
  }
  return { per, total: Object.values(per).reduce((s, v) => s + v, 0) }
}

/* ───────────── i9-2: three-party cycle ───────────── */

export const I92_E = [3, 12, 7] as const
export const I92_DEFAULT = 0
export const I92_START_TOTAL = 22

export interface TriangleState {
  /** Positions e_AB, e_BC, e_CA after moving t units around the cycle. */
  pos: [number, number, number]
  total: number
  reduction: number
  reductionPct: number
  /** Net positions n_A, n_B, n_C. */
  nets: [number, number, number]
  lowerBound: number
  atOptimum: boolean
  atKink: boolean
}

export function triangle(t: number, e: readonly number[] = I92_E): TriangleState {
  const pos = [e[0] - t, e[1] - t, e[2] - t] as [number, number, number]
  const total = pos.reduce((s, v) => s + Math.abs(v), 0)
  const start = e.reduce((s, v) => s + Math.abs(v), 0)
  const nets: [number, number, number] = [pos[0] - pos[2], pos[1] - pos[0], pos[2] - pos[1]]
  const lowerBound = nets.reduce((s, v) => s + Math.max(0, v), 0)
  return {
    pos,
    total,
    reduction: start - total,
    reductionPct: ((start - total) / start) * 100,
    nets,
    lowerBound,
    atOptimum: Math.abs(total - lowerBound) < 1e-9,
    atKink: e.some((v) => Math.abs(v - t) < 1e-9),
  }
}

export const triangleTotal = (t: number): number => triangle(t).total

/* ───────────── f9-5: expected saving in a random network ───────────── */

/** 1 − 1/√(N − 1); 0 for N = 2. */
export function saving(n: number): number {
  return 1 - 1 / Math.sqrt(n - 1)
}

/** Smallest N reaching a given saving s: N − 1 = 1/(1 − s)². */
export function partiesFor(s: number): number {
  return 1 + Math.round(1 / (1 - s) ** 2)
}

export const F95_POINTS = [2, 3, 5, 10, 20, 25] as const
