/**
 * TypeScript port of Article 03's reference models (articles/03-economic-theory/verification/model.py).
 * Every function here has a Python twin; parity is tested from a fixture written by
 * articles/03-economic-theory/verification/make_parity_fixture.py (see
 * src/lib/__tests__/fixtures/economic-forces-parity.json and the corresponding .test.ts).
 * Keep formulas and domain checks byte-for-byte equivalent to model.py -- do not "improve" one
 * side without the other, or parity testing becomes meaningless.
 */

// --------------------------------------------------------------- 1. Kirzner/Shackle: arbitrage
export interface ArbitrageRound {
  gapBefore: number
  profitCaptured: number
  gapAfter: number
}

// `profitCaptured` is the portion of the price gap closed this round, NOT a literal realized-
// profit forecast (ignores transaction costs, competing entrants, execution risk -- see
// model.py::arbitrage_round for the full scope note, Python being this module's documentation
// source of truth). alertness=0 is a real, well-defined case: the gap never closes at all.
export function arbitrageRound(gap: number, alertness: number): ArbitrageRound {
  if (gap < 0) throw new Error('gap must be >= 0; pass abs(price difference)')
  if (!(alertness >= 0 && alertness < 1)) throw new Error('alertness must be in [0, 1)')
  const captured = gap * alertness
  return { gapBefore: gap, profitCaptured: captured, gapAfter: gap - captured }
}

export function arbitragePath(
  gap0: number,
  alertness: number,
  rounds: number,
  shockRound = -1,
  shockMultiplier = 1.0,
): ArbitrageRound[] {
  if (rounds < 0) throw new Error('rounds must be >= 0')
  if (shockMultiplier < 0) throw new Error('shockMultiplier must be >= 0')
  let gap = gap0
  const path: ArbitrageRound[] = []
  for (let t = 0; t < rounds; t++) {
    if (t === shockRound) gap *= shockMultiplier
    const r = arbitrageRound(gap, alertness)
    path.push(r)
    gap = r.gapAfter
  }
  return path
}

// ------------------------------------------------ 2. Thornton/Brunner & Meltzer: confidence
export function velocity(confidence: number, vMin = 2.0, vMax = 8.0): number {
  if (!(confidence >= 0 && confidence <= 1)) throw new Error('confidence must be in [0, 1]')
  if (!(vMax > vMin && vMin >= 0)) throw new Error('require vMax > vMin >= 0')
  return vMin + (vMax - vMin) * confidence
}

export function priceLevel(
  baseMoney: number,
  confidence: number,
  realOutput: number,
  vMin = 2.0,
  vMax = 8.0,
): number {
  if (!(baseMoney > 0 && realOutput > 0)) throw new Error('baseMoney and realOutput must be > 0')
  return (baseMoney * velocity(confidence, vMin, vMax)) / realOutput
}

export interface PanicComparison {
  priceBeforePanic: number
  priceAfterPanicHoldSteady: number
  priceAfterPanicAndContraction: number
  contractionMakesItWorse: boolean
}

export function panicContractionComparison(
  baseMoney: number,
  realOutput: number,
  confidenceBefore: number,
  confidenceAfter: number,
  contractionFraction: number,
): PanicComparison {
  if (!(contractionFraction >= 0 && contractionFraction < 1)) {
    throw new Error('contractionFraction must be in [0, 1)')
  }
  const pHold = priceLevel(baseMoney, confidenceAfter, realOutput)
  const pContract = priceLevel(baseMoney * (1 - contractionFraction), confidenceAfter, realOutput)
  const pStart = priceLevel(baseMoney, confidenceBefore, realOutput)
  return {
    priceBeforePanic: pStart,
    priceAfterPanicHoldSteady: pHold,
    priceAfterPanicAndContraction: pContract,
    contractionMakesItWorse: pContract < pHold,
  }
}

// --------------------------------------------------------- 3. Ostrom: commons sanction regime
const COMMONS_EQUILIBRIUM_EPS = 1e-9

