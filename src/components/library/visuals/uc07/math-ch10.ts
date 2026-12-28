/**
 * UC07 chapter 10 — pure maths for the travelling-salesman figures: Manhattan instances A and B, tour length,
 * nearest-neighbour and cheapest-insertion construction, 2-exchange moves, the MST-based lower bound, exhaustive
 * 2-opt statistics (5040 starts), the factorial growth chart and simulated-annealing quantities.
 * Cities are numbered 1..8; a tour is an array of the 8 cities in visiting order (closing arc implied).
 */

export type City = [number, number]
export type Instance = City[] // index c − 1 holds the coordinates of city c
export type InstanceKey = 'A' | 'B'

export const INSTANCES: Record<InstanceKey, Instance> = {
  A: [[2, 1], [4, 1], [7, 7], [7, 6], [12, 3], [1, 7], [0, 6], [6, 0]],
  B: [[12, 1], [7, 4], [0, 0], [2, 7], [12, 5], [5, 0], [4, 7], [12, 3]],
}
export const OPTIMAL_TOUR: Record<InstanceKey, number[]> = { A: [1, 2, 8, 5, 4, 3, 6, 7], B: [1, 6, 3, 4, 7, 2, 5, 8] }
export const OPTIMAL_LENGTH: Record<InstanceKey, number> = { A: 38, B: 40 }
export const LOWER_BOUND: Record<InstanceKey, number> = { A: 38, B: 39 }
export const CITY_COUNT = 8

/** Manhattan distance between cities a and b (1-based). */
export const dist = (inst: Instance, a: number, b: number): number => Math.abs(inst[a - 1][0] - inst[b - 1][0]) + Math.abs(inst[a - 1][1] - inst[b - 1][1])

/** Length of the closed tour (all arcs including the closing one). */
export function tourLength(inst: Instance, tour: number[]): number {
  let s = 0
  for (let i = 0; i < tour.length; i++) s += dist(inst, tour[i], tour[(i + 1) % tour.length])
  return s
}

/** Arcs (a, b) of the closed tour in order, with their lengths. */
export function tourArcs(inst: Instance, tour: number[]): { from: number; to: number; len: number }[] {
  return tour.map((c, i) => {
    const d = tour[(i + 1) % tour.length]
    return { from: c, to: d, len: dist(inst, c, d) }
  })
}

/** Nearest-neighbour tour from `start` (ties by smaller city index). */
export function nearestNeighbor(inst: Instance, start: number): number[] {
  const tour = [start]
  while (tour.length < inst.length) {
    let best = -1
    let bd = Infinity
    for (let c = 1; c <= inst.length; c++) {
      if (tour.includes(c)) continue
      const d = dist(inst, tour[tour.length - 1], c)
      if (d < bd) {
        bd = d
        best = c
      }
    }
    tour.push(best)
  }
  return tour
}

export interface InsertionStep {
  city: number
  cost: number
}

/** Cheapest insertion from the pair (a, b): ties by smaller city index, then by first position along the tour. */
export function cheapestInsertion(inst: Instance, a: number, b: number): { tour: number[]; steps: InsertionStep[] } {
  const tour = a === b ? [a] : [a, b]
  const steps: InsertionStep[] = []
  while (tour.length < inst.length) {
    let best: { cost: number; city: number; pos: number } | null = null
    for (let k = 1; k <= inst.length; k++) {
      if (tour.includes(k)) continue
      for (let p = 0; p < tour.length; p++) {
        const i = tour[p]
        const j = tour[(p + 1) % tour.length]
        const cost = dist(inst, i, k) + dist(inst, k, j) - dist(inst, i, j)
        if (best === null || cost < best.cost) best = { cost, city: k, pos: p }
      }
    }
    if (!best) break
    tour.splice(best.pos + 1, 0, best.city)
    steps.push({ city: best.city, cost: best.cost })
  }
  return { tour, steps }
}

export interface Move {
  i: number
  j: number
  /** Delta = c(t_i, t_j) + c(t_{i+1}, t_{j+1}) − c(t_i, t_{i+1}) − c(t_j, t_{j+1}) */
  delta: number
  /** the two deleted arcs and the two added arcs, as city pairs */
  removed: [[number, number], [number, number]]
  added: [[number, number], [number, number]]
}

/** All valid 2-exchange moves (0 ≤ i < j ≤ n−1, j ≥ i+2, not (0, n−1)), in scan order i then j. */
export function twoExchangeMoves(inst: Instance, tour: number[]): Move[] {
  const n = tour.length
  const out: Move[] = []
  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue
      const ti = tour[i]
      const ti1 = tour[i + 1]
      const tj = tour[j]
      const tj1 = tour[(j + 1) % n]
      out.push({
        i,
        j,
        delta: dist(inst, ti, tj) + dist(inst, ti1, tj1) - dist(inst, ti, ti1) - dist(inst, tj, tj1),
        removed: [[ti, ti1], [tj, tj1]],
        added: [[ti, tj], [ti1, tj1]],
      })
    }
  }
  return out
}

