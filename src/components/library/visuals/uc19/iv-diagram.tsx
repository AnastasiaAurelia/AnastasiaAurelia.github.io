import { useContainerWidth } from '@/components/long-form/chart-kit'
import { ACCENT } from './shared'

/**
 * The instrumental-variables diagram of Chapter 9 (f9-1, and in miniature in i9-1), drawn in pixel space from the measured width
 * so that every label stays at 11 px or more: nodes z, S, y on a row, A above S and y, with crossed dashed links for the
 * exclusion restriction. Long descriptions live in an HTML key under the figure, not in the SVG.
 */
export interface IvDiagramLabels {
  pi: string
  rho: string
  delta: string
  gamma: string
  /** When set, a red direct arrow z → y replaces the crossed "no direct effect" link; thickness ∝ `thetaWidth`. */
  theta?: { text: string; width: number }
}

type P = [number, number]
const INK = 'var(--color-ink)'
const MUTED = 'var(--color-ink-muted)'

/** Point where the ray from the centre of a w × h box (at `c`) towards `to` leaves the box, pushed out by `gap` px. */
function edge(c: P, w: number, h: number, to: P, gap = 3): P {
  const dx = to[0] - c[0]
  const dy = to[1] - c[1]
  const t = Math.min(dx === 0 ? Infinity : w / 2 / Math.abs(dx), dy === 0 ? Infinity : h / 2 / Math.abs(dy))
  const len = Math.hypot(dx, dy) || 1
  return [c[0] + dx * t + (dx / len) * gap, c[1] + dy * t + (dy / len) * gap]
}

function Head({ from, to, colour, size = 9 }: { from: P; to: P; colour: string; size?: number }) {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0])
  const p = (da: number): string => `${to[0] - size * Math.cos(a + da)},${to[1] - size * Math.sin(a + da)}`
  return <polygon points={`${to[0]},${to[1]} ${p(0.4)} ${p(-0.4)}`} style={{ fill: colour }} />
}

function Arrow({ a, b, colour = INK, width = 2 }: { a: P; b: P; colour?: string; width?: number }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const end: P = [b[0] - ((b[0] - a[0]) / len) * 6, b[1] - ((b[1] - a[1]) / len) * 6]
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={end[0]} y2={end[1]} style={{ stroke: colour }} strokeWidth={width} />
      <Head from={a} to={b} colour={colour} size={7 + width} />
    </g>
  )
}

function Cross({ at, size = 6 }: { at: P; size?: number }) {
  return (
    <g style={{ stroke: ACCENT }} strokeWidth={2.5} strokeLinecap="round">
      <line x1={at[0] - size} y1={at[1] - size} x2={at[0] + size} y2={at[1] + size} />
      <line x1={at[0] - size} y1={at[1] + size} x2={at[0] + size} y2={at[1] - size} />
    </g>
  )
}

function Label({ at, children, anchor = 'middle', bold }: { at: P; children: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean }) {
  return (
    <text x={at[0]} y={at[1]} textAnchor={anchor} fontSize={11} fontWeight={bold ? 600 : 400} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4} style={{ fill: INK }}>
      {children}
    </text>
  )
}

function Node({ at, w, h, series, lines, dashed }: { at: P; w: number; h: number; series: string; lines: string[]; dashed?: boolean }) {
  return (
    <g>
      <rect x={at[0] - w / 2} y={at[1] - h / 2} width={w} height={h} rx={8} style={{ fill: `color-mix(in srgb, var(--${series}) 22%, var(--color-paper))`, stroke: `var(--${series})` }} strokeWidth={2} strokeDasharray={dashed ? '5 4' : undefined} />
      {lines.map((t, i) => (
        <text key={t} x={at[0]} y={at[1] + (i - (lines.length - 1) / 2) * 13 + 4} textAnchor="middle" fontSize={11} fontWeight={i === 0 ? 700 : 400} style={{ fill: INK }}>
          {t}
        </text>
      ))}
    </g>
  )
}

