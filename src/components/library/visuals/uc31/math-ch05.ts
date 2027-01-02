/** UC31 chapter 5 — pure maths: the hybrid-pi model, gain against beta, the low-frequency corners, load lines and the complete Bode response. Ω, F, Hz, mA, V (SI inside). */

export const VT5 = 0.026
export const IS5 = 1e-14

/** Laboratory No. 3 amplifier (Figure 1b). */
export const LAB = { vcc: 15, rb: (82e3 * 11e3) / (82e3 + 11e3), rc: 6800, re: 1000, ic: 1e-3, beta: 150, va: 100 }
export const par = (a: number, b: number): number => (a * b) / (a + b)

/* ─────────── complex helpers ─────────── */

export type Cx = [number, number]
export const cadd = (a: Cx, b: Cx): Cx => [a[0] + b[0], a[1] + b[1]]
export const csub = (a: Cx, b: Cx): Cx => [a[0] - b[0], a[1] - b[1]]
export const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
export const cdiv = (a: Cx, b: Cx): Cx => {
  const d = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]
}
export const cabs = (a: Cx): number => Math.hypot(a[0], a[1])
/** Parallel combination of two complex impedances. */
export const cpar = (a: Cx, b: Cx): Cx => cdiv(cmul(a, b), cadd(a, b))

/** Solve M x = rhs (complex, Gaussian elimination with partial pivoting). */
export function solveComplex(m: Cx[][], rhs: Cx[]): Cx[] {
  const n = rhs.length
  const a = m.map((row, i) => [...row.map((c) => [c[0], c[1]] as Cx), [rhs[i][0], rhs[i][1]] as Cx])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (cabs(a[r][c]) > cabs(a[p][c])) p = r
    ;[a[c], a[p]] = [a[p], a[c]]
    for (let r = c + 1; r < n; r++) {
      const f = cdiv(a[r][c], a[c][c])
      for (let k = c; k <= n; k++) a[r][k] = csub(a[r][k], cmul(f, a[c][k]))
    }
  }
  const x: Cx[] = Array.from({ length: n }, () => [0, 0] as Cx)
  for (let r = n - 1; r >= 0; r--) {
    let s = a[r][n]
    for (let k = r + 1; k < n; k++) s = csub(s, cmul(a[r][k], x[k]))
    x[r] = cdiv(s, a[r][r])
  }
  return x
}

/* ─────────── f5-1 ─────────── */

export const gmOf = (icA: number, vt = VT5): number => icA / vt
/** Collector current (mA) of the I_S = 1e-14 A exponential at v_BE. */
export const collectorMa = (vbe: number, is = IS5, vt = VT5): number => 1e3 * is * Math.exp(vbe / vt)
export const vbeQ = (icA: number, is = IS5, vt = VT5): number => vt * Math.log(icA / is)
/** Tangent line (mA) at the Q-point of current icA, for v_BE. */
export const tangentMa = (vbe: number, icA = 1e-3): number => 1e3 * icA + 1e3 * gmOf(icA) * (vbe - vbeQ(icA))

/* ─────────── f5-2 ─────────── */

/** Theorem 5.1: r_π + (β_o + 1) Z_E looking into the base. */
export const baseInput = (rpi: number, beta: number, ze: number): number => rpi + (beta + 1) * ze
/** Looking into the emitter: (r_π + R_s')/(β_o + 1). */
export const emitterInput = (rpi: number, beta: number, rsPrime: number): number => (rpi + rsPrime) / (beta + 1)

/* ─────────── f5-3 ─────────── */

/** |A_v| = [R_B/(R_s + R_B)] β R_C / (R_s∥R_B + r_π + (β + 1) Z_E), with r_π = β V_T/I_C (r_o neglected). */
export function gainMagnitude(beta: number, ze: number, rs: number, ic = LAB.ic): number {
  const rpi = (beta * VT5) / ic
  return ((LAB.rb / (rs + LAB.rb)) * beta * LAB.rc) / (par(rs, LAB.rb) + rpi + (beta + 1) * ze)
}

/* ─────────── f5-4 : exact low-frequency response ─────────── */

const LF = { rs: 5, c1: 1e-6, ce: 100e-6 }
const RPI = (LAB.beta * VT5) / LAB.ic

