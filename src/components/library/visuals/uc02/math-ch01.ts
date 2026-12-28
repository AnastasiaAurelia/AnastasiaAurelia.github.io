/** UC02 chapter 1 — pure maths for f1-1 … f1-4, i1-1, i1-2 (probability models and axioms). */

export function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y) [x, y] = [y, x % y]
  return x
}

/** num/den reduced to lowest terms ("0/1" for a zero numerator); den must be positive. */
export function reduceFraction(num: number, den: number): [number, number] {
  if (num === 0) return [0, 1]
  const g = gcd(num, den)
  return [num / g, den / g]
}

/* ───────────── f1-1: two rolls of a four-sided die ───────────── */

export const DIE4 = [1, 2, 3, 4] as const
/** All 16 ordered outcomes (x = first roll, y = second roll), x-major. */
export const OUTCOMES16: [number, number][] = DIE4.flatMap((x) => DIE4.map((y) => [x, y] as [number, number]))

/* ───────────── f1-2 / f1-3: Venn diagrams ───────────── */

export interface VennCircle {
  cx: number
  cy: number
  r: number
}
/** Three-circle Venn geometry in a 100 × 90 rectangle (A upper left, B upper right, C bottom centre). */
export const VENN3 = { w: 100, h: 90, A: { cx: 36, cy: 34, r: 30 }, B: { cx: 64, cy: 34, r: 30 }, C: { cx: 50, cy: 58, r: 30 } } as const

const inside = (c: VennCircle, x: number, y: number) => (x - c.cx) ** 2 + (y - c.cy) ** 2 <= c.r ** 2

/** Pattern "abc" of 0/1 flags (in A, in B, in C) of a point of the Venn rectangle. */
export function vennCode(x: number, y: number): string {
  return `${inside(VENN3.A, x, y) ? 1 : 0}${inside(VENN3.B, x, y) ? 1 : 0}${inside(VENN3.C, x, y) ? 1 : 0}`
}

export const REGION_CODES = ['000', '100', '010', '001', '110', '101', '011', '111'] as const

/** Label position of each region: the point of the region closest to its centroid (always inside the region). */
export function vennLabelPoints(step = 0.5): Record<string, [number, number]> {
  const sum: Record<string, [number, number, number]> = {}
  const pts: Record<string, [number, number][]> = {}
  for (let x = step / 2; x < VENN3.w; x += step) {
    for (let y = step / 2; y < VENN3.h; y += step) {
      const c = vennCode(x, y)
      const s = (sum[c] ??= [0, 0, 0])
      s[0] += x
      s[1] += y
      s[2] += 1
      ;(pts[c] ??= []).push([x, y])
    }
  }
  const out: Record<string, [number, number]> = {}
  for (const c of REGION_CODES) {
    const [sx, sy, n] = sum[c]
    const m: [number, number] = [sx / n, sy / n]
    // outside region 000 the centroid is nudged into the region if it left it (non-convex shapes)
    out[c] = pts[c].reduce((best, p) => (Math.hypot(p[0] - m[0], p[1] - m[1]) < Math.hypot(best[0] - m[0], best[1] - m[1]) ? p : best))
  }
  out['000'] = [12, 80] // outside all circles: a corner reads better than the (arbitrary) centroid
  return out
}

/** The four events shaded in f1-2, as sets of region codes. */
export const VENN_EVENTS = [
  { key: 'any', title: 'A ∪ B ∪ C', name: 'at least one occurs', regions: ['100', '010', '001', '110', '101', '011', '111'] },
  { key: 'none', title: 'Aᶜ ∩ Bᶜ ∩ Cᶜ', name: 'none occurs', regions: ['000'] },
  { key: 'one', title: 'exactly one', name: 'exactly one occurs', regions: ['100', '010', '001'] },
  { key: 'ab', title: 'A ∩ B ∩ Cᶜ', name: 'A and B but not C', regions: ['110'] },
] as const

/** f1-3 survey, in hundredths so every check is exact integer arithmetic. */
export const SURVEY = { neither: 20, fictionOnly: 32, both: 30, nonfictionOnly: 18 } as const

