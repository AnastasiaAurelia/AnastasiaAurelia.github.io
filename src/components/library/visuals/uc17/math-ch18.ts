/** UC17 chapter 18 — pure maths for f18-1 … f18-6, i18-1 and i18-2 (equity, efficiency and redistribution). */

export type Pt = [number, number]

/* ───────────── f18-1: isowelfare curves ───────────── */

export const F181 = {
  max: 12,
  floor: 3,
  utilitarian: [4, 8, 12],
  rawls: [2, 4, 6, 8],
  floorCorners: [1, 2, 3],
  /** u1 + u2 = s restricted to u1 ≥ 3 and u2 ≥ 3: endpoints. */
  floorLines: [8, 10, 12].map((s) => [[3, s - 3], [s - 3, 3]] as [Pt, Pt]),
}

/* ───────────── f18-2 / i18-2: the leaky bucket, utility √c ───────────── */

export const frontierPt = (R: number, P: number, lambda: number, T: number): Pt => [Math.sqrt(R - T), Math.sqrt(P + (1 - lambda) * T)]
export const breakEvenLeak = (R: number, P: number): number => 1 - Math.sqrt(P / R)
/** Utilitarian transfer: (k²R − P)/(k + k²) floored at 0. */
export const utilT = (R: number, P: number, lambda: number): number => {
  const k = 1 - lambda
  return Math.max(0, (k * k * R - P) / (k + k * k))
}
/** Rawlsian transfer: equal incomes after the transfer. */
export const rawlsT = (R: number, P: number, lambda: number): number => (R - P) / (2 - lambda)
export const welfare = (R: number, P: number, lambda: number, T: number): number => {
  const [a, b] = frontierPt(R, P, lambda, T)
  return a + b
}
export const F182 = [0, 0.2, 0.4].map((lambda) => {
  const Tu = utilT(80, 20, lambda)
  const Tr = rawlsT(80, 20, lambda)
  return { lambda, Tu, Tr, util: frontierPt(80, 20, lambda, Tu), rawls: frontierPt(80, 20, lambda, Tr), end: frontierPt(80, 20, lambda, 80) }
})
export const F182_STATUS_QUO: Pt = [Math.sqrt(80), Math.sqrt(20)]

export interface I182Out {
  lambdaStar: number
  Tutil: number
  Trawls: number
  W0: number
  Wutil: number
  minRawls: number
  utilFinal: Pt
  rawlsFinal: Pt
  noTransfer: boolean
}
export function leaky(R: number, P: number, lambda: number): I182Out {
  const k = 1 - lambda
  const Tutil = utilT(R, P, lambda)
  const Trawls = rawlsT(R, P, lambda)
  return {
    lambdaStar: breakEvenLeak(R, P),
    Tutil,
    Trawls,
    W0: welfare(R, P, lambda, 0),
    Wutil: welfare(R, P, lambda, Tutil),
    minRawls: Math.sqrt(R - Trawls),
    utilFinal: [R - Tutil, P + k * Tutil],
    rawlsFinal: [R - Trawls, P + k * Trawls],
    noTransfer: lambda >= breakEvenLeak(R, P) - 1e-12,
  }
}
export const I182_DEFAULT = { lambda: 0.2, R: 80, P: 20 } as const

/* ───────────── f18-3: income shares and Lorenz curves ───────────── */

export const QUINTILES = ['Lowest 20%', 'Second 20%', 'Third 20%', 'Fourth 20%', 'Highest 20%']
export const SHARES_1967 = [4.0, 10.8, 17.3, 24.2, 43.8]
export const SHARES_2007 = [3.4, 9.7, 14.8, 22.4, 49.7]
/** Lorenz points (0,0) … (1,1) from shares that sum to `total` (1967 sums to 100.1). */
export function lorenz(shares: number[]): Pt[] {
  const total = shares.reduce((a, b) => a + b, 0)
  let acc = 0
  const out: Pt[] = [[0, 0]]
  shares.forEach((s, i) => {
    acc += s
    out.push([(i + 1) / shares.length, i === shares.length - 1 ? 1 : acc / total])
  })
  return out
}
/** Gini from a piecewise-linear Lorenz curve: 1 − 2 × area under it. */
export function giniOf(pts: Pt[]): number {
  let area = 0
  for (let i = 1; i < pts.length; i++) area += ((pts[i][0] - pts[i - 1][0]) * (pts[i][1] + pts[i - 1][1])) / 2
  return 1 - 2 * area
}

/* ───────────── f18-4: guarantee and tax, Cobb–Douglas workers ───────────── */

