import { useId, useState, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'
import { usePlane } from '@/components/library/viz-kit'
import { col, type Pt, type Role } from '../uc29/shared'

/**
 * UC31 shared kit. Schematic primitives (T, Wire, Arr, Res, Gnd, VSrc, Frame, Panel, PanelGrid, Key, …), the axis helper and
 * the tick helpers are the UC29 ones (cross-course import); this file adds the UC31 figure wrapper, a combined
 * linear/logarithmic numeric field, a diode symbol and a plane-clipping group.
 */
export { ISrc } from '../uc29/shared'
export { Arr, Dt, Frame, Gnd, Key, Panel, PanelGrid, Reading, Res, T, Table, VSrc, WARN, Wire, col, wrapText, along, PDot, type Pt, type Role } from '../uc29/shared'
export { Axes, type AxisTick } from '../uc29/axes'
export { Cap, Ind } from '../uc29/rlc-symbols'
export { OpAmp, opampPorts } from '../uc29/opamp'
export { decadeTicks, fix, linTicks, minorDecades, pow10Label } from '../uc29/plotutil'
export { sig } from '../uc29/fmt'

export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  evidence = ['FORMAL MODEL'],
  note,
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  evidence?: EvidenceLabel[]
  note: ReactNode
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc31-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Clip children to the plot rectangle of the enclosing viz-kit <Plane> (use with `clip={false}` planes that draw their own axes). */
export function Clipped({ children }: { children: ReactNode }) {
  const { sx, sy, domain } = usePlane()
  const id = useId().replace(/:/g, '')
  const x0 = sx(domain.x[0])
  const x1 = sx(domain.x[1])
  const y0 = sy(domain.y[1])
  const y1 = sy(domain.y[0])
  return (
    <g>
      <clipPath id={`c31-${id}`}>
        <rect x={Math.min(x0, x1)} y={Math.min(y0, y1)} width={Math.abs(x1 - x0)} height={Math.abs(y1 - y0)} />
      </clipPath>
      <g clipPath={`url(#c31-${id})`}>{children}</g>
    </g>
  )
}

/* ─────────────────────────── numeric field (linear or logarithmic slider) ─────────────────────────── */

/** Round to `n` significant figures (keeps log-slider values tidy). */
export function roundSig(v: number, n = 4): number {
  if (!Number.isFinite(v) || v === 0) return v
  return Number(v.toPrecision(n))
}

/** Compact text for a field value: up to 4 significant figures, plain (no exponent) unless very large or small. */
export function fieldText(v: number): string {
  if (!Number.isFinite(v)) return ''
  if (v === 0) return '0'
  const a = Math.abs(v)
  const s = a >= 1e9 || a < 1e-4 ? v.toExponential(3).replace(/\.?0+e/, 'e') : String(Number(v.toPrecision(4)))
  return s.replace('-', '−')
}

/**
 * Slider + editable number field + unit. `log` maps the slider logarithmically. Typed values inside [accMin, accMax]
 * (default: the slider range) are accepted as typed; values outside it are limited to the range and reported with a
 * worded message (`outsideMessage`), never silently. `accMin/accMax` wider than the slider range let the field take
 * values the slider cannot reach (e.g. 0 volts) while the slider stays at its end.
 */
export function NumFld({
  label,
  unit,
  value,
  min,
  max,
  step,
  log,
  logStep,
  sigFigs = 4,
  accMin,
  accMax,
  outsideMessage = 'value limited to range',
  invalidMessage,
  onChange,
  text = fieldText,
  inactive,
  onActivate,
}: {
  label: string
  unit?: string
  value: number
  min: number
  max: number
  /** linear snap step (ignored for log sliders, which keep 4 significant figures) */
  step?: number
  log?: boolean
  /** log sliders only: snap the slider to multiples of this many decades (0.1 = one-tenth decade) */
  logStep?: number
  /** log sliders: significant figures kept */
  sigFigs?: number
  accMin?: number
  accMax?: number
  outsideMessage?: string
  /** Worded message for empty or non-numeric typed text (default: the old value is silently restored). */
  invalidMessage?: string
  onChange: (v: number) => void
  text?: (v: number) => string
  /** Dimmed but still operable (an unused parameter of the current mode); changing it calls `onActivate`. */
  inactive?: boolean
  onActivate?: () => void
}) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const lo = accMin ?? min
  const hi = accMax ?? max
  // Slider grid: one slider step = one `step` (linear) or one `logStep` (log), so a keyboard step always moves the value.
  // A log slider without logStep must move at least 1.5 significant-figure units per step, or the rounded value would not change.
  const logDecades = log ? Math.log10(max / min) : 0
  const logGrid = logStep ? Math.max(1, Math.round(logDecades / logStep)) : Math.min(1000, Math.max(1, Math.floor(logDecades / (1.5 * Math.log10(1 + 10 ** (1 - sigFigs))))))
  const grid = log ? logGrid : step ? Math.max(1, Math.round((max - min) / step)) : 1000
  const toPos = (v: number) => {
    const c = Math.min(max, Math.max(min, v))
    return log ? (Math.log(c) - Math.log(min)) / (Math.log(max) - Math.log(min)) : (c - min) / (max - min)
  }
  const fromPos = (p: number) => {
    let raw = log ? Math.exp(Math.log(min) + p * (Math.log(max) - Math.log(min))) : min + p * (max - min)
    if (log && logStep) raw = 10 ** (Math.round(Math.log10(raw) / logStep) * logStep)
    const v = log ? roundSig(raw, sigFigs) : Number((Math.round(raw / (step ?? (max - min) / 1000)) * (step ?? (max - min) / 1000)).toFixed(10))
    return Math.min(max, Math.max(min, v))
  }
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[,\s]/g, '').replace('−', '-'))
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      if (parsed < lo || parsed > hi) {
        setMsg(outsideMessage)
        onActivate?.()
        onChange(Math.min(hi, Math.max(lo, parsed)))
      } else {
        setMsg(null)
        if (parsed !== value) onActivate?.()
        onChange(parsed)
      }
    } else if (invalidMessage) setMsg(invalidMessage)
    setDraft(null)
  }
  const widest = Math.max(text(min).length, text(max).length, text(lo).length, text(hi).length, 5)
  return (
    <div className={`slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2${inactive ? ' opacity-60' : ''}`}>
      <label htmlFor={`${id}-range`} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
        {label}
      </label>
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-range`}
          type="range"
          min={0}
          max={grid}
          step={1}
          value={toPos(value) * grid}
          onChange={(e) => {
            setMsg(null)
            onActivate?.()
            onChange(fromPos(Number(e.target.value) / grid))
          }}
          aria-valuetext={`${text(value)}${unit ? ` ${unit}` : ''}`}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${label}${unit ? ` (${unit})` : ''}`}
            aria-invalid={msg ? true : undefined}
            value={draft ?? text(value)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
              if (e.key === 'Escape') setDraft(null)
            }}
            style={{ minWidth: `${widest + 1}ch`, width: `${widest + 1}ch` }}
            className={msg ? 'calc-field-input text-accent' : 'calc-field-input'}
          />
          {unit ? (
            <span className="calc-field-unit" aria-hidden="true">
              {unit}
            </span>
          ) : null}
        </span>
      </div>
      <p role="status" aria-live="polite" className={msg ? 'text-xs leading-snug text-accent' : 'pointer-events-none absolute h-0 w-0 overflow-hidden'}>
        {msg ?? ''}
      </p>
    </div>
  )
}

