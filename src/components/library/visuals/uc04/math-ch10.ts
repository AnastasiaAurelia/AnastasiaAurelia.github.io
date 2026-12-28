/**
 * UC04 chapter 10 — pure mathematics for f10-1 … f10-5 and i10-1 … i10-3 (double integrals: Riemann sums,
 * iterated integrals over stripes, polar cells, centre of mass, moment of inertia of a disc).
 */

type V2 = [number, number]

/* ───────── i10-1 / f10-1: Riemann sums over the unit square ───────── */

export type Rule = 'll' | 'ur' | 'c'
export const RULES: Rule[] = ['ll', 'ur', 'c']
export const RULE_LABEL: Record<Rule, string> = { ll: 'Lower-left corner', ur: 'Upper-right corner', c: 'Centre' }

export interface RiemannPreset {
  id: 1 | 2 | 3
  label: string
  tex: string
  f: (x: number, y: number) => number
  exact: number
  exactText: string
}
export const PRESETS: RiemannPreset[] = [
  { id: 1, label: 'f = xy', tex: 'xy', f: (x, y) => x * y, exact: 1 / 4, exactText: '1/4' },
  { id: 2, label: 'f = 1 − x² − y²', tex: '1 − x² − y²', f: (x, y) => 1 - x * x - y * y, exact: 1 / 3, exactText: '1/3' },
  { id: 3, label: 'f = 2 − ½(x + y)', tex: '2 − (x + y)/2', f: (x, y) => 2 - 0.5 * (x + y), exact: 3 / 2, exactText: '3/2' },
]
export const I101_DEFAULT = { preset: 1 as 1 | 2 | 3, rule: 'll' as Rule, n: 4 }
export const I101_N_RANGE: V2 = [1, 40]

/** Sample point of square (i, j) of an N × N grid for the chosen rule. */
export function samplePoint(rule: Rule, i: number, j: number, n: number): V2 {
  const o = rule === 'll' ? 0 : rule === 'ur' ? 1 : 0.5
  return [(i + o) / n, (j + o) / n]
}

/** Heights of the N² columns, row-major in i (x index) then j (y index). */
export function columnHeights(f: (x: number, y: number) => number, rule: Rule, n: number): number[][] {
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => { const p = samplePoint(rule, i, j, n); return f(p[0], p[1]) }))
}

/** S_N = (1/N²) Σ f(sample point). */
export function riemannSum(f: (x: number, y: number) => number, rule: Rule, n: number): number {
  let s = 0
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const p = samplePoint(rule, i, j, n); s += f(p[0], p[1]) }
  return s / (n * n)
}

/** S_N for N = 1 … nMax. */
export function riemannSeries(f: (x: number, y: number) => number, rule: Rule, nMax = 40): number[] {
  return Array.from({ length: nMax }, (_, k) => riemannSum(f, rule, k + 1))
}

/** Error exact − S_N, with the "exact for this rule" case (|error| below 5e-13) flagged. */
export function riemannError(exact: number, s: number): { err: number; isExact: boolean } {
  const err = exact - s
  return { err, isExact: Math.abs(err) < 5e-13 }
}

/** The squeeze (upper-right and lower-left sums) is only drawn for the lower-left rule on preset 1, an increasing function. */
export const showsSqueeze = (preset: number, rule: Rule): boolean => preset === 1 && rule === 'll'

/* ───────── f10-1: 4 × 4 centre-point columns under z = 1 − x² − y² ───────── */

export const F101_CENTRES = [1 / 8, 3 / 8, 5 / 8, 7 / 8]
export const f101Height = (x: number, y: number) => 1 - x * x - y * y
export const F101_HEIGHTS: number[][] = F101_CENTRES.map((x) => F101_CENTRES.map((y) => f101Height(x, y)))
export const F101_SUM = F101_HEIGHTS.flat().reduce((s, v) => s + v, 0)
export const F101_VOLUME = F101_SUM / 16

/* ───────── f10-2 / i10-2: stripes of a region ───────── */

export type RegionId = 'A' | 'B' | 'C'
export type Order = 'dydx' | 'dxdy'
export const REGION_LABEL: Record<RegionId, string> = { A: 'A: between y = x² and y = 2x', B: 'B: triangle (0,0), (1,1), (2,0)', C: 'C: between x + y = 1 and x² + y² = 1' }
export const REGION_AREA: Record<RegionId, number> = { A: 4 / 3, B: 1, C: Math.PI / 4 - 0.5 }

export interface StripeSpec {
  /** Outer variable name ('x' for dy dx, 'y' for dx dy), the inner variable is the other one. */
  outer: 'x' | 'y'
  inner: 'x' | 'y'
  range: V2
  /** Default stripe position (midpoint of the range). */
  mid: number
  lo: (s: number) => number
  hi: (s: number) => number
  loText: (s: number) => string
  hiText: (s: number) => string
  /** Formulas needed for the inner limits, and where to split when more than one. */
  pieces: 1 | 2
  split?: number
  /** Area swept for stripe positions from the start of the range up to s. */
  swept: (s: number) => number
}

