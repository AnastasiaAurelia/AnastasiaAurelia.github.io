/**
 * UC10 chapter 6 — pure mathematics for f6-1 (beer inventory), i6-1 (orders versus widgets), f6-3 (pipeline),
 * f6-4 / i6-2 (pump network) and f6-5 (call routing).
 */

/* ───────────── f6-1 ───────────── */

export const orderRate = (t: number) => (t < 4 ? 120 : 150)
export const DELIVERY = 100
/** Inventory of beer I(t) = 480 − 20 t on [0, 4], 400 − 50 (t − 4) on [4, 8]. */
export const beerInventory = (t: number) => (t <= 4 ? 480 - 20 * t : 400 - 50 * (t - 4))

/* ───────────── i6-1 ───────────── */

export interface I61State {
  w: number
  q: number
  r: number
}
export const I61_DEFAULT: I61State = { w: 20, q: 300, r: 18 }
export const I61_FIXED = { B0: 60, I0: 1000, R0: 500, p: 320, a: 330, weeks: 12, dollars: 12 }

export interface I61Result {
  weeks: number[]
  /** Correct backlog, clamped at 0 (a stock cannot be negative). */
  correct: number[]
  /** Correct backlog without the clamp (for the readouts). */
  correctRaw: number[]
  /** Backlog when the conversion is forgotten. */
  broken: number[]
  inventory: number[]
  raw: number[]
  fulfil: number
  net: number
  /** First week in which the correct backlog would be negative (it is empty from then on), or null. */
  emptiesInWeek: number | null
  coincide: boolean
  bookValue0: number
  bookValue8: number
}

export function i61(s: I61State): I61Result {
  const { B0, I0, R0, p, a, weeks, dollars } = I61_FIXED
  const fulfil = s.q / s.w
  const net = s.r - fulfil
  const correct = [B0]
  const correctRaw = [B0]
  const broken = [B0]
  const inventory = [I0]
  const raw = [R0]
  let emptiesInWeek: number | null = null
  for (let k = 0; k < weeks; k++) {
    const next = correct[k] + net
    correctRaw.push(correctRaw[k] + net)
    if (next < 0 && emptiesInWeek === null) emptiesInWeek = k + 1
    correct.push(Math.max(0, next))
    broken.push(broken[k] + s.r - s.q)
    inventory.push(inventory[k] + p - s.q)
    raw.push(raw[k] + a - p)
  }
  return {
    weeks: correct.map((_, k) => k),
    correct,
    correctRaw,
    broken,
    inventory,
    raw,
    fulfil,
    net,
    emptiesInWeek,
    coincide: s.w === 1,
    bookValue0: I0 * dollars,
    bookValue8: inventory[8] * dollars,
  }
}

/* ───────────── pump network (f6-4, i6-2) ───────────── */

export const PUMP_STOCKS = ['Reserve', 'Running', 'In PM', 'Broken', 'Under Repair'] as const
export type PumpStock = 0 | 1 | 2 | 3 | 4
export const PUMP_START = [300, 1500, 80, 40, 80]

/** Nine pipes with from/to as stock indexes in PUMP_STOCKS. */
export const PUMP_FLOWS: { name: string; from: PumpStock; to: PumpStock }[] = [
  { name: 'Putting in Service', from: 0, to: 1 },
  { name: 'Putting in Reserve', from: 1, to: 0 },
  { name: 'Reserve Sent to PM', from: 0, to: 2 },
  { name: 'Take Down for PM', from: 1, to: 2 },
  { name: 'Return to Service from PM', from: 2, to: 1 },
  { name: 'Break Down Rate', from: 1, to: 3 },
  { name: 'Repair Starts', from: 3, to: 4 },
  { name: 'Return to Service from Repair', from: 4, to: 1 },
  { name: 'Return to Reserve from Repair', from: 4, to: 0 },
]
export const PUMP_FLOW_DEFAULT = [36, 22, 8, 28, 30, 18, 16, 10, 6]
export const PUMP_CLOUD_DEFAULT = { purchase: 3, scrap: 1 }

export interface PumpResult {
  net: number[]
  after: number[]
  total: number
  sumNet: number
  availabilityNow: number
  availabilityAfter: number
  /** Stocks that would be negative after one week (indexes). */
  negative: number[]
}

/** Net change of each stock = inflows − outflows (purchase into Reserve, scrap out of Broken when `clouds` is given). */
export function pumpNetwork(flows: readonly number[], stocks: readonly number[] = PUMP_START, clouds?: { purchase: number; scrap: number }): PumpResult {
  const net = [0, 0, 0, 0, 0]
  PUMP_FLOWS.forEach((f, i) => {
    net[f.from] -= flows[i]
    net[f.to] += flows[i]
  })
  if (clouds) {
    net[0] += clouds.purchase
    net[3] -= clouds.scrap
  }
  const after = stocks.map((s, i) => s + net[i])
  const total = stocks.reduce((a, b) => a + b, 0)
  const totalAfter = after.reduce((a, b) => a + b, 0)
  return {
    net,
    after,
    total,
    sumNet: net.reduce((a, b) => a + b, 0),
    availabilityNow: total > 0 ? (stocks[0] + stocks[1]) / total : NaN,
    availabilityAfter: totalAfter > 0 ? (after[0] + after[1]) / totalAfter : NaN,
    negative: after.map((v, i) => (v < 0 ? i : -1)).filter((i) => i >= 0),
  }
}

/* ───────────── f6-3: product pipeline (Worked Example 6.4) ───────────── */

export const PIPELINE = {
  starts: [100, 60, 42, 33.6, 30.24],
  cancellations: [40, 18, 8.4, 3.36],
  retirement: 30.24,
  life: 5,
  productsOnMarket: 151.2,
}

/* ───────────── f6-5: call routing (Worked Example 6.6) ───────────── */

export const CALL_FLOWS = {
  incoming: 1000,
  selfService: 550,
  autoHangup: 150,
  agentRequest: 300,
  holdAbandon: 30,
  answer: 270,
  csrResolution: 162,
  escalation: 108,
  specialistResolution: 81,
  specialistUnresolved: 27,
}
/** Calls leaving to clouds unsatisfied: hang-up + abandonment + unresolved. */
export const CALLS_UNSATISFIED = CALL_FLOWS.autoHangup + CALL_FLOWS.holdAbandon + CALL_FLOWS.specialistUnresolved
/** Calls leaving to clouds in total. */
export const CALLS_TO_CLOUDS =
  CALL_FLOWS.selfService + CALL_FLOWS.autoHangup + CALL_FLOWS.holdAbandon + CALL_FLOWS.csrResolution + CALL_FLOWS.specialistResolution + CALL_FLOWS.specialistUnresolved
