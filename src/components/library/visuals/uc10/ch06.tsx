import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BandRect, CheckField, Curve, Fig, HaloText, Hint, Panel, PanelGrid, Pt, STROKE, Seg, Status, VLine, boxSw, f, tidy } from './shared'
import { DArrow, DBox, DText, DiagramFrame, Pipe, StaticFrame, VPipe, Valve, type Role } from './diagram'
import { Cloud, PipeNet } from './cld'
import { PUMP_LAYOUT, PUMP_NARROW } from './cld-data'
import {
  CALLS_TO_CLOUDS,
  CALLS_UNSATISFIED,
  CALL_FLOWS,
  DELIVERY,
  I61_DEFAULT,
  PIPELINE,
  PUMP_CLOUD_DEFAULT,
  PUMP_FLOW_DEFAULT,
  PUMP_FLOWS,
  PUMP_STOCKS,
  PUMP_START,
  beerInventory,
  i61,
  orderRate,
  pumpNetwork,
  type I61State,
} from './math-ch06'

const signedInt = (v: number) => (v > 0 ? `+${Math.round(v)}` : v < 0 ? `−${Math.abs(Math.round(v))}` : '0')
const chartH = (min: number, max: number, k = 0.55) => (w: number) => Math.round(Math.min(max, Math.max(min, w * k)))

/* ───────────────────────── f6-1 ───────────────────────── */