const clampTo = (s: number, r: V2) => Math.min(r[1], Math.max(r[0], s))
const circ = (s: number) => Math.sqrt(Math.max(0, 1 - s * s))

export function stripeSpec(region: RegionId, order: Order): StripeSpec {
  const dydx = order === 'dydx'
  const o = dydx ? 'x' : 'y'
  const i = dydx ? 'y' : 'x'
  if (region === 'A') {
    return dydx
      ? { outer: o, inner: i, range: [0, 2], mid: 1, lo: (s) => s * s, hi: (s) => 2 * s, loText: () => 'x²', hiText: () => '2x', pieces: 1, swept: (s) => clampTo(s, [0, 2]) ** 2 - clampTo(s, [0, 2]) ** 3 / 3 }
      : { outer: o, inner: i, range: [0, 4], mid: 2, lo: (s) => s / 2, hi: (s) => Math.sqrt(s), loText: () => 'y/2', hiText: () => '√y', pieces: 1, swept: (s) => { const t = clampTo(s, [0, 4]); return (2 / 3) * t ** 1.5 - (t * t) / 4 } }
  }
  if (region === 'B') {
    return dydx
      ? {
          outer: o,
          inner: i,
          range: [0, 2],
          mid: 1,
          lo: () => 0,
          hi: (s) => (s <= 1 ? s : 2 - s),
          loText: () => '0',
          hiText: (s) => (s <= 1 ? 'x' : '2 − x'),
          pieces: 2,
          split: 1,
          swept: (s) => { const t = clampTo(s, [0, 2]); return t <= 1 ? (t * t) / 2 : 1 - ((2 - t) * (2 - t)) / 2 },
        }
      : { outer: o, inner: i, range: [0, 1], mid: 0.5, lo: (s) => s, hi: (s) => 2 - s, loText: () => 'y', hiText: () => '2 − y', pieces: 1, swept: (s) => { const t = clampTo(s, [0, 1]); return 2 * t - t * t } }
  }
  // C: first-quadrant region between x + y = 1 and the unit circle — the same limits in either order.
  const sw = (s: number) => { const t = clampTo(s, [0, 1]); return 0.5 * (t * circ(t) + Math.asin(t)) - (t - (t * t) / 2) }
  return { outer: o, inner: i, range: [0, 1], mid: 0.5, lo: (s) => 1 - s, hi: circ, loText: () => (dydx ? '1 − x' : '1 − y'), hiText: () => (dydx ? '√(1 − x²)' : '√(1 − y²)'), pieces: 1, swept: sw }
}

export const stripeLength = (sp: StripeSpec, s: number): number => sp.hi(s) - sp.lo(s)
/** The stripe touches the region only at a point (length below 1e-9). */
export const stripeIsPoint = (sp: StripeSpec, s: number): boolean => Math.abs(stripeLength(sp, s)) < 1e-9

/** Boundary of the region as a closed polygon (sampled), for the outline and fills. */
export function regionPolygon(region: RegionId, n = 80): V2[] {
  const sp = stripeSpec(region, 'dydx')
  const pts: V2[] = []
  const [a, b] = sp.range
  for (let k = 0; k <= n; k++) { const x = a + ((b - a) * k) / n; pts.push([x, sp.lo(x)]) }
  for (let k = n; k >= 0; k--) { const x = a + ((b - a) * k) / n; pts.push([x, sp.hi(x)]) }
  return pts
}

/** Swept part of the region: stripes from the start of the range up to position s, as a closed polygon. */
export function sweptPolygon(sp: StripeSpec, s: number, n = 60): V2[] {
  const [a] = sp.range
  const end = clampTo(s, sp.range)
  if (end - a < 1e-12) return []
  const at = (t: number, which: 'lo' | 'hi'): V2 => { const v = which === 'lo' ? sp.lo(t) : sp.hi(t); return sp.outer === 'x' ? [t, v] : [v, t] }
  const ts = Array.from({ length: n + 1 }, (_, k) => a + ((end - a) * k) / n)
  // include the kink of a two-piece formula exactly
  if (sp.split !== undefined && sp.split > a && sp.split < end) ts.push(sp.split)
  ts.sort((p, q) => p - q)
  return [...ts.map((t) => at(t, 'lo')), ...[...ts].reverse().map((t) => at(t, 'hi'))]
}

/** Endpoints of the stripe at position s: [entry, exit] in the (x, y) plane. */
export function stripeEnds(sp: StripeSpec, s: number): [V2, V2] {
  const lo = sp.lo(s)
  const hi = sp.hi(s)
  return sp.outer === 'x' ? [[s, lo], [s, hi]] : [[lo, s], [hi, s]]
}

/** Plot window of each region. */
export const REGION_WINDOW: Record<RegionId, { x: V2; y: V2 }> = {
  A: { x: [-0.5, 2.5], y: [-0.5, 4.5] },
  B: { x: [-0.5, 2.5], y: [-0.5, 1.5] },
  C: { x: [-0.2, 1.2], y: [-0.2, 1.2] },
}

