import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { ControlGrid, SliderField, StatGrid, fmtUsd } from '../chart-kit'

function Harness({ initial = 250000 }: { initial?: number }) {
  const [v, setV] = useState(initial)
  return (
    <ControlGrid>
      <SliderField label="Your net worth" value={v} min={-200000} max={5000000} step={5000} onChange={setV} format={fmtUsd} unit="USD" />
      <output data-testid="value">{v}</output>
    </ControlGrid>
  )
}

describe('SliderField layout contract', () => {
  it('shows the value once (editable field only, no duplicate read-only badge)', () => {
    const { container } = render(<Harness />)
    const field = container.querySelector('.slider-field') as HTMLElement
    expect(field.textContent).not.toContain('$250,000') // the old redundant badge
    expect(screen.getByLabelText('Your net worth (USD)')).toHaveValue('250,000')
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '$250,000')
  })

  it('binds the unit inside the field group and sizes the field for the widest value', () => {
    const { container } = render(<Harness />)
    const group = container.querySelector('.calc-field') as HTMLElement
    expect(group.querySelector('.calc-field-unit')?.textContent).toBe('USD')
    const input = group.querySelector('input') as HTMLInputElement
    // widest = "5,000,000" (9 chars) -> 10ch
    expect(input.style.width).toBe('10ch')
  })

  it('accepts grouped typed values, clamps, and ignores a blank commit', () => {
    render(<Harness />)
    const input = screen.getByLabelText('Your net worth (USD)')
    fireEvent.blur(input, { target: { value: '1,000,000' } })
    expect(screen.getByTestId('value').textContent).toBe('1000000')
    fireEvent.blur(input, { target: { value: '' } })
    expect(screen.getByTestId('value').textContent).toBe('1000000')
    fireEvent.blur(input, { target: { value: '99999999' } })
    expect(screen.getByTestId('value').textContent).toBe('5000000')
  })

  it('grids are container-query based, not viewport based', () => {
    const { container } = render(
      <>
        <ControlGrid>
          <span />
        </ControlGrid>
        <StatGrid cols={4}>
          <span />
        </StatGrid>
      </>,
    )
    const html = container.innerHTML
    expect(html).toContain('@container')
    expect(html).toMatch(/@min-\[36rem\]:grid-cols-2/)
    expect(html).toMatch(/@min-\[60rem\]:grid-cols-3/)
    expect(html).not.toMatch(/\b(sm|md|lg):grid-cols/)
  })
})