export type CommonsEquilibriumRegime =
  | 'defection_dominant'
  | 'cooperation_dominant'
  | 'indifferent'
  | 'mixed_no_pure_dominant_strategy'

export interface CommonsEquilibrium {
  payoffCooperateCooperate: number
  payoffDefectDefect: number
  payoffDefectVsCooperator: number
  payoffCooperatorVsDefector: number
  equilibriumRegime: CommonsEquilibriumRegime
  defectionDominant: boolean
  accuracyMargin: number
  accuracyThresholdNeeded: number
  sanctionsFlipEquilibrium: boolean
}

export function commonsEquilibrium(
  errorRate: number,
  catchRate: number,
  R = 10.0,
  T = 11.0,
  S = -1.0,
  P = 0.0,
  penalty = 2.0,
): CommonsEquilibrium {
  for (const [name, v] of [
    ['errorRate', errorRate],
    ['catchRate', catchRate],
  ] as const) {
    if (!(v >= 0 && v <= 1)) throw new Error(`${name} must be in [0, 1]`)
  }
  if (penalty < 0) throw new Error('penalty must be >= 0')
  if (!(T > R && R > P && P > S)) throw new Error('require T > R > P > S for a genuine dilemma')
  const cc = R - errorRate * penalty
  const dd = P - catchRate * penalty
  const dc = T - catchRate * penalty
  const cd = S - errorRate * penalty
  // Corrected after independent review: three regimes, not two -- an exact tie at the threshold
  // must classify as "indifferent", not silently fall into "cooperation_dominant" as the
  // complement of a failed strict inequality (the bug the previous version had). The two payoff
  // comparisons (dc vs cc, dd vs cd) are checked directly rather than assuming a single scalar
  // threshold always governs both -- that single-threshold shortcut only holds when T-R == P-S,
  // which is a property of this book's own R/T/S/P baseline, not a general law (see
  // model.py::commons_equilibrium's docstring for the full derivation).
  const diffVsCooperator = dc - cc
  const diffVsDefector = dd - cd
  let regime: CommonsEquilibriumRegime
  if (diffVsCooperator > COMMONS_EQUILIBRIUM_EPS && diffVsDefector > COMMONS_EQUILIBRIUM_EPS) {
    regime = 'defection_dominant'
  } else if (diffVsCooperator < -COMMONS_EQUILIBRIUM_EPS && diffVsDefector < -COMMONS_EQUILIBRIUM_EPS) {
    regime = 'cooperation_dominant'
  } else if (
    Math.abs(diffVsCooperator) <= COMMONS_EQUILIBRIUM_EPS &&
    Math.abs(diffVsDefector) <= COMMONS_EQUILIBRIUM_EPS
  ) {
    regime = 'indifferent'
  } else {
    regime = 'mixed_no_pure_dominant_strategy'
  }
  const margin = catchRate - errorRate
  const threshold = penalty > 0 ? (T - R) / penalty : Infinity
  return {
    payoffCooperateCooperate: cc,
    payoffDefectDefect: dd,
    payoffDefectVsCooperator: dc,
    payoffCooperatorVsDefector: cd,
    equilibriumRegime: regime,
    defectionDominant: regime === 'defection_dominant',
    accuracyMargin: margin,
    accuracyThresholdNeeded: threshold,
    sanctionsFlipEquilibrium: regime === 'cooperation_dominant',
  }
}

// ------------------------------------------------------- 4. Pareto vs. Commons: Edgeworth box
export function cobbDouglasMrs(x: number, y: number, a: number): number {
  if (!(a > 0 && a < 1)) throw new Error('a must be in (0, 1)')
  if (!(x > 0 && y > 0)) throw new Error('x and y must be > 0 (interior allocation)')
  return (a / (1 - a)) * (y / x)
}

