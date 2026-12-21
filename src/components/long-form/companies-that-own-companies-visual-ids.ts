/**
 * Visual ids referenced by companies-that-own-companies.md, mapped to the number printed on the page
 * (figures and interactives share one sequence, in reading order).
 */
export const COMPANIES_THAT_OWN_COMPANIES_FIGURE_NUMBERS: Record<string, number> = {
  'holding-pyramid-diagram': 1,
  'kokudo-seibu-chain': 2,
  'ownership-chain-explorer': 3,
  'dividend-flow-simulator': 4,
  'tunneling-incentive-calculator': 5,
  'control-premium-chart': 6,
  'cross-holding-diagram': 7,
  'cross-shareholding-calculator': 8,
  'berkshire-capital-flow-diagram': 9,
  'reinvest-or-payout-calculator': 10,
  'liability-separation-calculator': 11,
}

export const COMPANIES_THAT_OWN_COMPANIES_VISUALS = Object.keys(COMPANIES_THAT_OWN_COMPANIES_FIGURE_NUMBERS)
