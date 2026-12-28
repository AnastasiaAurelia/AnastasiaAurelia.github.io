/**
 * UC05 chapter 15 — pure mathematics for f15-1 (|F| near poles), f15-2 (pole position → time signal), f15-3 (gain as
 * 1/product of distances), i15-1 (spring system: poles and amplitude response) and i15-2 (a placed pole pair and the
 * stability verdict).
 */
import type { Pt } from './math-ch10'
import { niceCeil } from './math-ch08'

export type { Pt }

/* ───────────────────────── f15-1 ───────────────────────── */

export const f151A = (s: number): number => 1 / Math.abs(s)
export const f151B = (s: number): number => 1 / Math.abs(s * s - 4)

/**
 * Sample f on [a, b] in pieces that stay `eps` away from every pole (so the curve is broken at each pole), with the
 * samples clustered towards the ends of each piece (where the function runs off to infinity).
 */
export function piecesAround(f: (x: number) => number, a: number, b: number, poles: number[], eps = 1e-3, n = 160): Pt[][] {
  const cuts = [a, ...poles.filter((p) => p > a && p < b).sort((x, y) => x - y), b]
  const out: Pt[][] = []
  for (let i = 0; i + 1 < cuts.length; i++) {
    const lo = cuts[i] + (i === 0 ? 0 : eps)
    const hi = cuts[i + 1] - (i + 2 === cuts.length ? 0 : eps)
    const pts: Pt[] = []
    for (let q = 0; q <= n; q++) {
      const x = lo + ((hi - lo) * (1 - Math.cos((Math.PI * q) / n))) / 2
      pts.push([x, f(x)])
    }
    out.push(pts)
  }
  return out
}

/* ───────────────────────── f15-2 ───────────────────────── */

export interface F152Panel {
  tag: string
  title: string
  poles: Pt[]
  f: (t: number) => number
  env?: (t: number) => number
  y: [number, number]
  yStep: number
  series: 'lib-c1' | 'lib-c2' | 'lib-c3'
  mark?: Pt
  text: string
}
export const F152_PANELS: F152Panel[] = [
  { tag: '(a)', title: 'left, real: fast decay', poles: [[-1, 0]], f: (t) => Math.exp(-t), y: [0, 2], yStep: 0.5, series: 'lib-c1', mark: [3, Math.exp(-3)], text: 'pole −1, signal e^(−t), value 0.0498 at t = 3' },
  { tag: '(b)', title: 'left, real, close to the axis: slow decay', poles: [[-0.3, 0]], f: (t) => Math.exp(-0.3 * t), y: [0, 2], yStep: 0.5, series: 'lib-c1', mark: [10, Math.exp(-3)], text: 'pole −0.3, signal e^(−0.3t), value 0.0498 at t = 10' },
  { tag: '(c)', title: 'right, real: growth', poles: [[0.2, 0]], f: (t) => Math.exp(0.2 * t), y: [0, 8], yStep: 2, series: 'lib-c3', text: 'pole +0.2, signal e^(0.2t), 7.39 at t = 10' },
  { tag: '(d)', title: 'on the axis: undamped oscillation', poles: [[0, 3], [0, -3]], f: (t) => Math.cos(3 * t), y: [-1.5, 1.5], yStep: 0.5, series: 'lib-c2', text: 'poles ±3i, signal cos 3t at full amplitude forever' },
  { tag: '(e)', title: 'left, complex: decaying oscillation', poles: [[-0.5, 3], [-0.5, -3]], f: (t) => Math.exp(-0.5 * t) * Math.cos(3 * t), env: (t) => Math.exp(-0.5 * t), y: [-1.5, 1.5], yStep: 0.5, series: 'lib-c1', text: 'poles −0.5 ± 3i, signal e^(−0.5t) cos 3t' },
  { tag: '(f)', title: 'right, complex: growing oscillation', poles: [[0.2, 3], [0.2, -3]], f: (t) => Math.exp(0.2 * t) * Math.cos(3 * t), env: (t) => Math.exp(0.2 * t), y: [-8, 8], yStep: 4, series: 'lib-c3', text: 'poles 0.2 ± 3i, signal e^(0.2t) cos 3t' },
]

/* ───────────────────────── f15-3 ───────────────────────── */

/** g(ω) = 1/√((10 − ω²)² + 4ω²) for W = 1/(s² + 2s + 10). */
export const f153Gain = (w: number): number => 1 / Math.hypot(10 - w * w, 2 * w)
export const F153_POLES: Pt[] = [[-1, 3], [-1, -3]]
export const F153_W0 = 3
export const F153_D1 = 1
export const F153_D2 = Math.sqrt(37)
export const F153_PEAK_W = Math.sqrt(8)
export const F153_PEAK = 1 / 6

/* ───────────────────────── i15-1 ───────────────────────── */

export const I151_DEFAULT = { b: 0.75, k: 2, w: 1 }
export type I151State = typeof I151_DEFAULT
export const I151_W_MAX = 5
export const I151_CAP = 12

