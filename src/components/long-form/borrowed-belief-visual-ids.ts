/**
 * Visual ids referenced by borrowed-belief.md, mapped to the number printed on the page
 * (figures and interactives share one sequence, in reading order).
 */
export const BORROWED_BELIEF_FIGURE_NUMBERS: Record<string, number> = {
  'bubble-anatomy-diagram': 1,
  'implied-growth-calculator': 2,
  'margin-ladder-diagram': 3,
  'margin-leverage-calculator': 4,
  'crash-hazard-fan': 5,
  'crash-hazard-explorer': 6,
  'collateral-loop-simulator': 7,
  'peak-to-trough-chart': 8,
  'balance-sheet-asymmetry-diagram': 9,
  'deleveraging-clock': 10,
  'koo-leakage-staircase': 11,
  'balance-sheet-recession-simulator': 12,
}

export const BORROWED_BELIEF_VISUALS = Object.keys(BORROWED_BELIEF_FIGURE_NUMBERS)
