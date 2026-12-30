import { useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField, WidthBox } from '@/components/library/viz-kit'
import { Area, Arr, ChartMarker, ClipBox, DArr, Fig, Key, Lbl, Panel, PanelGrid, Reading, Trace, VRule, num, thin, ticks } from './shared'
import { BOARDS_MAX, F11, FRONTIER_PTS, REV_CLASS_TEXT, REV_REF, REV_REF_R, REV_TOP, WRONG_PTS, boatyard, classifyRevenue, revenue, type PlantOrder } from './math-ch01'

/* ───────────────────────── f1-1 ───────────────────────── */

function F11Fig() {
  const [A, B, C] = [F11.A, F11.B, F11.C]
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="A price rise moves you along a demand line, while an income rise shifts the whole line."
      note="Price is on the vertical axis, quantity on the horizontal. The observed change A to B is the sum of a movement along L1 (A to C) and a shift of the line to L2 (C to B). The model is an invented illustration, not data."
    >
      <ChartPlot
        x={[60, 130]}
        y={[1.5, 3.5]}
        xTicks={(w) => thin(ticks(60, 130, 10), w, 340)}
        yTicks={ticks(1.5, 3.5, 0.5)}
        yFormat={(v) => v.toFixed(2)}
        xLabel="Quantity Q (thousands of gallons per week)"
        yLabel="Price P ($ per gallon)"
        label="Two parallel demand lines. L1 for income Y = 100 runs from quantity 75 at price 3.50 to quantity 95 at price 1.50. L2 for income 120 runs from 85 at 3.50 to 105 at 1.50. Point A (88.8, 2.12) is on L1, point C (81.2, 2.88) is on L1 and point B (91.2, 2.88) is on L2. A to C is the price effect, minus 7.6; C to B is the income effect, plus 10; A to B, what the data show, is plus 2.4."
        height={(w) => Math.round(Math.min(380, Math.max(260, w * 0.62)))}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={[[75, 3.5], [95, 1.5]]} c={c} series="lib-c1" width={2.5} />
              <Trace pts={[[85, 3.5], [105, 1.5]]} c={c} series="lib-c2" width={2.5} />
            </ClipBox>
            <Arr c={c} from={A} to={B} series="muted" dashed width={1.75} />
            <Arr c={c} from={A} to={C} series="lib-ink" width={2} />
            <Arr c={c} from={C} to={B} series="lib-ink" width={2} />
            {[A, B, C].map((p, i) => (
              <ChartMarker key={i} c={c} at={p} series={i === 1 ? 'lib-c2' : 'lib-c1'} size={4.5} />
            ))}
            <Lbl c={c} at={A} dx={8} dy={16} bold>
              A
            </Lbl>
            <Lbl c={c} at={B} dx={8} dy={-6} bold>
              B
            </Lbl>
            <Lbl c={c} at={C} dx={-8} dy={-6} anchor="end" bold>
              C
            </Lbl>
            <Lbl c={c} at={[85, 2.5]} dx={8} size={11}>
              data +2.4
            </Lbl>
            <Lbl c={c} at={[85, 2.5]} dx={-8} dy={-18} anchor="end" size={11}>
              price −7.6
            </Lbl>
            <Lbl c={c} at={[86.2, 2.88]} dy={-8} anchor="middle" size={11}>
              income +10
            </Lbl>
            <Lbl c={c} at={[76, 3.4]} dx={6} anchor="start" series="lib-c1" bold size={11}>
              L1
            </Lbl>
            <Lbl c={c} at={[86, 3.4]} dx={6} anchor="start" series="lib-c2" bold size={11}>
              L2
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Y = 100' },
          { series: 'lib-c2', text: 'Y = 120' },
        ]}
      />
      <Reading
        items={[
          'Dashed grey arrow A to B: what the data show — Q rises by 2.4.',
          'Solid arrow A to C along L1: price effect alone, −7.6.',
          'Solid horizontal arrow C to B: income effect, +10.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const revAxes = {
  x: [0, 40] as [number, number],
  y: [0, 700] as [number, number],
  xTicks: (w: number) => thin(ticks(0, 40, 10), w, 200),
  yTicks: ticks(0, 700, 100),
}

function RevPanel({ kind }: { kind: 'move' | 'shift' | 'rot' }) {
  const label =
    kind === 'move'
      ? 'Revenue R against passengers n. The grey line R = 150 + 8n has points (10, 230) and (20, 310); an arrow runs along it from (20, 310) to (30, 390): a movement along the line.'
      : kind === 'shift'
        ? 'Revenue R against passengers n. The grey line R = 150 + 8n and a second line R = 250 + 8n, parallel, 100 higher at every n; the gap of 100 is marked at n = 10 and n = 30.'
        : 'Revenue R against passengers n. The grey line R = 150 + 8n and a steeper line R = 150 + 12n that meets it at the fixed point (0, 150); the vertical gaps are 0 at n = 0, 80 at n = 20 and 160 at n = 40.'
  return (
    <ChartPlot {...revAxes} xLabel="Passengers n" yLabel="Revenue R ($)" label={label} height={(w) => Math.round(Math.min(340, Math.max(240, w * 0.8)))}>
      {(c: ChartCtx) => (
        <g>
          <Trace pts={[[0, 150], [40, 470]]} c={c} series="muted" width={2.25} />
          {kind === 'shift' ? <Trace pts={[[0, 250], [40, 570]]} c={c} series="lib-c1" width={2.5} /> : null}
          {kind === 'rot' ? <Trace pts={[[0, 150], [40, 630]]} c={c} series="lib-c1" width={2.5} /> : null}
          {kind === 'move' ? <Arr c={c} from={[20, 310]} to={[30, 390]} series="lib-c1" width={2.5} /> : null}
          {kind === 'shift'
            ? [10, 30].map((n) => (
                <g key={n}>
                  <DArr c={c} a={[n, 150 + 8 * n]} b={[n, 250 + 8 * n]} series="lib-c3" />
                  <Lbl c={c} at={[n, 200 + 8 * n]} dx={8} series="lib-c3" bold size={11}>
                    100
                  </Lbl>
                </g>
              ))
            : null}
          {kind === 'rot'
            ? [20, 40].map((n) => (
                <g key={n}>
                  <DArr c={c} a={[n, 150 + 8 * n]} b={[n, 150 + 12 * n]} series="lib-c3" />
                  <Lbl c={c} at={[n, 150 + 10 * n]} dx={n === 40 ? -8 : 8} anchor={n === 40 ? 'end' : 'start'} series="lib-c3" bold size={11}>
                    {n === 20 ? '80' : '160'}
                  </Lbl>
                </g>
              ))
            : null}
          {kind === 'rot' ? (
            <g>
              <ChartMarker c={c} at={[0, 150]} series="lib-c3" size={4.5} shape="diamond" />
              <Lbl c={c} at={[0, 150]} dx={8} dy={18} series="lib-c3" bold size={11}>
                gap 0
              </Lbl>
            </g>
          ) : null}
          <ChartMarker c={c} at={[10, 230]} series="muted" size={4} />
          <ChartMarker c={c} at={[20, 310]} series="muted" size={4} />
          <Lbl c={c} at={[10, 230]} dx={-6} dy={-8} anchor="end" size={11}>
            B
          </Lbl>
          <Lbl c={c} at={[20, 310]} dx={-6} dy={-8} anchor="end" size={11}>
            C
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F12Fig() {
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="The same revenue line after a movement, a shift and a rotation."
      note="Revenue R depends on passengers n. Panel (a) changes n only. Panel (b) changes the fixed grant: parallel lines. Panel (c) changes the price: the slope changes while the point (0, 150) stays fixed."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) Movement along the line" footer="Arrow from (20, 310) to (30, 390) on the same line.">
          <RevPanel kind="move" />
        </Panel>
        <Panel title="(b) Shift (grant 150 to 250)" footer="New line R = 250 + 8n; gap 100 at n = 10 and n = 30.">
          <RevPanel kind="shift" />
        </Panel>
        <Panel title="(c) Rotation (price 8 to 12)" footer="New line R = 150 + 12n; gaps 0, 80 and 160 at n = 0, 20, 40.">
          <RevPanel kind="rot" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-ink', text: 'Base line R = 150 + 8n (grey), points B (10, 230) and C (20, 310)' },
          { series: 'lib-c1', text: 'New line / movement' },
          { series: 'lib-c3', text: 'Vertical gap' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const I11_DEFAULT = { F: 150, p: 8, n: 20 }

function I11Fig() {
  const [F, setF] = useState(I11_DEFAULT.F)
  const [p, setP] = useState(I11_DEFAULT.p)
  const [n, setN] = useState(I11_DEFAULT.n)
  const R = revenue(F, p, n)
  const cls = classifyRevenue(F, p, n)
  const off = R > REV_TOP
  const change = R - REV_REF_R
  return (
    <Fig
      id="i1-1"
      number="1.3"
      kind="Interactive"
      title="Change a revenue line and see whether you moved along it, shifted it, or rotated it."
      note="The grey line is the original revenue relationship. Changing the grant slides the line up or down in parallel; changing the price swings it about the point on the vertical axis; changing passengers moves the point along whichever line is drawn."
    >
      <ControlGrid>
        <StrictSliderField name="Grant F" label="Grant F ($)" value={F} min={0} max={400} step={10} unit="$" onChange={setF} format={(v) => `$${v}`} />
        <StrictSliderField name="Price p" label="Price p ($ per passenger)" value={p} min={0} max={20} step={1} unit="$" onChange={setP} format={(v) => `$${v}`} />
        <StrictSliderField name="Passengers n" label="Passengers n" value={n} min={0} max={50} step={1} unit="passengers" onChange={setN} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setF(I11_DEFAULT.F)
            setP(I11_DEFAULT.p)
            setN(I11_DEFAULT.n)
          }}
        />
      </div>
      <div className="mt-6">
        <ChartPlot
          x={[0, 50]}
          y={[0, REV_TOP]}
          xTicks={(w) => thin(ticks(0, 50, 10), w, 300)}
          yTicks={ticks(0, 900, 100)}
          xLabel="Passengers n"
          yLabel="Revenue R ($)"
          label={`Revenue R against passengers n from 0 to 50. Grey reference line R = 150 + 8n and the current line R = ${F} + ${p}n. The current point is at n = ${n}, R = $${R}${off ? ', above the top of the chart' : ''}. ${REV_CLASS_TEXT[cls]}.`}
          height={(w) => Math.round(Math.min(380, Math.max(260, w * 0.62)))}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[0, REV_REF.F], [50, REV_REF.F + REV_REF.p * 50]]} c={c} series="muted" width={2.25} />
                <Trace pts={[[0, F], [50, F + p * 50]]} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <VRule c={c} x={n} y0={0} y1={Math.min(R, REV_TOP)} series="muted" dotted />
              {off ? (
                <g>
                  <ChartMarker c={c} at={[n, REV_TOP]} series="lib-c1" size={5} shape="diamond" />
                  <Lbl c={c} at={[n, REV_TOP]} dx={n > 35 ? -8 : 8} dy={16} anchor={n > 35 ? 'end' : 'start'} size={11} bold>
                    off the chart
                  </Lbl>
                </g>
              ) : (
                <ChartMarker c={c} at={[n, R]} series="lib-c1" size={5.5} />
              )}
              <Lbl c={c} at={[50, REV_REF.F + REV_REF.p * 50]} dx={-6} dy={-8} anchor="end" size={11}>
                reference
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-ink', text: 'Reference R = 150 + 8n' },
          { series: 'lib-c1', text: `Current R = ${F} + ${p}n` },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Revenue" value={off ? `R = $${num(R, 0)} (off the chart)` : `R = $${num(R, 0)}`} emphasis />
        <Stat label="Slope" value={`slope = ${p}`} sub="dollars per passenger" />
        <Stat label="Vertical intercept" value={`${F}`} sub="dollars (the grant F)" />
        <Stat label="Change from reference point" value={`${change >= 0 ? '+' : '−'}${num(Math.abs(change), 0)}`} sub="R − 310 at n = 20 on the reference line" />
        <Stat label="Status" value={REV_CLASS_TEXT[cls]} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {p === 0 ? <p>slope = 0: revenue does not depend on passengers</p> : null}
        {F === 0 ? <p>line passes through the origin</p> : null}
        {off ? <p>off the chart: R is above {REV_TOP}, so the point is shown at the top edge and not moved onto the line.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-3 / i1-2 shared chart ───────────────────────── */

const ppfAxes = {
  x: [0, 220] as [number, number],
  y: [0, 260] as [number, number],
  xTicks: (w: number) => thin(ticks(0, 220, 20), w, 460),
  yTicks: ticks(0, 260, 20),
}

const ppfHeight = (w: number) => Math.round(Math.min(400, Math.max(280, w * 0.7)))

function F13Fig() {
  const frontierArea = [...FRONTIER_PTS, [210, 0] as [number, number], [0, 0] as [number, number]]
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="The boatyard's production possibilities frontier is bowed out, and wasteful allocations fall inside it."
      note="Each segment is one plant, switched to boards in order of lowest opportunity cost. The absolute slope of the frontier is the opportunity cost of one more board in kayaks. The dashed path uses the same plants in the wrong order."
    >
      <ChartPlot
        {...ppfAxes}
        xLabel="Boards (units per month)"
        yLabel="Kayaks (units per month)"
        label="Boatyard frontier. The efficient frontier runs through (0, 240), (60, 210), (150, 120) and (210, 0), bowed outwards with slopes minus 0.5, minus 1 and minus 2. The wrong-order path runs through (0, 240), (60, 120), (150, 30) and (210, 0). At 100 boards: E (100, 170) is on the frontier, F (100, 200) is not attainable, G (100, 100) is inside it with idle resources, and W (100, 80) is on the wrong-order path, 90 kayaks below E."
        height={ppfHeight}
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={frontierArea} c={c} series="lib-c1" opacity={0.1} />
            <Trace pts={FRONTIER_PTS} c={c} series="lib-c1" width={2.75} />
            <Trace pts={WRONG_PTS} c={c} series="lib-c2" width={2.5} dashed />
            <DArr c={c} a={[100, 170]} b={[100, 80]} series="lib-c3" />
            <Lbl c={c} at={[100, 125]} dx={8} series="lib-c3" bold size={11}>
              90 lost
            </Lbl>
            {(
              [
                [[100, 170], 'E', 'lib-c1'],
                [[100, 200], 'F', 'muted'],
                [[100, 100], 'G', 'muted'],
                [[100, 80], 'W', 'lib-c2'],
              ] as const
            ).map(([at, name, s]) => (
              <g key={name}>
                <ChartMarker c={c} at={[at[0], at[1]]} series={s} size={4.5} shape={name === 'F' ? 'ring' : 'circle'} />
                <Lbl c={c} at={[at[0], at[1]]} dx={-8} dy={4} anchor="end" bold size={12}>
                  {name}
                </Lbl>
              </g>
            ))}
            <Lbl c={c} at={[30, 225]} dy={-8} anchor="middle" size={11} series="lib-c1">
              0.5
            </Lbl>
            <Lbl c={c} at={[105, 165]} dx={14} dy={-6} size={11} series="lib-c1">
              1
            </Lbl>
            <Lbl c={c} at={[180, 60]} dx={8} dy={-6} size={11} series="lib-c1">
              2
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Efficient frontier (lowest cost first)' },
          { series: 'lib-c2', text: 'Wrong-order path (dashed)' },
          { series: 'lib-c3', text: 'Kayaks lost' },
        ]}
      />
      <Reading
        items={[
          'E: efficient (on the frontier). F: not attainable (outside it). G: idle resources (inside it). W: inefficient assignment (on the wrong-order path).',
          'Segment labels: cost 0.5 kayak per board, cost 1, cost 2. The shaded region below the frontier is attainable.',
          'The vertical double arrow between E and W: 90 kayaks lost.',
        ]}
      />
    </Fig>
  )
}

function I12Fig() {
  const [b, setB] = useState(100)
  const [order, setOrder] = useState<PlantOrder>('efficient')
  const r = boatyard(b, order)
  const path = order === 'efficient' ? FRONTIER_PTS : WRONG_PTS
  const reset = () => {
    setB(100)
    setOrder('efficient')
  }
  return (
    <Fig
      id="i1-2"
      number="1.5"
      kind="Interactive"
      title="Choose how many boards to make and see how many kayaks you must give up."
      note="The curve drawn is the combined frontier for the chosen order; the marker shows your choice. The same three plants give a bowed-out frontier in the right order and a bowed-in path in the wrong order."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Boards b" label="Boards b (per month)" value={b} min={0} max={BOARDS_MAX} step={5} unit="boards" onChange={setB} format={(v) => String(v)} />
        <div className="flex flex-col gap-2">
          <span className="label-mono text-ink-muted">Assignment order</span>
          <Toggle
            label="Assignment order"
            value={order}
            onChange={(v) => setOrder(v as PlantOrder)}
            options={[
              { value: 'efficient', label: 'lowest opportunity cost first' },
              { value: 'wrong', label: 'highest opportunity cost first' },
            ]}
          />
        </div>
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-6">
        <ChartPlot
          {...ppfAxes}
          xLabel="Boards (units per month)"
          yLabel="Kayaks (units per month)"
          label={`Boatyard frontier for the ${order === 'efficient' ? 'lowest-cost-first' : 'highest-cost-first'} order. At ${b} boards the chosen order gives ${r.kayaks} kayaks; the efficient frontier gives ${r.frontier}, so ${r.lost} kayaks are lost.`}
          height={ppfHeight}
        >
          {(c: ChartCtx) => (
            <g>
              {order === 'wrong' ? <Trace pts={FRONTIER_PTS} c={c} series="muted" width={1.5} dashed /> : null}
              <Trace pts={path} c={c} series={order === 'efficient' ? 'lib-c1' : 'lib-c2'} width={2.75} />
              <VRule c={c} x={b} y0={0} y1={r.kayaks} series="muted" dotted />
              <ChartMarker c={c} at={[b, r.kayaks]} series="lib-c3" size={6} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: order === 'efficient' ? 'lib-c1' : 'lib-c2', text: order === 'efficient' ? 'Frontier, lowest cost first' : 'Path, highest cost first' },
          ...(order === 'wrong' ? [{ series: 'lib-ink' as const, text: 'Efficient frontier (reference, dashed)' }] : []),
          { series: 'lib-c3', text: 'Your choice' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Kayaks produced" value={num(r.kayaks, 0)} emphasis />
        <Stat label="Kayaks on the efficient frontier" value={num(r.frontier, 0)} />
        <Stat label="Kayaks lost" value={num(r.lost, 0)} />
        <Stat label="Plant making the marginal board" value={r.marginal ? r.marginal.plant : 'none'} />
        <Stat label="Opportunity cost of the next board" value={r.marginal ? `next board costs ${r.marginal.cost} kayaks` : 'frontier ends: no more boards possible'} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

const STAGES: { title: string; q: string; tag?: string; colour: string }[] = [
  { title: 'Supply, demand and equilibrium', q: 'how are price and quantity set in a market?', colour: 'var(--lib-c1)' },
  { title: 'Consumer theory', q: 'how does a consumer choose under a budget?', tag: 'Worked example 1.2 previews this', colour: 'var(--lib-c2)' },
  { title: 'Producer theory', q: 'how does a firm choose output and inputs?', tag: 'Worked example 1.7 previews this', colour: 'var(--lib-c3)' },
  { title: 'Welfare and market structures', q: 'who gains, and how does monopoly or oligopoly change it?', colour: 'var(--lib-c4)' },
  { title: 'Advanced topics', q: 'trade, uncertainty, capital markets, equity versus efficiency, social insurance.', colour: 'var(--color-ink)' },
]

function StageBox({ i }: { i: number }) {
  const s = STAGES[i]
  return (
    <div className="h-full min-w-0 rounded-sm border-2 bg-paper px-3 py-2 text-sm leading-snug text-ink" style={{ borderColor: s.colour }}>
      <p className="font-semibold">
        {i + 1}. {s.title}
      </p>
      <p className="mt-1 text-ink-muted">{s.q}</p>
      {s.tag ? <p className="mt-2 inline-block rounded-sm border border-line-strong px-1.5 py-0.5 text-xs text-ink-muted">{s.tag}</p> : null}
    </div>
  )
}

const Bracket = ({ children, side }: { children: ReactNode; side: 'top' | 'bottom' }) => (
  <p className={`px-2 py-1 text-center text-sm text-ink-muted ${side === 'top' ? 'border-x border-t border-ink-muted' : 'border-x border-b border-ink-muted'}`}>{children}</p>
)

function F14Fig() {
  return (
    <Fig
      id="f1-4"
      number="1.6"
      title="The course in five stages, each answering one question."
      note="The order follows the course syllabus. Chapter 1 gives the shared language: scarcity, models, graphs, positive and normative statements."
      evidence="SYNTHESIS"
    >
      <WidthBox>
        {(w) =>
          w >= 640 ? (
            <div role="img" aria-label="Five boxes in a row with arrows from each to the next: 1 Supply, demand and equilibrium; 2 Consumer theory; 3 Producer theory; 4 Welfare and market structures; 5 Advanced topics. A bracket above boxes 2 and 3 reads the two actors; a bracket under boxes 1 to 4 reads market, with prices that allocate." className="grid grid-cols-5 gap-x-6 gap-y-1">
              <div className="col-start-2 col-span-2 -mx-3">
                <Bracket side="top">the two actors</Bracket>
              </div>
              {STAGES.map((_, i) => (
                <div key={i} className="relative row-start-2 min-w-0" style={{ gridColumnStart: i + 1 }}>
                  <StageBox i={i} />
                  {i < 4 ? (
                    <span aria-hidden="true" className="absolute -right-5 top-1/2 -translate-y-1/2 text-lg text-ink-muted">
                      →
                    </span>
                  ) : null}
                </div>
              ))}
              <div className="col-span-4 col-start-1 row-start-3">
                <Bracket side="bottom">market, with prices that allocate</Bracket>
              </div>
            </div>
          ) : (
            <ol aria-label="The five stages of the course, in order" className="space-y-1">
              <li className="border-l-2 border-ink-muted pl-3">
                <p className="mb-1 text-sm text-ink-muted">market, with prices that allocate (stages 1 to 4)</p>
                <div className="space-y-1">
                  <StageBox i={0} />
                  <p aria-hidden="true" className="text-center text-ink-muted">↓</p>
                  <div className="border-l-2 border-ink-muted pl-3">
                    <p className="mb-1 text-sm text-ink-muted">the two actors (stages 2 and 3)</p>
                    <StageBox i={1} />
                    <p aria-hidden="true" className="text-center text-ink-muted">↓</p>
                    <StageBox i={2} />
                  </div>
                  <p aria-hidden="true" className="text-center text-ink-muted">↓</p>
                  <StageBox i={3} />
                </div>
              </li>
              <li>
                <p aria-hidden="true" className="text-center text-ink-muted">↓</p>
                <StageBox i={4} />
              </li>
            </ol>
          )
        }
      </WidthBox>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'i1-1':
      return <I11Fig />
    case 'f1-3':
      return <F13Fig />
    case 'i1-2':
      return <I12Fig />
    case 'f1-4':
      return <F14Fig />
    default:
      return null
  }
}
