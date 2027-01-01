/** UC64 chapter 2 — sampling pipeline, attention weights, memory per sequence, roofline, voting (pure maths, unit-tested). */

export const TOKENS = ['be', 'begin', 'go', 'start', 'get', 'become', 'enter', 'take', 'end', 'graduate'] as const
const P_RAW = [0.1501, 0.0855, 0.0627, 0.0496, 0.039, 0.0342, 0.0313, 0.022, 0.0192, 0.018]
/** The lecture's ten probabilities restricted and renormalised: q_v = p_v / 0.5116. */
export const Q: number[] = P_RAW.map((p) => p / 0.5116)

export interface SampleResult {
  /** Tempered distribution r (step 1). */
  tempered: number[]
  /** Final distribution (zero for removed tokens). */
  final: number[]
  kept: boolean[]
  keptCount: number
  /** Probability of the most likely token in the final distribution. */
  top: number
  /** Entropy of the final distribution in nats. */
  entropy: number
  /** Tempered mass of the final survivors, before the last renormalisation. */
  massKept: number
  /** Indices sorted by tempered probability, descending (ties by index). */
  order: number[]
  /** Cumulative tempered mass along `order`. */
  cumulative: number[]
}

/** Tempered distribution with log-sum-exp so tiny T never gives NaN. */
export function temper(q: number[], T: number): number[] {
  const z = q.map((v) => Math.log(v) / T)
  const m = Math.max(...z)
  const e = z.map((v) => Math.exp(v - m))
  const s = e.reduce((a, b) => a + b, 0)
  return e.map((v) => v / s)
}

/** Pipeline in the fixed order: temperature, top-k, top-p, renormalise. */
export function applySampler(T: number, k: number, p: number, q: number[] = Q): SampleResult {
  const n = q.length
  const tempered = temper(q, T)
  const order = [...Array(n).keys()].sort((a, b) => tempered[b] - tempered[a] || a - b)
  let cum = 0
  const cumulative = order.map((i) => (cum += tempered[i]))
  // top-k: keep the k largest
  const keepK = new Set(order.slice(0, Math.max(1, Math.min(n, Math.round(k)))))
  const sumK = [...keepK].reduce((s, i) => s + tempered[i], 0)
  // top-p over the renormalised step-2 survivors, smallest prefix whose cumulative mass >= p (tolerance 1e-9)
  const sortedK = order.filter((i) => keepK.has(i))
  const keep = new Set<number>()
  let c = 0
  for (const i of sortedK) {
    keep.add(i)
    c += tempered[i] / sumK
    if (c >= p - 1e-9) break
  }
  const massKept = [...keep].reduce((s, i) => s + tempered[i], 0)
  const final = tempered.map((v, i) => (keep.has(i) ? v / massKept : 0))
  const kept = tempered.map((_, i) => keep.has(i))
  const entropy = final.reduce((s, v) => (v > 0 ? s - v * Math.log(v) : s), 0)
  return { tempered, final, kept, keptCount: keep.size, top: Math.max(...final), entropy: Math.abs(entropy) < 1e-12 ? 0 : entropy, massKept, order, cumulative }
}

/** Small seeded generator (mulberry32) for the fixed-seed sample button. */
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

/** Draw `count` samples from `dist` by inverse CDF; returns the empirical frequency of every token. */
export function drawSamples(dist: number[], count = 1000, seed = 7): number[] {
  const rnd = mulberry32(seed)
  const counts = dist.map(() => 0)
  const last = dist.reduce((l, v, i) => (v > 0 ? i : l), 0)
  for (let s = 0; s < count; s++) {
    const u = rnd()
    let acc = 0
    let pick = last
    for (let i = 0; i < dist.length; i++) {
      acc += dist[i]
      if (u < acc && dist[i] > 0) {
        pick = i
        break
      }
    }
    counts[pick] += 1
  }
  return counts.map((c) => c / count)
}

/** Probability text: values below 1e-12 show as 0.0000, never NaN. */
export function fmtP(v: number, digits = 4): string {
  if (!Number.isFinite(v) || Math.abs(v) < 1e-12) return (0).toFixed(digits)
  return v.toFixed(digits)
}

