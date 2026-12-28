/**
 * UC07 chapter 12 — pure maths for the behavioural-economics figures: three-coin and two-children counting,
 * the Monty Hall family (exact values and a seeded Monte Carlo), birthday probabilities, binomial tails for the
 * hospital example, runs in 100-digit strings and the prospect-theory value and weighting functions.
 */

/* ───────────── f12-1: three coins ───────────── */

export const COIN_SIDES = [
  { coin: 'A', side: 1, face: 'H' },
  { coin: 'A', side: 2, face: 'H' },
  { coin: 'B', side: 1, face: 'T' },
  { coin: 'B', side: 2, face: 'T' },
  { coin: 'C', side: 1, face: 'H' },
  { coin: 'C', side: 2, face: 'T' },
] as const
export const COIN_TRIALS = 6_000_000
export const COIN_TILE_COUNT = COIN_TRIALS / 6
/** Given a head was seen: counts coming from coin A and coin C (and the probability it was A). */
export function headsGiven() {
  const heads = COIN_SIDES.filter((s) => s.face === 'H')
  const fromA = heads.filter((s) => s.coin === 'A').length * COIN_TILE_COUNT
  const fromC = heads.filter((s) => s.coin === 'C').length * COIN_TILE_COUNT
  return { total: heads.length * COIN_TILE_COUNT, fromA, fromC, pA: fromA / (fromA + fromC) }
}

/* ───────────── f12-2: two children ───────────── */

export const FAMILY_TYPES = ['B-B', 'B-G', 'G-B', 'G-G'] as const
export const FAMILIES_PER_TYPE = 1_000_000
/** Number of families of each type that would make the statement "at least one is a boy", by rule. */
export function familyStatement(rule: 'fact' | 'random-child'): number[] {
  const n = FAMILIES_PER_TYPE
  return rule === 'fact' ? [n, n, n, 0] : [n, n / 2, n / 2, 0]
}
export const familyAnswer = (rule: 'fact' | 'random-child'): { bb: number; total: number; p: number } => {
  const h = familyStatement(rule)
  const total = h.reduce((s, x) => s + x, 0)
  return { bb: h[0], total, p: h[0] / total }
}

/* ───────────── i12-1: the host's rule ───────────── */

export type HostRule = 'knowing' | 'random' | 'lazy'
export interface MontyExact {
  stay: number
  /** chance that switching to one specific unopened other door wins */
  switchOne: number
  /** chance that switching (to any unopened other door) wins at all */
  switchAny: number
  unopenedOthers: number
}

export const maxOpened = (n: number): number => n - 2

/** Exact values; `k` is clamped to 1 … n−2 by the caller. Lazy host is defined for n = 3, k = 1 only (returns null otherwise). */
export function montyExact(n: number, k: number, rule: HostRule): MontyExact | null {
  if (n < 3 || k < 1 || k > n - 2) return null
  const others = n - 1 - k
  if (rule === 'knowing') return { stay: 1 / n, switchOne: (n - 1) / (n * others), switchAny: (n - 1) / n, unopenedOthers: others }
  if (rule === 'random') return { stay: 1 / (n - k), switchOne: 1 / (n - k), switchAny: others / (n - k), unopenedOthers: others }
  if (n !== 3 || k !== 1) return null
  return { stay: 1 / 3, switchOne: 2 / 3, switchAny: 2 / 3, unopenedOthers: 1 }
}

/** Lazy host (n = 3, k = 1): the host opens the highest-numbered goat door; winning chance of switching after each view. */
export const LAZY_CASES = [
  { opened: 3, probability: 2 / 3, switchTo: 2, switchWins: 1 / 2, stayWins: 1 / 2 },
  { opened: 2, probability: 1 / 3, switchTo: 3, switchWins: 1, stayWins: 0 },
] as const

/** Small seeded generator (mulberry32) so a simulation is reproducible. */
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

export interface MontyRun {
  games: number
  /** attempts needed (random host discards games where an opened door shows the car) */
  attempts: number
  stayRate: number
  switchRate: number
  /** lazy host only: switch win rate after the host opened door 3, and after door 2 (null when that view never occurred) */
  lazy?: { open3: number | null; open2: number | null }
}

/**
 * Plays `games` kept games. You always pick door 1; the car is uniform. Knowing host: never opens the car, so a
 * switcher who takes a random unopened other door wins with chance 1/(n−1−k) when the car is not behind door 1.
 * Random host: opens k random other doors; the game is discarded when one of them hides the car (the car is among
 * the opened doors with chance k/(n−1) when it is not behind door 1). Lazy host: opens the highest-numbered goat door.
 */
export function simulateMonty(n: number, k: number, rule: HostRule, games: number, seed = 12): MontyRun | null {
  if (!montyExact(n, k, rule)) return null
  const rnd = mulberry32(seed)
  const others = n - 1 - k
  let kept = 0
  let attempts = 0
  let stay = 0
  let sw = 0
  const lazy = { n3: 0, w3: 0, n2: 0, w2: 0 }
  while (kept < games && attempts < games * 200 + 1000) {
    attempts++
    const car = 1 + Math.floor(rnd() * n)
    if (rule === 'lazy') {
      const opened = car === 3 ? 2 : 3
      kept++
      if (car === 1) stay++
      else sw++ // the only other closed door is the car
      if (opened === 3) {
        lazy.n3++
        if (car === 2) lazy.w3++
      } else {
        lazy.n2++
        if (car === 3) lazy.w2++
      }
      continue
    }
    if (rule === 'random' && car !== 1 && rnd() < k / (n - 1)) continue // an opened door showed the car: discard
    kept++
    if (car === 1) stay++
    else if (rnd() < 1 / others) sw++ // random unopened other door equals the car
  }
  return {
    games: kept,
    attempts,
    stayRate: kept ? stay / kept : 0,
    switchRate: kept ? sw / kept : 0,
    lazy: rule === 'lazy' ? { open3: lazy.n3 ? lazy.w3 / lazy.n3 : null, open2: lazy.n2 ? lazy.w2 / lazy.n2 : null } : undefined,
  }
}

