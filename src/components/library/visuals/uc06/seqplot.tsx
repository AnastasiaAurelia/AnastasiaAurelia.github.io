import { useId, type ReactNode } from 'react'
import { ChartFrame } from '@/components/long-form/chart-kit'
import { HaloText, INK_MUTED, colour, type Col } from './shared'

/** Pixel-space context handed to the children of <XYPlot>. `clip` is an SVG clip-path url for the plot box. */
export interface XYCtx {
  W: number
  H: number
  L: number
  R: number
  T: number
  B: number
  sx: (v: number) => number
  sy: (v: number) => number
  clip: string
}

const minus = (v: number): string => String(Number(v.toFixed(10))).replace('-', '−')

/**
 * Generic sequence/graph plot with linear horizontal axis and linear (or base-10 logarithmic, `yLog`) vertical axis.
 * Draws axes, ticks, light horizontal grid and optional axis titles; the figure content is drawn by `children`
 * using `sx`/`sy` (data → pixels). `right` reserves a margin for labels placed to the right of the plot box.
 * In log mode the y domain and ticks are given as real values (e.g. 1e-13 … 1e2).
 */
export function XYPlot({
  label,
  x,
  y,
  xTicks,
  yTicks,
  xFormat = minus,
  yFormat = minus,
  yLog = false,
  xLabel,
  yLabel,
  left = 48,
  right = 14,
  top = 12,
  bottom = 0,
  height = (w: number) => Math.min(360, Math.max(240, w * 0.62)),
  children,
}: {
  label: string
  x: [number, number]
  y: [number, number]
  xTicks: number[]
  yTicks: number[]
  xFormat?: (v: number) => string
  yFormat?: (v: number) => string
  yLog?: boolean
  xLabel?: string
  yLabel?: string
  left?: number
  right?: number
  top?: number
  /** extra space (px) reserved below the tick labels for annotations such as braces */
  bottom?: number
  height?: (w: number) => number
  children: (c: XYCtx) => ReactNode
}) {
  return (
    <ChartFrame label={label} height={height}>
      {(W, H) => (
        <XYInner W={W} H={H} x={x} y={y} xTicks={xTicks} yTicks={yTicks} xFormat={xFormat} yFormat={yFormat} yLog={yLog} xLabel={xLabel} yLabel={yLabel} left={left} right={right} top={top} bottom={bottom}>
          {children}
        </XYInner>
      )}
    </ChartFrame>
  )
}

/** Greedy word wrap of an SVG caption to `maxWidth` px (≈ 6.6 px per character at 12 px). */
function wrapLabel(text: string, maxWidth: number): string[] {
  const perLine = Math.max(8, Math.floor(maxWidth / 6.6))
  const lines: string[] = []
  let cur = ''
  for (const word of text.split(' ')) {
    if (cur && (cur + ' ' + word).length > perLine) {
      lines.push(cur)
      cur = word
    } else cur = cur ? cur + ' ' + word : word
  }
  if (cur) lines.push(cur)
  return lines
}

function XYInner({ W, H, x, y, xTicks, yTicks, xFormat, yFormat, yLog, xLabel, yLabel, left, right, top, bottom, children }: {
  W: number
  H: number
  x: [number, number]
  y: [number, number]
  xTicks: number[]
  yTicks: number[]
  xFormat: (v: number) => string
  yFormat: (v: number) => string
  yLog: boolean
  xLabel?: string
  yLabel?: string
  left: number
  right: number
  top: number
  bottom: number
  children: (c: XYCtx) => ReactNode
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const L = left
  const R = Math.max(L + 40, W - right)
  const T = top
  // The x-axis title is wrapped (greedy, ~6.6 px per character at 12 px) so that it never runs past the figure edge in a narrow container.
  const xLines = xLabel ? wrapLabel(xLabel, W - 12) : []
  const B = H - (xLabel ? 44 + (xLines.length - 1) * 15 : 26) - bottom
  const ty = (v: number) => (yLog ? Math.log10(v) : v)
  const y0 = ty(y[0])
  const y1 = ty(y[1])
  const sx = (v: number) => L + ((v - x[0]) / (x[1] - x[0])) * (R - L)
  const sy = (v: number) => B - ((ty(v) - y0) / (y1 - y0)) * (B - T)
  const clipId = `xy-${uid}`
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={L} y={T} width={R - L} height={B - T} />
        </clipPath>
      </defs>
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={L} y1={sy(t)} x2={R} y2={sy(t)} style={{ stroke: 'var(--color-line)' }} strokeWidth={1} opacity={0.7} />
          <text x={L - 6} y={sy(t) + 4} textAnchor="end" className="fill-ink-muted text-[12px]">
            {yFormat(t)}
          </text>
        </g>
      ))}
      <line x1={L} y1={T} x2={L} y2={B} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
      <line x1={L} y1={B} x2={R} y2={B} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
      {xTicks.map((t) => (
        <g key={`x${t}`}>
          <line x1={sx(t)} y1={B} x2={sx(t)} y2={B + 5} style={{ stroke: INK_MUTED }} strokeWidth={1} />
          <text x={sx(t)} y={B + 19} textAnchor="middle" className="fill-ink-muted text-[12px]">
            {xFormat(t)}
          </text>
        </g>
      ))}
      {xLines.map((line, i) => (
        <text key={`${i}-${line}`} x={Math.min(Math.max((L + R) / 2, (line.length * 6.6) / 2 + 6), W - (line.length * 6.6) / 2 - 6)} y={H - 6 - (xLines.length - 1 - i) * 15} textAnchor="middle" className="fill-ink-muted text-[12px]">
          {line}
        </text>
      ))}
      {yLabel ? (
        <text transform={`translate(12 ${(T + B) / 2}) rotate(-90)`} textAnchor="middle" className="fill-ink-muted text-[12px]">
          {yLabel}
        </text>
      ) : null}
      {children({ W, H, L, R, T, B, sx, sy, clip: `url(#${clipId})` })}
    </g>
  )
}

