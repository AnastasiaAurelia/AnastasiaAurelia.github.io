/**
 * UC07 chapter 11 — pure maths for the decision-tree figures: a small tree solver (chance = expected value,
 * decision = max or min), Juan Lee's tree, the airfare tree, the airfare line model, the blackjack information
 * values and the rare-condition screening counts.
 */

export type TreeNode =
  | { kind: 'leaf'; id: string; value: number; note?: string }
  | { kind: 'chance'; id: string; branches: { label: string; p: number; child: TreeNode }[] }
  | { kind: 'decision'; id: string; goal: 'max' | 'min'; branches: { label: string; child: TreeNode }[] }

export interface Solved {
  /** value of every node, by id */
  value: Record<string, number>
  /** index of the chosen branch at every decision node, by id (first on ties) */
  chosen: Record<string, number>
}

export function solveTree(root: TreeNode): Solved {
  const value: Record<string, number> = {}
  const chosen: Record<string, number> = {}
  const walk = (n: TreeNode): number => {
    let v: number
    if (n.kind === 'leaf') v = n.value
    else if (n.kind === 'chance') v = n.branches.reduce((s, b) => s + b.p * walk(b.child), 0)
    else {
      const vals = n.branches.map((b) => walk(b.child))
      let best = 0
      vals.forEach((x, k) => {
        if (n.goal === 'max' ? x > vals[best] : x < vals[best]) best = k
      })
      chosen[n.id] = best
      v = vals[best]
    }
    value[n.id] = v
    return v
  }
  walk(root)
  return { value, chosen }
}

const leaf = (id: string, value: number, note?: string): TreeNode => ({ kind: 'leaf', id, value, note })

/** Job-fair chance node (High 0.1 → 90, Medium 0.5 → 70, Low 0.4 → 60). */
const jobFair = (id: string): TreeNode => ({
  kind: 'chance',
  id,
  branches: [
    { label: 'High', p: 0.1, child: leaf(`${id}1`, 90) },
    { label: 'Medium', p: 0.5, child: leaf(`${id}2`, 70) },
    { label: 'Low', p: 0.4, child: leaf(`${id}3`, 60) },
  ],
})

/** f11-1: Juan Lee's tree (thousand dollars per year). */
export const JUAN_TREE: TreeNode = {
  kind: 'decision',
  id: 'A',
  goal: 'max',
  branches: [
    { label: 'Accept ABC', child: leaf('L72', 72) },
    {
      label: 'Reject ABC',
      child: {
        kind: 'chance',
        id: 'B',
        branches: [
          {
            label: 'Offer from Mary',
            p: 0.6,
            child: {
              kind: 'decision',
              id: 'C',
              goal: 'max',
              branches: [
                { label: "Accept Mary's offer", child: leaf('L80', 80) },
                { label: "Reject Mary's offer", child: jobFair('E') },
              ],
            },
          },
          { label: 'No offer', p: 0.4, child: jobFair('D') },
        ],
      },
    },
  ],
}

/** f11-2: the airfare tree (dollars; decisions take the minimum). */
export const AIRFARE_TREE: TreeNode = {
  kind: 'decision',
  id: 'A',
  goal: 'min',
  branches: [
    { label: 'Buy non-refundable', child: leaf('N400', 400) },
    {
      label: 'Wait a week',
      child: {
        kind: 'chance',
        id: 'B',
        branches: [
          { label: 'Price 300', p: 0.5, child: leaf('W300', 300) },
          { label: 'Price 600', p: 0.5, child: leaf('W600', 600) },
        ],
      },
    },
    {
      label: 'Buy refundable $450',
      child: {
        kind: 'chance',
        id: 'C',
        branches: [
          {
            label: 'Price 300',
            p: 0.5,
            child: {
              kind: 'decision',
              id: 'D',
              goal: 'min',
              branches: [
                { label: 'Return, rebuy at 300', child: leaf('D320', 450 - 430 + 300, '450 − 430 + 300') },
                { label: 'Keep ticket', child: leaf('D450', 450) },
              ],
            },
          },
          {
            label: 'Price 600',
            p: 0.5,
            child: {
              kind: 'decision',
              id: 'E',
              goal: 'min',
              branches: [
                { label: 'Keep ticket', child: leaf('E450', 450) },
                { label: 'Return, rebuy at 600', child: leaf('E620', 450 - 430 + 600, '450 − 430 + 600') },
              ],
            },
          },
        ],
      },
    },
  ],
}

