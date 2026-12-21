import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { InlineContent, ArticleBlock } from '@/components/long-form/article-blocks'
import { inlineText, matchInlineMath, parseArticle, parseInline, type Block, type Inline } from '../parse-article-markdown'
import invisibleForces from '../the-invisible-forces-that-run-the-world.md?raw'
import whyPeopleBuy from '../why-people-buy.md?raw'
import salaryMillionaire from '../you-will-earn-millions.md?raw'
import payPrice from '../your-pay-is-a-price.md?raw'
import businessResearch from '../business-research-from-first-principles.md?raw'
import bindingLink from '../the-binding-link.md?raw'
import capabilityToValue from '../from-capability-to-value.md?raw'
import controlPlane from '../the-control-plane-problem.md?raw'
import hiddenStructure from '../hidden-structure-of-work.md?raw'

const types = (nodes: Inline[]) => nodes.map((n) => n.type)
const maths = (nodes: Inline[]): string[] =>
  nodes.flatMap((n) => (n.type === 'math' ? [n.latex] : 'children' in n ? maths(n.children) : []))
const textOf = (nodes: Inline[]) => nodes.map((n) => (n.type === 'text' ? n.value : `<${n.type}>`)).join('')

function inlineNodesOf(markdown: string): Inline[][] {
  const all = (blocks: Block[]): Inline[][] =>
    blocks.flatMap((b) => {
      switch (b.type) {
        case 'paragraph':
          return [b.children]
        case 'list':
          return b.items
        case 'table':
          return [...b.header, ...b.rows.flat()]
        case 'callout':
          return [...(b.title ? [b.title] : []), ...all(b.blocks)]
        default:
          return []
      }
    })
  return parseArticle(markdown).flatMap((s) => all(s.blocks))
}
const articleMath = (markdown: string) => inlineNodesOf(markdown).flatMap(maths)

describe('inline math: tokenizer rules', () => {
  it('parses a simple $…$ span into a math node', () => {
    expect(parseInline('Let $G_t$ be the gap.')).toEqual([
      { type: 'text', value: 'Let ' },
      { type: 'math', latex: 'G_t' },
      { type: 'text', value: ' be the gap.' },
    ])
  })

  it('handles several spans, punctuation after the closer and backslash commands', () => {
    const nodes = parseInline('with $\\alpha \\in [0, 1)$, $t$; and ($P = MV/Y$).')
    expect(maths(nodes)).toEqual(['\\alpha \\in [0, 1)', 't', 'P = MV/Y'])
  })

  it('allows math that begins with a digit when the closer qualifies', () => {
    expect(maths(parseInline('costs $80+90 = 170$ hours'))).toEqual(['80+90 = 170'])
    expect(maths(parseInline('between $0.89$ and $1.2$ units'))).toEqual(['0.89', '1.2'])
  })

  it('an escaped \\$ inside math does not close the span', () => {
    expect(maths(parseInline('a price $p = \\$5$ here'))).toEqual(['p = \\$5'])
  })
})

describe('inline math: currency and prose are never math', () => {
  const plain = [
    'At $120 she pays, at $76 she declines.',
    'A range of $100–$200 per month.',
    'From $5/$10 to $1.2M or $3M.',
    'Marking $2.00 shirts up to $2.50 and down to $1.95.',
    'It costs $5, and the margin is $100.',
    'Each contact costs $5 and 2% buy, so CAC = $250.',
    'About US$ 40 and $ 50 with spaces.',
    'A trailing dollar $',
    'An unmatched $x opener.',
    'Space after opener $ x$ is not math.',
    'Space before closer $x $ is not math.',
    'A closer followed by a digit $x$5 is not math.',
    'Inline $$x$$ on a prose line is not display math.',
  ]
  it.each(plain)('%s', (s) => {
    const nodes = parseInline(s)
    expect(maths(nodes)).toEqual([])
    expect(inlineText(nodes)).toBe(s)
  })

  it('an escaped \\$ renders as a literal dollar and never opens math', () => {
    expect(parseInline('Price: \\$5 and \\$x\\$.')).toEqual([{ type: 'text', value: 'Price: $5 and $x$.' }])
  })

  it('a currency amount before real math does not swallow it', () => {
    const nodes = parseInline('Spend $250 per customer, so $L = m(1+d)/(1+d-r)$ must exceed it.')
    expect(maths(nodes)).toEqual(['L = m(1+d)/(1+d-r)'])
    expect(textOf(nodes)).toBe('Spend $250 per customer, so <math> must exceed it.')
  })
})