// Every point on this curve is Pareto EFFICIENT by construction; efficiency is not the same
// question as whether a split is fair -- see model.py::contract_curve_point's docstring.
// Interior-only (xA strictly between 0 and totalX): the boundary needs a different,
// inequality-based condition this module does not implement.
export function contractCurvePoint(
  xA: number,
  totalX: number,
  totalY: number,
  a: number,
  b: number,
): number {
  if (!(a > 0 && a < 1 && b > 0 && b < 1)) throw new Error('a and b must be in (0, 1)')
  if (!(totalX > 0 && totalY > 0)) throw new Error('totalX and totalY must be > 0')
  if (!(xA > 0 && xA < totalX)) throw new Error('xA must be strictly between 0 and totalX')
  const k = (b * (1 - a)) / ((1 - b) * a)
  const denom = totalX - xA + k * xA
  return (k * xA * totalY) / denom
}

// ------------------------------------------------- 5. Ricardo -> Emmanuel: trade and wages
export interface RicardoGains {
  totalHoursBeforeSpecialization: number
  totalHoursAfterSpecialization: number
  hoursSaved: number
  aSpecializesIn: 'wine' | 'cloth'
}

export function ricardoGains(
  wineA: number,
  clothA: number,
  wineB: number,
  clothB: number,
): RicardoGains {
  for (const [name, v] of [
    ['wineA', wineA],
    ['clothA', clothA],
    ['wineB', wineB],
    ['clothB', clothB],
  ] as const) {
    if (v <= 0) throw new Error(`${name} must be > 0`)
  }
  const totalBefore = wineA + clothA + wineB + clothB
  const aSpecializesIn: 'wine' | 'cloth' = wineA / clothA < wineB / clothB ? 'wine' : 'cloth'
  const totalAfter =
    aSpecializesIn === 'wine' ? 2 * wineA + 2 * clothB : 2 * clothA + 2 * wineB
  return {
    totalHoursBeforeSpecialization: totalBefore,
    totalHoursAfterSpecialization: totalAfter,
    hoursSaved: totalBefore - totalAfter,
    aSpecializesIn,
  }
}

export interface UnequalExchangeTerms {
  priceA: number
  priceB: number
  marketExchangeRatioBPerA: number
  equalWageExchangeRatioBPerA: number
  wageDrivenDistortion: number
}

// SIMPLIFIED pedagogical model inspired by Emmanuel's qualitative mechanism (B34), NOT his full
// multi-sector unequal-exchange theory. Uses an EQUAL-MARKUP assumption (profitMargin identical
// in both countries), which is not the same as the classical equal-rate-of-return-on-capital
// assumption Emmanuel's own transformation-problem analysis actually uses. The wageA==wageB case
// is simply the boundary where this function's own wage-driven-distortion term vanishes -- it is
// not a claim that Ricardo's theory requires equal wages, nor that Ricardo is "nested inside"
// Emmanuel's theory as a special case. See model.py::unequal_exchange_terms for the full note.
export function unequalExchangeTerms(
  hoursGood1: number,
  hoursGood2: number,
  wageA: number,
  wageB: number,
  profitMargin: number,
): UnequalExchangeTerms {
  for (const [name, v] of [
    ['hoursGood1', hoursGood1],
    ['hoursGood2', hoursGood2],
    ['wageA', wageA],
    ['wageB', wageB],
  ] as const) {
    if (v <= 0) throw new Error(`${name} must be > 0`)
  }
  if (profitMargin <= -1) throw new Error('profitMargin must be > -1')
  const priceA = wageA * hoursGood1 * (1 + profitMargin)
  const priceB = wageB * hoursGood2 * (1 + profitMargin)
  const priceRatio = priceA / priceB
  const laborRatio = hoursGood1 / hoursGood2
  return {
    priceA,
    priceB,
    marketExchangeRatioBPerA: priceRatio,
    equalWageExchangeRatioBPerA: laborRatio,
    wageDrivenDistortion: priceRatio / laborRatio,
  }
}
