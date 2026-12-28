/**
 * UC07 chapter 9 — pure maths for f9-1 … f9-5, i9-1 and i9-2 (network flows: transportation, minimum cost flow,
 * cycles and the integrality theorem, modelling devices, matching and covers, s–t cuts).
 */

/* ───────────────────────── f9-1: the transportation problem ───────────────────────── */

export const TRANS_SUPPLY = [{ id: 'A', y: 4, v: 30 }, { id: 'B', y: 2, v: 50 }, { id: 'C', y: 0, v: 20 }]
export const TRANS_DEMAND = [{ id: 'R1', y: 4, v: 35 }, { id: 'R2', y: 2, v: 40 }, { id: 'R3', y: 0, v: 25 }]
/** Unit cost [supply][demand]. */
export const TRANS_COST = [[4, 6, 9], [5, 3, 7], [8, 5, 4]]
/** Optimal shipments [supply][demand]. */
export const TRANS_SHIP = [[30, 0, 0], [5, 40, 5], [0, 0, 20]]
export const transCost = (ship: number[][] = TRANS_SHIP): number => ship.reduce((s, row, i) => s + row.reduce((t, x, j) => t + x * TRANS_COST[i][j], 0), 0)
export const transRoutes = (ship: number[][] = TRANS_SHIP): [number, number][] => ship.flatMap((row, i) => row.map((x, j) => (x > 0 ? ([i, j] as [number, number]) : null)).filter((v): v is [number, number] => v !== null))

/** Do the arcs (undirected) join all nodes without a cycle? Nodes are 0…n−1. */
export function isSpanningTree(n: number, edges: [number, number][]): boolean {
  if (edges.length !== n - 1) return false
  return !hasCycle(n, edges)
}
export function hasCycle(n: number, edges: [number, number][]): boolean {
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = (a: number): number => (parent[a] === a ? a : (parent[a] = find(parent[a])))
  for (const [a, b] of edges) {
    const ra = find(a)
    const rb = find(b)
    if (ra === rb) return true
    parent[ra] = rb
  }
  return false
}

/* ───────────────────────── Net F (f9-2, i9-1) ───────────────────────── */

export const NET_F_NODES = [
  { id: 1, x: 0, y: 2, b: 6 },
  { id: 2, x: 2.5, y: 4, b: 2 },
  { id: 3, x: 2.5, y: 0, b: 0 },
  { id: 4, x: 6, y: 4, b: -3 },
  { id: 5, x: 6, y: 0, b: -5 },
]
export interface FArc {
  from: number
  to: number
  cost: number
  cap: number
}
export const NET_F_ARCS: FArc[] = [
  { from: 1, to: 2, cost: 2, cap: 4 },
  { from: 1, to: 3, cost: 4, cap: 5 },
  { from: 2, to: 3, cost: 1, cap: 3 },
  { from: 2, to: 4, cost: 5, cap: 4 },
  { from: 3, to: 4, cost: 2, cap: 4 },
  { from: 3, to: 5, cost: 6, cap: 6 },
  { from: 4, to: 5, cost: 1, cap: 5 },
]
export const X_STAR = [4, 2, 2, 4, 4, 0, 5]
export const BASE_COST = 51
export const arcName = (a: FArc): string => `(${a.from},${a.to})`

export const flowCost = (x: number[], arcs: FArc[] = NET_F_ARCS): number => x.reduce((s, v, i) => s + v * arcs[i].cost, 0)

/** Balance of every node: out − in. */
export function balances(x: number[], arcs: FArc[] = NET_F_ARCS, nodes = NET_F_NODES): number[] {
  return nodes.map((n) => arcs.reduce((s, a, i) => s + (a.from === n.id ? x[i] : 0) - (a.to === n.id ? x[i] : 0), 0))
}
export const isFeasibleFlow = (x: number[], arcs: FArc[] = NET_F_ARCS, nodes = NET_F_NODES, tol = 1e-9): boolean =>
  x.every((v, i) => v >= -tol && v <= arcs[i].cap + tol) && balances(x, arcs, nodes).every((v, i) => Math.abs(v - nodes[i].b) < tol)

/** The check text of f9-2: "out − in = b" with the actual flow values, e.g. "2 + 4 − 4 = 2". */
export function checkText(nodeId: number, x: number[] = X_STAR, arcs: FArc[] = NET_F_ARCS, nodes = NET_F_NODES): string {
  const out = arcs.map((a, i) => (a.from === nodeId ? x[i] : null)).filter((v): v is number => v !== null)
  const inn = arcs.map((a, i) => (a.to === nodeId ? x[i] : null)).filter((v): v is number => v !== null)
  let s = out.length ? out.join(' + ') : '0'
  for (const v of inn) s += ` − ${v}`
  const b = nodes.find((n) => n.id === nodeId)!.b
  return `${s} = ${String(b).replace('-', '−')}`
}

