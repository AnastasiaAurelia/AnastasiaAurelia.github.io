import { useMemo, useState } from 'react'
import { ResetButton, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, LegendItem, MatrixInput, Plane, PlaneText, Poly, PolyLine, StrictSliderField, fmt, fmtTrim, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { TickGrid, type Tick } from '@/components/library/plot-kit'
import { PlaneRect } from '../uc02/shared'
import { CLine, Fig, LegendList, Lines, Panel, PanelGrid, SDot } from './shared'
import { ControlGrid } from '@/components/long-form/chart-kit'
import {
  BASEBALL,
  GAME22_DEFAULT,
  L1,
  L2,
  M1,
  M2,
  MIX_DEFAULT,
  RUNNING_GAME,
  TUTORIAL_GAME,
  V_STAR,
  X_STAR,
  analyse22,
  baseballEnvelope,
  bluffEnvelope,
  columnPayoffs,
  gOf,
  gameMatrix,
  guarantee,
  hOf,
  isPureMix,
  linkMix,
  projectToTriangle,
  pureAnalysis,
  yRange22,
  type Game22,
  type Matrix,
  type PureAnalysis,
} from './math-ch05'

const minus = (s: string) => s.replace(/-/g, '−')

/* ───────────────────────── f5-1 ───────────────────────── */

function Saddle({ at }: { at: Vec2 }) {
  const { sx, sy, unit } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={Math.min(unit * 0.44, 20)} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.4, stroke: 'var(--lib-c4)' }} strokeWidth={2} />
}

function PayoffPanel({ m, a, label }: { m: Matrix; a: PureAnalysis; label: string }) {
  const cells = m.map((row, i) =>
    row.map((v, j) => ({
      text: minus(String(v)),
      bold: (a.bestRows.includes(i) && v === a.floors[i]) || (a.bestCols.includes(j) && v === a.ceilings[j]),
    })),
  )
  return (
    <Plane x={[-1.5, 4.6]} y={[-1.7, 3.8]} bare label={label} maxHeight={330}>
      {a.saddles.map((s) => (
        <Saddle key={`${s.row}${s.col}`} at={[s.col + 0.5, 2.5 - s.row]} />
      ))}
      {/* grid squares and numbers */}
      <PlaneRect x={[0, 3]} y={[0, 3]} series="lib-ink" noFill strokeWidth={1.25} />
      {[1, 2].map((k) => (
        <g key={k}>
          <PolyLine pts={[[k, 0], [k, 3]]} series="lib-ink" width={0.75} opacity={0.4} />
          <PolyLine pts={[[0, k], [3, k]]} series="lib-ink" width={0.75} opacity={0.4} />
        </g>
      ))}
      {cells.map((row, i) =>
        row.map((c, j) => (
          <PlaneText key={`${i}${j}`} at={[j + 0.5, 2.5 - i]} anchor="middle" offset={[0, 5]} className={`fill-ink text-[14px] ${c.bold ? 'font-bold' : ''}`}>
            {c.text}
          </PlaneText>
        )),
      )}
      {/* row floors (c1) and column ceilings (c2) */}
      <PlaneText at={[3.5, 3.25]} anchor="middle" series="lib-c1">floor</PlaneText>
      {a.floors.map((f, i) => (
        <PlaneText key={i} at={[3.55, 2.5 - i]} anchor="middle" offset={[0, 5]} series="lib-c1">{minus(String(f))}</PlaneText>
      ))}
      <PlaneText at={[-0.15, -0.5]} anchor="end" offset={[0, 5]} series="lib-c2">ceiling</PlaneText>
      {a.ceilings.map((c, j) => (
        <PlaneText key={j} at={[j + 0.5, -0.5]} anchor="middle" offset={[0, 5]} series="lib-c2">{minus(String(c))}</PlaneText>
      ))}
      {a.bestRows.map((i) => (
        <PlaneRect key={`r${i}`} x={[-0.08, 4.05]} y={[2 - i + 0.04, 3 - i - 0.04]} series="lib-c1" noFill strokeWidth={2.5} />
      ))}
      {a.bestCols.map((j) => (
        <PlaneRect key={`c${j}`} x={[j + 0.04, j + 0.96]} y={[-0.95, 3.08]} series="lib-c2" noFill strokeWidth={2.5} dash="6 4" />
      ))}
    </Plane>
  )
}

