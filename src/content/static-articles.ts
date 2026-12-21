import type { SanityArticleSummary } from '@/lib/sanity/types'

export const SEMICONDUCTOR_SYSTEMS_GUIDE_SLUG = 'semiconductor-systems-guide'

export const STATIC_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.semiconductor-systems-guide',
  title: 'Semiconductors, End to End: A Step-by-Step Guide',
  slug: SEMICONDUCTOR_SYSTEMS_GUIDE_SLUG,
  excerpt:
    'A step-by-step guide to semiconductors, from transistor basics and digital logic through RTL-to-GDS, wafer fabrication, packaging, HBM, chiplets, and real product development.',
  publishedAt: '2026-09-22',
  tags: ['Semiconductors', 'Hardware R&D', 'Systems Thinking'],
  category: 'Research',
  featured: false,
}

export const HIDDEN_STRUCTURE_SLUG = 'hidden-structure-of-work'

export const HIDDEN_STRUCTURE_SUBTITLE =
  'Power, strategy, information, and the relationships that make organizations move'

export const HIDDEN_STRUCTURE_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.hidden-structure-of-work',
  title: 'The Hidden Structure of Work',
  slug: HIDDEN_STRUCTURE_SLUG,
  excerpt:
    'Why org charts explain less than they seem to: a long-form synthesis of dependence, political skill, credibility, bargaining, information, reputation, and networks, ending in a diagnostic for real organizations and an account of where its models break.',
  publishedAt: '2026-09-23',
  tags: ['Organizations', 'Power', 'Strategy'],
  category: 'Research',
  featured: false,
}

export const CAPABILITY_VALUE_SLUG = 'from-capability-to-value'

export const CAPABILITY_VALUE_SUBTITLE =
  "How a language model's raw ability becomes work you can trust"

export const CAPABILITY_VALUE_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.from-capability-to-value',
  title: 'From Capability to Value',
  slug: CAPABILITY_VALUE_SLUG,
  excerpt:
    'One vague bug report followed through six layers (model, context, action, trust, learning, value), built from a Stanford architecture lecture and three practitioner talks, with every equation derived and every claim traced to its source.',
  // Publication edition date, aligned with the chapter source (Asia/Jakarta).
  publishedAt: '2026-09-25',
  tags: ['AI Systems', 'Agents', 'Transformers'],
  category: 'Research',
  featured: false,
}

export const BINDING_LINK_SLUG = 'the-binding-link'

export const BINDING_LINK_SUBTITLE = 'How a business compounds, and why most growth is borrowed'

export const BINDING_LINK_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.the-binding-link',
  title: 'The Binding Link',
  slug: BINDING_LINK_SLUG,
  excerpt:
    'Eighteen practitioner books on offers, demand, sales systems, operating cadence, persuasion, and leadership, resolved into one compounding loop in which only one link binds at a time — with the two debts that turn this quarter’s growth into next year’s constraint, and a diagnostic for finding your own.',
  publishedAt: '2026-09-27',
  tags: ['Business Systems', 'Growth', 'Operating Leadership'],
  category: 'Research',
  featured: false,
}

export const CONTROL_PLANE_SLUG = 'the-control-plane-problem'

export const CONTROL_PLANE_SUBTITLE = 'Why enterprise AI breaks in the system around the model'

export const CONTROL_PLANE_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.the-control-plane-problem',
  title: 'The Control Plane Problem',
  slug: CONTROL_PLANE_SLUG,
  excerpt:
    'Two Forrester reports on AI platforms and agentic architecture, read together, converge on the same claim from two independent directions: value has moved off the model and onto the system around it. The second-order finding is that the control plane — identity, policy, evaluation, observability — is sold as available infrastructure and run as an unfinished discipline.',
  publishedAt: '2026-09-28',
  tags: ['AI Platforms', 'Agentic AI', 'Enterprise Architecture'],
  category: 'Research',
  featured: false,
}


export const PROXIMA_BUNDLER_SLUG = 'proxima-bundler-guide'

export const PROXIMA_BUNDLER_SUBTITLE =
  'A screen-by-screen map of token metadata, wallet funding, launch modes, execution timing, and the line between coordination and manufactured market appearance'

