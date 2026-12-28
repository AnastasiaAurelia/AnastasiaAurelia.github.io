/**
 * UC07 chapter 7 — pure maths for f7-1 … f7-4, i7-1 and i7-2 (branch and bound, valid inequalities, cutting planes).
 *
 * Everything that the figures print as a fraction is exact (BigInt rationals from uc04/fraction): the knapsack LP
 * relaxations are solved by the greedy rule of Theorem 7.2, the two-variable LP of problem (G) by exact vertex
 * enumeration, and Gomory cuts are read from the exact optimal tableau.
 */
import { ONE, ZERO, add, div, fr, isZero, mul, neg, sub, toNumber, type Fr } from '../uc04/fraction'

export type { Fr }

/* ───────────────────────── exact helpers ───────────────────────── */

export const cmpFr = (a: Fr, b: Fr): -1 | 0 | 1 => {
  const d = a.n * b.d - b.n * a.d
  return d < 0n ? -1 : d > 0n ? 1 : 0
}
export const isInt = (a: Fr): boolean => a.d === 1n
/** floor as an exact fraction. */
export function floorFr(a: Fr): Fr {
  let q = a.n / a.d
  if (a.n % a.d !== 0n && a.n < 0n) q -= 1n
  return fr(q)
}
/** t − floor(t). */
export const fracPart = (a: Fr): Fr => sub(a, floorFr(a))
const bgcd = (a: bigint, b: bigint): bigint => {
  let x = a < 0n ? -a : a
  let y = b < 0n ? -b : b
  while (y) [x, y] = [y, x % y]
  return x
}
const blcm = (a: bigint, b: bigint): bigint => (a === 0n || b === 0n ? 0n : (a / bgcd(a, b)) * b)

/** "−3/4", "5": reduced fraction text with a true minus. */
export function frStr(a: Fr): string {
  const t = a.d === 1n ? a.n.toString() : `${a.n}/${a.d}`
  return t.replace('-', '−')
}
/** Decimal text with `digits` decimals and a true minus (never "−0.00"). */
export function decStr(a: Fr, digits = 2): string {
  const v = toNumber(a)
  const s = v.toFixed(digits)
  return (Number(s) === 0 ? (0).toFixed(digits) : s).replace('-', '−')
}
/** "51" for an integer, "207/4 = 51.75" otherwise. */
export function frBoth(a: Fr, digits = 2): string {
  return isInt(a) ? frStr(a) : `${frStr(a)} = ${decStr(a, digits)}`
}
/** "(0, 0, 1, 5/6)". */
export const vecStr = (x: Fr[]): string => `(${x.map(frStr).join(', ')})`

/* ───────────────────────── knapsack branch and bound (f7-1, i7-1) ───────────────────────── */

export interface KnapData {
  c: number[]
  a: number[]
  b: number
}
export const KNAP_DEFAULT: KnapData = { c: [21, 9, 40, 24], a: [7, 4, 8, 6], b: 13 }

export type Fix = 0 | 1 | null

export interface NodeLp {
  feasible: boolean
  z: Fr
  x: Fr[]
  /** index of the unique fractional variable, or null */
  fractional: number | null
  integral: boolean
}

/** Items with positive value sorted by c_j / a_j decreasing, ties by index (Theorem 7.2). */
export function ratioOrder(d: KnapData): number[] {
  return d.c
    .map((_, i) => i)
    .filter((i) => d.c[i] > 0)
    .sort((i, j) => d.c[j] * d.a[i] - d.c[i] * d.a[j] || i - j)
}

/** LP relaxation of the knapsack with some variables fixed: greedy rule (fixed-at-1 items consume capacity first). */
export function knapsackLp(d: KnapData, fixed: Fix[]): NodeLp {
  const n = d.c.length
  const x: Fr[] = Array.from({ length: n }, () => ZERO)
  let rem = d.b
  let z = 0
  for (let i = 0; i < n; i++) {
    if (fixed[i] === 1) {
      rem -= d.a[i]
      z += d.c[i]
      x[i] = ONE
    }
  }
  if (rem < 0) return { feasible: false, z: ZERO, x, fractional: null, integral: false }
  let zf = fr(z)
  let fractional: number | null = null
  for (const i of ratioOrder(d)) {
    if (fixed[i] !== null) continue
    if (d.a[i] <= rem) {
      rem -= d.a[i]
      x[i] = ONE
      zf = add(zf, fr(d.c[i]))
    } else {
      if (rem > 0) {
        x[i] = fr(rem, d.a[i])
        zf = add(zf, mul(x[i], fr(d.c[i])))
        fractional = i
      }
      break
    }
  }
  return { feasible: true, z: zf, x, fractional, integral: fractional === null }
}

