import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { NoteBox, VBracket } from '../uc11/draw'
import { CatLabels, MarkList, Segment, catLines, isWide, useHatch } from './draw'
import { sample } from '../uc11/chart'
import { BarLabel } from './waterfall'
import { Area, ChartMarker, ClipBox, Chip, Fig, HRule, KeyList, Lbl, Lines, Seg, Trace, VRule, num, snum } from './shared'
import {
  F112,
  F112_PVX,
  OZ,
  TREE,
  TREE_DEFAULT,
  callOption,
  callValue,
  f112Call,
  ozBreakEven,
  ozProgram,
  ridgeline,
  tree,
  type CallInput,
  type TreeInput,
} from './math-ch11'
import { useContainerWidth } from '@/components/long-form/chart-kit'

const pct1 = (x: number): string => `${Number((x * 100).toFixed(1))}%`
const f2 = (v: number): string => num(v, 2)

/* ───────────────────────── one-period tree (HTML boxes) ───────────────────────── */

function Node({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-md border border-line-strong px-3 py-2 text-sm leading-snug text-ink">
      <p className="label-mono mb-1 text-ink-muted">{title}</p>
      <div className="space-y-0.5">{children}</div>
    </div>
  )
}

function Row({ series, children }: { series: 'lib-c1' | 'lib-c2' | 'lib-c3'; children: ReactNode }) {
  return (
    <p className="flex items-baseline gap-2">
      <Chip series={series} />
      <span className="tabular-nums">{children}</span>
    </p>
  )
}

