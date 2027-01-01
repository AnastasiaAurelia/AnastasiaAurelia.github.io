/** UC64 chapter 8 — speed-up / token model of a team (i8-1), file-collision probability (i8-2), channel counts (f8-2), task ledger (f8-4). Pure maths, unit-tested. */

// ---- i8-1 team time and tokens ----
export type Pattern = 'orchestrated' | 'swarm'
export interface TeamParams {
  T1: number
  p: number
  n: number
  c: number
  pattern: Pattern
  s: number
  w: number
  f: number
  m: number
  q: number
}
export const TEAM_DEFAULTS: TeamParams = { T1: 120, p: 0.75, n: 4, c: 10, pattern: 'orchestrated', s: 6000, w: 4000, f: 0.5, m: 1500, q: 500 }

/** T_n = c + (1 - p) T1 + p T1 / n. */
export const teamTime = (T1: number, p: number, n: number, c: number): number => c + (1 - p) * T1 + (p * T1) / n
/** Break-even overhead c* = p T1 (1 - 1/n): the overhead at which the team time equals T1. */
export const breakEvenOverhead = (T1: number, p: number, n: number): number => p * T1 * (1 - 1 / n)
export const costSingle = (s: number, w: number, n: number): number => s + n * w
export const costOrchestrated = (s: number, w: number, f: number, m: number, n: number): number => s + n * (f * s + w) + n * m
export const costSwarm = (s: number, w: number, q: number, n: number): number => n * (s + w) + n * (n - 1) * q
export const channelsOrchestrated = (n: number): number => n
export const channelsSwarm = (n: number): number => (n * (n - 1)) / 2
export const channelsHybrid = (n: number, k: number): number => n + k

export type TeamStatus = 'faster' | 'slower' | 'same'
export interface TeamResult {
  time: number
  speedup: number
  breakEven: number
  single: number
  orchestrated: number
  swarm: number
  selectedCost: number
  costRatio: number
  channels: number
  status: TeamStatus
  overheadExceeds: boolean
}
export function team(p: TeamParams): TeamResult {
  const time = teamTime(p.T1, p.p, p.n, p.c)
  const breakEven = breakEvenOverhead(p.T1, p.p, p.n)
  const single = costSingle(p.s, p.w, p.n)
  const orchestrated = costOrchestrated(p.s, p.w, p.f, p.m, p.n)
  const swarm = costSwarm(p.s, p.w, p.q, p.n)
  const selectedCost = p.pattern === 'orchestrated' ? orchestrated : swarm
  const eps = 1e-9
  return {
    time,
    speedup: p.T1 / time,
    breakEven,
    single,
    orchestrated,
    swarm,
    selectedCost,
    costRatio: selectedCost / single,
    channels: p.pattern === 'orchestrated' ? channelsOrchestrated(p.n) : channelsSwarm(p.n),
    status: Math.abs(time - p.T1) < eps ? 'same' : time < p.T1 ? 'faster' : 'slower',
    overheadExceeds: p.c > breakEven + eps,
  }
}

// ---- i8-2 collisions ----
/** Probability that n agents, each editing k files drawn uniformly from m, pick pairwise disjoint sets. */
export function disjointProbability(m: number, k: number, n: number): number {
  if (k > m || m < n * k) return 0
  let prob = 1
  for (let i = 1; i < n; i++) {
    // C(m - i k, k) / C(m, k) = prod_{j<k} (m - i k - j) / (m - j)
    for (let j = 0; j < k; j++) prob *= (m - i * k - j) / (m - j)
  }
  return prob
}
export const collisionProbability = (m: number, k: number, n: number): number => (m < n * k ? 1 : 1 - disjointProbability(m, k, n))
/** Expected number of files shared by a pair of agents: k^2 / m. */
export const expectedSharedPerPair = (m: number, k: number): number => (k * k) / m

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
/** Each agent picks k distinct files out of m (partial Fisher–Yates); deterministic for a given seed. */
export function drawEdits(m: number, k: number, n: number, seed: number): number[][] {
  if (k > m) return []
  const rand = mulberry32(seed * 7919 + m * 31 + k * 17 + n)
  const out: number[][] = []
  for (let a = 0; a < n; a++) {
    const pool = Array.from({ length: m }, (_, i) => i)
    for (let i = 0; i < k; i++) {
      const j = i + Math.floor(rand() * (m - i))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    out.push(pool.slice(0, k).sort((x, y) => x - y))
  }
  return out
}
/** Files edited by two or more agents in a draw. */
export function sharedFiles(draw: number[][]): number[] {
  const count = new Map<number, number>()
  for (const a of draw) for (const f of a) count.set(f, (count.get(f) ?? 0) + 1)
  return [...count.entries()].filter(([, v]) => v >= 2).map(([f]) => f).sort((a, b) => a - b)
}

// ---- f8-4 task ledger ----
export interface Task {
  name: string
  hours: number
  after: string[]
}
export const LEDGER: Task[] = [
  { name: 'A', hours: 3, after: [] },
  { name: 'B', hours: 4, after: ['A'] },
  { name: 'C', hours: 5, after: ['A'] },
  { name: 'E', hours: 2, after: ['A'] },
  { name: 'D', hours: 2, after: ['B'] },
  { name: 'F', hours: 3, after: ['B', 'C', 'D'] },
]
/** Earliest finish of every task (tasks must be listed after their predecessors). */
export function earliestFinish(tasks: Task[]): Record<string, number> {
  const ef: Record<string, number> = {}
  for (const t of tasks) ef[t.name] = Math.max(0, ...t.after.map((a) => ef[a])) + t.hours
  return ef
}
/** The longest chain: walk back from the last-finishing task through the predecessor that finishes latest. */
export function criticalPath(tasks: Task[]): string[] {
  const ef = earliestFinish(tasks)
  const byName = new Map(tasks.map((t) => [t.name, t]))
  let cur = tasks.reduce((best, t) => (ef[t.name] > ef[best.name] ? t : best), tasks[0])
  const path = [cur.name]
  while (cur.after.length > 0) {
    const prev = cur.after.reduce((best, a) => (ef[a] > ef[best] ? a : best), cur.after[0])
    path.unshift(prev)
    cur = byName.get(prev) as Task
  }
  return path
}
export const totalWork = (tasks: Task[]): number => tasks.reduce((t, k) => t + k.hours, 0)
