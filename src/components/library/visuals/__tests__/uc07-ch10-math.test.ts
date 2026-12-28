import { describe, expect, it } from 'vitest'
import {
  F102_INSERTION,
  F102_NN,
  F103_MOVE,
  F103_T0,
  INSTANCES,
  OPTIMAL_TOUR,
  acceptProbability,
  applyMove,
  assignCustomers,
  bestMove,
  certifiedGapPercent,
  cheapestInsertion,
  coolingSchedule,
  dist,
  factorialPassesPower,
  firstBelowFive,
  firstImproving,
  humanDuration,
  log10Power15,
  log10Tours,
  mstLowerBound,
  nearestNeighbor,
  plausibleBand,
  searchSeconds,
  sortedMoves,
  totalAssignment,
  tourLength,
  twoExchangeMoves,
  twoOptStatistics,
} from '../uc07/math-ch10'

const A = INSTANCES.A
const B = INSTANCES.B

describe('UC07 ch10: tours (Python parity)', () => {
  it('optimal tours and lengths', () => {
    expect(tourLength(A, OPTIMAL_TOUR.A)).toBe(38)
    expect(tourLength(B, OPTIMAL_TOUR.B)).toBe(40)
    expect(dist(A, 1, 2)).toBe(2)
  })
  it('nearest neighbour from city 1', () => {
    expect(F102_NN).toEqual([1, 2, 8, 4, 3, 6, 7, 5])
    expect(tourLength(A, F102_NN)).toBe(48)
    expect(nearestNeighbor(B, 1)).toEqual([1, 8, 5, 2, 6, 3, 4, 7])
    expect(tourLength(B, nearestNeighbor(B, 1))).toBe(46)
  })
  it('cheapest insertion from {1,2}: order 8,4,3,6,7,5 with costs 6,12,2,2,2,10', () => {
    expect(F102_INSERTION.tour).toEqual([1, 7, 6, 3, 4, 5, 8, 2])
    expect(F102_INSERTION.steps.map((s) => s.city)).toEqual([8, 4, 3, 6, 7, 5])
    expect(F102_INSERTION.steps.map((s) => s.cost)).toEqual([6, 12, 2, 2, 2, 10])
    expect(tourLength(A, F102_INSERTION.tour)).toBe(38)
    expect(tourLength(B, cheapestInsertion(B, 1, 2).tour)).toBe(44)
  })
  it('lower bounds 38 and 39', () => {
    expect(mstLowerBound(A)).toBe(38)
    expect(mstLowerBound(B)).toBe(39)
    expect(certifiedGapPercent(46, 39)).toBe('17.9%')
    expect(certifiedGapPercent(44, 39)).toBe('12.8%')
    expect(certifiedGapPercent(40, 39)).toBe('2.6%')
    expect(certifiedGapPercent(38, 38)).toBe('0.0%')
  })
})

describe('UC07 ch10: 2-exchange', () => {
  it('has 20 candidate moves', () => {
    expect(twoExchangeMoves(A, F102_NN)).toHaveLength(20)
  })
  it('worked move i=2, j=6: Delta = 12 + 8 − 7 − 15 = −2, T1 length 46', () => {
    const m = twoExchangeMoves(A, F103_T0).find((x) => x.i === F103_MOVE.i && x.j === F103_MOVE.j)!
    expect(m.delta).toBe(-2)
    expect(m.removed).toEqual([[8, 4], [7, 5]])
    expect(m.added).toEqual([[8, 7], [4, 5]])
    const t1 = applyMove(F103_T0, 2, 6)
    expect(t1).toEqual([1, 2, 8, 7, 6, 3, 4, 5])
    expect(tourLength(A, t1)).toBe(46)
    expect(dist(A, 8, 7)).toBe(12)
    expect(dist(A, 4, 5)).toBe(8)
  })
  it('instance B default: NN gives 46 with improving deltas −6 and −2; first move gives 44 (2-optimal); best gives 40', () => {
    const t = nearestNeighbor(B, 1)
    const moves = twoExchangeMoves(B, t)
    expect(moves.filter((m) => m.delta < 0).map((m) => m.delta).sort((a, b) => a - b)).toEqual([-6, -2])
    const first = firstImproving(moves)!
    expect(first.delta).toBe(-2)
    const t1 = applyMove(t, first.i, first.j)
    expect(tourLength(B, t1)).toBe(44)
    expect(firstImproving(twoExchangeMoves(B, t1))).toBeNull()
    const best = bestMove(moves)!
    expect(best.delta).toBe(-6)
    expect(tourLength(B, applyMove(t, best.i, best.j))).toBe(40)
    expect(sortedMoves(moves)[0].delta).toBe(-6)
  })
  it('a move changes the length by exactly Delta', () => {
    for (const inst of [A, B]) {
      const t = nearestNeighbor(inst, 3)
      for (const m of twoExchangeMoves(inst, t)) expect(tourLength(inst, applyMove(t, m.i, m.j))).toBe(tourLength(inst, t) + m.delta)
    }
  })
})

