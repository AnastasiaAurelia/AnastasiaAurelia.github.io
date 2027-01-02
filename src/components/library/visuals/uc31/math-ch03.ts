/** UC31 chapter 3 — pure maths: the diode equation, Q-point and models, rectifiers, ripple, Zener regulator, clamp/clip. */

export const VT = 0.026
export const IS_DEFAULT = 2e-14

export const diodeI = (v: number, is = IS_DEFAULT, vt = VT): number => is * (Math.exp(v / vt) - 1)
/** Voltage at which the diode carries current i: V_T ln(i / I_S + 1). */
export const diodeV = (i: number, is = IS_DEFAULT, vt = VT): number => vt * Math.log(i / is + 1)

/** Exact Q-point: root of I_S(exp(V/V_T) - 1) - (V_S - V)/R on [0, min(V_S, 1.2)] by bisection (tol 1e-12 V). */
export function solveQ(vs: number, r: number, is = IS_DEFAULT): { vd: number; id: number } {
  let lo = 0
  let hi = Math.min(vs, 1.2)
  const f = (v: number) => diodeI(v, is) - (vs - v) / r
  for (let k = 0; k < 200 && hi - lo > 1e-15; k++) {
    const mid = (lo + hi) / 2
    if (f(mid) < 0) lo = mid
    else hi = mid
  }
  const vd = (lo + hi) / 2
  return { vd, id: (vs - vd) / r }
}

export interface PwlParams {
  vgamma: number
  rf: number
}
/** Piecewise-linear model fitted through the true curve at 1 mA and 10 mA. */
export function pwlParams(is = IS_DEFAULT): PwlParams {
  const v1 = VT * Math.log(1e-3 / is)
  const v2 = VT * Math.log(1e-2 / is)
  const rf = (v2 - v1) / 9e-3
  return { vgamma: v1 - rf * 1e-3, rf }
}

export interface DiodeModels {
  exact: { vd: number; id: number }
  rd: number
  ideal: number
  constDrop: number
  pwl: number
  pwlParams: PwlParams
  /** false when the exact current is below 1 nA: percent errors are hidden */
  errorsMeaningful: boolean
  errIdeal: number | null
  errConst: number | null
  errPwl: number | null
}

export function diodeModels(vs: number, r: number, is = IS_DEFAULT): DiodeModels {
  const exact = solveQ(vs, r, is)
  const p = pwlParams(is)
  const ideal = vs > 0 ? vs / r : 0
  const constDrop = vs > 0.7 ? (vs - 0.7) / r : 0
  const pwl = vs > p.vgamma ? (vs - p.vgamma) / (r + p.rf) : 0
  const errorsMeaningful = exact.id >= 1e-9
  const err = (m: number) => (errorsMeaningful ? (100 * (m - exact.id)) / exact.id : null)
  return { exact, rd: exact.id > 0 ? VT / exact.id : Infinity, ideal, constDrop, pwl, pwlParams: p, errorsMeaningful, errIdeal: err(ideal), errConst: err(constDrop), errPwl: err(pwl) }
}

/** Exact-curve points of the figure 3.1 left panel stop where the current reaches `imax`. */
export const vAtCurrent = (i: number, is = IS_DEFAULT): number => VT * Math.log(i / is)
/** Voltage where the forward current enters a log axis whose floor is `iFloor`: V_T ln(iFloor/I_S + 1). */
export const vEnterLog = (iFloor: number, is = IS_DEFAULT): number => VT * Math.log(iFloor / is + 1)
/** Volts per decade of forward current: V_T ln 10. */
export const VOLTS_PER_DECADE = VT * Math.LN10

/* ─────────── small-signal ─────────── */

export const smallSignalExact = (idq: number, vdMv: number): number => idq * (Math.exp(vdMv / (VT * 1000)) - 1)
export const smallSignalLinear = (idq: number, vdMv: number): number => idq * (vdMv / (VT * 1000))

