import { useEffect, useId, useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, boxSwatch, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, PolyLine, SeriesLine, WidthBox, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Fig2, Hint } from './parts-ch07-09'
import { LegendList, Lines, Panel, PanelGrid, SeriesDot, Status } from './shared'
import {
  analyse,
  birthDeathPi,
  buildP,
  deuceSolution,
  DEUCE_ORDER,
  distSeries,
  erlangCompute,
  F92_EDGES,
  F92_NODES,
  maxError,
  normaliseDist,
  offValid,
  PRESETS,
  r11,
  r21,
  r76,
  r77,
  rowExceeds,
  type Dist3,
  type DeuceState,
  type Off6,
} from './math-ch09'

const C = (n: 1 | 2 | 3 | 4) => `var(--lib-c${n})`
const SW = ['bg-[var(--lib-c1)]', 'bg-[var(--lib-c2)]', 'bg-[var(--lib-c3)]', 'bg-[var(--lib-c4)]']

type XY = [number, number]

/** Quadratic arc (or straight line when bend = 0) from a to b, trimmed to the node radii; also the label anchor. */
function edgeGeom(a: XY, b: XY, ra: number, rb: number, bend: number, flip = false): { d: string; label: XY } {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const px = -uy
  const py = ux
  const ctrl: XY = [(a[0] + b[0]) / 2 + px * bend, (a[1] + b[1]) / 2 + py * bend]
  const trim = (from: XY, r: number, towards: XY): XY => {
    const vx = towards[0] - from[0]
    const vy = towards[1] - from[1]
    const l = Math.hypot(vx, vy) || 1
    return [from[0] + (vx / l) * r, from[1] + (vy / l) * r]
  }
  const s = trim(a, ra, bend === 0 ? b : ctrl)
  const e = trim(b, rb + 2, bend === 0 ? a : ctrl)
  const peak: XY = [0.25 * s[0] + 0.5 * ctrl[0] + 0.25 * e[0], 0.25 * s[1] + 0.5 * ctrl[1] + 0.25 * e[1]]
  const sign = (bend === 0 ? 1 : Math.sign(bend)) * (flip ? -1 : 1)
  const off = bend === 0 ? 11 : 10
  const label: XY = [peak[0] + px * sign * off, peak[1] + py * sign * off]
  return { d: bend === 0 ? `M${s[0]},${s[1]} L${e[0]},${e[1]}` : `M${s[0]},${s[1]} Q${ctrl[0]},${ctrl[1]} ${e[0]},${e[1]}`, label }
}

/** Self-loop leaving node `c` in direction `theta` (radians, SVG coordinates). */
function loopGeom(c: XY, r: number, theta: number): { d: string; label: XY } {
  const pt = (rad: number, ang: number): XY => [c[0] + rad * Math.cos(ang), c[1] + rad * Math.sin(ang)]
  const s = pt(r, theta - 0.55)
  const e = pt(r + 1.5, theta + 0.55)
  const c1 = pt(r + 34, theta - 0.5)
  const c2 = pt(r + 34, theta + 0.5)
  return { d: `M${s[0]},${s[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${e[0]},${e[1]}`, label: pt(r + 30, theta) }
}

function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--color-ink)' }} />
      </marker>
    </defs>
  )
}

/* ───────────────────────── f9-1 ───────────────────────── */

const NS = Array.from({ length: 13 }, (_, n) => n)

function SeriesWithDots({ f, series }: { f: (n: number) => number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }) {
  return (
    <g>
      <PolyLine pts={NS.map((n) => [n, f(n)] as XY)} series={series} width={1.25} />
      {NS.map((n) => (
        <SeriesDot key={n} at={[n, f(n)]} series={series} r={3.6} />
      ))}
    </g>
  )
}