export const PROXIMA_BUNDLER_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.proxima-bundler-guide',
  title: 'Inside a Token Launch Bundler',
  slug: PROXIMA_BUNDLER_SLUG,
  excerpt:
    'A beginner-first teardown of a Proxima launch demo: what the funder, holder wallets, Block-0, Organic mode, build status, and exit controls actually mean — plus where execution tooling becomes a market-structure risk.',
  publishedAt: '2026-10-06',
  tags: ['Solana', 'Web3 Infrastructure', 'Market Structure'],
  category: 'Research',
  featured: false,
}

export const BUSINESS_RESEARCH_SLUG = 'business-research-from-first-principles'

export const BUSINESS_RESEARCH_SUBTITLE =
  'How to ask better questions, evaluate evidence, understand markets, measure uncertainty, and make better decisions'

export const BUSINESS_RESEARCH_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.business-research-from-first-principles',
  title: 'Business Research from First Principles',
  slug: BUSINESS_RESEARCH_SLUG,
  excerpt:
    'A synthesis of forty-five books on problem framing, statistics and causal inference, market and competitive research, product feasibility, pricing and valuation, and decision science under uncertainty, resolved into one reusable research-to-decision method, six worked cases, and eight original figures.',
  publishedAt: '2026-12-14',
  tags: ['Business Research', 'Decision Science', 'Statistics'],
  category: 'Research',
  featured: false,
}

export const SALARY_MILLIONAIRE_SLUG = 'you-will-earn-millions'

export const SALARY_MILLIONAIRE_SUBTITLE =
  'The mathematics of turning an ordinary salary into lasting wealth, and what twelve books and a century of market data say about the parts the mathematics cannot promise'

export const SALARY_MILLIONAIRE_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.you-will-earn-millions',
  title: 'You Will Earn Millions. Will You Keep One?',
  slug: SALARY_MILLIONAIRE_SLUG,
  excerpt:
    'A median full-time salary passes nearly $5 million through your hands over a career. One derived equation, 59 replayed US careers, a Monte Carlo, an audit of famous compounding examples, and a close reading of the millionaire surveys show how much of it can stay, and in what currency.',
  publishedAt: '2026-12-20',
  tags: ['Personal Finance', 'Compounding', 'Investing'],
  category: 'Research',
  featured: false,
}

/** Code-backed editorial pages that live outside Sanity, newest first. */
export const PAY_PRICE_SLUG = 'your-pay-is-a-price'

export const PAY_PRICE_SUBTITLE =
  'The economics of personal value, pricing power and negotiation, and the mathematics of the money left on the table'

export const PAY_PRICE_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.your-pay-is-a-price',
  title: 'Your Pay Is a Price. Who Set It?',
  slug: PAY_PRICE_SLUG,
  excerpt:
    'A salary or a fee is not a measurement of worth but a price, set by three different forces: the buyer’s value, both sides’ alternatives, and the share each captures. Equations, ten books and 2026 data show how to tell which one is holding you back.',
  publishedAt: '2026-12-20',
  tags: ['Negotiation', 'Pricing', 'Labour Economics'],
  category: 'Research',
  featured: false,
}

/** Code-backed editorial pages that live outside Sanity, newest first. */
export const INVISIBLE_FORCES_SLUG = 'the-invisible-forces-that-run-the-world'

export const INVISIBLE_FORCES_SUBTITLE =
  'Why "the invisible hand" is the wrong number of hands: expectations, institutions, and power, named and modeled'

export const INVISIBLE_FORCES_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.the-invisible-forces-that-run-the-world',
  title: 'The Invisible Forces That Run the World',
  slug: INVISIBLE_FORCES_SLUG,
  excerpt:
    'Adam Smith\u2019s invisible hand is actually at least three separate mechanisms \u2014 expectations, institutions, and power \u2014 each with its own documented failure mode. Fifteen economists, five original interactive models, and two centuries of evidence.',
  publishedAt: '2026-12-20',
  tags: ['Economic Theory', 'Institutions', 'Game Theory'],
  category: 'Research',
  featured: false,
}

export const WHY_PEOPLE_BUY_SLUG = 'why-people-buy'