/* ───────────── f1-4 / i1-1: the meeting problem ───────────── */

export interface GridMeeting {
  /** (N+1)² equally likely outcomes. */
  outcomes: number
  nonMeeting: number
  meeting: number
  /** P_N(meet) as a float and as the unreduced meeting/outcomes pair. */
  p: number
  /** w = k/N hours. */
  w: number
  /** 1 − (1 − w)², and its reduced fraction k(2N − k)/N². */
  continuous: number
  continuousFraction: [number, number]
  gap: number
}

/** Discrete model on the grid {0, 1/N, …, 1}² with patience k steps (0 ≤ k ≤ N, N ≥ 1). */
export function gridMeeting(N: number, k: number): GridMeeting {
  const outcomes = (N + 1) ** 2
  const nonMeeting = (N - k) * (N - k + 1)
  const meeting = outcomes - nonMeeting
  const w = k / N
  const continuous = 1 - (1 - w) ** 2
  const p = meeting / outcomes
  return { outcomes, nonMeeting, meeting, p, w, continuous, continuousFraction: reduceFraction(k * (2 * N - k), N * N), gap: p - continuous }
}

/** Same count by brute force over the grid (used by the tests and by the dot colouring). */
export function isMeeting(i: number, j: number, k: number): boolean {
  return Math.abs(i - j) <= k
}

/** Points of the P_N chart: every N' in 1…maxN for which w·N' is an integer step, with k' = w·N' (always includes the current N). */
export function meetingSeries(N: number, k: number, maxN = 60): { N: number; k: number; p: number }[] {
  const out: { N: number; k: number; p: number }[] = []
  for (let n = 1; n <= maxN; n++) {
    if ((k * n) % N !== 0) continue
    const kk = (k * n) / N
    out.push({ N: n, k: kk, p: gridMeeting(n, kk).p })
  }
  return out
}

/** Hours → "20 min" style (minutes with at most one decimal). */
export function minutesText(w: number): string {
  const m = Number((w * 60).toFixed(1))
  return `${m} min`
}

/* ───────────── i1-2: relative frequencies ───────────── */

/** mulberry32 pseudo-random generator: returns floats in [0, 1). */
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

export type FreqEventKey = 'sum6' | 'equal' | 'min2'
export const FREQ_EVENTS: { key: FreqEventKey; label: string; test: (x: number, y: number) => boolean; favourable: number }[] = [
  { key: 'sum6', label: 'X + Y ≥ 6', test: (x, y) => x + y >= 6, favourable: 6 },
  { key: 'equal', label: 'X = Y', test: (x, y) => x === y, favourable: 4 },
  { key: 'min2', label: 'min(X, Y) = 2', test: (x, y) => Math.min(x, y) === 2, favourable: 5 },
]

/** The first `count` trials of the seeded stream (trial i uses draws 2i and 2i+1), so extending a run keeps its prefix. */
export function drawTrials(seed: number, count: number): [number, number][] {
  const rnd = mulberry32(seed)
  const out: [number, number][] = []
  for (let i = 0; i < count; i++) {
    const x = Math.floor(rnd() * 4) + 1
    const y = Math.floor(rnd() * 4) + 1
    out.push([x, y])
  }
  return out
}

/** Index 0…15 of the outcome (x, y) in the x-major order of OUTCOMES16. */
export const outcomeIndex = (x: number, y: number) => (x - 1) * 4 + (y - 1)

export interface FreqSummary {
  n: number
  count: number
  /** Running observed fraction after each trial (length n). */
  running: number[]
  counts16: number[]
}

export function summarize(trials: [number, number][], test: (x: number, y: number) => boolean): FreqSummary {
  const running: number[] = []
  const counts16 = new Array<number>(16).fill(0)
  let c = 0
  trials.forEach(([x, y], i) => {
    if (test(x, y)) c++
    counts16[outcomeIndex(x, y)]++
    running.push(c / (i + 1))
  })
  return { n: trials.length, count: c, running, counts16 }
}

/** Typical wobble sqrt(p(1−p)/n). */
export const wobble = (p: number, n: number) => (n > 0 ? Math.sqrt((p * (1 - p)) / n) : 0)
