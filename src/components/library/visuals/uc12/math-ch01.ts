/**
 * Pure maths for UC12 chapter 1 (figures f1-1, f1-2, i1-1, i1-2). No React; every number is checked against the
 * chapter's Python verification in ../__tests__/uc12-ch01-math.test.ts.
 */

type Pt = [number, number]

/* ───────────── f1-1: leverage and return on equity ───────────── */

/** Leverage L = 1/m (asset price over own cash). */
export const leverage = (m: number): number => 1 / m

/** Return on equity after a price fall `fall` (house price 100, loan 100(1 − m), no interest): −fall/m. */
export const roeAfterFall = (m: number, fall = 0.04): number => -fall / m

export const F11_MARGIN_RANGE: [number, number] = [0.02, 0.3]
export const F11_FALL = 0.04
export const F11_BUYERS = [
  { name: 'Alice', m: 0.2 },
  { name: 'Ben', m: 0.1 },
  { name: 'Cara', m: 0.03 },
] as const

/* ───────────── eight-buyer, eight-seller market (f1-2, i1-2) ───────────── */

export const BUYER_VALUES = [46, 41, 37, 33, 28, 24, 19, 15] as const
export const SELLER_COSTS = [8, 12, 17, 21, 26, 31, 35, 42] as const

const sum = (a: readonly number[]) => a.reduce((s, v) => s + v, 0)

/** Demand staircase through the corner points (0, v1) → (1, v1) → (1, v2) → … → (n, vn) → (n, 0). */
export function demandStairs(values: readonly number[]): Pt[] {
  const pts: Pt[] = []
  values.forEach((v, i) => {
    pts.push([i, v], [i + 1, v])
  })
  pts.push([values.length, 0])
  return pts
}

/** Supply staircase: (0, 0) → (0, c1) → (1, c1) → (1, c2) → … → (n, cn). */
export function supplyStairs(costs: readonly number[]): Pt[] {
  const pts: Pt[] = [[0, 0]]
  costs.forEach((c, i) => {
    pts.push([i, c], [i + 1, c])
  })
  return pts
}

/** Staircase path of heights over quantities 0..q (flat from k − 1 to k at height h_k). */
export function stairPath(heights: readonly number[], q: number): Pt[] {
  const pts: Pt[] = []
  for (let k = 0; k < q; k++) pts.push([k, heights[k]], [k + 1, heights[k]])
  return pts
}

/** Closed polygon of the area between the demand and supply staircases for quantities 0..q (area = Σ (r_k − c_k)). */
export function gainsPolygon(buyers: readonly number[], sellers: readonly number[], q: number): Pt[] {
  if (q <= 0) return []
  return [...stairPath(buyers, q), ...stairPath(sellers, q).reverse()]
}

export interface MarketAt {
  /** Buyers with value ≥ p (weak inequality). */
  demand: number
  /** Sellers with cost ≤ p. */
  supply: number
  volume: number
  /** D − S. */
  excess: number
  /** Best-case gains: sum of the V highest values among willing buyers minus the V lowest costs among willing sellers. */
  gains: number
  state: 'excess demand' | 'excess supply' | 'market clears'
}

/** Market at price p for sorted (or unsorted) value / cost lists. */
export function marketAt(p: number, buyers: readonly number[] = BUYER_VALUES, sellers: readonly number[] = SELLER_COSTS): MarketAt {
  const eps = 1e-9
  const willingB = buyers.filter((v) => v >= p - eps).sort((a, b) => b - a)
  const willingS = sellers.filter((c) => c <= p + eps).sort((a, b) => a - b)
  const demand = willingB.length
  const supply = willingS.length
  const volume = Math.min(demand, supply)
  const gains = sum(willingB.slice(0, volume)) - sum(willingS.slice(0, volume))
  const excess = demand - supply
  return { demand, supply, volume, excess, gains, state: excess > 0 ? 'excess demand' : excess < 0 ? 'excess supply' : 'market clears' }
}

/** Largest possible total gains from trade (all efficient trades): 101 for the chapter's market. */
export function maxGains(buyers: readonly number[] = BUYER_VALUES, sellers: readonly number[] = SELLER_COSTS): number {
  const b = [...buyers].sort((x, y) => y - x)
  const s = [...sellers].sort((x, y) => x - y)
  let g = 0
  for (let k = 0; k < Math.min(b.length, s.length) && b[k] >= s[k]; k++) g += b[k] - s[k]
  return g
}

/* ───────────── i1-1: margin and the toy collateral model ───────────── */

export const COLLATERAL = { S: 100, v: 1, W: 10, f: 0.4 } as const
export const MARGIN_RANGE: [number, number] = [0.02, 0.5]
export const MARGIN_DEFAULT = 0.1

export interface CollateralState {
  m: number
  price: number
  leverage: number
  capacity: number
  heldByOptimists: number
  heldByOthers: number
}

/** p(m) = max{f, min{v, W/(mS)}}; optimists' capacity W/m; units held q_o = min{S, capacity/p}. */
export function collateral(m: number): CollateralState {
  const { S, v, W, f } = COLLATERAL
  const price = Math.max(f, Math.min(v, W / (m * S)))
  const capacity = W / m
  const qo = Math.min(S, capacity / price)
  return { m, price, leverage: 1 / m, capacity, heldByOptimists: qo, heldByOthers: S - qo }
}

export const collateralPrice = (m: number): number => collateral(m).price

/** Percent change of the price relative to the default margin (m = 0.10). */
export function priceChangePct(m: number): number {
  const p0 = collateralPrice(MARGIN_DEFAULT)
  return 100 * (collateralPrice(m) / p0 - 1)
}

/** Sampled curve p(m) on the margin range (with the two kinks inserted exactly). */
export function collateralCurve(n = 240): Pt[] {
  const [a, b] = MARGIN_RANGE
  const ms = new Set<number>()
  for (let i = 0; i <= n; i++) ms.add(a + ((b - a) * i) / n)
  ms.add(0.1)
  ms.add(0.25)
  return [...ms].sort((x, y) => x - y).map((m) => [m, collateralPrice(m)] as Pt)
}