describe('UC07 ch10: 2-opt from all 5040 starts', () => {
  it('instance A', () => {
    const s = twoOptStatistics(A)
    expect(s.total).toBe(5040)
    expect(s.counts).toEqual([[38, 3676], [40, 1278], [48, 86]])
    expect(s.meanStart.toFixed(1)).toBe('65.1')
  })
  it('instance B', () => {
    const s = twoOptStatistics(B)
    expect(s.counts).toEqual([[40, 2415], [44, 2625]])
    expect(s.meanStart.toFixed(1)).toBe('73.4')
  })
})

describe('UC07 ch10: facility location', () => {
  it('greedy {2,8} = 17; swap {2,4} = 15', () => {
    expect(totalAssignment([2, 8])).toBe(17)
    expect(assignCustomers([2, 8]).map((a) => a.d)).toEqual([3, 0, 1, 1, 4, 4, 4, 0])
    expect(totalAssignment([2, 4])).toBe(15)
    expect(assignCustomers([2, 4]).map((a) => a.d)).toEqual([3, 0, 1, 0, 3, 4, 3, 1])
  })
})

describe('UC07 ch10: factorial growth', () => {
  it('values at n = 5, 10, 20, 30 and the 24 crossing', () => {
    expect(10 ** log10Tours(5)).toBeCloseTo(12, 6)
    expect(10 ** log10Tours(10)).toBeCloseTo(181440, 0)
    expect(10 ** log10Tours(20) / 6.0822550204416e16).toBeCloseTo(1, 9)
    expect(10 ** log10Tours(30) / 4.42e30).toBeCloseTo(1, 2)
    expect(10 ** log10Power15(20) / 3.28e21).toBeCloseTo(1, 2)
    expect(factorialPassesPower()).toBe(24)
  })
  it('durations', () => {
    expect(humanDuration(searchSeconds(15))).toBe('44 s')
    expect(humanDuration(searchSeconds(20))).toBe('1.9 years')
    expect(humanDuration(searchSeconds(25))).toBe('9.8 million years')
  })
})

describe('UC07 ch10: simulated annealing', () => {
  it('defaults: p = 0.6703, K = 688, below 5 % from iteration 201, threshold T = 1.3352', () => {
    expect(acceptProbability(4, 10)).toBeCloseTo(0.6703, 4)
    expect(coolingSchedule(10, 0.99, 0.01).K).toBe(688)
    const b = firstBelowFive(4, 10, 0.99, 688)
    expect(b.k).toBe(201)
    expect(b.thresholdT).toBeCloseTo(1.3352, 4)
    expect(b.withinSchedule).toBe(true)
    expect(plausibleBand(4, 10, 0.99, 688)).toEqual([25, 200]) // p(0) = 0.67 > 0.6 until T < 7.83, i.e. k ≥ 25
  })
  it('edge cases', () => {
    expect(coolingSchedule(0.005, 0.99, 0.01)).toEqual({ K: 0, noCooling: true, verySlow: false })
    expect(coolingSchedule(10, 0.9996, 0.01).verySlow).toBe(true)
    expect(firstBelowFive(40, 10, 0.99, 688)).toMatchObject({ k: 0, alreadyBelow: true })
    expect(plausibleBand(40, 10, 0.99, 688)).toBeNull()
    expect(acceptProbability(4, 0)).toBe(0)
    // exact cooling hit: T0 f^K must be strictly below Tend
    const c = coolingSchedule(1, 0.5, 0.25)
    expect(c.K).toBe(3)
  })
})