/* ─────────── rectifiers ─────────── */

export const MAINS_HZ = 60
export const WINDING_RMS = 24
export const VF = 0.7
export const windingPeak = (vrms: number): number => vrms * Math.SQRT2

export type RectTopology = 'half' | 'centre' | 'bridge'

/** Instantaneous rectified output with constant-drop diodes and no filter. */
export function rectOut(topology: RectTopology, t: number, vrms = WINDING_RMS, vf = VF, f = MAINS_HZ): number {
  const w = 2 * Math.PI * f
  const whole = windingPeak(vrms)
  if (topology === 'half') return Math.max(whole * Math.sin(w * t) - vf, 0)
  if (topology === 'centre') return Math.max((whole / 2) * Math.abs(Math.sin(w * t)) - vf, 0)
  return Math.max(whole * Math.abs(Math.sin(w * t)) - 2 * vf, 0)
}
export function rectDrive(topology: RectTopology, t: number, vrms = WINDING_RMS, f = MAINS_HZ): number {
  const a = topology === 'centre' ? windingPeak(vrms) / 2 : windingPeak(vrms)
  return a * Math.sin(2 * Math.PI * f * t)
}
/** Numerical average over one full mains cycle (fine midpoint rule). */
export function rectAverage(topology: RectTopology, vrms = WINDING_RMS, vf = VF, f = MAINS_HZ, n = 20000): number {
  let s = 0
  for (let k = 0; k < n; k++) s += rectOut(topology, ((k + 0.5) / n) / f, vrms, vf, f)
  return s / n
}
export function rectPeak(topology: RectTopology, vrms = WINDING_RMS, vf = VF): number {
  const whole = windingPeak(vrms)
  return topology === 'half' ? whole - vf : topology === 'centre' ? whole / 2 - vf : whole - 2 * vf
}

/* ─────────── capacitor-input supply ─────────── */

export interface SupplyParams {
  topology: RectTopology
  vrms: number
  c: number // farad
  rl: number // ohm
  vf: number
  f?: number
}
export interface SupplyResult {
  vs: number // amplitude of the rectified source (before the drops)
  nDrops: number
  vpk: number
  fr: number
  tr: number
  il: number
  rlc: number
  rlcPeriods: number
  vrFormula: number
  vdc: number | null
  /** decay duration from a peak to the next conduction (s), null if the solver failed or no output */
  decay: number | null
  vrExact: number | null
  formulaErrorPct: number | null
  conductionAngle: number | null
  conductionTime: number | null
  noOutput: boolean
  rlcShort: boolean
  solverFailed: boolean
}

export function supply(p: SupplyParams): SupplyResult {
  const f = p.f ?? MAINS_HZ
  const T = 1 / f
  const whole = windingPeak(p.vrms)
  const vs = p.topology === 'centre' ? whole / 2 : whole
  const nDrops = p.topology === 'bridge' ? 2 : 1
  const fr = p.topology === 'half' ? f : 2 * f
  const tr = 1 / fr
  const vpk = vs - nDrops * p.vf
  const rlc = p.rl * p.c
  const base = { vs, nDrops, vpk, fr, tr, rlc, rlcPeriods: rlc / tr }
  if (vpk <= 0) {
    return { ...base, il: 0, vrFormula: 0, vdc: null, decay: null, vrExact: null, formulaErrorPct: null, conductionAngle: null, conductionTime: null, noOutput: true, rlcShort: false, solverFailed: false }
  }
  const il = vpk / p.rl
  const vrFormula = (il * tr) / p.c
  const vdc = vrFormula > vpk ? null : vpk - vrFormula / 2
  const w = 2 * Math.PI * f
  const src = (t: number) => vs * Math.abs(Math.sin(w * t)) - nDrops * p.vf
  const g = (t: number) => vpk * Math.exp(-(t - T / 4) / rlc) - src(t)
  let lo = tr
  let hi = tr + T / 4
  let decay: number | null = null
  if (g(lo) > 0 && g(hi) < 0) {
    for (let k = 0; k < 200 && hi - lo > 1e-15; k++) {
      const mid = (lo + hi) / 2
      if (g(mid) > 0) lo = mid
      else hi = mid
    }
    decay = (lo + hi) / 2 - T / 4
  }
  const vrExact = decay === null ? null : vpk - vpk * Math.exp(-decay / rlc)
  const ratio = 1 - vrFormula / vs
  const conductionAngle = ratio >= -1 && ratio <= 1 ? Math.acos(ratio) : null
  return {
    ...base,
    il,
    vrFormula,
    vdc,
    decay,
    vrExact,
    formulaErrorPct: vrExact === null || vrExact === 0 ? null : (100 * (vrFormula - vrExact)) / vrExact,
    conductionAngle,
    conductionTime: conductionAngle === null ? null : conductionAngle / w,
    noOutput: false,
    rlcShort: rlc < tr,
    solverFailed: decay === null,
  }
}

