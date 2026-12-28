/**
 * UC05 chapter 20 — pure mathematics for f20-1 (stable / unstable / semi-stable limit cycles), f20-2 (Bendixson),
 * f20-3 (Poincaré–Bendixson ring), f20-4 (bifurcation diagram), f20-5 (Lorenz), i20-1 (Van der Pol) and
 * i20-2 (cobweb laboratory of the logistic map).
 */
import { fmtAny, type Pt } from './lin2'
import { circlePts, integrate } from './nl'

/* ───────────────────────── f20-1 : radius dynamics r' = r h(r), θ' = 1 ───────────────────────── */

export type CycleKind = 'stable' | 'unstable' | 'semi'
export const F201_H: Record<CycleKind, (r: number) => number> = {
  stable: (r) => 1 - r * r,
  unstable: (r) => r * r - 1,
  semi: (r) => (1 - r) * (1 - r),
}
export const F201_NAME: Record<CycleKind, string> = { stable: 'stable', unstable: 'unstable', semi: 'semi-stable' }
export const F201_WIN = 2.2

/** Radius r(t) from r0 (exact for h = 1 − r² and h = r² − 1; integrated for h = (1 − r)²). NaN once the solution has left every window (blow-up). */
export function radiusAt(kind: CycleKind, r0: number, t: number): number {
  if (kind === 'stable') return 1 / Math.sqrt(1 + (1 / (r0 * r0) - 1) * Math.exp(-2 * t))
  if (kind === 'unstable') {
    const s = 1 + (1 / (r0 * r0) - 1) * Math.exp(2 * t)
    return s > 0 ? 1 / Math.sqrt(s) : Number.NaN
  }
  const r = integrate((_t, y) => [y[0] * (1 - y[0]) * (1 - y[0])], [r0], 0, t, { rtol: 1e-12, atol: 1e-14, hMax: 0.05 })
  return r.y[r.y.length - 1][0]
}

export interface F201Orbit {
  kind: CycleKind
  r0: number
  theta0: number
  tEnd: number
  inner: boolean
}

export const F201_ORBITS: Record<CycleKind, F201Orbit[]> = {
  stable: [
    { kind: 'stable', r0: 0.15, theta0: 0, tEnd: 14, inner: true },
    { kind: 'stable', r0: 2.1, theta0: 0, tEnd: 14, inner: false },
    { kind: 'stable', r0: 0.4, theta0: Math.PI / 2, tEnd: 14, inner: true },
    { kind: 'stable', r0: 1.8, theta0: -Math.PI / 2, tEnd: 14, inner: false },
  ],
  unstable: [
    { kind: 'unstable', r0: 0.95, theta0: 0, tEnd: 14, inner: true },
    { kind: 'unstable', r0: 0.6, theta0: Math.PI, tEnd: 14, inner: true },
    { kind: 'unstable', r0: 1.05, theta0: 0, tEnd: 14, inner: false },
  ],
  semi: [
    { kind: 'semi', r0: 0.3, theta0: 0, tEnd: 40, inner: true },
    { kind: 'semi', r0: 1.05, theta0: Math.PI, tEnd: 60, inner: false },
  ],
}

/** Implicit solution of r' = r(1 − r)²: G(r) = ln r − ln|1 − r| + 1/(1 − r) increases by exactly t along a solution. */
export const semiInvariant = (r: number): number => Math.log(r) - Math.log(Math.abs(1 - r)) + 1 / (1 - r)

/**
 * Orbit points (x, y) sampled in t. The orbit ends where r reaches the window radius 2.2 (the time is bisected, so the last
 * point lies on the frame circle); `tStop` is that time, null when the orbit stays inside until `tEnd`.
 * Exact radius for h = ±(1 − r²); one integration of r' = r(1 − r)² for the semi-stable case.
 */
