/**
 * UC09 chapter 8 — pure maths for f8-1 … f8-3 and i8-1.
 *  - Dream Team: exact enumeration of all C(20, 5) = 15504 teams and the LP relaxation bound (dense two-phase simplex).
 *  - Four-project knapsack: relaxation with fixed variables and the depth-first branch-and-bound tree (f8-2).
 *  - Capital budgeting: exact best NPV by enumerating 2^6 subsets, with and without the two rules, and the
 *    fractional-knapsack relaxation (f8-3).
 */

/* ───────────────────────── Dream Team data (Homework 7 spreadsheet; table of Section 8.3) ───────────────────────── */

/** Index j − 1 holds player j. */
export const DT_REB = [1, 2, 3, 4, 5, 7, 7, 4, 8, 5, 10, 8, 10, 9, 6, 16, 11, 12, 11, 9]
export const DT_AST = [7, 14, 12, 4, 9, 6, 8, 2, 2, 5, 6, 8, 2, 5, 3, 2, 1, 5, 1, 1]
export const DT_HGT = [71, 72, 76, 72, 75, 77, 80, 77, 82, 76, 82, 81, 87, 82, 82, 81, 88, 86, 87, 84]
export const DT_PTS = [10, 14, 19, 18, 20, 21, 23, 13, 17, 25, 20, 30, 24, 15, 17, 3, 27, 26, 21, 14]
export const DT_DEF = [10, 9, 8, 6, 8, 10, 10, 5, 8, 8, 9, 10, 9, 7, 6, 6, 9, 10, 9, 8]
export const DT_N = 20
export const DT_TEAM = 5
export const DT_TEAMS = 15504
/** Players with height at most 76 inches: the ball handlers. */
export const HANDLERS = [1, 2, 3, 4, 5, 10]
export const G1 = [5, 10, 13, 18, 19]
export const G2 = [10, 12, 13, 17, 18]

export const feetInches = (inches: number): string => `${Math.floor(inches / 12)}'${inches % 12}"`

export interface DreamControls {
  avgHeight: number
  avgReb: number
  avgAst: number
  avgDef: number
  handlers: number
  ruleA: boolean
  ruleB: boolean
}

export const DREAM_DEFAULT: DreamControls = { avgHeight: 78, avgReb: 8, avgAst: 4, avgDef: 8, handlers: 2, ruleA: true, ruleB: true }
export const DREAM_LIMITS = { avgHeight: [70, 86], avgReb: [0, 12], avgAst: [0, 10], avgDef: [0, 10], handlers: [0, 3] } as const

interface TeamRow {
  players: number[]
  h: number
  r: number
  a: number
  d: number
  p: number
  handlers: number
  both1218: boolean
  seventeenWithout2: boolean
}

let cache: TeamRow[] | null = null
/** All 15504 five-player teams with their totals (built once). */
export function allTeams(): TeamRow[] {
  if (cache) return cache
  const out: TeamRow[] = []
  const pick = [0, 0, 0, 0, 0]
  const rec = (start: number, depth: number) => {
    if (depth === DT_TEAM) {
      const players = pick.map((i) => i + 1)
      const sum = (arr: number[]) => pick.reduce((s, i) => s + arr[i], 0)
      out.push({
        players,
        h: sum(DT_HGT),
        r: sum(DT_REB),
        a: sum(DT_AST),
        d: sum(DT_DEF),
        p: sum(DT_PTS),
        handlers: players.filter((j) => HANDLERS.includes(j)).length,
        both1218: players.includes(12) && players.includes(18),
        seventeenWithout2: players.includes(17) && !players.includes(2),
      })
      return
    }
    for (let i = start; i < DT_N; i++) {
      pick[depth] = i
      rec(i + 1, depth + 1)
    }
  }
  rec(0, 0)
  cache = out
  return out
}

export const isFeasibleTeam = (t: TeamRow, c: DreamControls): boolean =>
  t.h >= DT_TEAM * c.avgHeight &&
  t.r >= DT_TEAM * c.avgReb &&
  t.a >= DT_TEAM * c.avgAst &&
  t.d >= DT_TEAM * c.avgDef &&
  t.handlers >= c.handlers &&
  !(c.ruleA && t.both1218) &&
  !(c.ruleB && t.seventeenWithout2)

