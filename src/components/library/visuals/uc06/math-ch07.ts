/**
 * UC06 chapter 7 — limits of functions and continuity: pure maths for f7-1 … f7-5, i7-1 (ε–δ game) and i7-2
 * (sequence probe). Everything here is plain TypeScript so it can be unit-tested against the chapter's numbers.
 */

export type Pt = [number, number]

const MINUS = (s: string): string => s.replace('-', '−')

/** Scientific notation with `d` significant digits, trailing zeros trimmed, true minus, single-digit exponent allowed: 2.589e−4. */
export function sciE(v: number, d = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const [m, e] = v.toExponential(Math.max(0, d - 1)).split('e')
  const mant = m.includes('.') ? m.replace(/\.?0+$/, '') : m
  return MINUS(`${mant}e${Number(e)}`)
}

/** `d` significant figures (trailing zeros trimmed); exponent form beyond 1e6 / below 1e−4; '—' for non-finite. */
export function sig(v: number, d = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e6 || a < 1e-4) return sciE(v, d)
  return MINUS(String(Number(v.toPrecision(d))))
}

/** Exactly `d` significant figures, trailing zeros kept (0.0916080); exponent form beyond 1e6 / below 1e−4. */
export function sigFull(v: number, d = 6): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e6 || a < 1e-4) {
    const [m, e] = v.toExponential(d - 1).split('e')
    return MINUS(`${m}e${Number(e)}`)
  }
  return MINUS(v.toPrecision(d))
}

/** Fixed decimals with a true minus and no "−0". */
export function fixedN(v: number, d: number): string {
  if (!Number.isFinite(v)) return '—'
  const r = Number(v.toFixed(d))
  return MINUS((Object.is(r, -0) ? 0 : r).toFixed(d))
}

/* ───────────── f7-1 ───────────── */

export const F71 = {
  c: 2,
  L: 4,
  eps: 1,
  delta: Math.min(1, 1 / (2 * 2 + 1)),
  fAtC: 5.5,
  /** Largest δ that works for ε = 1: min{√5 − 2, 2 − √3}. */
  bestDelta: Math.min(Math.sqrt(5) - 2, 2 - Math.sqrt(3)),
}
/** f(x) = x² for x ≠ 2 and f(2) = 5.5. */
export const f71 = (x: number): number => (x === 2 ? 5.5 : x * x)

/* ───────────── i7-1 ───────────── */

export type Fn71 = 'A' | 'B' | 'C' | 'D' | 'E'

export const FN71: { id: Fn71; label: string }[] = [
  { id: 'A', label: 'f(x) = x²' },
  { id: 'B', label: 'f(x) = √x on [0, ∞)' },
  { id: 'C', label: 'f(x) = (x² − 1)/(x − 1), c = 1' },
  { id: 'D', label: 'f(x) = sin(1/x), c = 0' },
  { id: 'E', label: 'f(x) = x sin(1/x), c = 0' },
]

export const DEFAULT71 = { id: 'A' as Fn71, cA: 2, cB: 4, L: 0, eps: 0.5, delta: 0.1 }

export interface Setup71 {
  id: Fn71
  c: number
  L: number
  f: (x: number) => number
  inDomain: (x: number) => boolean
}

export function setup71(id: Fn71, cSlider: number, Lslider: number): Setup71 {
  switch (id) {
    case 'A':
      return { id, c: cSlider, L: cSlider * cSlider, f: (x) => x * x, inDomain: () => true }
    case 'B': {
      const c = Math.max(0, cSlider)
      return { id, c, L: Math.sqrt(c), f: (x) => Math.sqrt(x), inDomain: (x) => x >= 0 }
    }
    case 'C':
      return { id, c: 1, L: 2, f: (x) => (x * x - 1) / (x - 1), inDomain: (x) => x !== 1 }
    case 'D':
      return { id, c: 0, L: Lslider, f: (x) => Math.sin(1 / x), inDomain: (x) => x !== 0 }
    default:
      return { id, c: 0, L: 0, f: (x) => x * Math.sin(1 / x), inDomain: (x) => x !== 0 }
  }
}