// ---- f2-2 attention worked example ----
export const SCORES_SCALED = [
  [0.7071, null, null],
  [0.0, 0.7071, null],
  [0.7071, 2.1213, 2.8284],
] as const
export const V = [
  [2, 0],
  [0, 1],
  [2, 1],
]

/** Causal softmax weights from raw scores QK^T (already divided by sqrt(d)); null = masked. */
export function causalWeights(scores: (number | null)[][]): (number | null)[][] {
  return scores.map((row) => {
    const live = row.filter((v): v is number => v !== null)
    const m = Math.max(...live)
    const e = row.map((v) => (v === null ? null : Math.exp(v - m)))
    const s = e.reduce<number>((a, b) => a + (b ?? 0), 0)
    return e.map((v) => (v === null ? null : v / s))
  })
}

/** Exact scaled scores of Worked example 2.5 (lower triangle of QK^T / sqrt(2)). */
export const EXACT_SCORES: (number | null)[][] = [
  [1 / Math.SQRT2, null, null],
  [0, 1 / Math.SQRT2, null],
  [1 / Math.SQRT2, 3 / Math.SQRT2, 4 / Math.SQRT2],
]

export function attentionOutputs(w: (number | null)[][], v: number[][] = V): number[][] {
  return w.map((row) => [0, 1].map((d) => row.reduce<number>((s, x, j) => s + (x ?? 0) * v[j][d], 0)))
}

// ---- f2-3 memory per sequence ----
export const KV_BYTES_PER_TOKEN = 2 * 32 * 8 * 128 * 2 // keys+values, 32 layers, 8 heads, d 128, 16-bit = 131072
export const LINEAR_STATE_BYTES = 32 * 8 * 128 * 128 * 2 // 8 388 608
export const fullBytes = (n: number): number => KV_BYTES_PER_TOKEN * n
export const linearBytes = (): number => LINEAR_STATE_BYTES
/** 8 full-attention layers (cache 32768 B per token) and 24 linear layers (24 × 8 × 128 × 128 × 2 B state). */
export const hybridBytes = (n: number): number => 32768 * n + 24 * 8 * 128 * 128 * 2

/** Context length at which the full cache equals the linear-attention state. */
export const crossoverContext = (): number => LINEAR_STATE_BYTES / KV_BYTES_PER_TOKEN

export function fmtBytes(b: number): string {
  if (!Number.isFinite(b)) return '—'
  if (b >= 1e9) return `${(b / 1e9).toFixed(3)} GB`
  if (b >= 1e6) return `${(b / 1e6).toFixed(2)} MB`
  if (b >= 1e3) return `${(b / 1e3).toFixed(1)} kB`
  return `${Math.round(b)} B`
}

// ---- f2-4 roofline ----
export const PEAK_TFLOPS = 1000
export const BANDWIDTH_TBS = 3
export const roof = (intensity: number): number => Math.min(PEAK_TFLOPS, BANDWIDTH_TBS * intensity)
export const ridgeIntensity = (): number => PEAK_TFLOPS / BANDWIDTH_TBS

// ---- i2-2 coverage and majority vote ----
export function binomial(n: number, k: number): number {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return r
}

/** C(k) = 1 − (1 − p)^k, never above 1. */
export function coverage(p: number, k: number): number {
  return Math.min(1, 1 - Math.pow(1 - p, k))
}

/** M(k) = P(more than k/2 of k independent samples are correct), odd k. */
export function majority(p: number, k: number): number {
  let s = 0
  for (let j = Math.floor(k / 2) + 1; j <= k; j++) s += binomial(k, j) * Math.pow(p, j) * Math.pow(1 - p, k - j)
  return Math.min(1, s)
}

/** Largest odd number <= k. */
export const oddAtMost = (k: number): number => (k % 2 === 1 ? k : Math.max(1, k - 1))

// ---- f2-6 constrained decoding ----
export const MASK_TOKENS = ['meeting', 'intro', 'follow', 'Sure', 'The'] as const
export const MASK_BEFORE = [0.3, 0.05, 0.1, 0.4, 0.15]
export const MASK_ALLOWED = [true, true, true, false, false]
export function maskAndRenormalise(p: number[], allowed: boolean[]): { after: number[]; retained: number } {
  const retained = p.reduce((s, v, i) => (allowed[i] ? s + v : s), 0)
  return { after: p.map((v, i) => (allowed[i] ? v / retained : 0)), retained }
}
