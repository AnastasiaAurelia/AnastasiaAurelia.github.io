import { normalCdf } from './math-ch13'
import { wilson } from './math-ch14'

/** Pure maths for UC64 chapter 18 (project capstone). */

// ---- f18-1: deadline calendar ----
const DAY0 = Date.UTC(2026, 9, 9) // Fri Oct 9, 2026 (month index 9)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export function dayDate(day: number): { weekday: string; label: string } {
  const d = new Date(DAY0 + day * 86400000)
  return { weekday: WEEKDAYS[d.getUTCDay()], label: `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}` }
}
export type Lane = 'project' | 'other'
export interface Milestone {
  day: number
  label: string
  lane: Lane
  /** Hollow marker (a release date, not a deadline). */
  release?: boolean
}
export const MILESTONES: Milestone[] = [
  { day: -4, label: 'HW1 released', lane: 'other', release: true },
  { day: 0, label: 'Proposal', lane: 'project' },
  { day: 21, label: 'HW1 due', lane: 'other' },
  { day: 28, label: 'Midpoint demo and midway report', lane: 'project' },
  { day: 35, label: 'Paper video', lane: 'other' },
  { day: 52, label: 'Paper-video peer reviews', lane: 'other' },
  { day: 57, label: 'HW2 peer reviews', lane: 'other' },
  { day: 61, label: 'Demo Day, 3:30–6:30 p.m.', lane: 'project' },
  { day: 63, label: 'Final report', lane: 'project' },
]
export const MIDPOINT_DAY = 28
export const SPAN_DAYS = 63
export const afterMidpointShare = (): number => (SPAN_DAYS - MIDPOINT_DAY) / SPAN_DAYS

// ---- f18-2: grade weights ----
export interface Weight {
  name: string
  pts: number
  group: 'Project' | 'Homework' | 'HW-based quizzes' | 'Paper video' | 'Peer review'
}
export const WEIGHTS: Weight[] = [
  { name: 'Proposal', pts: 5, group: 'Project' },
  { name: 'Midway report', pts: 5, group: 'Project' },
  { name: 'Midpoint demo', pts: 5, group: 'Project' },
  { name: 'Final submission', pts: 15, group: 'Project' },
  { name: 'Final system demo', pts: 10, group: 'Project' },
  { name: 'HW1', pts: 7.5, group: 'Homework' },
  { name: 'HW2', pts: 7.5, group: 'Homework' },
  { name: 'Quiz 1', pts: 7.5, group: 'HW-based quizzes' },
  { name: 'Quiz 2', pts: 7.5, group: 'HW-based quizzes' },
  { name: 'Paper video', pts: 10, group: 'Paper video' },
  { name: 'Paper-video reviews', pts: 5, group: 'Peer review' },
  { name: 'Midway-demo reviews', pts: 5, group: 'Peer review' },
  { name: 'HW2 evaluations', pts: 5, group: 'Peer review' },
  { name: 'Final-demo reviews', pts: 5, group: 'Peer review' },
]
export const RUBRIC: { name: string; pts: number }[] = [
  { name: 'Introduction', pts: 2 },
  { name: 'Related Work', pts: 1 },
  { name: 'Environment and Data', pts: 1 },
  { name: 'Methods', pts: 5 },
  { name: 'Results', pts: 10 },
  { name: 'Discussion', pts: 1 },
  { name: 'Reproducibility', pts: 5 },
]
export const groupTotal = (g: Weight['group']): number => WEIGHTS.filter((w) => w.group === g).reduce((s, w) => s + w.pts, 0)
/** Final submission is 15 % of the grade for 25 rubric points: 0.6 percentage points each. */
export const PCT_PER_POINT = 15 / 25

// ---- f18-3: memo questions → HW1 problems ----
export const HW1_PROBLEMS: { id: string; name: string; pts: number }[] = [
  { id: 'P3', name: 'bm25', pts: 8 },
  { id: 'P6', name: 'tool_protocol', pts: 4 },
  { id: 'P7', name: 'agent_loop', pts: 8 },
  { id: 'P9', name: 'search_docs', pts: 5 },
  { id: 'P10', name: 'terminal', pts: 6 },
  { id: 'P11', name: 'compaction', pts: 8 },
  { id: 'P12', name: 'memory', pts: 8 },
  { id: 'P13', name: 'interactive', pts: 7 },
]
export const MAPPED_POINTS = HW1_PROBLEMS.reduce((s, p) => s + p.pts, 0)
export const HW1_TOTAL = 118
export const MEMO_POINTS = 20

// ---- i18-1: how many tasks make a comparison believable? ----
export const Z95 = 1.96
export const Z_POWER80 = 0.8416
export const N_REQ_CAP = 100000

export interface CompareStats {
  p1: number
  p2: number
  ci1: [number, number]
  ci2: [number, number]
  d: number
  se: number
  /** null when SE = 0 (all tasks agree). */
  z: number | null
  pValue: number | null
  /** null when d = 0 or SE = 0; computed from |d|. */
  nReq: number | null
  noGap: boolean
  seZero: boolean
  baselineAhead: boolean
}

export function compareStats(n: number, k1: number, k2: number): CompareStats {
  const p1 = k1 / n
  const p2 = k2 / n
  const d = p1 - p2
  const v = p1 * (1 - p1) + p2 * (1 - p2)
  const se = Math.sqrt(v / n)
  const seZero = se < 1e-12
  const noGap = Math.abs(d) < 1e-12
  const z = seZero ? null : d / se
  const pValue = z === null ? null : 2 * (1 - normalCdf(Math.abs(z)))
  const nReq = noGap || seZero ? null : Math.ceil(((Z95 + Z_POWER80) ** 2 * v) / (d * d) - 1e-9)
  return { p1, p2, ci1: wilson(k1, n), ci2: wilson(k2, n), d, se, z, pValue, nReq, noGap, seZero, baselineAhead: d < -1e-12 }
}

/** Lower 95 % bound on the success rate after n successes in n tasks: 0.025^(1/n). */
export const allSuccessLower = (n: number): number => 0.025 ** (1 / n)
/** Smallest n whose all-success lower bound reaches `target`. */
export const tasksForLower = (target: number): number => Math.ceil(Math.log(0.025) / Math.log(target) - 1e-9)