export const WHY_PEOPLE_BUY_SUBTITLE =
  "A 1925 psychologist's model of buying, rebuilt as a model of uncertainty, trust and repeat purchase, and the precise conditions under which honest selling pays"

export const WHY_PEOPLE_BUY_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.why-people-buy',
  title: 'Why People Buy: The Economics of the Second Sale',
  slug: WHY_PEOPLE_BUY_SLUG,
  excerpt:
    'A purchase is a forecast the buyer makes under uncertainty. Fifteen sales books from 1906\u20131935, rebuilt as models of trust, funnels, acquisition cost and customer value \u2014 and, inside a simple model, the exact condition under which honest selling beats high pressure.',
  publishedAt: '2026-12-21',
  tags: ['Sales', 'Behavioral Economics', 'Customer Value'],
  category: 'Research',
  featured: false,
}

export const MORE_THAN_ONE_THING_SLUG = 'knowing-more-than-one-thing'

export const MORE_THAN_ONE_THING_SUBTITLE =
  'Babbage showed why specialists are cheaper. The polymaths who built industries won anyway, by seeing complementarities and designing the division of labour.'

export const MORE_THAN_ONE_THING_SEO_DESCRIPTION =
  'Why combining skills pays only when they interact: Babbage\'s pin factory, complementarity, depth versus breadth, weakest links and the integrator.'

export const MORE_THAN_ONE_THING_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.knowing-more-than-one-thing',
  title: 'The Unfair Advantage of Knowing More Than One Thing: Specialists, Integrators and the Arithmetic of Combination',
  slug: MORE_THAN_ONE_THING_SLUG,
  excerpt:
    'Babbage showed why specialists are cheaper. The polymaths who built industries won anyway, by seeing complementarities and designing the division of labour.',
  publishedAt: '2026-12-21',
  tags: ["Specialization", "Organizations", "Innovation"],
  category: 'Research',
  featured: false,
}

export const WORKS_WITHOUT_YOU_SLUG = 'when-money-works-without-you'

export const WORKS_WITHOUT_YOU_SUBTITLE =
  'Passive income is the yield on an asset: what it costs to build, how fast it decays and how much upkeep it needs decide what it is worth.'

export const WORKS_WITHOUT_YOU_SEO_DESCRIPTION =
  'The economics of income that arrives without your hours: churn, lifetime value, first-copy costs, royalties, decaying content and the odds of failure.'

export const WORKS_WITHOUT_YOU_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.when-money-works-without-you',
  title: 'When Money Works Without You: The Economics of Assets That Earn While You Sleep',
  slug: WORKS_WITHOUT_YOU_SLUG,
  excerpt:
    'Passive income is the yield on an asset: what it costs to build, how fast it decays and how much upkeep it needs decide what it is worth.',
  publishedAt: '2026-12-21',
  tags: ["Passive Income", "Subscriptions", "Royalties"],
  category: 'Research',
  featured: false,
}

export const GETTING_AHEAD_SLUG = 'mathematics-of-getting-ahead'

export const GETTING_AHEAD_SUBTITLE =
  'Four popular books write down equations for getting ahead. Written out precisely, they show why the shape of an income matters, and what the slogans leave out.'

export const GETTING_AHEAD_SEO_DESCRIPTION =
  'The equations behind getting ahead: the cap of hours, units and margins, free entry, the Freedom Number, presale tests, skills and long-term games.'

export const GETTING_AHEAD_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.mathematics-of-getting-ahead',
  title: 'The Mathematics of Getting Ahead: Hours, Leverage and the Equations Behind an Income',
  slug: GETTING_AHEAD_SLUG,
  excerpt:
    'Four popular books write down equations for getting ahead. Written out precisely, they show why the shape of an income matters, and what the slogans leave out.',
  publishedAt: '2026-12-21',
  tags: ["Entrepreneurship", "Leverage", "Decision Making"],
  category: 'Research',
  featured: false,
}

export const OWN_BANK_SLUG = 'your-own-bank'

export const OWN_BANK_SUBTITLE =
  'Taking \'you finance everything you buy\' seriously: what a policy loan costs, how cash value is built, and what banks can do that people cannot.'

