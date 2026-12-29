/**
 * f19-6 — 600 runs of the certainty-equivalent MPC experiment (chapter 19, section 19.15). Generated once with
 * numpy default_rng(19) (x0 first, then the disturbances; the same samples for both policies) by the chapter's
 * verification script; the saturated-LQ and CE-MPC policies are run on the 20-step horizon with |u| ≤ 0.5.
 * `counts[i]` is the number of runs with total cost J in [20 i, 20 (i + 1)) for i = 0 … 29; the last entry counts J ≥ 600.
 */
export interface CostHistogram {
  counts: number[]
  mean: number
  median: number
  max: number
}

export const BIN_WIDTH = 20
export const OVERFLOW_AT = 600
/** Exact optimal cost without the input limit: tr P_0 + q_0. */
export const J_RELAX = 41.81353175485215

export const SATURATED_LQ: CostHistogram = {
  counts: [22, 120, 85, 59, 38, 27, 26, 20, 16, 16, 11, 7, 8, 8, 6, 5, 9, 2, 5, 5, 4, 5, 2, 8, 2, 10, 4, 4, 2, 2, 62],
  mean: 248.25522777434142,
  median: 85.72920120370615,
  max: 3213.7961940982304,
}

export const CE_MPC: CostHistogram = {
  counts: [24, 120, 96, 69, 51, 24, 25, 21, 14, 13, 9, 7, 3, 8, 5, 5, 8, 2, 5, 3, 9, 6, 4, 2, 5, 2, 1, 4, 1, 3, 51],
  mean: 206.36234607450876,
  median: 76.05969271776388,
  max: 2604.086055282713,
}