/** Exact A(f) of the bypassed stage (C_1 and C_E, r_o neglected). */
export function lowFreqExact(f: number, o = LF): Cx {
  const w = 2 * Math.PI * f
  const ze = cdiv([LAB.re, 0], [1, w * o.ce * LAB.re])
  const zb = cadd([RPI, 0], [(LAB.beta + 1) * ze[0], (LAB.beta + 1) * ze[1]])
  const zin = cpar([LAB.rb, 0], zb)
  const zc1: Cx = [0, -1 / (w * o.c1)]
  const div = cdiv(zin, cadd(cadd([o.rs, 0], zc1), zin))
  const front = cdiv([-LAB.beta * LAB.rc, 0], zb)
  return cmul(front, div)
}
export const dB = (x: number): number => 20 * Math.log10(x)
export const lowFreqDb = (f: number): number => dB(cabs(lowFreqExact(f)))

/** Mid-band gain of the bypassed stage with R_s = 5 Ω. */
export const MIDBAND = gainMagnitude(LAB.beta, 0, 5)
/** Input-corner f_1 = 1/(2π C_1 (R_s + R_B∥r_π)). */
export const F1 = 1 / (2 * Math.PI * LF.c1 * (LF.rs + par(LAB.rb, RPI)))
/** Bypass zero and pole. */
export const FZ = 1 / (2 * Math.PI * LF.ce * LAB.re)
export const rsPrime = par(LF.rs, LAB.rb)
export const FP = 1 / (2 * Math.PI * LF.ce * par(LAB.re, (RPI + rsPrime) / (LAB.beta + 1)))
/** Input-only curve: mid-band × |j f/f_1|/|1 + j f/f_1|, dB. */
export const inputOnlyDb = (f: number): number => dB(MIDBAND) + dB((f / F1) / Math.hypot(1, f / F1))
/** Bypass network only (C_1 shorted), magnitude dB. */
export function bypassOnlyDb(f: number): number {
  const w = 2 * Math.PI * f
  const ze = cdiv([LAB.re, 0], [1, w * LF.ce * LAB.re])
  const den = cadd([rsPrime + RPI, 0], [(LAB.beta + 1) * ze[0], (LAB.beta + 1) * ze[1]])
  const num: Cx = [(LAB.rb / (LF.rs + LAB.rb)) * LAB.beta * LAB.rc, 0]
  return dB(cabs(cdiv(num, den)))
}
/** Low-frequency shelf (degenerated gain). */
export const SHELF = gainMagnitude(LAB.beta, LAB.re, 5)

/** Frequency at which `fn` (dB) first reaches `target`, bisected in log f on [lo, hi] (fn rising with f). */
export function crossRising(fn: (f: number) => number, target: number, lo: number, hi: number): number {
  let a = Math.log10(lo)
  let b = Math.log10(hi)
  for (let k = 0; k < 80; k++) {
    const m = (a + b) / 2
    if (fn(10 ** m) < target) a = m
    else b = m
  }
  return 10 ** ((a + b) / 2)
}

/* ─────────── i5-1 : load lines ─────────── */

export const LL = { vcc: 15, rc: 6.8, re: 1.0, vsat: 0.2 }
export const R_DC = LL.rc + LL.re

export interface LoadLineInput {
  /** mA */
  icq: number
  /** kΩ */
  rl: number
  noLoad: boolean
  bypassed: boolean
}
export const LOADLINE_DEFAULT: LoadLineInput = { icq: 1, rl: 10, noLoad: true, bypassed: true }

export interface LoadLineResult {
  vceq: number
  rlPrime: number
  rac: number
  cutoff: number
  sat: number
  vmax: number
  collectorSwing: number
  limited: 'cutoff' | 'saturation' | 'equal'
  icqOpt: number
  /** V_CEQ ≤ 0.2 V: no linear swing */
  saturated: boolean
}

