/** Pure maths for UC64 chapter 13 (evaluation fundamentals and benchmark design). */

// ---- i13-1: turn cap ----
/** Turns each of the ten tasks needs; Infinity = never solved at any cap. */
export const TASK_TURNS: number[] = [3, 5, 5, 7, 8, 12, 15, 22, 40, Infinity]
export const CAP_DEFAULT = 20
export const TOKENS_DEFAULT = 2500

export interface CapStats {
  solved: number
  score: number
  meanTurns: number
  meanTokens: number
  /** null when no task is solved (cost per solved task is undefined). */
  costPerSolved: number | null
}

export function capStats(T: number, tokensPerTurn: number, turns: number[] = TASK_TURNS): CapStats {
  const n = turns.length
  const solved = turns.filter((t) => t <= T).length
  const score = solved / n
  const meanTurns = turns.reduce((s, t) => s + Math.min(t, T), 0) / n
  const meanTokens = meanTurns * tokensPerTurn
  return { solved, score, meanTurns, meanTokens, costPerSolved: solved === 0 ? null : meanTokens / score }
}

/** Score as a function of the cap, drawn as a staircase over [0, tMax]. */
export function scoreStairs(tMax: number, turns: number[] = TASK_TURNS): [number, number][] {
  const n = turns.length
  const steps = [...new Set(turns.filter((t) => Number.isFinite(t) && t <= tMax))].sort((a, b) => a - b)
  const pts: [number, number][] = [[0, 0]]
  let prev = 0
  for (const t of steps) {
    pts.push([t, prev])
    prev = turns.filter((x) => x <= t).length / n
    pts.push([t, prev])
  }
  pts.push([tMax, prev])
  return pts
}

/** Mean turns used as a function of the cap, sampled at every integer cap from 0 to tMax. */
export function meanTurnsCurve(tMax: number, turns: number[] = TASK_TURNS): [number, number][] {
  return Array.from({ length: tMax + 1 }, (_, T) => [T, turns.reduce((s, t) => s + Math.min(t, T), 0) / turns.length] as [number, number])
}

// ---- i13-2: noise in a gap ----
/** Error function (series for small |x|, continued fraction for the tail); accurate to about 1e-12. */
export function erf(x: number): number {
  const a = Math.abs(x)
  let v: number
  if (a <= 3) {
    let term = a
    let sum = a
    for (let n = 1; n < 80; n++) {
      term *= (-a * a) / n
      sum += term / (2 * n + 1)
    }
    v = (2 / Math.sqrt(Math.PI)) * sum
  } else {
    let t = a
    for (let k = 60; k >= 1; k--) t = a + k / 2 / t
    v = 1 - Math.exp(-a * a) / (Math.sqrt(Math.PI) * t)
  }
  return x < 0 ? -v : v
}

/** Standard normal CDF. */
export const normalCdf = (z: number): number => 0.5 * (1 + erf(z / Math.SQRT2))

export interface GapStats {
  se1: number
  se2: number
  d: number
  seD: number
  /** null when the standard error of the gap is 0 and the gap is not 0. */
  z: number | null
  pValue: number | null
  lo: number
  hi: number
  /** null when there is no gap to detect or the variance is 0. */
  requiredN: number | null
  zeroVariance: boolean
  within: boolean | null
}

export function gapStats(n: number, p1: number, p2: number): GapStats {
  const v1 = p1 * (1 - p1)
  const v2 = p2 * (1 - p2)
  const se1 = Math.sqrt(v1 / n)
  const se2 = Math.sqrt(v2 / n)
  const d = p1 - p2
  const seD = Math.sqrt(se1 * se1 + se2 * se2)
  const noGap = Math.abs(d) < 1e-12
  const z = noGap ? 0 : seD === 0 ? null : d / seD
  const pValue = z === null ? null : 2 * (1 - normalCdf(Math.abs(z)))
  const num = 1.96 * 1.96 * (v1 + v2)
  const requiredN = noGap || num === 0 ? null : Math.ceil(num / (d * d) - 1e-9)
  return {
    se1,
    se2,
    d,
    seD,
    z,
    pValue,
    lo: d - 1.96 * seD,
    hi: d + 1.96 * seD,
    requiredN,
    zeroVariance: v1 === 0 || v2 === 0,
    within: z === null ? null : Math.abs(z) < 1.96,
  }
}
