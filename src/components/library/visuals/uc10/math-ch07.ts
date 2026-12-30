/**
 * UC10 chapter 7 — pure mathematics for f7-1, f7-2, f7-3 and i7-1 (dynamics of accumulation):
 * integrating piecewise-linear flows into a stock (exact quadratic pieces on [0,10] and [10,20]).
 */

export type Net3 = [number, number, number]

/** Padded [lo, hi] that contains every value (and optionally 0); never degenerate. */
export function padRange(values: number[], opts: { includeZero?: boolean; pad?: number } = {}): [number, number] {
  const pad = opts.pad ?? 0.1
  let lo = Math.min(...values)
  let hi = Math.max(...values)
  if (opts.includeZero) {
    lo = Math.min(lo, 0)
    hi = Math.max(hi, 0)
  }
  if (!(hi > lo)) {
    const m = Math.max(1, Math.abs(hi))
    return [lo - 0.1 * m, hi + 0.1 * m]
  }
  const p = (hi - lo) * pad
  return [lo - p, hi + p]
}

/** Net flow at t in [0, 20] for knots n = [n(0), n(10), n(20)]. */
export function netAt(n: Net3, t: number): number {
  return t <= 10 ? n[0] + ((n[1] - n[0]) * t) / 10 : n[1] + ((n[2] - n[1]) * (t - 10)) / 10
}

/** Exact stock X(t) = X0 + integral of the net flow from 0 to t. */
export function stockAt(n: Net3, X0: number, t: number): number {
  if (t <= 10) return X0 + n[0] * t + ((n[1] - n[0]) * t * t) / 20
  const x10 = X0 + 5 * (n[0] + n[1])
  const u = t - 10
  return x10 + n[1] * u + ((n[2] - n[1]) * u * u) / 20
}

export interface ZeroEvents {
  /** Times where the net flow changes sign (strictly), in (0, 20). */
  crossings: number[]
  /** Times where the net flow touches zero without changing sign (only possible at t = 10). */
  touches: number[]
}

export function zeroEvents(n: Net3): ZeroEvents {
  const crossings: number[] = []
  const touches: number[] = []
  const piece = (a: number, b: number, t0: number) => {
    if (a * b < 0) crossings.push(t0 + (-a * 10) / (b - a))
  }
  piece(n[0], n[1], 0)
  piece(n[1], n[2], 10)
  if (n[1] === 0 && n[0] !== 0 && n[2] !== 0) {
    if (n[0] * n[2] < 0) crossings.push(10)
    else touches.push(10)
  }
  crossings.sort((a, b) => a - b)
  return { crossings, touches }
}

/** Breakpoints (0, crossings, 10, 20) with the signed area of the net flow on each interval. */
export function signedAreas(n: Net3): { t0: number; t1: number; area: number }[] {
  const ts = Array.from(new Set([0, 10, 20, ...zeroEvents(n).crossings.map((t) => Math.round(t * 1e9) / 1e9)])).sort((a, b) => a - b)
  const out: { t0: number; t1: number; area: number }[] = []
  for (let i = 0; i + 1 < ts.length; i++) out.push({ t0: ts[i], t1: ts[i + 1], area: stockAt(n, 0, ts[i + 1]) - stockAt(n, 0, ts[i]) })
  return out
}

/** Polygons (data coordinates, closed on the zero line) for shading the signed area under the net flow. */
export function netPolys(n: Net3): { pts: [number, number][]; sign: 1 | -1 }[] {
  const ts = signedAreas(n).map((a) => a.t0)
  ts.push(20)
  const out: { pts: [number, number][]; sign: 1 | -1 }[] = []
  for (let i = 0; i + 1 < ts.length; i++) {
    const a = ts[i]
    const b = ts[i + 1]
    const na = netAt(n, a)
    const nb = netAt(n, b)
    const mid = netAt(n, (a + b) / 2)
    if (Math.abs(mid) < 1e-12) continue
    out.push({
      pts: [
        [a, 0],
        [a, Math.abs(na) < 1e-12 ? 0 : na],
        [b, Math.abs(nb) < 1e-12 ? 0 : nb],
        [b, 0],
      ],
      sign: mid > 0 ? 1 : -1,
    })
  }
  return out
}

/** Stock by the trapezoid rule with the given spacing (hits 0, 5, ..., 20 for spacing 5). */
export function trapezoid(n: Net3, X0: number, spacing = 5): { t: number[]; trap: number[]; exact: number[]; diff: number[] } {
  const t: number[] = []
  for (let k = 0; k * spacing <= 20 + 1e-9; k++) t.push(k * spacing)
  const trap = [X0]
  for (let k = 1; k < t.length; k++) trap.push(trap[k - 1] + (spacing * (netAt(n, t[k - 1]) + netAt(n, t[k]))) / 2)
  const exact = t.map((x) => stockAt(n, X0, x))
  return { t, trap, exact, diff: trap.map((v, i) => v - exact[i]) }
}