/** Reverse tour[i+1..j] (the 2-exchange). */
export function applyMove(tour: number[], i: number, j: number): number[] {
  return [...tour.slice(0, i + 1), ...tour.slice(i + 1, j + 1).reverse(), ...tour.slice(j + 1)]
}

export const firstImproving = (moves: Move[]): Move | null => moves.find((m) => m.delta < 0) ?? null

/** Most negative Delta (ties: first in scan order); null when no move improves. */
export function bestMove(moves: Move[]): Move | null {
  let best: Move | null = null
  for (const m of moves) if (m.delta < 0 && (best === null || m.delta < best.delta)) best = m
  return best
}

/** Moves sorted by Delta ascending (stable: ties keep scan order). */
export const sortedMoves = (moves: Move[]): Move[] => moves.map((m, k) => ({ m, k })).sort((a, b) => a.m.delta - b.m.delta || a.k - b.k).map((x) => x.m)

/** Minimum spanning tree length of a vertex subset (Prim). */
export function mstLength(inst: Instance, cities: number[]): number {
  if (cities.length < 2) return 0
  const inTree = new Set([cities[0]])
  let total = 0
  while (inTree.size < cities.length) {
    let bd = Infinity
    let bv = -1
    for (const a of inTree) {
      for (const b of cities) {
        if (inTree.has(b)) continue
        const d = dist(inst, a, b)
        if (d < bd) {
          bd = d
          bv = b
        }
      }
    }
    inTree.add(bv)
    total += bd
  }
  return total
}

/** Lower bound: max over v of (MST of the other cities + the two cheapest arcs at v). */
export function mstLowerBound(inst: Instance): number {
  let best = 0
  for (let v = 1; v <= inst.length; v++) {
    const others = Array.from({ length: inst.length }, (_, k) => k + 1).filter((c) => c !== v)
    const two = others.map((c) => dist(inst, v, c)).sort((a, b) => a - b)
    best = Math.max(best, mstLength(inst, others) + two[0] + two[1])
  }
  return best
}

/** Certified gap (length − LB)/LB as a percentage with one decimal (from integers; '0.0%' when LB is 0). */
export const certifiedGapPercent = (length: number, lb: number): string => (lb > 0 ? `${(Math.round(((length - lb) / lb) * 1000) / 10).toFixed(1)}%` : '0.0%')

/** First-improvement 2-opt to a local optimum. */
export function twoOpt(inst: Instance, start: number[]): number[] {
  let t = start
  for (;;) {
    const m = firstImproving(twoExchangeMoves(inst, t))
    if (!m) return t
    t = applyMove(t, m.i, m.j)
  }
}

export function permutations<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items.slice()]
  const out: T[][] = []
  items.forEach((x, k) => {
    for (const rest of permutations([...items.slice(0, k), ...items.slice(k + 1)])) out.push([x, ...rest])
  })
  return out
}

/** 2-opt from every starting tour (1, p), p a permutation of 2..8: histogram of final lengths and the mean start length. */
export function twoOptStatistics(inst: Instance): { counts: [number, number][]; total: number; meanStart: number } {
  const starts = permutations([2, 3, 4, 5, 6, 7, 8]).map((p) => [1, ...p])
  const hist = new Map<number, number>()
  let sum = 0
  for (const s of starts) {
    sum += tourLength(inst, s)
    const f = tourLength(inst, twoOpt(inst, s))
    hist.set(f, (hist.get(f) ?? 0) + 1)
  }
  return { counts: [...hist.entries()].sort((a, b) => a[0] - b[0]), total: starts.length, meanStart: sum / starts.length }
}

/* ───────────── figure 10.2–10.4 fixed data ───────────── */

/** Panel 1 of f10-2: nearest neighbour from city 1; panel 3 / the optimal cycle. */
export const F102_NN = nearestNeighbor(INSTANCES.A, 1)
export const F102_INSERTION = cheapestInsertion(INSTANCES.A, 1, 2)
/** f10-3: tour T0 and the move i = 2, j = 6 */
export const F103_T0 = [1, 2, 8, 4, 3, 6, 7, 5]
export const F103_MOVE = { i: 2, j: 6 }

/** Facility location (f10-4): customers are also the candidate sites. */
export const SITES: City[] = [[2, 4], [1, 2], [1, 3], [7, 3], [10, 3], [3, 0], [7, 0], [6, 3]]
export const siteDist = (a: number, b: number): number => Math.abs(SITES[a - 1][0] - SITES[b - 1][0]) + Math.abs(SITES[a - 1][1] - SITES[b - 1][1])
/** Each customer to its nearest open facility (ties by smaller site number). */
export function assignCustomers(open: number[]): { customer: number; site: number; d: number }[] {
  return SITES.map((_, k) => {
    const c = k + 1
    let site = open[0]
    for (const f of open) if (siteDist(c, f) < siteDist(c, site)) site = f
    return { customer: c, site, d: siteDist(c, site) }
  })
}
export const totalAssignment = (open: number[]): number => assignCustomers(open).reduce((s, a) => s + a.d, 0)