/**
 * Pixel coordinates far outside the plot (e.g. the partial sums of a geometric series with r = 1.5 reach 1e21 px) are
 * stringified by JS in exponent form ("1.2e+21"), which Chrome's SVG path parser rejects (console error, path dropped).
 * Everything that far out is clipped away anyway, so clamp to a finite pixel range and keep plain decimal notation.
 */
const PX_LIMIT = 1e5
const clampPx = (v: number): number => (Number.isFinite(v) ? Math.min(PX_LIMIT, Math.max(-PX_LIMIT, v)) : 0)

/** Filled dots at data points; `fill` may depend on the point index. */
export function Dots({ pts: raw, c, r = 3.5, ring, open }: { pts: [number, number][]; c: Col | ((i: number) => Col); r?: number; ring?: Col; open?: boolean }) {
  const pts = raw.map(([x, y]) => [clampPx(x), clampPx(y)] as [number, number])
  return (
    <g>
      {pts.map(([px, py], i) => {
        const col = typeof c === 'function' ? c(i) : c
        return <circle key={i} cx={px} cy={py} r={r} style={{ fill: open ? 'var(--color-paper)' : colour(col), stroke: ring ? colour(ring) : open ? colour(col) : 'none' }} strokeWidth={ring || open ? 2 : 0} />
      })}
    </g>
  )
}

/** Polyline through pixel points. */
export function PolyLine({ pts: raw, c = 'muted', width = 1.25, dashed, opacity = 1, step }: { pts: [number, number][]; c?: Col; width?: number; dashed?: boolean; opacity?: number; step?: boolean }) {
  if (raw.length === 0) return null
  const pts = raw.map(([x, y]) => [clampPx(x), clampPx(y)] as [number, number])
  const d = step
    ? pts.map(([px, py], i) => (i === 0 ? `M${px},${py}` : `L${px},${pts[i - 1][1]} L${px},${py}`)).join(' ')
    : pts.map(([px, py], i) => `${i === 0 ? 'M' : 'L'}${px},${py}`).join(' ')
  return <path d={d} fill="none" style={{ stroke: colour(c) }} strokeWidth={width} strokeDasharray={dashed ? '6 4' : undefined} opacity={opacity} strokeLinejoin="round" />
}

/** Horizontal rule across the plot at pixel height `py`. */
export function HLine({ c: ctx, py, col = 'muted', width = 1.5, dashed, opacity = 1 }: { c: XYCtx; py: number; col?: Col; width?: number; dashed?: boolean; opacity?: number }) {
  return <line x1={ctx.L} y1={py} x2={ctx.R} y2={py} style={{ stroke: colour(col) }} strokeWidth={width} strokeDasharray={dashed ? '6 4' : undefined} opacity={opacity} />
}

/** Vertical rule over the plot at pixel x `px`. */
export function VLine({ c: ctx, px, col = 'muted', width = 1.5, dashed, dotted }: { c: XYCtx; px: number; col?: Col; width?: number; dashed?: boolean; dotted?: boolean }) {
  return <line x1={px} y1={ctx.T} x2={px} y2={ctx.B} style={{ stroke: colour(col) }} strokeWidth={width} strokeDasharray={dotted ? '2 4' : dashed ? '6 4' : undefined} />
}

/** Translucent filled rectangle between two pixel heights across the plot. */
export function BandBox({ c: ctx, y1, y2, col = 'lib-c1', opacity = 0.18 }: { c: XYCtx; y1: number; y2: number; col?: Col; opacity?: number }) {
  return <rect x={ctx.L} y={Math.min(y1, y2)} width={ctx.R - ctx.L} height={Math.abs(y2 - y1)} style={{ fill: colour(col) }} opacity={opacity} />
}

export { HaloText }