function F91() {
  return (
    <Fig2
      id="f9-1"
      number="9.1"
      title="n-step transition probabilities converge for an aperiodic two-state chain but oscillate forever in a periodic class."
      note="Left: the probability that the machine is working after n days, starting from working (c1) or from under repair (c2); the gap to 0.2 halves every day, so the starting state is soon forgotten. Right: in a periodic class the chain started at 7 is at 7 exactly at even times, so r77(n) jumps between 1 and 0 and has no limit, although the fraction of time spent at 7 tends to 1/2."
    >
      <PanelGrid>
        <Panel
          title="aperiodic: converges"
          footer={
            <LegendList>
              <LegendItem series="lib-c1">r11(n) (start working)</LegendItem>
              <LegendItem series="lib-c2">r21(n) (start under repair)</LegendItem>
              <li>dashed line: steady state π₁ = 0.2</li>
            </LegendList>
          }
        >
          <Plane x={[0, 12]} y={[0, 1]} equal={false} aspect={0.8} maxHeight={340} tickStep={[1, 0.2]} axisLabels={['number of steps n', 'probability']} label="Two-state machine chain: r11(n) falls from 1 and r21(n) rises from 0, both reaching the steady-state value 0.2 within a few days">
            <SeriesLine p={[0, 0.2]} d={[1, 0]} muted dashed width={1.5} />
            <PlaneText at={[12, 0.2]} anchor="end" offset={[-4, -26]}>π₁ = 0.2</PlaneText>
            <SeriesWithDots f={r11} series="lib-c1" />
            <SeriesWithDots f={r21} series="lib-c2" />
          </Plane>
        </Panel>
        <Panel
          title="periodic (d = 2): oscillates"
          footer={
            <LegendList>
              <LegendItem series="lib-c3">r77(n)</LegendItem>
              <LegendItem series="lib-c4">r76(n)</LegendItem>
              <li>dotted line at 0.5: long-run fraction of time at 7 = 1/2</li>
            </LegendList>
          }
        >
          <Plane x={[0, 12]} y={[0, 1]} equal={false} aspect={0.8} maxHeight={340} tickStep={[1, 0.2]} axisLabels={['number of steps n', 'probability']} label="Periodic class {6, 7, 8} started at state 7: r77(n) alternates between 1 at even n and 0 at odd n; r76(n) alternates between 0 and 0.5; neither has a limit">
            <SeriesLine p={[0, 0.5]} d={[1, 0]} muted width={1.5} opacity={0.8} />
            <SeriesWithDots f={r77} series="lib-c3" />
            <SeriesWithDots f={r76} series="lib-c4" />
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig2>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

function ChainSvg({ width }: { width: number }) {
  const mid = useId().replace(/:/g, '')
  const unit = Math.min(60, (width - 8) / 10.4)
  const r = Math.max(11, Math.min(16, unit * 0.34))
  const top = 30
  const X = (x: number) => 6 + (x + 0.2) * unit
  // vertical spacing has a floor so arc labels and group titles keep clear of each other on narrow columns
  const narrow = width < 460
  const uy = Math.max(unit, narrow ? 52 : 44)
  const Y = (y: number) => top + (6 - y) * uy
  const pos = (i: number): XY => [X(F92_NODES[i][0]), Y(F92_NODES[i][1])]
  const H = top + 6.6 * uy + 6
  const pairs = new Set(['1-2', '2-1', '3-4', '4-3', '6-7', '7-6', '7-8', '8-7'])
  const rect = (x0: number, y0: number, x1: number, y1: number) => ({ x: X(x0), y: Y(y1), w: X(x1) - X(x0), h: Y(y0) - Y(y1) })
  const g1 = rect(0.4, 2.3, 3.6, 3.8)
  const g2 = rect(4.9, 2.9, 8.5, 5.5)
  const g3 = rect(4.9, 0.7, 10, 2.15)
  return (
    <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label="Eight-state chain: transient states 1 and 2; recurrent aperiodic class {3, 4, 5}; recurrent periodic class {6, 7, 8} with period 2 and groups {7} and {6, 8}. Arrows with probabilities: 1 to 1 0.3, 1 to 2 0.7, 2 to 1 0.5, 2 to 3 0.3, 2 to 6 0.2, 3 to 4 1, 4 to 3 0.6, 4 to 5 0.4, 5 to 3 1, 6 to 7 1, 7 to 6 0.5, 7 to 8 0.5, 8 to 7 1" className="lib-viz block max-w-full select-none">
      <ArrowDefs id={mid} />
      <rect x={g1.x} y={g1.y} width={g1.w} height={g1.h} rx={10} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.12, stroke: 'var(--color-ink-muted)' }} strokeDasharray="4 3" />
      <rect x={g2.x} y={g2.y} width={g2.w} height={g2.h} rx={10} style={{ fill: C(1), fillOpacity: 0.12, stroke: C(1) }} />
      <rect x={g3.x} y={g3.y} width={g3.w} height={g3.h} rx={10} style={{ fill: C(2), fillOpacity: 0.12, stroke: C(2) }} />
      {/* On narrow columns the class names would collide with arc labels; the legend below names them. */}
      {narrow ? null : (
        <>
          <text x={g1.x + 6} y={g1.y - 5} className="fill-ink-muted text-[12px] font-semibold">transient</text>
          <text x={g2.x + g2.w - 6} y={g2.y - 5} textAnchor="end" className="text-[12px] font-semibold" style={{ fill: C(1) }}>aperiodic class</text>
          <text x={g3.x + g3.w - 6} y={g3.y + g3.h + 15} textAnchor="end" className="text-[12px] font-semibold" style={{ fill: C(2) }}>periodic class, d = 2</text>
        </>
      )}
      {F92_EDGES.map((e) => {
        const a = pos(e.from)
        const b = pos(e.to)
        const label = e.p === 1 ? '1' : String(e.p)
        if (e.from === e.to) {
          const g = loopGeom(a, r, -Math.PI * 0.85)
          return (
            <g key={`${e.from}-${e.to}`}>
              <path d={g.d} className="fill-none stroke-ink" strokeWidth={1.4} markerEnd={`url(#${mid})`} />
              <HaloText x={g.label[0] - 2} y={g.label[1] - 2} anchor="middle" size={11}>{label}</HaloText>
            </g>
          )
        }
        const paired = pairs.has(`${e.from}-${e.to}`)
        const bend = paired ? (e.from < e.to ? 20 : 20) : 0
        // 4→5 and 5→3 sit inside the triangle under the 3⇄4 pair: their labels go on the outer side so they
        // never meet the 3→4 arc label (or each other) in narrow columns.
        const g = edgeGeom(a, b, r, r, bend, e.from === 5 || (e.from === 4 && e.to === 5))
        return (
          <g key={`${e.from}-${e.to}`}>
            <path d={g.d} className="fill-none stroke-ink" strokeWidth={1.4} markerEnd={`url(#${mid})`} />
            <HaloText x={g.label[0]} y={g.label[1] + 4} anchor="middle" size={11}>{label}</HaloText>
          </g>
        )
      })}
      {Object.keys(F92_NODES).map((k) => {
        const i = Number(k)
        const [cx, cy] = pos(i)
        const outline = i === 6 || i === 8 ? C(3) : i === 7 ? C(4) : 'var(--color-ink)'
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} style={{ fill: 'var(--color-paper)', stroke: outline }} strokeWidth={i >= 6 ? 3 : 1.75} />
            <text x={cx} y={cy + 4} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{i}</text>
          </g>
        )
      })}
    </svg>
  )
}