export type NodeStatus = 'active' | 'branched' | 'integral' | 'pruned' | 'infeasible'
export type SelectRule = 'fifo' | 'dfs' | 'best'
export type StartRule = 'none' | 'empty'

export interface BBNode {
  id: number
  parent: number | null
  /** the branching decision that created the node */
  edge: { item: number; value: 0 | 1 } | null
  fixed: Fix[]
  /** B(parent): the bound known when the node was created (null for the root) */
  parentBound: Fr | null
  status: NodeStatus
  lp?: NodeLp
  /** B(j): zLP, or floor(zLP) when rounding is on */
  bound?: Fr
  branchOn?: number
  /** the order in which the LP was solved (1-based) */
  solvedAt?: number
  /** true when the node produced a new incumbent */
  incumbent?: boolean
}

export interface BBState {
  data: KnapData
  rule: SelectRule
  rounding: boolean
  start: StartRule
  nodes: BBNode[]
  zI: Fr | null
  xI: Fr[] | null
  /** incumbent values in the order they were found */
  incumbents: Fr[]
  lps: number
  /** last processed node id (0 before the first step) */
  last: number
}

/** True when every value is an integer (rounding the bound is then legitimate). */
export const integerObjective = (d: KnapData): boolean => d.c.every((v) => Number.isInteger(v))

export function bbInit(data: KnapData, rule: SelectRule = 'fifo', rounding = false, start: StartRule = 'none'): BBState {
  const n = data.c.length
  const root: BBNode = { id: 1, parent: null, edge: null, fixed: Array.from({ length: n }, () => null), parentBound: null, status: 'active' }
  const empty = Array.from({ length: n }, () => ZERO)
  return {
    data,
    rule,
    rounding: rounding && integerObjective(data),
    start,
    nodes: [root],
    zI: start === 'empty' ? ZERO : null,
    xI: start === 'empty' ? empty : null,
    incumbents: [],
    lps: 0,
    last: 0,
  }
}

export const activeNodes = (s: BBState): BBNode[] => s.nodes.filter((n) => n.status === 'active')
export const isDone = (s: BBState): boolean => activeNodes(s).length === 0

/** The node the selection rule would process next (null when the tree is finished). */
export function selectNode(s: BBState): BBNode | null {
  const act = activeNodes(s)
  if (act.length === 0) return null
  const pick = (better: (a: BBNode, b: BBNode) => boolean) => act.reduce((m, n) => (better(n, m) ? n : m))
  if (s.rule === 'fifo') return pick((a, b) => a.id < b.id)
  if (s.rule === 'dfs') return pick((a, b) => (a.parent ?? -1) > (b.parent ?? -1) || ((a.parent ?? -1) === (b.parent ?? -1) && a.id < b.id))
  // best bound: largest parent LP value (the root, with no parent, goes first), ties by smallest label
  return pick((a, b) => {
    const c = a.parentBound === null ? (b.parentBound === null ? 0 : 1) : b.parentBound === null ? -1 : cmpFr(a.parentBound, b.parentBound)
    return c > 0 || (c === 0 && a.id < b.id)
  })
}

/** Solve one LP: process the selected node. Returns the same state object when the tree is finished. */
export function bbStep(s: BBState): BBState {
  const node = selectNode(s)
  if (!node) return s
  const lp = knapsackLp(s.data, node.fixed)
  const nodes = s.nodes.map((n) => ({ ...n }))
  const cur = nodes.find((n) => n.id === node.id)!
  const lps = s.lps + 1
  cur.lp = lp
  cur.solvedAt = lps
  let { zI, xI } = s
  const incumbents = s.incumbents.slice()
  if (!lp.feasible) {
    cur.status = 'infeasible'
  } else {
    const B = s.rounding ? floorFr(lp.z) : lp.z
    cur.bound = B
    if (zI !== null && cmpFr(B, zI) <= 0) {
      cur.status = 'pruned'
    } else if (lp.integral) {
      cur.status = 'integral'
      cur.incumbent = true
      zI = lp.z
      xI = lp.x
      incumbents.push(lp.z)
    } else {
      const k = lp.fractional!
      cur.status = 'branched'
      cur.branchOn = k
      for (const v of [0, 1] as const) {
        const fixed = cur.fixed.slice()
        fixed[k] = v
        nodes.push({ id: nodes.length + 1, parent: cur.id, edge: { item: k, value: v }, fixed, parentBound: B, status: 'active' })
      }
    }
  }
  return { ...s, nodes, zI, xI, incumbents, lps, last: cur.id }
}

