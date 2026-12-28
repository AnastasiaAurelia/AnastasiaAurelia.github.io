import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, DragPoint, LegendItem, Plane, PlaneText, Poly, Ring, fmt, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, OnOff, Panel, SeriesDot, ToolRow, WideOnly, piLabel, ticks } from './shared'
import { ArrowPath, ClickLayer, ClippedTrace, Head, LineOf, MiniPortrait, Orbit, kernelDir } from './phase'
import { clipPolyline, eigenLines, eigText, fmtAny, sampleParam, TOL, type Mat2, type Pt } from './lin2'
import { companion } from './math-ch16'
import {
  F171_LATTICE,
  F171_SCALE,
  F171_TIMES,
  F172_PANELS,
  F173_A,
  F173_COEFFS,
  F173_FAST,
  F173_SLOW,
  F174_PANELS,
  F175_ITEMS,
  F176_NAMES1,
  F176_NAMES2,
  F176_PATH1,
  F176_PATH2,
  I171_DEFAULT,
  I171_LIMITS,
  I171_STARTS,
  I172_DEFAULT,
  I172_STARTS,
  I172_TRAIL,
  classifyCompanion,
  classifyMatrix,
  f171,
  f171Field,
  f173,
  snapTD,
  type Portrait,
  type Ser,
  type TdItem,
} from './math-ch17'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

const parabola = (T: number) => (T * T) / 4

/** Responsive gallery: 1 column, 2 from 30rem, 3 from 44rem (container queries). */
function Gallery({ cols = 3, children }: { cols?: 3 | 4; children: ReactNode }) {
  const cls = cols === 4 ? 'grid grid-cols-1 gap-6 @min-[30rem]:grid-cols-2 @min-[44rem]:grid-cols-3 @min-[64rem]:grid-cols-4' : 'grid grid-cols-1 gap-6 @min-[30rem]:grid-cols-2 @min-[44rem]:grid-cols-3'
  return (
    <div className="@container">
      <div className={cls}>{children}</div>
    </div>
  )
}

/* ───────────────── portrait panel (f17-2, f17-4) ───────────────── */

function PortraitPlane({ spec, half = 3, maxHeight = 300 }: { spec: Portrait; half?: number; maxHeight?: number }) {
  const kd = spec.line ? kernelDir(spec.A) : null
  return (
    <Plane x={[-half, half]} y={[-half, half]} tickStep={1} maxHeight={maxHeight} label={`Phase portrait ${spec.title}: ${spec.matrix}, ${spec.eigen}. Axes x and y from −${half} to ${half}; arrows on the trajectories show the direction of increasing time.`}>
      {kd ? <LineOf v={kd} series="lib-c4" width={3.5} /> : null}
      {spec.starts.map((s, i) => (
        <Orbit key={i} A={spec.A} p={s.p} series={s.series} width={s.series === 'lib-c2' ? 2.5 : 1.9} opts={{ rMin: 0.05, fwd: s.fwd, bwd: s.bwd }} headSize={8} />
      ))}
      {spec.velocity
        ? (() => {
            const at = spec.velocity.at
            const v: Pt = [spec.A[0][0] * at[0] + spec.A[0][1] * at[1], spec.A[1][0] * at[0] + spec.A[1][1] * at[1]]
            return <Arrow from={at} to={[at[0] + v[0], at[1] + v[1]]} series="lib-c3" width={2.75} />
          })()
        : null}
      {kd ? null : <SeriesDot at={[0, 0]} series="lib-c4" r={4.5} />}
    </Plane>
  )
}

/* ───────────────────────── f17-1 ───────────────────────── */

