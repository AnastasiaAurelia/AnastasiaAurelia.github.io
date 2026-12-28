import { useId, type ReactNode } from 'react'
import type { Series } from '@/components/library/viz-kit'

/**
 * Block-diagram primitives for UC05 (transfer-function diagrams): boxes, summing circles, arrows and signal labels in an
 * SVG with a fixed 360-unit-wide viewBox (the text is 14 units, so it stays ≥ 11 px down to a ~285 px figure).
 */
export const BLOCK_W = 360

export function BlockSvg({ height, label, children }: { height: number; label: string; children: (arrowId: string) => ReactNode }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox={`0 0 ${BLOCK_W} ${height}`} role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-[26rem]">
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--color-ink)' }} />
        </marker>
      </defs>
      {children(`${id}-a`)}
    </svg>
  )
}

/** Rounded box with a centred label (subscripts allowed through Unicode). */
export function Blk({ x, y, w, h, children, series = 'lib-c1' }: { x: number; y: number; w: number; h: number; children: ReactNode; series?: Series }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} style={{ fill: `var(--${series})`, fillOpacity: 0.15, stroke: `var(--${series})` }} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" className="fill-ink text-[14px] font-semibold">
        {children}
      </text>
    </g>
  )
}

/** Summing circle with optional sign labels (`signs` gives the text and position of each sign). */
export function Sum({ cx, cy, r = 12, series = 'lib-c2', signs = [] }: { cx: number; cy: number; r?: number; series?: Series; signs?: { x: number; y: number; t: string }[] }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} style={{ fill: `var(--${series})`, fillOpacity: 0.15, stroke: `var(--${series})` }} strokeWidth={2} />
      {signs.map((s) => (
        <text key={`${s.x}-${s.y}`} x={s.x} y={s.y} textAnchor="middle" className="fill-ink text-[14px] font-semibold">
          {s.t}
        </text>
      ))}
    </g>
  )
}

/** Polyline arrow along the given points; the arrowhead is on the last segment. */
export function Wire({ pts, head, head0, dot }: { pts: [number, number][]; head: string; head0?: boolean; dot?: boolean }) {
  return (
    <g>
      <path d={`M${pts.map((p) => p.join(',')).join('L')}`} fill="none" className="stroke-ink" strokeWidth={1.75} markerEnd={`url(#${head})`} markerStart={head0 ? `url(#${head})` : undefined} />
      {dot ? <circle cx={pts[0][0]} cy={pts[0][1]} r={3.5} className="fill-ink" /> : null}
    </g>
  )
}

/** Signal label (series colour c4). */
export function Sig({ x, y, anchor = 'middle', children }: { x: number; y: number; anchor?: 'start' | 'middle' | 'end'; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="text-[14px] font-semibold" style={{ fill: 'var(--lib-c4)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
      {children}
    </text>
  )
}

export function CascadeSvg() {
  return (
    <BlockSvg height={90} label="Cascade: the input F(s) enters box W₁(s); its output X = W₁F enters box W₂(s); the output is Y = W₂W₁F.">
      {(h) => (
        <>
          <Wire pts={[[4, 55], [56, 55]]} head={h} />
          <Sig x={30} y={44}>F(s)</Sig>
          <Blk x={56} y={35} w={60} h={40}>W₁(s)</Blk>
          <Wire pts={[[116, 55], [206, 55]]} head={h} />
          <Sig x={161} y={44}>X = W₁F</Sig>
          <Blk x={206} y={35} w={60} h={40} series="lib-c1">W₂(s)</Blk>
          <Wire pts={[[266, 55], [356, 55]]} head={h} />
          <Sig x={311} y={44}>Y = W₂W₁F</Sig>
        </>
      )}
    </BlockSvg>
  )
}

export function ParallelSvg() {
  return (
    <BlockSvg height={170} label="Parallel: the input F(s) splits into two branches, one through W₁(s) giving X₁ = W₁F and one through W₂(s) giving X₂ = W₂F; a summing circle adds them (plus and plus) to give Y = (W₁ + W₂)F.">
      {(h) => (
        <>
          <Wire pts={[[4, 85], [44, 85]]} head={h} />
          <Sig x={24} y={74}>F(s)</Sig>
          <circle cx={44} cy={85} r={3.5} className="fill-ink" />
          <Wire pts={[[44, 85], [44, 40], [84, 40]]} head={h} />
          <Wire pts={[[44, 85], [44, 130], [84, 130]]} head={h} />
          <Blk x={84} y={20} w={60} h={40}>W₁(s)</Blk>
          <Blk x={84} y={110} w={60} h={40}>W₂(s)</Blk>
          <Wire pts={[[144, 40], [230, 40], [230, 72]]} head={h} />
          <Wire pts={[[144, 130], [230, 130], [230, 98]]} head={h} />
          <Sig x={187} y={30}>X₁ = W₁F</Sig>
          <Sig x={187} y={120}>X₂ = W₂F</Sig>
          <Sum cx={230} cy={85} signs={[{ x: 216, y: 66, t: '+' }, { x: 244, y: 114, t: '+' }]} />
          <Wire pts={[[242, 85], [356, 85]]} head={h} />
          <Sig x={246} y={74} anchor="start">Y = (W₁+W₂)F</Sig>
        </>
      )}
    </BlockSvg>
  )
}

/** Feedback loop; the return path (box "× g") runs below the forward path. `gLabel` is the text on the feedback box. */
export function FeedbackSvg({ gLabel = '× g', wLabel = 'W(s)' }: { gLabel?: string; wLabel?: string }) {
  return (
    <BlockSvg height={170} label={`Feedback: the input F(s) enters a summing circle with plus; the circle output V = F − gY enters box ${wLabel}, whose output is Y = WV. Y is tapped after the box and returned below through the box ${gLabel} to the summing circle with a minus sign.`}>
      {(h) => (
        <>
          <Wire pts={[[4, 70], [54, 70]]} head={h} />
          <Sig x={26} y={58}>F(s)</Sig>
          <Sum cx={66} cy={70} signs={[{ x: 46, y: 62, t: '+' }, { x: 80, y: 96, t: '−' }]} />
          <Wire pts={[[78, 70], [170, 70]]} head={h} />
          <Sig x={124} y={58}>V = F − gY</Sig>
          <Blk x={170} y={50} w={64} h={40}>{wLabel}</Blk>
          <Wire pts={[[234, 70], [356, 70]]} head={h} />
          <Sig x={300} y={58}>Y = WV</Sig>
          <circle cx={300} cy={70} r={3.5} className="fill-ink" />
          <Wire pts={[[300, 70], [300, 135], [214, 135]]} head={h} />
          <Blk x={146} y={115} w={68} h={40} series="lib-c2">{gLabel}</Blk>
          <Wire pts={[[146, 135], [66, 135], [66, 82]]} head={h} />
          <Sig x={106} y={126}>gY</Sig>
          <Sig x={330} y={124}>Y</Sig>
        </>
      )}
    </BlockSvg>
  )
}