/** Run to the end (a binary tree on n items has at most 2^(n+1) − 1 nodes, which is the safety cap). */
export function bbRun(s: BBState): BBState {
  let cur = s
  const cap = 2 ** (s.data.c.length + 1)
  for (let i = 0; i < cap && !isDone(cur); i++) cur = bbStep(cur)
  return cur
}

export interface BBBounds {
  zI: Fr | null
  /** global upper bound, null before the root is solved */
  U: Fr | null
  /** U − zI, null while zI = −∞ or U unknown */
  gap: Fr | null
}

export function bbBounds(s: BBState): BBBounds {
  const root = s.nodes[0]
  if (root.solvedAt === undefined) return { zI: s.zI, U: null, gap: null }
  let U: Fr | null = s.zI
  for (const n of activeNodes(s)) {
    if (n.parentBound !== null && (U === null || cmpFr(n.parentBound, U) > 0)) U = n.parentBound
  }
  const gap = U !== null && s.zI !== null ? sub(U, s.zI) : null
  return { zI: s.zI, U, gap }
}

/** One-line description of the last processed node. */
export function lastAction(s: BBState): string {
  if (s.last === 0) return 'No LP solved yet. Press Step to solve the root.'
  const n = s.nodes.find((m) => m.id === s.last)!
  if (n.status === 'infeasible') return `Node ${n.id}: infeasible`
  const z = n.lp!.z
  const head = `Node ${n.id}: zLP = ${frBoth(z)}, x = ${vecStr(n.lp!.x)}`
  if (n.status === 'branched') return `${head}, branched on x${n.branchOn! + 1}`
  if (n.status === 'pruned') return `${head}: pruned by bound (${frStr(n.bound!)} ≤ ${frStr(s.zI!)})`
  return `${head}: integral: new incumbent`
}

/** Position of the node in the complete binary tree (heap index: child = 2·parent + value). */
export function heapIndex(nodes: BBNode[], id: number): number {
  const n = nodes.find((m) => m.id === id)!
  if (n.parent === null) return 1
  return 2 * heapIndex(nodes, n.parent) + n.edge!.value
}

/** Nodes of the complete binary tree of depth 4 (the full enumeration tree of four binary variables). */
export const ENUMERATION_NODES = 31

/** Heap positions of the nodes the run solved (the others were never created). */
export const solvedPositions = (nodes: BBNode[]): number[] => nodes.filter((n) => n.status !== 'active').map((n) => heapIndex(nodes, n.id))

/* ───────────────────────── problem (G): two variables, exact (f7-2, f7-3, i7-2) ───────────────────────── */

/** a1 x1 + a2 x2 ≤ b with exact entries. */
export interface GCon {
  a1: Fr
  a2: Fr
  b: Fr
}
const gcon = (a1: number, a2: number, b: number): GCon => ({ a1: fr(a1), a2: fr(a2), b: fr(b) })

/** Problem (G): maximize 3x1 + 2x2 s.t. 2x1 + 3x2 ≤ 12, 4x1 + x2 ≤ 10, x ≥ 0 integer. */
export const G_OBJ: [number, number] = [3, 2]
export const G_BASE: GCon[] = [gcon(2, 3, 12), gcon(4, 1, 10)]
const G_NONNEG: GCon[] = [gcon(-1, 0, 0), gcon(0, -1, 0)]

export const G_AXES = { x: [0, 3.2] as [number, number], y: [0, 4.6] as [number, number] }
export const G_LP_REGION: [number, number][] = [[0, 0], [2.5, 0], [1.8, 2.8], [0, 4]]
export const G_HULL: [number, number][] = [[0, 0], [2, 0], [2, 2], [0, 4]]
/** The twelve integer points of the LP region of (G). */
export const G_INTEGER_POINTS: [number, number][] = [
  [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 0], [1, 1], [1, 2], [1, 3],
  [2, 0], [2, 1], [2, 2],
]
export const objValue = (x1: number, x2: number): number => G_OBJ[0] * x1 + G_OBJ[1] * x2