/* ───────────────────────── dense two-phase simplex (maximise, x >= 0) ───────────────────────── */

export interface LpRow {
  a: number[]
  b: number
  op: '<=' | '>=' | '='
}
export interface LpResult {
  status: 'optimal' | 'infeasible' | 'unbounded'
  value: number
  x: number[]
}

/** Maximise c·x subject to rows and x >= 0 (Bland's rule; tolerance 1e-9). Intended for small models. */
export function simplexMax(c: number[], rows: LpRow[]): LpResult {
  const n = c.length
  const m = rows.length
  const R = rows.map((r) => (r.b < 0 ? { a: r.a.map((v) => -v), b: -r.b, op: (r.op === '<=' ? '>=' : r.op === '>=' ? '<=' : '=') as LpRow['op'] } : r))
  const nSlack = R.filter((r) => r.op !== '=').length
  const nArt = R.filter((r) => r.op !== '<=').length
  const cols = n + nSlack + nArt
  const T = Array.from({ length: m }, () => new Array<number>(cols + 1).fill(0))
  const basis = new Array<number>(m).fill(0)
  let si = n
  let ai = n + nSlack
  const art = new Set<number>()
  R.forEach((r, i) => {
    for (let j = 0; j < n; j++) T[i][j] = r.a[j]
    T[i][cols] = r.b
    if (r.op === '<=') {
      T[i][si] = 1
      basis[i] = si++
    } else {
      if (r.op === '>=') T[i][si++] = -1
      T[i][ai] = 1
      art.add(ai)
      basis[i] = ai++
    }
  })
  const pivot = (pr: number, pc: number) => {
    const d = T[pr][pc]
    for (let k = 0; k <= cols; k++) T[pr][k] /= d
    for (let i = 0; i < m; i++) {
      if (i === pr) continue
      const f = T[i][pc]
      if (Math.abs(f) < 1e-15) continue
      for (let k = 0; k <= cols; k++) T[i][k] -= f * T[pr][k]
    }
    basis[pr] = pc
  }
  /** Maximise obj·x over the current tableau, entering only columns where `allowed`. Returns false when unbounded. */
  const run = (obj: number[], allowed: (j: number) => boolean): boolean => {
    for (let iter = 0; iter < 20000; iter++) {
      let enter = -1
      for (let j = 0; j < cols && enter < 0; j++) {
        if (!allowed(j)) continue
        let d = obj[j]
        for (let i = 0; i < m; i++) d -= obj[basis[i]] * T[i][j]
        if (d > 1e-9) enter = j
      }
      if (enter < 0) return true
      let leave = -1
      let ratio = Infinity
      for (let i = 0; i < m; i++) {
        if (T[i][enter] > 1e-9) {
          const q = T[i][cols] / T[i][enter]
          if (q < ratio - 1e-12 || (Math.abs(q - ratio) <= 1e-12 && basis[i] < basis[leave])) {
            ratio = q
            leave = i
          }
        }
      }
      if (leave < 0) return false
      pivot(leave, enter)
    }
    return true
  }
  if (art.size) {
    const obj1 = new Array<number>(cols).fill(0)
    art.forEach((j) => (obj1[j] = -1))
    run(obj1, () => true)
    const infeas = basis.reduce((s, b, i) => s + (art.has(b) ? T[i][cols] : 0), 0)
    if (infeas > 1e-7) return { status: 'infeasible', value: NaN, x: [] }
    for (let i = 0; i < m; i++) {
      if (!art.has(basis[i])) continue
      for (let j = 0; j < n + nSlack; j++) {
        if (Math.abs(T[i][j]) > 1e-9) {
          pivot(i, j)
          break
        }
      }
    }
  }
  const obj2 = new Array<number>(cols).fill(0)
  c.forEach((v, j) => (obj2[j] = v))
  const bounded = run(obj2, (j) => !art.has(j))
  if (!bounded) return { status: 'unbounded', value: NaN, x: [] }
  const x = new Array<number>(n).fill(0)
  basis.forEach((b, i) => {
    if (b < n) x[b] = T[i][cols]
  })
  return { status: 'optimal', value: x.reduce((s, v, j) => s + v * c[j], 0), x }
}