export type ArcState = 'full' | 'empty' | 'free'
export const arcState = (x: number, u: number, tol = 1e-9): ArcState => (x <= tol ? 'empty' : x >= u - tol ? 'full' : 'free')

/* ───────────────────────── i9-1: pushing flow around cycles ───────────────────────── */

export interface CycleDef {
  id: string
  /** indices into NET_F_ARCS */
  fwd: number[]
  bwd: number[]
  kappa: number
  /** reference feasible interval from the spec */
  lo: number
  hi: number
}
const A = (i: number, j: number): number => NET_F_ARCS.findIndex((a) => a.from === i && a.to === j)
export const CYCLES: CycleDef[] = [
  { id: 'C1', fwd: [A(1, 2), A(2, 3)], bwd: [A(1, 3)], kappa: -1, lo: -2, hi: 0 },
  { id: 'C2', fwd: [A(2, 3), A(3, 4)], bwd: [A(2, 4)], kappa: -2, lo: 0, hi: 0 },
  { id: 'C3', fwd: [A(3, 4), A(4, 5)], bwd: [A(3, 5)], kappa: -3, lo: -4, hi: 0 },
  { id: 'C4', fwd: [A(1, 3), A(3, 4)], bwd: [A(1, 2), A(2, 4)], kappa: -1, lo: 0, hi: 0 },
  { id: 'C5', fwd: [A(1, 2), A(2, 4), A(4, 5)], bwd: [A(1, 3), A(3, 5)], kappa: -2, lo: -3, hi: 0 },
]

/** κ = Σ forward costs − Σ backward costs. */
export const cycleKappa = (c: CycleDef): number => c.fwd.reduce((s, i) => s + NET_F_ARCS[i].cost, 0) - c.bwd.reduce((s, i) => s + NET_F_ARCS[i].cost, 0)

/** Feasible θ interval of pushing around the cycle from the base flow. */
export function feasibleInterval(c: CycleDef, base: number[] = X_STAR): [number, number] {
  const lo = Math.max(...c.fwd.map((i) => -base[i]), ...c.bwd.map((i) => base[i] - NET_F_ARCS[i].cap))
  const hi = Math.min(...c.fwd.map((i) => NET_F_ARCS[i].cap - base[i]), ...c.bwd.map((i) => base[i]))
  return [lo, hi]
}

export function pushFlow(c: CycleDef, theta: number, base: number[] = X_STAR): number[] {
  const x = base.slice()
  for (const i of c.fwd) x[i] += theta
  for (const i of c.bwd) x[i] -= theta
  return x.map((v) => Number(v.toFixed(9)))
}

/** First arc (in list order) whose flow leaves [0, u], or null when the flow is feasible. */
export function firstViolation(x: number[], arcs: FArc[] = NET_F_ARCS, tol = 1e-9): { index: number; value: number } | null {
  for (let i = 0; i < x.length; i++) if (x[i] < -tol || x[i] > arcs[i].cap + tol) return { index: i, value: x[i] }
  return null
}

/** Corner test: the free arcs (0 < x < u), directions ignored, contain no cycle. */
export function isCorner(x: number[], arcs: FArc[] = NET_F_ARCS): boolean {
  const free = arcs.map((a, i) => (arcState(x[i], a.cap) === 'free' ? ([a.from - 1, a.to - 1] as [number, number]) : null)).filter((v): v is [number, number] => v !== null)
  return !hasCycle(Math.max(...arcs.flatMap((a) => [a.from, a.to])), free)
}
export const isIntegral = (x: number[]): boolean => x.every((v) => Math.abs(v - Math.round(v)) < 1e-9)

export interface PushResult {
  x: number[]
  lo: number
  hi: number
  violation: { index: number; value: number } | null
  cost: number | null
  corner: boolean
  integral: boolean
}
export function pushResult(c: CycleDef, theta: number): PushResult {
  const [lo, hi] = feasibleInterval(c)
  const x = pushFlow(c, theta)
  const violation = firstViolation(x)
  return { x, lo, hi, violation, cost: violation ? null : BASE_COST + theta * cycleKappa(c), corner: violation ? false : isCorner(x), integral: isIntegral(x) }
}

/* ───────────────────────── f9-3: a zero-cost cycle ───────────────────────── */

