import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { InlineMath } from '@/components/portable-text/math'
import { HBracket, HatchDef } from '../uc11/draw'
import { KeyList } from '../uc13/shared'
import { ACCENT, Arr, Badge, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Trace, VRule, narrow, num, sample, ticks } from './shared'
import { HBar, StackBars } from './bars'
import {
  COLLATERAL_DEFAULT,
  KM,
  availableNetWorth,
  collateral,
  exactEquilibrium,
  exactPath,
  landDev,
  linear,
  linearQ,
  linearX,
  neededNetWorth,
  noCapitalLossX,
  priceDev,
  priceStar,
  type CollateralInput,
} from './math-ch05'

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'i5-2':
      return <I52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'i5-1':
      return <I51Fig />
    default:
      return null
  }
}

const M = ({ t }: { t: string }) => <InlineMath latex={t} />
const pct = (v: number, d = 2): string => `${num(v, d)}%`
const tint = (col: string, p = 14) => `color-mix(in oklab, ${col} ${p}%, var(--color-paper))`

/* ───────────────────────── f5-1: one period ───────────────────────── */

function Padlock() {
  return (
    <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true" className="inline-block shrink-0 align-text-bottom">
      <path d="M4 8V5.5a4 4 0 0 1 8 0V8" className="fill-none" style={{ stroke: ACCENT }} strokeWidth={2} />
      <rect x="2" y="8" width="12" height="9" rx="1.5" style={{ fill: tint('var(--color-accent)', 30), stroke: ACCENT }} strokeWidth={1.5} />
    </svg>
  )
}

function Actor({ name, tech, tone }: { name: string; tech: ReactNode; tone: 'lib-c1' | 'lib-c2' }) {
  return (
    <div className="rounded-sm border-2 px-3 py-2 text-sm leading-snug text-ink" style={{ borderColor: `var(--${tone})`, background: tint(`var(--${tone})`) }}>
      <p className="font-semibold">{name}</p>
      <p className="text-ink-muted">{tech}</p>
    </div>
  )
}

function Flow({ tone, kind = 'solid', children }: { tone: string; kind?: 'solid' | 'dashed' | 'thin'; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-sm leading-snug">
      <span aria-hidden="true" className="mt-0.5 shrink-0 font-mono" style={{ color: tone, fontWeight: kind === 'thin' ? 400 : 700 }}>
        {kind === 'dashed' ? '⇢' : '→'}
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  )
}

