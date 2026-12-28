/**
 * UC05 chapters 19–20 — shared numerical machinery for autonomous systems u' = F(u): an adaptive Dormand–Prince 5(4)
 * integrator with stop events (bisected on the step so a stop condition is hit to ~1e-12), bounded sampling of a
 * trajectory, and small geometry helpers. Pure functions, no React.
 */

export type Vec = number[]
export type Rhs = (t: number, y: Vec) => Vec

export interface OdeOpts {
  rtol?: number
  atol?: number
  /** Largest step: keeps drawn curves smooth (default 0.05). */
  hMax?: number
  hInit?: number
  /** Stop (after refining to the first step fraction where it holds) as soon as this is true. */
  stop?: (t: number, y: Vec) => boolean
  /** Hard cap on accepted steps (default 400 000). */
  maxSteps?: number
}

export interface OdeResult {
  t: number[]
  y: Vec[]
  /** The stop condition ended the run before t1. */
  stopped: boolean
  /** The state became non-finite or the step collapsed (the run ended there). */
  failed: boolean
}

const C = {
  a21: 1 / 5,
  a31: 3 / 40, a32: 9 / 40,
  a41: 44 / 45, a42: -56 / 15, a43: 32 / 9,
  a51: 19372 / 6561, a52: -25360 / 2187, a53: 64448 / 6561, a54: -212 / 729,
  a61: 9017 / 3168, a62: -355 / 33, a63: 46732 / 5247, a64: 49 / 176, a65: -5103 / 18656,
  b1: 35 / 384, b3: 500 / 1113, b4: 125 / 192, b5: -2187 / 6784, b6: 11 / 84,
  e1: 71 / 57600, e3: -71 / 16695, e4: 71 / 1920, e5: -17253 / 339200, e6: 22 / 525, e7: -1 / 40,
}

/** One Dormand–Prince step: the 5th-order result and the embedded error estimate. */
export function dp45(f: Rhs, t: number, y: Vec, h: number): { y: Vec; err: Vec } {
  const n = y.length
  const add = (...terms: [number, Vec][]): Vec => {
    const out = new Array<number>(n)
    for (let i = 0; i < n; i++) {
      let s = y[i]
      for (const [c, k] of terms) s += h * c * k[i]
      out[i] = s
    }
    return out
  }
  const k1 = f(t, y)
  const k2 = f(t + h / 5, add([C.a21, k1]))
  const k3 = f(t + (3 * h) / 10, add([C.a31, k1], [C.a32, k2]))
  const k4 = f(t + (4 * h) / 5, add([C.a41, k1], [C.a42, k2], [C.a43, k3]))
  const k5 = f(t + (8 * h) / 9, add([C.a51, k1], [C.a52, k2], [C.a53, k3], [C.a54, k4]))
  const k6 = f(t + h, add([C.a61, k1], [C.a62, k2], [C.a63, k3], [C.a64, k4], [C.a65, k5]))
  const yn = add([C.b1, k1], [C.b3, k3], [C.b4, k4], [C.b5, k5], [C.b6, k6])
  const k7 = f(t + h, yn)
  const err = new Array<number>(n)
  for (let i = 0; i < n; i++) err[i] = h * (C.e1 * k1[i] + C.e3 * k3[i] + C.e4 * k4[i] + C.e5 * k5[i] + C.e6 * k6[i] + C.e7 * k7[i])
  return { y: yn, err }
}

/** Integrate y' = f(t, y) from (t0, y0) to t1 with step control; every accepted step is recorded. */
export function integrate(f: Rhs, y0: Vec, t0: number, t1: number, o: OdeOpts = {}): OdeResult {
  const rtol = o.rtol ?? 1e-9
  const atol = o.atol ?? 1e-12
  const hMax = o.hMax ?? 0.05
  const maxSteps = o.maxSteps ?? 400_000
  const ts = [t0]
  const ys: Vec[] = [y0.slice()]
  let t = t0
  let y = y0.slice()
  let h = Math.min(o.hInit ?? 1e-3, hMax, t1 - t0)
  let steps = 0
  const finite = (v: Vec) => v.every(Number.isFinite)
  if (o.stop?.(t, y)) return { t: ts, y: ys, stopped: true, failed: false }
  while (t < t1 - 1e-14 && steps < maxSteps) {
    h = Math.min(h, hMax, t1 - t)
    const { y: yn, err } = dp45(f, t, y, h)
    if (!finite(yn)) {
      h /= 4
      if (h < 1e-14) return { t: ts, y: ys, stopped: false, failed: true }
      continue
    }
    let en = 0
    for (let i = 0; i < y.length; i++) {
      const sc = atol + rtol * Math.max(Math.abs(y[i]), Math.abs(yn[i]))
      en = Math.max(en, Math.abs(err[i]) / sc)
    }
    if (en <= 1) {
      if (o.stop?.(t + h, yn)) {
        // bisect the step fraction at which the stop condition first holds
        let lo = 0
        let hi = h
        for (let k = 0; k < 60; k++) {
          const mid = (lo + hi) / 2
          const m = mid === 0 ? y : dp45(f, t, y, mid).y
          if (o.stop(t + mid, m)) hi = mid
          else lo = mid
        }
        const last = dp45(f, t, y, hi).y
        ts.push(t + hi)
        ys.push(last)
        return { t: ts, y: ys, stopped: true, failed: false }
      }
      t += h
      y = yn
      ts.push(t)
      ys.push(y)
      steps++
    }
    const fac = en === 0 ? 5 : Math.min(5, Math.max(0.2, 0.9 * en ** -0.2))
    h *= fac
    if (h < 1e-14) return { t: ts, y: ys, stopped: false, failed: true }
  }
  return { t: ts, y: ys, stopped: false, failed: false }
}

export type Pt = [number, number]

/** Planar trajectory of x' = f(x, y), y' = g(x, y) from p0 for t in [0, tEnd] (plot points, stop events as in `integrate`). */
export function planarTrajectory(F: (x: number, y: number) => Pt, p0: Pt, tEnd: number, o: OdeOpts = {}): { pts: Pt[]; t: number[]; stopped: boolean } {
  const r = integrate((_t, u) => F(u[0], u[1]), p0, 0, tEnd, { rtol: 1e-10, atol: 1e-10, ...o })
  return { pts: r.y.map((u) => [u[0], u[1]] as Pt), t: r.t, stopped: r.stopped }
}

/** Indices of a time-ordered path at which to put arrowheads: every `every` time units starting at `first`, at most `max` of them. */
export function headIndices(times: number[], every: number, first = every / 2, max = 10): number[] {
  const out: number[] = []
  let next = first
  for (let i = 0; i < times.length && out.length < max; i++) {
    if (times[i] >= next) {
      out.push(i)
      next += every
    }
  }
  return out
}

/** Polyline length. */
export function pathLength(pts: Pt[]): number {
  let s = 0
  for (let i = 0; i + 1 < pts.length; i++) s += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])
  return s
}

/** Points on a circle of radius r around c, n + 1 samples from angle 0 to 2π (closed). */
export function circlePts(c: Pt, r: number, n = 120, a0 = 0, a1 = 2 * Math.PI): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt
  })
}