export function f201Orbit(o: F201Orbit, dt = 0.02): { pts: Pt[]; times: number[]; tStop: number | null } {
  const pts: Pt[] = []
  const times: number[] = []
  const put = (t: number, r: number) => {
    pts.push([r * Math.cos(o.theta0 + t), r * Math.sin(o.theta0 + t)])
    times.push(t)
  }
  if (o.kind === 'semi') {
    const run = integrate((_t, y) => [y[0] * (1 - y[0]) * (1 - y[0])], [o.r0], 0, o.tEnd, { rtol: 1e-12, atol: 1e-14, hMax: dt, stop: (_t, y) => y[0] >= F201_WIN })
    run.t.forEach((t, i) => put(t, run.y[i][0]))
    return { pts, times, tStop: run.stopped ? run.t[run.t.length - 1] : null }
  }
  const n = Math.round(o.tEnd / dt)
  for (let i = 0; i <= n; i++) {
    const t = i * dt
    const r = radiusAt(o.kind, o.r0, t)
    if (!Number.isFinite(r) || r > F201_WIN) {
      let lo = Math.max(0, t - dt)
      let hi = t
      for (let k = 0; k < 50; k++) {
        const m = (lo + hi) / 2
        const rm = radiusAt(o.kind, o.r0, m)
        if (Number.isFinite(rm) && rm <= F201_WIN) lo = m
        else hi = m
      }
      put(lo, radiusAt(o.kind, o.r0, lo))
      return { pts, times, tStop: lo }
    }
    put(t, r)
  }
  return { pts, times, tStop: null }
}

/** Direction of r' on each interval of the phase line: sign of r h(r) at the middle of the interval. */
export function phaseLineSigns(kind: CycleKind): { interval: [number, number]; sign: 1 | -1 }[] {
  const h = F201_H[kind]
  return ([[0, 1], [1, F201_WIN]] as [number, number][]).map((iv) => {
    const m = (iv[0] + iv[1]) / 2
    return { interval: iv, sign: m * h(m) >= 0 ? 1 : -1 }
  })
}

/** Character of an equilibrium of r' = r h(r): 'attracting', 'repelling' or 'semi' from the signs just left and right of it. */
export function pointKind(kind: CycleKind, r: number): 'attracting' | 'repelling' | 'semi' {
  const h = F201_H[kind]
  const e = 1e-3
  const left = Math.sign((r - e) * h(r - e)) || 1
  const right = Math.sign((r + e) * h(r + e)) || 1
  if (r === 0) return right > 0 ? 'repelling' : 'attracting'
  if (left > 0 && right < 0) return 'attracting'
  if (left < 0 && right > 0) return 'repelling'
  return 'semi'
}

/* ───────────────────────── f20-2 : Bendixson ───────────────────────── */

export const F202_ELLIPSE = { a: 1.1, b: 0.75 }
export const F202_R_MIN = 0.7345
export const F202_R_MAX = 0.9339

/** Panel A: the ellipse point at parameter s, its unit tangent (counterclockwise) and outward unit normal. */
export function ellipseFrame(s: number): { p: Pt; tangent: Pt; normal: Pt } {
  const { a, b } = F202_ELLIPSE
  const p: Pt = [a * Math.cos(s), b * Math.sin(s)]
  const d: Pt = [-a * Math.sin(s), b * Math.cos(s)]
  const n = Math.hypot(d[0], d[1])
  const tangent: Pt = [d[0] / n, d[1] / n]
  return { p, tangent, normal: [tangent[1], -tangent[0]] }
}

/** Radius of the limit cycle of Worked example 20.7 at polar angle θ. */
export const cycleR = (th: number): number => (1.5 - (Math.cos(2 * th) + Math.sin(2 * th)) / 4) ** -0.5
export const cyclePts = (n = 240): Pt[] => Array.from({ length: n + 1 }, (_, i) => {
  const th = (2 * Math.PI * i) / n
  return [cycleR(th) * Math.cos(th), cycleR(th) * Math.sin(th)] as Pt
})
/** The velocity field of Worked example 20.7. */
export const f202Field = (x: number, y: number): Pt => {
  const g = 1 - x * x - 2 * y * y
  return [-y + x * g, x + y * g]
}
export const divF = (x: number, y: number): number => 2 - 4 * x * x - 8 * y * y
/** Oval where div F = 0: x²/0.5 + y²/0.25 = 1 (semi-axes √0.5 and 0.5). */
export const ovalPts = (n = 160): Pt[] => circlePts([0, 0], 1, n).map((p) => [Math.SQRT1_2 * p[0], 0.5 * p[1]] as Pt)

/**
 * ∬ div F dA over the inside of the cycle in polar coordinates: the radial integral of (2 − 4r²cos²θ − 8r²sin²θ) r dr is
 * exact, R² − R⁴(1 + sin²θ), and the periodic integral over θ is done by the midpoint rule. Should be 0.
 */
export function divIntegral(nth = 1440): number {
  let s = 0
  for (let j = 0; j < nth; j++) {
    const th = ((j + 0.5) * 2 * Math.PI) / nth
    const R2 = cycleR(th) ** 2
    s += (R2 - R2 * R2 * (1 + Math.sin(th) ** 2)) * ((2 * Math.PI) / nth)
  }
  return s
}

