/**
 * "The Unfair Advantage of Knowing More Than One Thing" — mathematical models.
 *
 * Line-by-line port of the private Python reference model (article workspace
 * articles/10-polymath-entrepreneur/verification/model.py). Parity is checked case by case against a
 * fixture generated FROM the Python model (src/lib/__tests__/fixtures/knowing-more-than-one-thing-parity.json).
 *
 * Conventions (identical to Python):
 * - Invalid input throws RangeError (Python: ValueError). Undefined results return null (Python: None).
 * - Named states are the Python strings (DIVISION_CHEAPER, COMPLEMENTS, COMBINE, AT_SEARCH_LIMIT, ...).
 * - Result objects keep the Python snake_case key names. Parameters are illustrative except Babbage's pin table.
 */

const EPS = 1e-12

/**
 * Babbage (1832/1835), On the Economy of Machinery and Manufactures, para. 178: English pins ("Elevens"), per pound.
 * [process, worker, hours to make 1 lb, cost in pence, daily wage in pence]. Babbage's own estimate (approximate).
 */
export const BABBAGE_PINS: ReadonlyArray<readonly [string, string, number, number, number]> = [
  ['Drawing wire', 'Man', 0.3636, 1.25, 39.0],
  ['Straightening the wire', 'Woman', 0.3, 0.284, 12.0],
  ['Straightening the wire', 'Girl', 0.3, 0.142, 6.0],
  ['Pointing', 'Man', 0.3, 1.775, 63.0],
  ['Pointing', 'Boy', 0.04, 0.0147, 4.5],
  ['Twisting and cutting the heads', 'Man', 0.04, 0.2103, 64.0],
  ['Heading', 'Woman', 4.0, 5.0, 15.0],
  ['Tinning or whitening', 'Man', 0.1071, 0.6666, 72.0],
  ['Tinning or whitening', 'Woman', 0.1071, 0.3333, 36.0],
  ['Papering', 'Woman', 2.1314, 3.1973, 18.0],
]

function check(cond: boolean, msg: string): void {
  if (!cond) throw new RangeError(msg)
}

function finite(...xs: unknown[]): boolean {
  return xs.every((x) => typeof x === 'number' && Number.isFinite(x))
}

const isInt = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x)
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0)
const prod = (xs: readonly number[]) => xs.reduce((a, b) => a * b, 1)

/* ----------------------------------------------------------------------- Model 1: Babbage's principle */

export type BabbageState = 'DIVISION_CHEAPER' | 'EQUAL' | 'SINGLE_CHEAPER'

export interface BabbageResult {
  total_hours: number
  divided_cost: number
  single_cost: number
  ratio: number
  low_skill_share: number | null
  state: BabbageState
}

/** Divided labour cost = sum(costs); one all-rounder paid single_rate for every hour = sum(hours) * single_rate. */
export function babbagePrinciple(hours: readonly number[], costs: readonly number[], single_rate: number): BabbageResult {
  check(
    Array.isArray(hours) && Array.isArray(costs) && hours.length >= 1 && hours.length === costs.length && hours.length <= 30,
    'hours and costs must be equal-length lists (1..30)',
  )
  check(hours.every((h) => finite(h) && h >= 0) && costs.every((c) => finite(c) && c >= 0), 'entries must be >= 0')
  check(finite(single_rate) && single_rate >= 0, 'single_rate must be >= 0')
  const H = sum(hours)
  const C = sum(costs)
  check(C > 0, 'total divided cost must be > 0')
  const single = H * single_rate
  const ratio = single / C
  let low = 0
  hours.forEach((h, i) => {
    if (h > 0 && costs[i] / h < 0.5 * single_rate) low += h
  })
  const state: BabbageState = ratio > 1 + 1e-12 ? 'DIVISION_CHEAPER' : ratio < 1 - 1e-12 ? 'SINGLE_CHEAPER' : 'EQUAL'
  return {
    total_hours: H,
    divided_cost: C,
    single_cost: single,
    ratio,
    low_skill_share: H > 0 ? low / H : null,
    state,
  }
}

/** Babbage's English pin table as the default scenario (all-rounder at 72 d a day over 12 hours = 6 d an hour). */
export function babbagePins(): BabbageResult {
  return babbagePrinciple(
    BABBAGE_PINS.map((r) => r[2]),
    BABBAGE_PINS.map((r) => r[3]),
    72.0 / 12.0,
  )
}

/* -------------------------------------------------------------------------------- Model 2: complementarity */

export type ComplementState = 'COMPLEMENTS' | 'UNRELATED' | 'SUBSTITUTES'
export type NetState = 'WORTH_LEARNING_BOTH' | 'INDIFFERENT' | 'SPECIALISE'

