import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { OnOff } from '../uc12/shared'
import { Area, Arr, ChartMarker, ClipBox, DArr, EqualWrap, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, equalHeight, equalMaxWidth, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { niceTicks0 } from './math-ch11'
import {
  F131,
  F133,
  F134,
  F135,
  I131_DEFAULT,
  bestResponse,
  cartel,
  cournot,
  cournotPrice,
  guessPanel,
  nFirms,
  nextStep,
  qTickList,
  stackelberg,
  type Pt,
} from './math-ch13'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const t130 = ticks(0, 130, 10)

/* ───────────────────────── f13-1 ───────────────────────── */

function F131Fig() {
  const [ref, width] = useContainerWidth(520)
  const W = Math.max(250, width)
  const left = 54
  const gapX = W < 340 ? 52 : 80
  const cw = Math.round((W - left - gapX - 6) / 2)
  const ch = 64
  const gapY = 46
  const top = 44
  const H = top + 2 * ch + gapY + 8
  const colX = [left, left + cw + gapX]
  const rowY = [top, top + ch + gapY]
  const two = cw < 100
  const cells: { r: number; k: number; p: Pt; nash?: boolean; best?: boolean }[] = [
    { r: 0, k: 0, p: F131.HH, best: true },
    { r: 0, k: 1, p: F131.HL },
    { r: 1, k: 0, p: F131.LH },
    { r: 1, k: 1, p: F131.LL, nash: true },
  ]
  const both = (x: string, y: string, ax: number, ay: number, series: 'lib-c1' | 'lib-c2') =>
    two ? (
      <text x={ax} y={ay - 6} fontSize={11} fontWeight={600} style={{ fill: `var(--${series})` }}>
        <tspan x={ax}>{x}</tspan>
        <tspan x={ax} dy={13}>
          {y}
        </tspan>
      </text>
    ) : (
      <text x={ax} y={ay} fontSize={11} fontWeight={600} style={{ fill: `var(--${series})` }}>
        {x} {y}
      </text>
    )
  return (
    <Fig
      id="f13-1"
      number="13.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="In the petrol-station pricing game every incentive arrow points to Low/Low, even though both stations would earn more at High/High."
      note="Rows are station A's prices, columns station B's; each cell lists A's then B's weekly profit. Vertical arrows show where A wants to move, horizontal arrows where B wants to move. All arrows lead to Low/Low and none leave it, so it is the Nash equilibrium, although both stations would earn 60 instead of 40 at High/High."
    >
      <div ref={ref} className="lib-viz w-full min-w-0">
        <svg
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Payoff matrix, rows station A (High price, Low price), columns station B (High price, Low price), weekly profits in hundreds of dollars (A, B): High/High (60, 60); High/Low (20, 90); Low/High (90, 20); Low/Low (40, 40). Station A's arrows run from High to Low in both columns because 90 is more than 60 and 40 is more than 20. Station B's arrows run from High to Low in both rows for the same reasons. Low/Low, outlined, is the Nash equilibrium; High/High is better for both but is not an equilibrium."
          className="block max-w-full select-none"
        >
          <g className="fill-ink-muted" fontSize={11}>
            <text x={colX[0] + cw / 2} y={14} textAnchor="middle" fontWeight={600} style={{ fill: 'var(--lib-c2)' }}>
              B: High price
            </text>
            <text x={colX[1] + cw / 2} y={14} textAnchor="middle" fontWeight={600} style={{ fill: 'var(--lib-c2)' }}>
              B: Low price
            </text>
            <text x={left - 8} y={rowY[0] + ch / 2 - 2} textAnchor="end" fontWeight={600} style={{ fill: 'var(--lib-c1)' }}>
              A: High
            </text>
            <text x={left - 8} y={rowY[0] + ch / 2 + 11} textAnchor="end" fontWeight={600} style={{ fill: 'var(--lib-c1)' }}>
              price
            </text>
            <text x={left - 8} y={rowY[1] + ch / 2 - 2} textAnchor="end" fontWeight={600} style={{ fill: 'var(--lib-c1)' }}>
              A: Low
            </text>
            <text x={left - 8} y={rowY[1] + ch / 2 + 11} textAnchor="end" fontWeight={600} style={{ fill: 'var(--lib-c1)' }}>
              price
            </text>
          </g>
          {cells.map(({ r, k, p, nash, best }) => (
            <g key={`${r}${k}`}>
              <rect x={colX[k]} y={rowY[r]} width={cw} height={ch} className="stroke-line" strokeWidth={1.5} style={{ fill: best ? 'var(--lib-c3)' : 'none', fillOpacity: best ? 0.18 : 0 }} />
              {nash ? <rect x={colX[k]} y={rowY[r]} width={cw} height={ch} fill="none" strokeWidth={4} style={{ stroke: 'var(--lib-c4)' }} /> : null}
              <text x={colX[k] + 6} y={rowY[r] + ch - 8} fontSize={15} fontWeight={700} style={{ fill: 'var(--lib-c1)' }}>
                {p[0]}
              </text>
              <text x={colX[k] + cw - 6} y={rowY[r] + 19} fontSize={15} fontWeight={700} textAnchor="end" style={{ fill: 'var(--lib-c2)' }}>
                {p[1]}
              </text>
              {nash || best ? (
                <text x={colX[k] + cw / 2} y={rowY[r] + ch / 2 + 4} fontSize={11} fontWeight={600} textAnchor="middle" style={{ fill: nash ? 'var(--lib-c4)' : 'var(--color-ink-muted)' }}>
                  {nash ? 'Nash' : 'best for both'}
                </text>
              ) : null}
            </g>
          ))}
          {/* A's vertical arrows (c1) */}
          {[0, 1].map((k) => {
            const x = colX[k] + 12
            const y0 = rowY[0] + ch + 3
            const y1 = rowY[1] - 3
            return (
              <g key={`va${k}`}>
                <line x1={x} x2={x} y1={y0} y2={y1 - 6} strokeWidth={2.25} style={{ stroke: 'var(--lib-c1)' }} />
                <polygon points={`${x},${y1} ${x - 5},${y1 - 9} ${x + 5},${y1 - 9}`} style={{ fill: 'var(--lib-c1)' }} />
                {both(`A: ${k === 0 ? 90 : 40}`, `> ${k === 0 ? 60 : 20}`, x + 10, rowY[0] + ch + gapY / 2 + 4, 'lib-c1')}
              </g>
            )
          })}
          {/* B's horizontal arrows (c2) */}
          {[0, 1].map((r) => {
            const y = rowY[r] + ch / 2
            const x0 = colX[0] + cw + 3
            const x1 = colX[1] - 3
            return (
              <g key={`hb${r}`}>
                <line x1={x0} x2={x1 - 6} y1={y} y2={y} strokeWidth={2.25} style={{ stroke: 'var(--lib-c2)' }} />
                <polygon points={`${x1},${y} ${x1 - 9},${y - 5} ${x1 - 9},${y + 5}`} style={{ fill: 'var(--lib-c2)' }} />
                <text x={(x0 + x1) / 2} y={y - 22} fontSize={11} fontWeight={600} textAnchor="middle" style={{ fill: 'var(--lib-c2)' }}>
                  <tspan x={(x0 + x1) / 2}>B: {r === 0 ? 90 : 40}</tspan>
                  <tspan x={(x0 + x1) / 2} dy={13}>
                    {'> '}
                    {r === 0 ? 60 : 20}
                  </tspan>
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: "Station A's payoff (lower left of each cell) and arrows: A moves down because 90 > 60 and 40 > 20" },
          { series: 'lib-c2', text: "Station B's payoff (upper right) and arrows: B moves right because 90 > 60 and 40 > 20" },
          { series: 'lib-c4', text: 'Thick outline: Low/Low, the Nash equilibrium (dominant strategies)' },
          { series: 'lib-c3', text: 'Shaded High/High: best for both, but not an equilibrium' },
        ]}
      />
      <Reading items={['T = 90 > R = 60 > P_D = 40 > S = 20 (hundreds of dollars per week).']} />
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132Fig() {
  return (
    <Fig
      id="f13-2"
      number="13.2"
      title="Taking Beta's 40 thousand seats as given, Alpha behaves like a monopolist on the residual demand curve and chooses 40 thousand seats at a $50 fare."
      note="Beta's 40 thousand seats shift the market demand curve 40 units to the left, leaving Alpha the residual demand P = 90 − q_A. Alpha sets its residual marginal revenue equal to marginal cost (q_A = 40) and reads the fare off the residual demand curve ($50), exactly as a monopolist would on a smaller market (compare the lecture's Figure 16-2)."
    >
      <ChartPlot
        x={[0, 130]}
        y={[0, 130]}
        xTicks={(w) => thin(t130, w, 460)}
        yTicks={t130}
        xLabel="Alpha's output q_A (thousand seats)"
        yLabel="Fare P ($)"
        height={tall}
        label="Market demand P = 130 − Q from (0, 130) to (130, 0). Residual demand for q_B = 40: P = 90 − q_A from (0, 90) to (90, 0). Residual marginal revenue 90 − 2 q_A from (0, 90) to (45, 0). Marginal cost 10. Residual marginal revenue meets marginal cost at q_A = 40; Alpha's fare on the residual demand curve is 50. A double arrow at the fare 50 spans from q_A = 40 to 80, the shift by q_B = 40. Alpha's profit rectangle from (0, 10) to (40, 50) has area 40 × 40 = 1600."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 10], [40, 10], [40, 50], [0, 50]]} c={c} series="lib-c4" opacity={0.3} />
              <ClipBox c={c}>
                <Trace pts={[[0, 130], [130, 0]]} c={c} series="lib-c1" width={1.5} />
                <Trace pts={[[0, 90], [90, 0]]} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, 90], [45, 0]]} c={c} series="lib-c3" width={2.5} />
                <HRule c={c} y={10} series="lib-c2" dashed={false} width={2.5} />
              </ClipBox>
              <Seg c={c} a={[40, 0]} b={[40, 50]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[0, 50]} b={[40, 50]} series="muted" width={1.25} dashed />
              <DArr c={c} a={[40, 50]} b={[80, 50]} series="lib-c3" width={1.75} />
              <ChartMarker c={c} at={[40, 10]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[40, 50]} series="lib-c4" size={5.5} />
              <Lbl c={c} at={[20, 30]} dy={4} anchor="middle" series="lib-c4" bold size={11}>
                {short ? '1600' : 'profit = 40 × 40 = 1600'}
              </Lbl>
              <Lbl c={c} at={[0, 50]} dx={4} dy={-6} series="muted" bold size={11}>
                P = 50
              </Lbl>
              <Lbl c={c} at={[60, 50]} dy={-7} anchor="middle" series="lib-c3" bold size={11}>
                {short ? 'q_B = 40' : 'shift by q_B = 40'}
              </Lbl>
              <Lbl c={c} at={[40, 10]} dx={7} dy={16} series="lib-c4" bold size={11}>
                (40, 10)
              </Lbl>
              <Lbl c={c} at={[110, 20]} dx={4} dy={-6} anchor="end" series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[60, 30]} dx={4} dy={-2} series="lib-c1" bold size={11}>
                D_r
              </Lbl>
              <Lbl c={c} at={[20, 50]} dx={-14} dy={-14} anchor="end" series="lib-c3" bold size={11}>
                MR_r
              </Lbl>
              <Lbl c={c} at={[130, 10]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                MC = 10
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'D: P = 130 − Q (thin); D_r: P = 90 − q_A (thick), the residual demand' },
          { series: 'lib-c3', text: 'MR_r = 90 − 2q_A; double arrow: shift by q_B = 40' },
          { series: 'lib-c2', text: 'MC = 10' },
          { series: 'lib-c4', text: 'Points (40, 10) and (40, 50); shaded: profit rectangle' },
        ]}
      />
      <Reading items={['Intercepts: residual demand 90, residual MR quantity 45; at P = 50 market demand has Q = 80.']} />
    </Fig>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

