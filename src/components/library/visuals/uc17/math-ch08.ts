/** UC17 chapter 8 — pure maths for f8-1 … f8-5, i8-1 and i8-2 (production, costs, cost minimization). */

export type Pt = [number, number]

/* ───────────── bakery technology q = 9L² − L³ (f8-1, i8-1) ───────────── */

export const bq = (L: number): number => 9 * L * L - L * L * L
export const bmp = (L: number): number => 18 * L - 3 * L * L
export const bap = (L: number): number => 9 * L - L * L

export const F81_DOTS: Pt[] = [0, 1, 2, 3, 4, 5, 6, 7].map((L) => [L, bq(L)])

export const I81_DEFAULT = { L: 3, w: 90, FC: 540 } as const
export const L_MIN = 0.5
export const L_MAX = 5.8

export interface BakeryCosts {
  q: number
  mp: number
  ap: number
  mc: number
  avc: number
  afc: number
  atc: number
}

export function bakeryCosts(L: number, w: number, FC: number): BakeryCosts {
  const q = bq(L)
  const mp = bmp(L)
  const ap = bap(L)
  const avc = w / ap
  const afc = FC / q
  return { q, mp, ap, mc: w / mp, avc, afc, atc: avc + afc }
}

/** Parametric cost curves on L ∈ [0.5, 5.8]: [q, cost]. */
export function costCurve(kind: 'mc' | 'avc' | 'atc', w: number, FC: number, samples = 220): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= samples; i++) {
    const L = L_MIN + ((L_MAX - L_MIN) * i) / samples
    const c = bakeryCosts(L, w, FC)
    out.push([c.q, kind === 'mc' ? c.mc : kind === 'avc' ? c.avc : c.atc])
  }
  return out
}

/** Golden-section minimum of a unimodal f on [lo, hi]. */
export function goldenMin(f: (x: number) => number, lo: number, hi: number, tol = 1e-9): number {
  const g = (Math.sqrt(5) - 1) / 2
  let a = lo
  let b = hi
  let c = b - g * (b - a)
  let d = a + g * (b - a)
  let fc = f(c)
  let fd = f(d)
  while (b - a > tol) {
    if (fc < fd) {
      b = d
      d = c
      fd = fc
      c = b - g * (b - a)
      fc = f(c)
    } else {
      a = c
      c = d
      fc = fd
      d = a + g * (b - a)
      fd = f(d)
    }
  }
  return (a + b) / 2
}

export interface BakeryMinima {
  mc: Pt
  avc: Pt
  /** null when the ATC minimizer lies at the upper end of the range (L within 0.01 of 5.8). */
  atc: Pt | null
  atcL: number
  noFixedCost: boolean
  beyond: boolean
}

export function bakeryMinima(w: number, FC: number): BakeryMinima {
  const mc: Pt = [bq(3), w / bmp(3)]
  const avc: Pt = [bq(4.5), w / bap(4.5)]
  const noFixedCost = FC === 0
  const atcL = noFixedCost ? 4.5 : goldenMin((L) => bakeryCosts(L, w, FC).atc, L_MIN, L_MAX)
  const beyond = !noFixedCost && atcL > L_MAX - 0.01
  const atc: Pt | null = beyond ? null : [bq(atcL), bakeryCosts(atcL, w, FC).atc]
  return { mc, avc, atc, atcL, noFixedCost, beyond }
}

export function mpStatus(L: number): string {
  if (Math.abs(L - 3) < 0.025) return 'MP at its maximum, MC at its minimum'
  return L < 3 ? 'MP rising, so MC falling' : 'MP falling, so MC rising'
}

export function avcStatus(mc: number, avc: number): string {
  if (Math.abs(mc - avc) < 0.005 * avc) return 'MC = AVC: AVC at its minimum'
  return mc < avc ? 'MC < AVC: AVC falling' : 'MC > AVC: AVC rising'
}

/* ───────────── f8-2: isoquants of q = √(KL) ───────────── */

export const isoK = (q: number, L: number): number => (q * q) / L
export const F82_ISO = [
  { q: 1, L0: 1 / 6 },
  { q: 2, L0: 2 / 3 },
  { q: 3, L0: 1.5 },
] as const
export const F82_POINTS = { A: [1, 4], B: [2, 2], C: [4, 1] } as const satisfies Record<string, Pt>
export const F82_TANGENTS: { at: 'A' | 'B' | 'C'; slope: string; a: Pt; b: Pt }[] = [
  { at: 'A', slope: '−4', a: [0.75, 5], b: [1.25, 3] },
  { at: 'B', slope: '−1', a: [1.5, 2.5], b: [2.5, 1.5] },
  { at: 'C', slope: '−1/4', a: [3, 1.25], b: [5, 0.75] },
]
export const slopeOf = (a: Pt, b: Pt): number => (b[1] - a[1]) / (b[0] - a[0])