function NumberLine() {
  const [ref, width] = useContainerWidth(320)
  const pad = 18
  const w = Math.max(160, width)
  const x = (v: number) => pad + ((v + 3) / 6) * (w - 2 * pad)
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={w} height={74} viewBox={`0 0 ${w} 74`} role="img" aria-label="Number line from −3 to 3 with the interval from −1 to 1 shaded: the value of the game lies there, pure strategies cannot narrow it" className="block max-w-full">
        <rect x={x(-1)} y={14} width={x(1) - x(-1)} height={22} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.3, stroke: 'var(--lib-c3)' }} strokeWidth={1.5} />
        <line x1={x(-3)} x2={x(3)} y1={25} y2={25} className="stroke-ink-muted" strokeWidth={1.5} />
        {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={20} y2={30} className="stroke-ink-muted" strokeWidth={1.25} />
            <text data-tick x={x(t)} y={48} textAnchor="middle" className="fill-ink-muted text-[11px]">{minus(String(t))}</text>
          </g>
        ))}
        <text x={x(0)} y={68} textAnchor="middle" className="text-[11px] font-semibold" style={{ fill: 'var(--lib-c3)' }}>value lies in [−1, 1]</text>
      </svg>
    </div>
  )
}

function F51() {
  const left = pureAnalysis(TUTORIAL_GAME)
  const right = pureAnalysis(RUNNING_GAME)
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="Floors, ceilings and the saddle point: a game with a stable pure choice and one without."
      note="Each cell is what the column player pays the row player. Blue numbers are row minima, orange numbers are column maxima. On the left the best row floor equals the best column ceiling, so a saddle point exists; on the right they differ, so mixed strategies are needed."
    >
      <PanelGrid cols={2}>
        <Panel
          title="Saddle point exists"
          footer={<>max floor = {minus(String(left.maximin))} (row 2) and min ceiling = {minus(String(left.minimax))} (column 3): they agree, so the entry in row 2, column 3 is a saddle point.</>}
        >
          <PayoffPanel m={TUTORIAL_GAME} a={left} label="Tutorial game payoff matrix with rows (−1, −2, −1), (2, 2, 1), (−1, −1, 0); row floors −2, 1, −1; column ceilings 2, 2, 1; the entry in row 2, column 3 equal to 1 is a saddle point" />
          <p className="mt-1 text-center text-xs font-semibold" style={{ color: 'var(--lib-c4)' }}>saddle point, value 1</p>
        </Panel>
        <Panel
          title="No saddle point"
          footer={<>max floor = {minus(String(right.maximin))} (row 2), min ceiling = {minus(String(right.minimax))} (column 2): they differ.</>}
        >
          <PayoffPanel m={RUNNING_GAME} a={right} label="Running game payoff matrix with rows (−2, 1, 2), (2, −1, 0), (1, 0, −2); row floors −2, −1, −2; column ceilings 2, 1, 2; the largest floor −1 is below the smallest ceiling 1" />
          <NumberLine />
          <p className="text-center text-xs text-ink-muted">value lies here (pure strategies cannot narrow it)</p>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">row floors (row minima); the outlined row attains the largest, the "max floor"</LegendItem>
        <LegendItem series="lib-c2">column ceilings (column maxima); the dashed column attains the smallest, the "min ceiling"</LegendItem>
        <LegendItem series="lib-c4">saddle point of the left game: smallest in its row and largest in its column</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

const N_HEAT = 36

function HeatTriangle() {
  const { sx, sy } = usePlane()
  const cells = useMemo(() => {
    const out: { pts: Vec2[]; a: number }[] = []
    const h = 1 / N_HEAT
    for (let i = 0; i < N_HEAT; i++) {
      for (let j = 0; i + j < N_HEAT; j++) {
        const x0 = i * h
        const y0 = j * h
        const tris: Vec2[][] = [[[x0, y0], [x0 + h, y0], [x0, y0 + h]]]
        if (i + j + 2 <= N_HEAT) tris.push([[x0 + h, y0], [x0 + h, y0 + h], [x0, y0 + h]])
        for (const t of tris) {
          const cx = (t[0][0] + t[1][0] + t[2][0]) / 3
          const cy = (t[0][1] + t[1][1] + t[2][1]) / 3
          const g = guarantee(cx, cy)
          out.push({ pts: t, a: 0.06 + 0.8 * Math.max(0, Math.min(1, (g + 2) / (V_STAR + 2))) })
        }
      }
    }
    return out
  }, [])
  return (
    <g>
      {cells.map((c, k) => (
        <polygon key={k} points={c.pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} style={{ fill: 'var(--lib-c1)', fillOpacity: c.a, stroke: 'var(--lib-c1)', strokeOpacity: c.a }} strokeWidth={0.5} />
      ))}
    </g>
  )
}

function Star({ at, r = 11 }: { at: Vec2; r?: number }) {
  const { sx, sy } = usePlane()
  const cx = sx(at[0])
  const cy = sy(at[1])
  const pts = Array.from({ length: 10 }, (_, k) => {
    const ang = -Math.PI / 2 + (k * Math.PI) / 5
    const rad = k % 2 === 0 ? r : r * 0.45
    return `${cx + rad * Math.cos(ang)},${cy + rad * Math.sin(ang)}`
  }).join(' ')
  return <polygon points={pts} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.25} strokeLinejoin="round" />
}