/* ───────────────────────── f20-3 : ring ───────────────────────── */

/** Exact radius of x' = −y + x(1 − r²), y' = x + y(1 − r²) from r0: r(t) = (1 + C e^{−2t})^{−1/2}, C = 1/r0² − 1. */
export const ringRadius = (r0: number, t: number): number => 1 / Math.sqrt(1 + (1 / (r0 * r0) - 1) * Math.exp(-2 * t))
export const ringField = (x: number, y: number): Pt => {
  const g = 1 - x * x - y * y
  return [-y + x * g, x + y * g]
}
export function ringVector(r: number, theta: number, len: number): { at: Pt; to: Pt } {
  const at: Pt = [r * Math.cos(theta), r * Math.sin(theta)]
  const F = ringField(at[0], at[1])
  const n = Math.hypot(F[0], F[1])
  return { at, to: [at[0] + (len * F[0]) / n, at[1] + (len * F[1]) / n] }
}
export const ringOrbit = (r0: number, n = 600): Pt[] => Array.from({ length: n + 1 }, (_, i) => {
  const t = (12 * i) / n
  const r = ringRadius(r0, t)
  return [r * Math.cos(t), r * Math.sin(t)] as Pt
})

/* ───────────────────────── f20-4 : bifurcation diagram ───────────────────────── */

export const F204_R0 = 2.8
export const F204_R1 = 4.0
export const F204_STEP = 0.0005
export const F204_NR = 2401
export const R2 = 1 + Math.sqrt(6)
export const R3 = 3.54409
export const RINF = 3.569946
export const R_P3 = 1 + Math.sqrt(8)

export const logistic = (r: number, x: number): number => r * x * (1 - x)

/** Values x_501 … x_1500 for one r (x0 = 0.5, x_500 discarded). */
export function longRun(r: number, discard = 500, keep = 1000): number[] {
  let x = 0.5
  for (let i = 0; i < discard; i++) x = logistic(r, x)
  const out = new Array<number>(keep)
  for (let i = 0; i < keep; i++) {
    x = logistic(r, x)
    out[i] = x
  }
  return out
}

/** Counts of (r, x) points in a W by H pixel grid (index col·H + row, row 0 at x = 0); `total` is the number of points binned. */
export function bifurcationBins(W: number, H: number): { counts: Uint16Array; total: number; max: number } {
  const counts = new Uint16Array(W * H)
  let total = 0
  let max = 0
  for (let k = 0; k < F204_NR; k++) {
    const r = F204_R0 + k * F204_STEP
    const col = Math.min(W - 1, Math.floor(((r - F204_R0) / (F204_R1 - F204_R0)) * W))
    for (const x of longRun(r)) {
      const row = Math.min(H - 1, Math.max(0, Math.floor(x * H)))
      const i = col * H + row
      if (counts[i] < 65535) counts[i]++
      if (counts[i] > max) max = counts[i]
      total++
    }
  }
  return { counts, total, max }
}

/** Exact fixed point 1 − 1/r. */
export const fixedPt = (r: number): number => 1 - 1 / r
/** The two points of the exact 2-cycle, p ≤ q, for r ≥ 3. */
export function twoCycle(r: number): [number, number] {
  const s = Math.sqrt(Math.max(0, (r + 1) * (r - 3)))
  return [(r + 1 - s) / (2 * r), (r + 1 + s) / (2 * r)]
}

/* ───────────────────────── f20-5 : Lorenz ───────────────────────── */

export const LORENZ = { s: 10, r: 28, b: 8 / 3 }
export function lorenzTrajectory(): { t: number[]; y: number[][] } {
  const { s, r, b } = LORENZ
  const res = integrate((_t, u) => [-s * u[0] + s * u[1], -u[0] * u[2] + r * u[0] - u[1], u[0] * u[1] - b * u[2]], [1, 1, 1], 0, 60, { rtol: 1e-9, atol: 1e-12, hMax: 0.02 })
  return { t: res.t, y: res.y }
}
/** Projection (x, z) for t in [5, 60]. */
export function lorenzXZ(): Pt[] {
  const { t, y } = lorenzTrajectory()
  const out: Pt[] = []
  for (let i = 0; i < t.length; i++) if (t[i] >= 5) out.push([y[i][0], y[i][2]])
  return out
}
export const LORENZ_CRIT = Math.sqrt(LORENZ.b * (LORENZ.r - 1))
export const LORENZ_DIV = -(LORENZ.s + 1 + LORENZ.b)