/** f7-2 panels: LP regions, optima and objective values (exact where fractional). */
export const F72 = {
  lp1: { opt: [1.8, 2.8] as [number, number], z: 11 },
  node2: { region: [[0, 0], [1, 0], [1, 10 / 3], [0, 4]] as [number, number][], opt: [1, 10 / 3] as [number, number], zText: '29/3', z: 29 / 3 },
  node3: { region: [[2, 0], [2.5, 0], [2, 2]] as [number, number][], opt: [2, 2] as [number, number], z: 10 },
  node4: { region: [[0, 0], [1, 0], [1, 3], [0, 3]] as [number, number][], opt: [1, 3] as [number, number], z: 9 },
  node5: { point: [0, 4] as [number, number], z: 8 },
  /** the strips removed by the two branchings */
  strip1: [[1, 0], [2, 0], [2, 2], [1.8, 2.8], [1, 10 / 3]] as [number, number][],
  strip2: [[0, 3], [1, 3], [1, 10 / 3], [0, 4]] as [number, number][],
}

/** f7-3: the pieces cut off by the two valid inequalities and the two Gomory cuts. */
export const F73 = {
  removedByX1: [[2, 0], [2.5, 0], [2, 2]] as [number, number][],
  removedBySum: [[0, 4], [1.8, 2.8], [2, 2]] as [number, number][],
  gomory: [
    { text: '2x1 + x2 ≤ 6', p: [0, 6] as [number, number], d: [1, -2] as [number, number] },
    { text: 'x1 + x2 ≤ 13/3', p: [0, 13 / 3] as [number, number], d: [1, -1] as [number, number] },
  ],
}

/** Vertices of {x ≥ 0 : constraints}, exact, de-duplicated. */
export function vertices2(cons: GCon[]): [Fr, Fr][] {
  const all = [...cons, ...G_NONNEG]
  const out: [Fr, Fr][] = []
  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const A = all[i]
      const B = all[j]
      const det = sub(mul(A.a1, B.a2), mul(A.a2, B.a1))
      if (isZero(det)) continue
      const x = div(sub(mul(A.b, B.a2), mul(A.a2, B.b)), det)
      const y = div(sub(mul(A.a1, B.b), mul(A.b, B.a1)), det)
      if (!all.every((c) => cmpFr(add(mul(c.a1, x), mul(c.a2, y)), c.b) <= 0)) continue
      if (out.some((p) => cmpFr(p[0], x) === 0 && cmpFr(p[1], y) === 0)) continue
      out.push([x, y])
    }
  }
  return out
}

export const zOf = (x: [Fr, Fr]): Fr => add(mul(fr(G_OBJ[0]), x[0]), mul(fr(G_OBJ[1]), x[1]))

/** Lexicographically smallest optimal vertex (x1, then x2) and whether other optimal vertices exist. */
export function optimumG(cons: GCon[]): { x: [Fr, Fr]; z: Fr; alternatives: boolean; vertices: [Fr, Fr][] } {
  const vs = vertices2(cons)
  let best = zOf(vs[0])
  for (const v of vs) if (cmpFr(zOf(v), best) > 0) best = zOf(v)
  const opt = vs.filter((v) => cmpFr(zOf(v), best) === 0).sort((p, q) => cmpFr(p[0], q[0]) || cmpFr(p[1], q[1]))
  return { x: opt[0], z: best, alternatives: opt.length > 1, vertices: vs }
}

/** Vertices as numbers in counter-clockwise order (for drawing the region). */
export function polygonOf(vs: [Fr, Fr][]): [number, number][] {
  const pts = vs.map((v) => [toNumber(v[0]), toNumber(v[1])] as [number, number])
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
  return pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx))
}

export interface TableauRowG {
  basic: string
  /** coefficients of the two non-basic variables */
  coef: [Fr, Fr]
  rhs: Fr
  fractional: boolean
}
export interface AnalysisG {
  x: [Fr, Fr]
  z: Fr
  zFloor: Fr
  alternatives: boolean
  integral: boolean
  nonbasic: [string, string]
  rows: TableauRowG[]
  vertices: [Fr, Fr][]
}

