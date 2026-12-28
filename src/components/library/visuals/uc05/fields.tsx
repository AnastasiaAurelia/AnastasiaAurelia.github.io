import { useId, useState, type ComponentProps } from 'react'
import { SliderField } from '@/components/long-form/chart-kit'
import { fmtTrim } from '@/components/library/viz-kit'

/**
 * A SliderField that tells the reader when a typed value was limited: the field behaves as usual (the typed number is
 * clamped to [min, max] and snapped to the step) and the status line "value limited to [min, max]" appears until the
 * next in-range entry or slider move (Escape also clears it).
 */
export function ClampField(props: ComponentProps<typeof SliderField>) {
  const { min, max, onChange } = props
  const [limited, setLimited] = useState(false)
  const judge = (el: EventTarget | null) => {
    if (!(el instanceof HTMLInputElement) || el.type !== 'text') return
    const raw = el.value.replace(/[,$\s]/g, '').replace('−', '-')
    const v = Number(raw)
    if (raw === '' || !Number.isFinite(v)) return
    setLimited(v < min || v > max)
  }
  return (
    <div
      className="min-w-0"
      onChangeCapture={(e) => {
        if (e.target instanceof HTMLInputElement && e.target.type === 'range') setLimited(false)
      }}
      onBlurCapture={(e) => judge(e.target)}
      onKeyDownCapture={(e) => {
        if (e.key === 'Enter') judge(e.target)
        if (e.key === 'Escape') setLimited(false)
      }}
    >
      <SliderField {...props} onChange={onChange} />
      {limited ? (
        <p role="status" className="mt-1 text-xs leading-snug text-accent">
          value limited to [{fmtTrim(min)}, {fmtTrim(max)}]
        </p>
      ) : null}
    </div>
  )
}

/**
 * Slider on a logarithmic scale with a synced editable number field, for positive reals (the stored value is rounded to
 * `sig` significant digits so round values such as 1 are reachable exactly). Typed values outside [min, max] are limited
 * to the range and say so; bad input reverts.
 */
export function LogField({ label, value, min, max, onChange, unit, sig = 4 }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; unit?: string; sig?: number }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [limited, setLimited] = useState(false)
  const lo = Math.log(min)
  const hi = Math.log(max)
  const round = (v: number) => Number(v.toPrecision(sig))
  const commit = (raw: string) => {
    const v = Number(raw.replace(/[,\s]/g, '').replace('−', '-'))
    if (raw.trim() !== '' && Number.isFinite(v) && v > 0) {
      setLimited(v < min || v > max)
      onChange(round(Math.min(max, Math.max(min, v))))
    }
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
          min={0}
          max={1}
          step={0.005}
          value={(Math.log(value) - lo) / (hi - lo)}
          onChange={(e) => {
            setLimited(false)
            onChange(Math.min(max, Math.max(min, round(Math.exp(lo + Number(e.target.value) * (hi - lo))))))
          }}
          aria-valuetext={`${fmtTrim(value)}${unit ? ` ${unit}` : ''}`}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${label}${unit ? ` (${unit})` : ''}`}
            value={draft ?? fmtTrim(value)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
              if (e.key === 'Escape') setDraft(null)
            }}
            style={{ minWidth: `${String(max).length + 3}ch`, width: `${String(max).length + 3}ch` }}
            className="calc-field-input"
          />
          {unit ? (
            <span className="calc-field-unit" aria-hidden="true">
              {unit}
            </span>
          ) : null}
        </span>
      </div>
      {limited ? (
        <p role="status" className="text-xs leading-snug text-accent">
          value limited to [{fmtTrim(min)}, {fmtTrim(max)}]
        </p>
      ) : null}
    </div>
  )
}