export interface CombinationResult {
  value: number
  synergy: number
  net_both: number
  net_only_a: number
  net_only_b: number
  marginal_b_given_a: number
  breakeven_gamma: number | null
  state: ComplementState
  net_state: NetState
}

/** V = alpha a + beta b + gamma a b; net = V - cost_a - cost_b; break-even gamma* vs the better single skill. */
export function combinationValue(
  a: number,
  b: number,
  alpha: number,
  beta: number,
  gamma: number,
  cost_a = 0.0,
  cost_b = 0.0,
): CombinationResult {
  check(finite(a, b, alpha, beta, gamma, cost_a, cost_b), 'inputs must be finite')
  check(a >= 0 && b >= 0 && cost_a >= 0 && cost_b >= 0, 'skill levels and costs must be >= 0')
  const V = alpha * a + beta * b + gamma * a * b
  const both = V - cost_a - cost_b
  const onlyA = alpha * a - cost_a
  const onlyB = beta * b - cost_b
  const bestSingle = Math.max(onlyA, onlyB)
  const tol = EPS * Math.max(1.0, Math.abs(both), Math.abs(bestSingle))
  const netState: NetState =
    both > bestSingle + tol ? 'WORTH_LEARNING_BOTH' : Math.abs(both - bestSingle) <= tol ? 'INDIFFERENT' : 'SPECIALISE'
  const state: ComplementState = gamma > 0 ? 'COMPLEMENTS' : gamma < 0 ? 'SUBSTITUTES' : 'UNRELATED'
  const base = alpha * a + beta * b - cost_a - cost_b
  const beGamma = a * b > 0 ? (bestSingle - base) / (a * b) : null
  return {
    value: V,
    synergy: gamma * a * b,
    net_both: both,
    net_only_a: onlyA,
    net_only_b: onlyB,
    marginal_b_given_a: beta + gamma * a,
    breakeven_gamma: beGamma,
    state,
    net_state: netState,
  }
}

/* --------------------------------------------------------------------------- Model 3: learning allocation */

export type AllocationState = 'SPECIALISE_A' | 'SPECIALISE_B' | 'SPECIALISE_EITHER' | 'INDIFFERENT' | 'COMBINE'

export interface AllocationResult {
  best_x: number
  share_a: number
  best_value: number
  value_all_a: number
  value_all_b: number
  frontier: [number, number][]
  state: AllocationState
}

/**
 * Split total_hours T between A (x) and B (T - x), skill s = h^curvature, V = pA sA + pB sB + gamma sA sB.
 * Optimum on a deterministic grid of grid + 1 points, ties toward the smallest k.
 */
export function learningAllocation(
  total_hours: number,
  price_a: number,
  price_b: number,
  curvature: number,
  gamma: number,
  grid = 2000,
): AllocationResult {
  check(finite(total_hours, price_a, price_b, curvature, gamma), 'inputs must be finite')
  check(
    total_hours > 0 && price_a >= 0 && price_b >= 0 && curvature > 0 && curvature <= 1.5 && gamma >= 0,
    'invalid domain',
  )
  check(isInt(grid) && grid >= 10 && grid <= 20000, 'grid must be an integer in [10, 20000]')

  const V = (x: number): number => {
    // clamp: T - x can be a tiny negative number in floating point; Python does the same
    const sa = Math.max(0.0, x) ** curvature
    const sb = Math.max(0.0, total_hours - x) ** curvature
    return price_a * sa + price_b * sb + gamma * sa * sb
  }
  let bestK = 0
  let bestV = V(0.0)
  for (let k = 1; k <= grid; k++) {
    const v = V((total_hours * k) / grid)
    if (v > bestV + 1e-12 * Math.max(1.0, Math.abs(bestV))) {
      bestK = k
      bestV = v
    }
  }
  const x = (total_hours * bestK) / grid
  const va = V(total_hours)
  const vb = V(0.0)
  const stride = Math.max(1, Math.floor(grid / 200))
  let valsMin = Infinity
  for (let k = 0; k <= grid; k += stride) valsMin = Math.min(valsMin, V((total_hours * k) / grid))
  const tol = 1e-9 * Math.max(1.0, Math.abs(bestV))
  let state: AllocationState
  if (bestV - valsMin <= tol) state = 'INDIFFERENT'
  else if ((bestK === 0 || bestK === grid) && Math.abs(va - vb) <= tol) state = 'SPECIALISE_EITHER'
  else state = bestK === 0 ? 'SPECIALISE_B' : bestK === grid ? 'SPECIALISE_A' : 'COMBINE'
  const frontier: [number, number][] = []
  for (let j = 0; j <= 100; j++) frontier.push([(total_hours * j) / 100, V((total_hours * j) / 100)])
  return { best_x: x, share_a: x / total_hours, best_value: bestV, value_all_a: va, value_all_b: vb, frontier, state }
}

/* ------------------------------------------------------------------------------- Model 4: recombination */