/* ───────────── f10-1: growth of the number of tours ───────────── */

/** log10((n−1)!/2) */
export function log10Tours(n: number): number {
  let s = 0
  for (let k = 2; k <= n - 1; k++) s += Math.log10(k)
  return s - Math.log10(2)
}
export const log10Cubic = (n: number): number => 3 * Math.log10(n)
export const log10Power15 = (n: number): number => 2 + 15 * Math.log10(n)
export const ONE_DAY_TOURS = 1e9 * 86400
/** Time to check all tours at 10^9 per second, in seconds. */
export const searchSeconds = (n: number): number => 10 ** log10Tours(n) / 1e9
/** Smallest n with n! > 100 n^15. */
export function factorialPassesPower(): number {
  let lf = 0
  for (let n = 1; n <= 200; n++) {
    lf += Math.log10(n)
    if (lf > 2 + 15 * Math.log10(n)) return n
  }
  return -1
}

/** "44 s", "1.9 years", "9.8 million years" style durations for f10-1. */
export function humanDuration(seconds: number): string {
  if (seconds < 120) return `${seconds < 10 ? seconds.toFixed(1) : Math.round(seconds)} s`
  const years = seconds / (365.25 * 86400)
  if (years < 1) return `${(seconds / 86400).toFixed(1)} days`
  if (years < 1e6) return `${years < 10 ? years.toFixed(1) : Math.round(years)} years`
  return `${(years / 1e6).toFixed(1)} million years`
}

/* ───────────── i10-2: simulated annealing ───────────── */

export const acceptProbability = (delta: number, T: number): number => (T > 0 ? Math.exp(-delta / T) : 0)

export interface Cooling {
  /** number of iterations: smallest K with T0 f^K < Tend (0 when T0 ≤ Tend) */
  K: number
  noCooling: boolean
  verySlow: boolean
}

export function coolingSchedule(T0: number, f: number, Tend: number): Cooling {
  const verySlow = Math.abs(1 - f) < 0.0005
  if (!(T0 > Tend)) return { K: 0, noCooling: true, verySlow }
  if (!(f > 0 && f < 1)) return { K: 0, noCooling: false, verySlow }
  let K = Math.ceil(Math.log(Tend / T0) / Math.log(f))
  while (T0 * f ** K >= Tend) K++
  while (K > 0 && T0 * f ** (K - 1) < Tend) K--
  return { K, noCooling: false, verySlow }
}

export const temperatureAt = (T0: number, f: number, k: number): number => T0 * f ** k

/**
 * First iteration at which p(Δ, T_k) < 0.05 (T_k below Δ/ln 20); 0 when p is already below 5 % at T0 (Δ/ln 20 ≥ T0).
 * `withinSchedule` is false when the schedule stops (T < T_end) before that happens.
 */
export function firstBelowFive(delta: number, T0: number, f: number, K: number): { k: number; alreadyBelow: boolean; thresholdT: number; withinSchedule: boolean } {
  const thresholdT = delta / Math.log(20)
  if (thresholdT >= T0) return { k: 0, alreadyBelow: true, thresholdT, withinSchedule: true }
  if (!(f > 0 && f < 1)) return { k: 0, alreadyBelow: false, thresholdT, withinSchedule: false }
  let k = Math.ceil(Math.log(thresholdT / T0) / Math.log(f))
  while (T0 * f ** k >= thresholdT) k++
  while (k > 0 && T0 * f ** (k - 1) < thresholdT) k--
  return { k, alreadyBelow: false, thresholdT, withinSchedule: k <= K }
}

/** Iterations whose acceptance probability lies in [0.05, 0.60], as an inclusive range clipped to [0, K] (null if empty). */
export function plausibleBand(delta: number, T0: number, f: number, K: number): [number, number] | null {
  if (!(f > 0 && f < 1)) return null
  const tHigh = delta / Math.log(1 / 0.6) // p = 0.6
  const tLow = delta / Math.log(20) // p = 0.05
  if (tLow > T0) return null // p is below 5 % already at T0: no iteration in the band
  const kFrom = tHigh >= T0 ? 0 : Math.ceil(Math.log(tHigh / T0) / Math.log(f))
  const kTo = Math.floor(Math.log(tLow / T0) / Math.log(f))
  const a = Math.max(0, kFrom)
  const b = Math.min(K, kTo)
  return a <= b ? [a, b] : null
}
