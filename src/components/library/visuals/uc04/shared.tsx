import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Figure, SliderField, Toggle, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, PlaneText, fmtTrim, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { useDeclutter } from '@/components/library/declutter'

/** Figure wrapper for UC04 (idPrefix uc04-<id>); every figure here is a formal model. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: ('FORMAL MODEL' | 'SYNTHESIS')[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc04-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Panels side by side once the figure itself is wide enough (container query), stacked otherwise. */
export function PanelGrid({ cols = 2, children }: { cols?: 2 | 3 | 4; children: ReactNode }) {
  const cls = cols === 4 ? 'grid grid-cols-1 gap-8 @min-[28rem]:grid-cols-2 @min-[56rem]:grid-cols-4 @min-[56rem]:gap-4' : cols === 3 ? 'grid grid-cols-1 gap-8 @min-[56rem]:grid-cols-3 @min-[56rem]:gap-4' : 'grid grid-cols-1 gap-8 @min-[40rem]:grid-cols-2 @min-[40rem]:gap-6'
  return (
    <div className="@container">
      <div className={cls}>{children}</div>
    </div>
  )
}

export function Panel({ title, children, footer }: { title: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      {children}
      {footer ? <div className="mt-2 text-sm leading-relaxed text-ink-muted">{footer}</div> : null}
    </div>
  )
}

/** Live readout block: several lines announced politely together. */
export function Lines({ children, mono }: { children: ReactNode; mono?: boolean }) {
  return (
    <div aria-live="polite" className={`mt-4 space-y-1 text-sm leading-relaxed text-ink ${mono ? 'font-mono' : ''}`}>
      {children}
    </div>
  )
}

export function LegendList({ children }: { children: ReactNode }) {
  return <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">{children}</ul>
}

/** "Label  [On | Off]" switch with a visible label. */
export function OnOff({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <span className="flex items-center gap-2 text-sm text-ink-muted">
      {label}
      <Toggle
        label={label}
        options={[
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
        ]}
        value={value ? 'on' : 'off'}
        onChange={(x) => onChange(x === 'on')}
      />
    </span>
  )
}

/** Wrapping row for toggles / buttons below the plane. */
export function ToolRow({ children }: { children: ReactNode }) {
  return <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>
}

/** Text lines placed inside a <Plane> only when the plane is at least `min` px wide (otherwise pass them to <Lines>). */
export function PlaneNotes({ lines, at, anchor = 'start', min = 460, step = 17 }: { lines: string[]; at: Vec2; anchor?: 'start' | 'middle' | 'end'; min?: number; step?: number }) {
  const { width } = usePlane()
  if (width < min) return null
  return (
    <>
      {lines.map((t, i) => (
        <PlaneText key={t} at={at} anchor={anchor} offset={[0, i * step]}>
          {t}
        </PlaneText>
      ))}
    </>
  )
}

/**
 * Brace beside the segment a → b (offset `off` plane units to its right-hand side): a parallel segment with end ticks
 * and a label. Used to show how a point cuts a segment into pieces.
 */
export function Brace({ a, b, off = 0.3, label, labelGap = 0.35 }: { a: Vec2; b: Vec2; off?: number; label: string; labelGap?: number }) {
  const { sx, sy } = usePlane()
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const n = Math.hypot(dx, dy)
  if (n < 1e-9) return null
  const nx = (dy / n) * off
  const ny = (-dx / n) * off
  const a2: Vec2 = [a[0] + nx, a[1] + ny]
  const b2: Vec2 = [b[0] + nx, b[1] + ny]
  const m: Vec2 = [(a2[0] + b2[0]) / 2 + (nx / off) * labelGap, (a2[1] + b2[1]) / 2 + (ny / off) * labelGap]
  const line = (p: Vec2, q: Vec2, k: string) => <line key={k} x1={sx(p[0])} y1={sy(p[1])} x2={sx(q[0])} y2={sy(q[1])} className="stroke-ink" strokeWidth={1.25} />
  return (
    <g>
      {line(a2, b2, 'main')}
      {line(a, a2, 'ta')}
      {line(b, b2, 'tb')}
      <PlaneText at={m} anchor="middle" offset={[0, 4]}>
        {label}
      </PlaneText>
    </g>
  )
}