export interface RecombinationResult {
  pairs: number
  added_by_next: number
  depth_quality: number
  expected_fruitful: number
  limit: number | null
  share_of_limit: number | null
  state: 'DILUTION' | 'NO_DILUTION'
}

/** Exact integer binomial C(n, k) (Python math.comb). */
export function comb(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  const kk = Math.min(k, n - k)
  let r = 1
  for (let i = 1; i <= kk; i++) r = (r * (n - kk + i)) / i
  return Math.round(r)
}

/** Pairs C(n, 2); expected fruitful pairs = C(n, 2) p q(n)^2 with q = d/(d+h), d = H/n; ceiling p H^2/(2 h^2). */
export function recombination(
  n: number,
  p_fruitful: number,
  budget_hours = 0.0,
  half_depth_hours = 0.0,
): RecombinationResult {
  check(isInt(n) && n >= 0 && n <= 200, 'n must be an integer in [0, 200]')
  check(
    finite(p_fruitful, budget_hours, half_depth_hours) &&
      p_fruitful >= 0 &&
      p_fruitful <= 1 &&
      budget_hours >= 0 &&
      half_depth_hours >= 0,
    'invalid domain',
  )
  check(half_depth_hours === 0 || budget_hours > 0, 'dilution (half_depth_hours > 0) needs budget_hours > 0')

  const q = (m: number): number => {
    if (half_depth_hours === 0) return 1.0
    if (m === 0) return 0.0
    const d = budget_hours / m
    return d / (d + half_depth_hours)
  }
  const expected = (m: number): number => comb(m, 2) * p_fruitful * q(m) ** 2
  const limit = half_depth_hours > 0 ? (p_fruitful * budget_hours ** 2) / (2 * half_depth_hours ** 2) : null
  const e = expected(n)
  return {
    pairs: comb(n, 2),
    added_by_next: n,
    depth_quality: q(n),
    expected_fruitful: e,
    limit,
    share_of_limit: limit !== null && limit > 0 ? e / limit : null,
    state: half_depth_hours > 0 ? 'DILUTION' : 'NO_DILUTION',
  }
}

/* ------------------------------------------------------------------------------ Model 5: the weakest link */

export interface WeakestLinkResult {
  success: number
  gains: number[]
  best_index: number
  weakest_index: number
  average_quality: number
}

/** P = prod(q_i); gain from raising component i by improve_by (capped at 1). Ties -> lowest index. */
export function weakestLink(qualities: readonly number[], improve_by = 0.1): WeakestLinkResult {
  check(Array.isArray(qualities) && qualities.length >= 1 && qualities.length <= 10, 'qualities must be a list of 1..10')
  check(qualities.every((q) => finite(q) && q >= 0 && q <= 1), 'qualities must be in [0, 1]')
  check(finite(improve_by) && improve_by >= 0 && improve_by <= 1, 'improve_by must be in [0, 1]')
  const P = prod(qualities)
  const gains: number[] = []
  for (let i = 0; i < qualities.length; i++) {
    const q2 = [...qualities]
    q2[i] = Math.min(1.0, q2[i] + improve_by)
    gains.push(prod(q2) - P)
  }
  let best = 0
  for (let i = 1; i < gains.length; i++) if (gains[i] > gains[best]) best = i
  let weakest = 0
  for (let i = 1; i < qualities.length; i++) if (qualities[i] < qualities[weakest]) weakest = i
  return { success: P, gains, best_index: best, weakest_index: weakest, average_quality: sum(qualities) / qualities.length }
}

/* ----------------------------------------------------------------- Model 6: specialists and the integrator */

export type TeamState = 'LIMITED' | 'NO_COORDINATION_LIMIT' | 'AT_SEARCH_LIMIT'

export interface TeamResult {
  value: number
  channels: number
  best_n: number | null
  best_value: number | null
  n_star_continuous: number | null
  state: TeamState
}

/**
 * V(n) = n d - (1 - iota) c n(n-1)/2 - (integrator_cost if iota > 0 else 0). Best integer n in 1..200 (ties -> smaller n).
 * AT_SEARCH_LIMIT (Phase A): best = 200 while the continuous optimum exceeds 200.5.
 */