/** Numerical integral of the inner limits' difference (Simpson), for tests of the closed-form swept area. */
export function sweptNumeric(sp: StripeSpec, s: number, n = 20000): number {
  const [a] = sp.range
  const end = clampTo(s, sp.range)
  if (end <= a) return 0
  const h = (end - a) / n
  let sum = stripeLength(sp, a) + stripeLength(sp, end)
  for (let k = 1; k < n; k++) sum += (k % 2 ? 4 : 2) * stripeLength(sp, a + k * h)
  return (sum * h) / 3
}

export const I102_DEFAULT = { region: 'A' as RegionId, order: 'dydx' as Order, s: 1 }

/* ───────── f10-3: the triangle, both orders, ∬ x dA ───────── */

/** Horizontal stripes (order dx dy): x from y to 2 − y; ∫ x dx = 2 − 2y. */
export const f103Horizontal = (y: number) => ({ from: y, to: 2 - y, length: 2 - 2 * y, inner: 2 - 2 * y })
/** Vertical stripes (order dy dx): y from 0 to x for x ≤ 1, 0 to 2 − x for x ≥ 1; ∫ x dy = x·height. */
export const f103Vertical = (x: number) => { const h = x <= 1 ? x : 2 - x; return { height: h, inner: x * h } }
export const F103_TOTAL = 1
export const F103_LEFT = 1 / 3
export const F103_RIGHT = 2 / 3
/** Composite Simpson of g over [a, b]. */
export function simpson(g: (t: number) => number, a: number, b: number, n = 2000): number {
  const h = (b - a) / n
  let s = g(a) + g(b)
  for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * g(a + k * h)
  return (s * h) / 3
}

/* ───────── f10-4: a polar grid cell ───────── */

export interface PolarCell {
  r1: number
  r2: number
  t1: number
  t2: number
  dr: number
  dt: number
  innerArc: number
  outerArc: number
  midR: number
  exact: number
  rDrDt: number
  midDrDt: number
}
export function polarCell(r1: number, r2: number, t1: number, t2: number): PolarCell {
  const dr = r2 - r1
  const dt = t2 - t1
  const midR = (r1 + r2) / 2
  return { r1, r2, t1, t2, dr, dt, innerArc: r1 * dt, outerArc: r2 * dt, midR, exact: 0.5 * (r2 * r2 - r1 * r1) * dt, rDrDt: r1 * dr * dt, midDrDt: midR * dr * dt }
}
export const F104_CELL = polarCell(2, 2.5, 0, 0.5)
export const F104_INSET = polarCell(1, 1.5, 0, 0.5)
/** Points of the cell boundary arc at radius r from angle t1 to t2. */
export const polarArc = (r: number, t1: number, t2: number, n = 24): V2[] => Array.from({ length: n + 1 }, (_, k) => { const t = t1 + ((t2 - t1) * k) / n; return [r * Math.cos(t), r * Math.sin(t)] as V2 })
export const polarCellPolygon = (c: PolarCell, n = 24): V2[] => [...polarArc(c.r1, c.t1, c.t2, n), ...polarArc(c.r2, c.t2, c.t1, n)]

/* ───────── f10-5: centre of mass of the triangle with density x ───────── */

export const F105_TRI: V2[] = [[0, 0], [1, 0], [1, 1]]
export const F105_MASS = 1 / 3
export const F105_CENTROID: V2 = [2 / 3, 1 / 3]
export const F105_COM: V2 = [3 / 4, 3 / 8]
export const F105_SHIFT: V2 = [F105_COM[0] - F105_CENTROID[0], F105_COM[1] - F105_CENTROID[1]]
/** Mass and centre of mass by midpoint-rule integration over 0 ≤ y ≤ x ≤ 1 with density δ(x, y) (test helper). */
export function triangleMoments(delta: (x: number, y: number) => number, n = 400): { mass: number; cx: number; cy: number } {
  let m = 0
  let mx = 0
  let my = 0
  const h = 1 / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * h
    for (let j = 0; j < n; j++) {
      const y = (j + 0.5) * h
      if (y > x) continue
      const w = delta(x, y) * h * h
      m += w
      mx += x * w
      my += y * w
    }
  }
  return { mass: m, cx: mx / m, cy: my / m }
}

/* ───────── i10-3: moment of inertia of a disc about a parallel axis ───────── */

export const I103_DEFAULT = { a: 1, m: 1, d: 0 }
export const I103_D_MAX = 3
export const iCm = (m: number, a: number) => 0.5 * m * a * a
export const iParallel = (m: number, a: number, d: number) => iCm(m, a) + m * d * d
export const iRatio = (a: number, d: number) => 1 + (2 * d * d) / (a * a)
export type AxisCase = 'inside' | 'rim' | 'outside'
export function axisCase(a: number, d: number): AxisCase {
  if (Math.abs(d - a) < 1e-9) return 'rim'
  return d < a ? 'inside' : 'outside'
}
export const AXIS_TEXT: Record<AxisCase, string> = { inside: 'axis inside the disc', rim: 'axis on the rim', outside: 'axis outside the disc' }