const SQ130 = { w: 130, h: 130 }

function F133Fig() {
  const path = F133.path
  return (
    <Fig
      id="f13-3"
      number="13.3"
      title="The Cournot equilibrium (40, 40) is where Alpha's and Beta's reaction functions cross; the cartel and Stackelberg outcomes lie elsewhere."
      note="Each reaction function gives one firm's profit-maximizing output for every output of its rival. Only at their crossing, (40, 40), is each firm content given the other's choice. The cartel point (30, 30) gives both firms more profit but is on neither reaction function; the Stackelberg point is on the follower's reaction function only. The grey path shows quantities zig-zagging towards the equilibrium when firms take turns best-responding."
    >
      <EqualWrap maxWidth={equalMaxWidth(SQ130.w, SQ130.h, 330, 76)}>
        <ChartPlot
          x={[0, 130]}
          y={[0, 130]}
          xTicks={(w) => thin(t130, w, 420)}
          yTicks={t130}
          xLabel="Alpha's output q_A (thousand seats)"
          yLabel="Beta's output q_B"
          height={equalHeight(SQ130.w, SQ130.h, 76, 60)}
          label="Alpha's reaction function q_A = 60 − q_B/2 from (60, 0) to (0, 120) and Beta's q_B = 60 − q_A/2 from (0, 60) to (120, 0) cross at the Cournot equilibrium (40, 40), price 50. Dashed line q_A + q_B = 60 (monopoly total) from (60, 0) to (0, 60) holds the cartel point (30, 30), price 70. Dotted line q_A + q_B = 120 (competitive total). The Stackelberg point (60, 30), price 40, is on Beta's reaction function but not Alpha's. A grey path (60, 0), (60, 30), (45, 30), (45, 37.5), (41.25, 37.5), (41.25, 39.375) zig-zags towards the equilibrium."
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 400)
            return (
              <g>
                <ClipBox c={c}>
                  <Trace pts={[[0, 0], [130, 130]]} c={c} series="muted" width={1} opacity={0.5} dotted />
                  <Trace pts={[[60, 0], [0, 60]]} c={c} series="lib-c3" width={2} dashed />
                  <Trace pts={[[120, 0], [0, 120]]} c={c} series="lib-c3" width={2} dotted />
                  <Trace pts={[[60, 0], [0, 120]]} c={c} series="lib-c1" width={3} />
                  <Trace pts={[[0, 60], [120, 0]]} c={c} series="lib-c2" width={3} />
                </ClipBox>
                {path.slice(0, -1).map((p, i) => (
                  <Arr key={i} c={c} from={p} to={path[i + 1]} series="muted" width={1.25} />
                ))}
                <ChartMarker c={c} at={F133.cournot} series="lib-c4" size={6} />
                <ChartMarker c={c} at={F133.cartel} shape="ring" series="lib-c4" size={6} />
                <ChartMarker c={c} at={F133.stackelberg} shape="square" series="lib-c3" size={6} />
                <Lbl c={c} at={F133.cournot} dx={9} dy={-9} series="lib-c4" bold size={11}>
                  {short ? 'Cournot' : 'Cournot (40, 40), P = 50'}
                </Lbl>
                <Lbl c={c} at={F133.cartel} dx={-9} dy={-9} anchor="end" series="lib-c4" bold size={11}>
                  {short ? 'cartel' : 'cartel (30, 30), P = 70'}
                </Lbl>
                <Lbl c={c} at={F133.stackelberg} dx={9} dy={-9} series="lib-c3" bold size={11}>
                  {short ? 'Stackelberg' : 'Stackelberg (60, 30), P = 40'}
                </Lbl>
                <Lbl c={c} at={[0, 120]} dx={6} dy={4} series="lib-c1" bold size={11}>
                  {short ? 'Alpha BR' : "Alpha's best response"}
                </Lbl>
                <Lbl c={c} at={[120, 0]} dx={-4} dy={-8} anchor="end" series="lib-c2" bold size={11}>
                  {short ? 'Beta BR' : "Beta's best response"}
                </Lbl>
                <Lbl c={c} at={[0, 60]} dx={5} dy={-6} series="lib-c3" bold size={11}>
                  60
                </Lbl>
                <Lbl c={c} at={[60, 0]} dx={5} dy={-6} series="lib-c3" bold size={11}>
                  60
                </Lbl>
                <Lbl c={c} at={[45, 75]} dx={14} dy={0} series="lib-c3" bold size={11}>
                  Q = 120
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </EqualWrap>
      <Key
        items={[
          { series: 'lib-c1', text: "Alpha's best response q_A = 60 − q_B/2 (intercepts 60 and 120)" },
          { series: 'lib-c2', text: "Beta's best response q_B = 60 − q_A/2 (intercepts 60 and 120)" },
          { series: 'lib-c4', text: 'Filled dot: Cournot (40, 40), P = 50; hollow dot: cartel (30, 30), P = 70' },
          { series: 'lib-c3', text: 'Square: Stackelberg, Alpha leads (60, 30), P = 40; dashed line Q = 60 (monopoly total); dotted line Q = 120 (competitive total)' },
        ]}
      />
      <Reading items={['The faint dotted diagonal is q_B = q_A; the grey arrows are the adjustment path from (60, 0).']} />
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

/** Draggable (pointer + arrow keys) handle on the vertical axis of a <ChartPlot> whose y axis runs 0 … max. */
function GuessHandle({ c, max, value, onChange, label }: { c: ChartCtx; max: number; value: number; onChange: (v: number) => void; label: string }) {
  const [focus, setFocus] = useState(false)
  const dragging = useRef(false)
  const x = c.sx(0)
  const y = c.sy(value)
  const fromPointer = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement
    if (!svg) return
    const r = svg.getBoundingClientRect()
    const y0 = c.sy(0)
    const y1 = c.sy(max)
    const v = ((e.clientY - r.top - y0) / (y1 - y0)) * max
    onChange(Math.round(Math.min(max, Math.max(0, v)) * 2) / 2)
  }
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const big = e.shiftKey ? 10 : 0.5
    const d = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? big : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -big : 0
    if (d === 0) return
    e.preventDefault()
    onChange(Math.min(max, Math.max(0, Math.round((value + d) * 2) / 2)))
  }
  return (
    <g
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={`${fmtN(value)} thousand seats`}
      onKeyDown={onKey}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        fromPointer(e)
      }}
      onPointerMove={(e) => dragging.current && fromPointer(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      style={{ cursor: 'ns-resize', touchAction: 'none', outline: 'none' }}
    >
      <circle cx={x} cy={y} r={16} fill="transparent" />
      {focus ? <circle cx={x} cy={y} r={11} fill="none" strokeWidth={2} style={{ stroke: 'var(--color-ink)' }} /> : null}
      <circle cx={x} cy={y} r={7} strokeWidth={2} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} />
    </g>
  )
}