/* ───────────── i7-1 ───────────── */

export interface I71State {
  in0: number
  in10: number
  in20: number
  out0: number
  out10: number
  out20: number
  X0: number
  /** Show the trapezoid table. */
  trap: boolean
  /** Shift both flows by g. */
  shift: boolean
  g: number
}

export const I71_DEFAULT: I71State = { in0: 20, in10: 80, in20: 20, out0: 50, out10: 50, out20: 30, X0: 100, trap: false, shift: false, g: 0 }

export interface Extremum {
  t: number
  value: number
  /** True when the extremum sits at t = 0 or t = 20 (the end of the window). */
  atEnd: boolean
}

export interface I71Result {
  /** Flows actually drawn (with the shift applied). */
  inflow: Net3
  outflow: Net3
  net: Net3
  X10: number
  X20: number
  max: Extremum
  min: Extremum
  largest: { value: number; t: number }
  smallest: { value: number; t: number }
  crossings: number[]
  touches: number[]
  noInterior: boolean
  flatPieces: number[]
  negative: boolean
  trap: ReturnType<typeof trapezoid>
}

export function i71(s: I71State): I71Result {
  const g = s.shift ? s.g : 0
  const inflow: Net3 = [s.in0 + g, s.in10 + g, s.in20 + g]
  const outflow: Net3 = [s.out0 + g, s.out10 + g, s.out20 + g]
  const net: Net3 = [inflow[0] - outflow[0], inflow[1] - outflow[1], inflow[2] - outflow[2]]
  const { crossings, touches } = zeroEvents(net)
  const cand = [0, 20, ...crossings]
  const pts = cand.map((t) => ({ t, value: stockAt(net, s.X0, t) }))
  const eps = 1e-9
  let mx = pts[0]
  let mn = pts[0]
  for (const p of pts) {
    if (p.value > mx.value + eps) mx = p
    if (p.value < mn.value - eps) mn = p
  }
  const times = [0, 10, 20]
  let li = 0
  let si = 0
  net.forEach((v, i) => {
    if (v > net[li] + eps) li = i
    if (v < net[si] - eps) si = i
  })
  const flatPieces: number[] = []
  if (net[0] === 0 && net[1] === 0) flatPieces.push(0)
  if (net[1] === 0 && net[2] === 0) flatPieces.push(1)
  const ends = (t: number) => t === 0 || t === 20
  return {
    inflow,
    outflow,
    net,
    X10: stockAt(net, s.X0, 10),
    X20: stockAt(net, s.X0, 20),
    max: { ...mx, atEnd: ends(mx.t) },
    min: { ...mn, atEnd: ends(mn.t) },
    largest: { value: net[li], t: times[li] },
    smallest: { value: net[si], t: times[si] },
    crossings,
    touches,
    noInterior: crossings.length === 0,
    flatPieces,
    negative: mn.value < -1e-9,
    trap: trapezoid(net, s.X0, 5),
  }
}

/* ───────────── f7-2 (the chapter's two ramps) ───────────── */

export const W72 = { inflow: [20, 80, 20] as Net3, outflow: [50, 50, 30] as Net3, X0: 100 }

/* ───────────── f7-3 (pulse, step, swing) ───────────── */

/** Pulse inflow: 0 until 4, linear to 30 at 8, linear to 0 at 12, 0 afterwards. */
export function pulseInflow(t: number): number {
  if (t <= 4 || t >= 12) return 0
  return t <= 8 ? (30 * (t - 4)) / 4 : (30 * (12 - t)) / 4
}

/** Stock under the pulse, starting at 50 (outflow 0). */
export function pulseStock(t: number): number {
  if (t <= 4) return 50
  if (t <= 8) return 50 + (30 / 4) * ((t - 4) * (t - 4)) / 2
  if (t <= 12) {
    const u = t - 8
    return 110 + 30 * u - (7.5 * u * u) / 2
  }
  return 170
}

export const stepInflow = (t: number) => (t < 4 ? 50 : 70)
export const stepStock = (t: number) => (t <= 4 ? 400 : 400 + 20 * (t - 4))
export const swingInflow = (t: number) => 100 + 40 * Math.sin((2 * Math.PI * t) / 12)
export const swingStock = (t: number) => 300 + (240 / Math.PI) * (1 - Math.cos((2 * Math.PI * t) / 12))

/** Signed number with a true minus sign: "+30", "−30", "0". */
export function sg(v: number, digits = 0): string {
  if (!Number.isFinite(v)) return '—'
  const t = Math.abs(v).toFixed(digits)
  if (Number(t) === 0) return t
  return `${v < 0 ? '−' : '+'}${t}`
}
