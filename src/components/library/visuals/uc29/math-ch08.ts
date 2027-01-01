/** Pure maths for UC29 chapter 8 (state, memory, inductors and LC circuits). */

/* ───────────── f8-1 : zero-state / zero-input split ───────────── */

export const F81 = { tau: 10, VI: 6, v0: 2 }
export const f81Full = (t: number): number => F81.VI + (F81.v0 - F81.VI) * Math.exp(-t / F81.tau)
export const f81Zsr = (t: number): number => F81.VI * (1 - Math.exp(-t / F81.tau))
export const f81Zir = (t: number): number => F81.v0 * Math.exp(-t / F81.tau)

/* ───────────── i8-1 : leaky one-bit memory ───────────── */

export const RON_OHM = 10_000
export const WRITE_NS = 50

export interface Mem {
  C_pF: number
  RIN_G: number
  VOH: number
  refresh: boolean
  Tref: number // ms
}
export const MEM_DEFAULT: Mem = { C_pF: 1, RIN_G: 2, VOH: 3.5, refresh: false, Tref: 0.5 }

/** Storage time constant R_IN·C in ms (GΩ·pF = 10⁹·10⁻¹² s = 10⁻³ s = 1 ms). */
export const memTau = (m: Mem): number => m.RIN_G * m.C_pF
/** Retention time T = τ ln(5/V_OH) in ms. */
export const memRetention = (m: Mem): number => memTau(m) * Math.log(5 / m.VOH)
/** Write time to reach V_OH from 0: R_ON C ln(5/(5 − V_OH)) in ns (Ω·pF = 10⁻¹² s → ×10⁻³ ns... 10 kΩ × 1 pF = 10 ns). */
export const memWriteNs = (m: Mem): number => ((RON_OHM * m.C_pF) / 1000) * Math.log(5 / (5 - m.VOH))
/** Voltage after the 50 ns write pulse from 0: 5(1 − e^{−50 ns/(R_ON C)}). */
export const memStart = (m: Mem): number => 5 * (1 - Math.exp(-WRITE_NS / ((RON_OHM * m.C_pF) / 1000)))
/** Lowest node voltage between refreshes: 5 e^{−T_ref/τ}. */
export const memMinNode = (m: Mem): number => 5 * Math.exp(-m.Tref / memTau(m))

export interface MemSim {
  /** Polyline with NaN separators between pieces (vertical jumps are real points). */
  pts: [number, number][]
  /** Refresh instants that actually fired. */
  refreshes: number[]
  /** First time the node is below V_OH (null if the bit survives the whole window). */
  lostAt: number | null
  /** The 50 ns write pulse does not even reach V_OH (large C): the 1 is never stored as a valid level. */
  writeShort: boolean
}

/** Simulates the node voltage over [0, tEnd] ms, refreshing at n·T_ref (n ≥ 1) while the bit is still valid. */
export function memSim(m: Mem, tEnd = 6, perSeg = 40): MemSim {
  const tau = memTau(m)
  const pts: [number, number][] = [[0, 0], [0, memStart(m)]]
  const refreshes: number[] = []
  let tk = 0
  let vs = memStart(m)
  let lostAt: number | null = null
  if (vs < m.VOH) {
    for (let k = 1; k <= perSeg * 4; k++) {
      const t = (tEnd * k) / (perSeg * 4)
      pts.push([t, vs * Math.exp(-t / tau)])
    }
    return { pts, refreshes, lostAt: 0, writeShort: true }
  }
  const decay = (from: number, to: number) => {
    for (let k = 1; k <= perSeg; k++) {
      const t = from + ((to - from) * k) / perSeg
      pts.push([t, vs * Math.exp(-(t - tk) / tau)])
    }
  }
  if (m.refresh) {
    for (let n = 1; n * m.Tref <= tEnd + 1e-12; n++) {
      const tn = n * m.Tref
      const vMinus = vs * Math.exp(-(tn - tk) / tau)
      if (vMinus < m.VOH) {
        lostAt = tk + tau * Math.log(vs / m.VOH)
        break
      }
      decay(Math.max(tk, pts[pts.length - 1][0]), tn)
      pts.push([tn, 5])
      refreshes.push(tn)
      tk = tn
      vs = 5
    }
  }
  if (lostAt === null) {
    const tl = tk + tau * Math.log(vs / m.VOH)
    if (tl <= tEnd) lostAt = tl
  }
  decay(pts[pts.length - 1][0], tEnd)
  return { pts, refreshes, lostAt, writeShort: false }
}

/* ───────────── f8-3 / i8-2 : undamped LC step response ───────────── */

export interface Lc {
  L_mH: number
  C_uF: number
  VI: number
  v0: number
  i0_mA: number
}
export const LC_DEFAULT: Lc = { L_mH: 10, C_uF: 1, VI: 5, v0: 0, i0_mA: 0 }

export interface LcInfo {
  w0: number
  f0: number
  T0_us: number
  Z0: number
  /** Peak capacitor voltage and peak current (mA). */
  vPeak: number
  iPeakMa: number
  /** Deviation energy in μJ. */
  dev_uJ: number
  equilibrium: boolean
}

export function lcInfo(p: Lc): LcInfo {
  const L = p.L_mH * 1e-3
  const C = p.C_uF * 1e-6
  const w0 = 1 / Math.sqrt(L * C)
  const i0 = p.i0_mA * 1e-3
  const dv = p.v0 - p.VI
  const vAmp = Math.hypot(dv, i0 / (C * w0))
  const iAmp = Math.hypot(i0, C * w0 * dv)
  return {
    w0,
    f0: w0 / (2 * Math.PI),
    T0_us: ((2 * Math.PI) / w0) * 1e6,
    Z0: Math.sqrt(L / C),
    vPeak: p.VI + vAmp,
    iPeakMa: iAmp * 1000,
    dev_uJ: (0.5 * C * dv * dv + 0.5 * L * i0 * i0) * 1e6,
    equilibrium: Math.abs(dv) < 1e-12 && Math.abs(i0) < 1e-12,
  }
}

/** v(t) (V) and i(t) (mA) at time t (seconds). */
export function lcAt(p: Lc, t: number): { v: number; iMa: number; EC: number; EL: number; dev: number } {
  const L = p.L_mH * 1e-3
  const C = p.C_uF * 1e-6
  const w0 = 1 / Math.sqrt(L * C)
  const i0 = p.i0_mA * 1e-3
  const dv = p.v0 - p.VI
  const c = Math.cos(w0 * t)
  const s = Math.sin(w0 * t)
  const v = p.VI + dv * c + (i0 / (C * w0)) * s
  const i = i0 * c - C * w0 * dv * s
  // energies in μJ
  const EC = 0.5 * C * v * v * 1e6
  const EL = 0.5 * L * i * i * 1e6
  const dev = (0.5 * C * (v - p.VI) ** 2 + 0.5 * L * i * i) * 1e6
  return { v, iMa: i * 1000, EC, EL, dev }
}

/** f8-3: ω₀ t in radians; v = 5(1 − cos), i = 50 sin (mA). */
export const f83V = (x: number): number => 5 * (1 - Math.cos(x))
export const f83I = (x: number): number => 50 * Math.sin(x)
/** Time in μs for ω₀ t = x with ω₀ = 10⁴ rad/s. */
export const f83Us = (x: number): number => x * 100

/** Scientific text with n significant figures, mantissa e exponent (1.000e4). */
export function sci(v: number, n = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return `${(0).toFixed(n - 1)}e0`
  const [m, e] = v.toExponential(n - 1).split('e')
  return `${m.replace('-', '−')}e${Number(e)}`
}