/** The chapter's δ*(ε); null for (D), where no δ exists once ε < 1. */
export function deltaStar71(id: Fn71, eps: number, c: number): number | null {
  switch (id) {
    case 'A':
      return Math.min(1, eps / (2 * Math.abs(c) + 1))
    case 'B':
      return c > 0 ? eps * Math.sqrt(c) : eps * eps
    case 'C':
    case 'E':
      return eps
    default:
      return null
  }
}

/** m-th extremum of sin(1/x): x = 2/(mπ), m odd (sin(1/x) = +1 for m ≡ 1, −1 for m ≡ 3 (mod 4)). */
export const extremumX = (m: number): number => 2 / (m * Math.PI)

export interface Sup71 {
  /** sup over 0 < |x − c| < δ of |f(x) − L| (null if the strip holds no sample point). */
  M: number | null
  /** A sample point where |f(x) − L| is largest. */
  x: number | null
  /** Whether the sup is a maximum (reached at a point of the strip) or only approached at an open endpoint. */
  attained: boolean
}

/** Dense sample of the punctured strip: `n` points per side, the last at δ(1 − 1e−9), plus the extrema of sin(1/x) for (D), (E). */
export function stripSamples71(s: Setup71, delta: number, n = 4000): number[] {
  const out: number[] = []
  for (const side of [-1, 1]) {
    for (let i = 1; i <= n; i++) {
      const t = i === n ? delta * (1 - 1e-9) : (delta * i) / n
      const x = s.c + side * t
      if (s.inDomain(x)) out.push(x)
    }
  }
  if (s.id === 'D' || s.id === 'E') {
    const mMin = Math.floor(2 / (Math.PI * delta)) + 1
    for (let m = Math.max(1, mMin); m <= 100000 * 2; m += 1) {
      if (m % 2 === 0) continue
      const x = extremumX(m)
      if (x >= delta) continue
      out.push(x, -x)
      if (out.length > 400000) break
    }
  }
  return out
}

export function sup71(s: Setup71, delta: number): Sup71 {
  const dev = (x: number): number => Math.abs(s.f(x) - s.L)
  const scan = (): { M: number; x: number } | null => {
    let best: { M: number; x: number } | null = null
    for (const x of stripSamples71(s, delta)) {
      const d = dev(x)
      if (best === null || d > best.M) best = { M: d, x }
    }
    return best
  }
  if (!(delta > 0)) return { M: null, x: null, attained: false }
  if (s.id === 'D') {
    // sin(1/x) takes the values +1 and −1 at points arbitrarily close to 0, so the sup is exactly 1 + |L| (attained).
    const wantMinusOne = s.L >= 0
    let m = Math.floor(2 / (Math.PI * delta)) + 1
    while (m % 4 !== (wantMinusOne ? 3 : 1)) m += 1
    return { M: 1 + Math.abs(s.L), x: extremumX(m), attained: true }
  }
  if (s.id === 'E') {
    const b = scan()
    return b ? { M: b.M, x: b.x, attained: true } : { M: null, x: null, attained: false }
  }
  const b = scan()
  if (!b) return { M: null, x: null, attained: false }
  const c = s.c
  if (s.id === 'A') return { M: delta * (2 * Math.abs(c) + delta), x: b.x, attained: false }
  if (s.id === 'C') return { M: delta, x: b.x, attained: false }
  // B: f = √x is increasing; the right end gives √(c+δ) − √c, the left end √c − √(c − δ) (or √c at x = 0 when c − δ < 0).
  const right = Math.sqrt(c + delta) - Math.sqrt(c)
  const reachesZero = c - delta < -1e-12 * Math.max(1, c)
  const left = reachesZero ? Math.sqrt(c) : Math.sqrt(c) - Math.sqrt(Math.max(0, c - delta))
  const M = Math.max(right, left)
  return { M, x: b.x, attained: reachesZero && left >= right }
}

export interface Verdict71 {
  M: number | null
  works: boolean
  text: string
  witness: { x: number; dev: number } | null
  /** For (D) with ε > 1 + |L|: the band is too wide to test anything. */
  trivial: boolean
}