function F51Fig() {
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="One period of the Kiyotaki-Moore economy: land and loans move at date t, fruit and repayments at date t + 1."
      evidence="SYNTHESIS"
      note="Arrows on the left happen at date t, on the right at date t + 1. The landlord both sells the land and lends against it; the loan can never exceed what the land will be worth when the loan is repaid. Numbers are the steady state of the running example."
    >
      <div className="@container">
        <p className="rounded-sm border border-line-strong px-3 py-1.5 text-center text-sm font-semibold text-ink">
          fixed land: <M t="k^L + k^E = \bar k = 100" />
        </p>
        <div className="mt-3 grid grid-cols-1 gap-4 @min-[40rem]:grid-cols-2" role="group" aria-label="Two columns. Date t: landlords sell land k^E_t at price q_t to entrepreneurs and lend them b_t against it; entrepreneurs pay the downpayment u_t = q_t − q_{t+1}/R per unit of land. Date t + 1: entrepreneurs produce fruit a k^E_t and repay R b_t, which cannot exceed q_{t+1} k^E_t, the value of the land pledged as collateral; landlords produce fruit f(k^L_t).">
          <div className="min-w-0 space-y-2">
            <p className="label-mono text-ink">date t</p>
            <Actor name="Entrepreneurs" tone="lib-c1" tech={<>technology <M t="a\,k^E" />, constant returns</>} />
            <ul className="space-y-1.5 pl-1">
              <Flow tone="var(--lib-c3)">
                landlords → entrepreneurs: land <M t="k^E_t" /> at price <span style={{ color: 'var(--lib-c3)' }} className="font-semibold"><M t="q_t" /></span>
              </Flow>
              <Flow tone="var(--lib-c2)" kind="dashed">
                landlords → entrepreneurs: loan <M t="b_t" />
              </Flow>
              <Flow tone="var(--lib-c1)" kind="thin">
                entrepreneurs → landlords: downpayment <M t="u_t = q_t - q_{t+1}/R" /> per unit
              </Flow>
            </ul>
            <Actor name="Landlords" tone="lib-c2" tech={<>technology <M t="f(k^L)" />, decreasing returns</>} />
          </div>
          <div className="min-w-0 space-y-2">
            <p className="label-mono text-ink">date t + 1</p>
            <Actor name="Entrepreneurs" tone="lib-c1" tech={<>emit fruit <M t="a\,k^E_t" /></>} />
            <ul className="space-y-1.5 pl-1">
              <Flow tone="var(--lib-c1)">
                entrepreneurs → landlords: repay <M t="R\,b_t \le q_{t+1}\,k^E_t" />
              </Flow>
            </ul>
            <p className="flex items-start gap-2 rounded-sm border-2 px-2 py-1.5 text-sm leading-snug text-ink" style={{ borderColor: ACCENT }}>
              <Padlock />
              <span>
                collateral: land worth <M t="q_{t+1}\,k^E_t" />
              </span>
            </p>
            <Actor name="Landlords" tone="lib-c2" tech={<>emit fruit <M t="f(k^L_t)" /></>} />
          </div>
        </div>
        <p className="mt-3 rounded-sm border-l-4 border-line-strong bg-paper px-3 py-2 text-sm leading-snug text-ink-muted">
          Steady state of the running example: <M t="q = 11,\; b = 500,\; Rb = 550,\; k^E = k^L = 50" />.
        </p>
      </div>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Entrepreneurs; thin arrow: downpayment' },
          { series: 'lib-c2', text: 'Landlords; dashed arrow: loan' },
          { series: 'lib-c3', text: 'Land and its price' },
          { series: 'lib-c4', text: 'Collateral (padlock)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── a one-unit price bar (shared by f5-2 and i5-2) ───────────────────────── */

/** One horizontal bar: the price of a unit of land = borrowed part (c2) + downpayment (c1), with a bracket for leverage. */
function PriceBar({ price, borrowed, down, axisMax, bracketText, label }: { price: number; borrowed: number; down: number; axisMax: number; bracketText: string; label: string }) {
  const tk = niceTicks(0, axisMax, 6)
  return (
    <ChartPlot x={[0, axisMax]} y={[0, 1]} xTicks={(w) => (w < 380 ? tk.filter((_, i) => i % 2 === 0) : tk)} yTicks={[]} xLabel="fruit" height={(w) => (w < 380 ? 170 : 150)} label={label}>
      {(c: ChartCtx) => {
        const row = 82
        const wide = !narrow(c, 380)
        return (
          <g>
            <HBracket x1={c.sx(0)} x2={c.sx(price)} y={44} dir={1} series="lib-ink" />
            <HaloText x={(c.sx(0) + c.sx(price)) / 2} y={34} anchor="middle" size={11} bold>
              {bracketText}
            </HaloText>
            <HBar c={c} row={row} h={30} segs={[{ from: 0, to: borrowed, series: 'lib-c2', text: wide ? `borrowed ${num(borrowed, 2)}` : num(borrowed, 2) }, { from: borrowed, to: borrowed + down, series: 'lib-c1' }]} />
            <HaloText x={c.sx(borrowed + down)} y={row + 34} anchor="end" size={11} series="lib-c1" bold>
              {`downpayment ${num(down, 2)}`}
            </HaloText>
          </g>
        )
      }}
    </ChartPlot>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="The price of a unit of land splits into what can be borrowed and the downpayment; leverage is price over downpayment."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The downpayment per unit of land is today’s price minus the loan that unit supports. In the running example it is 1 out of 11, so leverage is 11 and debt is 91 percent of assets. A 1 percent fall in the expected future price (Panel B) raises the downpayment by 10 percent and cuts land purchases by 9 percent."
    >
      <div className="space-y-6">
        <Panel title="A. Price of one unit of land, q_t = 11">
          <PriceBar price={11} borrowed={10} down={1} axisMax={12} bracketText="λ = 11/1 = 11" label="Panel A: a bar from 0 to 11 on an axis from 0 to 12 (fruit): borrowed q_{t+1}/R = 11/1.1 = 10, then downpayment u_t = 1. Leverage λ = 11/1 = 11." />
        </Panel>
        <Panel title="B. The same unit when the expected price is q_{t+1} = 10.89">
          <PriceBar price={11} borrowed={9.9} down={1.1} axisMax={12} bracketText="λ = 11/1.1 = 10" label="Panel B: a bar from 0 to 11: borrowed 9.9, then downpayment 1.1. Leverage λ = 10." />
        </Panel>
        <Panel title="C. Entrepreneurs’ balance sheet at the steady state">
          <StackBars
            bars={[
              { x: 0, cat: 'Assets: land 550', segs: [{ value: 550, series: 'lib-c1' }] },
              {
                x: 1,
                cat: 'Liabilities: debt 500 + net worth 50',
                segs: [
                  { value: 500, series: 'lib-c2', text: 'debt 500' },
                  { value: 50, series: 'lib-c4', hatch: true, text: '50' },
                ],
              },
            ]}
            domain={[-0.7, 1.7]}
            y={[0, 600]}
            yTicks={ticks(0, 600, 100)}
            yLabel="fruit"
            height={280}
            label="Panel C: two stacked columns of height 550. Assets: land 550. Liabilities: debt 500 plus net worth 50 (hatched)."
          />
        </Panel>
      </div>
      <KeyList
        items={[
          { series: 'lib-c2', text: 'Borrowed q_{t+1}/R = 11/1.1 = 10 (Panel B: 9.9); debt' },
          { series: 'lib-c1', text: 'Downpayment u_t = 1 (Panel B: 1.1); land' },
          { series: 'lib-c4', hatch: true, text: 'Net worth 50' },
        ]}
      />
      <Reading items={['Net worth 50 buys 50 units of land at a downpayment of 1 (Panel A) but only 50/1.1 = 45.45 units at a downpayment of 1.1 (Panel B).']} />
    </Fig>
  )
}

/* ───────────────────────── i5-2: collateral calculator ───────────────────────── */

function I52Fig() {
  const [s, setS] = useState<CollateralInput>({ ...COLLATERAL_DEFAULT })
  const set = (k: keyof CollateralInput) => (v: number) => setS((p) => ({ ...p, [k]: v }))
  const c = useMemo(() => collateral(s), [s])
  const axisMax = Math.max(s.qt, 1)
  const borrowedShown = Math.max(0, c.borrowPerUnit)
  const amt = (v: number | null, d = 2): string => (v === null ? '—' : num(v, d))
  const levText = !c.bounded ? '—' : s.W <= 0 ? 'not defined (no equity)' : s.theta === 0 ? '1.00 (no borrowing allowed)' : amt(c.leverage)
  const bars = c.bounded && c.k !== null && c.assets !== null && c.b !== null
  const after = bars && c.kAfter !== null
  const stack = (assets: number, debt: number, nw: number, x: number) => [
    { x, cat: 'Assets: land', segs: [{ value: assets, series: 'lib-c1' as ChartColour }] },
    { x: x + 1, cat: 'Debt + net worth', segs: [{ value: debt, series: 'lib-c2' as ChartColour, text: num(debt, 2) }, { value: Math.max(0, nw), series: 'lib-c4' as ChartColour, hatch: true, text: num(nw, 2) }] },
  ]
  const chartBars = bars
    ? [
        ...stack(c.assets!, c.b!, s.W, 0),
        ...(after ? stack(s.qt * c.kAfter!, c.borrowPerUnit * c.kAfter!, s.W + s.dW, 2.6) : []),
      ]
    : []
  return (
    <Fig
      id="i5-2"
      number="5.3"
      kind="Interactive"
      title="Collateral calculator: how net worth, prices and the interest rate determine how much land an entrepreneur can buy."
      note="Set q_{t+1} to 10.89 with q_t = 11 to reproduce Worked example 5.2: the downpayment rises to 1.10 and land bought falls to 45.45. Set W = 30, q_t = 25, q_{t+1} = 26 for Exercise 4, and θ = 0.8 for Exercise 16’s leverage."
    >
      <ControlGrid>
        <StrictSliderField name="W" label="Net worth W" unit="fruit" value={s.W} min={0} max={200} step={0.5} onChange={set('W')} format={(v) => num(v, 1)} />
        <StrictSliderField name="q_t" label="Price today q_t" unit="fruit per unit" value={s.qt} min={1} max={30} step={0.01} onChange={set('qt')} format={(v) => num(v, 2)} />
        <StrictSliderField name="q_{t+1}" label="Expected price tomorrow q_{t+1}" unit="fruit per unit" value={s.qNext} min={0} max={30} step={0.01} onChange={set('qNext')} format={(v) => num(v, 2)} />
        <StrictSliderField name="R" label="Gross interest rate R" value={s.R} min={1.01} max={1.5} step={0.01} onChange={set('R')} format={(v) => num(v, 2)} />
        <StrictSliderField name="θ" label="Loan-to-value fraction θ" value={s.theta} min={0} max={1} step={0.05} onChange={set('theta')} format={(v) => num(v, 2)} />
        <StrictSliderField name="ΔW" label="Change in net worth ΔW" unit="fruit" value={s.dW} min={-20} max={0} step={0.5} onChange={set('dW')} format={(v) => num(v, 1)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...COLLATERAL_DEFAULT })} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" aria-live="polite">
        {!c.bounded ? (
          <p style={{ color: ACCENT }}>Downpayment is zero or negative: land pays for itself through borrowing, the collateral constraint cannot limit purchases, and demand would be unbounded.</p>
        ) : null}
        {c.bounded && s.W === 0 ? <p className="text-ink-muted">W = 0: no land can be bought.</p> : null}
        {c.bounded && c.exhausted ? <p style={{ color: ACCENT }}>Net worth exhausted: no land can be bought after the change (W + ΔW &lt; 0).</p> : null}
        {s.theta === 0 ? <p className="text-ink-muted">No borrowing allowed (θ = 0): the downpayment is the whole price.</p> : null}
      </div>
      {c.bounded ? (
        <div className="mt-4">
          <PanelGrid cols={2}>
            <Panel title="Price of one unit of land">
              <PriceBar
                price={s.qt}
                borrowed={borrowedShown}
                down={c.d}
                axisMax={axisMax}
                bracketText={`λ = ${num(s.qt, 2)}/${num(c.d, 2)} = ${num(s.qt / c.d, 2)}`}
                label={`One unit of land costs ${num(s.qt, 2)}: borrowed ${num(borrowedShown, 2)} plus downpayment ${num(c.d, 2)}.`}
              />
            </Panel>
            <Panel title={after ? 'Balance sheet: now and after ΔW' : 'Balance sheet'}>
              <StackBars
                bars={chartBars}
                domain={after ? [-0.6, 4.2] : [-0.6, 2.0]}
                yLabel="fruit"
                height={260}
                groups={after ? [{ x: 0.5, text: 'now' }, { x: 3.1, text: 'after ΔW' }] : [{ x: 0.5, text: 'now' }]}
                label={`Balance sheet: assets ${amt(c.assets)} against debt ${amt(c.b)} plus net worth ${num(s.W, 2)}${after ? `; after the wealth change assets ${amt(s.qt * c.kAfter!)}` : ''}.`}
              />
            </Panel>
          </PanelGrid>
        </div>
      ) : null}
      <KeyList
        items={[
          { series: 'lib-c2', text: 'Borrowed part of the price; debt' },
          { series: 'lib-c1', text: 'Downpayment; land' },
          { series: 'lib-c4', hatch: true, text: 'Net worth' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Downpayment d" value={num(c.d)} />
        <Stat label="Land bought k" value={amt(c.k)} />
        <Stat label="Loan b" value={amt(c.b)} />
        <Stat label="Repayment Rb" value={amt(c.repay)} />
        <Stat label="Assets" value={amt(c.assets)} />
        <Stat label="Leverage λ" value={levText} />
        <Stat label="Debt share" value={c.debtShare === null || !c.bounded ? '—' : pct(100 * c.debtShare, 1)} />
        <Stat label="Land change Δk" value={c.exhausted ? 'no land can be bought' : amt(c.dk)} />
        <Stat label="Value change" value={c.exhausted ? '—' : amt(c.valueChange)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f5-3: needed versus available ───────────────────────── */

function F53Fig() {
  const p = { R: KM.R, eta: KM.eta }
  const d = useMemo(() => {
    const need = sample((k) => neededNetWorth(k, p.eta), 44, 50.5, 80)
    const ks = Array.from({ length: 66 }, (_, i) => 44 + (i * 6.5) / 65)
    const a0 = ks.map((k) => [k, availableNetWorth(k, p)] as [number, number])
    const a1 = a0.map(([k, v]) => [k, v - 0.5] as [number, number])
    const eq = exactEquilibrium(p, KM.delta)!
    const h = 1e-3
    const sAvail = (availableNetWorth(50 + h, p) - availableNetWorth(50 - h, p)) / (2 * h)
    return { need, a0, a1, eq, sAvail, sNeed: 0.75 + 0.01 * 50 }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const { eq } = d
  const gap = d.sNeed - d.sAvail
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="The date-0 equilibrium: net worth needed versus net worth available, before and after a 1 percent harvest loss."
      note="The solid c1 curve is the net worth entrepreneurs need to hold k^E_0 units of land; the other two are the net worth they actually have, which rises with k^E_0 because more land held means a higher land price and a smaller capital loss. The shock lowers available net worth by 0.5 everywhere. Because the curves are almost parallel, the crossing moves from 50 to 48.42. Curves cross again far to the left (not shown); the equilibrium studied is the one near the steady state."
    >
      <ChartPlot
        x={[44, 50.5]}
        y={[42, 51]}
        xTicks={(w) => (w < 380 ? ticks(44, 50, 2) : ticks(44, 50, 1))}
        yTicks={ticks(42, 51, 1)}
        xLabel="entrepreneurs’ land k^E_0"
        yLabel="net worth"
        height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.75)))}
        label={`Net worth against entrepreneurs’ land k^E_0 from 44 to 50.5. Needed net worth u(k)k rises from 42.68 at 44 to 50 at 50. Available net worth without the shock rises from 44.30 at 44 to 50 at 50; after a 1 percent harvest loss it is 0.5 lower everywhere. The equilibrium moves from (50, 50) before the shock to (${num(eq.k0, 3)}, ${num(eq.n0, 4)}) after it, so land falls by ${num(50 - eq.k0, 3)}, or ${num(100 * (1 - eq.k0 / 50), 2)} percent.`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={d.a0} c={c} series="lib-c3" width={2.25} dashed />
                <Trace pts={d.a1} c={c} series="lib-c4" width={2.5} />
                <Trace pts={d.need} c={c} series="lib-c1" width={2.5} />
              </ClipBox>
              <Arr c={c} from={[50, 50]} to={[50, 49.5]} series="lib-c4" width={2} />
              <Lbl c={c} at={[50, 49.75]} dx={6} dy={4} size={11} series="lib-c4" bold>
                {wide ? 'shock: −0.5' : '−0.5'}
              </Lbl>
              <ChartMarker c={c} at={[50, 50]} series="lib-ink" size={5.5} />
              <Lbl c={c} at={[50, 50]} dx={-8} dy={-9} anchor="end" size={11} bold>
                before
              </Lbl>
              <ChartMarker c={c} at={[eq.k0, eq.n0]} series="lib-c4" shape="diamond" size={6.5} />
              <Lbl c={c} at={[eq.k0, eq.n0]} dx={9} dy={20} size={11} series="lib-c4" bold>
                {wide ? 'after (exact)' : 'after'}
              </Lbl>
              <HBracket x1={c.sx(eq.k0)} x2={c.sx(50)} y={c.sy(43.2)} dir={-1} series="lib-ink" />
              <HaloText x={c.sx(50.5) - 2} y={c.sy(43.2) + 17} anchor="end" size={11} bold>
                {wide ? `land falls ${num(50 - eq.k0, 3)} (${num(100 * (1 - eq.k0 / 50), 2)}%)` : `−${num(50 - eq.k0, 2)}`}
              </HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Needed: D(k) = u(k)·k' },
          { series: 'lib-c3', text: 'Available, no shock (dashed)' },
          { series: 'lib-c4', text: 'Available after Δ = 1%' },
        ]}
      />
      <Reading
        items={[
          `Slopes at k = 50: needed ${num(d.sNeed, 2)}, available ${num(d.sAvail, 3)}; shift 0.5 / gap ${num(gap, 3)} = ${num(0.5 / gap, 1)} (linear).`,
          `Exact crossing after the shock: land ${num(eq.k0, 3)}, net worth ${num(eq.n0, 4)}; land falls ${num(50 - eq.k0, 3)} (${num(100 * (1 - eq.k0 / 50), 2)}%). Narrow screens print the numbers here instead of on the chart.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f5-4: impulse responses ───────────────────────── */

const T12 = Array.from({ length: 13 }, (_, t) => t)

function F54Fig() {
  const d = useMemo(() => {
    const p = { R: KM.R, eta: KM.eta }
    const l = linear(p.R, p.eta, KM.delta)
    const eq = exactEquilibrium(p, KM.delta)!
    const ex = exactPath(p, eq, 12)
    return {
      lin: T12.map((t) => [t, 100 * linearX(l, t)] as [number, number]),
      exact: T12.map((t) => [t, landDev(ex.k[t])] as [number, number]),
      fixed: T12.map((t) => [t, -1] as [number, number]),
      noLoss: T12.map((t) => [t, 100 * noCapitalLossX(p.eta, KM.delta, t)] as [number, number]),
      qLin: T12.map((t) => [t, 100 * linearQ(l, t)] as [number, number]),
      qExact: T12.map((t) => [t, priceDev(ex.q[t], p.R)] as [number, number]),
      half: l.halfLife,
    }
  }, [])
  const xt = (w: number) => (w < 380 ? ticks(0, 12, 2) : ticks(0, 12, 1))
  const dots = (pts: [number, number][], c: ChartCtx, series: ChartColour, shape: 'circle' | 'ring') => pts.map(([t, v]) => <ChartMarker key={t} c={c} at={[t, v]} series={series} shape={shape} size={3.5} />)
  return (
    <Fig
      id="f5-4"
      number="5.5"
      title="How entrepreneurs’ land and the land price respond over time to a one-period loss of 1 percent of their harvest."
      note="Time runs in periods after the shock at date 0; the shock itself lasts only one period. With all prices fixed land falls 1 percent and never recovers; with the user cost adjusting but no capital loss it falls 0.8 percent and recovers; with the capital loss included it falls 3 percent (3.15 exact) and recovers at rate 0.8. The price moves in proportion, one twelfth of the land deviation."
    >
      <div className="space-y-5">
        <Panel title="A. Entrepreneurs’ land, % deviation from steady state">
          <ChartPlot
            x={[-0.9, 12.4]}
            y={[-3.5, 0.5]}
            xTicks={xt}
            yTicks={ticks(-3.5, 0.5, 0.5)}
            yFormat={(v) => num(v, 1)}
            xLabel="period t"
            yLabel="% deviation"
            height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.6)))}
            label="Panel A: percent deviation of entrepreneurs’ land from the steady state at t = 0 to 12. Full equilibrium, linear: −3.00 falling in size by 0.8 each period (−2.40, −1.92, −1.54). Full equilibrium, exact: −3.15, −2.53, −2.04, −1.63. All prices fixed: −1.00 in every period. User cost adjusts but no capital loss: −0.80, −0.64, −0.51. Impact is three times the fixed-price impact; half-life 3.11 periods."
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
                <ClipBox c={c}>
                  <Trace pts={d.fixed} c={c} series="lib-c2" width={2} dashed />
                  <Trace pts={d.noLoss} c={c} series="lib-c3" width={2} dashed />
                  <Trace pts={d.lin} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={d.exact} c={c} series="lib-c1" width={2} dotted />
                </ClipBox>
                {dots(d.lin, c, 'lib-c1', 'circle')}
                {dots(d.exact, c, 'lib-c1', 'ring')}
                <Arr c={c} from={[-0.45, -1]} to={[-0.45, -3]} series="lib-c4" width={2} />
                <Lbl c={c} at={[-0.45, -2]} dx={8} dy={4} size={11} series="lib-c4" bold>
                  impact ×3
                </Lbl>
                <VRule c={c} x={d.half} y0={-3.5} y1={-1.55} series="lib-ink" dashed />
                <Lbl c={c} at={[d.half, -3.2]} dx={6} dy={0} size={11} bold>
                  {narrow(c, 430) ? `t½ = ${num(d.half, 2)}` : `half-life ${num(d.half, 2)}`}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="B. Land price, % deviation from steady state">
          <ChartPlot
            x={[-0.9, 12.4]}
            y={[-0.3, 0.05]}
            xTicks={xt}
            yTicks={ticks(-0.3, 0.05, 0.05)}
            yFormat={(v) => num(v, 2)}
            xLabel="period t"
            yLabel="% deviation"
            height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.5)))}
            label="Panel B: percent deviation of the land price from the steady state. Linear: −0.250, −0.200, −0.160, −0.128, falling in size by 0.8 each period. Exact: −0.265, −0.213, −0.171, −0.137, −0.110, −0.088."
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
                <ClipBox c={c}>
                  <Trace pts={d.qLin} c={c} series="lib-c3" width={2.5} />
                  <Trace pts={d.qExact} c={c} series="lib-c3" width={2} dotted />
                </ClipBox>
                {dots(d.qLin, c, 'lib-c3', 'circle')}
                {dots(d.qExact, c, 'lib-c3', 'ring')}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Full equilibrium, linear (solid, filled dots) and exact (dotted, rings)' },
          { series: 'lib-c2', text: 'All prices fixed (dashed)' },
          { series: 'lib-c3', text: 'User cost adjusts, no capital loss (dashed); land price in panel B' },
          { series: 'lib-c4', text: 'Impact ×3 versus fixed prices' },
        ]}
      />
      <Reading items={['The impact is three times the fixed-price impact (−3.00 against −1.00); land then recovers at rate 0.8 per period, with a half-life of 3.11 periods.']} />
    </Fig>
  )
}

/* ───────────────────────── i5-1: amplification lab ───────────────────────── */

const LAB_DEFAULT = { delta: 0.01, eta: 0.25, R: 1.1 }

function I51Fig() {
  const [s, setS] = useState({ ...LAB_DEFAULT })
  const set = (k: keyof typeof LAB_DEFAULT) => (v: number) => setS((p) => ({ ...p, [k]: v }))
  const hatch = `uc18lab${useId().replace(/:/g, '')}`
  const l = useMemo(() => linear(s.R, s.eta, s.delta), [s])
  const eq = useMemo(() => exactEquilibrium({ R: s.R, eta: s.eta }, s.delta), [s])
  const ex = useMemo(() => (eq ? exactPath({ R: s.R, eta: s.eta }, eq, 20) : null), [eq, s.R, s.eta])
  const T = useMemo(() => Array.from({ length: 21 }, (_, t) => t), [])
  const series = useMemo(
    () => ({
      lin: T.map((t) => [t, 100 * linearX(l, t)] as [number, number]),
      noLoss: T.map((t) => [t, 100 * noCapitalLossX(s.eta, s.delta, t)] as [number, number]),
      exact: ex ? T.map((t) => [t, landDev(ex.k[t])] as [number, number]) : null,
    }),
    [T, l, s.eta, s.delta, ex],
  )
  const noShock = s.delta === 0
  const lo = Math.min(-0.01, ...series.lin.map((p) => p[1]), ...(series.exact ?? []).map((p) => p[1]), ...series.noLoss.map((p) => p[1]))
  const yTop = Math.abs(lo) * 0.08
  const yBot = lo * 1.08
  const yt = niceTicks(yBot, yTop, 5)
  const totalLoss = -100 * l.netWorth0
  const lostFruit = -100 * l.lostFruit
  const capLoss = -100 * l.capitalLoss
  const xAxisMax = Math.max(1, totalLoss * 1.15)
  const x0Exact = eq ? 100 * (eq.k0 / KM.kStar - 1) : null
  const q0Exact = eq ? priceDev(eq.q0, s.R) : null
  const reset = () => setS({ ...LAB_DEFAULT })
  const noRoot = !noShock && !eq
  const tooBig = 100 * l.x0 <= -100
  return (
    <Fig
      id="i5-1"
      number="5.6"
      kind="Interactive"
      title="Amplification lab: how leverage and the land market turn a small loss of net worth into a large, persistent fall in land holdings."
      note="Move R towards 1.02 to raise leverage and watch the multiplier climb and the exact equilibrium vanish for ever smaller shocks. Raise η: the impact grows but the recovery speeds up. The bar shows how much of the net-worth loss is the capital loss on land already held."
    >
      <ControlGrid>
        <StrictSliderField name="Δ" label="Harvest loss Δ" unit="%" value={s.delta} min={0} max={0.05} step={0.0005} inputScale={100} onChange={set('delta')} format={(v) => pct(100 * v, 2)} />
        <StrictSliderField name="η" label="User-cost elasticity η" value={s.eta} min={0.05} max={1} step={0.05} onChange={set('eta')} format={(v) => num(v, 2)} />
        <StrictSliderField name="R" label="Gross interest rate R" value={s.R} min={1.02} max={1.3} step={0.01} onChange={set('R')} format={(v) => num(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3 space-y-2" aria-live="polite">
        <Badge strong={noRoot || tooBig}>
          <span aria-hidden="true">{noShock ? '○ ' : noRoot || tooBig ? '✗ ' : '✓ '}</span>
          {noShock ? 'No shock' : noRoot ? 'No equilibrium near the steady state' : 'Exact equilibrium found'}
        </Badge>
        {noRoot ? (
          <p className="text-sm leading-snug" style={{ color: ACCENT }}>
            No equilibrium near the steady state: capital losses too large for this shock (linear formula unreliable).
          </p>
        ) : null}
        {tooBig ? (
          <p className="text-sm leading-snug" style={{ color: ACCENT }}>
            Linear formula predicts total loss of land: outside its range.
          </p>
        ) : null}
      </div>
      <div className="mt-4">
        <Panel title="Entrepreneurs’ land, % deviation from steady state">
          <ChartPlot
            x={[-0.6, 20.6]}
            y={[yBot, yTop]}
            xTicks={(w) => (w < 380 ? ticks(0, 20, 5) : ticks(0, 20, 2))}
            yTicks={yt}
            yFormat={(v) => num(v, v === Math.round(v) ? 0 : 1)}
            xLabel="period t"
            yLabel="% deviation"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.55)))}
            label={`Land deviation from steady state over t = 0 to 20. Linear: ${num(100 * l.x0, 2)} percent at t = 0, recovering at rate ${num(l.rho, 2)}. ${series.exact ? `Exact: ${num(x0Exact!, 2)} percent at t = 0.` : 'No exact equilibrium exists for these values.'} Without the capital loss: ${num(100 * noCapitalLossX(s.eta, s.delta, 0), 2)} percent at t = 0.`}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
                <ClipBox c={c}>
                  <Trace pts={series.noLoss} c={c} series="lib-c3" width={2} dashed />
                  <Trace pts={series.lin} c={c} series="lib-c1" width={2.5} />
                  {series.exact ? <Trace pts={series.exact} c={c} series="lib-c1" width={2.25} dotted /> : null}
                </ClipBox>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Linear formula (solid) and exact model (dotted)' },
          { series: 'lib-c3', text: 'No capital loss: −Δ/(1 + η)·ρ^t (dashed)' },
        ]}
      />
      <div className="mt-4">
        <Panel title="Net-worth loss, % of steady-state net worth">
          <ChartPlot x={[0, xAxisMax]} y={[0, 1]} xTicks={(w) => { const t = niceTicks(0, xAxisMax, w < 380 ? 3 : 6); return t }} yTicks={[]} xLabel="% of n*" xFormat={(v) => num(v, v === Math.round(v) ? 0 : 1)} height={() => 120} label={`Net-worth loss of ${num(totalLoss, 2)} percent of steady-state net worth: lost fruit ${num(lostFruit, 2)} percent plus capital loss on land already held ${num(capLoss, 2)} percent (hatched).`}>
            {(c: ChartCtx) => (
              <g>
                <HatchDef id={hatch} series="lib-c4" />
                <HBar c={c} row={44} h={30} hatchId={() => hatch} segs={[{ from: 0, to: lostFruit, series: 'lib-c4' }, { from: lostFruit, to: totalLoss, series: 'lib-c4', hatch: true }]} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <KeyList
          items={[
            { series: 'lib-c4', text: `Lost fruit ${pct(-lostFruit)}` },
            { series: 'lib-c4', hatch: true, text: `Capital loss ${pct(-capLoss)}` },
          ]}
        />
      </div>
      <StatGrid cols={3}>
        <Stat label="Leverage λ*" value={num(l.lambda)} />
        <Stat label="Impact multiplier M" value={num(l.M)} />
        <Stat label="Land impact x₀, linear" value={pct(100 * l.x0)} emphasis />
        <Stat label="Land impact x₀, exact" value={noShock ? '0.00%' : x0Exact === null ? 'no equilibrium near the steady state' : pct(x0Exact)} />
        <Stat label="Land price q̂₀, linear" value={pct(100 * l.q0)} />
        <Stat label="Land price q̂₀, exact" value={noShock ? '0.00%' : q0Exact === null ? 'no equilibrium near the steady state' : pct(q0Exact)} />
        <Stat label="Net worth n̂₀, linear" value={pct(100 * l.netWorth0)} sub={`lost fruit ${pct(100 * l.lostFruit)}, capital loss ${pct(100 * l.capitalLoss)}`} />
        <Stat label="Persistence ρ" value={num(l.rho)} />
        <Stat label="Half-life" value={`${num(l.halfLife)} periods`} />
        <Stat label="Cumulative deviation Σx_t" value={pct(100 * l.cumulative)} />
        <Stat label="Steady-state price q*" value={num(priceStar(s.R))} />
      </StatGrid>
    </Fig>
  )
}