/** Variable names: x1, x2, then one slack per constraint (s1, s2 for the original rows, s3 … for cuts). */
export const varNames = (m: number): string[] => ['x1', 'x2', ...Array.from({ length: m }, (_, k) => `s${k + 1}`)]

/** Every variable as an affine function [const, coef of x1, coef of x2] of the structural variables. */
function affine(cons: GCon[]): Fr[][] {
  return [
    [ZERO, ONE, ZERO],
    [ZERO, ZERO, ONE],
    ...cons.map((c) => [c.b, neg(c.a1), neg(c.a2)]),
  ]
}

/** Optimal LP solution of (G) with the given extra constraints, and its optimal tableau (exact). */
export function analyseG(cons: GCon[]): AnalysisG {
  const opt = optimumG(cons)
  const names = varNames(cons.length)
  const f = affine(cons)
  const val = (v: Fr[]): Fr => add(v[0], add(mul(v[1], opt.x[0]), mul(v[2], opt.x[1])))
  const tight = f.map((v, i) => (isZero(val(v)) ? i : -1)).filter((i) => i >= 0)
  const objAff = [ZERO, fr(G_OBJ[0]), fr(G_OBJ[1])]
  let chosen: { pair: [number, number]; P: Fr[][]; x0: Fr[] } | null = null
  for (let a = 0; a < tight.length && !chosen; a++) {
    for (let b = a + 1; b < tight.length && !chosen; b++) {
      const u = f[tight[a]]
      const v = f[tight[b]]
      const det = sub(mul(u[1], v[2]), mul(u[2], v[1]))
      if (isZero(det)) continue
      // x = x0 + P (u, v)^T with M = [[u1, u2], [v1, v2]]
      const inv = [
        [div(v[2], det), div(neg(u[2]), det)],
        [div(neg(v[1]), det), div(u[1], det)],
      ]
      const P = inv
      const x0 = [add(mul(P[0][0], neg(u[0])), mul(P[0][1], neg(v[0]))), add(mul(P[1][0], neg(u[0])), mul(P[1][1], neg(v[0])))]
      // reduced costs: objective as a function of (u, v)
      const ru = add(mul(objAff[1], P[0][0]), mul(objAff[2], P[1][0]))
      const rv = add(mul(objAff[1], P[0][1]), mul(objAff[2], P[1][1]))
      if (cmpFr(ru, ZERO) <= 0 && cmpFr(rv, ZERO) <= 0) chosen = { pair: [tight[a], tight[b]], P, x0 }
    }
  }
  if (!chosen) {
    // cannot happen for a bounded LP at an optimal vertex; fall back to the first independent tight pair
    throw new Error('analyseG: no dual-feasible basis')
  }
  const { pair, P } = chosen
  const rows: TableauRowG[] = []
  f.forEach((v, i) => {
    if (i === pair[0] || i === pair[1]) return
    // w = w0 + w_u u + w_v v, row: w − w_u u − w_v v = w0
    const wu = add(mul(v[1], P[0][0]), mul(v[2], P[1][0]))
    const wv = add(mul(v[1], P[0][1]), mul(v[2], P[1][1]))
    const w0 = val(v)
    rows.push({ basic: names[i], coef: [neg(wu), neg(wv)], rhs: w0, fractional: !isInt(w0) })
  })
  return {
    x: opt.x,
    z: opt.z,
    zFloor: floorFr(opt.z),
    alternatives: opt.alternatives,
    integral: isInt(opt.x[0]) && isInt(opt.x[1]),
    nonbasic: [names[pair[0]], names[pair[1]]],
    rows,
    vertices: opt.vertices,
  }
}

export interface CutG {
  /** stored with integer coefficients (slack integer) */
  con: GCon
  /** displayed form p x1 + q x2 ≤ r (p, q coprime integers, r rational) */
  p: bigint
  q: bigint
  r: Fr
  /** basic variable of the tableau row it was read from */
  from: string
  /** the cut in slack variables: Σ frac · var ≥ f0, with the fractional parts exact */
  slack: { name: string; frac: Fr }[]
  f0: Fr
  rounded: boolean
}

