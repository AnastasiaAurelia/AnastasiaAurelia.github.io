import { useMemo } from 'react'
import { Arrow, SeriesLine, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { curvePath, type Pt as PlotPt } from '@/components/library/plot-kit'
import { clipPolyline, clipSeg, eig2, eigenLines, headOn, orbit, period, ringStarts, TOL, type Mat2, type OrbitOpts, type Pt } from './lin2'

type Ser = Series | 'lib-ink'

const colourOf = (s: Ser, muted?: boolean) => (muted ? 'var(--color-ink-muted)' : `var(--${s})`)

/** Pieces of a polyline cut at the window, drawn as one path (inside a <Plane>, which also clips at the frame). */
export function Trace({ pieces, series = 'lib-c1', width = 2, opacity, dashed, muted }: { pieces: Pt[][]; series?: Ser; width?: number; opacity?: number; dashed?: boolean; muted?: boolean }) {
  const { sx, sy } = usePlane()
  const d = pieces.map((pc) => pc.map((q, i) => `${i ? 'L' : 'M'}${sx(q[0]).toFixed(2)},${sy(q[1]).toFixed(2)}`).join('')).join('')
  if (!d) return null
  return <path d={d} className="fill-none" style={{ stroke: colourOf(series, muted), opacity }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} strokeLinejoin="round" strokeLinecap="round" />
}

/** A path clipped to the plane's window (exactly, never rescaled) and drawn. */
export function ClippedTrace({ pts, ...rest }: { pts: Pt[]; series?: Ser; width?: number; opacity?: number; dashed?: boolean; muted?: boolean }) {
  const { domain } = usePlane()
  const pieces = clipPolyline(pts, domain.x, domain.y)
  return <Trace pieces={pieces} {...rest} />
}

/** A path clipped to the window with one direction arrowhead (direction of increasing index) at fraction `headFrac` of its longest visible piece. */
export function ArrowPath({ pts, series = 'lib-c1', width = 2, opacity, headFrac = 0.5, head = true, headSize, dashed, muted }: { pts: Pt[]; series?: Ser; width?: number; opacity?: number; headFrac?: number; head?: boolean; headSize?: number; dashed?: boolean; muted?: boolean }) {
  const { domain } = usePlane()
  const pieces = clipPolyline(pts, domain.x, domain.y)
  const h = head ? headOn(pieces, headFrac, 0.25) : null
  return (
    <g>
      <Trace pieces={pieces} series={series} width={width} opacity={opacity} dashed={dashed} muted={muted} />
      {h ? <Head at={h.at} dir={h.dir} series={series} size={headSize} muted={muted} /> : null}
    </g>
  )
}

/** Arrowhead (filled triangle, pixel size) at a plane point pointing along the plane direction `dir`. */
export function Head({ at, dir, series = 'lib-c1', size = 9, muted }: { at: Vec2; dir: Vec2; series?: Ser; size?: number; muted?: boolean }) {
  const { sx, sy } = usePlane()
  const px = sx(at[0] + dir[0]) - sx(at[0])
  const py = sy(at[1] + dir[1]) - sy(at[1])
  const n = Math.hypot(px, py)
  if (!(n > 0)) return null
  const ux = px / n
  const uy = py / n
  const cx = sx(at[0])
  const cy = sy(at[1])
  const tip = [cx + (ux * size) / 2, cy + (uy * size) / 2]
  const b1 = [cx - (ux * size) / 2 - (uy * size) / 3, cy - (uy * size) / 2 + (ux * size) / 3]
  const b2 = [cx - (ux * size) / 2 + (uy * size) / 3, cy - (uy * size) / 2 - (ux * size) / 3]
  return <polygon points={`${tip[0]},${tip[1]} ${b1[0]},${b1[1]} ${b2[0]},${b2[1]}`} style={{ fill: colourOf(series, muted), stroke: 'var(--color-paper)' }} strokeWidth={0.75} />
}

/** Dash patterns beyond solid/dashed/dotted (e.g. dash-dot) for a sampled curve. */
export function DashCurve({ pts, series = 'lib-c1', width = 2, dash, opacity }: { pts: PlotPt[]; series?: Ser; width?: number; dash: string; opacity?: number }) {
  const { sx, sy, domain } = usePlane()
  const span = domain.y[1] - domain.y[0]
  const d = curvePath(pts, sx, sy, domain.y[0] - 2 * span, domain.y[1] + 2 * span)
  if (!d) return null
  return <path d={d} className="fill-none" style={{ stroke: colourOf(series), opacity }} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" />
}

/** The orbit of u' = A u through p, drawn clipped to the window with one direction arrowhead at fraction `headFrac` of its visible length. */
export function Orbit({ A, p, series = 'lib-c1', width = 2, head = true, headFrac = 0.5, headSize, opts, opacity, muted }: { A: Mat2; p: Pt; series?: Ser; width?: number; head?: boolean; headFrac?: number; headSize?: number; opts?: OrbitOpts; opacity?: number; muted?: boolean }) {
  const { domain } = usePlane()
  const key = `${A[0][0]},${A[0][1]},${A[1][0]},${A[1][1]},${p[0]},${p[1]},${opts?.rMax},${opts?.rMin},${opts?.fwd},${opts?.bwd},${domain.x},${domain.y}`
  const pieces = useMemo(() => {
    const half = Math.max(Math.abs(domain.x[0]), Math.abs(domain.x[1]), Math.abs(domain.y[0]), Math.abs(domain.y[1]))
    const pts = orbit(A, p, { rMax: 4 * half, ...opts })
    return clipPolyline(pts, domain.x, domain.y)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const h = head ? headOn(pieces, headFrac, 0.25) : null
  return (
    <g>
      <Trace pieces={pieces} series={series} width={width} opacity={opacity} muted={muted} />
      {h ? <Head at={h.at} dir={h.dir} series={series} size={headSize} muted={muted} /> : null}
    </g>
  )
}

/** Vector from the origin to p drawn as an arrow; when p is outside the window the arrow is cut at the frame with its head on the border. */
export function ClippedArrow({ to, from = [0, 0], series = 'lib-c1', width = 2.5, dashed, muted }: { to: Vec2; from?: Vec2; series?: Ser; width?: number; dashed?: boolean; muted?: boolean }) {
  const { domain, sx, sy } = usePlane()
  const inside = to[0] >= domain.x[0] && to[0] <= domain.x[1] && to[1] >= domain.y[0] && to[1] <= domain.y[1]
  if (inside) return <Arrow from={from} to={to} series={series as Series} width={width} dashed={dashed} muted={muted} />
  const c = Number.isFinite(to[0]) && Number.isFinite(to[1]) ? clipSeg(from, to, domain.x, domain.y) : null
  if (!c) return null
  const [a, b] = c
  return (
    <g>
      <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} style={{ stroke: colourOf(series, muted) }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
      <Head at={b} dir={[to[0] - from[0], to[1] - from[1]]} series={series} size={11} muted={muted} />
    </g>
  )
}

/** Transparent layer over the whole window reporting clicked plane coordinates. Put it first so handles stay on top. */
export function ClickLayer({ onPick }: { onPick: (p: Pt) => void }) {
  const { sx, sy, inv, domain } = usePlane()
  return (
    <rect
      x={sx(domain.x[0])}
      y={sy(domain.y[1])}
      width={sx(domain.x[1]) - sx(domain.x[0])}
      height={sy(domain.y[0]) - sy(domain.y[1])}
      className="cursor-crosshair"
      style={{ fill: 'transparent' }}
      onClick={(e) => {
        const svg = e.currentTarget.ownerSVGElement
        if (!svg) return
        const r = svg.getBoundingClientRect()
        const q = inv(e.clientX - r.left, e.clientY - r.top)
        onPick([Number(q[0].toFixed(2)), Number(q[1].toFixed(2))])
      }}
    />
  )
}

/** Start points and styles of a representative portrait of u' = A u in the window [−half, half]². */
export interface AutoOrbit {
  p: Pt
  fwd?: number
  bwd?: number
  series: Ser
}

export function autoOrbits(A: Mat2, half: number): AutoOrbit[] {
  const e = eig2(A)
  const out: AutoOrbit[] = []
  const per = period(A)
  if (per !== null) {
    for (const r of [0.35, 0.65, 0.95]) out.push({ p: [r * half, 0], fwd: per, bwd: 0, series: 'lib-c1' })
    return out
  }
  const scalar = Math.abs(A[0][1]) <= TOL && Math.abs(A[1][0]) <= TOL && Math.abs(A[0][0] - A[1][1]) <= TOL
  const starts = scalar ? ringStarts(12, [0.6 * half]) : ringStarts(8, [0.45 * half, 0.8 * half])
  for (const p of starts) out.push({ p, series: 'lib-c1' })
  if (!scalar && (e.kind === 'real' || e.kind === 'repeated')) {
    for (const { lambda, v } of eigenLines(A)) {
      if (Math.abs(lambda) <= TOL) continue
      const n = Math.hypot(v[0], v[1])
      for (const s of [1, -1]) out.push({ p: [(s * 0.5 * half * v[0]) / n, (s * 0.5 * half * v[1]) / n], series: 'lib-c2' })
    }
  }
  return out
}

/** Direction of the line of critical points (kernel of A) when det A = 0 and A ≠ 0, else null. */
export function kernelDir(A: Mat2): Pt | null {
  const [[a, b], [c, d]] = A
  if (Math.abs(a * d - b * c) > TOL) return null
  if (Math.hypot(a, b) > TOL) return [b, -a]
  if (Math.hypot(c, d) > TOL) return [d, -c]
  return null
}

/** Whole-line (infinite) eigenline in a series colour, clipped to the window. */
export function LineOf({ v, series, width = 1.75, dashed, label, labelAt, labelOffset }: { v: Pt; series: Ser; width?: number; dashed?: boolean; label?: string; labelAt?: number; labelOffset?: Vec2 }) {
  return <SeriesLine p={[0, 0]} d={v} series={series} width={width} dashed={dashed} label={label} labelAt={labelAt} labelOffset={labelOffset} />
}

/**
 * A small standalone phase portrait (pixel-space SVG group) of u' = A u, window [−half, half]², `size` px wide,
 * for thumbnails inside a diagram. Orbits are the exact orbits of `autoOrbits`.
 */
export function MiniPortrait({ A, x, y, size, half = 3 }: { A: Mat2; x: number; y: number; size: number; half?: number }) {
  const orbits = useMemo(() => autoOrbits(A, half), [A, half])
  const kd = kernelDir(A)
  const map = (q: Pt): Pt => [((q[0] / half + 1) / 2) * size, ((1 - q[1] / half) / 2) * size]
  const paths = useMemo(
    () =>
      orbits.map((o) => {
        const pts = orbit(A, o.p, { rMax: 4 * half, rMin: 0.05 * half, fwd: o.fwd ?? 20, bwd: o.bwd ?? 20, maxPts: 400 })
        const pieces = clipPolyline(pts, [-half, half], [-half, half])
        return { series: o.series, pieces, head: headOn(pieces, 0.5, 0.2 * half) }
      }),
    [A, orbits, half],
  )
  const d = (pieces: Pt[][]) => pieces.map((pc) => pc.map((q, i) => { const m = map(q); return `${i ? 'L' : 'M'}${m[0].toFixed(1)},${m[1].toFixed(1)}` }).join('')).join('')
  const line = kd ? clipSeg([-kd[0] * 1e3, -kd[1] * 1e3], [kd[0] * 1e3, kd[1] * 1e3], [-half, half], [-half, half]) : null
  const noMotion = A.flat().every((v) => Math.abs(v) <= TOL)
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={size} height={size} rx={3} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-line)' }} strokeWidth={1} />
      {line ? <path d={`M${map(line[0])[0]},${map(line[0])[1]}L${map(line[1])[0]},${map(line[1])[1]}`} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.5} /> : null}
      {paths.map((o, i) => (
        <g key={i}>
          <path d={d(o.pieces)} className="fill-none" style={{ stroke: `var(--${o.series})` }} strokeWidth={1.25} />
          {o.head
            ? (() => {
                const m = map(o.head.at)
                const m2 = map([o.head.at[0] + o.head.dir[0], o.head.at[1] + o.head.dir[1]])
                const ux = m2[0] - m[0]
                const uy = m2[1] - m[1]
                const n = Math.hypot(ux, uy) || 1
                const nx = ux / n
                const ny = uy / n
                const s = 5
                return <polygon points={`${m[0] + nx * s},${m[1] + ny * s} ${m[0] - nx * s - ny * 2.5},${m[1] - ny * s + nx * 2.5} ${m[0] - nx * s + ny * 2.5},${m[1] - ny * s - nx * 2.5}`} style={{ fill: `var(--${o.series})` }} />
              })()
            : null}
        </g>
      ))}
      {noMotion ? null : <circle cx={size / 2} cy={size / 2} r={2.25} style={{ fill: 'var(--lib-c4)' }} />}
    </g>
  )
}