function F92() {
  return (
    <Fig2
      id="f9-2"
      number="9.2"
      evidence={['SYNTHESIS']}
      title="An eight-state chain split into transient states and two recurrent classes, one aperiodic and one periodic."
      note="Each arrow is a possible transition with its probability; missing arrows have probability zero. The chain leaves {1, 2} for good, entering the left-hand class {3, 4, 5} with probability 0.6 and the periodic class {6, 7, 8} with probability 0.4, and then stays in that class forever."
    >
      <WidthBox initial={560}>{(w) => <ChainSvg width={w} />}</WidthBox>
      <LegendList>
        <li>transient: {'{1, 2}'}. Arrows leave these states but never come back.</li>
        <LegendItem series="lib-c1">recurrent class {'{3, 4, 5}'}, aperiodic (cycles of length 2 and 3)</LegendItem>
        <LegendItem series="lib-c2">recurrent class {'{6, 7, 8}'}, periodic, d = 2: groups {'{7}'} (outlined in c4) and {'{6, 8}'} (outlined in c3)</LegendItem>
      </LegendList>
      <Hint>Absorption into {'{3, 4, 5}'} from 1 or 2: probability 0.6; steady state inside: (5/12, 5/12, 1/6); inside {'{6, 7, 8}'}: (1/4, 1/2, 1/4).</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function DeuceSvg({ width }: { width: number }) {
  const mid = useId().replace(/:/g, '')
  const sol = deuceSolution(0.6)
  const padX = 26
  const unit = (width - 2 * padX) / 8
  const r = Math.max(13, Math.min(18, unit * 0.36))
  const cy = 72
  const x = (v: number): XY => [padX + v * unit, cy]
  const at: Record<DeuceState, number> = { L: 0, B: 2, D: 4, A: 6, W: 8 }
  const H = unit < 44 ? 206 : 188
  const edges: { f: DeuceState; t: DeuceState; label: string; right: boolean }[] = [
    { f: 'D', t: 'A', label: 'p = 0.6', right: true },
    { f: 'A', t: 'W', label: '0.6', right: true },
    { f: 'B', t: 'D', label: '0.6', right: true },
    { f: 'D', t: 'B', label: 'q = 0.4', right: false },
    { f: 'A', t: 'D', label: '0.4', right: false },
    { f: 'B', t: 'L', label: '0.4', right: false },
  ]
  // stagger every other node's captions vertically when neighbours are too close for side-by-side text
  const stagger = unit < 36
  // narrow: "p = 0.6" / "q = 0.4" do not fit between neighbouring arcs, so every arc shows the bare number
  // and the meaning of p and q is stated once in the top-left corner.
  const short = unit < 44
  if (short) for (const e of edges) e.label = e.label.replace(/^[pq] = /, '')
  return (
    <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label={`Deuce game as a chain on L, B, D, A, W. Probability the server wins a = 0 at L, ${fmt(sol.a.B, 3)} at B, ${fmt(sol.a.D, 3)} at D, ${fmt(sol.a.A, 3)} at A, 1 at W; expected further points ${fmt(sol.mu.B, 2)}, ${fmt(sol.mu.D, 2)}, ${fmt(sol.mu.A, 2)} at B, D, A`} className="lib-viz block max-w-full select-none">
      <defs>
        {(['c1', 'c2'] as const).map((c) => (
          <marker key={c} id={`${mid}-${c}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: `var(--lib-${c})` }} />
          </marker>
        ))}
      </defs>
      {short ? (
        <>
          <text x={4} y={H - 20} className="fill-ink-muted text-[11px]">arcs to the right: p = 0.6</text>
          <text x={4} y={H - 5} className="fill-ink-muted text-[11px]">arcs to the left: q = 0.4</text>
        </>
      ) : null}
      {edges.map((e) => {
        const g = edgeGeom(x(at[e.f]), x(at[e.t]), r + (e.f === 'W' || e.f === 'L' ? 3 : 0), r + (e.t === 'W' || e.t === 'L' ? 3 : 0), -22)
        const col = e.right ? 'c1' : 'c2'
        return (
          <g key={`${e.f}${e.t}`}>
            <path d={g.d} className="fill-none" style={{ stroke: `var(--lib-${col})` }} strokeWidth={1.75} markerEnd={`url(#${mid}-${col})`} />
            <text x={g.label[0]} y={g.label[1] + 4} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: `var(--lib-${col})` }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              {e.label}
            </text>
          </g>
        )
      })}
      {(['L', 'W'] as const).map((s) => {
        const g = loopGeom(x(at[s]), r + 3, -Math.PI / 2)
        return (
          <g key={`loop${s}`}>
            <path d={g.d} className="fill-none stroke-ink-muted" strokeWidth={1.4} markerEnd={`url(#${mid}-c1)`} style={{ stroke: 'var(--color-ink-muted)' }} />
            <HaloText x={g.label[0]} y={g.label[1] - 4} anchor="middle" size={11}>1</HaloText>
          </g>
        )
      })}
      {DEUCE_ORDER.map((s) => {
        const [px, py] = x(at[s])
        const abs = s === 'L' || s === 'W'
        const a = sol.a[s]
        const dy = stagger && DEUCE_ORDER.indexOf(s) % 2 === 1 ? 30 : 0
        return (
          <g key={s}>
            <circle cx={px} cy={py} r={r} style={{ fill: `color-mix(in oklab, var(--lib-c1) ${Math.round(a * 100)}%, var(--lib-c2))`, fillOpacity: 0.55, stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
            {abs ? <circle cx={px} cy={py} r={r - 4} className="fill-none stroke-ink" strokeWidth={1.25} /> : null}
            <text x={px} y={py + 4} textAnchor="middle" className="fill-ink text-[13px] font-semibold">{s}</text>
            <text x={px} y={py + r + 38 + dy} textAnchor="middle" className="fill-ink text-[11px]">a = {s === 'L' ? '0' : s === 'W' ? '1' : fmt(a, 3)}</text>
            <text x={px} y={py + r + 53 + dy} textAnchor="middle" className="fill-ink text-[11px]">μ = {abs ? '0' : fmt(sol.mu[s], 2)}</text>
          </g>
        )
      })}
    </svg>
  )
}

function F93() {
  return (
    <Fig2
      id="f9-3"
      number="9.6"
      title="The deuce game as an absorbing Markov chain, with absorption probabilities and expected remaining points."
      note="Each point moves the game one step right (server wins the point, probability 0.6) or left (probability 0.4); W and L end the game. The numbers under each state are the probability that the server eventually wins and the expected number of further points, both computed by conditioning on the next point."
    >
      <WidthBox initial={560}>{(w) => <DeuceSvg width={w} />}</WidthBox>
      <LegendList>
        <li>L = server loses, B = advantage receiver, D = deuce, A = advantage server, W = server wins. L and W are absorbing (double circles); a = probability the server wins, μ = expected further points.</li>
        <li>Exact values: a(B) = 27/65, a(D) = 9/13, a(A) = 57/65; μ(B) = 43/13, μ(D) = 50/13, μ(A) = 33/13.</li>
        <li>Node colour runs from c2 (a = 0) to c1 (a = 1); right-pointing arrows (server wins the point) are c1, left-pointing arrows c2.</li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function F94() {
  const rhos = [0.5, 1, 1.5]
  const labels = ['ρ = 0.5 (queue drains)', 'ρ = 1 (symmetric walk)', 'ρ = 1.5 (queue fills)']
  const pis = rhos.map((r) => birthDeathPi(r, 10))
  const states = Array.from({ length: 11 }, (_, i) => i)
  return (
    <Fig2
      id="f9-4"
      number="9.4"
      title="Steady-state distributions of a birth–death chain with constant up and down probabilities, for three load factors."
      note="Each colour is the long-run distribution of a chain on states 0 to 10 that moves up with probability p and down with probability q, for three values of the load factor ρ = p/q. Only the ratio ρ matters; local balance π_i p = π_{i+1} q forces each bar to be ρ times the previous one."
    >
      <ChartPlot x={[-0.6, 10.6]} y={[0, 0.55]} xTicks={states} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} yFormat={(v) => v.toFixed(1)} xLabel="state i" yLabel="steady-state probability π_i" label="Grouped bars of the steady-state probability for states 0 to 10 and load factors 0.5, 1 and 1.5: for 0.5 it is 0.500 at state 0 falling geometrically; for 1 it is 0.0909 everywhere; for 1.5 it rises to 0.337 at state 10">
        {({ sx, sy }) => {
          const bw = (sx(1) - sx(0)) * 0.25
          return (
            <g>
              {states.map((i) => (
                <g key={i}>
                  {pis.map((pi, j) => (
                    <rect key={j} x={sx(i) + (j - 1.5) * bw} width={bw} y={sy(pi[i])} height={Math.max(0, sy(0) - sy(pi[i]))} style={{ fill: C((j + 1) as 1), fillOpacity: 0.88 }} />
                  ))}
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Legend items={labels.map((l, j) => ({ swatch: boxSwatch(SW[j]), label: l }))} />
    </Fig2>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

type InitKind = 'start1' | 'start2' | 'start3' | 'custom'
const INIT_VEC: Record<Exclude<InitKind, 'custom'>, Dist3> = { start1: [1, 0, 0], start2: [0, 1, 0], start3: [0, 0, 1] }
const DEFAULT_PRESET = PRESETS[0]

function ChainDiagram({ width, P }: { width: number; P: number[][] }) {
  const mid = useId().replace(/:/g, '')
  const W = width
  const H = Math.round(Math.min(280, Math.max(210, W * 0.78)))
  const r = 17
  const nodes: XY[] = [
    [W * 0.2, H * 0.74],
    [W * 0.5, H * 0.26],
    [W * 0.8, H * 0.74],
  ]
  const cen: XY = [(nodes[0][0] + nodes[1][0] + nodes[2][0]) / 3, (nodes[0][1] + nodes[1][1] + nodes[2][1]) / 3]
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Transition diagram of the three-state chain; rows of P: ${P.map((row, i) => `from ${i + 1}: ${row.map((p) => fmt(p, 3)).join(', ')}`).join('; ')}`} className="lib-viz block max-w-full select-none">
      <ArrowDefs id={mid} />
      {P.flatMap((row, i) =>
        row.map((p, j) => {
          if (p <= 1e-9) return null
          const sw = 1 + 5 * p
          if (i === j) {
            const th = Math.atan2(nodes[i][1] - cen[1], nodes[i][0] - cen[0])
            const g = loopGeom(nodes[i], r, th)
            return (
              <g key={`${i}${j}`}>
                <path d={g.d} className="fill-none stroke-ink" strokeWidth={sw} markerEnd={`url(#${mid})`} />
                <HaloText x={g.label[0]} y={g.label[1] + 4} anchor="middle" size={11}>{fmt(p, 2)}</HaloText>
              </g>
            )
          }
          const g = edgeGeom(nodes[i], nodes[j], r, r, 24)
          return (
            <g key={`${i}${j}`}>
              <path d={g.d} className="fill-none stroke-ink" strokeWidth={sw} style={{ opacity: 0.85 }} markerEnd={`url(#${mid})`} />
              <HaloText x={g.label[0]} y={g.label[1] + 4} anchor="middle" size={11}>{fmt(p, 2)}</HaloText>
            </g>
          )
        }),
      )}
      {nodes.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
          <text x={cx} y={cy + 4} textAnchor="middle" className="fill-ink text-[13px] font-semibold">{i + 1}</text>
        </g>
      ))}
    </svg>
  )
}

const ROW_LABELS = [
  ['p₁₂', 'p₁₃'],
  ['p₂₁', 'p₂₃'],
  ['p₃₁', 'p₃₂'],
]

function I91() {
  const [presetId, setPresetId] = useState<string>(DEFAULT_PRESET.id)
  const [edit, setEdit] = useState<Off6>(DEFAULT_PRESET.off)
  const [good, setGood] = useState<Off6>(DEFAULT_PRESET.off)
  const [init, setInit] = useState<InitKind>('start1')
  const [custom, setCustom] = useState<Dist3>([1, 0, 0])
  const [customGood, setCustomGood] = useState<Dist3>([1, 0, 0])
  const [n, setN] = useState(5)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setN((v) => Math.min(30, v + 1)), 600)
    return () => clearInterval(t)
  }, [playing])
  useEffect(() => {
    if (playing && n >= 30) setPlaying(false)
  }, [playing, n])

  const choosePreset = (id: string) => {
    const p = PRESETS.find((x) => x.id === id)!
    setPresetId(id)
    setEdit(p.off)
    setGood(p.off)
  }
  const setOff = (idx: number, v: number) => {
    const next = edit.slice() as Off6
    next[idx] = v
    setEdit(next)
    setPresetId('custom')
    if (offValid(next)) setGood(next)
  }
  const setCustomAt = (idx: number, v: number) => {
    const next = custom.slice() as Dist3
    next[idx] = v
    setCustom(next)
    const norm = normaliseDist(next)
    if (norm) setCustomGood(norm)
  }
  const reset = () => {
    choosePreset(DEFAULT_PRESET.id)
    setInit('start1')
    setCustom([1, 0, 0])
    setCustomGood([1, 0, 0])
    setN(5)
    setPlaying(false)
  }
  const exceeds = rowExceeds(edit)
  const P = useMemo(() => buildP(good), [good])
  const info = useMemo(() => analyse(P), [P])
  const pi0: Dist3 = init === 'custom' ? customGood : INIT_VEC[init]
  const series = useMemo(() => distSeries(P, pi0, 30), [P, pi0])
  const pn = series[n]
  const pi = info.steady.unique ? info.steady.pi : null
  const err = info.kind === 'converges' && pi ? maxError(pn, pi) : null
  const customZero = init === 'custom' && normaliseDist(custom) === null
  const d = info.cls.periods[0]
  const four = (v: number) => fmt(v, 4)
  const ticks = [0, 5, 10, 15, 20, 25, 30]
  return (
    <Fig2
      id="i9-1"
      number="9.3"
      kind="Interactive"
      title="Watch the distribution of a three-state chain evolve, and see when it forgets where it started."
      note="The bars show the probability of each state after n steps of the chain whose diagram is drawn on the left; the ticks mark the steady-state probabilities. With the default weather chain the bars reach the ticks within a few steps from any start; the periodic preset flips forever, and with two recurrent classes the limit moves when you change the starting state."
    >
      <ButtonRow label="Preset chains">
        <span className="text-sm text-ink">Preset:</span>
        {PRESETS.map((p) => (
          <ActionButton key={p.id} pressed={presetId === p.id} onClick={() => choosePreset(p.id)}>
            {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4 grid grid-cols-1 gap-3">
        {[0, 1, 2].map((i) => {
          const bad = exceeds[i]
          const diag = Math.max(0, 1 - edit[2 * i] - edit[2 * i + 1])
          return (
            <div key={i} className={`rounded-sm border px-3 py-3 ${bad ? 'border-accent bg-accent-soft' : 'border-line'}`}>
              <p className="label-mono mb-2 text-ink-muted">Row {i + 1}: transitions out of state {i + 1}</p>
              <ControlGrid max={2}>
                {[0, 1].map((k) => (
                  <SliderField key={k} label={`${ROW_LABELS[i][k]} (state ${i + 1} → ${k === 0 ? (i === 0 ? 2 : 1) : i === 2 ? 2 : 3})`} value={edit[2 * i + k]} min={0} max={1} step={0.001} onChange={(v) => setOff(2 * i + k, v)} format={(v) => fmt(v, 3)} />
                ))}
              </ControlGrid>
              <p className="mt-2 text-sm text-ink-muted">
                p{i + 1}{i + 1} = 1 − (sum of the two entries) = <span className="font-mono text-ink">{bad ? '—' : fmt(diag, 3)}</span>
              </p>
              {bad ? <p role="status" className="mt-1 text-sm font-semibold text-accent">Row {i + 1}: probabilities exceed 1 — reduce an entry</p> : null}
            </div>
          )
        })}
      </div>
      {exceeds.some(Boolean) ? <Status>Calculations keep using the last valid matrix until the row is fixed.</Status> : null}
      <ButtonRow label="Initial distribution">
        <span className="text-sm text-ink">Initial distribution:</span>
        {(['start1', 'start2', 'start3'] as const).map((k, idx) => (
          <ActionButton key={k} pressed={init === k} onClick={() => setInit(k)}>
            start in {idx + 1}
          </ActionButton>
        ))}
        <ActionButton pressed={init === 'custom'} onClick={() => setInit('custom')}>
          custom
        </ActionButton>
      </ButtonRow>
      {init === 'custom' ? (
        <div className="mt-4">
          <ControlGrid max={3}>
            {[0, 1, 2].map((k) => (
              <SliderField key={k} label={`weight of state ${k + 1}`} value={custom[k]} min={0} max={1} step={0.01} onChange={(v) => setCustomAt(k, v)} format={(v) => fmt(v, 2)} />
            ))}
          </ControlGrid>
          <p className="mt-2 text-sm text-ink-muted">
            normalised: <span className="font-mono text-ink">({customGood.map((v) => fmt(v, 3)).join(', ')})</span>
          </p>
          {customZero ? <Status>enter a non-zero initial distribution</Status> : null}
        </div>
      ) : null}
      <div className="mt-4">
        <ControlGrid max={1}>
          <SliderField label="step n" value={n} min={0} max={30} step={1} onChange={setN} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <ButtonRow>
        <ActionButton
          onClick={() => {
            if (playing) setPlaying(false)
            else {
              if (n >= 30) setN(0)
              setPlaying(true)
            }
          }}
          pressed={playing}
        >
          {playing ? 'Pause' : 'Play'}
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <PanelGrid cols={3}>
          <Panel title="Transition diagram">
            <WidthBox initial={300}>{(w) => <ChainDiagram width={w} P={P} />}</WidthBox>
          </Panel>
          <Panel title={`Distribution at step n = ${n}`}>
            <ChartPlot x={[0.4, 3.6]} y={[0, 1]} xTicks={[1, 2, 3]} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => v.toFixed(1)} xLabel="state j" yLabel="probability" height={(w) => Math.min(260, Math.max(200, w * 0.7))} label={`Bars of P(X_n = j) for j = 1, 2, 3 at n = ${n}: ${pn.map((v) => fmt(v, 4)).join(', ')}${pi ? `; steady state ${pi.map((v) => fmt(v, 4)).join(', ')} marked by ticks` : ''}`}>
              {({ sx, sy }) => (
                <g>
                  {pn.map((v, j) => (
                    <rect key={j} x={sx(j + 1) - (sx(1) - sx(0)) * 0.3} width={(sx(1) - sx(0)) * 0.6} y={sy(v)} height={Math.max(0, sy(0) - sy(v))} style={{ fill: C(1), fillOpacity: 0.88 }} />
                  ))}
                  {pi
                    ? pi.map((v, j) => <line key={j} x1={sx(j + 1) - (sx(1) - sx(0)) * 0.38} x2={sx(j + 1) + (sx(1) - sx(0)) * 0.38} y1={sy(v)} y2={sy(v)} style={{ stroke: C(2) }} strokeWidth={3.5} />)
                    : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Probabilities over time n = 0 … 30">
            <ChartPlot x={[0, 30]} y={[0, 1]} xTicks={ticks} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => v.toFixed(1)} xLabel="step n" yLabel="P(X_n = j)" height={(w) => Math.min(260, Math.max(200, w * 0.7))} label={`Lines of P(X_n = 1), P(X_n = 2) and P(X_n = 3) for n = 0 to 30 with a vertical marker at n = ${n}`}>
              {({ sx, sy }) => (
                <g>
                  {[0, 1, 2].map((j) => (
                    <path key={j} d={series.map((v, k) => `${k ? 'L' : 'M'}${sx(k).toFixed(1)},${sy(v[j]).toFixed(1)}`).join('')} className="fill-none" style={{ stroke: C(([1, 3, 4] as const)[j]) }} strokeWidth={2} />
                  ))}
                  <line x1={sx(n)} x2={sx(n)} y1={sy(0)} y2={sy(1)} className="stroke-ink" strokeWidth={1.5} strokeDasharray="5 4" />
                  {[0, 1, 2].map((j) => (
                    <circle key={j} cx={sx(n)} cy={sy(series[n][j])} r={4} style={{ fill: C(([1, 3, 4] as const)[j]) }} />
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: 'bars: P(X_n = j); line of state 1' },
          { swatch: boxSwatch(SW[2]), label: 'line of state 2' },
          { swatch: boxSwatch(SW[3]), label: 'line of state 3' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'steady-state probability (tick)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="P(X_n = 1), P(X_n = 2), P(X_n = 3)" value={pn.map(four).join(', ')} emphasis />
        <Stat label="steady state π" value={pi && info.kind !== 'multiple' ? pi.map(four).join(', ') : '—'} sub={info.kind === 'multiple' ? 'not unique' : info.kind === 'periodic' ? 'balance solution (long-run fractions of time)' : undefined} />
        <Stat label="largest error e_n" value={err === null ? '—' : fmt(err, 6)} sub={err === null ? 'defined only for a unique aperiodic limit' : undefined} />
      </StatGrid>
      <Lines>
        <p>{info.text}</p>
        {info.kind === 'periodic' ? <p className="text-accent">periodic class (period {d}): P(X_n = j) oscillates; the balance solution gives long-run fractions of time</p> : null}
        {info.kind === 'multiple' ? <p className="text-accent">balance equations have infinitely many solutions ({info.cls.classes.map((c) => `{${c.join(', ')}}`).join(', ')}); the limit depends on the initial state</p> : null}
      </Lines>
    </Fig2>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92() {
  const D = { lambda: 2, dur: 4, B: 10, target: 1 }
  const [lambda, setLambda] = useState(D.lambda)
  const [dur, setDur] = useState(D.dur)
  const [B, setB] = useState(D.B)
  const [target, setTarget] = useState(D.target)
  const reset = () => {
    setLambda(D.lambda)
    setDur(D.dur)
    setB(D.B)
    setTarget(D.target)
  }
  const res = useMemo(() => erlangCompute(lambda, dur, B, target), [lambda, dur, B, target])
  const lines = Math.round(B)
  const maxI = res.poisson.length - 1
  const peak = Math.max(...res.pmf, ...res.poisson)
  const yTop = peak * 1.12
  const yt = niceTicks(0, yTop, 5)
  const xt = niceTicks(0, maxI, 8).filter((t) => Number.isInteger(t))
  const f4 = (v: number) => fmt(v, 4)
  return (
    <Fig2
      id="i9-2"
      number="9.5"
      kind="Interactive"
      title="How many phone lines? The Erlang model of blocked calls."
      note="Bars show the long-run fraction of time that i of the B lines are busy when calls arrive as a Poisson process and last exponential times; the highlighted bar is the probability that a new call finds every line busy. The dots show the untruncated Poisson distribution with the same mean, which the bars match except near the cut-off at B."
    >
      <ControlGrid max={2}>
        <SliderField label="λ (call attempts per minute)" value={lambda} min={0.1} max={40} step={0.1} onChange={setLambda} format={(v) => fmt(v, 1)} />
        <SliderField label="mean call duration 1/μ" value={dur} min={0.5} max={10} step={0.5} onChange={setDur} format={(v) => fmt(v, 1)} unit="minutes" />
        <SliderField label="number of lines B" value={B} min={1} max={150} step={1} onChange={(v) => setB(Math.round(v))} format={(v) => fmt(v, 0)} />
        <SliderField label="target blocking" value={target} min={0.1} max={20} step={0.1} onChange={setTarget} format={(v) => fmt(v, 1)} unit="%" />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[-0.7, maxI + 0.7]}
          y={[0, yTop]}
          xTicks={xt}
          yTicks={yt}
          yFormat={(v) => String(Number(v.toFixed(3)))}
          xLabel="busy lines i"
          yLabel="steady-state probability"
          label={`Bars of the steady-state probability that i of ${lines} lines are busy, offered load ${fmt(res.a, 2)}; the last bar, all lines busy, has probability ${f4(res.blocking)}; dots show the Poisson distribution with the same mean`}
        >
          {({ sx, sy, box }) => {
            const bw = Math.max(1, (sx(1) - sx(0)) * 0.7)
            const topB = sy(res.pmf[lines])
            const labelRight = sx(lines) < box.r - 110
            return (
              <g>
                {res.pmf.map((v, i) => (
                  <rect key={i} x={sx(i) - bw / 2} width={bw} y={sy(v)} height={Math.max(0, sy(0) - sy(v))} style={{ fill: i === lines ? C(3) : C(1), fillOpacity: 0.85 }} />
                ))}
                {res.poisson.map((v, i) => (
                  <circle key={i} cx={sx(i)} cy={sy(v)} r={maxI > 150 ? 1.6 : 2.6} style={{ fill: C(2) }} />
                ))}
                <line x1={sx(res.a)} x2={sx(res.a)} y1={sy(0)} y2={box.t} className="stroke-ink" strokeWidth={1.5} strokeDasharray="6 4" />
                <HaloText x={sx(res.a) + 5} y={box.t + 12} size={12} bold>average load</HaloText>
                <HaloText x={labelRight ? sx(lines) + bw / 2 + 4 : sx(lines) - bw / 2 - 4} y={Math.max(box.t + 30, topB - 6)} anchor={labelRight ? 'start' : 'end'} series="lib-c3" size={12}>
                  all lines busy
                </HaloText>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: 'steady-state probability π_i' },
          { swatch: boxSwatch(SW[2]), label: 'all lines busy (blocking)' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]', '1 6'), label: 'Poisson(a), untruncated (dots)' },
          { swatch: lineSwatch('stroke-ink', '5 4'), label: 'average load a' },
        ]}
      />
      {res.heavy ? <Status>fewer lines than the average load: heavy blocking</Status> : null}
      <StatGrid cols={3}>
        <Stat label="offered load a = λ/μ" value={fmt(res.a, 2)} />
        <Stat label="blocking probability π_B" value={`${f4(res.blocking)} = ${fmt(res.blocking * 100, 2)}%`} emphasis />
        <Stat label="mean busy lines a(1 − π_B)" value={fmt(res.meanBusy, 2)} />
        <Stat label="fraction of calls admitted 1 − π_B" value={f4(res.admitted)} />
        <Stat label={`smallest B with blocking ≤ ${fmt(target, 1)}%`} value={res.need ? `${res.need.B} lines (${fmt(res.need.blocking * 100, 2)}%)` : 'more than 400 lines needed'} />
        <Stat label="margin above load" value={res.margin ? `${fmt(res.margin.lines, 1)} lines = ${fmt(res.margin.inSqrtA, 2)} √a` : '—'} sub={res.margin ? undefined : 'no finite margin within 400 lines'} />
      </StatGrid>
    </Fig2>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91 />
    case 'f9-2':
      return <F92 />
    case 'i9-1':
      return <I91 />
    case 'f9-4':
      return <F94 />
    case 'i9-2':
      return <I92 />
    case 'f9-3':
      return <F93 />
    default:
      return null
  }
}