export function loadLine(i: LoadLineInput): LoadLineResult {
  const vceq = LL.vcc - i.icq * R_DC
  const rlPrime = i.noLoad ? LL.rc : (LL.rc * i.rl) / (LL.rc + i.rl)
  const rac = i.bypassed ? rlPrime : rlPrime + LL.re
  const cutoff = i.icq * rac
  const sat = vceq - LL.vsat
  const saturated = sat <= 0
  const vmax = saturated ? 0 : Math.min(cutoff, sat)
  const limited = Math.abs(cutoff - sat) < 0.01 ? 'equal' : cutoff < sat ? 'cutoff' : 'saturation'
  return {
    vceq,
    rlPrime,
    rac,
    cutoff,
    sat,
    vmax,
    collectorSwing: (vmax * rlPrime) / rac,
    limited,
    icqOpt: (LL.vcc - LL.vsat) / (R_DC + rac),
    saturated,
  }
}

/* ─────────── f5-5 ─────────── */

export const FT_LAB = 250e6
export const CMU_LAB = 2.5e-12
export const cPiOf = (gm: number, ft: number, cmu: number): number => gm / (2 * Math.PI * ft) - cmu
export const betaMag = (f: number, beta = LAB.beta, ft = FT_LAB): number => beta / Math.sqrt(1 + (f / (ft / beta)) ** 2)

/* ─────────── i5-2 : complete small-signal response ─────────── */

export interface AmpInput {
  rs: number
  c1: number
  ce: number
  re1: number
  cmu: number
  ft: number
  beta: number
}
/** Display units: Ω, F, F, Ω, F, Hz, –  */
export const AMP_DEFAULT: AmpInput = { rs: 5, c1: 1e-6, ce: 100e-6, re1: 0, cmu: 2.5e-12, ft: 250e6, beta: 150 }

export interface AmpModel {
  gm: number
  rpi: number
  cpi: number
  ro: number
  re1: number
  re2: number
}

export function ampModel(a: AmpInput): AmpModel {
  const gm = gmOf(LAB.ic)
  return { gm, rpi: a.beta / gm, cpi: cPiOf(gm, a.ft, a.cmu), ro: (LAB.va) / LAB.ic, re1: a.re1, re2: Math.max(0, LAB.re - a.re1) }
}

/** Complex gain v_c/v_s at frequency f, from the full nodal system (nodes a, b, e, m, c; r_o included). */
export function ampGain(a: AmpInput, mdl: AmpModel, f: number): Cx {
  const w = 2 * Math.PI * f
  const nodes = { a: 0, b: 1, e: 2, m: 3, c: 4 }
  // merge/ground rules for the emitter network
  const idx = (name: keyof typeof nodes): number => {
    if (name === 'm') {
      if (mdl.re1 === 0) return nodes.e
      if (mdl.re2 === 0) return -1
    }
    return nodes[name]
  }
  const Y: Cx[][] = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => [0, 0] as Cx))
  const stamp = (n1: number, n2: number, y: Cx) => {
    if (n1 >= 0) Y[n1][n1] = cadd(Y[n1][n1], y)
    if (n2 >= 0) Y[n2][n2] = cadd(Y[n2][n2], y)
    if (n1 >= 0 && n2 >= 0) {
      Y[n1][n2] = csub(Y[n1][n2], y)
      Y[n2][n1] = csub(Y[n2][n1], y)
    }
  }
  const A = nodes.a
  const B = nodes.b
  const E = nodes.e
  const C = nodes.c
  const M = idx('m')
  stamp(A, -1, [1 / a.rs, 0])
  stamp(A, B, [0, w * a.c1])
  stamp(B, -1, [1 / LAB.rb, 0])
  stamp(B, E, [1 / mdl.rpi, w * mdl.cpi])
  stamp(B, C, [0, w * a.cmu])
  stamp(C, E, [1 / mdl.ro, 0])
  stamp(C, -1, [1 / LAB.rc, 0])
  // controlled current g_m (v_b − v_e) leaves c and enters e
  Y[C][B] = cadd(Y[C][B], [mdl.gm, 0])
  Y[C][E] = csub(Y[C][E], [mdl.gm, 0])
  Y[E][B] = csub(Y[E][B], [mdl.gm, 0])
  Y[E][E] = cadd(Y[E][E], [mdl.gm, 0])
  if (mdl.re1 > 0) stamp(E, M, [1 / mdl.re1, 0])
  if (mdl.re2 > 0) stamp(M, -1, [1 / mdl.re2, w * a.ce])
  // node m is unused (merged with e, or grounded) when it aliases another index: keep the matrix non-singular
  for (const n of [nodes.m]) if (idx('m') !== n) Y[n][n] = [1, 0]
  const rhs: Cx[] = [[1 / a.rs, 0], [0, 0], [0, 0], [0, 0], [0, 0]]
  return solveComplex(Y, rhs)[C]
}

