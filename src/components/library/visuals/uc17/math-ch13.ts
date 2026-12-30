/** UC17 chapter 13 — pure maths for f13-1 … f13-5, i13-1 and i13-2 (oligopoly and strategic interaction). */

export type Pt = [number, number]

/* ───────────── the coach market: P = 130 − Q, c = 10 ───────────── */

export const COACH = { a: 130, c: 10 }
export const demandC = (Q: number): number => 130 - Q

/** f13-1: petrol-station prisoner's dilemma, payoffs (A, B) in hundreds of dollars per week. */
export const F131 = {
  HH: [60, 60] as Pt,
  HL: [20, 90] as Pt,
  LH: [90, 20] as Pt,
  LL: [40, 40] as Pt,
  T: 90,
  R: 60,
  PD: 40,
  S: 20,
}

/** f13-2: Alpha on the residual demand left by Beta's 40. */
export const F132 = { qB: 40, residIntercept: 90, mrQ: 45, qA: 40, price: 50, profit: 1600 }

/** f13-3: outcomes in (q_A, q_B) space and the zig-zag adjustment path. */
export const F133 = {
  cournot: [40, 40] as Pt,
  cartel: [30, 30] as Pt,
  stackelberg: [60, 30] as Pt,
  path: [[60, 0], [60, 30], [45, 30], [45, 37.5], [41.25, 37.5], [41.25, 39.375]] as Pt[],
}

/** f13-4: outcomes on the same demand curve. */
export const F134 = {
  monopoly: { Q: 60, P: 70, CS: 1800, profit: 3600, DWL: 1800 },
  cournot: { Q: 80, P: 50, CS: 3200, profit: 3200, DWL: 800 },
  competition: { Q: 120, P: 10, CS: 7200, profit: 0, DWL: 0 },
  stackelberg: { Q: 90, P: 40, DWL: 450 },
  maxSurplus: 7200,
}

/** f13-5: Bertrand best responses (schematic offset of 1.5 below the diagonal, as the spec draws it). */
export const F135 = {
  c: 10,
  pm: 70,
  offset: 1.5,
  alpha: [[0, 10], [10, 10], [70, 68.5]] as Pt[],
  alphaTop: [[70, 70], [100, 70]] as Pt[],
  beta: [[10, 0], [10, 10], [68.5, 70]] as Pt[],
  betaTop: [[70, 70], [70, 100]] as Pt[],
}

/* ───────────── i13-1: asymmetric Cournot duopoly, P = a − q_A − q_B ───────────── */

export interface CournotParams {
  a: number
  cA: number
  cB: number
  g: number
}
export const I131_DEFAULT: CournotParams = { a: 130, cA: 10, cB: 10, g: 50 }

/** Best response of a firm with marginal cost c to a rival output q (demand slope 1). */
export const bestResponse = (a: number, c: number, q: number): number => Math.max(0, (a - c - q) / 2)

export type CournotKind = 'interior' | 'cornerBeta' | 'cornerAlpha' | 'none'
export interface Cournot {
  kind: CournotKind
  qA: number
  qB: number
  P: number
  piA: number
  piB: number
  Q: number
  /** Competitive output a − min(c_A, c_B), 0 when no production. */
  qComp: number
  share: number
}

export function cournot(a: number, cA: number, cB: number): Cournot {
  const qComp = Math.max(0, a - Math.min(cA, cB))
  if (cA >= a && cB >= a) return { kind: 'none', qA: 0, qB: 0, P: NaN, piA: 0, piB: 0, Q: 0, qComp, share: NaN }
  let kind: CournotKind = 'interior'
  let qA: number
  let qB: number
  if (a - 2 * cB + cA <= 0) {
    kind = 'cornerBeta'
    qB = 0
    qA = (a - cA) / 2
  } else if (a - 2 * cA + cB <= 0) {
    kind = 'cornerAlpha'
    qA = 0
    qB = (a - cB) / 2
  } else {
    qA = (a - 2 * cA + cB) / 3
    qB = (a - 2 * cB + cA) / 3
  }
  const Q = qA + qB
  const P = a - Q
  return { kind, qA, qB, P, piA: (P - cA) * qA, piB: (P - cB) * qB, Q, qComp, share: qComp > 0 ? Q / qComp : NaN }
}