export function verdict71(s: Setup71, eps: number, delta: number): Verdict71 {
  const r = sup71(s, delta)
  if (r.M === null || r.x === null) return { M: null, works: false, text: 'no points sampled', witness: null, trivial: false }
  // an unattained sup (open end of the strip) equal to ε still works; the relative slack absorbs rounding at that boundary
  const works = r.attained ? r.M < eps : r.M <= eps * (1 + 1e-12)
  if (works) {
    const trivial = s.id === 'D' && eps > 1 + Math.abs(s.L)
    return { M: r.M, works, text: trivial ? 'δ works (tolerance too large to test anything)' : 'δ works', witness: null, trivial }
  }
  const dev = Math.abs(s.f(r.x) - s.L)
  return { M: r.M, works, text: `δ fails: |f(x) − L| = ${sig(dev)} at x = ${sig(r.x)}`, witness: { x: r.x, dev }, trivial: false }
}

/** x positions at which the graph for i7-1 is sampled: uniform over the window, denser inside the strip, plus the sin(1/x) extrema. */
export function graphXs71(s: Setup71, hw: number, delta: number, n = 1600): number[] {
  const set: number[] = []
  const lo = s.id === 'B' ? Math.max(0, s.c - hw) : s.c - hw
  const hi = s.c + hw
  for (let i = 0; i <= n; i++) set.push(lo + ((hi - lo) * i) / n)
  const sl = Math.max(lo, s.c - delta)
  const sh = Math.min(hi, s.c + delta)
  for (let i = 0; i <= n / 2; i++) set.push(sl + ((sh - sl) * i) / (n / 2))
  if (s.id === 'D' || s.id === 'E') {
    for (let m = 1; m <= 4001; m += 2) {
      const x = extremumX(m)
      if (x <= hw) set.push(s.c + x, s.c - x)
    }
    for (let k = 1; k <= 200; k++) {
      const x = hw * 10 ** (-4 * (k / 200))
      set.push(s.c + x, s.c - x)
    }
  }
  return set.filter((x) => s.inDomain(x) && x >= lo - 1e-12 && x <= hi + 1e-12).sort((a, b) => a - b)
}

export type Class71 = 'outside' | 'in' | 'bad'

export function classify71(s: Setup71, eps: number, delta: number, x: number): Class71 {
  if (!(Math.abs(x - s.c) < delta) || x === s.c) return 'outside'
  return Math.abs(s.f(x) - s.L) < eps ? 'in' : 'bad'
}

/** Splits a sampled graph into runs of one class; neighbouring runs share their boundary sample so the curve stays connected. */
export function pieces71(s: Setup71, eps: number, delta: number, xs: number[]): { cls: Class71; pts: Pt[] }[] {
  const out: { cls: Class71; pts: Pt[] }[] = []
  for (let i = 0; i + 1 < xs.length; i++) {
    const p: Pt = [xs[i], s.f(xs[i])]
    const q: Pt = [xs[i + 1], s.f(xs[i + 1])]
    const cls = classify71(s, eps, delta, (xs[i] + xs[i + 1]) / 2)
    const last = out[out.length - 1]
    if (last && last.cls === cls) last.pts.push(q)
    else out.push({ cls, pts: [p, q] })
  }
  return out
}

/** Vertical range for the i7-1 plane: the graph over the window plus the ε-band, padded. */
export function yRange71(s: Setup71, eps: number, xs: number[]): [number, number] {
  let lo = s.L - eps
  let hi = s.L + eps
  for (const x of xs) {
    const v = s.f(x)
    if (Number.isFinite(v)) {
      lo = Math.min(lo, v)
      hi = Math.max(hi, v)
    }
  }
  const pad = 0.08 * (hi - lo || 1)
  return [lo - pad, hi + pad]
}

/* ───────────── f7-2 ───────────── */

/** x_n = 2/((2n−1)π): sin(1/x_n) = (−1)^(n+1). */
export const xn72 = (n: number): number => 2 / ((2 * n - 1) * Math.PI)
/** y_n = 1/(nπ): sin(1/y_n) = 0. */
export const yn72 = (n: number): number => 1 / (n * Math.PI)
/** z_n = 2/((4n−3)π): sin(1/z_n) = 1. */
export const zn72 = (n: number): number => 2 / ((4 * n - 3) * Math.PI)

