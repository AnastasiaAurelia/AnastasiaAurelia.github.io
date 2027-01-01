import { StrictSliderField, fmtTrim } from '@/components/library/viz-kit'

/** UC29 numeric control: a StrictSliderField (slider + editable number + unit) that rejects out-of-range typing with a worded message. */
export function Fld({
  name,
  label,
  value,
  min,
  max,
  step,
  unit,
  dec = 2,
  onChange,
}: {
  /** Short name used in the rejection message (e.g. "R"). */
  name: string
  label: string
  value: number
  min: number
  max: number
  step: number
  unit: string
  /** Decimals for the aria-valuetext. */
  dec?: number
  onChange: (v: number) => void
}) {
  return (
    <StrictSliderField
      name={name}
      message={`${name} must be between ${fmtTrim(min, dec)} and ${fmtTrim(max, dec)} ${unit}`}
      label={label}
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={onChange}
      format={(x) => `${fmtTrim(x, dec)} ${unit}`}
      unit={unit}
    />
  )
}