/** A labelled checkbox. */
export function Check({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm leading-snug text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" />
      <span>{label}</span>
    </label>
  )
}

/* ─────────────────────────── schematic: diode ─────────────────────────── */

/** Diode between a and b (anode at a, cathode at b): triangle pointing along a→b and a bar at the cathode. `zener` bends the bar ends. */
export function DiodeSym({ a, b, role = 'ink', w = 1.8, zener, size = 8 }: { a: Pt; b: Pt; role?: Role; w?: number; zener?: boolean; size?: number }) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI
  const m = len / 2
  const tri = size * 1.1
  const st = { stroke: col(role) }
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`} fill="none" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={st}>
      <line x1={0} y1={0} x2={m - tri} y2={0} />
      <line x1={m + tri} y1={0} x2={len} y2={0} />
      <polygon points={`${m - tri},${-size} ${m + tri},0 ${m - tri},${size}`} style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      {zener ? <polyline points={`${m + tri - 4},${-size - 3} ${m + tri},${-size} ${m + tri},${size} ${m + tri + 4},${size + 3}`} /> : <line x1={m + tri} y1={-size} x2={m + tri} y2={size} />}
    </g>
  )
}

/** `eng` with a space and a unit symbol: engUnit(1061.03, 'Hz', 4) -> "1.061 kHz". */
export function engUnit(v: number, unit: string, n = 3): string {
  const s = eng(v, n)
  const m = /^(.*?)([GMkmµnp]?)$/.exec(s)
  return m ? `${m[1]} ${m[2]}${unit}` : `${s} ${unit}`
}

/** Resistance as text: 870.0 Ω, 10.00 kΩ, 1.500 MΩ (fixed decimals, never an exponent). */
export function ohmText(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v < 1e3) return `${v.toFixed(1)} Ω`
  if (v < 1e6) return `${(v / 1e3).toFixed(2)} kΩ`
  return `${(v / 1e6).toFixed(3)} MΩ`
}

/** Dots at plane coordinates with a hover/screen-reader <title> each (values of marked points). */
export function Marks({ pts, series = 'lib-c1', r = 4, titles }: { pts: Pt[]; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; r?: number; titles?: string[] }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {pts.map((p, k) => (
        <circle key={k} cx={sx(p[0])} cy={sy(p[1])} r={r} strokeWidth={1.5} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }}>
          {titles?.[k] ? <title>{titles[k]}</title> : null}
        </circle>
      ))}
    </g>
  )
}

/** Engineering notation with a true minus and at most `n` significant figures: 0.087, 8.7, 870, 8.7k, 2.2M, 4.7µ … (unit prefix only). */
export function eng(v: number, n = 3): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const a = Math.abs(v)
  const table: [number, string][] = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']]
  const [k, p] = table.find(([f]) => a >= f * 0.9995) ?? table[table.length - 1]
  const s = String(Number((v / k).toPrecision(n)))
  return `${s.replace('-', '−')}${p}`
}