/* ───────────── blackjack (f11-3) ───────────── */

export const P_WIN = 0.495

/** Left tree: bet or not with no information. */
export const BLACKJACK_NO_INFO: TreeNode = {
  kind: 'decision',
  id: 'A',
  goal: 'max',
  branches: [
    {
      label: 'Bet 10',
      child: {
        kind: 'chance',
        id: 'B',
        branches: [
          { label: 'Win', p: P_WIN, child: leaf('Bw', 10) },
          { label: 'Lose', p: 1 - P_WIN, child: leaf('Bl', -10) },
        ],
      },
    },
    { label: "Don't bet", child: leaf('N0', 0) },
  ],
}

/** Right tree: a perfectly reliable message arrives before the bet. */
const afterMessage = (id: string, outcome: 10 | -10): TreeNode => ({
  kind: 'decision',
  id,
  goal: 'max',
  branches: [
    { label: 'Bet 10', child: { kind: 'chance', id: `${id}b`, branches: [{ label: outcome === 10 ? 'Win' : 'Lose', p: 1, child: leaf(`${id}bx`, outcome) }] } },
    { label: "Don't bet", child: leaf(`${id}n`, 0) },
  ],
})
export const BLACKJACK_PERFECT: TreeNode = {
  kind: 'chance',
  id: 'M',
  branches: [
    { label: 'Message: you will win', p: P_WIN, child: afterMessage('W', 10) },
    { label: 'Message: you will lose', p: 1 - P_WIN, child: afterMessage('X', -10) },
  ],
}

/* ───────────── i11-1: airfare lines ───────────── */

export interface Airfare {
  q: number
  /** refund fee */
  fee: number
  L: number
  H: number
  /** non-refundable price */
  P: number
  /** refundable price (fixed 450 in the lecture) */
  R: number
}
export const AIRFARE_DEFAULT: Airfare = { q: 0.5, fee: 20, L: 300, H: 600, P: 400, R: 450 }

export type PlanKey = 'buy' | 'wait' | 'refund'
export const PLAN_NAMES: Record<PlanKey, string> = { buy: 'buy now (non-refundable)', wait: 'wait a week', refund: 'refundable' }

/** Each plan's expected cost is a line c + m·q. */
export function planLines(a: Airfare): Record<PlanKey, { m: number; c: number }> {
  const low = Math.min(a.R, a.L + a.fee) // cost if the price is low: switch only if it pays
  const high = Math.min(a.R, a.H + a.fee)
  return { buy: { m: 0, c: a.P }, wait: { m: a.L - a.H, c: a.H }, refund: { m: low - high, c: high } }
}
export const planCost = (a: Airfare, plan: PlanKey, q = a.q): number => {
  const l = planLines(a)[plan]
  return l.c + l.m * q
}

/** q where two lines meet, or null when they are parallel or the crossing lies outside [0, 1]. */
export function crossing(a: Airfare, p1: PlanKey, p2: PlanKey): number | null {
  const l = planLines(a)
  const dm = l[p1].m - l[p2].m
  if (Math.abs(dm) < 1e-12) return null
  const q = (l[p2].c - l[p1].c) / dm
  return q >= -1e-12 && q <= 1 + 1e-12 ? Math.min(1, Math.max(0, q)) : null
}

/** Best plans at q (all plans within 0.005 of the minimum are reported: more than one means a tie). */
export function bestPlans(a: Airfare, q = a.q): PlanKey[] {
  const keys: PlanKey[] = ['refund', 'wait', 'buy']
  const costs = keys.map((k) => planCost(a, k, q))
  const min = Math.min(...costs)
  return keys.filter((_, i) => costs[i] - min < 0.005)
}