/**
 * y = sin(1/x) or x sin(1/x) on one side of 0 (x from `lo` to `hi`, in absolute value), sampled uniformly in u = 1/x with
 * step 0.05 so that every half-oscillation (length π in u) has about 63 samples.
 */
export function oscSide(kind: 'sin' | 'xsin', side: 1 | -1, lo = 0.01, hi = 0.7, du = 0.05): Pt[] {
  const u0 = 1 / hi
  const u1 = 1 / lo
  const n = Math.ceil((u1 - u0) / du)
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n
    const x = side / u
    out.push([x, kind === 'sin' ? Math.sin(u) : x * Math.sin(u)])
  }
  return out
}

/* ───────────── f7-4 ───────────── */

export const F74 = {
  c: 1,
  eps: 0.5,
  sinC: Math.sin(1),
  lo: Math.sin(0.5),
  hi: Math.sin(1.5),
  mid: 0.9,
  sinMid: Math.sin(0.9),
}

/* ───────────── f7-5 ───────────── */

/** Irrational sequence tending to 1/2: 1/2 + √2/(10n). */
export const irr75 = (n: number): number => 0.5 + Math.SQRT2 / (10 * n)
/** Rational upward truncations of √2/2: ⌈10ⁿ·√2/2⌉/10ⁿ. */
export const rat75 = (n: number): number => Math.ceil((10 ** n * Math.SQRT2) / 2) / 10 ** n
/** Irrational sequence 1 + √2/n tending to 1. */
export const wn75 = (n: number): number => 1 + Math.SQRT2 / n

/* ───────────── i7-2 ───────────── */

export type FnId72 = 'A' | 'B' | 'C' | 'D'
export type Seq72 = 'rational' | 'irrational' | 'alternating' | 'left'

export const FN72: { id: FnId72; label: string }[] = [
  { id: 'A', label: 'D(x) = 1 on Q, 0 off Q (Dirichlet)' },
  { id: 'B', label: 'f(x) = 0 on Q, 2x off Q' },
  { id: 'C', label: 'g(x) = x on Q, 1 − x off Q' },
  { id: 'D', label: 's(x) = −1 for x < 0, 1 for x ≥ 0 (step)' },
]

export interface Point72 {
  id: string
  label: string
  value: number
  rational: boolean
  /** Exact text of 2c and of 1 − c. */
  twoC: string
  oneMinus: string
}

export const POINTS72: Point72[] = [
  { id: '0', label: '0', value: 0, rational: true, twoC: '0', oneMinus: '1' },
  { id: '1/2', label: '1/2', value: 0.5, rational: true, twoC: '1', oneMinus: '1/2' },
  { id: '1', label: '1', value: 1, rational: true, twoC: '2', oneMinus: '0' },
  { id: '1/3', label: '1/3', value: 1 / 3, rational: true, twoC: '2/3', oneMinus: '2/3' },
  { id: 'r2/2', label: '√2/2', value: Math.SQRT2 / 2, rational: false, twoC: '√2', oneMinus: '1 − √2/2' },
  { id: 'r2-1', label: '√2 − 1', value: Math.SQRT2 - 1, rational: false, twoC: '2√2 − 2', oneMinus: '2 − √2' },
  { id: 'pi/4', label: 'π/4', value: Math.PI / 4, rational: false, twoC: 'π/2', oneMinus: '1 − π/4' },
]

export const DEFAULT72 = { fn: 'A' as FnId72, point: '1/2', seq: 'irrational' as Seq72, N: 10 }

export interface Term72 {
  n: number
  x: number
  rational: boolean
  fx: number
}

/** The n-th term of the "rational" sequence towards c (exact type: rational). */
export function ratTerm72(p: Point72, n: number): number {
  if (p.rational) return p.value + 1 / n
  // decimal truncation upward; beyond 12 digits a double cannot resolve it, so use c + 10^−n
  return n <= 12 ? Math.ceil(p.value * 10 ** n) / 10 ** n : p.value + 10 ** -n
}
/** The n-th term of the "irrational" sequence towards c (exact type: irrational). */
export function irrTerm72(p: Point72, n: number): number {
  return p.rational ? p.value + Math.SQRT2 / n : p.value + 1 / n
}

