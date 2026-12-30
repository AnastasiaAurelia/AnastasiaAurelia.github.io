/** UC18 chapter 16 — the crisis through the models: pure maths for f16-2 … f16-6, i16-1, i16-2 (parity in __tests__/uc18-ch16-math.test.ts). */

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))

/* ───────── f16-2: pooling and the correlation floor ───────── */

/** Standard deviation of one loan's loss (default probability 0.05, loss given default 100 %). */
export const LOAN_SIGMA = Math.sqrt(0.05 * 0.95)
export const POOL_RHOS = [0, 0.05, 0.2, 0.5] as const
export const POOL_SIZE = 4000

/** SD of the average loss of N loans with pairwise correlation rho, in percentage points: 100 σ √(ρ + (1 − ρ)/N). */
export const poolSD = (N: number, rho: number): number => 100 * LOAN_SIGMA * Math.sqrt(rho + (1 - rho) / N)
/** The floor 100 σ √ρ that no pool size can go below. */
export const poolFloor = (rho: number): number => 100 * LOAN_SIGMA * Math.sqrt(rho)
/** Curve sampled at log-spaced N from 1 to `to`; points are [log10 N, SD]. */
export function poolCurve(rho: number, to = POOL_SIZE, n = 120): [number, number][] {
  const top = Math.log10(to)
  return Array.from({ length: n + 1 }, (_, i) => {
    const e = (top * i) / n
    return [e, poolSD(10 ** e, rho)] as [number, number]
  })
}

/* ───────── f16-3: tranching a thin layer ───────── */

/** Collateral loss fraction of the mezzanine CDO (built on the BBB layer, pool losses 2 to 5 percent). */
export const BBB_LOW = 2
export const BBB_WIDTH = 3
export const collateralLoss = (l: number): number => clamp((l - BBB_LOW) / BBB_WIDTH, 0, 1)

export interface Tranche {
  name: string
  attach: number
  width: number
}
export const MEZZ_TRANCHES: Tranche[] = [
  { name: 'Mezzanine senior AAA', attach: 0.38, width: 0.62 },
  { name: 'Mezzanine junior AAA', attach: 0.24, width: 0.14 },
  { name: 'Mezzanine AA', attach: 0.16, width: 0.08 },
]
/** Loss on a tranche, percent of its value, when the pool loses l percent. */
export const trancheLoss = (l: number, t: Tranche): number => 100 * clamp((collateralLoss(l) - t.attach) / t.width, 0, 1)
/** Pool losses at which a tranche starts to lose and is wiped out. */
export const trancheKinks = (t: Tranche): [number, number] => [BBB_LOW + BBB_WIDTH * t.attach, BBB_LOW + BBB_WIDTH * (t.attach + t.width)]
/** Mortgage-bond AAA: attaches at 20 percent, width 80 percent of the pool. */
export const mortgageAAALoss = (l: number): number => 100 * clamp((l - 20) / 80, 0, 1)

/* ───────── i16-1: a leveraged factory facing a run ───────── */

export interface Run {
  A: number
  D: number
  q: number
  phi: number
}
export const RUN_BASE: Run = { A: 1000, D: 900, q: 0.95, phi: 0.5 }

/** E(φ) = (A − D) − φ D (1/q − 1). */
export const runEquity = (r: Run): number => r.A - r.D - r.phi * r.D * (1 / r.q - 1)

export interface RunSummary {
  E0: number
  /** null when E0 is not positive. */
  leverage: number | null
  /** Value of assets that must be sold at face value: φ D / q. */
  sale: number
  E: number
  /** null when undefined (q = 1 or the factory is already insolvent). */
  phiStar: number | null
  kind: 'ok' | 'insolvent-before' | 'no-discount'
  /** φ D / q exceeds the assets A. */
  shortOfAssets: boolean
  /** E(φ) is exactly zero (within rounding). */
  onEdge: boolean
}

export function runSummary(r: Run): RunSummary {
  const E0 = r.A - r.D
  const E = runEquity(r)
  const sale = (r.phi * r.D) / r.q
  const kind: RunSummary['kind'] = E0 <= 0 ? 'insolvent-before' : r.q >= 1 ? 'no-discount' : 'ok'
  return {
    E0,
    leverage: E0 > 0 ? r.A / E0 : null,
    sale,
    E,
    phiStar: kind === 'ok' ? (E0 * r.q) / (r.D * (1 - r.q)) : null,
    kind,
    shortOfAssets: sale > r.A + 1e-9,
    onEdge: Math.abs(E) < 1e-6,
  }
}

/* ───────── f16-4: leverage restored after a price rise ───────── */

export interface HouseholdPanel {
  house: number
  cash: number
  debt: number
  equity: number
  leverage: number
}
const panel = (house: number, cash: number, debt: number): HouseholdPanel => {
  const equity = house + cash - debt
  return { house, cash, debt, equity, leverage: (house + cash) / equity }
}
/** Three panels: before (house 100), after the price rise (101), after borrowing (λ − 1) × gain and holding it as cash. */
export function householdPanels(lambda = 10, house = 100, gain = 1): HouseholdPanel[] {
  const debt0 = house * (1 - 1 / lambda)
  const borrowed = (lambda - 1) * gain
  return [panel(house, 0, debt0), panel(house + gain, 0, debt0), panel(house + gain, borrowed, debt0 + borrowed)]
}