/** Gomory cut from row `rowIndex` of the optimal tableau of `cons` (null when that row's right-hand side is integral). */
export function gomoryCut(cons: GCon[], rowIndex: number, round: boolean): CutG | null {
  const an = analyseG(cons)
  const row = an.rows[rowIndex]
  if (!row || !row.fractional) return null
  const names = varNames(cons.length)
  const f = affine(cons)
  const nb = an.nonbasic.map((nm) => f[names.indexOf(nm)])
  const fracs = row.coef.map(fracPart)
  const f0 = fracPart(row.rhs)
  // Σ f_j (c_j + α_j x1 + β_j x2) ≥ f0  →  A1 x1 + A2 x2 ≤ R
  let A1 = ZERO
  let A2 = ZERO
  let R = neg(f0)
  nb.forEach((v, j) => {
    A1 = sub(A1, mul(fracs[j], v[1]))
    A2 = sub(A2, mul(fracs[j], v[2]))
    R = add(R, mul(fracs[j], v[0]))
  })
  const L = [A1.d, A2.d, R.d].reduce(blcm, 1n)
  const a1 = (A1.n * L) / A1.d
  const a2 = (A2.n * L) / A2.d
  const b = (R.n * L) / R.d
  const g = bgcd(a1, a2) || 1n
  let p = a1 / g
  let q = a2 / g
  let r = fr(b, g)
  let con: GCon = { a1: fr(a1), a2: fr(a2), b: fr(b) }
  if (round) {
    r = floorFr(r)
    con = { a1: fr(p), a2: fr(q), b: r }
  }
  if (p === 0n && q === 0n) return null
  return {
    con,
    p,
    q,
    r,
    from: row.basic,
    slack: an.nonbasic.map((name, j) => ({ name, frac: fracs[j] })),
    f0,
    rounded: round,
  }
}

/** "x1 + x2 ≤ 13/3", "2x1 + x2 ≤ 6", "−x1 + 3x2 ≤ 2". */
export function cutText(c: Pick<CutG, 'p' | 'q' | 'r'>): string {
  const term = (k: bigint, v: string, first: boolean): string => {
    if (k === 0n) return ''
    const mag = k < 0n ? -k : k
    const body = `${mag === 1n ? '' : mag.toString()}${v}`
    if (first) return `${k < 0n ? '−' : ''}${body}`
    return ` ${k < 0n ? '−' : '+'} ${body}`
  }
  const lhs = term(c.p, 'x1', true) + term(c.q, 'x2', c.p === 0n)
  return `${lhs} ≤ ${frStr(c.r)}`
}

/** "9/10 s1 + 3/10 s2 ≥ 4/5". */
export function slackText(c: Pick<CutG, 'slack' | 'f0'>): string {
  const terms = c.slack.filter((t) => !isZero(t.frac)).map((t) => `${isInt(t.frac) && t.frac.n === 1n ? '' : `${frStr(t.frac)} `}${t.name}`)
  return `${terms.join(' + ')} ≥ ${frStr(c.f0)}`
}

export const MAX_CUTS = 20

/* ───────────────────────── f7-4: cover inequalities for (K) ───────────────────────── */

export const K_PROBLEM = { c: [24, 20, 17, 13, 9, 6], a: [8, 7, 6, 5, 4, 3], b: 16 }
/** Bars: LP optimal values with the listed inequalities added (exact). */
export const F74_BARS = [
  { key: 'LP(0)', text: 'plain LP', cuts: [] as number[][], value: fr(281, 6), valueText: '281/6', series: 'lib-c1' as const },
  { key: 'LP + A', text: 'A: x1 + x2 + x3 ≤ 2', cuts: [[0, 1, 2]], value: fr(233, 5), valueText: '233/5', series: 'lib-c2' as const },
  { key: 'LP + A + B', text: 'A and B: x1 + x2 + x4 ≤ 2', cuts: [[0, 1, 2], [0, 1, 3]], value: fr(93, 2), valueText: '93/2', series: 'lib-c2' as const },
  { key: 'LP(1)', text: 'four triples of items 1–4', cuts: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]], value: fr(93, 2), valueText: '93/2', series: 'lib-c2' as const },
  { key: 'LP(2)', text: 'x1 + x2 + x3 + x4 ≤ 2 only', cuts: [[0, 1, 2, 3]], value: fr(185, 4), valueText: '185/4', series: 'lib-c3' as const },
]
export const K_INTEGER_OPTIMUM = 44
export const K_ROUNDED_BOUND = 46
