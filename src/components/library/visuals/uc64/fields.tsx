import { useId, useState, type ReactNode } from 'react'

/**
 * Slider + editable number field for a quantity whose typed values are VALIDATED instead of clamped: a value outside
 * [lo, hi] is rejected with `message`, and the previous value is kept (used for probabilities, where 0 would give an
 * infinite loss). The range input runs from `sliderMin` to `hi`; the text field accepts anything in [lo, hi].
 */
export function ValidatedField({
  label,
  value,
  lo,
  hi,
  sliderMin = lo,
  step,
  message,
  onChange,
  decimals = 3,
}: {
  label: string
  value: number
  lo: number
  hi: number
  sliderMin?: number
  step: number
  message: string
  onChange: (v: number) => void
  decimals?: number
}) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [bad, setBad] = useState(false)
  const text = (v: number) => String(Number(v.toFixed(decimals)))
  const commit = (raw: string) => {
    const v = Number(raw.trim())
    if (raw.trim() !== '' && Number.isFinite(v) && v >= lo && v <= hi) {
      onChange(v)
      setBad(false)
    } else setBad(true)
    setDraft(null)
  }
  return (
    <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
      <label htmlFor={`${id}-range`} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
        {label}
      </label>
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-range`}
          type="range"
          min={sliderMin}
          max={hi}
          step={step}
          value={Math.min(hi, Math.max(sliderMin, value))}
          onChange={(e) => {
            setBad(false)
            onChange(Number(e.target.value))
          }}
          aria-valuetext={text(value)}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="decimal"
            aria-label={label}
            aria-invalid={bad}
            value={draft ?? text(value)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
              if (e.key === 'Escape') setDraft(null)
            }}
            style={{ minWidth: '6ch', width: '6ch' }}
            className="calc-field-input"
          />
        </span>
      </div>
      {bad ? (
        <p role="alert" className="text-xs leading-snug text-ink">
          {message}
        </p>
      ) : null}
    </div>
  )
}

/** Small bordered label chip with a coloured left edge (series variable name without the leading "--"). */
export function Chunk({ series, children }: { series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; children: ReactNode }) {
  return (
    <span className="inline-block rounded-sm border border-line px-2 py-1 font-mono text-sm text-ink" style={{ borderLeft: `4px solid var(--${series})` }}>
      {children}
    </span>
  )
}
