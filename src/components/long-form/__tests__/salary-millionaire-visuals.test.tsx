import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { SalaryMillionaireCover, SalaryMillionaireVisual } from '../salary-millionaire-visuals'
import { SALARY_MILLIONAIRE_VISUALS } from '../salary-millionaire-visual-ids'

const figure = (n: number | string) => document.querySelector(`figure[data-figure-number="${n}"]`) as HTMLElement

describe('salary-millionaire visuals', () => {
  it('renders every figure id with a numbered caption and no crash', () => {
    for (const id of SALARY_MILLIONAIRE_VISUALS) {
      const { container, unmount } = render(<SalaryMillionaireVisual id={id} />)
      expect(container.querySelector('figure.article-figure')).not.toBeNull()
      expect(container.querySelector('figcaption')?.textContent).toMatch(/(Figure|Interactive) \d/)
      unmount()
    }
  })

  it('salary lab: baseline matches the article and responds to inputs', () => {
    render(<SalaryMillionaireVisual id="lab" />)
    const lab = figure(3)
    expect(within(lab).getAllByText('Year 28').length).toBeGreaterThan(0)
    expect(within(lab).getAllByText('Year 40').length).toBeGreaterThan(0)
    // 10% savings: no real million (article table)
    const rate = within(lab).getByLabelText('Share of pay you invest (%)')
    fireEvent.change(rate, { target: { value: '10' } })
    fireEvent.blur(rate, { target: { value: '10' } })
    expect(within(lab).getAllByText('Not reached').length).toBeGreaterThan(0)
    expect(within(lab).getAllByText('Year 33').length).toBeGreaterThan(0)
    // invalid input is rejected (value stays 10%)
    fireEvent.change(rate, { target: { value: 'abc' } })
    fireEvent.blur(rate, { target: { value: 'abc' } })
    expect(within(lab).getAllByText('Year 33').length).toBeGreaterThan(0)
    // zero savings
    fireEvent.change(rate, { target: { value: '0' } })
    fireEvent.blur(rate, { target: { value: '0' } })
    expect(within(lab).getByText(/nothing compounds/)).toBeInTheDocument()
    // reset
    fireEvent.click(within(lab).getByText('Reset to defaults'))
    expect(within(lab).getAllByText('Year 28').length).toBeGreaterThan(0)
  })

  it('savings-rate figure: 15% at 4.5% real and 4% withdrawal = 45.4 years; clamps out-of-range input', () => {
    render(<SalaryMillionaireVisual id="fi" />)
    const fig = figure(4)
    expect(within(fig).getByText('45.4')).toBeInTheDocument()
    const s = within(fig).getByLabelText('Savings rate (%)')
    fireEvent.blur(s, { target: { value: '500' } })
    expect(within(fig).getByText('80% of pay')).toBeInTheDocument()
  })

  it('history replay: median and worst case match the article (15%, all stocks, 40 years)', () => {
    render(<SalaryMillionaireVisual id="history" />)
    const fig = figure(5)
    expect(within(fig).getByText('18.4×')).toBeInTheDocument()
    expect(within(fig).getByText('30.9×')).toBeInTheDocument()
    expect(within(fig).getByText('53.7×')).toBeInTheDocument()
  })

  it('Monte Carlo: about 60% of careers reach a real million at defaults', () => {
    render(<SalaryMillionaireVisual id="uncertainty" />)
    expect(within(figure(6)).getByText('60%')).toBeInTheDocument()
  })

  it('fee leak: 1% fee costs 20.0% of a 40-year balance', () => {
    render(<SalaryMillionaireVisual id="fees" />)
    expect(within(figure(7)).getByText('20.0%')).toBeInTheDocument()
    expect(within(figure(7)).getByText('1.1%')).toBeInTheDocument()
  })

  it('wealth yardstick classifies by ratio', () => {
    render(<SalaryMillionaireVisual id="benchmark" />)
    const fig = figure(8)
    const nw = within(fig).getByLabelText('Your net worth (USD)')
    fireEvent.blur(nw, { target: { value: '2000000' } })
    expect(within(fig).getByText(/Prodigious accumulator/)).toBeInTheDocument()
    fireEvent.blur(nw, { target: { value: '0' } })
    expect(within(fig).getByText(/Under accumulator/)).toBeInTheDocument()
  })

  it('unknown ids render nothing', () => {
    const { container } = render(<SalaryMillionaireVisual id="nope" />)
    expect(container.innerHTML).toBe('')
    expect(screen.queryByRole('figure')).toBeNull()
  })

  it('cover: original data-driven illustration with an accessible description', () => {
    const { container } = render(<SalaryMillionaireCover />)
    const svg = container.querySelector('svg[role="img"]') as SVGElement
    expect(svg).not.toBeNull()
    expect(container.querySelector('desc')?.textContent).toMatch(/\$4,830,506.*\$1,024,367/s)
    expect(container.querySelectorAll('rect.fill-accent')).toHaveLength(40)
  })
})
