/**
 * UC05 chapter 9 — pure mathematics for f9-1 (polynomial steady state), i9-1 (undetermined coefficients for a
 * second-order operator and a quadratic input), f9-2 (operator composition), f9-3 (time invariance) and
 * i9-2 (delayed pulse: a time-invariant versus a time-varying system).
 */
import { rootsOf, solution, type Pt, type Roots } from './math-ch07'

/* ───────────────────────── f9-1 (x″ + 2x′ + 5x = 5t) ───────────────────────── */

export const F91_XP = (t: number): number => t - 0.4
export const f91X1 = (t: number): number => Math.exp(-t) * (0.4 * Math.cos(2 * t) - 0.3 * Math.sin(2 * t)) + t - 0.4
export const f91X2 = (t: number): number => Math.exp(-t) * (1.4 * Math.cos(2 * t) + 0.2 * Math.sin(2 * t)) + t - 0.4
export const f91X3 = (t: number): number => Math.exp(-t) * (-0.6 * Math.cos(2 * t) - 0.3 * Math.sin(2 * t)) + t - 0.4
/** Amplitude of the wobble e^(−t)·(a cos 2t + b sin 2t) at time t. */
export const f91Wobble = (a: number, b: number, t: number): number => Math.exp(-t) * Math.hypot(a, b)
export const F91_LAG = 0.4

/* ───────────────────────── i9-1 ───────────────────────── */

export interface Op9 {
  a2: number
  a1: number
  a0: number
}
export interface In9 {
  c2: number
  c1: number
  c0: number
}
export const I91_DEFAULT = { a2: 1, a1: 3, a0: 2, c2: 4, c1: 0, c0: 2 }
export type I91State = typeof I91_DEFAULT
export const I91_T = 10

/** One term "coef · letter" of a coefficient equation; `diag` marks the diagonal coefficient. */
export interface EqTerm {
  coef: number
  letter: 'A' | 'B' | 'C'
  diag: boolean
}
export interface Equation9 {
  terms: EqTerm[]
  rhs: number
}

export type Status9 = 'ok' | 'algebraic' | 'zero-operator'

export interface Poly9 {
  status: Status9
  /** multiplicity of 0 as a root of p(s); null when p is the zero polynomial */
  k: number | null
  trial: string
  eqs: Equation9[]
  A: number
  B: number
  C: number
  /** x_p coefficients by power of t (index = power, length 5) */
  coef: number[]
}

/** Multiplicity of 0 as a root of a2 s² + a1 s + a0 (null for the zero polynomial). */
export function zeroMultiplicity(o: Op9): number | null {
  if (o.a0 !== 0) return 0
  if (o.a1 !== 0) return 1
  if (o.a2 !== 0) return 2
  return null
}

export function solvePoly(o: Op9, q: In9): Poly9 {
  const { a2, a1, a0 } = o
  const { c2, c1, c0 } = q
  const k = zeroMultiplicity(o)
  const coef = [0, 0, 0, 0, 0]
  if (k === null) return { status: 'zero-operator', k, trial: '', eqs: [], A: 0, B: 0, C: 0, coef }
  let A: number
  let B: number
  let C: number
  let eqs: Equation9[]
  let trial: string
  if (k === 0) {
    A = c2 / a0
    B = (c1 - 2 * a1 * A) / a0
    C = (c0 - a1 * B - 2 * a2 * A) / a0
    coef[2] = A
    coef[1] = B
    coef[0] = C
    trial = 'x = A t² + B t + C'
    eqs = [
      { terms: [{ coef: a0, letter: 'A', diag: true }], rhs: c2 },
      { terms: [{ coef: a0, letter: 'B', diag: true }, { coef: 2 * a1, letter: 'A', diag: false }], rhs: c1 },
      { terms: [{ coef: a0, letter: 'C', diag: true }, { coef: a1, letter: 'B', diag: false }, { coef: 2 * a2, letter: 'A', diag: false }], rhs: c0 },
    ]
  } else if (k === 1) {
    A = c2 / (3 * a1)
    B = (c1 - 6 * a2 * A) / (2 * a1)
    C = (c0 - 2 * a2 * B) / a1
    coef[3] = A
    coef[2] = B
    coef[1] = C
    trial = 'x = A t³ + B t² + C t'
    eqs = [
      { terms: [{ coef: 3 * a1, letter: 'A', diag: true }], rhs: c2 },
      { terms: [{ coef: 2 * a1, letter: 'B', diag: true }, { coef: 6 * a2, letter: 'A', diag: false }], rhs: c1 },
      { terms: [{ coef: a1, letter: 'C', diag: true }, { coef: 2 * a2, letter: 'B', diag: false }], rhs: c0 },
    ]
  } else {
    A = c2 / (12 * a2)
    B = c1 / (6 * a2)
    C = c0 / (2 * a2)
    coef[4] = A
    coef[3] = B
    coef[2] = C
    trial = 'x = A t⁴ + B t³ + C t²'
    eqs = [
      { terms: [{ coef: 12 * a2, letter: 'A', diag: true }], rhs: c2 },
      { terms: [{ coef: 6 * a2, letter: 'B', diag: true }], rhs: c1 },
      { terms: [{ coef: 2 * a2, letter: 'C', diag: true }], rhs: c0 },
    ]
  }
  const status: Status9 = a2 === 0 && a1 === 0 ? 'algebraic' : 'ok'
  return { status, k, trial, eqs, A: A + 0, B: B + 0, C: C + 0, coef }
}

