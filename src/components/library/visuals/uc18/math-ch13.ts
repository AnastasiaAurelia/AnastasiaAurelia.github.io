/** UC18 chapter 13 — exchange-rate regimes and Mundell-Fleming: pure maths for f13-1 … i13-2 (parity in __tests__/uc18-ch13-math.test.ts). */

/* ───────── f13-1: demand for domestic goods (fixed parameters of the figure) ───────── */

export const F131 = { c0: 100, c1: 0.6, T: 100, d0: 60, d1: 0.1, d2: 4, m1: 0.3, m2: 2, x1: 0.2, G: 200, Ystar: 500, r: 5 } as const

/** Intercept and slope of domestic demand Z = zA + zS Y and of demand for domestic goods ZZ = zzA + zzS Y. */
export function f131Lines(p: typeof F131 = F131) {
  const zA = p.G + p.c0 - p.c1 * p.T + p.d0 - p.d2 * p.r
  const zS = p.c1 + p.d1
  const zzA = zA + p.x1 * p.Ystar + p.m2 * p.r
  const zzS = zS - p.m1
  const yEq = zzA / (1 - zzS)
  const zAtEq = zA + zS * yEq
  const gap = zAtEq - yEq
  const imports = p.m1 * yEq - p.m2 * p.r
  const exports = p.x1 * p.Ystar
  return { zA, zS, zzA, zzS, yEq, zAtEq, gap, imports, exports, yCross: (zzA - zA) / (zS - zzS), multiplier: 1 / (1 - zzS) }
}

/* ───────── i13-1, i13-2, f13-2, f13-3: the baseline Mundell-Fleming economy ───────── */

export type Regime = 'float' | 'fixed'
export interface Mf {
  G: number
  M: number
  Ystar: number
  Ee: number
  istar: number
  Ebar: number
}
export const MF_BASE: Mf = { G: 200, M: 175, Ystar: 1000, Ee: 1, istar: 0.05, Ebar: 1 }
export const MF_PARAMS = { s: 0.4, l: 0.2, h: 400, b2: 1000, n3: 200 } as const

export interface MfSolution {
  regime: Regime
  Y: number
  i: number
  E: number
  /** Money supply: the central bank's choice (float) or the supply the peg forces (fixed). */
  M: number
  C: number
  I: number
  G: number
  NX: number
}

/** Equilibrium of the baseline economy under a float (M is a policy choice) or a peg (M is forced). */
export function solveMf(regime: Regime, p: Mf): MfSolution {
  const { s, l, h, b2, n3 } = MF_PARAMS
  const A = 240 + p.G + 0.2 * p.Ystar
  let Y: number
  let i: number
  let E: number
  let M: number
  if (regime === 'float') {
    const a = p.Ee / (1 + p.istar)
    const k = b2 + n3 * a
    Y = (A - n3 * a + (k * p.M) / h) / (s + (l * k) / h)
    i = (l * Y - p.M) / h
    E = a * (1 + i)
    M = p.M
  } else {
    i = ((1 + p.istar) * p.Ebar) / p.Ee - 1
    E = p.Ebar
    Y = (A - n3 * E - b2 * i) / s
    M = l * Y - h * i
  }
  const C = 100 + 0.6 * (Y - 100)
  const I = 100 + 0.1 * Y - 1000 * i
  const NX = 100 - 0.1 * Y + 0.2 * p.Ystar - 200 * E
  return { regime, Y, i, E, M, C, I, G: p.G, NX }
}

/** Curves in the (Y, i) plane: IS (float: E follows UIP; fixed: E = Ebar) and LM, as i as a function of Y. */
export function isCurve(regime: Regime, p: Mf, Y: number): number {
  const { s, b2, n3 } = MF_PARAMS
  const A = 240 + p.G + 0.2 * p.Ystar
  if (regime === 'float') {
    const a = p.Ee / (1 + p.istar)
    return (A - n3 * a - s * Y) / (b2 + n3 * a)
  }
  return (A - n3 * p.Ebar - s * Y) / b2
}
export const lmCurve = (M: number, Y: number): number => (MF_PARAMS.l * Y - M) / MF_PARAMS.h
/** UIP in the (i, E) plane: E = a (1 + i), a = Ee / (1 + i*). */
export const uipE = (Ee: number, istar: number, i: number): number => (Ee / (1 + istar)) * (1 + i)

/** f13-2: effect of G rising from 200 to 250 under a float, with the "E held at 1" first round. */
export function f132() {
  const before = solveMf('float', MF_BASE)
  const after = solveMf('float', { ...MF_BASE, G: 250 })
  /** IS with E held at 1: i = (240 + G + 0.2 Y* − 200 − 0.4 Y)/1000. */
  const isFixedE = (G: number, Y: number) => (240 + G + 200 - 200 - 0.4 * Y) / 1000
  const lm = (Y: number) => lmCurve(MF_BASE.M, Y)
  // first round, E held at 1: IS (1225 − Y)/2500 meets LM 0.0005 Y − 0.4375  →  Y = (1225 + 1093.75)/2.25
  const Yc = (1225 + 1093.75) / 2.25
  const C = { Y: Yc, i: lm(Yc) }
  const d = { C: after.C - before.C, I: after.I - before.I, G: after.G - before.G, NX: after.NX - before.NX, Y: after.Y - before.Y }
  return { before, after, C, d, isFixedE }
}

/** f13-3: change in output after three shocks, float versus peg (relative to Y = 975). */
export const SHOCKS = [
  { key: 'G', label: 'G up by 50', apply: (p: Mf): Mf => ({ ...p, G: p.G + 50 }) },
  { key: 'M', label: 'M up by 20', apply: (p: Mf): Mf => ({ ...p, M: p.M + 20 }) },
  { key: 'Y', label: 'Y* down by 100', apply: (p: Mf): Mf => ({ ...p, Ystar: p.Ystar - 100 }) },
] as const
export function f133() {
  const base = solveMf('float', MF_BASE)
  return SHOCKS.map((s) => {
    const fl = solveMf('float', s.apply(MF_BASE))
    const pg = solveMf('fixed', s.apply(MF_BASE))
    return { key: s.key, label: s.label, dFloat: fl.Y - base.Y, dPeg: pg.Y - base.Y, iFloat: fl.i, eFloat: fl.E, mPegChange: pg.M - MF_BASE.M }
  })
}

/** Messages and flags for an i13-1 solution. */
export function mfFlags(sol: MfSolution) {
  return {
    belowZero: sol.i < 0,
    negativeM: sol.regime === 'fixed' && sol.M < 0,
    negativeY: sol.Y < 0,
    finite: [sol.Y, sol.i, sol.E, sol.M].every(Number.isFinite),
  }
}

/* ───────── i13-2: defend the peg or devalue ───────── */

export function defendOrDevalue(Ee: number, istar = 0.05, Ebar = 1) {
  const iD = ((1 + istar) * Ebar) / Ee - 1
  const YD = (640 - 1000 * iD - 200 * Ebar) / 0.4
  const MD = 0.2 * YD - 400 * iD
  const YV = (640 - 1000 * istar - 200 * Ee) / 0.4
  const MV = 0.2 * YV - 400 * istar
  return { iD, YD, MD, YV, MV }
}
/** E^e below which the defended peg needs a negative money supply (0.2 Y_D = 400 i_D): 27/32 at the baseline. */
export const DEFEND_LIMIT = 27 / 32