/** LP relaxation of the Dream Team model: 0 <= x_j <= 1, sum x = 5, the same linear requirements and rules. */
export function dreamRelaxation(c: DreamControls): LpResult {
  const unit = (...idx: number[]) => Array.from({ length: DT_N }, (_, j) => (idx.includes(j + 1) ? 1 : 0))
  const rows: LpRow[] = [
    { a: unit(...Array.from({ length: DT_N }, (_, j) => j + 1)), b: DT_TEAM, op: '=' },
    { a: DT_HGT, b: DT_TEAM * c.avgHeight, op: '>=' },
    { a: DT_REB, b: DT_TEAM * c.avgReb, op: '>=' },
    { a: DT_AST, b: DT_TEAM * c.avgAst, op: '>=' },
    { a: DT_DEF, b: DT_TEAM * c.avgDef, op: '>=' },
    { a: unit(...HANDLERS), b: c.handlers, op: '>=' },
  ]
  if (c.ruleA) rows.push({ a: unit(12, 18), b: 1, op: '<=' })
  if (c.ruleB) rows.push({ a: unit(17).map((v, j) => (j === 1 ? -1 : v)), b: 0, op: '<=' })
  for (let j = 1; j <= DT_N; j++) rows.push({ a: unit(j), b: 1, op: '<=' })
  return simplexMax(DT_PTS, rows)
}

export interface DreamResult {
  feasible: number
  /** Percent of the 15504 teams, one decimal. */
  percent: number
  best: number | null
  /** Every optimal team (sorted player numbers), in lexicographic order. */
  teams: number[][]
  /** Number of optimal teams containing each player (index j − 1). */
  counts: number[]
  relax: LpResult
}

export function evalDream(c: DreamControls): DreamResult {
  const feas = allTeams().filter((t) => isFeasibleTeam(t, c))
  const best = feas.length ? Math.max(...feas.map((t) => t.p)) : null
  const teams = feas.filter((t) => t.p === best).map((t) => t.players)
  const counts = new Array<number>(DT_N).fill(0)
  teams.forEach((t) => t.forEach((j) => counts[j - 1]++))
  return { feasible: feas.length, percent: (100 * feas.length) / DT_TEAMS, best, teams, counts, relax: dreamRelaxation(c) }
}

/* ───────────────────────── f8-2: four-project knapsack ───────────────────────── */

export const KS_VALUE = [8, 11, 6, 4]
export const KS_COST = [5, 7, 4, 3]
export const KS_BUDGET = 14
export const KS_NAMES = ['A', 'B', 'C', 'D']

/** Relaxation of the knapsack with some variables fixed to 0/1 (fixed[j] = 0 | 1 | undefined); null when infeasible. */
export function knapsackRelaxation(value: number[], cost: number[], budget: number, fixed: Record<number, 0 | 1>): { x: number[]; bound: number } | null {
  const n = value.length
  const x = new Array<number>(n).fill(0)
  let left = budget
  for (let j = 0; j < n; j++) {
    if (fixed[j] === 1) {
      x[j] = 1
      left -= cost[j]
    }
  }
  if (left < -1e-12) return null
  const free = Array.from({ length: n }, (_, j) => j)
    .filter((j) => fixed[j] === undefined)
    .sort((p, q) => value[q] / cost[q] - value[p] / cost[p] || p - q)
  for (const j of free) {
    const take = Math.min(1, left / cost[j])
    x[j] = take
    left -= take * cost[j]
    if (left <= 1e-12) break
  }
  return { x, bound: x.reduce((s, v, j) => s + v * value[j], 0) }
}

export type BBStatus = 'branched' | 'integral' | 'incumbent' | 'pruned' | 'infeasible'
export interface BBNodeK {
  /** 0-based id in solving order (N0 … N6); order = id + 1. */
  id: number
  parent: number | null
  /** Branch that created the node: variable index and value. */
  edge: { item: number; value: 0 | 1 } | null
  fixed: Record<number, 0 | 1>
  /** Branchings from the root to this node, in order. */
  path: { item: number; value: 0 | 1 }[]
  x: number[] | null
  bound: number | null
  status: BBStatus
  depth: number
  /** Cost of the fixed-to-one items when infeasible. */
  overCost?: number
}