/** |p(iω)| for p(s) = s² + bs + k. */
export const pAbs = (b: number, k: number, w: number): number => Math.hypot(k - w * w, b * w)
/** Gain G(ω) = k/|p(iω)| (Infinity at a pole on the axis). */
export const gain = (b: number, k: number, w: number): number => {
  const d = pAbs(b, k, w)
  return d < 1e-12 ? Infinity : k / d
}

export interface I151Info {
  complex: boolean
  /** Complex pair −σ ± iβ (σ = b/2). */
  sigma: number
  beta: number
  /** Real poles (when not complex). */
  r1: number
  r2: number
  d1: number
  d2: number
  product: number
  G: number
  infinite: boolean
  undamped: boolean
  /** Practical resonance (b² < 2k): frequency and peak gain (peak Infinity when b = 0). */
  resonance: boolean
  wr: number | null
  peak: number
  /** Top of the gain plot: max(1.2, 1.1 peak), never above 12. */
  top: number
}
export function i151Info({ b, k, w }: I151State): I151Info {
  const disc = b * b - 4 * k
  const complex = disc < 0
  const sigma = b / 2
  const beta = complex ? Math.sqrt(k - (b * b) / 4) : 0
  let r1 = 0
  let r2 = 0
  let d1: number
  let d2: number
  if (complex) {
    d1 = Math.hypot(sigma, w - beta)
    d2 = Math.hypot(sigma, w + beta)
  } else {
    const q = Math.sqrt(disc)
    r1 = (-b + q) / 2
    r2 = (-b - q) / 2
    d1 = Math.hypot(r1, w)
    d2 = Math.hypot(r2, w)
  }
  const product = d1 * d2
  const G = gain(b, k, w)
  const resonance = b * b < 2 * k
  const wr = resonance ? Math.sqrt(k - (b * b) / 2) : null
  const peak = resonance ? (b === 0 ? Infinity : k / (b * beta)) : 1
  const top = Math.min(I151_CAP, Math.max(1.2, 1.1 * (Number.isFinite(peak) ? peak : I151_CAP)))
  return { complex, sigma, beta, r1, r2, d1, d2, product, G, infinite: !Number.isFinite(G), undamped: b === 0, resonance, wr, peak, top }
}
/** Samples of G(ω) on [0, 5] with Infinity replaced by NaN (so the curve breaks). */
export function i151Curve(b: number, k: number, n = 1000): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const w = (I151_W_MAX * i) / n
    const g = gain(b, k, w)
    out.push([w, Number.isFinite(g) ? g : Number.NaN])
  }
  return out
}

/* ───────────────────────── i15-2 ───────────────────────── */

export const I152_DEFAULT = { a: -0.5, beta: 3, extra: false, r: -2 }
export type I152State = typeof I152_DEFAULT
export const I152_T_MAX = 20
export const I152_Y_CAP = 20
export const MARGINAL_TOL = 0.0005

export type Verdict = 'stable' | 'marginal' | 'unstable'
export interface I152Info {
  verdict: Verdict
  verdictText: string
  /** Largest real part among the poles. */
  dominant: number
  tau: number | null
  tauText: string
  onePercent: number | null
  doubling: number | null
  period: number | null
  double: boolean
}
export function i152Info(s: I152State): I152Info {
  const dominant = s.extra ? Math.max(s.a, s.r) : s.a
  const verdict: Verdict = Math.abs(dominant) <= MARGINAL_TOL ? 'marginal' : dominant < 0 ? 'stable' : 'unstable'
  const verdictText = verdict === 'stable' ? 'stable: all poles in the open left half-plane' : verdict === 'marginal' ? 'marginal: a pole on the imaginary axis, not stable' : 'unstable: a pole in the right half-plane'
  const stable = verdict === 'stable'
  return {
    verdict,
    verdictText,
    dominant,
    tau: stable ? 1 / Math.abs(dominant) : null,
    tauText: stable ? '' : 'none: the response does not decay',
    onePercent: stable ? Math.log(100) / Math.abs(dominant) : null,
    doubling: verdict === 'unstable' ? Math.LN2 / dominant : null,
    period: s.beta > 1e-9 ? (2 * Math.PI) / s.beta : null,
    double: s.beta <= 1e-9,
  }
}
/** Unforced response x(t) = e^{at} cos(βt) + c e^{rt}. */
export const i152X = (s: I152State, t: number): number => Math.exp(s.a * t) * Math.cos(s.beta * t) + (s.extra ? Math.exp(s.r * t) : 0)
/** Symmetric vertical half-range: 2 … 20; `exceeds` when the signal is larger than the cap. */
export function i152Range(s: I152State): { top: number; exceeds: boolean } {
  let m = 0
  for (let i = 0; i <= 800; i++) {
    const t = (I152_T_MAX * i) / 800
    m = Math.max(m, Math.abs(i152X(s, t)), Math.exp(s.a * t))
  }
  const raw = Math.max(2, niceCeil(1.1 * m))
  return { top: Math.min(I152_Y_CAP, raw), exceeds: !Number.isFinite(m) || 1.1 * m > I152_Y_CAP }
}