/** The tree of Section 11.2: today's stock price, then the up and down states with stock, option and portfolio payoffs. */
function TreeBoxes({ upLabel, downLabel, note }: { upLabel: string; downLabel: string; note?: ReactNode }) {
  const t = tree(TREE_DEFAULT)
  if (!t.ok) return null
  const N = t.shares
  const B = t.repay
  return (
    <div className="grid grid-cols-1 gap-3 @min-[26rem]:grid-cols-[auto_1fr] @min-[26rem]:items-center">
      <Node title="Today">
        <Row series="lib-c1">Stock S₀ = {TREE.S0}</Row>
        {note}
      </Node>
      <div className="min-w-0 space-y-3">
        {[
          { label: upLabel, arrow: '↗', s: TREE.up, pay: t.payUp },
          { label: downLabel, arrow: '↘', s: TREE.down, pay: t.payDown },
        ].map((b) => (
          <div key={b.arrow} className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 text-center text-sm leading-tight text-ink-muted" aria-hidden="true">
              {b.arrow}
              <br />
              <span className="text-[11px]">{b.label}</span>
            </span>
            <div className="min-w-0 flex-1">
              <Node title={b.arrow === '↗' ? 'Up state' : 'Down state'}>
                <Row series="lib-c1">Stock {b.s}</Row>
                <Row series="lib-c2">Option max({b.s} − {TREE.X}, 0) = {b.pay}</Row>
                <Row series="lib-c3">Portfolio {N} × {b.s} − {B} = {num(N * b.s - B, 0)}</Row>
              </Node>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── f11-1 ───────────────────────── */

function F111Fig() {
  const t = tree(TREE_DEFAULT)
  if (!t.ok) return null
  const rows: { name: string; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; up: string; down: string }[] = [
    { name: 'Stock', series: 'lib-c1', up: '120', down: '80' },
    { name: 'Option', series: 'lib-c2', up: '10', down: '0' },
    { name: 'Portfolio of N = 0.25 shares and bond repayment B = 20', series: 'lib-c3', up: '0.25 × 120 − 20 = 10', down: '0.25 × 80 − 20 = 0' },
  ]
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="A one-period call priced by replication: the same two final prices for the stock, the option and the stock-and-bond portfolio."
      note="Each column is a state of the world. The portfolio and the option agree in both, so they must cost the same today. The probability of the up move does not appear."
    >
      <div className="@container space-y-6">
        <div>
          <p className="label-mono mb-2 text-ink-muted">Tree: stock 100, strike X = 110, r = 4%</p>
          <TreeBoxes upLabel="up" downLabel="down" />
        </div>
        <div>
          <p className="label-mono mb-2 text-ink-muted">Payoffs by state</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm tabular-nums" aria-label="Payoffs of the stock, the option and the replicating portfolio in the up and down states">
              <thead>
                <tr className="border-b border-line-strong text-left">
                  <th className="py-1 pr-3 font-medium" />
                  <th className="py-1 pr-3 text-right font-medium">Up</th>
                  <th className="py-1 text-right font-medium">Down</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.name} className={i === 1 ? 'border-b border-line-strong' : 'border-b border-line'}>
                    <th scope="row" className="py-1 pr-3 text-left font-normal">
                      <span className="flex items-baseline gap-2">
                        <Chip series={r.series} />
                        <span>{r.name}</span>
                        {i === 1 ? <span className="font-semibold text-ink-muted">= </span> : null}
                      </span>
                    </th>
                    <td className="py-1 pr-3 text-right">{r.up}</td>
                    <td className="py-1 text-right">{r.down}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Option and portfolio agree in both states (the “=” joins their rows): <strong>no arbitrage: same payoff, same price.</strong>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink">
            Value today: 0.25 × 100 − 20/1.04 = <strong>{f2(t.value)}</strong>
          </p>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

function I111Fig() {
  const [p, setP] = useState<TreeInput>(TREE_DEFAULT)
  const set = (k: keyof TreeInput) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const t = useMemo(() => tree(p), [p])
  const [ref, width] = useContainerWidth(560)
  const labels = ['replication value', 'naive DCF at stock rate', 'DCF at option rate']
  const lines = catLines(labels, Math.max(20, (width - 62 - 14) / 3.2))
  const vals = t.ok ? [t.value, t.naive, t.dcfOption] : [0, 0, 0]
  const yTop = Math.max(8, Math.ceil(Math.max(...vals) * 1.15))
  const yTicks = niceTicks(0, yTop, 6)
  const cap = yTicks[yTicks.length - 1]
  return (
    <Fig
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="Why discounting the option at the stock's return gives the wrong answer."
      note="The stock is 100 and goes to 120 or 80; the call has strike 110. Moving p changes the naive DCF number but not the replication value, because the option's required return is about 39%, not 12%."
    >
      <div className="@container">
        <TreeBoxes
          upLabel={`p = ${num(p.p, 2)}`}
          downLabel={`1 − p = ${num(1 - p.p, 2)}`}
          note={t.ok ? <p className="text-ink-muted">Expected price {num(t.expected, 1)}</p> : null}
        />
      </div>
      {t.ok ? (
        <div ref={ref} className="mt-5">
          <ChartPlot
            x={[-0.6, 2.6]}
            y={[0, cap]}
            xTicks={[]}
            yTicks={yTicks}
            yLabel="Option value"
            padBottom={13 * (lines - 1)}
            label={`Three bars of option value. Replication value ${f2(t.value)}. Naive DCF at the stock rate ${f2(t.naive)}. DCF at the option's required return ${f2(t.dcfOption)}.`}
            height={(w) => Math.min(340, Math.max(260, w * 0.62))}
          >
            {(c: ChartCtx) => (
              <g>
                {vals.map((v, i) => (
                  <g key={i}>
                    <Segment c={c} x={i} w={0.6} from={0} to={v} series={(['lib-c1', 'lib-c2', 'lib-c3'] as const)[i]} />
                    <BarLabel cx={c.sx(i)} y={c.sy(v)} text={f2(v)} />
                  </g>
                ))}
                <CatLabels c={c} labels={labels} />
              </g>
            )}
          </ChartPlot>
        </div>
      ) : null}
      <div className="mt-4">
        {t.ok ? (
          <StatGrid cols={3}>
            <Stat label="Replication value V" value={f2(t.value)} emphasis />
            <Stat label="Naive DCF value" value={f2(t.naive)} />
            <Stat label="Naive error (naive − V)" value={snum(t.naiveError, 2)} />
            <Stat label="Option beta" value={num(t.optionBeta, 2)} />
            <Stat label="Option required return" value={`${num(t.optionReturn * 100, 1)}%`} />
            <Stat label="DCF at option rate" value={f2(t.dcfOption)} />
          </StatGrid>
        ) : null}
      </div>
      <Lines>
        {t.ok ? (
          t.consistent ? (
            <p>Consistent with CAPM: the stock return implied by p ({num(t.stockReturn * 100, 1)}%) equals r + b × m.</p>
          ) : (
            <p>
              Inconsistent: stock return implied by p is {num(t.stockReturn * 100, 1)}% but CAPM gives {num(t.capmReturn * 100, 1)}%. The readouts are still computed.
            </p>
          )
        ) : (
          <p>{t.message}</p>
        )}
      </Lines>
      <div className="mt-5 space-y-4">
        <ResetButton onClick={() => setP(TREE_DEFAULT)} />
        <ControlGrid max={2}>
          <StrictSliderField name="Probability of up move p" label="p, probability of up move" value={p.p} min={0.05} max={0.95} step={0.01} format={(x) => num(x, 2)} onChange={set('p')} />
          <StrictSliderField name="Stock beta b" label="b, stock beta" value={p.b} min={0.2} max={2} step={0.05} format={(x) => num(x, 2)} onChange={set('b')} />
          <StrictSliderField name="Risk-free rate r" label="r, risk-free rate" value={p.r} min={0} max={0.1} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('r')} />
          <StrictSliderField name="Market premium m" label="m, market premium" value={p.m} min={0.02} max={0.12} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('m')} />
        </ControlGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

const S_GRID = sample((s) => s, 40, 160, 121).map(([s]) => s)

function F112Fig() {
  const curves = useMemo(
    () =>
      F112.sigmas.map((sg) => ({
        sg,
        pts: S_GRID.map((s) => [s, f112Call(s, sg)] as [number, number]),
      })),
    [],
  )
  const call100 = f112Call(100, 0.2)
  const floor100 = 100 - F112_PVX
  const gap = Number(call100.toFixed(2)) - Number(floor100.toFixed(2))
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f11-2"
      number="11.3"
      title="A call is worth more than its NPV, and volatility lifts the whole curve."
      note="Horizontal: value S of the assets to be acquired. Vertical: value of the right to acquire them at price X after one year. Higher volatility raises the curves; all curves meet the floor far from A = 1."
    >
      <ChartPlot
        x={[40, 160]}
        y={[0, 70]}
        xTicks={[40, 60, 80, 100, 120, 140, 160]}
        yTicks={[0, 10, 20, 30, 40, 50, 60, 70]}
        xLabel="Value of assets acquired, S (dollars)"
        yLabel="Call value (dollars)"
        label={`Call value against S from 40 to 160 for X = 100, r = 5 percent and T = 1, so PV of X is ${num(F112_PVX, 3)}. Three curves for volatility 0.10, 0.20 and 0.40 lie above the dashed floor max of S minus PV(X) and zero and above the dotted line S minus PV(X). At S = 100 and volatility 0.20 the call is worth ${f2(call100)}, the floor is ${f2(floor100)} and the value of waiting is ${f2(gap)}. A vertical dotted line at S = 95.24 marks A = 1.`}
        height={(w) => Math.min(420, Math.max(310, w * 0.78))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c, 460)
          const x100 = c.sx(100)
          return (
            <g>
              <VRule c={c} x={F112_PVX} series="muted" dashed={false} dotted width={1.5} />
              <ClipBox c={c}>
                <Trace pts={[[F112_PVX, 0], [160, 160 - F112_PVX]]} c={c} series="muted" dotted width={2} />
                <Trace pts={[[40, 0], [F112_PVX, 0], [160, 160 - F112_PVX]]} c={c} series="lib-ink" dashed width={2} />
                {curves.map((cv, i) => (
                  <Trace key={cv.sg} pts={cv.pts} c={c} series={series[i]} width={3} />
                ))}
              </ClipBox>
              <Lbl c={c} at={[F112_PVX, 66]} dx={-5} anchor="end" bold>
                A = 1
              </Lbl>
              <ChartMarker c={c} at={[100, call100]} series="lib-c2" size={5.5} />
              <ChartMarker c={c} at={[100, floor100]} series="lib-ink" shape="ring" size={4} />
              <VBracket x={x100 + 9} y1={c.sy(call100)} y2={c.sy(floor100)} dir={-1} series="lib-ink" />
              {wide ? (
                <g>
                  <Seg c={c} a={[104, (call100 + floor100) / 2]} b={[116, 26]} series="muted" width={1} />
                  <Lbl c={c} at={[116, 26]} dx={4} dy={4} bold>
                    {`value of waiting ${f2(gap)}`}
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'σ = 0.10' },
          { series: 'lib-c2', text: 'σ = 0.20' },
          { series: 'lib-c3', text: 'σ = 0.40' },
        ]}
      />
      <MarkList
        items={[
          `Dashed black line: floor max(S − PV(X), 0), with PV(X) = ${num(F112_PVX, 3)}. Dotted grey line: the straight NPV, S − PV(X).`,
          `At S = 100 (A = 1.05, B = 0.20): call ${f2(call100)}, floor ${f2(floor100)}, value of waiting ${f2(gap)}.`,
          'Vertical dotted line at S = PV(X) = 95.24 marks A = 1.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

const SIG = Array.from({ length: 121 }, (_, i) => i / 200)

function F113Fig() {
  const pts = useMemo(() => SIG.map((s) => [s, ozProgram(s)] as [number, number]), [])
  const be = ozBreakEven() as number
  const v40 = ozProgram(0.4)
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="Oz Toys: what the expansion option is worth as volatility changes."
      note="The DCF values are fixed; only the volatility of phase 2 changes. The option approach turns a rejection into an acceptance whenever volatility exceeds about 12% a year."
    >
      <ChartPlot
        x={[0, 0.6]}
        y={[-30, 90]}
        xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]}
        yTicks={[-30, 0, 30, 60, 90]}
        xLabel="Volatility σ of phase 2 (per year)"
        yLabel="Program value ($ million)"
        label={`Value of the Oz Toys expansion program in dollars million against volatility from 0 to 0.60. The curve starts at ${num(OZ.v1, 1)} at zero volatility, is ${num(ozProgram(0.1), 1)} at 0.10, ${num(ozProgram(0.2), 1)} at 0.20, ${num(ozProgram(0.3), 1)} at 0.30, ${num(v40, 1)} at 0.40, ${num(ozProgram(0.5), 1)} at 0.50 and ${num(ozProgram(0.6), 1)} at 0.60. It crosses zero at volatility ${num(be, 4)}. A dashed line marks the DCF value of minus 19.8 and a dotted line the phase-1-alone value of minus 3.7.`}
        height={(w) => Math.min(420, Math.max(310, w * 0.78))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c, 460)
          return (
            <g>
              <Area pts={[...pts, [0.6, OZ.dcf], [0, OZ.dcf]]} c={c} series="lib-c1" opacity={0.15} />
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <HRule c={c} y={OZ.dcf} series="lib-c2" width={2} />
              <HRule c={c} y={OZ.v1} series="muted" dashed={false} dotted width={1.75} />
              <Trace pts={pts} c={c} series="lib-c1" width={3} />
              <ChartMarker c={c} at={[0.4, v40]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[be, 0]} series="lib-c3" shape="diamond" size={6} />
              {wide ? (
                <g>
                  <Lbl c={c} at={[0.6, OZ.dcf]} anchor="end" dy={-6} series="lib-c2" bold>
                    DCF at 12%: −19.8
                  </Lbl>
                  <Lbl c={c} at={[0.6, OZ.v1]} anchor="end" dy={-6} bold>
                    phase 1 alone
                  </Lbl>
                  <Lbl c={c} at={[0.4, v40]} anchor="end" dx={-9} dy={-8} bold>
                    σ = 40%: {num(v40, 1)}
                  </Lbl>
                  <Lbl c={c} at={[be, 0]} dx={9} dy={-9} bold>
                    σ = {num(be * 100, 2)}%: break-even
                  </Lbl>
                  <Lbl c={c} at={[0.3, -11]} bold anchor="middle">
                    value of flexibility
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'program value = V₁ + call(σ)' },
          { series: 'lib-c2', text: 'DCF at 12%: −19.8 (solid line)' },
          { series: 'lib-c1', opacity: 0.3, text: 'value of flexibility (shaded)' },
        ]}
      />
      <MarkList
        items={[
          `Dotted line: phase 1 alone, ${num(OZ.v1, 1)}. At σ = 0 the program is worth ${num(OZ.v1, 1)}.`,
          `Marker at σ = 0.40: ${num(v40, 1)}. Diamond: the curve crosses zero at σ = ${num(be, 4)}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

const I112_DEFAULT: CallInput = { S: 255.8, X: 382, r: 0.055, T: 3, sigma: 0.4 }

function I112Fig() {
  const [p, setP] = useState<CallInput>(I112_DEFAULT)
  const set = (k: keyof CallInput) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const o = useMemo(() => callOption(p), [p])
  const view = useMemo(() => {
    if (!o.ok) return null
    const lo = Math.min(0.4 * I112_DEFAULT.S, 0.85 * p.S)
    const hi = Math.max(1.6 * I112_DEFAULT.S, 1.15 * p.S)
    const grid = Array.from({ length: 121 }, (_, i) => lo + ((hi - lo) * i) / 120)
    const B = p.sigma * Math.sqrt(p.T)
    const call = grid.map((s) => [s, callValue(s, o.pvx, B)] as [number, number])
    const yMin = Math.min(0, lo - o.pvx)
    const yMax = Math.max(call[call.length - 1][1], hi - o.pvx) * 1.05
    const ticks = niceTicks(yMin, yMax, 6)
    return { lo, hi, call, ticks }
  }, [o, p])
  return (
    <Fig
      id="i11-2"
      number="11.5"
      kind="Interactive"
      title="Real option explorer: map a project onto S, X, T, r and sigma."
      note="The curve shows the value of the right to invest X after T years. Move one input at a time and compare the call with the plain NPV."
    >
      {o.ok && view ? (
        <>
          <ChartPlot
            x={[view.lo, view.hi]}
            y={[view.ticks[0], view.ticks[view.ticks.length - 1]]}
            xTicks={(w) => niceTicks(view.lo, view.hi, w < 400 ? 4 : 7).filter((t) => t >= view.lo && t <= view.hi)}
            yTicks={view.ticks}
            xLabel="Value of assets acquired, S ($ million)"
            yLabel="Value ($ million)"
            label={`Call value against S from ${num(view.lo, 0)} to ${num(view.hi, 0)} for X = ${num(p.X, 0)}, r = ${pct1(p.r)}, T = ${num(p.T, 2)} years and sigma = ${pct1(p.sigma)}. A dashed line shows the static NPV S minus PV(X) = ${num(o.pvx, 1)}; a grey line the floor max of that and zero. The marker at S = ${num(p.S, 1)} shows the call value ${num(o.call, 1)} against a static NPV of ${num(o.npv, 1)}.`}
            height={(w) => Math.min(400, Math.max(290, w * 0.72))}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <ClipBox c={c}>
                  <Trace pts={[[view.lo, view.lo - o.pvx], [view.hi, view.hi - o.pvx]]} c={c} series="lib-c2" dashed width={2} />
                  <Trace pts={[[view.lo, Math.max(view.lo - o.pvx, 0)], [Math.max(o.pvx, view.lo), 0], [view.hi, view.hi - o.pvx]]} c={c} series="muted" width={2} />
                  <Trace pts={view.call} c={c} series="lib-c1" width={3} />
                </ClipBox>
                <ChartMarker c={c} at={[p.S, o.call]} series="lib-c3" size={6} />
              </g>
            )}
          </ChartPlot>
          <KeyList
            items={[
              { series: 'lib-c1', text: 'call value' },
              { series: 'lib-c2', text: 'static NPV S − PV(X) (dashed)' },
              { series: 'muted', text: 'floor max(S − PV(X), 0)' },
              { series: 'lib-c3', text: 'current S' },
            ]}
          />
          <div className="mt-4">
            <StatGrid cols={3}>
              <Stat label="PV(X)" value={num(o.pvx, 1)} />
              <Stat label="A = S / PV(X)" value={num(o.A, 3)} />
              <Stat label="B = σ√T" value={num(o.B, 3)} />
              <Stat label="d1 and d2" value={o.limit ? '—' : `${num(o.d1, 3)} and ${num(o.d2, 3)}`} />
              <Stat label="N(d1) and N(d2)" value={o.limit ? '—' : `${num(o.nd1, 3)} and ${num(o.nd2, 3)}`} />
              <Stat label="Call value" value={num(o.call, 1)} emphasis />
              <Stat label="Call as % of S" value={`${num(o.callPct, 1)}%`} />
              <Stat label="Static NPV" value={num(o.npv, 1)} />
              <Stat label="Option premium" value={num(o.premium, 1)} />
            </StatGrid>
          </div>
          <Lines>
            <p>{o.A > 1 ? 'In the money (A > 1)' : o.A < 1 ? 'Out of the money (A < 1)' : 'At the money (A = 1)'}</p>
            {o.limit ? <p>No uncertainty: only the NPV matters. The limiting value max(S − PV(X), 0) is shown.</p> : null}
          </Lines>
        </>
      ) : (
        <Lines>
          <p>{o.ok ? '' : o.message}</p>
        </Lines>
      )}
      <div className="mt-5 space-y-4">
        <ResetButton onClick={() => setP(I112_DEFAULT)} />
        <ControlGrid max={2}>
          <StrictSliderField name="S, PV of the cash flows acquired" label="S, PV of the cash flows acquired" value={p.S} min={50} max={600} step={0.1} unit="$ million" format={(x) => num(x, 1)} onChange={set('S')} />
          <StrictSliderField name="X, investment" label="X, investment" value={p.X} min={50} max={600} step={1} unit="$ million" format={(x) => num(x, 0)} onChange={set('X')} />
          <StrictSliderField name="T, years deferrable" label="T, years deferrable" value={p.T} min={0.25} max={10} step={0.25} unit="years" format={(x) => num(x, 2)} onChange={set('T')} />
          <StrictSliderField name="r, risk-free rate" label="r, risk-free rate" value={p.r} min={0} max={0.12} step={0.001} inputScale={100} unit="%" format={pct1} onChange={set('r')} />
          <StrictSliderField name="σ, volatility" label="σ, volatility" value={p.sigma} min={0.05} max={1} step={0.01} inputScale={100} unit="%" format={(x) => `${Number((x * 100).toFixed(0))}%`} onChange={set('sigma')} />
        </ControlGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114Fig() {
  const r = useMemo(() => ridgeline(), [])
  const hatch = useHatch('lib-c4')
  const [ref, width] = useContainerWidth(560)
  const labels = ['DCF, develop regardless', 'DCF, ignore the acreage', 'Assets plus options']
  const lines = catLines(labels, Math.max(20, (width - 62 - 14) / 3.2))
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="Ridgeline Oil (hypothetical): what a static DCF cannot see."
      note="All values in millions of dollars. The figure uses invented numbers to show how embedded options add to assets-in-place; the sum is approximate because the two options interact."
      evidence="SYNTHESIS"
    >
      <div ref={ref}>
        <ChartPlot
          x={[-0.6, 2.6]}
          y={[0, 180]}
          xTicks={[]}
          yTicks={[0, 30, 60, 90, 120, 150, 180]}
          yLabel="Value ($ million)"
          padBottom={13 * (lines - 1)}
          label={`Three stacked bars of value in dollars million. DCF with development regardless: producing wells ${num(r.wells, 1)} plus a development NPV of ${num(r.devNpv, 2)}, net ${num(r.committed, 1)}. DCF ignoring the acreage: ${num(r.wells, 1)}. Assets plus options: wells ${num(r.wells, 1)} plus a call on the acreage ${num(r.call, 1)} plus a put on the producing wells ${num(r.put, 1)}, total ${num(r.total, 1)}. Hypothetical numbers, not from the MW case.`}
          height={(w) => Math.min(400, Math.max(300, w * 0.72))}
        >
          {(c: ChartCtx) => (
            <g>
              <defs>{hatch.defs}</defs>
              <Segment c={c} x={0} w={0.62} from={0} to={r.wells} series="lib-c1" label="150.0" />
              <Segment c={c} x={0} w={0.62} from={r.committed} to={r.wells} series="lib-c4" hatchId={hatch.id} />
              <BarLabel cx={c.sx(0)} y={c.sy(r.wells)} text={num(r.committed, 1)} />
              <Segment c={c} x={1} w={0.62} from={0} to={r.wells} series="lib-c1" label="150.0" />
              <BarLabel cx={c.sx(1)} y={c.sy(r.wells)} text={num(r.wells, 1)} />
              <Segment c={c} x={2} w={0.62} from={0} to={r.wells} series="lib-c1" label="150.0" />
              <Segment c={c} x={2} w={0.62} from={r.wells} to={r.wells + r.call} series="lib-c2" label={num(r.call, 1)} />
              <Segment c={c} x={2} w={0.62} from={r.wells + r.call} to={r.total} series="lib-c3" label={num(r.put, 1)} />
              <BarLabel cx={c.sx(2)} y={c.sy(r.total)} text={num(r.total, 1)} />
              <CatLabels c={c} labels={labels} />
            </g>
          )}
        </ChartPlot>
      </div>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'assets in place: producing wells 150.0' },
          { series: 'lib-c4', hatch: true, text: `development NPV ${num(r.devNpv, 2)} (negative)` },
          { series: 'lib-c2', text: `call on the acreage ${num(r.call, 1)} (S = 80, X = 100, T = 2, σ = 0.30, r = 4%)` },
          { series: 'lib-c3', text: `put on the producing wells ${num(r.put, 1)} (S = 150, X = 130, T = 1, σ = 0.30)` },
        ]}
      />
      <NoteBox>Hypothetical numbers, not from the MW case.</NoteBox>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