export const ampDb = (a: AmpInput, mdl: AmpModel, f: number): number => dB(cabs(ampGain(a, mdl, f)))

export interface Sweep {
  f: number[]
  mag: number[]
  peak: number
  peakIdx: number
}

export const SWEEP_LO = 0.1
export const SWEEP_HI = 1e9
export const PER_DECADE = 400

export function sweep(a: AmpInput, mdl: AmpModel): Sweep {
  const decades = Math.log10(SWEEP_HI / SWEEP_LO)
  const n = Math.round(decades * PER_DECADE)
  const f: number[] = []
  const mag: number[] = []
  let peak = 0
  let peakIdx = 0
  for (let k = 0; k <= n; k++) {
    const fk = SWEEP_LO * 10 ** (k / PER_DECADE)
    const m = cabs(ampGain(a, mdl, fk))
    f.push(fk)
    mag.push(m)
    if (m > peak) {
      peak = m
      peakIdx = k
    }
  }
  return { f, mag, peak, peakIdx }
}

export interface Edges {
  /** null when beyond the sweep (below 0.1 Hz / above 1 GHz) */
  fl: number | null
  fh: number | null
  flBeyond: boolean
  fhBeyond: boolean
}

/** Exact −3 dB frequencies: bisect in log f for |A| = peak/√2 on each side of the sweep peak. */
export function exactEdges(a: AmpInput, mdl: AmpModel, s: Sweep): Edges {
  const target = s.peak / Math.SQRT2
  const mag = (f: number) => cabs(ampGain(a, mdl, f))
  const bisect = (lo: number, hi: number, rising: boolean): number => {
    let x = Math.log10(lo)
    let y = Math.log10(hi)
    for (let k = 0; k < 80; k++) {
      const mid = (x + y) / 2
      const below = mag(10 ** mid) < target
      if (below === rising) x = mid
      else y = mid
    }
    return 10 ** ((x + y) / 2)
  }
  const last = s.f.length - 1
  const flBeyond = s.mag[0] >= target
  const fhBeyond = s.mag[last] >= target
  return {
    fl: flBeyond ? null : bisect(s.f[0], s.f[s.peakIdx], true),
    fh: fhBeyond ? null : bisect(s.f[s.peakIdx], s.f[last], false),
    flBeyond,
    fhBeyond,
  }
}

export interface Estimates {
  roT: number
  rlPrime: number
  rb: number
  rin: number
  k: number
  mid: number
  flEst: number
  cin: number
  tauIn: number
  tauOut: number
  fhEst: number
}

/** The short-circuit / open-circuit time-constant estimates of Sections 5.7 and 5.9. */
export function estimates(a: AmpInput, mdl: AmpModel): Estimates {
  const { gm, rpi, cpi, ro, re1, re2 } = mdl
  const roT = re1 === 0 ? ro : ro + par(re1, rpi) * (1 + gm * ro)
  const rlPrime = par(LAB.rc, roT)
  const rb = rpi + (a.beta + 1) * re1
  const rin = par(LAB.rb, rb)
  const k = (-a.beta * rlPrime) / rb
  const mid = (k * rin) / (a.rs + rin)
  const t1 = 1 / (2 * Math.PI * a.c1 * (a.rs + rin))
  const seen = re2 === 0 ? 0 : par(re2, re1 + (rpi + par(a.rs, LAB.rb)) / (a.beta + 1))
  const t2 = re2 === 0 ? 0 : 1 / (2 * Math.PI * a.ce * seen)
  const cin = cpi / (1 + gm * re1) + a.cmu * (1 - k)
  const tauIn = par(par(a.rs, LAB.rb), rb) * cin
  const tauOut = rlPrime * a.cmu * (1 - 1 / k)
  return { roT, rlPrime, rb, rin, k, mid, flEst: t1 + t2, cin, tauIn, tauOut, fhEst: 1 / (2 * Math.PI * (tauIn + tauOut)) }
}