export function teamValue(
  n: number,
  depth_value: number,
  channel_cost: number,
  integrator_reduction = 0.0,
  integrator_cost = 0.0,
): TeamResult {
  check(isInt(n) && n >= 1 && n <= 200, 'n must be an integer in [1, 200]')
  check(finite(depth_value, channel_cost, integrator_reduction, integrator_cost), 'inputs must be finite')
  check(
    depth_value >= 0 && channel_cost >= 0 && integrator_reduction >= 0 && integrator_reduction <= 1 && integrator_cost >= 0,
    'invalid domain',
  )
  const ce = (1 - integrator_reduction) * channel_cost
  const fixed = integrator_reduction > 0 ? integrator_cost : 0.0
  const V = (m: number): number => m * depth_value - (ce * m * (m - 1)) / 2 - fixed
  const channels = Math.floor((n * (n - 1)) / 2)
  if (ce <= 0) {
    return { value: V(n), channels, best_n: null, best_value: null, n_star_continuous: null, state: 'NO_COORDINATION_LIMIT' }
  }
  let best = 1
  for (let m = 2; m <= 200; m++) if (V(m) > V(best)) best = m
  const nstar = depth_value / ce + 0.5
  const state: TeamState = best === 200 && nstar > 200.5 ? 'AT_SEARCH_LIMIT' : 'LIMITED'
  return { value: V(n), channels, best_n: best, best_value: V(best), n_star_continuous: nstar, state }
}

/* ------------------------------------------------------------------------------ Phase A additions */

export type HubState = 'HUB_CHEAPER' | 'EQUAL' | 'MESH_CHEAPER'

export interface HubVsMeshResult {
  mesh_cost: number
  hub_cost: number
  integrators: number
  break_even_n: number | null
  state: HubState
}

/** Hub vs full mesh (Equation 8): C_mesh = c n(n-1)/2; C_hub = c_h n + m F + c m(m-1)/2, m = ceil(n/K) (1 without a span). */
export function hubVsMesh(
  n: number,
  channel_cost: number,
  hub_cost_per_member: number,
  integrator_fixed_cost: number,
  span: number | null = null,
): HubVsMeshResult {
  check(isInt(n) && n >= 1 && n <= 500, 'n must be an integer in [1, 500]')
  check(
    finite(channel_cost, hub_cost_per_member, integrator_fixed_cost) &&
      channel_cost >= 0 &&
      hub_cost_per_member >= 0 &&
      integrator_fixed_cost >= 0,
    'invalid input',
  )
  check(span === null || (isInt(span) && span >= 2), 'span must be an integer >= 2')

  const costs = (k: number): [number, number, number] => {
    const m = span === null ? 1 : Math.ceil(k / span)
    return [
      (channel_cost * k * (k - 1)) / 2,
      hub_cost_per_member * k + m * integrator_fixed_cost + (channel_cost * m * (m - 1)) / 2,
      m,
    ]
  }
  const [mesh, hub, m] = costs(n)
  let be: number | null = null
  for (let k = 1; k <= 500; k++) {
    const [a, b] = costs(k)
    if (b < a - 1e-12) {
      be = k
      break
    }
  }
  const state: HubState = hub < mesh - 1e-12 ? 'HUB_CHEAPER' : Math.abs(hub - mesh) <= 1e-12 ? 'EQUAL' : 'MESH_CHEAPER'
  return { mesh_cost: mesh, hub_cost: hub, integrators: m, break_even_n: be, state }
}

export type ScaleState = 'DIVISION_CHEAPER' | 'EQUAL' | 'ALL_ROUNDER_CHEAPER'

export interface BabbageScaleResult {
  divided_cost_per_lb: number
  all_rounder_cost_per_lb: number
  specialists: number
  all_rounders: number
  state: ScaleState
}

/** Division of labour needs scale (Babbage para 204): whole workers, a working day of day_hours. Illustrative assumptions. */
export function babbageScale(pounds_per_day: number, day_hours = 12.0, single_daily_wage = 72.0): BabbageScaleResult {
  check(
    finite(pounds_per_day, day_hours, single_daily_wage) && pounds_per_day > 0 && day_hours > 0 && single_daily_wage >= 0,
    'invalid input',
  )
  const Q = pounds_per_day
  const workers = BABBAGE_PINS.map((r) => Math.ceil((Q * r[2]) / day_hours - 1e-12))
  const divided = sum(workers.map((w, i) => w * BABBAGE_PINS[i][4])) / Q
  const H = sum(BABBAGE_PINS.map((r) => r[2]))
  const allr = Math.ceil((Q * H) / day_hours - 1e-12)
  const single = (allr * single_daily_wage) / Q
  const state: ScaleState =
    divided < single - 1e-12 ? 'DIVISION_CHEAPER' : Math.abs(divided - single) <= 1e-12 ? 'EQUAL' : 'ALL_ROUNDER_CHEAPER'
  return {
    divided_cost_per_lb: divided,
    all_rounder_cost_per_lb: single,
    specialists: sum(workers),
    all_rounders: allr,
    state,
  }
}

/** Ramo's parallel approaches: P(at least one of `attempts` independent tries succeeds) = 1 - (1 - q)^attempts. */
export function parallelSuccess(q: number, attempts: number): number {
  check(finite(q) && q >= 0 && q <= 1 && isInt(attempts) && attempts >= 1, 'invalid input')
  return 1 - (1 - q) ** attempts
}