export const OWN_BANK_SEO_DESCRIPTION =
  'An interactive look at \'infinite banking\': what a policy loan costs, how cash value is built, what banks can do that people cannot, and liquidity.'

export const OWN_BANK_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.your-own-bank',
  title: 'What If You Were Your Own Bank? The Arithmetic of Borrowing From Yourself',
  slug: OWN_BANK_SLUG,
  excerpt:
    'Taking \'you finance everything you buy\' seriously: what a policy loan costs, how cash value is built, and what banks can do that people cannot.',
  publishedAt: '2026-12-21',
  tags: ["Personal Finance", "Insurance", "Banking"],
  category: 'Research',
  featured: false,
}

export const OWNERSHIP_CHAIN_SLUG = 'companies-that-own-companies'

export const OWNERSHIP_CHAIN_SUBTITLE =
  'From Japan\'s zaibatsu to Berkshire Hathaway: the arithmetic of ownership chains, dividends, cross-holdings, tunnelling, tax deferral and limited liability.'

export const OWNERSHIP_CHAIN_SEO_DESCRIPTION =
  'How holding companies separate control from ownership, cash from owners and risk between companies, with models of chains, deferral and tunnelling.'

export const OWNERSHIP_CHAIN_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.companies-that-own-companies',
  title: 'Control Multiplied, Ownership Divided: Why the Wealthy Own Companies That Own Companies',
  slug: OWNERSHIP_CHAIN_SLUG,
  excerpt:
    'From Japan\'s zaibatsu to Berkshire Hathaway: the arithmetic of ownership chains, dividends, cross-holdings, tunnelling, tax deferral and limited liability.',
  publishedAt: '2026-12-21',
  tags: ["Corporate Finance", "Holding Companies", "Governance"],
  category: 'Research',
  featured: false,
}

export const BORROWED_BELIEF_SLUG = 'borrowed-belief'

export const BORROWED_BELIEF_SUBTITLE =
  'Why a boom built on credit ends in years of repayment: six models of valuation, margin, crash risk, collateral, insolvency and the savings nobody borrows.'

export const BORROWED_BELIEF_SEO_DESCRIPTION =
  'Why a boom built on credit ends in years of repayment: interactive models of valuation, margin, crash risk, collateral loops and balance-sheet recessions.'

export const BORROWED_BELIEF_ARTICLE_SUMMARY: SanityArticleSummary = {
  _id: 'static.borrowed-belief',
  title: 'Borrowed Belief: The Mathematics of Bubbles, and Why the Debt Outlives the Price',
  slug: BORROWED_BELIEF_SLUG,
  excerpt:
    'Why a boom built on credit ends in years of repayment: six models of valuation, margin, crash risk, collateral, insolvency and the savings nobody borrows.',
  publishedAt: '2026-12-21',
  tags: ["Financial History", "Leverage", "Bubbles"],
  category: 'Research',
  featured: false,
}

export const STATIC_ARTICLE_SUMMARIES: SanityArticleSummary[] = [
  MORE_THAN_ONE_THING_ARTICLE_SUMMARY,
  WORKS_WITHOUT_YOU_ARTICLE_SUMMARY,
  GETTING_AHEAD_ARTICLE_SUMMARY,
  OWN_BANK_ARTICLE_SUMMARY,
  OWNERSHIP_CHAIN_ARTICLE_SUMMARY,
  BORROWED_BELIEF_ARTICLE_SUMMARY,
  WHY_PEOPLE_BUY_ARTICLE_SUMMARY,
  INVISIBLE_FORCES_ARTICLE_SUMMARY,
  PAY_PRICE_ARTICLE_SUMMARY,
  SALARY_MILLIONAIRE_ARTICLE_SUMMARY,
  BUSINESS_RESEARCH_ARTICLE_SUMMARY,
  PROXIMA_BUNDLER_ARTICLE_SUMMARY,
  CONTROL_PLANE_ARTICLE_SUMMARY,
  BINDING_LINK_ARTICLE_SUMMARY,
  CAPABILITY_VALUE_ARTICLE_SUMMARY,
  HIDDEN_STRUCTURE_ARTICLE_SUMMARY,
  STATIC_ARTICLE_SUMMARY,
]