export function IvDiagram({ labels, label }: { labels: IvDiagramLabels; label: string }) {
  const [ref, width] = useContainerWidth(560)
  const nw = width < 340 ? 66 : width < 520 ? 84 : 104
  const nh = 40
  const ah = 54
  const m = 4
  const xz = m + nw / 2
  const xy = Math.max(xz + 6 * 20, width - m - nw / 2)
  const u = (xy - xz) / 6
  const yu = Math.min(70, Math.max(30, u * 1.05))
  const base = 2 * yu + ah / 2 + 18
  const z: P = [xz, base]
  const S: P = [xz + 3 * u, base]
  const Y: P = [xy, base]
  const A: P = [xz + 4.5 * u, base - 2 * yu]
  const ctrl: P = [xz + 3 * u, base + 1.5 * yu]
  const mid: P = [(z[0] + 2 * ctrl[0] + Y[0]) / 4, (z[1] + 2 * ctrl[1] + Y[1]) / 4]
  const height = Math.round(mid[1] + 30)
  const zy0: P = [z[0] + nw / 2 - 6, z[1] + nh / 2]
  const zy1: P = [Y[0] - nw / 2 + 6, Y[1] + nh / 2]
  const zS = [edge(z, nw, nh, S), edge(S, nw, nh, z)] as const
  const SY = [edge(S, nw, nh, Y), edge(Y, nw, nh, S)] as const
  const AS = [edge(A, nw, ah, S), edge(S, nw, nh, A)] as const
  const AY = [edge(A, nw, ah, Y), edge(Y, nw, nh, A)] as const
  const zA = [edge(z, nw, nh, A, 4), edge(A, nw, ah, z, 4)] as const
  const zAMid: P = [(zA[0][0] + zA[1][0]) / 2, (zA[0][1] + zA[1][1]) / 2]
  const th = labels.theta
  const curve = `M${zy0[0]},${zy0[1]} Q${ctrl[0]},${ctrl[1] + nh / 2 + yu * 0.1} ${zy1[0]},${zy1[1]}`
  const curveMid: P = [(zy0[0] + 2 * ctrl[0] + zy1[0]) / 4, (zy0[1] + 2 * (ctrl[1] + nh / 2 + yu * 0.1) + zy1[1]) / 4]
  const thick = 3.5
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block max-w-full select-none">
        {/* ruled-out links */}
        <line x1={zA[0][0]} y1={zA[0][1]} x2={zA[1][0]} y2={zA[1][1]} style={{ stroke: MUTED }} strokeWidth={1.5} strokeDasharray="6 5" opacity={0.7} />
        <Cross at={zAMid} />
        <Label at={[zAMid[0] - 8, zAMid[1] - 10]} anchor="end">
          no link
        </Label>
        {th ? (
          <g>
            <path d={curve} fill="none" style={{ stroke: ACCENT }} strokeWidth={th.width} />
            <Head from={[zy1[0] - 30, zy1[1] + 14]} to={zy1} colour={ACCENT} size={9 + th.width} />
            <Label at={[curveMid[0], curveMid[1] + 16]} bold>
              {th.text}
            </Label>
          </g>
        ) : (
          <g>
            <path d={curve} fill="none" style={{ stroke: MUTED }} strokeWidth={1.5} strokeDasharray="6 5" opacity={0.7} />
            <Cross at={curveMid} />
            <Label at={[curveMid[0], curveMid[1] + 18]}>no direct effect</Label>
          </g>
        )}
        {/* causal arrows */}
        <Arrow a={zS[0]} b={zS[1]} />
        <Arrow a={SY[0]} b={SY[1]} />
        <Arrow a={AS[0]} b={AS[1]} width={thick} />
        <Arrow a={AY[0]} b={AY[1]} width={thick} />
        <Label at={[(zS[0][0] + zS[1][0]) / 2, base - 8]} bold>
          {labels.pi}
        </Label>
        <Label at={[(SY[0][0] + SY[1][0]) / 2, base - 8]} bold>
          {labels.rho}
        </Label>
        <Label at={[(AS[0][0] + AS[1][0]) / 2 - 8, (AS[0][1] + AS[1][1]) / 2 - 4]} anchor="end" bold>
          {labels.delta}
        </Label>
        <Label at={[(AY[0][0] + AY[1][0]) / 2 + 8, (AY[0][1] + AY[1][1]) / 2 - 4]} anchor="start" bold>
          {labels.gamma}
        </Label>
        {/* nodes */}
        <Node at={z} w={nw} h={nh} series="lib-c1" lines={['z', 'instrument']} />
        <Node at={S} w={nw} h={nh} series="lib-c2" lines={['S', 'schooling']} />
        <Node at={Y} w={nw} h={nh} series="lib-c3" lines={['y', 'earnings']} />
        <Node at={A} w={nw} h={ah} series="lib-c4" lines={['A', 'ability', 'unobserved']} dashed />
      </svg>
    </div>
  )
}
