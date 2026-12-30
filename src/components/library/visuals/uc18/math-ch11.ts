/** UC18 chapter 11 — inflation and the Phillips curve: pure maths for f11-1 … f11-4 (parity in __tests__/uc18-ch11-math.test.ts). */

type Pt = [number, number]

/* ───────── shared: filled bands between a polyline and a baseline ───────── */

/**
 * Splits the area between the polyline `pts` and the horizontal line y = `base` into closed polygons lying above and
 * below the baseline (the polyline is cut where it crosses the baseline). Used for the signed shading in i11-2, f12-4, i12-1.
 */
export function signedBands(pts: Pt[], base = 0): { above: Pt[][]; below: Pt[][] } {
  const above: Pt[][] = []
  const below: Pt[][] = []
  let run: Pt[] = []
  let side = 0
  const flush = () => {
    if (run.length >= 2 && side !== 0) (side > 0 ? above : below).push([[run[0][0], base], ...run, [run[run.length - 1][0], base]])
    run = []
    side = 0
  }
  const add = (a: Pt, b: Pt, s: number) => {
    if (s !== 0 && side !== 0 && s !== side) flush()
    if (run.length === 0) run.push(a)
    run.push(b)
    if (s !== 0) side = s
  }
  for (let i = 0; i + 1 < pts.length; i++) {
    const p = pts[i]
    const q = pts[i + 1]
    const dp = p[1] - base
    const dq = q[1] - base
    if (dp * dq < 0) {
      const x = p[0] + ((q[0] - p[0]) * dp) / (dp - dq)
      add(p, [x, base], Math.sign(dp))
      flush()
      add([x, base], q, Math.sign(dq))
    } else add(p, q, Math.sign(dp) || Math.sign(dq))
  }
  flush()
  return { above, below }
}

/* ───────── f11-1: exact AS relation against the linear Phillips curve ───────── */

/** X(u) = (1 + m)(1 + z − α u) − 1 (fractions). */
export const exactX = (u: number, m: number, z: number, alpha: number): number => (1 + m) * (1 + z - alpha * u) - 1
/** Exact surprise S(u) = (1 + π^e) X(u). */
export const exactSurprise = (u: number, pe: number, m: number, z: number, alpha: number): number => (1 + pe) * exactX(u, m, z, alpha)
/** Linear surprise L(u) = m + z − α u. */
export const linearSurprise = (u: number, m: number, z: number, alpha: number): number => m + z - alpha * u
/** Unemployment at which the exact surprise is zero, (1 + z − 1/(1 + m))/α. */
export const exactZero = (m: number, z: number, alpha: number): number => (1 + z - 1 / (1 + m)) / alpha
/** Unemployment at which the linear surprise is zero, (m + z)/α. */
export const linearZero = (m: number, z: number, alpha: number): number => (m + z) / alpha

export const PANEL_A = { m: 0.01, z: 0.015, alpha: 0.5 } as const
export const PANEL_B = { m: 0.25, z: 0.15, alpha: 8 } as const

/* ───────── f11-2, f11-4 ───────── */

/** Gap-form Phillips curve π = π^e − α (u − u_n) (all in percent). */
export const phillips = (pe: number, alpha: number, un: number, u: number): number => pe - alpha * (u - un)

/* ───────── i11-1: holding unemployment below the natural rate ───────── */

export interface HoldInput {
  theta: number
  alpha: number
  /** Natural rate (percent). */
  un: number
  /** Held unemployment rate (percent). */
  ubar: number
  /** Years the rate is held. */
  H: number
  /** Initial inflation (percent). */
  pi0: number
}
export const BASE_HOLD: HoldInput = { theta: 1, alpha: 0.5, un: 5, ubar: 3, H: 10, pi0: 0 }

/** Yearly push c = α (u_n − ū), in percentage points. */
export const pushOf = (i: HoldInput): number => i.alpha * (i.un - i.ubar)

/** Years 0..years of π_t = θ π_{t−1} − α (u_t − u_n) with u_t = ū for 1 ≤ t ≤ H and u_n otherwise (u_0 = u_n). */
export function holdPath(i: HoldInput, years = 20): { u: number[]; pi: number[] } {
  const u = [i.un]
  const pi = [i.pi0]
  for (let t = 1; t <= years; t++) {
    u.push(t <= i.H ? i.ubar : i.un)
    pi.push(i.theta * pi[t - 1] - i.alpha * (u[t] - i.un))
  }
  return { u, pi }
}

/** Closed form during the hold (Theorem 11.3), valid for 0 ≤ t ≤ H. */
export function holdClosedForm(i: HoldInput, t: number): number {
  const c = pushOf(i)
  return i.theta >= 1 ? i.pi0 + c * t : i.theta ** t * i.pi0 + (c * (1 - i.theta ** t)) / (1 - i.theta)
}