/**
 * Play/Pause animation of a scalar from its current value up to `max` at `rate` units per second (requestAnimationFrame,
 * frame step capped at 0.1 s). Playing from the end restarts at 0; reaching `max` stops. `set` may change identity freely.
 */
export function usePlayer(value: number, max: number, rate: number, set: (v: number) => void) {
  const [playing, setPlaying] = useState(false)
  const cur = useRef(value)
  const setRef = useRef(set)
  cur.current = value
  setRef.current = set
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const next = Math.min(max, cur.current + rate * dt)
      cur.current = next
      setRef.current(next)
      if (next >= max) {
        setPlaying(false)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, max, rate])
  const toggle = () => {
    if (!playing && cur.current >= max) {
      cur.current = 0
      setRef.current(0)
    }
    setPlaying(!playing)
  }
  return { playing, toggle, stop: () => setPlaying(false) }
}

/** Play / Pause button for `usePlayer`. */
export function PlayButton({ playing, onClick }: { playing: boolean; onClick: () => void }) {
  return <ActionButton onClick={onClick}>{playing ? 'Pause' : 'Play'}</ActionButton>
}

/** Filled dot in a series colour (viz-kit's `Dot` only takes ink classes) with an optional label. */
export function SeriesDot({ at, series = 'lib-c3', r = 4.5, label, labelOffset = [7, -7] }: { at: Vec2; series?: Series | 'lib-ink'; r?: number; label?: ReactNode; labelOffset?: Vec2 }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
      {label ? (
        <text x={sx(at[0]) + labelOffset[0]} y={sy(at[1]) + labelOffset[1]} className="text-[12px] font-semibold" style={{ fill: `var(--${series})` }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

/** Inside a <Plane>: renders its children only when the plane is at least `min` px wide (narrow planes keep the information in the figure's HTML lines/legend instead). */
export function WideOnly({ min = 460, children, fallback = null }: { min?: number; children: ReactNode; /** Rendered instead on a narrow plane. */ fallback?: ReactNode }) {
  const { width } = usePlane()
  return width >= min ? <>{children}</> : <>{fallback}</>
}

/** Inside a <Plane>: the long text when the plane is at least `min` px wide, otherwise the short one (full text then belongs in the figure's HTML lines). */
export function LabelPick({ at, long, short, min = 460, anchor = 'start', offset = [0, 0], series }: { at: Vec2; long: string; short: string; min?: number; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2; series?: Series | 'lib-ink' }) {
  const { width } = usePlane()
  return (
    <PlaneText at={at} anchor={anchor} offset={offset} series={series} className="fill-ink text-[12px]">
      {width >= min ? long : short}
    </PlaneText>
  )
}

/**
 * A SliderField that never accepts an unusable typed value. `message` is shown (and the field reverts to the last valid
 * value) when the entry is empty, not a number, or outside [min, max]; with `wrap` an out-of-range number is instead
 * mapped into range (e.g. modulo 360) and the mapped value is shown in the field.
 */
export function RangeField({ name, message, wrap, wrapNote, ...props }: { name: string; message?: string; wrap?: (v: number) => number; /** Status text shown after an out-of-range entry was mapped by `wrap`. */ wrapNote?: string } & ComponentProps<typeof SliderField>) {
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const { min, max, onChange } = props
  const text = message ?? `${name} must be between ${fmtTrim(min)} and ${fmtTrim(max)}`
  const judge = (raw: string): boolean => {
    const v = Number(raw.replace(/[,$\s]/g, '').replace('−', '-'))
    const empty = raw.trim() === '' || !Number.isFinite(v)
    if (empty) {
      setError(text)
      setNonce((n) => n + 1)
      return true
    }
    if (v < min - 1e-9 || v > max + 1e-9) {
      if (wrap) {
        setError(wrapNote ?? null)
        onChange(wrap(v))
      } else setError(text)
      setNonce((n) => n + 1)
      return true
    }
    return false
  }
  return (
    <div
      onBlurCapture={(e) => {
        const t = e.target as HTMLInputElement
        if (t.type === 'text' && judge(t.value)) e.stopPropagation()
      }}
      onKeyDownCapture={(e) => {
        const t = e.target as HTMLInputElement
        if (t.type === 'text' && e.key === 'Enter' && judge(t.value)) e.stopPropagation()
      }}
    >
      <SliderField
        key={nonce}
        {...props}
        onChange={(v) => {
          setError(null)
          onChange(v)
        }}
      />
      <p role="status" aria-live="polite" className={`mt-1 text-xs text-accent ${error ? '' : 'sr-only'}`}>
        {error ?? ''}
      </p>
    </div>
  )
}

export interface TreeEdge {
  from: 'w' | 'x' | 'y'
  to: 'x' | 'y' | 'u' | 'v'
  label: string
  series?: Series
  width?: number
  muted?: boolean
}

/**
 * The dependency tree of w(x, y), x(u, v), y(u, v): w on top, x and y below it, u and v at the bottom, each of x, y joined
 * to both u and v. Nodes are circles in the series colours of the chapter (w c1, x y c4, u v c3); each edge carries a label
 * (symbolic or numeric) and may be highlighted in a series colour. `hideV` removes the v node and its two edges.
 * Positions are fractions of the measured width, text stays 12 px.
 */
export function DependencyTree({ edges, label, hideV = false }: { edges: TreeEdge[]; label: string; hideV?: boolean }) {
  const [ref, width] = useContainerWidth(520)
  useDeclutter(ref)
  const W = Math.max(280, width)
  const H = 236
  const pos: Record<string, [number, number]> = { w: [0.5 * W, 28], x: [0.28 * W, 112], y: [0.72 * W, 112], u: [0.28 * W, 206], v: [0.72 * W, 206] }
  const nodeSeries: Record<string, Series> = { w: 'lib-c1', x: 'lib-c4', y: 'lib-c4', u: 'lib-c3', v: 'lib-c3' }
  const R = 16
  const shown = edges.filter((e) => !(hideV && e.to === 'v'))
  const place = (e: TreeEdge): { x: number; y: number; anchor: 'start' | 'middle' | 'end' } => {
    const a = pos[e.from]
    const b = pos[e.to]
    const cross = e.from !== 'w' && Math.abs(a[0] - b[0]) > 1
    const t = cross ? 0.3 : 0.5
    const mx = a[0] + (b[0] - a[0]) * t
    const my = a[1] + (b[1] - a[1]) * t
    const leftSide = (e.from === 'w' && e.to === 'x') || (e.from === 'x' && e.to === 'u') || (cross && e.from === 'x')
    return { x: mx + (leftSide ? -9 : 9), y: my + 4, anchor: leftSide ? 'end' : 'start' }
  }
  const ordered = [...shown.filter((e) => !e.series), ...shown.filter((e) => e.series)]
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block max-w-full select-none">
        {ordered.map((e) => {
          const a = pos[e.from]
          const b = pos[e.to]
          const dx = b[0] - a[0]
          const dy = b[1] - a[1]
          const n = Math.hypot(dx, dy)
          return (
            <line
              key={`${e.from}${e.to}`}
              x1={a[0] + (dx / n) * R}
              y1={a[1] + (dy / n) * R}
              x2={b[0] - (dx / n) * R}
              y2={b[1] - (dy / n) * R}
              style={{ stroke: e.series ? `var(--${e.series})` : 'var(--color-ink-muted)', opacity: e.muted ? 0.45 : 1 }}
              strokeWidth={e.width ?? (e.series ? 4 : 1.5)}
              strokeLinecap="round"
            />
          )
        })}
        {shown.map((e) => {
          const p = place(e)
          return (
            <text key={`l${e.from}${e.to}`} x={p.x} y={p.y} textAnchor={p.anchor} className="fill-ink-muted text-[12px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              {e.label}
            </text>
          )
        })}
        {(['w', 'x', 'y', 'u', 'v'] as const)
          .filter((k) => !(hideV && k === 'v'))
          .map((k) => (
            <g key={k}>
              <circle cx={pos[k][0]} cy={pos[k][1]} r={R} style={{ fill: 'var(--color-paper)', stroke: `var(--${nodeSeries[k]})` }} strokeWidth={3} />
              <text data-fixed x={pos[k][0]} y={pos[k][1] + 5} textAnchor="middle" className="fill-ink text-[14px] italic">
                {k}
              </text>
            </g>
          ))}
      </svg>
    </div>
  )
}