const BAR_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const
const E_FORMULAS = ['−2x₁ + 2x₂ + x₃', 'x₁ − x₂', '2x₁ − 2x₃']

function I51() {
  const [x, setX] = useState<[number, number]>([MIX_DEFAULT, MIX_DEFAULT])
  const [cut, setCut] = useState(false)
  const [x1, x2] = x
  const x3 = 1 - x1 - x2
  const e = columnPayoffs(x1, x2)
  const g = guarantee(x1, x2)
  const minIdx = e.map((v) => (Math.abs(v - g) < 1e-9 ? 1 : 0))
  const pure = isPureMix(x1, x2)
  const set = (which: 'x1' | 'x2') => (v: number) => {
    const r = linkMix(which === 'x1' ? v : x1, which === 'x2' ? v : x2, which)
    setX([r.x1, r.x2])
    setCut(r.cut)
  }
  const bar = (v: number) => `${((Math.max(-2, Math.min(2, v)) + 2) / 4) * 100}%`
  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      title="Mix three rows and see the guarantee: find the best mixed strategy for the running game."
      note="The triangle holds every mixed strategy of the row player; x₃ is what is left over. The bars are the expected payoffs against each pure column of the opponent, and your guarantee is the shortest bar. The best mixture makes all three bars equal."
    >
      <div className="grid grid-cols-1 gap-6 @min-[38rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="min-w-0 @container">
          <Plane
            x={[0, 1]}
            y={[0, 1]}
            tickStep={0.25}
            maxHeight={420}
            axisLabels={['x₁', 'x₂']}
            label={`Triangle of mixed strategies x1 + x2 at most 1, shaded by the guarantee from −2 (light) to 1/9 (dark). Current mixture x1 = ${fmt(x1, 2)}, x2 = ${fmt(x2, 2)}, x3 = ${fmt(x3, 2)}, guarantee ${fmt(g, 3)}. The optimum 7/18, 5/18 is marked with a star.`}
          >
            <HeatTriangle />
            <Poly pts={[[0, 0], [1, 0], [0, 1]]} series="lib-ink" opacity={0} width={1.5} />
            <Star at={X_STAR} />
            <DragPoint at={[x1, x2]} onChange={(p) => { const r = projectToTriangle(p[0], p[1]); setX(r); setCut(false) }} label="Mixed strategy (x1, x2)" series="lib-c4" snap={0.01} step={0.01} shiftFactor={10} />
          </Plane>
          <div className="mt-2 flex items-center gap-2 text-xs text-ink-muted">
            <span>g = −2</span>
            <span aria-hidden="true" className="h-2.5 flex-1 rounded-[2px]" style={{ background: 'linear-gradient(to right, color-mix(in srgb, var(--lib-c1) 6%, transparent), var(--lib-c1))' }} />
            <span>g = 1/9</span>
          </div>
        </div>
        <div className="min-w-0 space-y-3" role="group" aria-label="Expected payoff against each pure column">
          {e.map((v, j) => (
            <div key={j}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="text-ink">E(C{j + 1}) <span className="text-ink-muted">= {E_FORMULAS[j]}</span></span>
                <span className="font-mono tabular-nums text-ink">{fmt(v, 3)}</span>
              </div>
              <div className="relative mt-1 h-5 rounded-sm bg-line" role="img" aria-label={`Expected payoff against column ${j + 1}: ${fmt(v, 3)}${minIdx[j] ? ', the guarantee' : ''}`}>
                <div className="absolute inset-y-0 w-px bg-ink-muted" style={{ left: '50%' }} />
                <div
                  className="absolute inset-y-0"
                  style={{
                    left: v >= 0 ? '50%' : bar(v),
                    width: `${(Math.min(Math.abs(v), 2) / 4) * 100}%`,
                    background: `var(--${BAR_SERIES[j]})`,
                    opacity: 0.85,
                    outline: minIdx[j] ? '3px solid var(--color-ink)' : undefined,
                    outlineOffset: -1,
                  }}
                />
              </div>
              {minIdx[j] ? <p className="text-xs font-semibold text-ink">guarantee</p> : null}
            </div>
          ))}
          <div className="flex justify-between text-[11px] text-ink-muted">
            <span>−2</span>
            <span>0</span>
            <span>2</span>
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="x1" label="x₁ (row 1)" value={x1} min={0} max={1} step={0.01} onChange={set('x1')} format={(v) => fmtTrim(v, 4)} unit="probability" message="enter a number between 0 and 1" invalidMessage="enter a number between 0 and 1" />
          <StrictSliderField name="x2" label="x₂ (row 2)" value={x2} min={0} max={1} step={0.01} onChange={set('x2')} format={(v) => fmtTrim(v, 4)} unit="probability" message="enter a number between 0 and 1" invalidMessage="enter a number between 0 and 1" />
        </ControlGrid>
        <ButtonRow label="Mixture presets">
          <ActionButton onClick={() => { setX([X_STAR[0], X_STAR[1]]); setCut(false) }}>Go to optimum</ActionButton>
          <ResetButton onClick={() => { setX([MIX_DEFAULT, MIX_DEFAULT]); setCut(false) }} />
        </ButtonRow>
      </div>
      <Lines>
        {cut ? <p className="font-semibold text-accent">x₃ cannot be negative: the other probability was reduced so that x₁ + x₂ = 1.</p> : null}
        <p>x₃ = 1 − x₁ − x₂ = <strong>{fmt(x3, 2)}</strong>{pure ? ' — pure strategy' : ''}</p>
        <p>E(C1) = {E_FORMULAS[0]} = <strong>{fmt(e[0], 3)}</strong></p>
        <p>E(C2) = {E_FORMULAS[1]} = <strong>{fmt(e[1], 3)}</strong></p>
        <p>E(C3) = {E_FORMULAS[2]} = <strong>{fmt(e[2], 3)}</strong></p>
        <p>Guarantee g(x) = min of the three = <strong>{fmt(g, 3)}</strong></p>
        <p>Shortfall from the optimum 1/9: <strong>{fmt(V_STAR - g, 3)}</strong></p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c4">your mixture (drag it, or use the arrow keys)</LegendItem>
        <LegendItem series="lib-c2">hollow star: the optimum (7/18, 5/18), where all three payoffs equal 1/9</LegendItem>
        <LegendItem series="lib-c1">darker shade = larger guarantee</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

const P_TICKS: Tick[] = Array.from({ length: 9 }, (_, k) => {
  const v = k / 8
  return { v, label: k % 2 === 0 ? String(v) : '' }
})
const Y_TICKS: Tick[] = [-2, -1, 0, 1, 2, 3].map((v) => ({ v, label: minus(String(v)) }))

function F52() {
  const cross: Vec2 = [0.375, -0.125]
  return (
    <Fig
      id="f5-2"
      number="5.3"
      title="The library coin game: your guarantee is the lower envelope of two lines, and it peaks at p = 3/8."
      note="Left: the thin lines are your expected payoff when she plays each pure column, as you vary the probability p of showing heads. The thick curve is the worse of the two, your guarantee. Right: the same game from her side; she wants the lowest point of the upper envelope. Both peaks have height −1/8."
    >
      <PanelGrid cols={2}>
        <Panel title="Your side: lower envelope" footer={<>Payoff matrix [[3, −2], [−2, 1]]. At p = 0 and p = 1 the guarantee is −2; the peak is the crossing.</>}>
          <Plane x={[0, 1]} y={[-2.5, 3.5]} equal={false} bare maxHeight={380} label="Left panel: expected payoff to R against p, the probability that R shows heads. The line against heads rises from −2 to 3, the line against tails falls from 1 to −2, the thick lower envelope peaks at p = 3/8 with value −1/8; at p = 1/2 the guarantee is −1/2">
            <TickGrid xTicks={P_TICKS} yTicks={Y_TICKS} xLabel="p" yLabel="payoff to R" />
            <CLine p={[0, 0]} d={[1, 0]} opacity={0.5} width={1.25} dash="3 4" label="fair" labelAt={0.04} labelOffset={[2, -5]} />
            <PolyLine pts={[[0, -2], [1, 3]]} series="lib-c1" width={1.75} />
            <PolyLine pts={[[0, 1], [1, -2]]} series="lib-c2" width={1.75} />
            <PolyLine pts={[[0, -2], cross, [1, -2]]} series="lib-ink" width={4.5} />
            <PolyLine pts={[cross, [0.375, -2.5]]} series="lib-ink" width={1.25} dashed />
            <PlaneText at={[0.97, 2.7]} anchor="end" offset={[-4, 0]} series="lib-c1">against heads</PlaneText>
            <PlaneText at={[0.04, 0.8]} offset={[4, -8]} series="lib-c2">against tails</PlaneText>
            <SDot at={cross} series="lib-c4" r={7} />
            <PlaneText at={cross} offset={[10, -14]} className="fill-ink text-[12px] font-semibold">p = 3/8, value −1/8</PlaneText>
            <SDot at={[0.5, -0.5]} series="lib-c3" r={5} />
            <PlaneText at={[0.5, -0.5]} offset={[10, 20]} className="fill-ink text-[12px]">p = 1/2 guarantees −1/2</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Her side: upper envelope" footer={<>Same scale, so the equal heights −1/8 can be compared.</>}>
          <Plane x={[0, 1]} y={[-2.5, 3.5]} equal={false} bare maxHeight={380} label="Right panel: expected payoff to R against y, the probability that C shows heads. The line when R plays heads rises from −2 to 3, the line when R plays tails falls from 1 to −2, the thick upper envelope has its lowest point at y = 3/8 with value −1/8; at y = 1/3 R gets 0">
            <TickGrid xTicks={P_TICKS} yTicks={Y_TICKS} xLabel="y" yLabel="payoff to R" />
            <CLine p={[0, 0]} d={[1, 0]} opacity={0.5} width={1.25} dash="3 4" label="fair" labelAt={0.04} labelOffset={[2, -5]} />
            <PolyLine pts={[[0, -2], [1, 3]]} series="lib-c1" width={1.75} />
            <PolyLine pts={[[0, 1], [1, -2]]} series="lib-c2" width={1.75} />
            <PolyLine pts={[[0, 1], cross, [1, 3]]} series="lib-ink" width={4.5} />
            <PolyLine pts={[cross, [0.375, -2.5]]} series="lib-ink" width={1.25} dashed />
            <PlaneText at={[0.97, 2.7]} anchor="end" offset={[-4, 0]} series="lib-c1">R plays heads</PlaneText>
            <PlaneText at={[0.04, -0.9]} offset={[4, 10]} series="lib-c2">R plays tails</PlaneText>
            <SDot at={cross} series="lib-c4" r={7} />
            <PlaneText at={cross} offset={[10, 24]} className="fill-ink text-[12px] font-semibold">y = 3/8, value −1/8</PlaneText>
            <SDot at={[1 / 3, 0]} series="lib-c3" r={5} />
            <PlaneText at={[1 / 3, 0]} offset={[-8, -10]} anchor="end" className="fill-ink text-[12px]">y = 1/3 gives R 0</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">payoff against heads (left, 5p − 2) / when R plays heads (right, 5y − 2)</LegendItem>
        <LegendItem series="lib-c2">payoff against tails (left, 1 − 3p) / when R plays tails (right, 1 − 3y)</LegendItem>
        <LegendItem series="lib-ink">thick: lower envelope (left), upper envelope (right)</LegendItem>
        <LegendItem series="lib-c4">crossing (3/8, −1/8): the value of the game</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const ENTRY_MSG = 'enter a number between -20 and 20'
const niceStep = (span: number) => (span <= 8 ? 1 : span <= 20 ? 2 : span <= 50 ? 5 : 10)

const frTxt = (s: string) => (s ? ` (${minus(s)})` : '')

function GameTable({ g, pure, optRow }: { g: Game22; pure: PureAnalysis; optRow: number | null }) {
  const m = gameMatrix(g)
  const isSaddle = (i: number, j: number) => pure.saddles.some((s) => s.row === i && s.col === j)
  return (
    <div className="inline-grid grid-cols-[auto_repeat(2,3rem)_3.2rem] items-center gap-x-1 gap-y-1 text-center font-mono text-sm tabular-nums" role="group" aria-label="Payoff matrix with row floors and column ceilings">
      <span />
      <span className="text-[11px] text-ink-muted">col 1</span>
      <span className="text-[11px] text-ink-muted">col 2</span>
      <span className="text-[11px]" style={{ color: 'var(--lib-c1)' }}>floor</span>
      {m.map((row, i) => (
        <div key={i} className="contents">
          <span className="pr-1 text-right text-[11px] text-ink-muted">row {i + 1}</span>
          {row.map((v, j) => (
            <span key={j} className={`rounded-sm border border-line-strong py-1 ${isSaddle(i, j) ? 'font-bold' : ''}`} style={isSaddle(i, j) ? { boxShadow: 'inset 0 0 0 2px var(--lib-c4)' } : undefined}>
              {minus(fmtTrim(v, 1))}
            </span>
          ))}
          <span style={{ color: 'var(--lib-c1)' }} className={optRow === i ? 'font-bold' : ''}>{minus(fmtTrim(pure.floors[i], 1))}</span>
        </div>
      ))}
      <span className="pr-1 text-right text-[11px]" style={{ color: 'var(--lib-c2)' }}>ceiling</span>
      {pure.ceilings.map((c, j) => (
        <span key={j} style={{ color: 'var(--lib-c2)' }}>{minus(fmtTrim(c, 1))}</span>
      ))}
      <span />
    </div>
  )
}

function I52() {
  const [g, setG] = useState<Game22>(GAME22_DEFAULT)
  const [p, setP] = useState(0.5)
  const [colView, setColView] = useState(false)
  const m = gameMatrix(g)
  const an = useMemo(() => analyse22(g), [g])
  const [ylo, yhi] = yRange22(g)
  const step = niceStep(yhi - ylo)
  const cross = !an.parallel ? (g.d - g.c) / an.D : null
  const crossInside = cross !== null && cross > 1e-9 && cross < 1 - 1e-9
  const env: Vec2[] = [[0, gOf(g, 0)], ...(crossInside ? ([[cross, gOf(g, cross!)]] as Vec2[]) : []), [1, gOf(g, 1)]]
  const qCross = !an.parallel ? (g.d - g.b) / an.D : null
  const qInside = qCross !== null && qCross > 1e-9 && qCross < 1 - 1e-9
  const hEnv: Vec2[] = [[0, hOf(g, 0)], ...(qInside ? ([[qCross, hOf(g, qCross!)]] as Vec2[]) : []), [1, hOf(g, 1)]]
  const bestQ = an.optQ.lo
  const interval = an.optP.hi - an.optP.lo > 1e-9
  const saddleText = an.pure.hasSaddle
    ? `${an.pure.saddles.length > 1 ? 'saddle points at' : 'saddle point at'} ${an.pure.saddles.map((s) => `(row ${s.row + 1}, column ${s.col + 1})`).join(', ')}, value ${minus(fmtTrim(an.pure.saddles[0].value, 1))}`
    : 'no saddle point'
  const optRow = an.pure.hasSaddle ? an.pure.saddles[0].row : null
  return (
    <Fig
      id="i5-2"
      number="5.4"
      kind="Interactive"
      title="Any 2 by 2 game: drag p, read your guarantee, find the optimal mix and the value."
      note="Each thin line is your expected payoff against one of her pure choices, as a function of the probability p with which you play row 1. The thick curve is what you can guarantee. Without a saddle point it peaks where the lines cross; the height of the peak is the value of the game."
    >
      <Plane
        x={[0, 1]}
        y={[ylo, yhi]}
        equal={false}
        tickStep={[0.25, step]}
        maxHeight={420}
        axisLabels={[colView ? 'p or q' : 'p', 'payoff to R']}
        label={`Expected payoff to the row player against p, the probability of row 1: line against column 1 from ${fmt(L1(g, 0), 2)} to ${fmt(L1(g, 1), 2)}, line against column 2 from ${fmt(L2(g, 0), 2)} to ${fmt(L2(g, 1), 2)}, thick guarantee peaking at p = ${fmt(an.bestP, 3)} with value ${fmt(an.value, 3)}. Current p ${fmt(p, 3)}, guarantee ${fmt(gOf(g, p), 3)}.`}
      >
        <PolyLine pts={[[0, L1(g, 0)], [1, L1(g, 1)]]} series="lib-c1" width={1.75} />
        <PolyLine pts={[[0, L2(g, 0)], [1, L2(g, 1)]]} series="lib-c2" width={1.75} />
        {colView ? (
          <>
            <PolyLine pts={[[0, M2(g, 0)], [1, M2(g, 1)]]} series="lib-c2" width={1.5} dashed />
            <PolyLine pts={[[0, M1(g, 0)], [1, M1(g, 1)]]} series="lib-c1" width={1.5} dashed />
            <PolyLine pts={hEnv} series="lib-c3" width={4} />
            <SDot at={[bestQ, hOf(g, bestQ)]} series="lib-c3" r={7} />
            <PlaneText at={[bestQ, hOf(g, bestQ)]} offset={[10, 20]} series="lib-c3">her best q</PlaneText>
          </>
        ) : null}
        <PolyLine pts={env} series="lib-ink" width={4.5} />
        {interval ? <PolyLine pts={[[an.optP.lo, an.value], [an.optP.hi, an.value]]} series="lib-c4" width={9} opacity={0.55} /> : null}
        <PolyLine pts={[[p, ylo], [p, yhi]]} series="lib-c3" width={1.25} dashed />
        <SDot at={[an.bestP, an.value]} series="lib-c4" r={8} />
        <PlaneText at={[an.bestP, an.value]} anchor={an.bestP > 0.6 ? 'end' : 'start'} offset={[an.bestP > 0.6 ? -12 : 12, -12]} className="fill-ink text-[12px] font-semibold">
          {an.mixed ? `p* = ${fmt(an.mixed.p, 3)}, v = ${minus(fmtTrim(an.mixed.v, 3))}` : `best p = ${fmtTrim(an.bestP, 3)}, v = ${minus(fmtTrim(an.value, 3))}`}
        </PlaneText>
        <DragPoint at={[p, gOf(g, p)]} onChange={(q) => setP(Math.min(1, Math.max(0, Number((Math.round(q[0] / 0.005) * 0.005).toFixed(3)))))} label="Probability p of row 1" series="lib-c3" snap={0.005} step={0.005} shiftFactor={10} />
      </Plane>
      <div className="mt-6 space-y-6">
        <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
          <MatrixInput label="Payoffs" value={m} onChange={(nm) => setG({ a: nm[0][0], b: nm[0][1], c: nm[1][0], d: nm[1][1] })} min={-20} max={20} message={ENTRY_MSG} invalidMessage={ENTRY_MSG} />
          <GameTable g={g} pure={an.pure} optRow={optRow} />
        </div>
        <ControlGrid max={1}>
          <StrictSliderField name="p" label="p, probability of row 1" value={p} min={0} max={1} step={0.005} onChange={setP} format={(v) => fmtTrim(v, 3)} unit="probability" message="enter a number between 0 and 1" invalidMessage="enter a number between 0 and 1" />
        </ControlGrid>
        <ButtonRow label="Actions">
          <ActionButton pressed={colView} onClick={() => setColView((v) => !v)}>show column player's view</ActionButton>
          <ActionButton onClick={() => setP(an.bestP)}>Snap to optimum</ActionButton>
          <ResetButton onClick={() => { setG(GAME22_DEFAULT); setP(0.5); setColView(false) }} />
        </ButtonRow>
      </div>
      <Lines>
        <p>L₁(p) = <strong>{fmt(L1(g, p), 3)}</strong> (against column 1) · L₂(p) = <strong>{fmt(L2(g, p), 3)}</strong> (against column 2) · g(p) = <strong>{fmt(gOf(g, p), 3)}</strong></p>
        <p>Row floors {an.pure.floors.map((v) => minus(fmtTrim(v, 1))).join(', ')} · column ceilings {an.pure.ceilings.map((v) => minus(fmtTrim(v, 1))).join(', ')} · maximin {minus(fmtTrim(an.pure.maximin, 1))} · minimax {minus(fmtTrim(an.pure.minimax, 1))}</p>
        <p className="font-semibold">{saddleText}</p>
        {an.mixed ? (
          <>
            <p>p* = <strong>{fmt(an.mixed.p, 4)}</strong>{frTxt(an.mixed.pFr)} · q* = <strong>{fmt(an.mixed.q, 4)}</strong>{frTxt(an.mixed.qFr)} · v = <strong>{minus(fmt(an.mixed.v, 4))}</strong>{frTxt(an.mixed.vFr)}</p>
          </>
        ) : an.parallel ? (
          <p>D = 0: both lines are parallel; every p in the optimal set is optimal{interval ? ` (p from ${fmtTrim(an.optP.lo, 3)} to ${fmtTrim(an.optP.hi, 3)}, highlighted)` : ''}.</p>
        ) : interval ? (
          <p>Optimal p: every p from {fmtTrim(an.optP.lo, 3)} to {fmtTrim(an.optP.hi, 3)} (highlighted); value {minus(fmtTrim(an.value, 3))}.</p>
        ) : (
          <p>Optimal p = {fmtTrim(an.bestP, 3)} (the peak sits at an endpoint); value {minus(fmtTrim(an.value, 3))}.</p>
        )}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">L₁(p): payoff against column 1</LegendItem>
        <LegendItem series="lib-c2">L₂(p): payoff against column 2</LegendItem>
        <LegendItem series="lib-ink">thick: your guarantee g(p) = min(L₁, L₂)</LegendItem>
        <LegendItem series="lib-c4">large dot: optimum</LegendItem>
        <LegendItem series="lib-c3">dashed vertical: current p (drag the dot on the thick curve, or use the arrow keys){colView ? '; thick orange-tint curve: her upper envelope over q' : ''}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

const FRAC_TICKS: Tick[] = Array.from({ length: 5 }, (_, k) => ({ v: k / 4, label: String(k / 4) }))
const TENTHS: Tick[] = Array.from({ length: 11 }, (_, k) => ({ v: k / 10, label: k % 2 === 0 ? String(k / 10) : '' }))
const PROB_TICKS: Tick[] = Array.from({ length: 7 }, (_, k) => ({ v: k / 10, label: String(k / 10) }))
const DOLLAR_TICKS: Tick[] = Array.from({ length: 12 }, (_, k) => ({ v: k * 10, label: k % 2 === 0 ? String(k * 10) : '' }))

function F53() {
  return (
    <Fig
      id="f5-3"
      number="5.5"
      title="Two applications: the pitcher's pure best reply, and the bluffing frequency."
      note="Left: Ortiz scores less often against the high outside fastball than against any other pitch for every p, so he can do no better than prepare for the curve every time (0.3). Right: your payoff against an opponent who accepts or declines doubles, as the bluffing probability varies."
    >
      <PanelGrid cols={2}>
        <Panel title="Baseball: the envelope is the high outside fastball line" footer={<>The thick envelope coincides with the high outside fastball line on all of [0, 1]; the other two lines lie above it.</>}>
          <Plane x={[0, 1]} y={[0, 0.6]} equal={false} bare maxHeight={380} label="Left panel: probability of scoring against p, the probability that Ortiz prepares for a curveball. Against the high inside fastball 0.5 − 0.2p, against the high outside fastball 0.2 + 0.1p, against the high inside curve 0.3 + 0.1p. The lower envelope is the high outside fastball line, with its maximum 0.3 at p = 1.">
            <TickGrid xTicks={TENTHS.map((t) => ({ v: t.v, label: t.label }))} yTicks={PROB_TICKS} xLabel="p" yLabel="P(score)" />
            <PolyLine pts={[[0, 0.5], [1, 0.3]]} series="lib-c1" width={1.75} />
            <PolyLine pts={[[0, 0.3], [1, 0.4]]} series="lib-c3" width={1.75} />
            <PolyLine pts={[[0, baseballEnvelope(0)], [1, baseballEnvelope(1)]]} series="lib-ink" width={4.5} />
            <PolyLine pts={[[0, BASEBALL.outsideFast(0)], [1, BASEBALL.outsideFast(1)]]} series="lib-c2" width={1.75} />
            <PlaneText at={[0.03, 0.5]} offset={[4, -8]} series="lib-c1">high inside fastball</PlaneText>
            <PlaneText at={[0.03, 0.3]} offset={[4, -8]} series="lib-c3">high inside curve</PlaneText>
            <PlaneText at={[0.03, 0.2]} offset={[4, 18]} series="lib-c2">high outside fastball = envelope</PlaneText>
            <SDot at={[1, 0.3]} series="lib-c4" r={7} />
            <PlaneText at={[1, 0.3]} anchor="end" offset={[-10, 22]} className="fill-ink text-[12px] font-semibold">p = 1, value 0.3</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Bluffing: you double on tails with probability y" footer={<>The lines cross at y = 1/3, where both replies give 100/3 ≈ 33.33.</>}>
          <Plane x={[0, 1]} y={[0, 110]} equal={false} bare maxHeight={380} label="Right panel: expected payoff in dollars against y, the probability that you double on tails. If the opponent accepts the payoff is 50(1 − y), if he declines it is 100y. The lower envelope peaks at y = 1/3 with value 33.33.">
            <TickGrid xTicks={FRAC_TICKS} yTicks={DOLLAR_TICKS} xLabel="y" yLabel="payoff ($)" />
            <PolyLine pts={[[0, 50], [1, 0]]} series="lib-c1" width={1.75} />
            <PolyLine pts={[[0, 0], [1, 100]]} series="lib-c2" width={1.75} />
            <PolyLine pts={[[0, 0], [1 / 3, bluffEnvelope(1 / 3)], [1, 0]]} series="lib-ink" width={4.5} />
            <PolyLine pts={[[1 / 3, bluffEnvelope(1 / 3)], [1 / 3, 0]]} series="lib-ink" width={1.25} dashed />
            <PlaneText at={[0.02, 50]} offset={[4, -8]} series="lib-c1">opponent accepts</PlaneText>
            <PlaneText at={[0.98, 97]} anchor="end" offset={[-4, 0]} series="lib-c2">opponent declines</PlaneText>
            <SDot at={[1 / 3, bluffEnvelope(1 / 3)]} series="lib-c4" r={7} />
            <PlaneText at={[1 / 3, bluffEnvelope(1 / 3)]} offset={[12, -12]} className="fill-ink text-[12px] font-semibold">y = 1/3, value 33.33</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">left: high inside fastball, 0.5 − 0.2p · right: opponent accepts, 50(1 − y)</LegendItem>
        <LegendItem series="lib-c2">left: high outside fastball, 0.2 + 0.1p · right: opponent declines, 100y</LegendItem>
        <LegendItem series="lib-c3">left: high inside curve, 0.3 + 0.1p</LegendItem>
        <LegendItem series="lib-ink">thick: the lower envelope (your guarantee)</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51 />
    case 'i5-1':
      return <I51 />
    case 'f5-2':
      return <F52 />
    case 'i5-2':
      return <I52 />
    case 'f5-3':
      return <F53 />
    default:
      return null
  }
}
