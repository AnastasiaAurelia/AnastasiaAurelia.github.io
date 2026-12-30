/** UC18 chapter 10 — aggregate supply and demand: pure maths for f10-1 … i10-1 (parity in __tests__/uc18-ch10-math.test.ts). */

export const C1 = 0.6
export const D1 = 0.15
export const F1 = 0.5
export const F2 = 50
export const LABOR = 2000

export interface Econ {
  c0: number
  G: number
  T: number
  Ibar: number
  M: number
  m: number
  z: number
  d2: number
}
export const BASE10: Econ = { c0: 200, G: 400, T: 250, Ibar: 100, M: 800, m: 0.25, z: 0.04, d2: 25 }

export interface Derived {
  /** Autonomous spending A = c0 − c1 T + Ibar + G. */
  A: number
  /** D = (1 − c1 − d1) + d2 f1/f2. */
  D: number
  /** AD intercept a = A/D. */
  a: number
  /** AD coefficient b = (d2/f2) M/D. */
  b: number
  /** Natural rate u_n = (1 + m) z. */
  un: number
  /** u_n L. */
  k: number
  /** Natural output (1 − u_n) L. */
  Yn: number
  /** Output at the zero lower bound, A/(1 − c1 − d1) = 4A. */
  Yz: number
  /** L − a. */
  gap: number
  /** Convergence ratio k/(L − a) (null when L − a ≤ 0 or Y_n ≤ a). */
  r: number | null
  /** Medium-run price b/(Y_n − a), null when Y_n ≤ a. */
  Pstar: number | null
}

export function derive(p: Econ): Derived {
  const A = p.c0 - C1 * p.T + p.Ibar + p.G
  const D = 1 - C1 - D1 + (p.d2 * F1) / F2
  const a = A / D
  const b = ((p.d2 / F2) * p.M) / D
  const un = (1 + p.m) * p.z
  const k = un * LABOR
  const Yn = (1 - un) * LABOR
  const gap = LABOR - a
  const medium = Yn > a && gap > 0
  return { A, D, a, b, un, k, Yn, Yz: A / (1 - C1 - D1), gap, r: medium ? k / gap : null, Pstar: medium ? b / (Yn - a) : null }
}

/** AD: Y = a + b/P (unconstrained). */
export const adOutput = (d: Derived, P: number): number => d.a + d.b / P
/** AD curve as price at given output: P = b/(Y − a) (null when Y ≤ a). */
export const adPrice = (d: Derived, Y: number): number | null => (Y > d.a ? d.b / (Y - d.a) : null)
/** AS: P = k Pe/(L − Y) (null for Y ≥ L). */
export const asPrice = (k: number, Pe: number, Y: number): number | null => (Y < LABOR ? (k * Pe) / (LABOR - Y) : null)
/** Price level below which AD is vertical at Y_z (zero lower bound), M/(f1 Y_z); null when Y_z ≤ 0. */
export const zlbPrice = (p: Econ, d: Derived): number | null => (d.Yz > 0 ? p.M / (F1 * d.Yz) : null)
/** IS: i = (A − (1 − c1 − d1) Y)/d2. */
export const isRate10 = (p: Econ, d: Derived, Y: number): number => (d.A - (1 - C1 - D1) * Y) / p.d2
/** LM: i = (f1 Y − M/P)/f2. */
export const lmRate10 = (M: number, P: number, Y: number): number => (F1 * Y - M / P) / F2

export interface ShortRun {
  Pe: number
  P: number
  Y: number
  i: number
  C: number
  I: number
  S: number
  /** True when the zero lower bound binds (AD vertical). */
  bound: boolean
}
export type SolveResult = { ok: true; v: ShortRun } | { ok: false; reason: 'labor' | 'cap' | 'negative' }

function finish(p: Econ, Pe: number, P: number, Y: number, i: number, bound: boolean): SolveResult {
  if (!(Number.isFinite(P) && Number.isFinite(Y) && P > 0)) return { ok: false, reason: 'cap' }
  if (Y >= LABOR) return { ok: false, reason: 'cap' }
  if (Y < 0) return { ok: false, reason: 'negative' }
  const C = p.c0 + C1 * (Y - p.T)
  const I = p.Ibar + D1 * Y - p.d2 * i
  return { ok: true, v: { Pe, P, Y, i, C, I, S: Y - p.T - C, bound } }
}

/** Short-run equilibrium for expected price Pe (AS and AD cross; optional zero lower bound on i). */
export function shortRun(p: Econ, Pe: number, floor: boolean): SolveResult {
  const d = derive(p)
  if (d.gap <= 0) return { ok: false, reason: 'labor' }
  const P = (d.b + d.k * Pe) / d.gap
  const Y = d.a + d.b / P
  const i = lmRate10(p.M, P, Y)
  if (floor && i < 0 && d.Yz < LABOR) {
    if (d.Yz < 0) return { ok: false, reason: 'negative' }
    return finish(p, Pe, (d.k * Pe) / (LABOR - d.Yz), d.Yz, 0, true)
  }
  return finish(p, Pe, P, Y, i, false)
}

/** Expectation update Pe(t+1) = Pe(t) + λ (P(t) − Pe(t)). */
export const nextPe = (Pe: number, P: number, lambda: number): number => Pe + lambda * (P - Pe)

/** Pe path t = 0..steps (stops early when the short run is not defined). */
export function expectationPath(p: Econ, floor: boolean, lambda: number, steps: number, Pe0 = 1): number[] {
  const out = [Pe0]
  for (let t = 0; t < steps; t++) {
    const r = shortRun(p, out[t], floor)
    if (!r.ok) break
    out.push(nextPe(out[t], r.v.P, lambda))
  }
  return out
}

/** Steps taken by "Run to medium run": until |P − Pe| < tol or `max` steps (starting from the current Pe). Returns the new Pe values. */
export function runToMedium(p: Econ, floor: boolean, lambda: number, Pe: number, tol = 1e-4, max = 200): number[] {
  const out: number[] = []
  let cur = Pe
  for (let n = 0; n < max; n++) {
    const r = shortRun(p, cur, floor)
    if (!r.ok || Math.abs(r.v.P - cur) < tol) break
    cur = nextPe(cur, r.v.P, lambda)
    out.push(cur)
  }
  return out
}

/* ───────── static figures ───────── */

/** WS curve W/P = z/u (u as a fraction). */
export const wsReal = (z: number, u: number): number => z / u
/** PS real wage 1/(1 + m). */
export const psReal = (m: number): number => 1 / (1 + m)

/** The consumer-confidence shock of f10-3 (c0 200 → 170). */
export const CONF_SHOCK: Econ = { ...BASE10, c0: 170 }
/** The markup shock of f10-4. */
export const MARKUP_SHOCK: Econ = { ...BASE10, m: 0.375 }
/** The deep slump of f10-5 (c0 = 100). */
export const SLUMP: Econ = { ...BASE10, c0: 100 }
