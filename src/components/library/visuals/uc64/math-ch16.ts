/** Pure maths for UC64 chapter 16 (coding and software agents). */

// ---- i16-1: two-state cascading-failure chain ----
export interface ChainStats {
  /** Recovery rate used. */
  r: number
  lambda: number
  /** Stationary clean probability; 1 when p + r = 0 (the chain never leaves its start). */
  s: number
  /** Clean probability after n steps. */
  cn: number
  /** True when p + r = 0, so s is not evaluated by division. */
  frozen: boolean
}

/** λ = 1 − p − r, with float noise below 1e-12 snapped to 0 (so 1 − 0.1 − 0.9 reads as exactly 0). */
export function lambdaOf(p: number, r: number): number {
  const l = 1 - p - r
  return Math.abs(l) < 1e-12 ? 0 : l
}

/** c_k for k = 0..n by the recursion c_k = r + (1 − p − r) c_{k−1}, c_0 = 1. */
export function cleanCurve(p: number, r: number, n: number): [number, number][] {
  const out: [number, number][] = [[0, 1]]
  const lam = 1 - p - r
  let c = 1
  for (let k = 1; k <= n; k++) {
    c = r + lam * c
    out.push([k, c])
  }
  return out
}

/** Closed form c_n = s + (1 − s) λ^n (s = 1 when p + r = 0). */
export function chainStats(p: number, r: number, n: number): ChainStats {
  const lambda = lambdaOf(p, r)
  const frozen = p + r < 1e-12
  const s = frozen ? 1 : r / (p + r)
  const cn = frozen ? 1 : s + (1 - s) * lambda ** n
  return { r, lambda, s, cn, frozen }
}

// ---- i16-2: step-budget lab ----
export const CAPS = [10, 20, 30, 50, 75, 100] as const
export const BIN_COUNTS = [12, 18, 20, 15, 8, 4] as const
export const NEVER_RESOLVED = 23
export const TASKS = 100
export const CAP_DEFAULT = 30
export const COST_DEFAULT = 0.04

export interface CapRow {
  cap: number
  resolved: number
  rate: number
  steps: number
  cost: number
  /** null when cost per step is 0 (every cap costs nothing) — never a division by zero. */
  perResolved: number | null
}

export function capRow(cap: number, costPerStep: number): CapRow {
  let resolved = 0
  let steps = 0
  CAPS.forEach((top, i) => {
    if (top <= cap) {
      resolved += BIN_COUNTS[i]
      steps += top * BIN_COUNTS[i]
    }
  })
  steps += (TASKS - resolved) * cap
  const cost = steps * costPerStep
  return { cap, resolved, rate: resolved / TASKS, steps, cost, perResolved: costPerStep > 0 && resolved > 0 ? cost / resolved : null }
}

export const allCapRows = (costPerStep: number): CapRow[] => CAPS.map((c) => capRow(c, costPerStep))

/** Cap with the lowest cost per resolved task (steps per resolved task, so independent of the price); first on ties. */
export function bestCap(): number {
  let best: number = CAPS[0]
  let bestV = Infinity
  for (const c of CAPS) {
    const r = capRow(c, 1)
    const v = r.steps / r.resolved
    if (v < bestV - 1e-12) {
      bestV = v
      best = c
    }
  }
  return best
}
