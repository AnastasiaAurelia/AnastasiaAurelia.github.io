/** UC17 chapter 16 — pure maths for f16-1 … f16-5, i16-1 and i16-2 (international trade). */

export type Pt = [number, number]

/* ───────────── f16-1 / i16-1: two frontiers (United States and Colombia), roses R and computers C ───────────── */

export const US_C = (R: number): number => 2000 - 2 * R
export const CO_C = (R: number): number => 1000 - R / 2
export const US_AUTARKY: Pt = [500, 1000]
export const CO_AUTARKY: Pt = [1000, 500]
/** Joint frontier: Colombia makes roses first (slope −1/2) up to 2000, then the United States (slope −2) up to 3000. */
export const JOINT: Pt[] = [[0, 3000], [2000, 2000], [3000, 0]]
export const jointC = (R: number): number => (R <= 2000 ? 3000 - R / 2 : 2000 - 2 * (R - 2000))
/** Sum R + C at the joint corner against the straight line R + C = 3000. */
export const CORNER_SUM = 2000 + 2000

export type Verdict = 'better off in both goods' | 'better in one good, unchanged in the other' | 'better in one good, worse in the other' | 'worse off' | 'no change'
const EPS = 1e-9

export interface Country {
  R: number
  C: number
  dR: number
  dC: number
  verdict: Verdict
}

export function verdictOf(dR: number, dC: number): Verdict {
  const pos = (v: number) => v > EPS
  const neg = (v: number) => v < -EPS
  if (!pos(dR) && !pos(dC) && !neg(dR) && !neg(dC)) return 'no change'
  if (pos(dR) && pos(dC)) return 'better off in both goods'
  if ((pos(dR) && neg(dC)) || (neg(dR) && pos(dC))) return 'better in one good, worse in the other'
  if (pos(dR) || pos(dC)) return 'better in one good, unchanged in the other'
  return 'worse off'
}

export interface Trade161 {
  /** False when p·r exceeds the 2000 computers the United States produces. */
  feasible: boolean
  /** True when p ≤ 0.5 or p ≥ 2. */
  outside: boolean
  us: Country
  co: Country
}

/** Both countries specialise completely; Colombia exports r boxes at p computers per box. */
export function trade161(p: number, r: number): Trade161 {
  const feasible = r >= 0 && r <= 2000 && p * r <= 2000 + 1e-9
  const mk = (R: number, C: number, a: Pt): Country => ({ R, C, dR: R - a[0], dC: C - a[1], verdict: verdictOf(R - a[0], C - a[1]) })
  return {
    feasible,
    outside: p <= 0.5 || p >= 2,
    us: mk(r, 2000 - p * r, US_AUTARKY),
    co: mk(2000 - r, p * r, CO_AUTARKY),
  }
}
export const I161_DEFAULT = { p: 1, r: 750 } as const

/* ───────────── small open market: demand Q = a − bP, supply Q = s0 + sP ───────────── */

export interface Market {
  a: number
  b: number
  s0: number
  s: number
}
export const BASE_MARKET: Market = { a: 4, b: 1, s0: 0, s: 1 }

export const qd = (m: Market, P: number): number => Math.max(0, m.a - m.b * P)
export const qs = (m: Market, P: number): number => Math.max(0, m.s0 + m.s * P)
export const cs = (m: Market, P: number): number => (Math.max(0, m.a - m.b * P) ** 2) / (2 * m.b)
export const ps = (m: Market, P: number): number => m.s0 * P + (m.s * P * P) / 2
export const autarkyPrice = (m: Market): number => (m.a - m.s0) / (m.b + m.s)

export interface Surplus {
  CS: number
  PS: number
  /** Consumer-side gain relative to autarky (f16-2/f16-3 use these). */
  W: number
}
export const surplusAt = (m: Market, P: number): Surplus => ({ CS: cs(m, P), PS: ps(m, P), W: cs(m, P) + ps(m, P) })

/** f16-2 / f16-3: opening to trade at world price PW, relative to autarky. */
export function openTrade(m: Market, PW: number) {
  const PA = autarkyPrice(m)
  const auto = surplusAt(m, PA)
  const trade = surplusAt(m, PW)
  const dCS = trade.CS - auto.CS
  const dPS = trade.PS - auto.PS
  return { PA, QD: qd(m, PW), QS: qs(m, PW), volume: Math.abs(qd(m, PW) - qs(m, PW)), dCS, dPS, net: dCS + dPS }
}
export const F162 = openTrade(BASE_MARKET, 1)
export const F163 = openTrade(BASE_MARKET, 3)