/** The guess panel: Alpha's reply r to Beta's output g, the fare and Alpha's profit. */
export function guessPanel(a: number, cA: number, g: number) {
  const r = bestResponse(a, cA, g)
  const P = a - r - g
  return { r, P, profit: (P - cA) * r, zero: g >= a - cA }
}

export interface Cartel {
  none: boolean
  equalCost: boolean
  Qm: number
  Pm: number
  joint: number
  each: number
}
export function cartel(a: number, cA: number, cB: number): Cartel {
  const cm = Math.min(cA, cB)
  if (cm >= a) return { none: true, equalCost: cA === cB, Qm: 0, Pm: NaN, joint: 0, each: 0 }
  const Qm = (a - cm) / 2
  const joint = Qm * Qm
  return { none: false, equalCost: cA === cB, Qm, Pm: (a + cm) / 2, joint, each: joint / 2 }
}

export interface Stackelberg {
  shown: boolean
  qA: number
  qB: number
  P: number
  piA: number
  piB: number
}
/** Alpha leads, Beta follows. `shown` only when both quantities are positive. */
export function stackelberg(a: number, cA: number, cB: number): Stackelberg {
  const qA = (a + cB - 2 * cA) / 2
  const qB = (a - cB - qA) / 2
  const P = a - qA - qB
  const shown = qA > 1e-12 && qB > 1e-12
  return { shown, qA: Math.max(0, qA), qB: Math.max(0, qB), P, piA: (P - cA) * qA, piB: (P - cB) * qB }
}

/** Axis maximum and tick step for the q panels (ticks every a/13 rounded to a multiple of 5, at least 5). */
export const qTickStep = (a: number): number => Math.max(5, Math.round(a / 13 / 5) * 5)
export const qTickList = (a: number): number[] => {
  const step = qTickStep(a)
  const out: number[] = []
  for (let v = 0; v <= a + 1e-9; v += step) out.push(v)
  return out
}

/**
 * Adjustment path. The path starts at (BR_A(g), g); the move number k (1-based) is Beta's when k is odd (y ← BR_B(x))
 * and Alpha's when k is even (x ← BR_A(y)).
 */
export function nextStep(a: number, cA: number, cB: number, p: Pt, k: number): Pt {
  return k % 2 === 1 ? [p[0], bestResponse(a, cB, p[0])] : [bestResponse(a, cA, p[1]), p[1]]
}
export function adjustmentPath(a: number, cA: number, cB: number, g: number, moves: number): Pt[] {
  const out: Pt[] = [[bestResponse(a, cA, g), g]]
  for (let k = 1; k <= moves; k++) out.push(nextStep(a, cA, cB, out[k - 1], k))
  return out
}

/* ───────────── i13-2: n identical Cournot firms ───────────── */

export interface NFirms {
  noTrade: boolean
  q: number
  Q: number
  P: number
  profitFirm: number
  profitIndustry: number
  CS: number
  DWL: number
  maxSurplus: number
  dwlPct: number
  lerner: number
  eps: number
  check: number
  bertrand: number
  monopolyPrice: number
}

export const bertrandPrice = (n: number, a: number, c: number): number => (n === 1 ? (a + c) / 2 : c)

export function nFirms(n: number, a: number, c: number): NFirms {
  if (!(c < a)) {
    return { noTrade: true, q: 0, Q: 0, P: NaN, profitFirm: 0, profitIndustry: 0, CS: 0, DWL: 0, maxSurplus: 0, dwlPct: NaN, lerner: NaN, eps: NaN, check: NaN, bertrand: NaN, monopolyPrice: NaN }
  }
  const s = a - c
  const q = s / (n + 1)
  const Q = n * q
  const P = c + q
  const maxSurplus = (s * s) / 2
  const DWL = (s * s) / (2 * (n + 1) ** 2)
  const eps = -P / Q
  return {
    noTrade: false,
    q,
    Q,
    P,
    profitFirm: q * q,
    profitIndustry: n * q * q,
    CS: (Q * Q) / 2,
    DWL,
    maxSurplus,
    dwlPct: (DWL / maxSurplus) * 100,
    lerner: (P - c) / P,
    eps,
    check: -1 / (n * eps),
    bertrand: bertrandPrice(n, a, c),
    monopolyPrice: (a + c) / 2,
  }
}

/** Cournot price for n firms (used for the n = 1 … 50 curve). */
export const cournotPrice = (n: number, a: number, c: number): number => c + (a - c) / (n + 1)