export const polyEval = (coef: number[], t: number): number => coef.reduceRight((acc, c) => acc * t + c, 0)
export const polyDeriv = (coef: number[]): number[] => coef.slice(1).map((c, i) => (i + 1) * c).concat([0])

/** Coefficients (by power) of p(D) x for a polynomial x. */
export function applyOperator(o: Op9, coef: number[]): number[] {
  const d1 = polyDeriv(coef)
  const d2 = polyDeriv(d1)
  return coef.map((c, i) => o.a0 * c + o.a1 * d1[i] + o.a2 * d2[i])
}

/** max over t ∈ [0, 10] of |p(D) x_p − q|, evaluated from the formulas. */
export function residual(o: Op9, q: In9, coef: number[]): number {
  const lhs = applyOperator(o, coef)
  const rhs = [q.c0, q.c1, q.c2, 0, 0]
  let worst = 0
  for (let i = 0; i <= 200; i++) {
    const t = (I91_T * i) / 200
    const diff = lhs.map((c, n) => c - rhs[n])
    worst = Math.max(worst, Math.abs(polyEval(diff, t)))
  }
  return worst
}

/** Exact fraction text n/d with 1 < d ≤ 100 when v equals it to 1e-9; null otherwise (integers need no fraction). */
export function fractionText(v: number): string | null {
  for (let d = 2; d <= 100; d++) {
    const n = Math.round(v * d)
    if (Math.abs(v * d - n) < 1e-9 && n % d !== 0) return `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`
  }
  return null
}

const SUP = ['', '', '²', '³', '⁴']
const trimNum = (v: number, d = 4): string => {
  const r = Number(v.toFixed(d))
  return String(Object.is(r, -0) ? 0 : r).replace('-', '−')
}

/** x_p as a polynomial: "2 t² − 6 t + 8"; "0" when every coefficient vanishes. */
export function polyText(coef: number[], d = 4): string {
  let out = ''
  for (let n = coef.length - 1; n >= 0; n--) {
    const c = Number(coef[n].toFixed(d))
    if (c === 0) continue
    const mag = trimNum(Math.abs(c), d)
    const body = n === 0 ? mag : `${Math.abs(c) === 1 ? '' : `${mag} `}t${SUP[n]}`
    out += out === '' ? `${c < 0 ? '−' : ''}${body}` : ` ${c < 0 ? '−' : '+'} ${body}`
  }
  return out === '' ? '0' : out
}

/** "1 x″ + 3 x′ + 2 x = 4 t² + 0 t + 2" — all three terms always shown, signs folded into the operators. */
export function equationLine(o: Op9, q: In9): string {
  const side = (parts: [number, string][]): string =>
    parts.map(([c, sym], i) => `${i === 0 ? (c < 0 ? '−' : '') : c < 0 ? ' − ' : ' + '}${trimNum(Math.abs(c))}${sym}`).join('')
  return `${side([[o.a2, ' x″'], [o.a1, ' x′'], [o.a0, ' x']])} = ${side([[q.c2, ' t²'], [q.c1, ' t'], [q.c0, '']])}`
}