/* ───────────── f8-3: three technologies ───────────── */

export const F83_OUTPUTS = [2, 4, 6] as const
/** (a) q = L + 2K: intercepts (q, 0) and (0, q/2). */
export const subsSeg = (q: number): [Pt, Pt] => [[q, 0], [0, q / 2]]
/** (b) q = min(2L, K): corner (q/2, q), arms to (8, q) and (q/2, 8). */
export const leontiefCorner = (q: number): Pt => [q / 2, q]
/** (c) q = √(LK): K = q²/L for L ≥ q²/8. */
export const cdStart = (q: number): number => (q * q) / 8

/* ───────────── i8-2: cost minimization, q = L^a K^(1−a) ───────────── */

export const I82_DEFAULT = { a: 0.5, w: 5, r: 10, q: Math.sqrt(12.5), LP: 2 } as const
export const I82_MAX = 30
export const I82_LP_MIN = 0.2
export const I82_TOL = 0.005

export const isoquantK = (q: number, a: number, L: number): number => Math.pow(q / Math.pow(L, a), 1 / (1 - a))

export interface CostMin {
  Ls: number
  Ks: number
  Cs: number
  /** Slope of the expansion path K = slope · L. */
  pathSlope: number
}

export function costMin(a: number, w: number, r: number, q: number): CostMin {
  const Ls = q * Math.pow((a * r) / ((1 - a) * w), 1 - a)
  const Ks = q * Math.pow(((1 - a) * w) / (a * r), a)
  return { Ls, Ks, Cs: w * Ls + r * Ks, pathSlope: ((1 - a) * w) / (a * r) }
}

export interface PointP {
  L: number
  K: number
  C: number
  mrts: number
  ratio: number
  mpLw: number
  mpKr: number
  outside: boolean
  status: 'labor' | 'capital' | 'tangency'
}

export function pointP(a: number, w: number, r: number, q: number, LP: number): PointP {
  const L = Math.min(I82_MAX, Math.max(I82_LP_MIN, LP))
  const K = isoquantK(q, a, L)
  const mpLw = (a * q) / (L * w)
  const mpKr = ((1 - a) * q) / (K * r)
  const status = mpLw > mpKr * (1 + I82_TOL) ? 'labor' : mpKr > mpLw * (1 + I82_TOL) ? 'capital' : 'tangency'
  return { L, K, C: w * L + r * K, mrts: (a / (1 - a)) * (K / L), ratio: w / r, mpLw, mpKr, outside: K > I82_MAX, status }
}

export const P_STATUS_TEXT: Record<PointP['status'], string> = {
  labor: 'Labor gives more output per dollar: move P toward more labor',
  capital: 'Capital gives more output per dollar: move P toward more capital',
  tangency: 'Tangency: cost minimized',
}

/* ───────────── f8-4: expansion path and LRTC for q = √(KL), w = 5, r = 10 ───────────── */

export const F84_C = [12.5, 50, 112.5] as const
export const F84_COSTS = [50, 100, 150] as const
export const F84_E: Pt[] = [[5, 2.5], [10, 5], [15, 7.5]]
export const F84_SLOPE = 2 * Math.sqrt(50)
export const lrtc = (q: number): number => F84_SLOPE * q
export const F84_Q = F84_C.map((c) => Math.sqrt(c))

/* ───────────── f8-5: LRAC as the envelope of SRAC (q = L^(1/2) K^(1/4), w = 2, r = 1) ───────────── */

export const lrac = (q: number): number => 3 * Math.cbrt(q)
export const srac = (q: number, K: number): number => K / q + (2 * q) / Math.sqrt(K)
export const F85_PLANTS = [
  { K: 1, q0: 0.2, q1: 6 },
  { K: 16, q0: 1.2, q1: 25 },
  { K: 81, q0: 6, q1: 36 },
] as const
/** Output at which plant K is optimal: q = K^(3/4). */
export const tangencyQ = (K: number): number => Math.pow(K, 0.75)
/** Output at which SRAC for plant K is smallest: q = K^(3/4)/√2. */
export const srMinQ = (K: number): number => Math.pow(K, 0.75) / Math.SQRT2