/* ───────────── f12-3: birthdays ───────────── */

/** P(at least two of n people share a birthday), 365 equally likely days. */
export function birthdayMatch(n: number): number {
  let p = 1
  for (let k = 0; k < n; k++) p *= 1 - k / 365
  return 1 - p
}
/** P(n people all have different birth months), 12 equally likely months; 0 for n > 12. */
export function allDifferentMonths(n: number): number {
  if (n > 12) return 0
  let p = 1
  for (let k = 0; k < n; k++) p *= (12 - k) / 12
  return p
}
export const pairCount = (n: number): number => (n * (n - 1)) / 2

/* ───────────── f12-4: hospitals ───────────── */

function choose(n: number, k: number): number {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}
/** Binomial(n, 1/2) probability of exactly k boys. */
export const boyPmf = (n: number, k: number): number => choose(n, k) / 2 ** n
/** P(more than 60 % boys) = P(k > 0.6 n). */
export function tailAbove60(n: number): { from: number; probability: number; count: number } {
  let from = 0
  while (from <= 0.6 * n + 1e-9) from++
  let count = 0
  for (let k = from; k <= n; k++) count += choose(n, k)
  return { from, probability: count / 2 ** n, count }
}
export const proportionSd = (n: number): number => Math.sqrt(0.25 / n)

/* ───────────── f12-5: bit strings ───────────── */

export const BIT_STRINGS = {
  A: '0100101100111110000011111011011110100001110000111000100010111100010011000111010111110011000010110100',
  B: '1011000100001001100001101010000101110110001110011000001100110001110001011001010100001000011011011011',
  C: '0010010110100010100111000101000101010110111000011011011110100010011100001110100101101111100001010110',
} as const

export interface Run {
  start: number
  length: number
}
export function runs(s: string): Run[] {
  const out: Run[] = []
  let start = 0
  for (let i = 1; i <= s.length; i++) {
    if (i === s.length || s[i] !== s[i - 1]) {
      out.push({ start, length: i - start })
      start = i
    }
  }
  return out
}
export const onesCount = (s: string): number => [...s].filter((c) => c === '1').length
export const switches = (s: string): number => runs(s).length - 1
export const longestRuns = (s: string): Run[] => {
  const all = runs(s)
  const m = Math.max(...all.map((r) => r.length))
  return all.filter((r) => r.length === m)
}
/** P(the longest run among n fair digits is at least r), exactly by dynamic programming on the current run length. */
export function longestRunAtLeast(r: number, n = 100): number {
  let dp = new Array<number>(r).fill(0)
  dp[1] = 1
  for (let i = 1; i < n; i++) {
    const next = new Array<number>(r).fill(0)
    for (let len = 1; len < r; len++) {
      next[1] += dp[len] / 2
      if (len + 1 < r) next[len + 1] += dp[len] / 2
    }
    dp = next
  }
  return 1 - dp.reduce((s, x) => s + x, 0)
}
export const SWITCH_MEAN = 99 / 2
export const SWITCH_SD = Math.sqrt(99) / 2

/* ───────────── f12-6 / i12-2: prospect theory ───────────── */

export const PROSPECT_DEFAULT = { alpha: 0.88, lambda: 2.25, gammaGain: 0.61, gammaLoss: 0.69 }

/** v(y) = y^α for y ≥ 0, −λ(−y)^α for y < 0. */
export const valueFn = (y: number, alpha: number, lambda: number): number => (y >= 0 ? y ** alpha : -lambda * (-y) ** alpha)
/** w(p) = p^γ / (p^γ + (1−p)^γ)^(1/γ); the limits 0 and 1 are handled explicitly. */
export function weightFn(p: number, gamma: number): number {
  if (p <= 0) return 0
  if (p >= 1) return 1
  const a = p ** gamma
  return a / (a + (1 - p) ** gamma) ** (1 / gamma)
}

export interface Prospect {
  domain: 'gains' | 'losses'
  /** |sure amount| and |prize|, entered as positive numbers */
  sure: number
  prize: number
  p: number
  alpha: number
  lambda: number
  gammaGain: number
  gammaLoss: number
}
export const PROSPECT_INPUT_DEFAULT: Prospect = { domain: 'gains', sure: 900, prize: 1000, p: 0.9, ...PROSPECT_DEFAULT }

export interface ProspectResult {
  e1: number
  e2: number
  v1: number
  v2: number
  w: number
  /** null when no verdict is possible */
  choice: 'sure amount' | 'gamble' | 'indifferent' | null
}

export function prospectChoice(s: Prospect): ProspectResult {
  const sign = s.domain === 'gains' ? 1 : -1
  const gamma = s.domain === 'gains' ? s.gammaGain : s.gammaLoss
  const w = weightFn(s.p, gamma)
  const v1 = valueFn(sign * s.sure, s.alpha, s.lambda)
  const v2 = w * valueFn(sign * s.prize, s.alpha, s.lambda)
  const noVerdict = !(s.sure > 0) || !(s.prize > 0)
  const choice = noVerdict ? null : Math.abs(v1 - v2) < 0.005 ? 'indifferent' : v1 > v2 ? 'sure amount' : 'gamble'
  return { e1: sign * s.sure, e2: sign * s.p * s.prize, v1, v2, w, choice }
}