/** f16-4 numbers for the base market with tariff t = 0.5 at world price 1. */
export function tariffAreas(m: Market, PW: number, t: number) {
  const P = PW + t
  const qsW = qs(m, PW)
  const qsT = qs(m, P)
  const qdT = qd(m, P)
  const qdW = qd(m, PW)
  return {
    A: ps(m, P) - ps(m, PW),
    B: (m.s / 2) * t * t,
    C: t * (qdT - qsT),
    D: (m.b / 2) * t * t,
    qsW,
    qsT,
    qdT,
    qdW,
    importsBefore: qdW - qsW,
    importsAfter: qdT - qsT,
    dCS: cs(m, P) - cs(m, PW),
  }
}
export const F164 = tariffAreas(BASE_MARKET, 1, 0.5)

/** f16-5: tax-and-rebate. The tax equals the gap between the autarky price and the world price. */
export function taxRebate(m: Market, PW: number) {
  const PA = autarkyPrice(m)
  const tax = PA - PW
  const QD = qd(m, PA) // consumers pay PA again, so they buy the autarky quantity
  const QS = qs(m, PW)
  const revenue = tax * QD
  const psAtWorld = ps(m, PW)
  const csAfter = cs(m, PA)
  return {
    tax,
    QD,
    QS,
    imports: QD - QS,
    revenue,
    DWL: (m.b / 2) * tax * tax, // triangle (2,1),(2,2),(3,1)
    CS: csAfter,
    PS: psAtWorld,
    PSplusRebate: psAtWorld + revenue,
    prohibitiveDWL: (m.b / 2) * tax * tax + (m.s / 2) * tax * tax,
    autarkyCS: cs(m, PA),
    autarkyPS: ps(m, PA),
  }
}
export const F165 = taxRebate(BASE_MARKET, 1)

/* ───────────── i16-2: tariff or quota ───────────── */

export type Policy = 'tariff' | 'quota'
export interface I162Input {
  policy: Policy
  t: number
  Mbar: number
  rentHome: boolean
  PW: number
  a: number
  s: number
}
export const I162_DEFAULT: I162Input = { policy: 'tariff', t: 0.5, Mbar: 1, rentHome: true, PW: 1, a: 4, s: 1 }

export interface I162Out {
  m: Market
  PA: number
  PW: number
  /** World price at or above autarky: the country does not import. */
  noImport: boolean
  /** Tariff at or above PA − PW. */
  prohibitive: boolean
  quotaNotBinding: boolean
  quotaZero: boolean
  M0: number
  P: number
  QD: number
  QS: number
  imports: number
  CS: number
  PS: number
  /** Tariff revenue or quota rent. */
  C: number
  /** Government revenue/rent that stays at home. */
  gov: number
  W: number
  W0: number
  DWL: number
  A: number
  B: number
  D: number
  free: Surplus
}

export function market162(i: I162Input): I162Out {
  const m: Market = { a: i.a, b: 1, s0: 0, s: i.s }
  const PA = autarkyPrice(m)
  const free = surplusAt(m, i.PW)
  const W0 = free.W
  const noImport = i.PW >= PA - 1e-12
  const M0 = noImport ? 0 : qd(m, i.PW) - qs(m, i.PW)
  let P = i.PW
  let prohibitive = false
  let quotaNotBinding = false
  let quotaZero = false
  if (!noImport) {
    if (i.policy === 'tariff') {
      prohibitive = i.t >= PA - i.PW - 1e-12
      P = Math.min(i.PW + i.t, PA)
    } else if (i.Mbar >= M0 - 1e-12) {
      quotaNotBinding = true
    } else {
      quotaZero = i.Mbar <= 0
      P = (m.a - m.s0 - i.Mbar) / (m.b + m.s)
    }
  }
  const QD = qd(m, P)
  const QS = qs(m, P)
  const imports = noImport ? 0 : Math.max(0, QD - QS)
  const dP = P - i.PW
  const C = noImport ? 0 : dP * imports
  const keepsRent = i.policy === 'tariff' || i.rentHome
  const gov = keepsRent ? C : 0
  const CS = cs(m, P)
  const PS = ps(m, P)
  const W = CS + PS + gov
  return {
    m,
    PA,
    PW: i.PW,
    noImport,
    prohibitive,
    quotaNotBinding,
    quotaZero,
    M0,
    P,
    QD,
    QS,
    imports,
    CS,
    PS,
    C,
    gov,
    W,
    W0,
    DWL: noImport ? 0 : Math.max(0, W0 - W),
    A: noImport ? 0 : PS - ps(m, i.PW),
    B: noImport ? 0 : (m.s / 2) * dP * dP,
    D: noImport ? 0 : (m.b / 2) * dP * dP,
    free,
  }
}