export const ZC_NODES = [{ id: 1, x: 0, y: 0 }, { id: 2, x: 2, y: 0 }, { id: 3, x: 1, y: 1.7 }]
export const ZC_ARCS: FArc[] = [{ from: 1, to: 2, cost: 2, cap: 1 }, { from: 2, to: 3, cost: 1, cap: 1 }, { from: 3, to: 1, cost: -3, cap: 1 }]
export const ZC_THETAS = [0, 1, 0.5]
export const zcCost = (theta: number): number => ZC_ARCS.reduce((s, a) => s + a.cost * theta, 0)

/* ───────────────────────── f9-4: modelling devices ───────────────────────── */

export interface DevArc {
  from: string
  to: string
  cost: number
  cap?: number
  flow: number
  /** added by the device */
  added?: boolean
}
export interface DevNode {
  id: string
  x: number
  y: number
  b?: number
  added?: boolean
}
const BASE_NODES: DevNode[] = [
  { id: 'N', x: 2, y: 3.5 },
  { id: 'S', x: 2, y: 0.5 },
  { id: 'E', x: 6, y: 3.5, b: -400 },
  { id: 'W', x: 6, y: 0.5, b: -300 },
]
export const DEV_A = {
  title: 'Virtual source',
  nodes: [{ id: 's', x: 0, y: 2, b: 700, added: true }, { id: 'H', x: 4, y: 2 }, ...BASE_NODES] as DevNode[],
  arcs: [
    { from: 's', to: 'N', cost: 500, cap: 450, flow: 450, added: true },
    { from: 's', to: 'S', cost: 560, cap: 350, flow: 250, added: true },
    { from: 'N', to: 'H', cost: 60, flow: 450 },
    { from: 'N', to: 'E', cost: 150, flow: 0 },
    { from: 'N', to: 'W', cost: 230, flow: 0 },
    { from: 'S', to: 'H', cost: 70, flow: 250 },
    { from: 'S', to: 'E', cost: 130, flow: 0 },
    { from: 'S', to: 'W', cost: 200, flow: 0 },
    { from: 'H', to: 'E', cost: 50, flow: 400 },
    { from: 'H', to: 'W', cost: 90, flow: 300 },
  ] as DevArc[],
  cost: 456500,
}
export const DEV_B = {
  title: 'Split the hub',
  nodes: [{ id: 's', x: 0, y: 2, b: 700 }, { id: 'H1', x: 3.6, y: 2, added: true }, { id: 'H2', x: 4.6, y: 2, added: true }, ...BASE_NODES] as DevNode[],
  arcs: [
    { from: 's', to: 'N', cost: 500, cap: 450, flow: 450 },
    { from: 's', to: 'S', cost: 560, cap: 350, flow: 250 },
    { from: 'N', to: 'H1', cost: 60, flow: 250 },
    { from: 'N', to: 'E', cost: 150, flow: 200 },
    { from: 'N', to: 'W', cost: 230, flow: 0 },
    { from: 'S', to: 'H1', cost: 70, flow: 0 },
    { from: 'S', to: 'E', cost: 130, flow: 200 },
    { from: 'S', to: 'W', cost: 200, flow: 50 },
    { from: 'H1', to: 'H2', cost: 0, cap: 250, flow: 250, added: true },
    { from: 'H2', to: 'E', cost: 50, flow: 0 },
    { from: 'H2', to: 'W', cost: 90, flow: 250 },
  ] as DevArc[],
  cost: 468500,
}
export const DEV_C = {
  title: 'Dummy sink',
  nodes: [{ id: 's', x: 0, y: 2, b: 800 }, { id: 'Z', x: 0, y: -0.8, b: -100, added: true }, { id: 'H', x: 4, y: 2 }, ...BASE_NODES] as DevNode[],
  arcs: [...DEV_A.arcs.map((a) => ({ ...a, added: false })), { from: 's', to: 'Z', cost: 0, flow: 100, added: true }] as DevArc[],
  cost: 456500,
}
export const devCost = (arcs: DevArc[]): number => arcs.reduce((s, a) => s + a.cost * a.flow, 0)
/** Net outflow per node (out − in). */
export function devBalance(nodes: DevNode[], arcs: DevArc[]): Record<string, number> {
  const out: Record<string, number> = {}
  for (const n of nodes) out[n.id] = arcs.reduce((s, a) => s + (a.from === n.id ? a.flow : 0) - (a.to === n.id ? a.flow : 0), 0)
  return out
}

/* ───────────────────────── f9-5: matching and covering lines ───────────────────────── */

export const MATCH_MATRIX = [
  [1, 1, 0, 0, 0],
  [1, 0, 0, 0, 0],
  [0, 1, 0, 0, 0],
  [0, 1, 1, 1, 1],
  [0, 0, 1, 0, 1],
]
/** Circled (independent) 1's as [row, col], 0-based: (P2,T1), (P3,T2), (P4,T4), (P5,T3). */
export const MATCH_CIRCLED: [number, number][] = [[1, 0], [2, 1], [3, 3], [4, 2]]
export const MATCH_COVER_COLS = [0, 1]
export const MATCH_COVER_ROWS = [3, 4]

