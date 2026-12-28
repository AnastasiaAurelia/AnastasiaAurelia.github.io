/**
 * UC04 chapter 7 — pure mathematics for f7-1 … f7-4, i7-1 and i7-2 (differentials and the chain rule).
 * Everything here is plain numbers so it can be unit-tested against the chapter's Python verification.
 */

/* ───────── f7-1: f = x²y at (3, 2), step (0.1k, −0.2k) ───────── */

export const f71 = (x: number, y: number) => x * x * y
export const F71_BASE = { x: 3, y: 2, f: 18, fx: 12, fy: 9, dx: 0.1, dy: -0.2 } as const
export const F71_K_MAX = 2
/** The four table values marked on the exact curve. */
export const F71_TABLE_K = [0.01, 0.1, 0.5, 1] as const
/** Exact change Δf(k) = f(3 + 0.1k, 2 − 0.2k) − 18, written in closed form: −0.6k − 0.1k² − 0.002k³. */
export const f71Exact = (k: number) => -0.6 * k - 0.1 * k * k - 0.002 * k * k * k
/** Differential estimate df = f_x Δx + f_y Δy = −0.6k. */
export const f71Diff = (k: number) => F71_BASE.fx * F71_BASE.dx * k + F71_BASE.fy * F71_BASE.dy * k
/** Error Δf − df = −0.1k² − 0.002k³. */
export const f71Err = (k: number) => f71Exact(k) - f71Diff(k)
/** Δf computed directly from the function (used to check the closed form). */
export const f71Direct = (k: number) => f71(F71_BASE.x + F71_BASE.dx * k, F71_BASE.y + F71_BASE.dy * k) - F71_BASE.f

/* ───────── plate temperature T = 90 e^{−(x²+y²)/4} (f7-2, i7-1) ───────── */

export const plateT = (x: number, y: number) => 90 * Math.exp(-(x * x + y * y) / 4)
export const plateTx = (x: number, y: number) => (-x / 2) * plateT(x, y)
export const plateTy = (x: number, y: number) => (-y / 2) * plateT(x, y)
export const PLATE_LEVELS = [80, 60, 40, 20, 10, 5]
/** Radius of the level circle T = c: 2√ln(90/c). */
export const plateRadius = (c: number) => 2 * Math.sqrt(Math.log(90 / c))
/** Bug path x = t, y = t². */
export const bugPath = (t: number): [number, number] => [t, t * t]
/** dT/dt along the path: T_x·1 + T_y·2t. */
export const bugRate = (t: number) => {
  const [x, y] = bugPath(t)
  return plateTx(x, y) + plateTy(x, y) * 2 * t
}
/** Marked times of f7-2 with their values. */
export const F72_TIMES = [0, 1, 2] as const

export const I71_MIN = 0.001
export const I71_MAX = 1
export const I71_DEFAULT = 0.5
export const I71_PRESETS = [1, 0.5, 0.1, 0.01, 0.001] as const

export interface BugStep {
  dt: number
  dx: number
  dy: number
  dxRate: number
  dyRate: number
  T0: number
  T1: number
  /** True average rate ΔT/Δt. */
  quotient: number
  /** Tangent approximation divided by Δt: T_x Δx/Δt + T_y Δy/Δt. */
  S: number
  /** Chain-rule value dT/dt at t = 1. */
  chain: number
}

/** The base time is fixed at t₀ = 1 (point (1, 1)). */
export function bugStep(dt: number): BugStep {
  const [x0, y0] = bugPath(1)
  const [x1, y1] = bugPath(1 + dt)
  const dx = x1 - x0
  const dy = y1 - y0
  const T0 = plateT(x0, y0)
  const T1 = plateT(x1, y1)
  return {
    dt,
    dx,
    dy,
    dxRate: dx / dt,
    dyRate: dy / dt,
    T0,
    T1,
    quotient: (T1 - T0) / dt,
    S: (plateTx(x0, y0) * dx + plateTy(x0, y0) * dy) / dt,
    chain: bugRate(1),
  }
}

/** A typed Δt is valid only inside [0.001, 1]. */
export const i71Valid = (v: number) => Number.isFinite(v) && v >= I71_MIN - 1e-12 && v <= I71_MAX + 1e-12

/* ───────── i7-2: w = x²y − y², x = u² − v, y = uv ───────── */

export const I72_LIMIT = 3
export const I72_DEFAULT = { u: 2, v: 1 } as const
export const I72_H = 0.001
export const wOf = (x: number, y: number) => x * x * y - y * y
export const wUV = (u: number, v: number) => wOf(u * u - v, u * v)

export interface Routes {
  u: number
  v: number
  x: number
  y: number
  w: number
  wx: number
  wy: number
  xu: number
  xv: number
  yu: number
  yv: number
  Au: number
  Bu: number
  wu: number
  Av: number
  Bv: number
  wv: number
  /** Central-difference estimates (h = 0.001) of ∂w/∂u and ∂w/∂v. */
  cdU: number
  cdV: number
}

export function routes(u: number, v: number): Routes {
  const x = u * u - v
  const y = u * v
  const wx = 2 * x * y
  const wy = x * x - 2 * y
  const xu = 2 * u
  const xv = -1
  const yu = v
  const yv = u
  const Au = wx * xu
  const Bu = wy * yu
  const Av = wx * xv
  const Bv = wy * yv
  return {
    u,
    v,
    x,
    y,
    w: wOf(x, y),
    wx,
    wy,
    xu,
    xv,
    yu,
    yv,
    Au,
    Bu,
    wu: Au + Bu,
    Av,
    Bv,
    wv: Av + Bv,
    cdU: (wUV(u + I72_H, v) - wUV(u - I72_H, v)) / (2 * I72_H),
    cdV: (wUV(u, v + I72_H) - wUV(u, v - I72_H)) / (2 * I72_H),
  }
}

/* ───────── f7-4: polar coordinates ───────── */

export const F74 = { r: 2, theta: Math.PI / 4 } as const
/** Velocities of the point (x, y) = (r cos θ, r sin θ) when r or θ increases at unit rate. */
export function polarVelocities(r: number, theta: number) {
  return {
    point: [r * Math.cos(theta), r * Math.sin(theta)] as [number, number],
    dr: [Math.cos(theta), Math.sin(theta)] as [number, number],
    dtheta: [-r * Math.sin(theta), r * Math.cos(theta)] as [number, number],
  }
}
/** Chain rule: f_r = f_x cos θ + f_y sin θ, f_θ = −r sin θ f_x + r cos θ f_y. */
export function polarPartials(fx: number, fy: number, r: number, theta: number) {
  return { fr: fx * Math.cos(theta) + fy * Math.sin(theta), ftheta: -r * Math.sin(theta) * fx + r * Math.cos(theta) * fy }
}