const MAX_RUN = 10

function I131Fig() {
  const D = I131_DEFAULT
  const [s, setS] = useState({ ...D })
  const [path, setPath] = useState<Pt[] | null>(null)
  const [cartelOn, setCartelOn] = useState(false)
  const [stackOn, setStackOn] = useState(false)
  const [left, setLeft] = useState(0)
  const { a, cA, cB } = s
  const g = Math.min(s.g, a)
  const upd = (patch: Partial<typeof D>) => {
    setS((p) => {
      const n = { ...p, ...patch }
      return { ...n, g: Math.min(n.g, n.a) }
    })
    setPath(null)
    setLeft(0)
  }
  const eq = cournot(a, cA, cB)
  const gp = guessPanel(a, cA, g)
  const car = cartel(a, cA, cB)
  const st = stackelberg(a, cA, cB)
  const none = eq.kind === 'none'
  const tk = qTickList(a)

  const move = () =>
    setPath((p) => {
      if (!p) {
        const start: Pt = [bestResponse(a, cA, g), g]
        return [start, nextStep(a, cA, cB, start, 1)]
      }
      return [...p, nextStep(a, cA, cB, p[p.length - 1], p.length)]
    })
  useEffect(() => {
    if (left <= 0) return
    const t = setTimeout(() => {
      move()
      setLeft((l) => l - 1)
    }, 500)
    return () => clearTimeout(t)
  }, [left])

  const last = path ? path[path.length - 1] : null
  const k = path ? path.length - 1 : 0
  const dist = last && !none ? Math.hypot(last[0] - eq.qA, last[1] - eq.qB) : NaN
  const guideEnd = gp.r

  return (
    <Fig
      id="i13-1"
      number="13.4"
      kind="Interactive"
      title="Explore Cournot best responses: change costs and demand, guess your rival's output, and watch the equilibrium, the cartel and the Stackelberg outcomes move."
      note="Alpha's output is horizontal, Beta's vertical. Drag Beta's output to see Alpha's best response and its residual-demand construction on the right; change the costs to shift the reaction functions; press Step to watch alternating best responses converge to the crossing point. Demand slope is fixed at 1."
    >
      <ControlGrid>
        <StrictSliderField name="Demand intercept a" label="Demand intercept a" value={a} min={60} max={200} step={1} unit="$" onChange={(v) => upd({ a: v })} format={fmtN} />
        <StrictSliderField name="Alpha's marginal cost c_A" label="Alpha's marginal cost c_A" value={cA} min={0} max={100} step={0.5} unit="$ per seat" onChange={(v) => upd({ cA: v })} format={fmtN} />
        <StrictSliderField name="Beta's marginal cost c_B" label="Beta's marginal cost c_B" value={cB} min={0} max={100} step={0.5} unit="$ per seat" onChange={(v) => upd({ cB: v })} format={fmtN} />
        <StrictSliderField name="Beta's output guess g" label="Beta's output guess g" value={g} min={0} max={a} step={0.5} unit="thousand seats" onChange={(v) => upd({ g: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <OnOff label="Cartel overlay" value={cartelOn} onChange={setCartelOn} />
        <OnOff label="Stackelberg overlay" value={stackOn} onChange={setStackOn} />
      </div>
      <ButtonRow label="Adjustment">
        <ActionButton onClick={() => { setLeft(0); move() }} disabled={none}>
          Step
        </ActionButton>
        <ActionButton onClick={() => { if (!path) move(); setLeft(MAX_RUN - (path ? 0 : 1)) }} disabled={none}>
          Run
        </ActionButton>
        <ResetButton
          onClick={() => {
            setS({ ...D })
            setPath(null)
            setLeft(0)
            setCartelOn(false)
            setStackOn(false)
          }}
        />
      </ButtonRow>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Reaction functions (q_A horizontal, q_B vertical)">
            <EqualWrap maxWidth={equalMaxWidth(1, 1, 330, 76)}>
              <ChartPlot
                x={[0, a]}
                y={[0, a]}
                xTicks={(w) => thin(tk, w, 380)}
                yTicks={tk}
                xLabel="q_A (thousand seats)"
                yLabel="q_B"
                height={equalHeight(1, 1, 76, 60)}
                label={`Reaction functions with demand intercept ${fmtN(a)}, marginal costs ${fmtN(cA)} for Alpha and ${fmtN(cB)} for Beta. ${none ? 'No production: marginal cost is at or above the highest price any buyer will pay.' : `Cournot equilibrium (${fixed(eq.qA, 2)}, ${fixed(eq.qB, 2)}), fare ${fixed(eq.P, 2)}.`} Beta's output guess ${fmtN(g)} gives Alpha the best response ${fixed(gp.r, 2)}.`}
              >
                {(c: ChartCtx) => {
                  const short = narrow(c, 380)
                  return (
                    <g>
                      <ClipBox c={c}>
                        <Trace pts={[[0, 0], [a, a]]} c={c} series="muted" width={1} opacity={0.5} dotted />
                        {cartelOn && !car.none && car.equalCost ? <Trace pts={[[car.Qm, 0], [0, car.Qm]]} c={c} series="lib-c4" width={1.75} dashed /> : null}
                        {cA < a ? <Trace pts={[[(a - cA) / 2, 0], [0, a - cA]]} c={c} series="lib-c1" width={3} /> : null}
                        {cB < a ? <Trace pts={[[0, (a - cB) / 2], [a - cB, 0]]} c={c} series="lib-c2" width={3} /> : null}
                        {path ? <Trace pts={path} c={c} series="muted" width={1.25} /> : null}
                      </ClipBox>
                      {path ? path.slice(0, -1).map((p, i) => <Arr key={i} c={c} from={p} to={path[i + 1]} series="muted" width={1.25} />) : null}
                      {cA < a ? (
                        <g>
                          <Seg c={c} a={[0, g]} b={[guideEnd, g]} series="lib-c2" width={1.25} dashed />
                          <Seg c={c} a={[guideEnd, g]} b={[guideEnd, 0]} series="lib-c1" width={1.25} dashed />
                          <Lbl c={c} at={[guideEnd, 0]} dx={5} dy={-6} series="lib-c1" bold size={11}>
                            {short ? 'BR' : "Alpha's best response"}
                          </Lbl>
                        </g>
                      ) : null}
                      {!none ? (
                        <g>
                          <ChartMarker c={c} at={[eq.qA, eq.qB]} series="lib-c4" size={6} />
                          <Lbl c={c} at={[eq.qA, eq.qB]} dx={9} dy={-9} series="lib-c4" bold size={11}>
                            {short ? 'Cournot' : 'Cournot equilibrium'}
                          </Lbl>
                        </g>
                      ) : null}
                      {cartelOn && !car.none ? (
                        <g>
                          {(() => {
                            const at: Pt = car.equalCost ? [car.Qm / 2, car.Qm / 2] : cA < cB ? [car.Qm, 0] : [0, car.Qm]
                            return (
                              <g>
                                <ChartMarker c={c} at={at} shape="ring" series="lib-c4" size={6} />
                                <Lbl c={c} at={at} dx={9} dy={car.equalCost ? 16 : -10} series="lib-c4" bold size={11}>
                                  cartel
                                </Lbl>
                              </g>
                            )
                          })()}
                        </g>
                      ) : null}
                      {stackOn && st.shown ? (
                        <g>
                          <ChartMarker c={c} at={[st.qA, st.qB]} shape="square" series="lib-c3" size={6} />
                          <Lbl c={c} at={[st.qA, st.qB]} dx={9} dy={14} series="lib-c3" bold size={11}>
                            {short ? 'Stack.' : 'Stackelberg'}
                          </Lbl>
                        </g>
                      ) : null}
                      <GuessHandle c={c} max={a} value={g} onChange={(v) => upd({ g: v })} label="Beta's output (guess), arrow keys move it" />
                    </g>
                  )
                }}
              </ChartPlot>
            </EqualWrap>
          </Panel>
          <Panel title="Alpha's residual demand at Beta's guess">
            <EqualWrap maxWidth={equalMaxWidth(1, 1, 330, 76)}>
              <ChartPlot
                x={[0, a]}
                y={[0, a]}
                xTicks={(w) => thin(tk, w, 380)}
                yTicks={tk}
                xLabel="q_A (thousand seats)"
                yLabel="Fare P ($)"
                height={equalHeight(1, 1, 76, 60)}
                label={`Alpha's residual demand P = ${fmtN(a - g)} − q_A, residual marginal revenue ${fmtN(a - g)} − 2 q_A and marginal cost ${fmtN(cA)}. The chosen point is (${fixed(gp.r, 2)}, ${fixed(gp.P, 2)}).`}
              >
                {(c: ChartCtx) => {
                  const short = narrow(c, 380)
                  return (
                    <g>
                      <ClipBox c={c}>
                        <Trace pts={[[0, a], [a, 0]]} c={c} series="lib-c1" width={1.25} />
                        {a - g > 0 ? <Trace pts={[[0, a - g], [a - g, 0]]} c={c} series="lib-c1" width={3} /> : null}
                        {a - g > 0 ? <Trace pts={[[0, a - g], [(a - g) / 2, 0]]} c={c} series="lib-c3" width={2.25} /> : null}
                        <HRule c={c} y={cA} series="lib-c2" dashed={false} width={2.5} />
                      </ClipBox>
                      {a - g > 0 ? (
                        <g>
                          <Seg c={c} a={[gp.r, 0]} b={[gp.r, gp.P]} series="muted" width={1.25} dashed />
                          <Seg c={c} a={[0, gp.P]} b={[gp.r, gp.P]} series="muted" width={1.25} dashed />
                          <ChartMarker c={c} at={[gp.r, gp.P]} series="lib-c4" size={6} />
                          <Lbl c={c} at={[gp.r, gp.P]} dx={9} dy={-9} series="lib-c4" bold size={11}>
                            {short ? 'choice' : `(${fixed(gp.r, 1)}, ${fixed(gp.P, 1)})`}
                          </Lbl>
                        </g>
                      ) : null}
                      <Lbl c={c} at={[a, cA]} dx={-4} dy={-6} anchor="end" series="lib-c2" bold size={11}>
                        MC_A
                      </Lbl>
                      <Lbl c={c} at={[a, 0]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                        D
                      </Lbl>
                    </g>
                  )
                }}
              </ChartPlot>
            </EqualWrap>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: "Alpha's reaction function; right panel: market demand (thin) and residual demand (thick)" },
          { series: 'lib-c2', text: "Beta's reaction function and Beta's output guess (draggable handle on the vertical axis); right panel: MC_A" },
          { series: 'lib-c3', text: 'Residual marginal revenue; Stackelberg point (square)' },
          { series: 'lib-c4', text: 'Cournot equilibrium (filled), cartel (hollow), Alpha’s chosen point' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Alpha's best response to g: r" value={fixed(gp.r, 2)} />
        <Stat label="Fare P = a − r − g" value={fixed(gp.P, 2)} />
        <Stat label="Alpha's profit (P − c_A) r" value={fixed(gp.profit, 2)} />
        <Stat label="Cournot q_A" value={none ? '—' : fixed(eq.qA, 2)} emphasis />
        <Stat label="Cournot q_B" value={none ? '—' : fixed(eq.qB, 2)} emphasis />
        <Stat label="Cournot fare P" value={none ? '—' : fixed(eq.P, 2)} />
        <Stat label="Profit_A" value={none ? '—' : fixed(eq.piA, 2)} />
        <Stat label="Profit_B" value={none ? '—' : fixed(eq.piB, 2)} />
        <Stat label="Total output Q" value={none ? '—' : fixed(eq.Q, 2)} sub={none ? undefined : `${fixed(eq.share * 100, 1)}% of competitive output ${fixed(eq.qComp, 2)}`} />
      </StatGrid>
      {cartelOn ? (
        <StatGrid cols={3}>
          <Stat label="Cartel Q_m" value={car.none ? '—' : fixed(car.Qm, 2)} />
          <Stat label="Cartel P_m" value={car.none ? '—' : fixed(car.Pm, 2)} />
          <Stat label="Joint profit" value={car.none ? '—' : fixed(car.joint, 2)} sub={!car.none && car.equalCost ? `${fixed(car.each, 2)} each if split equally` : undefined} />
        </StatGrid>
      ) : null}
      {stackOn && st.shown ? (
        <StatGrid cols={3}>
          <Stat label="Stackelberg q_A (Alpha leads)" value={fixed(st.qA, 2)} />
          <Stat label="Stackelberg q_B" value={fixed(st.qB, 2)} />
          <Stat label="Stackelberg fare P" value={fixed(st.P, 2)} />
          <Stat label="Profit_A" value={fixed(st.piA, 2)} />
          <Stat label="Profit_B" value={fixed(st.piB, 2)} />
        </StatGrid>
      ) : null}
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {path && last ? (
          <p>
            Step {k}: ({fixed(last[0], 3)}, {fixed(last[1], 3)}){none ? '' : `, distance to equilibrium ${fixed(dist, 3)}`}
          </p>
        ) : null}
        {none ? <p>No production: marginal cost is at or above the highest price any buyer will pay.</p> : null}
        {!none && cA < a && gp.zero ? <p>Beta's output already pushes the fare to Alpha's marginal cost or below: Alpha's best response is to produce nothing.</p> : null}
        {eq.kind === 'cornerBeta' ? <p>Beta's cost is at or above Alpha's monopoly price ({fixed((a + cA) / 2, 2)}): Beta produces nothing and Alpha is a monopolist.</p> : null}
        {eq.kind === 'cornerAlpha' ? <p>Alpha's cost is at or above Beta's monopoly price ({fixed((a + cB) / 2, 2)}): Alpha produces nothing and Beta is a monopolist.</p> : null}
        {cartelOn && !car.none && !car.equalCost ? <p>Costs differ: joint profit is maximized with all output from the lower-cost firm.</p> : null}
        {cartelOn && car.none ? <p>No cartel output: marginal cost is at or above the highest price any buyer will pay.</p> : null}
        {stackOn && !st.shown ? <p>Stackelberg overlay is shown only when both firms produce.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

function F134Fig() {
  const rows: [string, { Q: number; P: number; CS: number; profit: number; DWL: number }][] = [
    ['Monopoly', F134.monopoly],
    ['Cournot duopoly', F134.cournot],
    ['Competition', F134.competition],
  ]
  return (
    <Fig
      id="f13-4"
      number="13.5"
      title="As the market moves from monopoly to Cournot duopoly to competition, output rises, the fare falls and the deadweight-loss triangle shrinks."
      note="Each market structure is a point on the same demand curve. The shaded triangles are the surplus lost on seats that are worth more than their $10 cost but are not sold: 1800 under monopoly, 800 under Cournot duopoly, none under competition. Halving the output shortfall cuts the loss to a quarter."
    >
      <ChartPlot
        x={[0, 130]}
        y={[0, 130]}
        xTicks={(w) => thin(t130, w, 460)}
        yTicks={t130}
        xLabel="Quantity Q (thousand seats)"
        yLabel="Fare P ($)"
        height={tall}
        label="Demand P = 130 − Q and marginal cost 10. Outcome points on demand: monopoly (60, 70), Cournot duopoly (80, 50), Stackelberg or three-firm Cournot (90, 40), competition (120, 10). The monopoly deadweight-loss triangle (60, 70), (60, 10), (120, 10) has area 1800; the Cournot triangle (80, 50), (80, 10), (120, 10) has area 800; the outline of the monopoly consumer-surplus triangle has area 1800."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[60, 70], [60, 10], [120, 10]]} c={c} series="lib-c3" opacity={0.25} />
              <Area pts={[[80, 50], [80, 10], [120, 10]]} c={c} series="lib-c3" opacity={0.55} />
              <Trace pts={[[0, 130], [0, 70], [60, 70], [0, 130]]} c={c} series="muted" width={1.25} dashed />
              <ClipBox c={c}>
                <Trace pts={[[0, 130], [130, 0]]} c={c} series="lib-c1" width={2.75} />
                <HRule c={c} y={10} series="lib-c2" dashed={false} width={2.5} />
              </ClipBox>
              {[[60, 70], [80, 50], [90, 40], [120, 10]].map(([x, y]) => (
                <Seg key={x} c={c} a={[x, 0]} b={[x, y]} series="muted" width={1.1} dashed />
              ))}
              <ChartMarker c={c} at={[60, 70]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[80, 50]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[120, 10]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[90, 40]} shape="ring" series="lib-c4" size={4} />
              <Lbl c={c} at={[60, 70]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                {short ? 'M' : 'monopoly (60, 70)'}
              </Lbl>
              <Lbl c={c} at={[80, 50]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                {short ? 'C' : 'Cournot (80, 50)'}
              </Lbl>
              <Lbl c={c} at={[90, 40]} dx={9} dy={-6} series="lib-c4" bold size={11}>
                {short ? 'S' : '(90, 40)'}
              </Lbl>
              <Lbl c={c} at={[120, 10]} dx={-6} dy={-10} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'K' : 'competition (120, 10)'}
              </Lbl>
              <Lbl c={c} at={[72, 30]} dy={4} anchor="middle" series="lib-c3" bold size={11}>
                1800
              </Lbl>
              <Lbl c={c} at={[93, 20]} dy={4} anchor="middle" series="lib-c3" bold size={11}>
                800
              </Lbl>
              <Lbl c={c} at={[20, 90]} dy={4} anchor="middle" series="muted" bold size={11}>
                CS 1800
              </Lbl>
              <Lbl c={c} at={[15, 118]} dx={4} dy={-2} series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[0, 10]} dx={6} dy={-6} series="lib-c2" bold size={11}>
                MC = 10
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand P = 130 − Q' },
          { series: 'lib-c2', text: 'Marginal cost 10' },
          { series: 'lib-c3', text: 'Light triangle: monopoly deadweight loss = 1800; darker triangle: Cournot deadweight loss = 800' },
          { series: 'lib-c4', text: 'M monopoly (60, 70); C Cournot (80, 50); K competition (120, 10); hollow S (90, 40): Stackelberg or three firms, DWL 450' },
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm text-ink-muted">
          <caption className="sr-only">Outcomes by market structure</caption>
          <thead>
            <tr>
              <th className="pr-3 font-medium text-ink" />
              {['Q', 'P', 'CS', 'Profit', 'DWL'].map((h) => (
                <th key={h} className="pr-3 font-medium text-ink">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, r]) => (
              <tr key={name}>
                <th className="pr-3 font-medium text-ink">{name}</th>
                <td className="pr-3">{r.Q}</td>
                <td className="pr-3">{r.P}</td>
                <td className="pr-3">{r.CS}</td>
                <td className="pr-3">{r.profit}</td>
                <td className="pr-3">{r.DWL}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-1 text-sm text-ink-muted">Maximum total surplus: {F134.maxSurplus}.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

const N_ALL = Array.from({ length: 50 }, (_, i) => i + 1)
const N_TICKS = [1, 10, 20, 30, 40, 50]
const I132_DEFAULT = { n: 2, a: 130, c: 10, bertrand: false }

function I132Fig() {
  const D = I132_DEFAULT
  const [s, setS] = useState({ ...D })
  const { n, a, c } = s
  const m = nFirms(n, a, c)
  const nt = m.noTrade
  const topMax = a
  const botMax = nt ? 1 : m.maxSurplus
  const topTicks = niceTicks0(topMax, 6)
  const botTicks = niceTicks0(botMax, 5)
  const lerner = (v: number) => (nt ? '—' : fixed(v, 4))
  return (
    <Fig
      id="i13-2"
      number="13.6"
      kind="Interactive"
      title="Add firms to a Cournot market and watch the fare fall towards marginal cost and the deadweight loss vanish."
      note="The top panel shows the Cournot equilibrium fare for 1 to 50 identical firms, between the monopoly price and marginal cost; the bottom panel shows the deadweight loss and industry profit. Demand slope is fixed at 1; the Bertrand overlay shows that price competition with identical products jumps to marginal cost at n = 2."
    >
      <ControlGrid>
        <StrictSliderField name="Number of firms n" label="Number of firms n" value={n} min={1} max={50} step={1} unit="firms" onChange={(v) => setS({ ...s, n: Math.round(v) })} format={fmtN} />
        <StrictSliderField name="Demand intercept a" label="Demand intercept a" value={a} min={60} max={200} step={1} unit="$" onChange={(v) => setS({ ...s, a: v })} format={fmtN} />
        <StrictSliderField name="Marginal cost c" label="Marginal cost c" value={c} min={0} max={100} step={0.5} unit="$ per seat" onChange={(v) => setS({ ...s, c: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <OnOff label="Bertrand overlay" value={s.bertrand} onChange={(v) => setS({ ...s, bertrand: v })} />
        <ResetButton onClick={() => setS({ ...D })} />
      </div>
      {nt ? (
        <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-ink">
          No trade: marginal cost is at or above the highest price any buyer will pay.
        </p>
      ) : null}
      <div className="mt-5 space-y-6">
        <Panel title="Fare P against the number of firms n">
          <ChartPlot
            x={[0, 51]}
            y={[0, topMax]}
            xTicks={N_TICKS}
            yTicks={topTicks}
            xLabel="Number of firms n"
            yLabel="Fare P ($)"
            height={tall}
            label={nt ? 'Fare against the number of firms: no trade because marginal cost is at or above the highest price.' : `Cournot fare for n = 1 to 50 falls from the monopoly price ${fixed(m.monopolyPrice, 2)} towards marginal cost ${fmtN(c)}. At n = ${n} the fare is ${fixed(m.P, 2)}.${s.bertrand ? ` Bertrand price ${fixed(m.bertrand, 2)}.` : ''}`}
          >
            {(cx: ChartCtx) => (
              <g>
                {!nt ? (
                  <g>
                    <HRule c={cx} y={c} series="lib-c2" dashed={false} width={2} />
                    <HRule c={cx} y={m.monopolyPrice} series="lib-c3" width={1.75} />
                    <Trace pts={N_ALL.map((k): Pt => [k, cournotPrice(k, a, c)])} c={cx} series="lib-c1" width={1.25} />
                    {N_ALL.map((k) => (
                      <ChartMarker key={k} c={cx} at={[k, cournotPrice(k, a, c)]} series="lib-c1" size={2.5} />
                    ))}
                    {s.bertrand
                      ? N_ALL.map((k) => <ChartMarker key={`b${k}`} c={cx} at={[k, k === 1 ? (a + c) / 2 : c]} shape="diamond" series="lib-c3" size={3.5} />)
                      : null}
                    <VRule c={cx} x={n} series="lib-c4" width={1.5} />
                    <ChartMarker c={cx} at={[n, m.P]} series="lib-c4" size={6} />
                    <Lbl c={cx} at={[51, c]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                      marginal cost
                    </Lbl>
                    <Lbl c={cx} at={[51, m.monopolyPrice]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                      monopoly price
                    </Lbl>
                  </g>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Deadweight loss and industry profit against n">
          <ChartPlot
            x={[0, 51]}
            y={[0, botMax]}
            xTicks={N_TICKS}
            yTicks={botTicks}
            xLabel="Number of firms n"
            yLabel="Surplus / profit ($)"
            height={tall}
            label={nt ? 'Deadweight loss and industry profit against the number of firms: no trade.' : `Deadweight loss falls from ${fixed(nFirms(1, a, c).DWL, 2)} at n = 1; industry profit falls from ${fixed(nFirms(1, a, c).profitIndustry, 2)}. At n = ${n}: deadweight loss ${fixed(m.DWL, 2)}, industry profit ${fixed(m.profitIndustry, 2)}.`}
          >
            {(cx: ChartCtx) => (
              <g>
                {!nt ? (
                  <g>
                    {N_ALL.map((k) => (
                      <g key={k}>
                        <ChartMarker c={cx} at={[k, nFirms(k, a, c).DWL]} series="lib-c3" size={2.5} />
                        <ChartMarker c={cx} at={[k, nFirms(k, a, c).profitIndustry]} shape="square" series="lib-c4" size={2.5} />
                      </g>
                    ))}
                    <VRule c={cx} x={n} series="lib-c4" width={1.5} />
                    <ChartMarker c={cx} at={[n, m.DWL]} series="lib-c3" size={6} />
                    <ChartMarker c={cx} at={[n, m.profitIndustry]} shape="square" series="lib-c4" size={6} />
                  </g>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Cournot fare (markers joined by a thin line)' },
          { series: 'lib-c2', text: 'Marginal cost c' },
          { series: 'lib-c3', text: 'Dashed-style reference: monopoly price (a + c)/2; Bertrand price (diamonds, when on); bottom panel: deadweight loss (circles)' },
          { series: 'lib-c4', text: 'Current n (vertical line); bottom panel: industry profit (squares)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label={n === 1 ? 'Output q (monopoly)' : 'Output per firm q'} value={nt ? '—' : fixed(m.q, 2)} />
        <Stat label="Total output Q" value={nt ? '—' : fixed(m.Q, 2)} />
        <Stat label={n === 1 ? 'Price P (monopoly)' : 'Price P'} value={nt ? '—' : fixed(m.P, 2)} emphasis />
        <Stat label="Profit per firm" value={nt ? '—' : fixed(m.profitFirm, 2)} />
        <Stat label="Industry profit" value={nt ? '—' : fixed(m.profitIndustry, 2)} />
        <Stat label="Consumer surplus" value={nt ? '—' : fixed(m.CS, 2)} />
        <Stat label="Deadweight loss" value={nt ? '—' : fixed(m.DWL, 2)} sub={nt ? undefined : `${fixed(m.dwlPct, 2)}% of maximum surplus ${fixed(m.maxSurplus, 2)}`} />
        <Stat label="Lerner index (P − c)/P" value={lerner(m.lerner)} />
        <Stat label="Market elasticity ε = −P/Q" value={lerner(m.eps)} />
        <Stat label="−1/(n ε)" value={nt ? '—' : `${fixed(m.check, 4)}${fixed(m.check, 4) === fixed(m.lerner, 4) ? ' ✓' : ''}`} />
        {s.bertrand ? <Stat label="Bertrand price" value={nt ? '—' : fixed(m.bertrand, 2)} /> : null}
      </StatGrid>
      {!nt && Math.abs(m.eps) < 1 ? (
        <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-muted">
          Inelastic market demand is possible here because each firm faces about n times the market elasticity.
        </p>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f13-5 ───────────────────────── */

const t100 = ticks(0, 100, 10)

function F135Fig() {
  return (
    <Fig
      id="f13-5"
      number="13.7"
      title="In Bertrand price competition each firm's best response is to undercut its rival down to marginal cost, so the only equilibrium is both firms charging $10."
      note="Beta's price is horizontal and Alpha's best reply vertical (Beta's best reply is the mirror image). Above the monopoly price a firm just charges $70; between $10 and $70 it undercuts its rival by as little as possible (drawn schematically just below the diagonal, since with continuous prices no exact best reply exists); at or below $10 it cannot sell profitably. The curves meet only at (10, 10)."
    >
      <EqualWrap maxWidth={equalMaxWidth(100, 100, 330, 76)}>
        <ChartPlot
          x={[0, 100]}
          y={[0, 100]}
          xTicks={(w) => thin(t100, w, 360)}
          yTicks={t100}
          xLabel="Beta's price p_B ($)"
          yLabel="Alpha's price p_A ($)"
          height={equalHeight(100, 100, 76, 60)}
          label="Alpha's best response (schematic): p_A = 10 for p_B up to 10, just below p_B between 10 and 70, and 70 above. Beta's best response is the mirror image in the diagonal p_A = p_B. The curves meet only at the Nash equilibrium (10, 10), where both prices equal marginal cost 10. Dashed reference lines mark marginal cost 10 and the monopoly price 70 on both axes."
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 380)
            return (
              <g>
                <ClipBox c={c}>
                  <Trace pts={[[0, 0], [100, 100]]} c={c} series="lib-c3" width={1.5} dashed />
                  <HRule c={c} y={10} series="muted" width={1} />
                  <HRule c={c} y={70} series="muted" width={1} />
                  <VRule c={c} x={10} series="muted" width={1} />
                  <VRule c={c} x={70} series="muted" width={1} />
                  <Trace pts={F135.alpha} c={c} series="lib-c1" width={3} />
                  <Trace pts={F135.alphaTop} c={c} series="lib-c1" width={3} />
                  <Trace pts={F135.beta} c={c} series="lib-c2" width={3} />
                  <Trace pts={F135.betaTop} c={c} series="lib-c2" width={3} />
                </ClipBox>
                <ChartMarker c={c} at={[70, 68.5]} shape="ring" series="lib-c1" size={4} />
                <ChartMarker c={c} at={[68.5, 70]} shape="ring" series="lib-c2" size={4} />
                <ChartMarker c={c} at={[10, 10]} series="lib-c4" size={6.5} />
                <Lbl c={c} at={[10, 10]} dx={10} dy={20} series="lib-c4" bold size={11}>
                  {short ? 'Nash (10, 10)' : 'Nash equilibrium: p_A = p_B = MC = 10'}
                </Lbl>
                <Lbl c={c} at={[100, 70]} dx={-4} dy={-6} anchor="end" series="muted" bold size={11}>
                  {short ? '70' : 'monopoly price 70'}
                </Lbl>
                <Lbl c={c} at={[100, 10]} dx={-4} dy={-6} anchor="end" series="muted" bold size={11}>
                  {short ? '10' : 'MC = 10'}
                </Lbl>
                <Lbl c={c} at={[88, 88]} dx={-6} dy={-4} anchor="end" series="lib-c3" bold size={11}>
                  p_A = p_B
                </Lbl>
                <Lbl c={c} at={[30, 30]} dx={-8} dy={-24} anchor="end" series="lib-c1" bold size={11}>
                  {short ? 'undercut' : 'undercut by as little as possible'}
                </Lbl>
                <Lbl c={c} at={[100, 70]} dx={-4} dy={16} anchor="end" series="lib-c1" bold size={11}>
                  A
                </Lbl>
                <Lbl c={c} at={[70, 100]} dx={6} dy={14} series="lib-c2" bold size={11}>
                  B
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </EqualWrap>
      <Key
        items={[
          { series: 'lib-c1', text: "Alpha's best response p_A(p_B) (schematic offset below the diagonal; open dot marks the jump at 70)" },
          { series: 'lib-c2', text: "Beta's best response (mirror image)" },
          { series: 'lib-c3', text: 'Dashed diagonal p_A = p_B' },
          { series: 'lib-c4', text: 'Nash equilibrium (10, 10): both firms charge marginal cost' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-4':
      return <F134Fig />
    case 'i13-2':
      return <I132Fig />
    case 'f13-5':
      return <F135Fig />
    default:
      return null
  }
}