describe('inline math: interaction with other Markdown', () => {
  it('code spans keep dollars literal', () => {
    expect(parseInline('Use `$x$` in source.')).toEqual([
      { type: 'text', value: 'Use ' },
      { type: 'code', value: '$x$' },
      { type: 'text', value: ' in source.' },
    ])
  })

  it('an asterisk inside math neither opens nor closes italics', () => {
    const nodes = parseInline('*restart* at round $t^*$ and the gap $G_{t^*}$ is *new*.')
    expect(types(nodes)).toEqual(['em', 'text', 'math', 'text', 'math', 'text', 'em', 'text'])
    expect(maths(nodes)).toEqual(['t^*', 'G_{t^*}'])
  })

  it('math inside bold, italics and link text', () => {
    expect(maths(parseInline('**if $x > 0$** and *where $y$* and [see $z$](https://example.com)'))).toEqual(['x > 0', 'y', 'z'])
  })

  it('evidence labels and citations still parse next to math', () => {
    const nodes = parseInline('$T > R$ `[FORMAL MODEL]`')
    expect(types(nodes)).toEqual(['math', 'text', 'label'])
  })

  it('display math, fenced code, lists, tables and callouts', () => {
    const md = [
      '## Section',
      '',
      'Prose with $a$ and $100.',
      '',
      '$$',
      'S = q\\,V_1 - p',
      '$$',
      '',
      '```',
      'echo $HOME and $x$',
      '```',
      '',
      '- item with $b$',
      '- item costing $5',
      '',
      '| Var | Value |',
      '|---|---|',
      '| $c$ | $40 |',
      '',
      '> **Note**',
      '>',
      '> Callout with $d$.',
    ].join('\n')
    const blocks = parseArticle(md)[0].blocks
    expect(blocks.map((b) => b.type)).toEqual(['paragraph', 'math', 'code', 'list', 'table', 'callout'])
    expect(blocks[1]).toEqual({ type: 'math', latex: 'S = q\\,V_1 - p' })
    expect(blocks[2]).toEqual({ type: 'code', value: 'echo $HOME and $x$' })
    expect(articleMath(md)).toEqual(['a', 'b', 'c', 'd'])
  })

  it('inlineText keeps the source form, so ids and word counts are unchanged', () => {
    expect(inlineText(parseInline('Let $G_t$ be'))).toBe('Let $G_t$ be')
  })

  it('matchInlineMath respects the length cap and line breaks', () => {
    expect(matchInlineMath(`$${'x'.repeat(301)}$`, 0)).toBe(-1)
    expect(matchInlineMath('$a\nb$', 0)).toBe(-1)
    expect(matchInlineMath('$ab$', 0)).toBe(3)
  })
})

describe('inline math: rendering', () => {
  it('renders KaTeX inline with MathML for assistive technology', () => {
    const { container } = render(<InlineContent nodes={parseInline('Let $G_t$ be the gap.')} />)
    const span = container.querySelector('.article-math-inline')
    expect(span).toBeTruthy()
    expect(span?.querySelector('.katex')).toBeTruthy()
    expect(span?.querySelector('.katex-display')).toBeNull()
    expect(span?.querySelector('math annotation')?.textContent).toBe('G_t')
    expect(container.textContent).not.toContain('$G_t$')
  })

  it('malformed LaTeX renders a visible KaTeX error instead of throwing', () => {
    const { container } = render(<InlineContent nodes={parseInline('bad $\\frac{1}{$ here')} />)
    expect(container.querySelector('.katex-error')).toBeTruthy()
    expect(container.textContent).toContain('here')
  })

  it('author text inside math cannot inject HTML', () => {
    const { container } = render(
      <InlineContent nodes={parseInline('$<img src=x onerror=alert(1)>$ and $\\href{javascript:alert(1)}{x}$')} />,
    )
    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector('a')).toBeNull()
    expect(container.querySelector('script')).toBeNull()
  })

  it('display math still renders through MathBlock in display mode', () => {
    const { container } = render(<ArticleBlock block={{ type: 'math', latex: 'x^2' }} renderVisual={() => null} />)
    expect(container.querySelector('.katex-display')).toBeTruthy()
    expect(container.querySelector('.article-math-inline')).toBeNull()
  })
})

describe('inline math: real published articles', () => {
  it('The Invisible Forces That Run the World: all 107 authored inline spans parse as math', () => {
    const spans = articleMath(invisibleForces)
    expect(spans).toHaveLength(107)
    expect(spans.slice(0, 6)).toEqual(['G_t', 't', '\\alpha \\in [0, 1)', 't', '\\alpha', 'G_t = G_0 (1-\\alpha)^t'])
    expect(spans).toContain('80+90+120+100 = 390')
    expect(spans).toContain('\\dfrac{w_A h_1 (1+\\rho)}{w_B h_2 (1+\\rho)} = \\dfrac{w_A h_1}{w_B h_2}')
    // no span is a currency amount
    expect(spans.filter((s) => /^\d[\d,.]*[kKmMbB]?$/.test(s) && !['0.5', '0.89', '1.2'].includes(s))).toEqual([])
  })

  it('The Invisible Forces: the t* / G_{t*} passage is no longer garbled into italics', () => {
    const para = inlineNodesOf(invisibleForces).find((n) => maths(n).includes('t^*'))!
    expect(maths(para)).toEqual(expect.arrayContaining(['m', 't^*', 'G_{t^*}']))
    expect(inlineText(para)).toContain('round $t^*$ (an unanticipated news event')
  })

  it.each([
    ['why-people-buy', whyPeopleBuy, 'Equation 1 puts a number on "pay more"'],
    ['you-will-earn-millions', salaryMillionaire, ''],
    ['your-pay-is-a-price', payPrice, ''],
    ['business-research-from-first-principles', businessResearch, ''],
    ['the-binding-link', bindingLink, ''],
    ['from-capability-to-value', capabilityToValue, ''],
    ['the-control-plane-problem', controlPlane, ''],
    ['hidden-structure-of-work', hiddenStructure, ''],
  ])('%s: currency-only prose produces no inline math', (_slug, md, needle) => {
    expect(articleMath(md)).toEqual([])
    if (needle) expect(inlineNodesOf(md).map(inlineText).some((t) => t.includes(needle))).toBe(true)
  })

  it('Why People Buy: dollar amounts stay text exactly as written', () => {
    const t = inlineNodesOf(whyPeopleBuy).map(inlineText).join('\n')
    expect(t).toContain('V₁ = $120 to the buyer if')
    expect(t).toContain('The difference, $33, is the most this buyer will pay')
    expect(t).toContain('then CAC = $5 / 0.02 = $250.')
  })
})
