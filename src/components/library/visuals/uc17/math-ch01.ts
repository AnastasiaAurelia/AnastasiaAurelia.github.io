/** UC17 chapter 1 — pure maths for f1-1 … f1-4, i1-1 and i1-2 (movement/shift/rotation, the boatyard frontier). */

export type Pt = [number, number]

/* ───────────── f1-1: petrol demand, price effect and income effect ───────────── */

/** Invented model Q = 60 − 10P + 0.5Y (thousands of gallons per week). */
export const petrolQuantity = (p: number, y: number): number => 60 - 10 * p + 0.5 * y

/** Inverse demand P = (60 + 0.5Y − Q)/10. */
export const petrolPrice = (q: number, y: number): number => (60 + 0.5 * y - q) / 10

export const F11 = {
  A: [88.8, 2.12] as Pt,
  B: [91.2, 2.88] as Pt,
  C: [81.2, 2.88] as Pt,
  /** Observed change A→B, price effect A→C along L1 and income effect C→B. */
  observed: 2.4,
  priceEffect: -7.6,
  incomeEffect: 10,
}

/* ───────────── f1-2 / i1-1: the revenue line ───────────── */

export const REV_REF = { F: 150, p: 8, n: 20 } as const
export const REV_REF_R = REV_REF.F + REV_REF.p * REV_REF.n // 310
export const REV_TOP = 900

export const revenue = (F: number, p: number, n: number): number => F + p * n

export type RevenueClass = 'none' | 'movement' | 'shift' | 'rotation' | 'both'

export function classifyRevenue(F: number, p: number, n: number): RevenueClass {
  const dF = F !== REV_REF.F
  const dp = p !== REV_REF.p
  if (dF && dp) return 'both'
  if (dF) return 'shift'
  if (dp) return 'rotation'
  return n !== REV_REF.n ? 'movement' : 'none'
}

export const REV_CLASS_TEXT: Record<RevenueClass, string> = {
  none: 'No change from reference',
  movement: 'Movement along the line',
  shift: 'Shift',
  rotation: 'Rotation',
  both: 'Shift and rotation',
}

/* ───────────── f1-3 / i1-2: the boatyard frontier ───────────── */

export type PlantOrder = 'efficient' | 'wrong'

export const KAYAKS_MAX = 240
export const BOARDS_MAX = 210
/** Plants in the efficient order: [boards available, kayak cost per board]. */
export const PLANTS_EFFICIENT: { name: 'R' | 'Q' | 'P'; boards: number; cost: number }[] = [
  { name: 'R', boards: 60, cost: 0.5 },
  { name: 'Q', boards: 90, cost: 1 },
  { name: 'P', boards: 60, cost: 2 },
]

/** Kayaks left after b boards in the efficient order (lowest cost first). */
export const kayaksEfficient = (b: number): number => Math.max(0, KAYAKS_MAX - 0.5 * Math.min(b, 60) - 1 * Math.max(0, Math.min(b - 60, 90)) - 2 * Math.max(0, b - 150))

/** Kayaks left after b boards in the wrong order (highest cost first). */
export const kayaksWrong = (b: number): number => Math.max(0, KAYAKS_MAX - 2 * Math.min(b, 60) - 1 * Math.max(0, Math.min(b - 60, 90)) - 0.5 * Math.max(0, b - 150))

export const kayaksFor = (b: number, order: PlantOrder): number => (order === 'efficient' ? kayaksEfficient(b) : kayaksWrong(b))

/** Corner points of the two paths. */
export const FRONTIER_PTS: Pt[] = [[0, 240], [60, 210], [150, 120], [210, 0]]
export const WRONG_PTS: Pt[] = [[0, 240], [60, 120], [150, 30], [210, 0]]

/** Plant making the next board and the kayaks that board costs; `null` at the end of the frontier (b ≥ 210). */
export function marginal(b: number, order: PlantOrder): { plant: 'R' | 'Q' | 'P'; cost: number } | null {
  if (b >= BOARDS_MAX) return null
  const seq: { plant: 'R' | 'Q' | 'P'; cost: number }[] =
    order === 'efficient'
      ? [{ plant: 'R', cost: 0.5 }, { plant: 'Q', cost: 1 }, { plant: 'P', cost: 2 }]
      : [{ plant: 'P', cost: 2 }, { plant: 'Q', cost: 1 }, { plant: 'R', cost: 0.5 }]
  const i = b < 60 ? 0 : b < 150 ? 1 : 2
  return seq[i]
}

export interface BoatyardResult {
  kayaks: number
  frontier: number
  lost: number
  marginal: ReturnType<typeof marginal>
}

export function boatyard(b: number, order: PlantOrder): BoatyardResult {
  const kayaks = kayaksFor(b, order)
  const frontier = kayaksEfficient(b)
  return { kayaks, frontier, lost: frontier - kayaks, marginal: marginal(b, order) }
}