function F171Fig() {
  const circle = useMemo(() => sampleParam(f171, 0, 2 * Math.PI, 240), [])
  const xs = useMemo(() => sampleFn((t) => Math.cos(t), 0, 2 * Math.PI, 300), [])
  const ys = useMemo(() => sampleFn((t) => -Math.sin(t), 0, 2 * Math.PI, 300), [])
  const names = ['t = 0', 't = π/2', 't = π', 't = 3π/2']
  const labelOff: Pt[] = [[8, -8], [0, 20], [-8, -8], [0, -12]]
  const anchors = ['start', 'middle', 'end', 'middle'] as const
  const xTicks = ticks(0, 2 * Math.PI, Math.PI / 2, 0, piLabel)
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="One solution of x′ = y, y′ = −x seen two ways: as a clockwise circle in the phase plane and as two graphs against time."
      note="Left: the solution (cos t, −sin t) is a point moving clockwise on the unit circle; grey arrows are the velocity field Ax. Right: the same solution as two graphs of time, with the same four moments marked. The phase portrait forgets the time scale but keeps the path and its direction."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <Panel title="phase plane (x, y)">
            <Plane x={[-1.6, 1.6]} y={[-1.6, 1.6]} tickStep={0.5} axisLabels={['x', 'y']} maxHeight={420} label="Phase plane, both axes from −1.6 to 1.6. The solution (cos t, −sin t) runs clockwise on the unit circle; marked points P0 = (1, 0) at t = 0, P1 = (0, −1) at t = π/2, P2 = (−1, 0) at t = π and P3 = (0, 1) at t = 3π/2. Grey arrows show the velocity field (y, −x); the velocity at P0 is (0, −1).">
              {F171_LATTICE.flatMap((x) =>
                F171_LATTICE.map((y) => {
                  const v = f171Field([x, y])
                  return <Arrow key={`${x},${y}`} from={[x, y]} to={[x + F171_SCALE * v[0], y + F171_SCALE * v[1]]} muted width={1.5} />
                }),
              )}
              <ClippedTrace pts={circle} series="lib-c1" width={3} />
              <Head at={[0, -1]} dir={[-1, 0]} series="lib-c1" size={12} />
              <Arrow from={[1, 0]} to={[1, -1]} series="lib-c3" width={2.75} />
              {F171_TIMES.map((t, i) => (
                <SeriesDot key={i} at={f171(t)} series="lib-c4" r={5.5} />
              ))}
              {F171_TIMES.map((t, i) => (
                <PlaneText key={`l${i}`} at={f171(t)} anchor={anchors[i]} offset={labelOff[i]} className="fill-ink text-[12px] font-semibold">{names[i]}</PlaneText>
              ))}
            </Plane>
          </Panel>
          <Panel title="the same solution against time">
            <Plane x={[0, 2 * Math.PI]} y={[-1.5, 1.5]} equal={false} bare aspect={0.8} maxHeight={420} label="Graphs of x(t) = cos t and y(t) = −sin t for t from 0 to 2π, vertical axis −1.5 to 1.5, with dotted vertical lines and dots on both curves at t = 0, π/2, π and 3π/2, labelled P0 to P3.">
              <TickGrid xTicks={xTicks} yTicks={ticks(-1.5, 1.5, 0.5, 1)} xLabel="t" />
              <HLine y={0} dashed={false} />
              {F171_TIMES.map((t) => (
                <VLine key={t} x={t} dotted series="lib-ink" />
              ))}
              <Curve pts={xs} series="lib-c1" width={2.75} />
              <Curve pts={ys} series="lib-c2" width={2.75} />
              {F171_TIMES.map((t, i) => (
                <g key={i}>
                  <SeriesDot at={[t, Math.cos(t)]} series="lib-c1" r={5} />
                  <SeriesDot at={[t, -Math.sin(t)]} series="lib-c2" r={5} />
                  <PlaneText at={[t, 1.38]} anchor={i === 0 ? 'start' : 'middle'} offset={[i === 0 ? 5 : 0, 0]} className="fill-ink text-[12px] font-semibold">{`P${i}`}</PlaneText>
                </g>
              ))}
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">x(t) = cos t; the unit circle, clockwise</LegendItem>
        <LegendItem series="lib-c2">y(t) = −sin t</LegendItem>
        <LegendItem series="lib-c3">velocity (0, −1) at P0 = (1, 0)</LegendItem>
        <LegendItem series="lib-c4">P0 at t = 0, P1 at t = π/2, P2 at t = π, P3 at t = 3π/2</LegendItem>
        <MutedItem>grey arrows: the velocity field A x = (y, −x) on the lattice with spacing 0.5; the zero vector at the origin is a dot</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-2 ───────────────────────── */

function F172Fig() {
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="The five basic portraits: saddle, sink node, source node, centre and sink spiral."
      note="Each panel shows the trajectories of one linear system with the arrow giving the direction of increasing time. Saddle, node, centre and spiral are the four basic shapes; the sign of the real part of the eigenvalues turns inward arrows into outward ones."
    >
      <Gallery>
        {F172_PANELS.map((p) => (
          <Panel key={p.id} title={`${p.title}: ${p.matrix}, ${p.eigen}`}>
            <PortraitPlane spec={p} />
          </Panel>
        ))}
      </Gallery>
      <LegendList>
        <LegendItem series="lib-c1">trajectories, with an arrow for the direction of increasing time</LegendItem>
        <LegendItem series="lib-c2">eigen-rays (straight-line trajectories) where they exist: saddle, nodes</LegendItem>
        <LegendItem series="lib-c3">velocity vector: (0, −1) at (1, 0) for the centre, (−1, −1) at (1, 0) for the spiral</LegendItem>
        <LegendItem series="lib-c4">the critical point at the origin</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-3 ───────────────────────── */

function F173Fig() {
  const entry = useMemo(() => {
    const pts = sampleParam((t) => f173(1, 1, t), -1, 0, 800)
    const pieces = clipPolyline(pts, [-4, 4], [-4, 4])
    const first = pieces[0]
    return first && first.length > 3 ? { from: first[Math.min(first.length - 1, 12)], to: first[0] } : null
  }, [])
  const p1 = f173(1, 1, 1)
  const rays: Pt[] = [[1.2, 2.4], [-1.2, -2.4]]
  const fastRays: Pt[] = [[2.4, -1.2], [-2.4, 1.2]]
  return (
    <Fig
      id="f17-3"
      number="17.3"
      title="A sink node follows the slow eigenline near the origin and the fast eigenline far away."
      note="Phase portrait of x′ = Ax for a stable node. The two straight lines are the eigenvector directions. Trajectories enter the origin tangent to the slow line (smaller |λ|) and, far from the origin, run parallel to the fast line."
    >
      <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} axisLabels={['x', 'y']} maxHeight={520} label="Phase portrait of x' = A x with A = [[−5, 2], [2, −2]], eigenvalues −1 with eigenvector (1, 2), the slow line y = 2x, and −6 with eigenvector (2, −1), the fast line y = −x/2; axes −4 to 4. All trajectories arrive at the origin tangent to the slow line and, far away, run parallel to the fast line. The point of the example solution with c1 = c2 = 1 is (0.373, 0.733) at t = 1 and, off the window, (809.6, −398.0) at t = −1.">
        <LineOf v={F173_SLOW} series="lib-c2" width={1.5} dashed label="slow: λ = −1, v = (1, 2)" labelAt={0.9} labelOffset={[8, 14]} />
        <LineOf v={F173_FAST} series="lib-c3" width={1.5} dashed label="fast: λ = −6, v = (2, −1)" labelAt={0.12} labelOffset={[6, -8]} />
        {F173_COEFFS.map(([c1, c2]) => (
          <Orbit key={`${c1},${c2}`} A={F173_A} p={f173(c1, c2, 0)} series="lib-c1" width={2.25} opts={{ rMin: 0.01, rMax: 50 }} headSize={9} />
        ))}
        {rays.map((p) => (
          <Orbit key={p.join()} A={F173_A} p={p} series="lib-c2" width={3} opts={{ rMin: 0.01 }} headFrac={0.35} />
        ))}
        {fastRays.map((p) => (
          <Orbit key={p.join()} A={F173_A} p={p} series="lib-c3" width={3} opts={{ rMin: 0.01 }} headFrac={0.35} />
        ))}
        <SeriesDot at={[0, 0]} series="lib-c4" r={4.5} />
        <SeriesDot at={p1} series="lib-c4" r={5.5} />
        {entry ? <ArrowPath pts={[entry.from, entry.to]} series="lib-c4" width={2.75} headFrac={0.95} headSize={11} /> : null}
        <WideOnly min={420}>
          <PlaneText at={p1} anchor="start" offset={[10, -10]} className="fill-ink text-[12px] font-semibold">t = 1: (0.373, 0.733)</PlaneText>
          <PlaneText at={[-3.9, 3.7]} anchor="start" className="fill-ink-muted text-[12px]">near the origin: tangent to slow line (λ = −1)</PlaneText>
          <PlaneText at={[-3.9, 3.35]} anchor="start" className="fill-ink-muted text-[12px]">far away: parallel to fast line (λ = −6)</PlaneText>
          <PlaneText at={[3.9, -3.5]} anchor="end" className="fill-ink-muted text-[12px]">far: slope −0.49</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">slow eigenline y = 2x, eigenvalue −1, eigenvector (1, 2): inward arrows on all rays</LegendItem>
        <LegendItem series="lib-c3">fast eigenline y = −x/2, eigenvalue −6, eigenvector (2, −1)</LegendItem>
        <LegendItem series="lib-c1">trajectories c1 e^(−t)(1, 2) + c2 e^(−6t)(2, −1) for (c1, c2) = (1, 1), (1, −1), (−1, 1), (−1, −1), (1, 3), (−1, −3), (1, 0.3), (−1, −0.3)</LegendItem>
        <LegendItem series="lib-c4">c1 = c2 = 1: at t = 1 the point (0.373, 0.733); at t = −1 the point (809.6, −398.0) is far off the window (arrow, slope −398.0/809.6 = −0.49)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-4 ───────────────────────── */

function F174Fig() {
  return (
    <Fig
      id="f17-4"
      number="17.4"
      title="Gallery of the eleven portrait types of a real 2 by 2 linear system."
      note="The eleven cases of the classification. Time direction is shown by the arrows. The borderline types (stars, defective nodes, lines of critical points, centre) occur on the boundaries of the regions of the trace-determinant diagram."
    >
      <Gallery>
        {F174_PANELS.map((p) => (
          <Panel key={p.id} title={`${p.title}`} footer={`${p.matrix}; ${p.eigen}`}>
            <PortraitPlane spec={p} maxHeight={260} />
          </Panel>
        ))}
        <div className="min-w-0 self-center">
          <p className="label-mono text-ink-muted">key</p>
          <LegendList>
            <LegendItem series="lib-c1">trajectories, arrows for time</LegendItem>
            <LegendItem series="lib-c2">eigenlines (axes)</LegendItem>
            <LegendItem series="lib-c4">critical point, or the critical line of panels 4 and 5</LegendItem>
          </LegendList>
        </div>
      </Gallery>
    </Fig>
  )
}

/* ───────────── the (T, D) diagram: thumbnails in a plane ───────────── */

function TdMarks({ items, size, minWide = 560 }: { items: TdItem[]; size: number; minWide?: number }) {
  const { sx, sy, width } = usePlane()
  const wide = width >= minWide
  return (
    <g>
      {items.map((it) => {
        const cx = sx(it.at[0])
        const cy = sy(it.at[1])
        if (!wide) {
          return (
            <g key={it.n}>
              <circle cx={cx} cy={cy} r={9} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.25} />
              <text x={cx} y={cy + 4} textAnchor="middle" className="fill-ink text-[11px] font-semibold">{it.n}</text>
            </g>
          )
        }
        const ly = it.label === 'above' ? cy - size / 2 - 5 : cy + size / 2 + 13
        return (
          <g key={it.n}>
            <MiniPortrait A={it.A} x={cx - size / 2} y={cy - size / 2} size={size} />
            <circle cx={cx - size / 2 + 8} cy={cy - size / 2 + 8} r={8} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1} />
            <text x={cx - size / 2 + 8} y={cy - size / 2 + 12} textAnchor="middle" className="fill-ink text-[11px] font-semibold">{it.n}</text>
            <text x={cx} y={ly} textAnchor="middle" className="fill-ink text-[11px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>{it.short}</text>
          </g>
        )
      })}
    </g>
  )
}

function ParabolaLayer() {
  const pts = useMemo(() => sampleFn(parabola, -6, 6, 120), [])
  return <Curve pts={pts} series="lib-c3" width={2.75} />
}

/* ───────────────────────── f17-5 ───────────────────────── */

function F175Fig() {
  return (
    <Fig
      id="f17-5"
      number="17.5"
      title="The trace-determinant diagram: every region and boundary with its portrait type and stability."
      note="Each point (T, D) is a matrix; its eigenvalues are (T ± √(T² − 4D))/2. Inside a region all matrices have the same type; the type of the boundary matrices is in between the neighbouring types."
    >
      <Plane x={[-6, 6]} y={[-4, 10]} equal={false} aspect={0.95} maxHeight={680} tickStep={[2, 2]} axisLabels={['T', 'D']} label="Trace-determinant diagram, T from −6 to 6, D from −4 to 10, with the parabola D = T²/4. Below the T axis: saddle (unstable). Between the T axis and the parabola: sink node for T < 0 and source node for T > 0. Above the parabola: sink spiral for T < 0, source spiral for T > 0. On the positive D axis: centre. On the parabola: star or defective node. On the T axis: line of critical points, neutrally stable for T < 0 and unstable for T > 0. At the origin: A = 0 or shear. The open second quadrant T < 0, D > 0 is shaded: asymptotically stable.">
        <Poly pts={[[-6, 0], [0, 0], [0, 10], [-6, 10]]} series="lib-c1" opacity={0.15} width={0} />
        <ParabolaLayer />
        <VLine x={0} dashed={false} series="lib-ink" width={1.5} />
        <HLine y={0} dashed={false} series="lib-ink" width={1.5} />
        <WideOnly min={420}>
          <PlaneText at={[-5.9, 9.4]} anchor="start" className="fill-ink text-[12px] font-semibold">asymptotically stable (T &lt; 0, D &gt; 0)</PlaneText>
        </WideOnly>
        <TdMarks items={F175_ITEMS} size={74} />
      </Plane>
      <LegendList>
        {F175_ITEMS.map((it) => (
          <li key={it.n} className="flex items-baseline gap-2">
            <span className="inline-block min-w-5 text-right font-mono text-ink">{it.n}</span>
            <span>{it.full}</span>
          </li>
        ))}
        <LegendItem series="lib-c3">the parabola D = T²/4 (Δ = 0): real eigenvalues below, complex above</LegendItem>
        <LegendItem series="lib-c1">shaded open second quadrant T &lt; 0, D &gt; 0: asymptotically stable</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-6 ───────────────────────── */

function Thumb({ A, label, caption, series }: { A: Mat2; label: string; caption: string; series: 'lib-c2' | 'lib-c3' }) {
  return (
    <li className="flex w-[7.5rem] flex-col items-center gap-1 text-center text-[13px] leading-snug text-ink">
      <svg width={72} height={72} viewBox="0 0 72 72" role="img" aria-label={`Small phase portrait: ${caption}`} className="block">
        <MiniPortrait A={A} x={0} y={0} size={72} />
      </svg>
      <span className="font-semibold" style={{ color: `var(--${series})` }}>{label}</span>
      <span className="text-ink-muted">{caption}</span>
    </li>
  )
}

function F176Fig() {
  const p1 = F176_PATH1
  const p2 = F176_PATH2
  return (
    <Fig
      id="f17-6"
      number="17.7"
      title="Two paths through the trace-determinant diagram: the damped oscillator (horizontal) and a matrix family (vertical)."
      note="The horizontal line is the damped oscillator with mass 1 and spring constant 4 as the damping b varies; the vertical line is the family A(c). Along each line the portrait changes exactly when the line meets the parabola or an axis."
    >
      <Plane x={[-6, 6]} y={[-2, 10]} equal={false} aspect={0.8} maxHeight={560} tickStep={[2, 2]} axisLabels={['T', 'D']} label="Trace-determinant diagram, T from −6 to 6, D from −2 to 10, with the parabola D = T²/4. Path 1 (horizontal, D = 4) for the damped oscillator with b from 5 to −1: marked b = 5 at T = −5, b = 4 at T = −4 on the parabola, b = 2 at T = −2, b = 0 at T = 0 on the D axis and b = −1 at T = 1. Path 2 (vertical, T = −4) for A(c) with c from 2 to −5: marked c = 1 at D = 5, c = 0 at D = 4 on the parabola, c = −1 at D = 3, c = −4 at D = 0 on the T axis and c = −5 at D = −1. The paths cross at (−4, 4).">
        <Poly pts={[[-6, 0], [0, 0], [0, 10], [-6, 10]]} series="lib-c1" opacity={0.1} width={0} />
        <ParabolaLayer />
        <VLine x={0} dashed={false} series="lib-ink" width={1.25} />
        <HLine y={0} dashed={false} series="lib-ink" width={1.25} />
        <Curve pts={[[-5, 4], [1, 4]]} series="lib-c2" width={3.5} />
        <Curve pts={[[-4, 6], [-4, -1]]} series="lib-c3" width={3.5} />
        <Head at={[-1, 4]} dir={[1, 0]} series="lib-c2" size={13} />
        <Head at={[-4, 1.6]} dir={[0, -1]} series="lib-c3" size={13} />
        {p1.b.map((b) => (
          <SeriesDot key={`a${b}`} at={p1.point(b)} series="lib-c2" r={5.5} />
        ))}
        {p2.c.map((c) => (
          <SeriesDot key={`b${c}`} at={p2.point(c)} series="lib-c3" r={c === 0 ? 3.5 : 5.5} />
        ))}
        <WideOnly min={400}>
          {p1.b.map((b, i) => (
            <PlaneText key={`la${b}`} at={p1.point(b)} anchor={i === 1 ? 'end' : 'middle'} offset={i === 1 ? [-10, 20] : [0, -12]} className="fill-ink text-[12px] font-semibold">{i === 1 ? 'b = 4, c = 0' : `b = ${fmt(b, 0)}`}</PlaneText>
          ))}
          {p2.c.map((c, i) => (c === 0 ? null : <PlaneText key={`lb${c}`} at={p2.point(c)} anchor="start" offset={[10, i === 4 ? 16 : 4]} className="fill-ink text-[12px] font-semibold">{`c = ${fmt(c, 0)}`}</PlaneText>))}
        </WideOnly>
      </Plane>
      <div className="mt-4">
        <p className="label-mono text-ink-muted">path 1: x″ + b x′ + 4x = 0, (T, D) = (−b, 4)</p>
        <ul className="mt-2 flex flex-wrap gap-3">
          {p1.b.map((b, i) => (
            <Thumb key={b} A={p1.A(b)} series="lib-c2" label={i === 1 ? 'b = 4 (c = 0)' : `b = ${fmt(b, 0)}`} caption={`(T, D) = (${fmt(-b, 0)}, 4): ${F176_NAMES1[i]}`} />
          ))}
        </ul>
        <p className="label-mono mt-4 text-ink-muted">path 2: A(c) = [[−2, −1], [c, −2]], (T, D) = (−4, 4 + c)</p>
        <ul className="mt-2 flex flex-wrap gap-3">
          {p2.c.map((c, i) => (
            <Thumb key={c} A={p2.A(c)} series="lib-c3" label={`c = ${fmt(c, 0)}`} caption={`(T, D) = (−4, ${fmt(4 + c, 0)}): ${F176_NAMES2[i]}`} />
          ))}
        </ul>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">path 1 (damped oscillator), arrowhead towards decreasing b</LegendItem>
        <LegendItem series="lib-c3">path 2 (family A(c)), arrowhead towards decreasing c</LegendItem>
        <MutedItem>the crossing point (−4, 4) is the defective sink in both families (b = 4 and c = 0) and is labelled once</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────── field arrows & shared portrait pieces (i17) ───────────────── */

function FieldArrows({ A, half = 4 }: { A: Mat2; half?: number }) {
  const out = []
  for (let x = -half + 0.5; x <= half; x += 1) {
    for (let y = -half + 0.5; y <= half; y += 1) {
      const vx = A[0][0] * x + A[0][1] * y
      const vy = A[1][0] * x + A[1][1] * y
      const n = Math.hypot(vx, vy)
      if (!(n > 1e-9) || !Number.isFinite(n)) continue
      out.push(<Arrow key={`${x},${y}`} from={[x - (0.2 * vx) / n, y - (0.2 * vy) / n]} to={[x + (0.2 * vx) / n, y + (0.2 * vy) / n]} muted width={1.25} />)
    }
  }
  return <g>{out}</g>
}

function EigenDots({ T, D, eig }: { T: number; D: number; eig: { kind: string; l1: number; l2: number; re: number; im: number } }) {
  void T
  void D
  if (eig.kind === 'complex')
    return (
      <>
        <SeriesDot at={[eig.re, eig.im]} series="lib-c3" r={6} />
        <SeriesDot at={[eig.re, -eig.im]} series="lib-c3" r={6} />
      </>
    )
  return (
    <>
      <SeriesDot at={[eig.l1, 0]} series="lib-c3" r={6} />
      {eig.kind === 'real' ? <SeriesDot at={[eig.l2, 0]} series="lib-c3" r={6} /> : null}
    </>
  )
}

function TdBackdrop({ tRange, dRange }: { tRange: [number, number]; dRange: [number, number] }) {
  const pts = useMemo(() => sampleFn(parabola, tRange[0], tRange[1], 120), [tRange])
  return (
    <>
      <Poly pts={[[tRange[0], 0], [0, 0], [0, dRange[1]], [tRange[0], dRange[1]]]} series="lib-c1" opacity={0.1} width={0} />
      <Curve pts={pts} series="lib-c3" width={2.5} />
    </>
  )
}

/* ───────────────────────── i17-1 ───────────────────────── */

function I171Fig() {
  const [s, setS] = useState(I171_DEFAULT)
  const A = useMemo(() => companion(-s.T, s.D), [s.T, s.D])
  const info = useMemo(() => classifyCompanion(s.T, s.D), [s.T, s.D])
  const lines = useMemo(() => eigenLines(A), [A])
  const e = info.eig
  const move = (T: number, D: number) => setS((o) => {
    const [t2, d2] = o.snap ? snapTD(T, D) : [T, D]
    return { ...o, T: Number(t2.toFixed(6)), D: Number(d2.toFixed(6)) }
  })
  const rotation = info.rotation && (e.kind === 'complex' || info.type.startsWith('defective')) ? info.rotation : null
  const summary = `${info.type}, ${info.stability}${rotation ? `, ${rotation}` : ''}`
  const eigenOff = e.kind === 'complex' ? Math.hypot(e.re, e.im) > 6.2 : Math.max(Math.abs(e.l1), Math.abs(e.l2)) > 6
  const regionLabel = (at: Pt, text: string) => <PlaneText at={at} anchor="middle" className="fill-ink-muted text-[11px]">{text}</PlaneText>
  const critical = Math.abs(s.D) <= TOL ? kernelDir(A) : null
  return (
    <Fig
      id="i17-1"
      number="17.6"
      kind="Interactive"
      title="Drag a point in the trace-determinant plane and watch the eigenvalues and the portrait."
      note="The cross-hair is a matrix with trace T and determinant D, drawn in companion form. Crossing the parabola changes real eigenvalues to complex ones; crossing the D = 0 axis changes a node into a saddle; crossing the vertical axis (D > 0) changes the sign of the real part."
    >
      <ControlGrid>
        <ClampField label="Trace T" value={s.T} min={I171_LIMITS.T[0]} max={I171_LIMITS.T[1]} step={0.1} onChange={(v) => move(v, s.D)} format={(v) => fmt(v, 2)} />
        <ClampField label="Determinant D" value={s.D} min={I171_LIMITS.D[0]} max={I171_LIMITS.D[1]} step={0.1} onChange={(v) => move(s.T, v)} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="show velocity field" value={s.field} onChange={(v) => setS((o) => ({ ...o, field: v }))} />
        <OnOff label="snap to boundaries" value={s.snap} onChange={(v) => setS((o) => ({ ...o, snap: v }))} />
        <ResetButton onClick={() => setS(I171_DEFAULT)} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[56rem]:grid-cols-3 @min-[56rem]:gap-4">
          <Panel title="(T, D) plane">
            <Plane x={I171_LIMITS.T} y={I171_LIMITS.D} equal={false} aspect={0.95} maxHeight={380} tickStep={[2, 2]} axisLabels={['T', 'D']} label={`Trace-determinant plane, T from −6 to 6, D from −4 to 9, with the parabola D = T²/4. Draggable cross-hair at T = ${fmt(s.T, 2)}, D = ${fmt(s.D, 2)}: ${summary}.`}>
              <TdBackdrop tRange={I171_LIMITS.T} dRange={I171_LIMITS.D} />
              <WideOnly min={330}>
                {regionLabel([0, -2.4], 'saddle')}
                {regionLabel([-4.3, 0.9], 'sink node')}
                {regionLabel([4.3, 0.9], 'source node')}
                {regionLabel([-3.3, 7.2], 'sink spiral')}
                {regionLabel([3.3, 7.2], 'source spiral')}
                {regionLabel([0.1, 8.4], 'centre')}
              </WideOnly>
              <DragPoint at={[s.T, s.D]} onChange={(q) => move(q[0], q[1])} label="Trace and determinant cross-hair" series="lib-c4" />
            </Plane>
          </Panel>
          <Panel title="eigenvalues in the complex plane" footer={eigenOff ? 'an eigenvalue is outside this window; the readouts show the true values' : undefined}>
            <Plane x={[-6, 6]} y={[-4, 4]} maxHeight={380} tickStep={2} axisLabels={['Re', 'Im']} label={`Complex plane, real part −6 to 6, imaginary part −4 to 4. Eigenvalues ${eigText(e)}.`}>
              <EigenDots T={s.T} D={s.D} eig={e} />
            </Plane>
          </Panel>
          <Panel title="phase portrait of the companion matrix">
            <Plane x={[-4, 4]} y={[-4, 4]} maxHeight={380} tickStep={2} axisLabels={['x', 'y']} label={`Phase portrait of x' = A x with A = [[0, 1], [${fmt(-s.D, 2)}, ${fmt(s.T, 2)}]], axes −4 to 4. ${summary}.`}>
              {s.field ? <FieldArrows A={A} /> : null}
              {critical ? <LineOf v={critical} series="lib-c4" width={3.5} /> : null}
              {I171_STARTS.map((p, i) => (
                <Orbit key={i} A={A} p={p} series="lib-c1" width={2} opts={{ rMin: 0.05 }} headSize={8} />
              ))}
              {lines.map((l, i) =>
                Math.abs(l.lambda) <= TOL && critical ? null : <LineOf key={i} v={l.v} series="lib-c2" width={2.25} />,
              )}
              <SeriesDot at={[0, 0]} series="lib-c4" r={4.5} />
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c4">cross-hair: the matrix (T, D); the critical point (or line for D = 0) of the portrait</LegendItem>
        <LegendItem series="lib-c3">eigenvalues (middle) and the parabola D = T²/4 (left)</LegendItem>
        <LegendItem series="lib-c1">12 trajectories from the exact solution; the left plane shades the stable quadrant (T &lt; 0, D &gt; 0)</LegendItem>
        <LegendItem series="lib-c2">eigenlines (real eigenvalues), direction (1, λ)</LegendItem>
      </LegendList>
      {info.note && info.eig.kind === 'repeated' ? alert(info.note) : null}
      {Math.abs(s.D) <= TOL ? alert(info.note ?? 'line of critical points') : null}
      <Lines>
        <p>T = {fmt(s.T, 2)}, D = {fmt(s.D, 2)}, discriminant Δ = T² − 4D = {fmt(info.delta, 2)}</p>
        <p>eigenvalues λ = {eigText(e)}</p>
        <p className="font-semibold">{summary}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f17-4 helper reuse: i17-2 ───────────────────────── */

type I172State = typeof I172_DEFAULT & { eig: boolean; trailOn: boolean; trail: Pt[]; added: Pt[]; px: number; py: number }
const td = (n: { a: number; b: number; c: number; d: number }): Pt => [n.a + n.d, n.a * n.d - n.b * n.c]
const init172 = (): I172State => ({ ...I172_DEFAULT, eig: true, trailOn: true, trail: [td(I172_DEFAULT)], added: [], px: 1, py: 1 })

function I172Fig() {
  const [s, setS] = useState<I172State>(init172)
  const A: Mat2 = [[s.a, s.b], [s.c, s.d]]
  const info = useMemo(() => classifyMatrix(A), [s.a, s.b, s.c, s.d]) // eslint-disable-line react-hooks/exhaustive-deps
  const lines = useMemo(() => eigenLines(A), [s.a, s.b, s.c, s.d]) // eslint-disable-line react-hooks/exhaustive-deps
  const critical = kernelDir(A)
  const e = info.eig
  const entry = (k: 'a' | 'b' | 'c' | 'd') => (v: number) =>
    setS((o) => {
      const n = { ...o, [k]: v }
      const q = td(n)
      const last = o.trail[o.trail.length - 1]
      const trail = last && Math.abs(last[0] - q[0]) < 1e-12 && Math.abs(last[1] - q[1]) < 1e-12 ? o.trail : [...o.trail, q].slice(-I172_TRAIL)
      return { ...n, trail }
    })
  const add = (p: Pt) => setS((o) => ({ ...o, added: [...o.added, p].slice(-20) }))
  const reset = () => setS(init172())
  const T = info.T
  const D = info.D
  const outTD = T < -8 || T > 8 || D < -8 || D > 16
  const rotation = info.rotation
  const summary = `${info.type}, ${info.stability}${rotation ? `, ${rotation}` : ''}`
  const trail = s.trail
  const extra = info.note === 'star' ? 'star: A equals (T/2) I, every direction is an eigenvector' : info.note === 'defective node' ? 'defective node: only one eigenline' : info.note
  return (
    <Fig
      id="i17-2"
      number="17.8"
      kind="Interactive"
      title="Change one matrix entry at a time and watch the path in the trace-determinant plane and the portrait."
      note="The four sliders are the entries of A. The mark in the left diagram is (T, D) of the current matrix and its trail shows the path as you move a slider. The portrait on the right is drawn from the exact solution; the eigenlines are the straight-line trajectories."
    >
      <ControlGrid>
        <ClampField label="Entry a" value={s.a} min={-4} max={4} step={0.1} onChange={entry('a')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry b" value={s.b} min={-4} max={4} step={0.1} onChange={entry('b')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry c" value={s.c} min={-4} max={4} step={0.1} onChange={entry('c')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry d" value={s.d} min={-4} max={4} step={0.1} onChange={entry('d')} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="show eigenlines" value={s.eig} onChange={(v) => setS((o) => ({ ...o, eig: v }))} />
        <OnOff label="show trail" value={s.trailOn} onChange={(v) => setS((o) => ({ ...o, trailOn: v }))} />
        <ActionButton onClick={() => setS((o) => ({ ...o, added: [] }))} disabled={s.added.length === 0}>Clear added trajectories</ActionButton>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[56rem]:grid-cols-3 @min-[56rem]:gap-4">
          <Panel title="(T, D) plane" footer={outTD ? '(T, D) is outside this window' : undefined}>
            <Plane x={[-8, 8]} y={[-8, 16]} equal={false} aspect={1.1} maxHeight={380} tickStep={[4, 4]} axisLabels={['T', 'D']} label={`Trace-determinant plane, T from −8 to 8, D from −8 to 16, with the parabola D = T²/4. Current matrix: T = ${fmt(T, 2)}, D = ${fmt(D, 2)}${outTD ? ', outside the window' : ''}. ${summary}.`}>
              <TdBackdrop tRange={[-8, 8]} dRange={[-8, 16]} />
              {s.trailOn
                ? trail.slice(1).map((q, i) => (
                    <Curve key={i} pts={[trail[i], q]} series="lib-c4" width={2} opacity={0.15 + (0.85 * (i + 1)) / trail.length} />
                  ))
                : null}
              <SeriesDot at={[T, D]} series="lib-c4" r={6.5} />
            </Plane>
          </Panel>
          <Panel title="eigenvalues in the complex plane">
            <Plane x={[-8, 8]} y={[-8, 8]} maxHeight={380} tickStep={4} axisLabels={['Re', 'Im']} label={`Complex plane, real part −8 to 8, imaginary part −8 to 8. Eigenvalues ${eigText(e)}.`}>
              <EigenDots T={T} D={D} eig={e} />
            </Plane>
          </Panel>
          <Panel title="phase portrait" footer="click the portrait to add the solution through that point">
            <Plane x={[-4, 4]} y={[-4, 4]} maxHeight={380} tickStep={2} axisLabels={['x', 'y']} label={`Phase portrait of x' = A x with A = [[${fmt(s.a, 1)}, ${fmt(s.b, 1)}], [${fmt(s.c, 1)}, ${fmt(s.d, 1)}]], axes −4 to 4. ${summary}. ${s.added.length} added trajectories.`}>
              <ClickLayer onPick={add} />
              <Ring at={[s.px, s.py]} series="lib-c3" r={6} width={1.5} />
              {critical ? <LineOf v={critical} series="lib-c4" width={3.5} /> : null}
              {I172_STARTS.map((p, i) => (
                <Orbit key={i} A={A} p={p} series="lib-c1" width={2} opts={{ rMin: 0.05 }} headSize={8} />
              ))}
              {s.eig ? lines.map((l, i) => (Math.abs(l.lambda) <= TOL && critical ? null : <LineOf key={i} v={l.v} series="lib-c2" width={2.25} />)) : null}
              {s.added.map((p, i) => (
                <Orbit key={`${i}-${p.join()}`} A={A} p={p} series="lib-c3" width={3} opts={{ rMin: 0.05 }} headSize={10} />
              ))}
              <SeriesDot at={[0, 0]} series="lib-c4" r={4.5} />
            </Plane>
          </Panel>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="min-w-[10rem] flex-1"><ClampField label="Add a solution through x" value={s.px} min={-4} max={4} step={0.1} onChange={(v) => setS((o) => ({ ...o, px: v }))} format={(v) => fmt(v, 1)} /></div>
        <div className="min-w-[10rem] flex-1"><ClampField label="Add a solution through y" value={s.py} min={-4} max={4} step={0.1} onChange={(v) => setS((o) => ({ ...o, py: v }))} format={(v) => fmt(v, 1)} /></div>
        <ActionButton onClick={() => add([s.px, s.py])}>Add trajectory</ActionButton>
      </div>
      <LegendList>
        <LegendItem series="lib-c4">current (T, D) with its trail of the last 100 positions; critical point or critical line (D = 0)</LegendItem>
        <LegendItem series="lib-c3">eigenvalues (middle); trajectories you added (right)</LegendItem>
        <LegendItem series="lib-c1">12 trajectories from the exact solution</LegendItem>
        <LegendItem series="lib-c2">eigenlines (real eigenvalues)</LegendItem>
      </LegendList>
      {extra ? <p role="status" className="mt-3 text-sm text-ink">{extra}</p> : null}
      <Lines>
        <p>T = {fmt(T, 2)}, D = {fmt(D, 2)}, Δ = T² − 4D = {fmt(info.delta, 2)}</p>
        <p>eigenvalues λ = {eigText(e)}</p>
        <p className="font-semibold">{summary}</p>
      </Lines>
      <StatGrid cols={3}>
        <Stat label="T = a + d" value={fmt(T, 2)} />
        <Stat label="D = ad − bc" value={fmt(D, 2)} />
        <Stat label="Δ = T² − 4D" value={fmtAny(info.delta, 2)} />
        <Stat label="Next added trajectory through (x, y)" value={`(${fmt(s.px, 1)}, ${fmt(s.py, 1)})`} sub="open ring on the portrait" />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch17Visual({ id }: { id: string }) {
  switch (id) {
    case 'f17-1':
      return <F171Fig />
    case 'f17-2':
      return <F172Fig />
    case 'f17-3':
      return <F173Fig />
    case 'f17-4':
      return <F174Fig />
    case 'f17-5':
      return <F175Fig />
    case 'i17-1':
      return <I171Fig />
    case 'f17-6':
      return <F176Fig />
    case 'i17-2':
      return <I172Fig />
    default:
      return null
  }
}

export type { Ser }