/* ───────────────────────── i20-1 : Van der Pol ───────────────────────── */

export interface VdpState {
  a: number
  x0: number
  y0: number
  tmax: number
  cycle: boolean
  /** Fraction of the trajectory at which the animated point sits (0 = start, 1 = end). */
  frac: number
}
export const I201_DEFAULT: VdpState = { a: 1, x0: 0.5, y0: 0, tmax: 40, cycle: true, frac: 0 }
export const I201_PLAY_SECONDS = 8

export const vdpField = (a: number) => (x: number, y: number): Pt => [y, -x + a * (1 - x * x) * y]

export interface VdpCycle {
  /** One period of the limit cycle (closed polyline, starting at an upward crossing of x = 0). */
  pts: Pt[]
  /** Upward zero crossings found on the integration from (2, 0). */
  crossings: number[]
  /** Average spacing of upward crossings (null when fewer than 3 crossings exist). */
  T: number | null
  amplitude: number
  maxY: number
}

/** Limit cycle: integrate from (2, 0) for 30 + 3a time units (max step 0.01, rtol 1e-9) and keep the last full period. */
export function vdpCycle(a: number): VdpCycle {
  const tEnd = 30 + 3 * a
  const r = integrate((_t, u) => [u[1], -u[0] + a * (1 - u[0] * u[0]) * u[1]], [2, 0], 0, tEnd, { rtol: 1e-9, atol: 1e-12, hMax: 0.01 })
  const crossings: number[] = []
  const idx: number[] = []
  for (let i = 1; i < r.t.length; i++) {
    const x0 = r.y[i - 1][0]
    const x1 = r.y[i][0]
    if (x0 < 0 && x1 >= 0) {
      crossings.push(r.t[i - 1] + ((r.t[i] - r.t[i - 1]) * -x0) / (x1 - x0))
      idx.push(i)
    }
  }
  if (crossings.length < 3) {
    // not enough crossings: use whatever was integrated as the "cycle" and report that the period is not yet measurable
    const pts = r.y.map((u) => [u[0], u[1]] as Pt)
    return { pts, crossings, T: null, amplitude: Math.max(...pts.map((p) => p[0])), maxY: Math.max(...pts.map((p) => Math.abs(p[1]))) }
  }
  const k = crossings.length
  const spans: number[] = []
  // discard the first crossing (transient), average the later spacings
  for (let i = 2; i < k; i++) spans.push(crossings[i] - crossings[i - 1])
  const T = spans.reduce((s, v) => s + v, 0) / spans.length
  const seg = r.y.slice(idx[k - 2], idx[k - 1] + 1).map((u) => [u[0], u[1]] as Pt)
  return { pts: seg, crossings, T, amplitude: Math.max(...seg.map((p) => p[0])), maxY: Math.max(...seg.map((p) => Math.abs(p[1]))) }
}

export interface VdpRun {
  t: number[]
  pts: Pt[]
  /** The origin was chosen exactly. */
  atOrigin: boolean
  /** Within 1e-3 of the origin but not exactly on it. */
  nearOrigin: boolean
  /** The end point lies within 0.1 of the limit cycle. */
  onCycle: boolean
}

/** Trajectory from (x0, y0) for t in [0, tmax] (max step 0.01, rtol 1e-9). */
export function vdpRun(a: number, x0: number, y0: number, tmax: number, cycle: Pt[]): VdpRun {
  const d0 = Math.hypot(x0, y0)
  if (d0 === 0) return { t: [0], pts: [[0, 0]], atOrigin: true, nearOrigin: false, onCycle: false }
  const r = integrate((_t, u) => [u[1], -u[0] + a * (1 - u[0] * u[0]) * u[1]], [x0, y0], 0, tmax, { rtol: 1e-9, atol: 1e-12, hMax: 0.01 })
  const pts = r.y.map((u) => [u[0], u[1]] as Pt)
  const end = pts[pts.length - 1]
  let best = Infinity
  for (const c of cycle) best = Math.min(best, Math.hypot(c[0] - end[0], c[1] - end[1]))
  return { t: r.t, pts, atOrigin: false, nearOrigin: d0 <= 1e-3, onCycle: best < 0.1 }
}