export const TIME = 2000
export const WAGE = 20
export const oldBudget = (leisure: number): number => WAGE * (TIME - leisure)
export const newBudget = (leisure: number): number => (leisure <= 1000 ? 20000 + 16 * (1000 - leisure) : leisure <= 1500 ? WAGE * (TIME - leisure) : 10000)
export const NEW_LINE: Pt[] = [[0, 36000], [1000, 20000], [1500, 10000], [2000, 10000]]
export const F184 = {
  A: [1800, 4000] as Pt,
  B: [1400, 12000] as Pt,
  C: [800, 24000] as Pt,
  D: [2000, 10000] as Pt,
  E: [900, 21600] as Pt,
}
/** ln U for c^alpha · leisure^(1−alpha). */
export const lnU = (alpha: number, c: number, leisure: number): number => alpha * Math.log(c) + (1 - alpha) * Math.log(leisure)
/** Consumption on the indifference curve with log-utility `u` at a given leisure. */
export const indiff = (alpha: number, u: number, leisure: number): number => Math.exp((u - (1 - alpha) * Math.log(leisure)) / alpha)

/* ───────────── f18-5: labour-market wedge and the Laffer curve ───────────── */

export const F185 = {
  tax: 4,
  employment: 800,
  employerPays: 22,
  workerGets: 18,
  revenue: 800 * 4,
  dwl: (4 * (1000 - 800)) / 2,
  peakT: 10,
  peakR: 5000,
}
export const laffer = (t: number): number => 1000 * t - 50 * t * t

/* ───────────── f18-6: the Earned Income Tax Credit ───────────── */

export const EITC_KINK1 = 12570
export const EITC_KINK2 = 16400
export const EITC_MAX = 0.4 * EITC_KINK1
export const EITC_END = EITC_KINK2 + EITC_MAX / 0.21
export const eitc = (y: number): number => (y <= EITC_KINK1 ? 0.4 * y : y <= EITC_KINK2 ? EITC_MAX : Math.max(0, EITC_MAX - 0.21 * (y - EITC_KINK2)))
export const netEitc = (y: number): number => y + eitc(y)
/** Guarantee of Section 18.5: net income max(y, 10000). */
export const netGuarantee = (y: number): number => Math.max(y, 10000)

/* ───────────── i18-1: dial between utilitarian and Rawlsian ───────────── */

export interface I181Out {
  ratio: number
  c1: number
  c2: number
  u1: number
  u2: number
  W: number
  min: number
  dial: 'Utilitarian' | 'Equal incomes' | 'Rawlsian-like' | 'Intermediate'
  equalSplit: boolean
}
export const RHO_MIN = -20
export const RHO_MAX = 1
export const I181_DEFAULT = { rho: 1, theta: 2 } as const
const TOTAL = 100

/** Social welfare (u1^ρ + u2^ρ)^(1/ρ); ρ = 0 is the geometric mean; a zero utility gives 0 for ρ ≤ 0. */
export function socialWelfare(rho: number, u1: number, u2: number): number {
  if (rho === 0) return Math.sqrt(Math.max(0, u1) * Math.max(0, u2))
  if (u1 <= 0 || u2 <= 0) return rho < 0 ? 0 : (Math.max(0, u1) ** rho + Math.max(0, u2) ** rho) ** (1 / rho)
  return (u1 ** rho + u2 ** rho) ** (1 / rho)
}
export const utilities = (theta: number, c1: number): Pt => [Math.sqrt(c1), theta * Math.sqrt(TOTAL - c1)]

export function dial(rho: number, theta: number): I181Out {
  const ratio = rho === 0 ? 1 : theta ** ((2 * rho) / (rho - 2))
  const c1 = (TOTAL * ratio) / (1 + ratio)
  const c2 = TOTAL - c1
  const [u1, u2] = utilities(theta, c1)
  return {
    ratio,
    c1,
    c2,
    u1,
    u2,
    W: socialWelfare(rho, u1, u2),
    min: Math.min(u1, u2),
    dial: rho === 1 ? 'Utilitarian' : rho === 0 ? 'Equal incomes' : rho <= -10 ? 'Rawlsian-like' : 'Intermediate',
    equalSplit: Math.abs(theta - 1) < 1e-9,
  }
}

/** Isowelfare curve {(u1, u2): W_ρ = w} sampled over u1 ∈ (0, uMax]; points outside the domain are dropped. */
export function isowelfare(rho: number, w: number, uMax: number, n = 240): Pt[] {
  const out: Pt[] = []
  for (let i = 1; i <= n; i++) {
    // denser near zero and near w, where the curve bends
    const u1 = (uMax * (i / n) ** 1.6) as number
    let u2: number
    if (rho === 0) u2 = (w * w) / u1
    else {
      const inner = w ** rho - u1 ** rho
      if (!(inner > 0)) continue
      u2 = inner ** (1 / rho)
    }
    if (Number.isFinite(u2) && u2 > 0) out.push([u1, u2])
  }
  return out
}