/** Steady-state capacitor voltage at time t (peaks at T/4 + k T_r). Requires a successful solve. */
export function supplyWave(p: SupplyParams, r: SupplyResult, t: number): number {
  if (r.noOutput || r.decay === null) return 0
  const f = p.f ?? MAINS_HZ
  const T = 1 / f
  const s = (((t - T / 4) % r.tr) + r.tr) % r.tr
  if (s < r.decay) return r.vpk * Math.exp(-s / r.rlc)
  return r.vs * Math.abs(Math.sin(2 * Math.PI * f * t)) - r.nDrops * p.vf
}
export function supplySource(p: SupplyParams, r: SupplyResult, t: number): number {
  const f = p.f ?? MAINS_HZ
  return Math.max(r.vs * Math.abs(Math.sin(2 * Math.PI * f * t)) - r.nDrops * p.vf, 0)
}
/** Conduction intervals [start, end] (s) inside [0, tEnd]. */
export function conductionIntervals(p: SupplyParams, r: SupplyResult, tEnd: number): [number, number][] {
  if (r.noOutput || r.decay === null) return []
  const f = p.f ?? MAINS_HZ
  const T = 1 / f
  const out: [number, number][] = []
  for (let k = -1; k < 40; k++) {
    const peak = T / 4 + (k + 1) * r.tr
    const start = peak - (r.tr - r.decay)
    if (start > tEnd) break
    out.push([Math.max(start, 0), Math.min(peak, tEnd)])
  }
  return out.filter(([a, b]) => b > a)
}

/* ─────────── Zener regulator ─────────── */

export const ZENER = { vz: 5.1, rs: 120, izMin: 5e-3, izMax: 98e-3 } as const
export const zenerCurrent = (vi: number, il: number, vz = ZENER.vz, rs = ZENER.rs): number => (vi - vz) / rs - il
export const zenerRLmin = (vi: number, vz = ZENER.vz, rs = ZENER.rs): number => (rs * vz) / (vi - vz)
export function zenerOut(vi: number, rl: number, vz = ZENER.vz, rs = ZENER.rs): number {
  return rl >= zenerRLmin(vi, vz, rs) ? vz : (vi * rl) / (rs + rl)
}

/* ─────────── clamp and clip ─────────── */

export const clamperOut = (vin: number, vf = VF, peak = 5): number => vin - (peak - vf)
export function clipperOut(vin: number, rs = 1000, rl = 10000, vdc = 2, vf = VF): number {
  return Math.min((rl / (rs + rl)) * vin, vdc + vf)
}
/** Angle (degrees) at which the clipper starts to conduct for a sine of amplitude `peak`. */
export function clipStartDeg(peak = 5, rs = 1000, rl = 10000, vdc = 2, vf = VF): number {
  const vin = ((vdc + vf) * (rs + rl)) / rl
  return (Math.asin(vin / peak) * 180) / Math.PI
}