/* ───────── i16-2: forced sale after a loss ───────── */

export interface Bank {
  lambda: number
  K: number
  /** Fall in asset values, percent. */
  s: number
  /** Share of the loss replaced by new capital, percent. */
  fz: number
  /** Loans as a share of assets, percent. */
  m: number
  order: 'A' | 'B'
}
export const BANK_BASE: Bank = { lambda: 10, K: 10, s: 5, fz: 0, m: 70, order: 'A' }

export interface BankSolution {
  assets0: number
  debt0: number
  loss: number
  capAfter: number
  assetsAfter: number
  /** null when capital is wiped out. */
  levAfter: number | null
  z: number
  S: number
  /** S as a percentage of assets after the loss. */
  sPct: number
  wiped: boolean
  noLoss: boolean
  oneClass: boolean
  loansLoss: number
  secLoss: number
  /** Loans after the sale under each order (floored at 0) and the cut as a percent of loans after the loss (null: no loans). */
  loansA: number
  loansB: number
  cutA: number | null
  cutB: number | null
  /** Order B: the sale is larger than the loan book. */
  exhaustedB: boolean
  /** Chosen order. */
  loans: number
  secs: number
  cut: number | null
  exhausted: boolean
  finalAssets: number
  finalCap: number
  finalDebt: number
  finalLev: number | null
}

export function bankSolve(p: Bank): BankSolution {
  const assets0 = p.lambda * p.K
  const debt0 = (p.lambda - 1) * p.K
  const loss = (p.s / 100) * assets0
  const capAfter = p.K - loss
  const assetsAfter = assets0 - loss
  const wiped = capAfter <= 1e-12
  const z = (p.fz / 100) * loss
  const S = wiped ? 0 : (p.lambda - 1) * (loss - z)
  const loansLoss = (p.m / 100) * assetsAfter
  const secLoss = assetsAfter - loansLoss
  // Order A: securities first, then loans.
  const soldSecA = Math.min(S, secLoss)
  const loansA = Math.max(0, loansLoss - (S - soldSecA))
  // Order B: loans only; once the loan book is gone the rest of the sale has to fall on securities.
  const loansB = Math.max(0, loansLoss - S)
  const exhaustedB = S > loansLoss + 1e-9
  const secB = secLoss - Math.max(0, S - loansLoss)
  const secA = secLoss - soldSecA
  const cut = (after: number): number | null => (loansLoss > 0 ? (100 * (loansLoss - after)) / loansLoss : null)
  const useA = p.order === 'A'
  const finalAssets = assetsAfter + z - S
  const finalCap = capAfter + z
  return {
    assets0,
    debt0,
    loss,
    capAfter,
    assetsAfter,
    levAfter: wiped ? null : assetsAfter / capAfter,
    z,
    S,
    sPct: assetsAfter > 0 ? (100 * S) / assetsAfter : 0,
    wiped,
    noLoss: loss === 0,
    oneClass: p.m <= 0 || p.m >= 100,
    loansLoss,
    secLoss,
    loansA,
    loansB,
    cutA: cut(loansA),
    cutB: cut(loansB),
    exhaustedB,
    loans: useA ? loansA : loansB,
    secs: useA ? secA : secB,
    cut: cut(useA ? loansA : loansB),
    exhausted: !useA && exhaustedB,
    finalAssets,
    finalCap,
    finalDebt: finalAssets - finalCap,
    finalLev: finalCap > 1e-12 ? finalAssets / finalCap : null,
  }
}

/* ───────── f16-5: three instruments ───────── */

export const POLICY = {
  slope: 50,
  multiplier: 2,
  crisis: { i: 3, x: 6, output: -250 },
  afterRateCut: -100,
  /** Output change from a change in rho = i + x. */
  outputChange: (dRho: number): number => -50 * dRho,
}

/* ───────── f16-6: debt ratio paths ───────── */

export interface DebtYear {
  r: number
  g: number
  /** Primary deficit, points of GDP. */
  d: number
}
/** b_t = (1 + r)/(1 + g) b_{t−1} + d_t; returns b_0 … b_n (rates as fractions, d in percent of GDP). */
export function debtPath(b0: number, years: DebtYear[]): number[] {
  const out = [b0]
  for (const y of years) out.push(((1 + y.r) / (1 + y.g)) * out[out.length - 1] + y.d)
  return out
}
const CRISIS_YEARS: DebtYear[] = [
  { r: 0.03, g: -0.02, d: 8 },
  { r: 0.03, g: 0, d: 8 },
]
const rep = (y: DebtYear, n: number): DebtYear[] => Array.from({ length: n }, () => y)
export const DEBT_PATH_A = debtPath(60, [...CRISIS_YEARS, ...rep({ r: 0.03, g: 0.02, d: 1 }, 10)])
export const DEBT_PATH_B = debtPath(60, [...CRISIS_YEARS, ...rep({ r: 0.02, g: 0.02, d: 1 }, 10)])
export const DEBT_PATH_C = debtPath(60, rep({ r: 0.03, g: 0.02, d: 1 }, 12))