function F61Fig() {
  const I = [[0, 480], [4, 400], [8, 200]] as [number, number][]
  const tk = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  return (
    <Fig id="f6-1" number="6.1" title="A stock has a value at a frozen instant; a flow only has a value over time." note="Upper panel: flows in cases per week. Lower panel: the stock they fill, in cases. Freeze time at week 3 and the inventory still has a value (420 cases); the rate does not.">
      <div className="space-y-5">
        <Panel title="Flows (cases per week)">
          <ChartPlot x={[0, 8]} y={[0, 160]} xTicks={tk} yTicks={[0, 40, 80, 120, 160]} yLabel="cases / week" height={chartH(190, 240)} label="Beer order rate and delivery rate in cases per week over weeks 0 to 8. Order rate is 120 until week 4 and 150 from week 4. Delivery rate is 100 throughout. At week 3, the frozen instant, a rate has no value at a single instant: it needs an interval.">
            {(c) => (
              <g>
                <VLine c={c} x={3} series="muted" dash="5 4" />
                <Curve c={c} pts={[[0, orderRate(0)], [4, 120], [4, 150], [8, 150]]} series="lib-c1" />
                <Curve c={c} pts={[[0, DELIVERY], [8, DELIVERY]]} series="lib-c2" />
                <Pt c={c} x={3} y={120} series="lib-c1" r={5.5} open />
                <HaloText x={c.sx(3) + 8} y={c.sy(66)} size={12}>
                  no rate at a single instant:
                </HaloText>
                <HaloText x={c.sx(3) + 8} y={c.sy(66) + 15} size={12}>
                  needs an interval
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Inventory of beer (cases)">
          <ChartPlot x={[0, 8]} y={[0, 600]} xTicks={tk} yTicks={[0, 200, 400, 600]} xLabel="Time (weeks)" yLabel="cases" height={(w) => chartH(190, 240)(w) + 22} label="Inventory of beer in cases over weeks 0 to 8: 480 at week 0, 420 at week 3, 400 at week 4, and 200 at week 8, falling by 20 per week then by 50 per week. At the frozen instant week 3 the inventory is 420 cases.">
            {(c) => (
              <g>
                <VLine c={c} x={3} series="muted" dash="5 4" />
                <Curve c={c} pts={I} series="lib-c3" />
                <Pt c={c} x={3} y={beerInventory(3)} series="lib-c3" r={5.5} />
                <HaloText x={c.sx(3) + 8} y={c.sy(500)} size={12} bold>
                  Inventory = 420 cases
                </HaloText>
                <HaloText x={c.sx(3) - 6} y={c.box.b - 8} anchor="end" size={12}>
                  frozen instant
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Beer order rate' },
          { swatch: lineSwatch(STROKE[1]), label: 'Delivery rate' },
          { swatch: lineSwatch(STROKE[2]), label: 'Inventory of beer' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'week 3: frozen instant' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

/** f6-2 for narrow containers: the two chains run downward (widgets first, then orders) with the flow names beside the valves. */
function F62Narrow() {
  const x = 115
  const flow = (y: number, role: Role, name: string, qty: string) => (
    <g>
      <Valve x={x} y={y} role={role} />
      <DText x={x + 18} y={y} lines={[name, qty]} anchor="start" size={12} />
    </g>
  )
  return (
    <g>
      <Cloud x={x} y={30} />
      <VPipe x={x} y1={46} y2={122} role="c1" />
      {flow(84, 'c1', 'Material Arrival Rate', '330 widgets/week')}
      <DBox x={x - 60} y={122} w={120} h={56} lines={['Raw Materials', 'widgets']} role="c1" titleLines={1} />
      <VPipe x={x} y1={178} y2={254} role="c1" />
      {flow(216, 'c1', 'Production Rate', '320 widgets/week')}
      <DBox x={x - 60} y={254} w={120} h={56} lines={['Inventory', 'widgets']} role="c1" titleLines={1} />
      <VPipe x={x} y1={310} y2={386} role="c1" />
      {flow(348, 'c1', 'Shipment Rate', '300 widgets/week')}
      <Cloud x={x} y={410} />
      <DText x={x} y={470} lines={['Widgets per Order', '= 20']} size={12} />
      <DArrow pts={[[100, 350], [22, 350], [22, 462], [54, 462]]} role="muted" width={1.5} dashed />
      <DArrow pts={[[56, 482], [22, 482], [22, 728], [100, 728]]} role="muted" width={1.5} dashed />
      <Cloud x={x} y={540} />
      <VPipe x={x} y1={556} y2={632} role="c2" />
      {flow(594, 'c2', 'Order Rate', '18 orders/week')}
      <DBox x={x - 60} y={632} w={120} h={56} lines={['Order Backlog', 'orders']} role="c2" titleLines={1} />
      <VPipe x={x} y1={688} y2={764} role="c2" />
      {flow(726, 'c2', 'Order Fulfillment Rate', '15 orders/week')}
      <Cloud x={x} y={788} />
    </g>
  )
}

function F62Fig() {
  return (
    <Fig id="f6-2" number="6.2" title="Two stock-and-flow chains, linked by one information arrow." evidence={['SYNTHESIS']} note="Solid pipes carry things and keep their units; the dashed arrow carries information. Dividing shipments in widgets per week by widgets per order gives fulfillment in orders per week.">
      <DiagramFrame w={720} h={340} minWidth={662} maxWidth={720} narrow={{ w: 288, h: 815, maxWidth: 400, children: <F62Narrow /> }} label="Two stock-and-flow chains. Upper chain in widgets: a cloud, Material Arrival Rate 330 widgets per week, stock Raw Materials, Production Rate 320 widgets per week, stock Inventory, Shipment Rate 300 widgets per week, a cloud. Lower chain in orders: a cloud, Order Rate 18 orders per week, stock Order Backlog, Order Fulfillment Rate 15 orders per week, a cloud. A dashed information arrow runs from the Shipment Rate through the variable Widgets per Order, 20, to the Order Fulfillment Rate.">
        <Cloud x={35} y={90} />
        <Pipe x1={60} x2={170} y={90} role="c1" />
        <Valve x={115} y={90} role="c1" />
        <DText x={115} y={42} lines={['Material Arrival Rate', '330 widgets/week']} size={12} />
        <DBox x={170} y={62} w={120} h={56} lines={['Raw Materials', 'widgets']} role="c1" titleLines={1} />
        <Pipe x1={290} x2={400} y={90} role="c1" />
        <Valve x={345} y={90} role="c1" />
        <DText x={345} y={42} lines={['Production Rate', '320 widgets/week']} size={12} />
        <DBox x={400} y={62} w={120} h={56} lines={['Inventory', 'widgets']} role="c1" titleLines={1} />
        <Pipe x1={520} x2={640} y={90} role="c1" />
        <Valve x={580} y={90} role="c1" />
        <DText x={580} y={42} lines={['Shipment Rate', '300 widgets/week']} size={12} />
        <Cloud x={670} y={90} />
        <Cloud x={35} y={260} />
        <Pipe x1={60} x2={300} y={260} role="c2" />
        <Valve x={180} y={260} role="c2" />
        <DText x={180} y={304} lines={['Order Rate', '18 orders/week']} size={12} />
        <DBox x={300} y={232} w={140} h={56} lines={['Order Backlog', 'orders']} role="c2" titleLines={1} />
        <Pipe x1={440} x2={590} y={260} role="c2" />
        <Valve x={500} y={260} role="c2" />
        <DText x={500} y={304} lines={['Order Fulfillment Rate', '15 orders/week']} size={12} />
        <Cloud x={620} y={260} />
        <DArrow pts={[[580, 104], [580, 148]]} role="muted" width={1.5} dashed />
        <DText x={600} y={172} lines={['Widgets per Order', '= 20']} size={12} />
        <DArrow pts={[[560, 198], [520, 206], [503, 244]]} role="muted" width={1.5} dashed />
      </DiagramFrame>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'box = stock' },
          { swatch: <span className="text-xs text-ink">⋈</span>, label: 'bow-tie = flow (valve)' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'dashed arrow = information link' },
          { swatch: <span className="text-xs text-ink-muted">☁</span>, label: 'cloud = source or sink' },
          { swatch: boxSw(1, true), label: 'blue chain: orders; orange chain: widgets' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

function I61Fig() {
  const [s, setS] = useState<I61State>(I61_DEFAULT)
  const set = <K extends keyof I61State>(k: K) => (v: number) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i61(s), [s])
  const lo = Math.min(0, ...r.broken)
  const hi = Math.max(10, ...r.correct, ...r.broken)
  const yLo = lo < 0 ? lo * 1.05 : 0
  const yHi = hi * 1.08
  const ticks = tidy(yLo, yHi, 6)
  const stopAt = r.emptiesInWeek
  const brokenNeg = r.broken[8] < 0
  const inv8 = r.inventory[8]
  const wk = r.weeks
  return (
    <Fig id="i6-1" number="6.3" kind="Interactive" title="Why the conversion link matters: the order backlog with and without units." note="The solid line divides shipments by widgets per order before removing them from the backlog; the dashed line forgets the conversion. Only the solid line has consistent units.">
      <ControlGrid>
        <SliderField label="Widgets per order w" value={s.w} min={1} max={50} step={1} unit="widgets/order" onChange={set('w')} format={(v) => f(v, 0)} />
        <SliderField label="Shipment rate q" value={s.q} min={0} max={600} step={10} unit="widgets/week" onChange={set('q')} format={(v) => f(v, 0)} />
        <SliderField label="Order rate r" value={s.r} min={0} max={60} step={1} unit="orders/week" onChange={set('r')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={() => setS(I61_DEFAULT)} />
      </ButtonRow>
      <PanelGrid>
        <Panel title="Order backlog (orders)">
          <ChartPlot x={[0, 12]} y={[yLo, yHi]} xTicks={[0, 2, 4, 6, 8, 10, 12]} yTicks={ticks} xLabel="Time (weeks)" yLabel="orders" height={chartH(250, 340, 0.7)} label={`Order backlog in orders over weeks 0 to 12. Correct version: ${wk.map((k) => f(r.correct[k], 1)).join(', ')}. Broken version without the conversion: ${wk.map((k) => f(r.broken[k], 0)).join(', ')}. Below zero is impossible: negative orders.`}>
            {(c) => (
              <g>
                {yLo < 0 ? <BandRect c={c} x={[0, 12]} y={[yLo, 0]} series="lib-c2" opacity={0.1} /> : null}
                <Seg c={c} a={[0, 0]} b={[12, 0]} />
                <Curve c={c} pts={wk.map((k) => [k, r.broken[k]] as [number, number])} series="lib-c2" dash="7 5" />
                <Curve c={c} pts={wk.map((k) => [k, r.correct[k]] as [number, number])} series="lib-c1" />
                {stopAt !== null ? <Pt c={c} x={stopAt} y={0} series="lib-c1" r={5} open /> : null}
                {yLo < 0 ? (
                  <HaloText x={c.box.r - 4} y={c.sy(0) + 16} anchor="end" size={12}>
                    impossible: negative orders
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="The two networks, current flows">
          <ul className="space-y-1 text-sm text-ink">
            <li>
              <span className="font-semibold" style={{ color: 'var(--lib-c1)' }}>
                Widgets:
              </span>{' '}
              arrival 330 → Raw ({f(r.raw[8], 0)} at week 8) → production 320 → Inventory ({f(inv8, 0)} at week 8) → shipment {f(s.q, 0)} widgets/week
            </li>
            <li>
              <span className="font-semibold" style={{ color: 'var(--lib-c2)' }}>
                Orders:
              </span>{' '}
              order rate {f(s.r, 0)} → Backlog ({f(r.correct[8], 1)} at week 8) → fulfillment {f(r.fulfil, 1)} orders/week
            </li>
            <li className="text-ink-muted">Conversion link: fulfillment = shipment ÷ widgets per order = {f(s.q, 0)} ÷ {f(s.w, 0)}.</li>
          </ul>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'correct: B + r − q/w' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'broken: B + r − q (units forgotten)' },
          { swatch: boxSw(1, true), label: 'below zero: impossible' },
        ]}
      />
      {r.emptiesInWeek !== null ? (
        <Status>Backlog empties in week {r.emptiesInWeek}. Backlog exhausted: orders unfilled. The solid line is held at 0 from that week.</Status>
      ) : null}
      {r.coincide ? <Status>The two versions coincide because the conversion factor is 1.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="Order Fulfillment Rate" value={`${f(r.fulfil, 1)} orders/week`} />
        <Stat label="Net backlog change" value={`${r.net >= 0 ? '+' : '−'}${f(Math.abs(r.net), 1)} orders/week`} />
        <Stat label="Backlog at week 8, correct" value={f(r.correct[8], 1)} emphasis />
        <Stat label="Inventory at week 8 (widgets)" value={f(inv8, 0)} />
        <Stat label="Backlog at week 8, broken" value={brokenNeg ? 'negative: impossible' : f(r.broken[8], 0)} sub={brokenNeg ? `arithmetic gives ${f(r.broken[8], 0)}` : undefined} />
        <Stat label="Book value of inventory at $12 a widget" value={`$${f(r.bookValue0, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} at week 0`} sub={`$${f(r.bookValue8, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} at week 8`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63Fig() {
  const names = [['Concepts'], ['Detailed', 'Designs'], ['Prototypes'], ['Tests'], ['Products on', 'Market']]
  const starts = ['Concept Start Rate', 'Design Start Rate', 'Prototype Start Rate', 'Test Start Rate', 'Launch Rate']
  const nameLines = [['Concept Start', 'Rate'], ['Design Start', 'Rate'], ['Prototype Start', 'Rate'], ['Test Start', 'Rate'], ['Launch', 'Rate']]
  // The pipeline runs downward in one column so that its labels stay readable in a narrow figure.
  const x = 80
  const bw = 110
  const bh = 64
  const top0 = 120
  const pitch = 140
  return (
    <Fig id="f6-3" number="6.4" title="A product development pipeline with its clouds challenged." evidence={['SYNTHESIS']} note="Each review gate sends the fraction that continues onward and cancels the rest. The highlighted stock appears only if we ask what happens after launch.">
      <StaticFrame w={288} h={900} maxWidth={400} label={`Product development pipeline in projects per year. A source cloud, ${starts.map((s, i) => `${s} ${PIPELINE.starts[i]}`).join(', ')}, between the stocks Concepts, Detailed Designs, Prototypes, Tests and Products on Market. Cancellations of ${PIPELINE.cancellations.join(', ')} leave the first four stocks into clouds. The highlighted part, Products on Market with stock ${PIPELINE.productsOnMarket} at an average life of ${PIPELINE.life} years and a Retirement Rate of ${PIPELINE.retirement} into a sink cloud, appears by challenging the Launch cloud. The source cloud is marked with a question mark: concepts depend on past successes.`}>
        <Cloud x={x} y={34} />
        <text x={x - 22} y={16} textAnchor="middle" fontSize={16} fontWeight={700} style={{ fill: 'var(--color-accent)' }}>
          ?
        </text>
        <DArrow pts={[[108, 34], [140, 34]]} role="muted" width={1.4} dashed />
        <DText x={146} y={34} lines={['challenge: concepts', 'depend on past', 'successes']} anchor="start" size={12} role="ink" />
        {names.map((nm, i) => {
          const hl = i === 4
          const role: Role = hl ? 'c3' : 'c1'
          const t = top0 + i * pitch
          const cy = t + bh / 2
          return (
            <g key={i}>
              <VPipe x={x} y1={t - (i === 0 ? 70 : 76)} y2={t} role="c1" width={6} />
              <Valve x={x} y={t - (i === 0 ? 35 : 38)} role={role} />
              <DText x={x + 18} y={t - (i === 0 ? 35 : 38)} lines={[...nameLines[i], String(PIPELINE.starts[i])]} anchor="start" size={12} />
              <DBox x={x - bw / 2} y={t} w={bw} h={bh} lines={hl ? [...nm, String(PIPELINE.productsOnMarket)] : nm} role={role} titleLines={nm.length} size={12} />
              {i < 4 ? (
                <g>
                  <DArrow pts={[[x + bw / 2, cy], [232, cy]]} role="c2" width={5} />
                  <Valve x={185} y={cy} role="c2" size={10} />
                  <DText x={185} y={cy - 28} lines={['Cancellations', String(PIPELINE.cancellations[i])]} size={12} />
                  <Cloud x={258} y={cy} role="c2" scale={0.9} />
                </g>
              ) : null}
            </g>
          )
        })}
        <VPipe x={x} y1={top0 + 4 * pitch + bh} y2={top0 + 4 * pitch + bh + 76} role="c3" width={6} />
        <Valve x={x} y={top0 + 4 * pitch + bh + 38} role="c3" />
        <DText x={x + 18} y={top0 + 4 * pitch + bh + 38} lines={['Retirement', 'Rate', String(PIPELINE.retirement)]} anchor="start" size={12} />
        <Cloud x={x} y={top0 + 4 * pitch + bh + 100} />
        <DText x={145} y={top0 + 4 * pitch + bh / 2 - 6} lines={['added by challenging', 'the Launch cloud', `average life ${PIPELINE.life} years`]} anchor="start" role="c3" size={12} bold />
        <DText x={144} y={885} lines={['all flows in projects per year']} role="muted" size={12} italic />
      </StaticFrame>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'stocks and forward pipes' },
          { swatch: boxSw(1, true), label: 'cancellations (leave the pipeline)' },
          { swatch: boxSw(2, true), label: 'added by challenging the Launch cloud' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f6-4 / i6-2 ───────────────────────── */

const netRole = (v: number): Role => (v > 0 ? 'c3' : v < 0 ? 'c1' : 'muted')
const netText = (stock: number, net: number) => `${stock.toLocaleString('en-US')} pumps|net ${signedInt(net)}`

function F64Fig() {
  const p = useMemo(() => pumpNetwork(PUMP_FLOW_DEFAULT), [])
  return (
    <Fig id="f6-4" number="6.5" title="The pump maintenance network: five stocks, nine pipes, no clouds." note="Arrows show the direction pumps move. The routing is the author's reading of the course solution's labels. Net changes sum to zero because no pipe ends in a cloud.">
      <p className="mb-3 text-sm font-semibold text-ink" role="status">
        Total = {p.total.toLocaleString('en-US')} pumps, net change {p.sumNet}
      </p>
      <PipeNet
        layout={PUMP_LAYOUT}
        minWidth={610} narrow={{ layout: PUMP_NARROW }}
        values={PUMP_FLOW_DEFAULT.map((v) => `${v}/wk`)}
        nets={p.net.map((n, i) => ({ text: netText(PUMP_START[i], n), role: netRole(n) }))}
        label={`Pump maintenance network with five stocks and nine pipes and no clouds. Stocks: ${PUMP_STOCKS.map((s, i) => `${s} ${PUMP_START[i]}`).join(', ')}. Flows in pumps per week: ${PUMP_FLOWS.map((fl, i) => `${fl.name} ${PUMP_FLOW_DEFAULT[i]}`).join(', ')}. Net changes: ${p.net.map(signedInt).join(', ')}, summing to ${p.sumNet}.`}
      />
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'stock (pumps)' },
          { swatch: boxSw(1, true), label: 'pipe, pumps per week' },
          { swatch: boxSw(2), label: 'net change positive' },
          { swatch: boxSw(0), label: 'net change negative' },
        ]}
      />
    </Fig>
  )
}

function I62Fig() {
  const [flows, setFlows] = useState<number[]>([...PUMP_FLOW_DEFAULT])
  const [open, setOpen] = useState(false)
  const [purchase, setPurchase] = useState(PUMP_CLOUD_DEFAULT.purchase)
  const [scrap, setScrap] = useState(PUMP_CLOUD_DEFAULT.scrap)
  const p = useMemo(() => pumpNetwork(flows, PUMP_START, open ? { purchase, scrap } : undefined), [flows, open, purchase, scrap])
  const reset = () => {
    setFlows([...PUMP_FLOW_DEFAULT])
    setOpen(false)
    setPurchase(PUMP_CLOUD_DEFAULT.purchase)
    setScrap(PUMP_CLOUD_DEFAULT.scrap)
  }
  const m = Math.max(20, ...p.net.map((n) => Math.abs(n)))
  const yb = Math.ceil((m * 1.15) / 10) * 10
  const bars = p.net
  return (
    <Fig id="i6-2" number="6.6" kind="Interactive" title="Set the flows yourself: the total never changes until you open a cloud." note="Closed network: total constant for any flows. Open the clouds and the total changes by purchases minus scrap.">
      <ControlGrid>
        {PUMP_FLOWS.map((fl, i) => (
          <SliderField key={fl.name} label={fl.name} value={flows[i]} min={0} max={100} step={1} unit="pumps/week" onChange={(v) => setFlows((cur) => cur.map((x, k) => (k === i ? v : x)))} format={(v) => f(v, 0)} />
        ))}
      </ControlGrid>
      <ButtonRow>
        <CheckField label="Open the clouds" checked={open} onChange={setOpen} />
        <ResetButton onClick={reset} />
      </ButtonRow>
      {open ? (
        <div className="mt-3">
          <ControlGrid>
            <SliderField label="Purchase" value={purchase} min={0} max={20} step={1} unit="pumps/week" onChange={setPurchase} format={(v) => f(v, 0)} />
            <SliderField label="Scrap" value={scrap} min={0} max={20} step={1} unit="pumps/week" onChange={setScrap} format={(v) => f(v, 0)} />
          </ControlGrid>
        </div>
      ) : null}
      <div className="mt-4">
        <PipeNet
          layout={PUMP_LAYOUT}
          minWidth={610}
          narrow={{
            layout: PUMP_NARROW,
            over: open ? (
              <g>
                <Cloud x={34} y={24} role="c2" scale={0.9} />
                <DArrow pts={[[40, 38], [46, 56]]} role="c2" width={5} />
                <DText x={64} y={24} lines={['Purchase', `${purchase}/wk`]} anchor="start" size={12} />
                <DArrow pts={[[236, 506], [236, 524]]} role="c2" width={5} />
                <Cloud x={236} y={540} role="c2" scale={0.9} />
                <DText x={222} y={514} lines={['Scrap', `${scrap}/wk`]} anchor="end" size={12} />
              </g>
            ) : null,
          }}
          values={flows.map((v) => `${v}/wk`)}
          nets={p.net.map((n, i) => ({ text: netText(PUMP_START[i], n), role: netRole(n) }))}
          label={`Pump network with live flows. Net changes per week: ${PUMP_STOCKS.map((s, i) => `${s} ${signedInt(p.net[i])}`).join(', ')}. Sum of net changes ${signedInt(p.sumNet)}${open ? ` (Purchase ${purchase} minus Scrap ${scrap})` : ' (closed network)'}.`}
          over={
            open ? (
              <g>
                <Cloud x={34} y={40} role="c2" />
                <DArrow pts={[[56, 52], [78, 78]]} role="c2" width={5} />
                <DText x={92} y={36} lines={['Purchase', `${purchase}/wk`]} anchor="start" size={12.5} />
                <DArrow pts={[[415, 462], [470, 484]]} role="c2" width={5} />
                <Cloud x={500} y={492} role="c2" />
                <DText x={470} y={430} lines={['Scrap', `${scrap}/wk`]} anchor="start" size={12.5} />
              </g>
            ) : null
          }
        />
      </div>
      <Panel title="Net change of each stock (pumps per week)">
        <ChartPlot x={[-0.6, 4.6]} y={[-yb, yb]} xTicks={[0, 1, 2, 3, 4]} xFormat={(v) => PUMP_STOCKS[v] ?? ''} yTicks={tidy(-yb, yb, 5)} height={chartH(210, 280, 0.45)} label={`Net change per week: ${PUMP_STOCKS.map((s, i) => `${s} ${signedInt(bars[i])}`).join(', ')}.`}>
          {(c) => (
            <g>
              <Seg c={c} a={[-0.6, 0]} b={[4.6, 0]} />
              {bars.map((v, i) => (
                <g key={i}>
                  <rect x={c.sx(i - 0.3)} width={c.sx(i + 0.3) - c.sx(i - 0.3)} y={Math.min(c.sy(v), c.sy(0))} height={Math.max(1.5, Math.abs(c.sy(v) - c.sy(0)))} style={{ fill: v >= 0 ? 'var(--lib-c1)' : 'var(--lib-c2)', fillOpacity: 0.85 }} />
                  <HaloText x={c.sx(i)} y={v >= 0 ? c.sy(v) - 6 : c.sy(v) + 16} anchor="middle" size={12} bold>
                    {signedInt(v)}
                  </HaloText>
                </g>
              ))}
            </g>
          )}
        </ChartPlot>
      </Panel>
      {p.negative.length ? <Status>Stock would go negative: flows exceed what is available ({p.negative.map((i) => PUMP_STOCKS[i]).join(', ')}). The net changes are still shown unclamped.</Status> : null}
      <StatGrid cols={3}>
        {PUMP_STOCKS.map((s, i) => (
          <Stat key={s} label={`Net change: ${s}`} value={signedInt(p.net[i])} sub={`after one week: ${f(p.after[i], 0)}`} />
        ))}
        <Stat label="Sum of net changes" value={signedInt(p.sumNet)} sub={open ? `Purchase − Scrap = ${purchase} − ${scrap}` : 'closed network'} emphasis />
        <Stat label="Availability (Running + Reserve) / total" value={f(p.availabilityAfter, 3)} sub={`now ${f(p.availabilityNow, 3)}`} />
      </StatGrid>
      <Hint>The stocks start at {PUMP_START.join(', ')} (total {p.total.toLocaleString('en-US')}); one Euler week gives S(1) = S(0) + net change.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f6-5 ───────────────────────── */

function F65Fig() {
  // One column, flowing downward; each exit pipe runs right into its cloud, so labels stay readable in a narrow figure.
  const x = 80
  const bw = 110
  const stocks = [['Calls in', 'Automated', 'System'], ['Calls on', 'Hold'], ['Calls with', 'CSR'], ['Calls with', 'Specialists']]
  const c = CALL_FLOWS
  const heights = [140, 90, 90, 140]
  const tops = [140, 356, 522, 688]
  const exit = (cy: number, lines: string[], v: number, role: Role) => (
    <g key={lines.join('') + cy}>
      <DArrow pts={[[x + bw / 2, cy], [238, cy]]} role={role} width={5} />
      <Valve x={186} y={cy} role={role} size={10} />
      <DText x={186} y={cy - 35} lines={[...lines, String(v)]} size={12} />
      <Cloud x={263} y={cy} role={role} scale={0.9} />
    </g>
  )
  const fwd = (y1: number, y2: number, lines: string[], v: number) => (
    <g key={y1}>
      <VPipe x={x} y1={y1} y2={y2} role="c1" width={6} />
      <Valve x={x} y={(y1 + y2) / 2} role="c1" />
      <DText x={x + 18} y={(y1 + y2) / 2} lines={[...lines, String(v)]} anchor="start" size={12} />
    </g>
  )
  return (
    <Fig id="f6-5" number="6.7" title="Routing structure of a call center: four stocks of calls, ten flows." evidence={['SYNTHESIS']} note="Each box has one entry and two or three exits; the flows into clouds total 1000 calls per hour, equal to arrivals.">
      <StaticFrame w={288} h={900} maxWidth={400} label={`Call center routing in calls per hour. Incoming Call Rate ${c.incoming} enters Calls in Automated System, which exits through Self-Service Resolution ${c.selfService} and Automated Hang-up ${c.autoHangup} to clouds and Agent Request ${c.agentRequest} to Calls on Hold. Hold exits through Hold Abandonment ${c.holdAbandon} to a cloud and Answer ${c.answer} to Calls with CSR. CSR exits through CSR Resolution ${c.csrResolution} to a cloud and Escalation ${c.escalation} to Calls with Specialists. Specialists exit through Specialist Resolution ${c.specialistResolution} and Specialist Unresolved ${c.specialistUnresolved} to clouds. ${CALLS_UNSATISFIED} calls per hour leave unsatisfied.`}>
        <Cloud x={x} y={34} />
        {fwd(50, 140, ['Incoming', 'Call Rate'], c.incoming)}
        {stocks.map((s, i) => (
          <DBox key={i} x={x - bw / 2} y={tops[i]} w={bw} h={heights[i]} lines={[...s, 'calls']} role="c1" titleLines={s.length} size={12} />
        ))}
        {fwd(280, 356, ['Agent Request', 'Rate'], c.agentRequest)}
        {fwd(446, 522, ['Answer Rate'], c.answer)}
        {fwd(612, 688, ['Escalation', 'Rate'], c.escalation)}
        {exit(tops[0] + 58, ['Self-Service', 'Resolution Rate'], c.selfService, 'c3')}
        {exit(tops[0] + 128, ['Automated', 'Hang-up Rate'], c.autoHangup, 'c2')}
        {exit(tops[1] + 62, ['Hold', 'Abandonment Rate'], c.holdAbandon, 'c2')}
        {exit(tops[2] + 62, ['CSR', 'Resolution Rate'], c.csrResolution, 'c3')}
        {exit(tops[3] + 58, ['Specialist', 'Resolution Rate'], c.specialistResolution, 'c3')}
        {exit(tops[3] + 128, ['Specialist', 'Unresolved Rate'], c.specialistUnresolved, 'c2')}
        <DText x={144} y={872} lines={[`${CALLS_UNSATISFIED} calls/hour leave unsatisfied:`, 'do they call back?']} role="c2" size={13} bold />
      </StaticFrame>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'stock of calls; flows in calls per hour' },
          { swatch: boxSw(2, true), label: 'resolution exits' },
          { swatch: boxSw(1, true), label: 'unsatisfied exits: hang-up, abandonment, unresolved' },
        ]}
      />
      <Hint>Flows into clouds: {CALLS_TO_CLOUDS} calls per hour = {CALL_FLOWS.incoming} arrivals.</Hint>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-3':
      return <F63Fig />
    case 'f6-4':
      return <F64Fig />
    case 'i6-2':
      return <I62Fig />
    case 'f6-5':
      return <F65Fig />
    default:
      return null
  }
}