export interface RootsInfo {
  /** "−1.0000, −2.0000", "−1.0000 ± 2.0000 i", … or null when there are no roots */
  text: string | null
  /** all roots have negative real part (vacuously false when there are no roots) */
  allNegative: boolean
  roots: Roots | { kind: 'single'; r: number } | null
}

export function rootsInfo(o: Op9): RootsInfo {
  const neg = (v: number) => v < -1e-12
  if (o.a2 !== 0) {
    const r = rootsOf(o.a2, o.a1, o.a0)
    if (r.kind === 'complex') return { text: `${trimNum(r.re)} ± ${trimNum(r.im)} i`, allNegative: neg(r.re), roots: r }
    if (r.kind === 'double') return { text: `${trimNum(r.r)} (repeated)`, allNegative: neg(r.r), roots: r }
    return { text: `${trimNum(r.r1)}, ${trimNum(r.r2)}`, allNegative: neg(r.r1) && neg(r.r2), roots: r }
  }
  if (o.a1 !== 0) {
    const r = -o.a0 / o.a1 + 0
    return { text: trimNum(r), allNegative: neg(r), roots: { kind: 'single', r } }
  }
  return { text: null, allNegative: false, roots: null }
}

export interface I91Model {
  poly: Poly9
  roots: RootsInfo
  residual: number
  zeroInput: boolean
  q: (t: number) => number
  xp: (t: number) => number
  /** solution from rest (null when it does not exist: algebraic or zero operator) */
  rest: ((t: number) => number) | null
  ts: number[]
  qPts: Pt[]
  xpPts: Pt[]
  /** from-rest points; NaN after the first |x| > 1000 */
  restPts: Pt[]
  leaves: boolean
  /** vertical range of the plot */
  range: Pt
}

export const I91_LIMIT = 1000

export function i91Model(s: I91State): I91Model {
  const o: Op9 = { a2: s.a2, a1: s.a1, a0: s.a0 }
  const q: In9 = { c2: s.c2, c1: s.c1, c0: s.c0 }
  const poly = solvePoly(o, q)
  const roots = rootsInfo(o)
  const qf = (t: number) => s.c2 * t * t + s.c1 * t + s.c0
  const xp = (t: number) => polyEval(poly.coef, t)
  let rest: ((t: number) => number) | null = null
  if (poly.status !== 'zero-operator' && poly.status !== 'algebraic') {
    const x0 = xp(0)
    const v0 = polyEval(polyDeriv(poly.coef), 0)
    if (o.a2 !== 0) {
      const h = solution(o.a2, o.a1, o.a0, -x0, -v0)
      rest = (t) => xp(t) + h.x(t)
    } else {
      const lam = o.a0 / o.a1
      rest = (t) => xp(t) - x0 * Math.exp(-lam * t)
    }
  }
  const N = 400
  const ts = Array.from({ length: N + 1 }, (_, i) => (I91_T * i) / N)
  const qPts: Pt[] = ts.map((t) => [t, qf(t)])
  const xpPts: Pt[] = poly.status === 'zero-operator' ? [] : ts.map((t) => [t, xp(t)])
  let leaves = false
  const restPts: Pt[] = []
  if (rest) {
    for (const t of ts) {
      const v = rest(t)
      if (leaves || !Number.isFinite(v) || Math.abs(v) > I91_LIMIT) {
        leaves = true
        restPts.push([NaN, NaN])
      } else restPts.push([t, v])
    }
  }
  let lo = Infinity
  let hi = -Infinity
  const take = (pts: Pt[]) => {
    for (const [, v] of pts) {
      if (!Number.isFinite(v)) continue
      const c = Math.max(-I91_LIMIT, Math.min(I91_LIMIT, v))
      lo = Math.min(lo, c)
      hi = Math.max(hi, c)
    }
  }
  if (poly.status !== 'zero-operator') {
    take(qPts)
    take(xpPts)
    take(restPts)
  }
  if (!Number.isFinite(lo)) {
    lo = -1
    hi = 1
  }
  const pad = Math.max(0.08 * (hi - lo), 0.5)
  const range: Pt = [Math.max(-I91_LIMIT, lo - pad), Math.min(I91_LIMIT, hi + pad)]
  return {
    poly,
    roots,
    residual: poly.status === 'zero-operator' ? 0 : residual(o, q, poly.coef),
    zeroInput: s.c2 === 0 && s.c1 === 0 && s.c0 === 0,
    q: qf,
    xp,
    rest,
    ts,
    qPts,
    xpPts,
    restPts,
    leaves,
    range,
  }
}