export const matchOnes = (m: number[][] = MATCH_MATRIX): [number, number][] => m.flatMap((r, i) => r.map((v, j) => (v === 1 ? ([i, j] as [number, number]) : null)).filter((v): v is [number, number] => v !== null))
export const isIndependent = (cells: [number, number][]): boolean => new Set(cells.map((c) => c[0])).size === cells.length && new Set(cells.map((c) => c[1])).size === cells.length
export const coversAll = (rows: number[], cols: number[], m: number[][] = MATCH_MATRIX): boolean => matchOnes(m).every(([i, j]) => rows.includes(i) || cols.includes(j))
/** Maximum matching size (Kuhn's augmenting paths) of the bipartite graph of the 1's. */
export function maxMatching(m: number[][] = MATCH_MATRIX): number {
  const n = m[0].length
  const matchCol: number[] = Array.from({ length: n }, () => -1)
  const tryRow = (i: number, seen: boolean[]): boolean => {
    for (let j = 0; j < n; j++) {
      if (m[i][j] !== 1 || seen[j]) continue
      seen[j] = true
      if (matchCol[j] < 0 || tryRow(matchCol[j], seen)) {
        matchCol[j] = i
        return true
      }
    }
    return false
  }
  let size = 0
  for (let i = 0; i < m.length; i++) if (tryRow(i, Array.from({ length: n }, () => false))) size++
  return size
}

/* ───────────────────────── i9-2: s–t cuts (Worked example 9.7) ───────────────────────── */

export const CUT_NODES = [
  { id: 's', x: 0, y: 2 },
  { id: 'a', x: 2, y: 3.5 },
  { id: 'b', x: 2, y: 0.5 },
  { id: 'c', x: 4.5, y: 3.5 },
  { id: 'd', x: 4.5, y: 0.5 },
  { id: 't', x: 6.5, y: 2 },
]
export interface CutArc {
  from: string
  to: string
  u: number
  x: number
}
export const CUT_ARCS: CutArc[] = [
  { from: 's', to: 'a', u: 7, x: 5 },
  { from: 's', to: 'b', u: 5, x: 5 },
  { from: 'a', to: 'b', u: 3, x: 0 },
  { from: 'a', to: 'c', u: 4, x: 4 },
  { from: 'a', to: 'd', u: 1, x: 1 },
  { from: 'b', to: 'd', u: 6, x: 5 },
  { from: 'c', to: 'd', u: 2, x: 0 },
  { from: 'c', to: 't', u: 5, x: 4 },
  { from: 'd', to: 't', u: 6, x: 6 },
]
export const FLOW_VALUE = 10
export const CUT_OPTIONAL = ['a', 'b', 'c', 'd'] as const
export const CUT_REFERENCE: Record<string, number> = {
  '': 12, a: 13, b: 13, c: 19, d: 18, ab: 11, ac: 16, ad: 18, bc: 20, bd: 13, cd: 23, abc: 14, abd: 10, acd: 19, bcd: 18, abcd: 11,
}

export interface CutFacts {
  S: string[]
  capacity: number
  forward: CutArc[]
  backward: CutArc[]
  forwardFlow: number
  backwardFlow: number
  net: number
  gap: number
}
/** `inS` = the optional nodes (a, b, c, d) on the s side; s is always in S and t never. */
export function cutFacts(inS: string[]): CutFacts {
  const side = (v: string): boolean => v === 's' || inS.includes(v)
  const forward = CUT_ARCS.filter((a) => side(a.from) && !side(a.to))
  const backward = CUT_ARCS.filter((a) => !side(a.from) && side(a.to))
  const capacity = forward.reduce((s, a) => s + a.u, 0)
  const forwardFlow = forward.reduce((s, a) => s + a.x, 0)
  const backwardFlow = backward.reduce((s, a) => s + a.x, 0)
  return {
    S: ['s', ...CUT_OPTIONAL.filter((v) => inS.includes(v))],
    capacity,
    forward,
    backward,
    forwardFlow,
    backwardFlow,
    net: forwardFlow - backwardFlow,
    gap: capacity - FLOW_VALUE,
  }
}
/** All 16 subsets of {a, b, c, d}. */
export const allCuts = (): string[][] => Array.from({ length: 16 }, (_, mask) => CUT_OPTIONAL.filter((_, k) => mask & (1 << k)) as unknown as string[])
export const cutKey = (inS: string[]): string => CUT_OPTIONAL.filter((v) => inS.includes(v)).join('')