/** Function value from the *symbolic* type flag of x, never from the floating-point number. */
export function value72(fn: FnId72, x: number, rational: boolean): number {
  switch (fn) {
    case 'A':
      return rational ? 1 : 0
    case 'B':
      return rational ? 0 : 2 * x
    case 'C':
      return rational ? x : 1 - x
    default:
      return x < 0 ? -1 : 1
  }
}

/** Effective sequence type (the "left" sequence exists only for the step function). */
export const effSeq72 = (fn: FnId72, seq: Seq72): Seq72 => (seq === 'left' && fn !== 'D' ? 'irrational' : seq)

export function terms72(fn: FnId72, p: Point72, seq: Seq72, N: number): Term72[] {
  const kind = effSeq72(fn, seq)
  const out: Term72[] = []
  for (let n = 1; n <= N; n++) {
    let x: number
    let rational: boolean
    if (kind === 'left') {
      x = -1 / n
      rational = true
    } else if (kind === 'rational' || (kind === 'alternating' && n % 2 === 1)) {
      x = ratTerm72(p, n)
      rational = true
    } else {
      x = irrTerm72(p, n)
      rational = false
    }
    out.push({ n, x, rational, fx: value72(fn, x, rational) })
  }
  return out
}

/** f(c) as exact text and number. */
export function fAtC72(fn: FnId72, p: Point72): { text: string; value: number } {
  switch (fn) {
    case 'A':
      return p.rational ? { text: '1', value: 1 } : { text: '0', value: 0 }
    case 'B':
      return p.rational ? { text: '0', value: 0 } : { text: p.twoC, value: 2 * p.value }
    case 'C':
      return p.rational ? { text: p.label, value: p.value } : { text: p.oneMinus, value: 1 - p.value }
    default:
      return { text: '1', value: 1 }
  }
}

export interface Limit72 {
  /** Exact text of the limit, or null if f(x_n) has no limit. */
  text: string | null
  value: number | null
}

/** Limit of f(x_n) along a sequence of the given kind (rational / irrational terms, or the left sequence of the step). */
function limitOf72(fn: FnId72, p: Point72, kind: 'rational' | 'irrational' | 'left'): { text: string; value: number } {
  switch (fn) {
    case 'A':
      return kind === 'rational' ? { text: '1', value: 1 } : { text: '0', value: 0 }
    case 'B':
      return kind === 'rational' ? { text: '0', value: 0 } : { text: p.twoC, value: 2 * p.value }
    case 'C':
      return kind === 'rational' ? { text: p.label, value: p.value } : { text: p.oneMinus, value: 1 - p.value }
    default:
      return kind === 'left' ? { text: '−1', value: -1 } : { text: '1', value: 1 }
  }
}

export function limit72(fn: FnId72, p: Point72, seq: Seq72): Limit72 {
  const kind = effSeq72(fn, seq)
  if (kind !== 'alternating') {
    const l = limitOf72(fn, p, kind)
    return { text: l.text, value: l.value }
  }
  if (fn === 'D') return { text: '1', value: 1 }
  const lr = limitOf72(fn, p, 'rational')
  const li = limitOf72(fn, p, 'irrational')
  return Math.abs(lr.value - li.value) < 1e-12 ? { text: lr.text, value: lr.value } : { text: null, value: null }
}

export interface Verdict72 {
  consistent: boolean
  text: string
  note: string | null
}

export function verdict72(fn: FnId72, p: Point72, seq: Seq72): Verdict72 {
  const lim = limit72(fn, p, seq)
  const fc = fAtC72(fn, p)
  const consistent = lim.value !== null && Math.abs(lim.value - fc.value) < 1e-12
  const text = consistent
    ? 'f(x_n) → f(c): this sequence is consistent with continuity (one sequence cannot prove it)'
    : 'f(x_n) does not converge to f(c): discontinuous at c'
  let note: string | null = null
  if ((fn === 'B' && p.id === '0') || (fn === 'C' && p.id === '1/2')) note = 'every sequence gives f(x_n) → f(c); see the ε–δ proof in the text'
  if (fn === 'D') note = 'the step function ignores rationality'
  return { consistent, text, note }
}
