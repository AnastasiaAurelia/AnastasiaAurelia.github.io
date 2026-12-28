/**
 * UC05 chapter 1 — pure mathematics for f1-1, i1-1, i1-2, f1-2 and f1-3
 * (y' = ky, harvesting x' = kx − a, blow-up of y' = y², the lost solution y = 1).
 */

export type Pt = [number, number]

/* ───────────────────────── f1-1 ───────────────────────── */

export const F11_C = [-2, -1, 0, 1, 2] as const
export const F11_K = [0.5, -0.5] as const
export const F11_T: [number, number] = [-2, 4]
export const F11_Y: [number, number] = [-6, 6]

/** y(t) = C e^(kt). */
export const expSolution = (C: number, k: number, t: number): number => C * Math.exp(k * t)

/* ───────────────────────── i1-1 ───────────────────────── */

export const I11_DEFAULT = { k: 0.4, y0: 2 }
export const I11_T_END = 10
export const I11_CLIP = 1e6
export const I11_H = 0.001

export interface ExpAnalysis {
  /** 'flat': k = 0; 'zero': y0 = 0; otherwise 'growth' (k > 0) or 'decay' (k < 0). */
  kind: 'flat' | 'zero' | 'growth' | 'decay'
  /** ln 2 / |k|: doubling time (growth) or half-life (decay); null for k = 0 or y0 = 0. */
  T: number | null
  /** The marker (T, 2 y0) or (T_half, y0/2); null when T is undefined or lies beyond t = 10. */
  marker: Pt | null
  /** Height of the dashed horizontal guide (2 y0 or y0/2); null as for the marker. */
  guideY: number | null
  /** True when the marker exists mathematically but T > 10. */
  beyondWindow: boolean
  /** y(5). */
  y5: number
  /** Vertical axis range with 5 percent padding, limited to ±1e6. */
  yRange: [number, number]
  /** True if |y| exceeds 1e6 somewhere on [0, 10]. */
  clipped: boolean
}

export function analyzeExp(k: number, y0: number): ExpAnalysis {
  const yEnd = y0 * Math.exp(k * I11_T_END)
  const lo = Math.min(0, y0, yEnd)
  const hi = Math.max(0, y0, yEnd)
  const clipped = Math.abs(yEnd) > I11_CLIP || Math.abs(y0) > I11_CLIP
  let a = Math.max(lo, -I11_CLIP)
  let b = Math.min(hi, I11_CLIP)
  if (b - a < 1e-9) {
    a = -1
    b = 1
  }
  const pad = 0.05 * (b - a)
  const yRange: [number, number] = [a - pad, b + pad]
  const y5 = y0 * Math.exp(5 * k)
  const kind: ExpAnalysis['kind'] = k === 0 ? 'flat' : y0 === 0 ? 'zero' : k > 0 ? 'growth' : 'decay'
  if (kind === 'flat' || kind === 'zero') return { kind, T: null, marker: null, guideY: null, beyondWindow: false, y5, yRange, clipped }
  const T = Math.LN2 / Math.abs(k)
  const guideY = k > 0 ? 2 * y0 : y0 / 2
  const beyondWindow = T > I11_T_END
  return { kind, T, marker: beyondWindow ? null : [T, guideY], guideY, beyondWindow, y5, yRange, clipped }
}

export interface Residual {
  /** (t, r(t)) with r = (y(t+h) − y(t−h)) / (2h) − k y(t) on [0.01, 9.99]. */
  pts: Pt[]
  maxAbs: number
  /** Half-height of the strip: 1e-6 · max(1, max |y|). */
  scale: number
}

/** Residual of y' = ky for y = y0 e^(kt), with a central difference of step 0.001. */
export function residualStrip(k: number, y0: number, n = 200): Residual {
  const y = (t: number) => y0 * Math.exp(k * t)
  const a = 0.01
  const b = I11_T_END - 0.01
  const pts: Pt[] = []
  let maxAbs = 0
  let ymax = 0
  for (let i = 0; i <= n; i++) {
    const t = a + ((b - a) * i) / n
    const r = (y(t + I11_H) - y(t - I11_H)) / (2 * I11_H) - k * y(t)
    pts.push([t, r])
    maxAbs = Math.max(maxAbs, Math.abs(r))
    ymax = Math.max(ymax, Math.abs(y(t)))
  }
  return { pts, maxAbs, scale: 1e-6 * Math.max(1, ymax) }
}

/* ───────────────────────── i1-2 ───────────────────────── */

export const I12_DEFAULT = { x0: 100, k: 0.5, a: 100 }
export const I12_T_END = 8
export const I12_X_MAX = 600
export const I12_FACTORS = [0.25, 0.5, 0.75, 1.25, 1.5] as const

export type HarvestStatus = 'extinction' | 'extinct-now' | 'equilibrium' | 'growth' | 'no-harvest'

export interface HarvestAnalysis {
  /** a/k. */
  eq: number
  status: HarvestStatus
  /** Extinction time (1/k) ln(a/(a − k x0)) when x0 < a/k and a > 0; otherwise null. */
  te: number | null
}

/** x(t) = a/k + (x0 − a/k) e^(kt). */
export const harvestX = (x0: number, k: number, a: number, t: number): number => a / k + (x0 - a / k) * Math.exp(k * t)

export function analyzeHarvest(x0: number, k: number, a: number): HarvestAnalysis {
  const eq = a / k
  if (a === 0) return { eq, status: 'no-harvest', te: null }
  if (Math.abs(x0 - eq) < 1e-9) return { eq, status: 'equilibrium', te: null }
  if (x0 < eq) {
    const te = x0 <= 0 ? 0 : (1 / k) * Math.log(a / (a - k * x0))
    return { eq, status: x0 <= 0 ? 'extinct-now' : 'extinction', te }
  }
  return { eq, status: 'growth', te: null }
}

/** The curve of x(t) on [0, 8] (stopping at extinction, or once it passes ten times the plotted maximum). */
export function harvestCurve(x0: number, k: number, a: number, n = 240): Pt[] {
  const info = analyzeHarvest(x0, k, a)
  const end = info.te !== null && info.te < I12_T_END ? info.te : I12_T_END
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const t = (end * i) / n
    const x = harvestX(x0, k, a, t)
    if (!Number.isFinite(x) || x > 10 * I12_X_MAX) {
      break
    }
    pts.push([t, Math.max(0, x)])
  }
  return pts
}

/* ───────────────────────── f1-2 ───────────────────────── */

export const F12_Y0 = [0.5, 1, 2] as const
export const F12_NEG = -1

/** y = y0 / (1 − y0 x), the solution of y' = y² with y(0) = y0. */
export const blowUpSolution = (y0: number, x: number): number => y0 / (1 - y0 * x)

/** Blow-up abscissa 1/y0 (y0 > 0). */
export const blowUpTime = (y0: number): number => 1 / y0

/* ───────────────────────── f1-3 ───────────────────────── */

export const F13_C = [1, 2, 4] as const
export const F13_NEG_C = -1

/** y = 1 − 1/(x² + C). */
export const lostFamily = (C: number, x: number): number => 1 - 1 / (x * x + C)