/** Index and point of the trajectory at fraction `frac` of the duration (linear interpolation in time). */
export function vdpPointAt(run: VdpRun, frac: number): Pt {
  const T = run.t[run.t.length - 1]
  const tt = Math.min(1, Math.max(0, frac)) * T
  let i = 0
  while (i + 1 < run.t.length && run.t[i + 1] < tt) i++
  if (i + 1 >= run.t.length) return run.pts[run.pts.length - 1]
  const s = (tt - run.t[i]) / (run.t[i + 1] - run.t[i] || 1)
  return [run.pts[i][0] + s * (run.pts[i + 1][0] - run.pts[i][0]), run.pts[i][1] + s * (run.pts[i + 1][1] - run.pts[i][1])]
}

export const energyRate = (a: number, x: number, y: number): number => a * (1 - x * x) * y * y

export function vdpEigen(a: number): { text: string; type: string } {
  if (a < 2 - 1e-9) return { text: `${fmtAny(a / 2, 2)} ± ${fmtAny(Math.sqrt(4 - a * a) / 2, 2)} i`, type: 'unstable spiral' }
  if (Math.abs(a - 2) <= 1e-9) return { text: `${fmtAny(1, 2)} (repeated)`, type: 'unstable defective node' }
  const s = Math.sqrt(a * a - 4)
  return { text: `${fmtAny((a + s) / 2, 2)}, ${fmtAny((a - s) / 2, 2)}`, type: 'unstable node' }
}

/* ───────────────────────── i20-2 : cobweb laboratory ───────────────────────── */

export interface CobState {
  r: number
  x0: number
  N: number
  hide: boolean
}
export const I202_DEFAULT: CobState = { r: 3.2, x0: 0.2, N: 100, hide: false }
export const I202_PRESETS = [2.8, 3.1, 3.5, 3.83, 3.9]
export const I202_SKIP = 50

/** x_0 … x_N of the logistic map, clamped to [0, 1] against rounding. */
export function logisticSeq(r: number, x0: number, N: number): number[] {
  const xs = [x0]
  for (let n = 0; n < N; n++) xs.push(Math.min(1, Math.max(0, logistic(r, xs[n]))))
  return xs
}

/** Cobweb corner points for steps n = from … N − 1: (x_n, 0 | x_n) → (x_n, x_{n+1}) → (x_{n+1}, x_{n+1}) … (the first point is (x_from, 0) when `from` = 0). */
export function cobwebPts(xs: number[], from = 0): Pt[] {
  const N = xs.length - 1
  const pts: Pt[] = [[xs[from], from === 0 ? 0 : xs[from]]]
  for (let n = from; n < N; n++) {
    pts.push([xs[n], xs[n + 1]])
    pts.push([xs[n + 1], xs[n + 1]])
  }
  return pts
}

export interface CobInfo {
  xs: number[]
  /** First step shown (50 when the transient is hidden and N > 50, else 0). */
  from: number
  hideIgnored: boolean
  xStar: number
  muFixed: number
  fixedLabel: 'stable' | 'unstable' | 'borderline'
  twoCycle: [number, number] | null
  muTwo: number | null
  twoLabel: 'stable' | 'unstable' | 'borderline' | null
  last8: { n: number; x: number }[]
  onFixed: boolean
  note: string | null
}

const label = (m: number): 'stable' | 'unstable' | 'borderline' => (Math.abs(Math.abs(m) - 1) <= 1e-9 ? 'borderline' : Math.abs(m) < 1 ? 'stable' : 'unstable')

export function cobInfo(s: CobState): CobInfo {
  const xs = logisticSeq(s.r, s.x0, s.N)
  const hideIgnored = s.hide && s.N <= I202_SKIP
  const from = s.hide && !hideIgnored ? I202_SKIP : 0
  const xStar = fixedPt(s.r)
  const muFixed = 2 - s.r
  const cyc = s.r > 3 + 1e-12 ? twoCycle(s.r) : null
  const muTwo = cyc ? -s.r * s.r + 2 * s.r + 4 : null
  const N = s.N
  const last8 = Array.from({ length: Math.min(8, N + 1) }, (_, i) => ({ n: N - Math.min(8, N + 1) + 1 + i, x: xs[N - Math.min(8, N + 1) + 1 + i] }))
  const onFixed = s.x0.toFixed(4) === xStar.toFixed(4)
  let note: string | null = null
  if (Math.abs(s.r - 4) <= 1e-9) note = 'x stays in [0, 1]; exact solution x_n = sin²(2ⁿ φ0)'
  return {
    xs,
    from,
    hideIgnored,
    xStar,
    muFixed,
    fixedLabel: label(muFixed),
    twoCycle: cyc,
    muTwo,
    twoLabel: muTwo === null ? null : label(muTwo),
    last8,
    onFixed,
    note,
  }
}