/** Depth-first branch and bound (branch on the first fractional variable, value 1 first), as in Worked example 8.4. */
export function branchAndBound(value = KS_VALUE, cost = KS_COST, budget = KS_BUDGET): { nodes: BBNodeK[]; incumbent: number } {
  const nodes: BBNodeK[] = []
  let inc = -1
  const rec = (fixed: Record<number, 0 | 1>, parent: number | null, edge: BBNodeK['edge'], depth: number) => {
    const id = nodes.length
    const rel = knapsackRelaxation(value, cost, budget, fixed)
    const node: BBNodeK = { id, parent, edge, fixed, path: edge ? [...(parent === null ? [] : nodes[parent].path), edge] : [], x: rel ? rel.x : null, bound: rel ? rel.bound : null, status: 'infeasible', depth }
    nodes.push(node)
    if (!rel) {
      node.overCost = cost.reduce((s, c, j) => s + (fixed[j] === 1 ? c : 0), 0)
      return
    }
    const fractional = rel.x.findIndex((v) => v > 1e-9 && v < 1 - 1e-9)
    if (fractional < 0) {
      const v = Math.round(rel.bound)
      if (v > inc) {
        inc = v
        node.status = 'incumbent'
      } else node.status = 'integral'
      return
    }
    if (Math.floor(rel.bound + 1e-9) <= inc) {
      node.status = 'pruned'
      return
    }
    node.status = 'branched'
    for (const v of [1, 0] as const) rec({ ...fixed, [fractional]: v }, id, { item: fractional, value: v }, depth + 1)
  }
  rec({}, null, null, 0)
  // an incumbent later beaten by a better one is only an integral node
  const last = nodes.filter((n) => n.status === 'incumbent').pop()
  nodes.forEach((n) => {
    if (n.status === 'incumbent' && n !== last) n.status = 'integral'
  })
  return { nodes, incumbent: inc }
}

/* ───────────────────────── f8-3: capital budgeting staircase ───────────────────────── */

export const CB_COST = [40, 30, 25, 20, 35, 15]
export const CB_NPV = [52, 38, 30, 22, 45, 16]
export const CB_TABLE: [number, number][] = [
  [60, 74],
  [70, 90],
  [80, 99],
  [90, 113],
  [100, 127],
  [110, 136],
  [120, 151],
  [125, 151],
  [130, 165],
]
export const CB_RANGE: [number, number] = [55, 135]

/** Best NPV (and a best project set) within the budget by enumerating all 64 subsets; rules: x3 <= x1 and x4 + x5 <= 1. */
export function capitalBest(budget: number, rules = true): { npv: number; set: number[] } {
  let best = { npv: 0, set: [] as number[] }
  for (let mask = 0; mask < 64; mask++) {
    const s = CB_COST.map((_, j) => (mask >> j) & 1)
    const cost = s.reduce((t, v, j) => t + v * CB_COST[j], 0)
    if (cost > budget) continue
    if (rules && ((s[2] && !s[0]) || (s[3] && s[4]))) continue
    const npv = s.reduce((t, v, j) => t + v * CB_NPV[j], 0)
    if (npv > best.npv) best = { npv, set: s.map((v, j) => (v ? j + 1 : 0)).filter(Boolean) }
  }
  return best
}

/** Linear relaxation without the rules (fractional knapsack, 0 <= x_j <= 1). */
export function capitalRelaxation(budget: number): number {
  const r = knapsackRelaxation(CB_NPV, CB_COST, budget, {})
  return r ? r.bound : 0
}

export interface Staircase {
  budgets: number[]
  rules: number[]
  free: number[]
  relax: number[]
}

export function staircase(): Staircase {
  const budgets: number[] = []
  for (let b = CB_RANGE[0]; b <= CB_RANGE[1]; b++) budgets.push(b)
  return {
    budgets,
    rules: budgets.map((b) => capitalBest(b, true).npv),
    free: budgets.map((b) => capitalBest(b, false).npv),
    relax: budgets.map(capitalRelaxation),
  }
}

/** Fractions as text: 0.5 → "1/2", 5/7 → "5/7", 2/3 → "2/3", 0.6 → "3/5"; integers as plain numbers. Denominators up to 12. */
export function fracText(v: number): string {
  if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v))
  for (let d = 2; d <= 12; d++) {
    const nn = Math.round(v * d)
    if (Math.abs(nn / d - v) < 1e-9) return `${nn}/${d}`
  }
  return v.toFixed(3)
}