/* ───────────────────────── f9-3 (delay of the input) ───────────────────────── */

export const F93_DELAY = Math.PI / 3
export const F93_LAG = Math.atan(1 / 2)
export const f93Input = (c: number, t: number): number => 10 * Math.cos(t - c)
export const f93Resp = (c: number, t: number): number => 2 * Math.cos(t - c) + Math.sin(t - c)
export const F93_RESP_AMP = Math.sqrt(5)

/* ───────────────────────── i9-2 (delayed pulse) ───────────────────────── */

export const I9_2_DEFAULT = { c: 2, ref: true }
export const I92_T = 10
export const I92_N = 4000

/** Closed form of x′ + x = q from rest for the unit pulse on [c, c + 1]. */
export function xA(c: number, t: number): number {
  if (t < c) return 0
  if (t <= c + 1) return 1 - Math.exp(-(t - c))
  return (Math.E - 1) * Math.exp(-(t - c))
}

/** Composite Simpson rule with an even number of panels. */
export function simpson(f: (s: number) => number, a: number, b: number, n = 200): number {
  if (b <= a) return 0
  const h = (b - a) / n
  let sum = f(a) + f(b)
  for (let i = 1; i < n; i++) sum += f(a + i * h) * (i % 2 === 0 ? 2 : 4)
  return (sum * h) / 3
}

const gauss = (s: number) => Math.exp((s * s) / 4)

/** x′ + (t/2) x = q from rest: e^(−t²/4) ∫_c^{min(t, c+1)} e^(s²/4) ds. */
export function xB(c: number, t: number): number {
  if (t <= c) return 0
  return Math.exp((-t * t) / 4) * simpson(gauss, c, Math.min(t, c + 1))
}

export interface PulseSeries {
  ts: number[]
  a: number[]
  aRef: number[]
  b: number[]
  bRef: number[]
}

/** Responses and the c = 0 references shifted right by c, on the grid of N + 1 points over [0, 10]. */
export function pulseSeries(c: number, N = I92_N): PulseSeries {
  const ts = Array.from({ length: N + 1 }, (_, i) => (I92_T * i) / N)
  const full = Math.exp(0) * simpson(gauss, c, c + 1)
  const full0 = simpson(gauss, 0, 1)
  const bAt = (cc: number, t: number, whole: number) => (t <= cc ? 0 : Math.exp((-t * t) / 4) * (t >= cc + 1 ? whole : simpson(gauss, cc, t)))
  return {
    ts,
    a: ts.map((t) => xA(c, t)),
    aRef: ts.map((t) => xA(0, t - c)),
    b: ts.map((t) => bAt(c, t, full)),
    // x_B0(t − c) at argument u = t − c
    bRef: ts.map((t) => {
      const u = t - c
      return u <= 0 ? 0 : Math.exp((-u * u) / 4) * (u >= 1 ? full0 : simpson(gauss, 0, u))
    }),
  }
}

export interface Peak {
  value: number
  at: number
}
export function peakOf(ts: number[], v: number[]): Peak {
  let best = 0
  for (let i = 1; i < v.length; i++) if (v[i] > v[best]) best = i
  return { value: v[best], at: ts[best] }
}
export function maxDiff(a: number[], b: number[]): number {
  let m = 0
  for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i] - b[i]))
  return m
}

export interface I92Stats {
  peakA: Peak
  peakB: Peak
  diffA: number
  diffB: number
  ok: boolean
}
export function pulseStats(p: PulseSeries): I92Stats {
  const peakA = peakOf(p.ts, p.a)
  const peakB = peakOf(p.ts, p.b)
  const diffA = maxDiff(p.a, p.aRef)
  const diffB = maxDiff(p.b, p.bRef)
  return { peakA, peakB, diffA, diffB, ok: [peakA.value, peakB.value, diffA, diffB].every(Number.isFinite) }
}
