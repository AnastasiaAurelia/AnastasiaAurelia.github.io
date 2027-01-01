import { useId, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { T, col, type Role } from './shared'

/**
 * The "reflect a waveform through a curve" layout of f4-3 and i4-2: the device curve i(v) in the centre, the input
 * waveform below it (rotated: the voltage axis is shared, time runs DOWN) and the output waveform to its right (the
 * current axis is shared, time runs RIGHT). Laid out in real pixels of the measured container width, so the 12 px
 * labels never shrink.
 */

export interface ProjScales {
  /** voltage → x (centre and bottom panels) */
  sv: (v: number) => number
  /** current → y (centre and right panels) */
  si: (i: number) => number
  /** time (rad) → y in the bottom panel (downward) */
  sb: (t: number) => number
  /** time (rad) → x in the right panel */
  tx: (t: number) => number
  centre: { x0: number; y0: number; w: number; h: number }
  right: { x0: number; y0: number; w: number; h: number }
  bottom: { x0: number; y0: number; w: number; h: number }
}

export interface ProjSeries {
  f: (t: number) => number
  role: Role
  dashed?: boolean
  w?: number
  opacity?: number
}

export interface TickSpec {
  at: number
  text: string
}

const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))

function path(pts: [number, number][]): string {
  return pts.map((p, k) => `${k ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')
}

export function Projection({
  label,
  vRange,
  iRange,
  vTicks,
  iTicks,
  tEnd,
  curve,
  input,
  outputs,
  guides = [],
  overCentre,
  overRight,
  overBottom,
  curveRole = 'c1',
  vLabel = 'v_D (V)',
  iLabel = 'i_D',
}: {
  label: string
  vRange: [number, number]
  iRange: [number, number]
  vTicks: TickSpec[]
  iTicks: TickSpec[]
  /** time axis runs from 0 to tEnd (radians of ωt) */
  tEnd: number
  curve: (v: number) => number
  input: (t: number) => number
  outputs: ProjSeries[]
  /** ωt values at which construction lines are drawn */
  guides?: number[]
  overCentre?: (s: ProjScales) => ReactNode
  overRight?: (s: ProjScales) => ReactNode
  overBottom?: (s: ProjScales) => ReactNode
  curveRole?: Role
  vLabel?: string
  iLabel?: string
}) {
  const [ref, width] = useContainerWidth(560)
  const cid = useId().replace(/:/g, '') + '-pc'
  const W = Math.max(240, width)
  const ML = 44
  const gap = 8
  const usable = W - ML - gap - 8
  const CW = Math.round(clamp(usable * 0.6, 110, 360))
  const RW = Math.max(60, usable - CW)
  const CH = Math.round(clamp(CW * 0.85, 130, 250))
  const BH = Math.round(clamp(CH * 0.8, 100, 190))
  const top = 10
  const vRow = 18
  const H = top + CH + vRow + BH + 22
  const cx0 = ML
  const bx0 = ML
  const by0 = top + CH + vRow
  const rx0 = ML + CW + gap
  const sv = (v: number) => cx0 + ((v - vRange[0]) / (vRange[1] - vRange[0])) * CW
  const si = (i: number) => top + (1 - (i - iRange[0]) / (iRange[1] - iRange[0])) * CH
  const sb = (t: number) => by0 + (t / tEnd) * BH
  const tx = (t: number) => rx0 + (t / tEnd) * RW
  const s: ProjScales = {
    sv,
    si,
    sb,
    tx,
    centre: { x0: cx0, y0: top, w: CW, h: CH },
    right: { x0: rx0, y0: top, w: RW, h: CH },
    bottom: { x0: bx0, y0: by0, w: CW, h: BH },
  }
  const N = 240
  const ts = Array.from({ length: N + 1 }, (_, k) => (tEnd * k) / N)
  const curvePts: [number, number][] = []
  for (let k = 0; k <= 160; k++) {
    const v = vRange[0] + ((vRange[1] - vRange[0]) * k) / 160
    const y = si(curve(v))
    if (Number.isFinite(y) && y >= top - 2 && y <= top + CH + 2) curvePts.push([sv(v), y])
  }
  const frame = { fill: 'none', strokeWidth: 1.25, style: { stroke: col('muted') } } as const
  const grid = { strokeWidth: 1, style: { stroke: 'var(--color-line)' } } as const
  const tTicks = [0, tEnd / 2, tEnd]
  const tText = (k: number) => (k === 0 ? '0' : k === 1 ? '2π' : '4π')
  return (
    <div ref={ref} className="w-full">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block max-w-full select-none" style={{ fontSize: 12 }}>
        <defs>
          <clipPath id={cid}>
            <rect x={cx0} y={top} width={CW} height={CH} />
          </clipPath>
        </defs>
        {/* grids */}
        {vTicks.map((t) => (
          <g key={`v${t.at}`}>
            <line x1={sv(t.at)} x2={sv(t.at)} y1={top} y2={top + CH} {...grid} />
            <line x1={sv(t.at)} x2={sv(t.at)} y1={by0} y2={by0 + BH} {...grid} />
            <T x={sv(t.at)} y={top + CH + 14} role="muted">
              {t.text}
            </T>
          </g>
        ))}
        {iTicks.map((t) => (
          <g key={`i${t.at}`}>
            <line x1={cx0} x2={cx0 + CW} y1={si(t.at)} y2={si(t.at)} {...grid} />
            <line x1={rx0} x2={rx0 + RW} y1={si(t.at)} y2={si(t.at)} {...grid} />
            <T x={cx0 - 5} y={si(t.at) + 4} anchor="end" role="muted">
              {t.text}
            </T>
          </g>
        ))}
        {tTicks.map((t, k) => (
          <g key={`t${k}`}>
            <line x1={bx0} x2={bx0 + CW} y1={sb(t)} y2={sb(t)} {...grid} />
            <T x={bx0 - 5} y={sb(t) + (k === 0 ? 10 : k === 2 ? 0 : 4)} anchor="end" role="muted">
              {tText(k)}
            </T>
            <line x1={tx(t)} x2={tx(t)} y1={top} y2={top + CH} {...grid} />
            <T x={clamp(tx(t), rx0 + 8, rx0 + RW - 8)} y={top + CH + 14} role="muted">
              {tText(k)}
            </T>
          </g>
        ))}
        <rect x={cx0} y={top} width={CW} height={CH} {...frame} />
        <rect x={rx0} y={top} width={RW} height={CH} {...frame} />
        <rect x={bx0} y={by0} width={CW} height={BH} {...frame} />
        {/* axis names */}
        <T x={cx0 + CW - 3} y={top + CH - 5} anchor="end" role="muted" italic>
          {vLabel}
        </T>
        <T x={cx0 + 4} y={top + 13} anchor="start" role="muted" italic>
          {iLabel}
        </T>
        <T x={rx0 + RW - 3} y={top + CH - 5} anchor="end" role="muted" italic>
          ωt
        </T>
        <T x={bx0 + 4} y={by0 + BH - 5} anchor="start" role="muted" italic>
          ωt ↓
        </T>
        {/* centre content */}
        <g clipPath={`url(#${cid})`}>
          {overCentre?.(s)}
          <path d={path(curvePts)} fill="none" strokeWidth={2.4} strokeLinejoin="round" style={{ stroke: col(curveRole) }} />
        </g>
        {/* input waveform, rotated */}
        <path d={path(ts.map((t) => [sv(input(t)), sb(t)] as [number, number]))} fill="none" strokeWidth={2} style={{ stroke: col('c2') }} />
        {overBottom?.(s)}
        {/* outputs */}
        {overRight?.(s)}
        {outputs.map((o, k) => (
          <path
            key={k}
            d={path(ts.map((t) => [tx(t), si(o.f(t))] as [number, number]).filter((p) => p[1] >= top - 3 && p[1] <= top + CH + 3))}
            fill="none"
            strokeWidth={o.w ?? 2}
            strokeDasharray={o.dashed ? '5 4' : undefined}
            style={{ stroke: col(o.role), opacity: o.opacity }}
          />
        ))}
        {/* construction lines */}
        {guides.map((t) => {
          const v = input(t)
          const i = curve(v)
          return (
            <g key={t} style={{ stroke: col('muted') }} strokeWidth={1.1} strokeDasharray="4 3" fill="none">
              <path d={`M${sv(v)},${sb(t)} L${sv(v)},${si(i)} L${tx(t)},${si(i)}`} />
              <circle cx={sv(v)} cy={sb(t)} r={3} style={{ fill: col('c2'), stroke: 'none' }} />
              <circle cx={sv(v)} cy={si(i)} r={3} style={{ fill: col('c1'), stroke: 'none' }} />
              <circle cx={tx(t)} cy={si(i)} r={3} style={{ fill: col('c4'), stroke: 'none' }} />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/** Tick helpers. */
export const ticks = (vals: number[], f: (v: number) => string): TickSpec[] => vals.map((v) => ({ at: v, text: f(v) }))
