/** UC08 shared pure helpers: logarithmic-axis support (plot log10 of the quantity) and safe formatting. */

export type Pt = [number, number]

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }

/** "10⁻³" for exponent −3 (true superscript minus), "1" for 0, "10" for 1. */
export function pow10Label(e: number): string {
  if (e === 0) return '1'
  if (e === 1) return '10'
  return '10' + String(e).split('').map((c) => SUP[c] ?? c).join('')
}

/** Integer-exponent ticks lo..hi (every `step` exponents) for a log10 axis: value v = exponent, label 10^v. */
export function logTicks(lo: number, hi: number, step = 1): { v: number; label: string }[] {
  const out: { v: number; label: string }[] = []
  for (let e = Math.ceil(lo); e <= hi + 1e-9; e += step) out.push({ v: e, label: pow10Label(e) })
  return out
}

/**
 * log10 of a positive quantity; values at or below `floor` are drawn AT the floor (never log(0)). `atFloor` tells
 * the caller that the value was lifted so it can show a hollow marker / a worded note.
 */
export function logClamp(v: number, floor: number): { y: number; atFloor: boolean } {
  if (!Number.isFinite(v) || v <= floor) return { y: Math.log10(floor), atFloor: true }
  return { y: Math.log10(v), atFloor: false }
}

/** Scientific notation with `sig` significant figures and a true minus sign: 1.234e-5 → "1.23×10⁻⁵". */
export function sci(v: number, digits = 3): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const [m, e] = v.toExponential(digits - 1).split('e')
  const exp = Number(e)
  return `${m.replace('-', '−')}×10${String(exp).split('').map((c) => SUP[c] ?? c).join('')}`
}

/** `digits` significant figures (trailing zeros kept: 0.15 → "0.1500"); scientific notation when toPrecision would use an exponent. */
export function sig(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const s = v.toPrecision(digits)
  if (s.includes('e')) return sci(v, digits)
  return s.replace('-', '−')
}

/** Fixed decimals with a true minus; never "−0.0000" and never NaN. */
export function dec(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  const s = v.toFixed(digits)
  const r = Number(s)
  return (Object.is(r, -0) || r === 0 ? (0).toFixed(digits) : s).replace('-', '−')
}

/**
 * Reduce a long series y(k), k = 1..n, to at most ~two points per log-spaced bin (min and max of the positive
 * values in the bin, in k order) so that spikes survive while 10⁵ points become ~10³. Returned points are
 * [log10 k, log10 y]; a bin with no positive value yields a NaN break (pen up).
 */
export function decimateLog(y: ArrayLike<number>, binWidth = 0.005): Pt[] {
  const out: Pt[] = []
  let bin = -1
  let lo = Infinity
  let hi = -Infinity
  let loK = 0
  let hiK = 0
  let any = false
  let lastK = 0
  const flush = () => {
    if (bin < 0) return
    if (!any) {
      out.push([Math.log10(lastK), NaN])
    } else if (loK === hiK) {
      out.push([Math.log10(loK), Math.log10(lo)])
    } else if (loK < hiK) {
      out.push([Math.log10(loK), Math.log10(lo)], [Math.log10(hiK), Math.log10(hi)])
    } else {
      out.push([Math.log10(hiK), Math.log10(hi)], [Math.log10(loK), Math.log10(lo)])
    }
  }
  for (let i = 0; i < y.length; i++) {
    const k = i + 1
    const b = Math.floor(Math.log10(k) / binWidth)
    if (b !== bin) {
      flush()
      bin = b
      lo = Infinity
      hi = -Infinity
      any = false
    }
    lastK = k
    const v = y[i]
    if (v > 0 && Number.isFinite(v)) {
      any = true
      if (v < lo) {
        lo = v
        loK = k
      }
      if (v > hi) {
        hi = v
        hiK = k
      }
    }
  }
  flush()
  return out
}

/**
 * Convex polygon (counter-clockwise vertex list) clipped to the half-plane {p : n·p ≥ c} (Sutherland–Hodgman).
 * Used to shade half-planes inside a plotting window; returns [] when nothing remains.
 */
export function clipHalfPlane(poly: Pt[], n: Pt, c: number): Pt[] {
  const out: Pt[] = []
  const side = (p: Pt) => n[0] * p[0] + n[1] * p[1] - c
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]
    const b = poly[(i + 1) % poly.length]
    const sa = side(a)
    const sb = side(b)
    if (sa >= 0) out.push(a)
    if ((sa >= 0) !== (sb >= 0)) {
      const t = sa / (sa - sb)
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])])
    }
  }
  return out
}

/** The axis-parallel rectangle [x0, x1] × [y0, y1] as a counter-clockwise polygon. */
export function rectPoly(x: [number, number], y: [number, number]): Pt[] {
  return [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]]
}

/** Closed circle of radius r about c as a polygon of `n` vertices. */
export function circlePoly(c: Pt, r: number, n = 120): Pt[] {
  return Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n)] as Pt)
}

/** Small deterministic PRNG (mulberry32): uniform on [0, 1); the same seed always gives the same stream. */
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