/** Limit c/(1 − θ) if ū were held for ever; null when θ ≥ 1 (no finite limit). */
export const holdLimit = (i: HoldInput): number | null => (i.theta < 1 ? pushOf(i) / (1 - i.theta) : null)
/** Long-run Phillips slope −α/(1 − θ); null (vertical) when θ ≥ 1. */
export const longRunSlope = (i: HoldInput): number | null => (i.theta < 1 ? -i.alpha / (1 - i.theta) : null)

/* ───────── f11-3: the same cycle under two expectation rules (synthetic data) ───────── */

export const CYCLE_YEARS = 24
export const cycleU = (t: number): number => 0.05 + 0.02 * Math.sin((2 * Math.PI * t) / 8)

export function cycleSeries() {
  const t = Array.from({ length: CYCLE_YEARS }, (_, k) => k)
  const u = t.map(cycleU)
  const piA = u.map((x) => 0.025 - 0.5 * x)
  const piB: number[] = []
  let prev = 0.02
  for (const x of u) {
    prev = prev - 0.5 * (x - 0.05)
    piB.push(prev)
  }
  const dPi = u.map((x) => -0.5 * (x - 0.05))
  return { u, piA, piB, dPi }
}

/** Pearson correlation of two equal-length series. */
export function correlation(x: number[], y: number[]): number {
  const n = x.length
  const mx = x.reduce((a, b) => a + b, 0) / n
  const my = y.reduce((a, b) => a + b, 0) / n
  let sxy = 0
  let sxx = 0
  let syy = 0
  for (let k = 0; k < n; k++) {
    sxy += (x[k] - mx) * (y[k] - my)
    sxx += (x[k] - mx) ** 2
    syy += (y[k] - my) ** 2
  }
  return sxy / Math.sqrt(sxx * syy)
}

/* ───────── i11-2: Inflatia's disinflation laboratory ───────── */

export interface DisInput {
  /** Announced money growth (percent). */
  gAnn: number
  /** Credibility c ∈ [0, 1]. */
  c: number
  /** Actual money growth (percent). */
  gAct: number
  alpha: number
  beta: number
}
export const BASE_DIS: DisInput = { gAnn: 0, c: 0, gAct: 0, alpha: 1, beta: 0.25 }
export const PI_START = 10
export const U_NATURAL = 7
export const DIS_YEARS = 30

export interface DisResult {
  /** Inflation years 0..30 (percent). */
  pi: number[]
  /** Unemployment years 0..30 (percent). */
  u: number[]
  /** Year-1 expected inflation. */
  piE1: number
  /** Σ_{t=1}^{30} (u_t − u_n), point-years. */
  cost: number
  /** Theorem 11.5 prediction (π^e_1 − π_30)/α. */
  predicted: number
  /** Long-run cost (π^e_1 − g_act)/α. */
  longRun: number
  /** True when some u_t leaves [0, 30]. */
  outOfRange: boolean
  /** True when |π_30 − g_act| > 0.5. */
  notReached: boolean
}

export function disinflation(i: DisInput): DisResult {
  const piE1 = i.c * i.gAnn + (1 - i.c) * PI_START
  const pi = [PI_START]
  const u = [U_NATURAL]
  for (let t = 1; t <= DIS_YEARS; t++) {
    const pe = t === 1 ? piE1 : pi[t - 1]
    const p = (pe - i.alpha * (u[t - 1] - U_NATURAL) + i.alpha * i.beta * i.gAct) / (1 + i.alpha * i.beta)
    pi.push(p)
    u.push(u[t - 1] - i.beta * (i.gAct - p))
  }
  let cost = 0
  for (let t = 1; t <= DIS_YEARS; t++) cost += u[t] - U_NATURAL
  return {
    pi,
    u,
    piE1,
    cost,
    predicted: (piE1 - pi[DIS_YEARS]) / i.alpha,
    longRun: (piE1 - i.gAct) / i.alpha,
    outOfRange: u.some((x) => x < 0 || x > 30),
    notReached: Math.abs(pi[DIS_YEARS] - i.gAct) > 0.5,
  }
}

/** The four scenario presets of i11-2: (g_ann, c, g_act). */
export const SCENARIOS: { name: string; gAnn: number; c: number; gAct: number }[] = [
  { name: 'Unannounced stop', gAnn: 0, c: 0, gAct: 0 },
  { name: 'Announced, not believed', gAnn: 0, c: 0, gAct: 0 },
  { name: 'Announced and believed', gAnn: 0, c: 1, gAct: 0 },
  { name: 'Believed, then reneged', gAnn: 0, c: 1, gAct: 10 },
]

/* ───────── f11-4: zero floor on inflation ───────── */

/** π = max(0, π_{t−1} − α (u − u_n)) in percent. */
export const flooredPhillips = (prev: number, alpha: number, un: number, u: number): number => Math.max(0, prev - alpha * (u - un))