/** The lower envelope over q ∈ [0, 1]: breakpoints and the winning plan on each piece. */
export function envelope(a: Airfare): { breaks: number[]; winners: PlanKey[] } {
  const keys: PlanKey[] = ['buy', 'wait', 'refund']
  const cuts = new Set<number>([0, 1])
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    const q = crossing(a, keys[i], keys[j])
    if (q !== null) cuts.add(Number(q.toFixed(9)))
  }
  const sorted = [...cuts].sort((x, y) => x - y)
  const winner = (q: number): PlanKey => {
    let best: PlanKey = keys[0]
    for (const k of keys) if (planCost(a, k, q) < planCost(a, best, q) - 1e-12) best = k
    return best
  }
  const pieces: { from: number; to: number; w: PlanKey }[] = []
  for (let k = 0; k + 1 < sorted.length; k++) {
    const w = winner((sorted[k] + sorted[k + 1]) / 2)
    const last = pieces[pieces.length - 1]
    if (last && last.w === w) last.to = sorted[k + 1]
    else pieces.push({ from: sorted[k], to: sorted[k + 1], w })
  }
  return { breaks: [pieces[0].from, ...pieces.map((p) => p.to)], winners: pieces.map((p) => p.w) }
}

/** The refundable ticket is never worth using when even the low price plus the fee reaches its price. */
export const refundNeverUsed = (a: Airfare): boolean => a.L + a.fee >= a.R

/* ───────────── i11-2: value of a signal about the deck ───────────── */

export interface Deck {
  g: number
  wg: number
  wb: number
  S: number
}
export const DECK_DEFAULT: Deck = { g: 0.2, wg: 0.52, wb: 0.49, S: 10 }

export interface DeckValues {
  w0: number
  /** value of betting with no information (before taking the max with 0) */
  betNoInfo: number
  evwoi: number
  evwii: number
  evii: number
  evwpi: number
  evpi: number
  good: { bet: boolean; value: number }
  bad: { bet: boolean; value: number }
  signalIrrelevant: boolean
  noUncertainty: boolean
}

export function deckValues(d: Deck): DeckValues {
  const w0 = d.g * d.wg + (1 - d.g) * d.wb
  const betNoInfo = d.S * (2 * w0 - 1)
  const evwoi = Math.max(0, betNoInfo)
  const goodBet = d.S * (2 * d.wg - 1)
  const badBet = d.S * (2 * d.wb - 1)
  const evwii = d.g * Math.max(0, goodBet) + (1 - d.g) * Math.max(0, badBet)
  // perfect information about the bet's own outcome: bet exactly when it wins
  const evwpi = w0 * d.S
  return {
    w0,
    betNoInfo,
    evwoi,
    evwii,
    evii: evwii - evwoi,
    evwpi,
    evpi: evwpi - evwoi,
    good: { bet: goodBet > 0, value: Math.max(0, goodBet) },
    bad: { bet: badBet > 0, value: Math.max(0, badBet) },
    signalIrrelevant: (d.wg >= 0.5 && d.wb >= 0.5) || (d.wg <= 0.5 && d.wb <= 0.5),
    noUncertainty: d.g <= 0 || d.g >= 1,
  }
}

/** Displayed value: magnitudes below 0.0005 print as 0.000 (never a negative zero). */
export const show3 = (v: number): string => (Math.abs(v) < 0.0005 ? '0.000' : v.toFixed(3).replace('-', '−'))

/* ───────────── f11-4: screening counts ───────────── */

export const SCREEN = { population: 1_000_000, prevalence: 1 / 10_000, sensitivity: 0.98, specificity: 0.99 }
export function screeningCounts(s = SCREEN) {
  const sick = Math.round(s.population * s.prevalence)
  const well = s.population - sick
  const tp = Math.round(sick * s.sensitivity)
  const fn = sick - tp
  const tn = Math.round(well * s.specificity)
  const fp = well - tn
  return { sick, well, tp, fn, fp, tn, ppv: tp / (tp + fp), npv: tn / (tn + fn) }
}
