import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { OnOff } from '../uc13/shared'
import { ACCENT, Arr, ChartMarker, ClipBox, EqualWrap, Fig, HRule, Key, Lbl, Ln, Panel, PanelGrid, Reading, RectArea, Seg, Trace, equalHeight, equalMaxWidth, narrow, pnum as num, sample, psnum as snum, ticks } from './shared'
import { fmtInt } from './bars'
import { F84Fig, F85Fig, I82Fig, plotHeight } from './ch08-more'
import { BASE8, BASE_I, BASE_Y, isRate, lmRate, solveIsLm, type IsLm } from './math-ch08'

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-4':
      return <F84Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-5':
      return <F85Fig />
    default:
      return null
  }
}

const f1 = (v: number): string => num(v, 1)
const f2 = (v: number): string => num(v, 2)

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The interest rate is the price that makes people willing to hold the money the central bank supplies."
      note="Each downward-sloping line is money demand 0.5Y − 50i at a given income; the vertical lines are the fixed money supply. Raising income moves the demand line, raising the money supply moves the supply line; the interest rate adjusts so that demand equals supply."
    >
      <ChartPlot
        x={[300, 1000]}
        y={[0, 12]}
        xTicks={(w) => (w < 380 ? [400, 600, 800, 1000] : ticks(300, 1000, 100))}
        yTicks={ticks(0, 12, 2)}
        xFormat={fmtInt}
        yFormat={String}
        xLabel="money M (billions)"
        yLabel="interest rate i (percent)"
        height={plotHeight}
        label="Money market. Money demand for income 1600 is the line i = (800 − M)/50 through (400, 8), (600, 4), (700, 2) and (800, 0); for income 1800 it is i = (900 − M)/50 through (600, 6), (700, 4) and (900, 0). Money supply is a vertical line at M = 600, and a dashed one at M = 700. Equilibria: E = (600, 4), E1 = (600, 6) after income rises to 1800, and E2 = (700, 2) after the money supply rises to 700."
      >
        {(c: ChartCtx) => (
          <g>
            <Ln c={c} f={(M) => (800 - M) / 50} x0={300} x1={800} series="lib-c1" width={2.75} />
            <Ln c={c} f={(M) => (900 - M) / 50} x0={300} x1={900} series="lib-c2" width={2.75} />
            <Seg c={c} a={[600, 0]} b={[600, 12]} series="lib-c4" width={2.5} />
            <Seg c={c} a={[700, 0]} b={[700, 12]} series="lib-c4" width={2.5} dashed />
            <Seg c={c} a={[300, 4]} b={[600, 4]} dashed />
            <Seg c={c} a={[300, 6]} b={[600, 6]} dashed />
            <Seg c={c} a={[300, 2]} b={[700, 2]} dashed />
            <Arr c={c} from={[600, 4.15]} to={[600, 5.85]} series="lib-ink" width={2.5} />
            <Arr c={c} from={[603, 3.8]} to={[697, 2.2]} series="lib-ink" width={2.5} />
            <ChartMarker c={c} at={[600, 4]} series="lib-c1" size={6} />
            <ChartMarker c={c} at={[600, 6]} series="lib-c2" size={6} />
            <ChartMarker c={c} at={[700, 2]} series="lib-c1" size={6} />
            {[4, 6, 2].map((v) => (
              <Lbl key={v} c={c} at={[300, v]} dx={6} dy={-5} size={11} bold>
                {v}
              </Lbl>
            ))}
            <Lbl c={c} at={[400, 8]} dx={8} dy={-8} size={11} series="lib-c1" bold>
              Md, Y = 1600
            </Lbl>
            <Lbl c={c} at={[400, 10]} dx={8} dy={-8} size={11} series="lib-c2" bold>
              Md, Y = 1800
            </Lbl>
            <Lbl c={c} at={[600, 11.4]} dx={5} size={11} bold>
              M = 600
            </Lbl>
            <Lbl c={c} at={[700, 10.2]} dx={5} size={11} bold>
              M = 700
            </Lbl>
            <Lbl c={c} at={[600, 4]} dx={-9} dy={17} anchor="end" size={11} bold>
              E
            </Lbl>
            <Lbl c={c} at={[600, 6]} dx={-9} dy={-9} anchor="end" size={11} bold>
              E1
            </Lbl>
            <Lbl c={c} at={[700, 2]} dx={9} dy={-9} size={11} bold>
              E2
            </Lbl>
            {!narrow(c, 430) ? (
              <g>
                <Lbl c={c} at={[600, 5]} dx={-8} dy={4} anchor="end" size={11} bold>
                  income rises
                </Lbl>
                <Lbl c={c} at={[650, 3]} dx={8} dy={16} size={11} bold>
                  money supply rises
                </Lbl>
              </g>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Money demand Md at income Y = 1600' },
          { series: 'lib-c2', text: 'Money demand Md at income Y = 1800' },
          { series: 'lib-c4', text: 'Money supply: M = 600 (solid), M = 700 (dashed)' },
        ]}
      />
      <Reading items={['E = (600, 4). Arrow E → E1: income rises to 1800, demand shifts right, i = 6. Arrow E → E2: money supply rises to 700, i = 2. Dashed lines read the interest rates 4, 6 and 2 off the vertical axis.']} />
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82Fig() {
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="The LM curve collects every combination of output and interest rate at which the money market clears."
      note="Each point of an LM line is a money-market equilibrium from Figure 8.1. Moving right along the line, higher income raises money demand and the interest rate must rise; a larger money supply lowers the whole line."
    >
      <ChartPlot
        x={[1200, 2000]}
        y={[0, 8]}
        xTicks={(w) => (w < 380 ? [1200, 1600, 2000] : ticks(1200, 2000, 100))}
        yTicks={ticks(0, 8, 1)}
        xFormat={fmtInt}
        yFormat={String}
        xLabel="output Y"
        yLabel="interest rate i (percent)"
        height={plotHeight}
        label="LM curves. For M = 600, i = 0.01 Y − 12 runs from (1200, 0) through (1600, 4) and (1800, 6) to (2000, 8). For M = 700, i = 0.01 Y − 14 runs from (1400, 0) through (1600, 2) and (1800, 4) to (2000, 6): a larger money supply lowers the line by 2 points at every Y. Points E = (1600, 4) and E1 = (1800, 6) are on LM(600), E2 = (1600, 2) on LM(700). A slope triangle between Y = 1600 and 1800 has legs 200 and 2."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <Ln c={c} f={(Y) => lmRate(BASE8, Y)} x0={1200} x1={2000} series="lib-c1" width={2.75} />
              <Ln c={c} f={(Y) => lmRate({ ...BASE8, M: 700 }, Y)} x0={1200} x1={2000} series="lib-c2" width={2.75} dashed />
              <Seg c={c} a={[1600, 4]} b={[1800, 4]} series="lib-ink" width={1.5} />
              <Seg c={c} a={[1800, 4]} b={[1800, 6]} series="lib-ink" width={1.5} />
              <Arr c={c} from={[1600, 3.85]} to={[1600, 2.15]} series="lib-ink" width={2.25} />
              <ChartMarker c={c} at={[1600, 4]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[1800, 6]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[1600, 2]} series="lib-c2" size={6} />
              <Lbl c={c} at={[1600, 4]} dx={-9} dy={-9} anchor="end" size={11} bold>
                E
              </Lbl>
              <Lbl c={c} at={[1800, 6]} dx={-9} dy={-9} anchor="end" size={11} bold>
                E1
              </Lbl>
              <Lbl c={c} at={[1600, 2]} dx={9} dy={18} size={11} bold>
                E2
              </Lbl>
              <Lbl c={c} at={[1700, 4]} dy={-6} anchor="middle" size={11} bold>
                200
              </Lbl>
              <Lbl c={c} at={[1800, 5]} dx={8} dy={4} size={11} bold>
                2
              </Lbl>
              <Lbl c={c} at={[1300, 1]} dx={-4} dy={-8} anchor="end" size={11} series="lib-c1" bold>
                LM(600)
              </Lbl>
              <Lbl c={c} at={[1450, 0.5]} dx={8} dy={13} size={11} series="lib-c2" bold>
                LM(700)
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[1600, 2.6]} dx={-8} anchor="end" size={11} bold>
                    M up by 100:
                  </Lbl>
                  <Lbl c={c} at={[1600, 2.6]} dx={-8} dy={13} anchor="end" size={11} bold>
                    i falls 2 points
                  </Lbl>
                </g>
              ) : (
                <Lbl c={c} at={[1600, 3]} dx={-8} dy={4} anchor="end" size={11} bold>
                  −2
                </Lbl>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'LM(600): i = 0.01 Y − 12' },
          { series: 'lib-c2', text: 'LM(700): i = 0.01 Y − 14 (dashed)' },
        ]}
      />
      <Reading items={['The vertical arrow at Y = 1600 runs from i = 4 down to i = 2: a rise of 100 in M lowers i by 2 points at every Y. The slope triangle on LM(600) has legs 200 (across) and 2 (up): slope f₁/f₂ = 0.01.']} />
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const DEM = [
  { i: 2, Y: 1800, series: 'lib-c1' as const },
  { i: 4, Y: 1600, series: 'lib-c2' as const },
  { i: 6, Y: 1400, series: 'lib-c3' as const },
]

function F83Fig() {
  return (
    <Fig
      id="f8-3"
      number="8.3"
      title="Each interest rate gives one Keynesian-cross equilibrium; together they trace the IS curve."
      note="In the left panel demand is C + I + G at a given interest rate; each extra point of interest lowers investment by 25 and output by 4 × 25 = 100. The right panel plots those outputs against the interest rate."
    >
      <PanelGrid cols={2}>
        <Panel title="Keynesian cross at three interest rates">
          <EqualWrap maxWidth={equalMaxWidth(2400, 2400, 380, 76)}>
            <ChartPlot
              x={[0, 2400]}
              y={[0, 2400]}
              xTicks={[0, 1200, 2400]}
              yTicks={ticks(0, 2400, 800)}
              xFormat={fmtInt}
              yFormat={fmtInt}
              xLabel="output Y"
              yLabel="demand Z"
              height={equalHeight(2400, 2400, 76, 60)}
              label="Keynesian cross with the 45-degree line and three demand lines Z = 500 − 25 i + 0.75 Y: for i = 2, Z = 450 + 0.75 Y; for i = 4, Z = 400 + 0.75 Y; for i = 6, Z = 350 + 0.75 Y. They cross the 45-degree line at Y = 1800, 1600 and 1400, with dashed drop lines to the output axis."
            >
              {(c: ChartCtx) => {
                const wide = !narrow(c, 330)
                return (
                  <g>
                    <Ln c={c} f={(Y) => Y} x0={0} x1={2400} series="lib-c4" width={2} />
                    {DEM.map((d) => (
                      <g key={d.i}>
                        <Ln c={c} f={(Y) => 500 - 25 * d.i + 0.75 * Y} x0={0} x1={2400} series={d.series} width={2.5} />
                        <Seg c={c} a={[d.Y, 0]} b={[d.Y, d.Y]} dashed />
                        <ChartMarker c={c} at={[d.Y, d.Y]} series={d.series} size={5} />
                        <Lbl c={c} at={[d.Y, d.Y]} dx={9} dy={16} size={11} series={d.series} bold>
                          {wide ? `i = ${d.i}` : String(d.i)}
                        </Lbl>
                      </g>
                    ))}
                  </g>
                )
              }}
            </ChartPlot>
          </EqualWrap>
        </Panel>
        <Panel title="The IS curve">
          <ChartPlot
            x={[1200, 2000]}
            y={[0, 8]}
            xTicks={[1200, 1400, 1600, 1800, 2000]}
            yTicks={ticks(0, 8, 2)}
            xFormat={fmtInt}
            yFormat={String}
            xLabel="output Y"
            yLabel="interest rate i (percent)"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.8)))}
            label="The IS curve Y = 2000 − 100 i slopes down through the points (1800, 2), (1600, 4) and (1400, 6), the equilibrium outputs of the left panel at those interest rates, with dashed lines to both axes."
          >
            {(c: ChartCtx) => (
              <g>
                <Ln c={c} f={(Y) => (2000 - Y) / 100} x0={1200} x1={2000} series="lib-c1" width={2.75} />
                {DEM.map((d) => (
                  <g key={d.i}>
                    <Seg c={c} a={[d.Y, 0]} b={[d.Y, d.i]} dashed />
                    <Seg c={c} a={[1200, d.i]} b={[d.Y, d.i]} dashed />
                    <ChartMarker c={c} at={[d.Y, d.i]} series={d.series} size={6} />
                  </g>
                ))}
                <Lbl c={c} at={[1700, 3]} dx={10} dy={-6} size={11} series="lib-c1" bold>
                  IS
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'i = 2: Z = 450 + 0.75 Y, Y = 1800' },
          { series: 'lib-c2', text: 'i = 4: Z = 400 + 0.75 Y, Y = 1600' },
          { series: 'lib-c3', text: 'i = 6: Z = 350 + 0.75 Y, Y = 1400' },
          { series: 'lib-c4', text: '45-degree line Z = Y' },
        ]}
      />
      <Reading items={['Each coloured dot in the right panel has the output of the matching equilibrium in the left panel (1800, 1600, 1400) and the interest rate of its demand line (2, 4, 6). Each panel has its own dashed read-off lines.']} />
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

const SET_NOTE = 'Zero lower bound: the interest rate cannot fall further; extra money is held idle'

function I81Fig() {
  const [p, setP] = useState<IsLm>(BASE8)
  const [zlb, setZlb] = useState(true)
  const [acc, setAcc] = useState(false)
  const set = (k: keyof IsLm) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const s = useMemo(() => solveIsLm(p, { zlb, accommodate: acc }), [p, zlb, acc])
  const reset = () => {
    setP(BASE8)
    setZlb(true)
    setAcc(false)
  }
  const ok = s !== null && s.Y > 0
  const changed = ok && (Math.abs(s.dY) > 1e-9 || Math.abs(s.di) > 1e-9 || Math.abs(s.fixedRateY - BASE_Y) > 1e-9)
  const lm = (Y: number) => (acc ? BASE_I : lmRate(p, Y, zlb))
  const msgs: string[] = []
  if (s) {
    if (s.Y <= 0) msgs.push('Output would be negative: model not meaningful')
    else {
      if (s.regime === 'zlb') msgs.push(SET_NOTE)
      if (!zlb && s.i < 0 && s.regime === 'normal') msgs.push('i is below zero: not possible with cash available')
      if (s.moneyDemand < 0) msgs.push("Money demand negative: outside the linear model's range")
    }
  }
  const status = ok && s.regime === 'zlb' ? 'liquidity trap' : null
  return (
    <Fig
      id="i8-1"
      number="8.4"
      kind="Interactive"
      title="The IS-LM laboratory: move fiscal policy, money and confidence and see output and the interest rate respond."
      note="Faint lines show the baseline economy; solid lines your settings. The horizontal dashed arrow shows where output would go if the interest rate did not move; the gap to the actual equilibrium is crowding out."
    >
      <ChartPlot
        x={[0, 3000]}
        y={[-2, 12]}
        xTicks={(w) => (w < 380 ? ticks(0, 3000, 1000) : ticks(0, 3000, 500))}
        yTicks={ticks(-2, 12, 2)}
        xFormat={fmtInt}
        yFormat={(v) => num(v, 0)}
        xLabel="output Y"
        yLabel="interest rate i (percent)"
        height={(w) => Math.round(Math.min(460, Math.max(320, w * 0.78)))}
        label={`IS and LM curves. ${s && ok ? `Equilibrium: output ${f1(s.Y)}, interest rate ${f2(s.i)}.` : 'No equilibrium point is drawn.'} Faint lines: baseline IS Y = 2000 − 100 i and LM i = 0.01 Y − 12 with equilibrium (1600, 4).${zlb ? ' The band below zero is not attainable.' : ''}`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          const Yf = s?.fixedRateY ?? 0
          return (
            <g>
              {zlb ? <RectArea c={c} x0={0} y0={-2} x1={3000} y1={0} series="lib-c4" opacity={0.2} /> : null}
              {zlb ? (
                <Lbl c={c} at={[3000, -1]} dx={-6} dy={4} anchor="end" size={11} bold>
                  {wide ? 'not attainable' : 'i < 0'}
                </Lbl>
              ) : null}
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <Ln c={c} f={(Y) => isRate(BASE8, Y)} x0={0} x1={3000} series="lib-c4" width={1.75} opacity={0.6} />
              <Ln c={c} f={(Y) => lmRate(BASE8, Y, true)} x0={0} x1={3000} series="lib-c4" width={1.75} opacity={0.6} dashed />
              <ChartMarker c={c} at={[BASE_Y, BASE_I]} series="lib-c4" shape="ring" size={5} />
              {s ? <Ln c={c} f={(Y) => isRate(p, Y)} x0={0} x1={3000} series="lib-c1" width={2.75} /> : null}
              {s ? (
                <ClipBox c={c}>
                  <Trace pts={sample(lm, 0, 3000, 300)} c={c} series="lib-c2" width={2.75} />
                </ClipBox>
              ) : null}
              {ok && changed && Yf > 0 && Yf <= 3000 ? (
                <g>
                  <Arr c={c} from={[BASE_Y, BASE_I]} to={[Yf, BASE_I]} series="lib-c3" width={2} dashed />
                  <ChartMarker c={c} at={[Yf, BASE_I]} series="lib-c3" shape="ring" size={5} />
                  <Lbl c={c} at={[Yf, BASE_I]} dx={0} dy={-11} anchor="middle" size={11} series="lib-c3" bold>
                    F
                  </Lbl>
                </g>
              ) : null}
              {ok ? (
                <g>
                  <Seg c={c} a={[s.Y, Math.min(0, s.i)]} b={[s.Y, s.i]} dashed />
                  <Seg c={c} a={[0, s.i]} b={[s.Y, s.i]} dashed />
                  <ChartMarker c={c} at={[s.Y, s.i]} series="lib-c1" size={6} />
                  <Lbl c={c} at={[s.Y, s.i]} dx={9} dy={-9} size={11} bold>
                    {changed ? 'E′' : 'E'}
                  </Lbl>
                </g>
              ) : null}
              {changed ? (
                <Lbl c={c} at={[BASE_Y, BASE_I]} dx={-9} dy={-9} anchor="end" size={11} series="lib-c4" bold>
                  E0
                </Lbl>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'IS curve (your settings)' },
          { series: 'lib-c2', text: acc ? 'LM: interest rate held at 4' : 'LM curve (your settings)' },
          { series: 'lib-c3', text: 'F: output if the interest rate stayed at 4 (hollow dot)' },
          { series: 'lib-c4', text: 'Faint: baseline IS (solid), LM (dashed), E0 = (1600, 4)' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <StrictSliderField name="G" label="Government spending G" unit="billions" value={p.G} min={0} max={800} step={10} format={fmtInt} onChange={set('G')} />
          <StrictSliderField name="T" label="Taxes T" unit="billions" value={p.T} min={0} max={800} step={10} format={fmtInt} onChange={set('T')} />
          <fieldset disabled={acc} className="m-0 min-w-0 border-0 p-0 disabled:opacity-60">
            <StrictSliderField name="M" label={acc ? 'Money supply M (set by the central bank)' : 'Money supply M'} unit="billions" value={p.M} min={200} max={1200} step={10} format={fmtInt} onChange={set('M')} />
          </fieldset>
          <StrictSliderField name="c0" label="Autonomous consumption c0" unit="billions" value={p.c0} min={0} max={400} step={10} format={fmtInt} onChange={set('c0')} />
          <StrictSliderField name="Ibar" label="Autonomous investment Ibar" unit="billions" value={p.Ibar} min={0} max={300} step={10} format={fmtInt} onChange={set('Ibar')} />
          <StrictSliderField name="d2" label="Interest sensitivity of investment d2" value={p.d2} min={5} max={60} step={1} format={fmtInt} onChange={set('d2')} />
          <StrictSliderField name="f2" label="Interest sensitivity of money demand f2" value={p.f2} min={10} max={500} step={5} format={fmtInt} onChange={set('f2')} />
        </ControlGrid>
        <OnOff label="Zero lower bound" value={zlb} onChange={setZlb} />
        <OnOff label="Central bank holds i at 4 (accommodation)" value={acc} onChange={setAcc} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" aria-live="polite">
        {msgs.map((m) => (
          <p key={m} role={m.startsWith('Output') ? 'alert' : undefined} style={{ color: ACCENT }}>
            {m}
          </p>
        ))}
        {status ? <p className="text-ink-muted">Liquidity trap: money no longer moves output, fiscal policy has no crowding out.</p> : null}
        {acc ? <p className="text-ink-muted">Accommodation: the central bank supplies whatever money keeps i at 4, so there is no crowding out.</p> : null}
      </div>
      {s ? (
        <StatGrid cols={3}>
          <Stat label="Output Y" value={ok ? f1(s.Y) : '—'} emphasis />
          <Stat label="Interest rate i" value={ok ? f2(s.i) : '—'} />
          <Stat label="Consumption C" value={ok ? f1(s.C) : '—'} />
          <Stat label="Investment I" value={ok ? f1(s.I) : '—'} />
          <Stat label="Government spending G" value={f1(s.G)} />
          <Stat label="Money demand 0.5 Y − f2 i" value={ok ? f1(s.moneyDemand) : '—'} />
          <Stat label="dY/dG" value={f2(s.dYdG)} sub={status ?? undefined} />
          <Stat label="dY/dT" value={f2(s.dYdT)} sub={status ?? undefined} />
          <Stat label="dY/dM" value={s.dYdM === null ? '—' : f2(s.dYdM)} sub={status ?? (acc ? 'money adjusts to hold i' : undefined)} />
          <Stat label="Fixed-rate multiplier k" value={f2(s.k)} />
          <Stat label="Crowding-out share" value={`${f1(s.crowdingShare * 100)}%`} />
          <Stat label="Change in Y, change in i" value={ok ? `${snum(s.dY, 1)}, ${snum(s.di, 2)}` : '—'} />
          <Stat label="Fixed-rate effect k(A − 4 d2) − 1600" value={f1(s.fixedRateEffect)} />
          <Stat label="Crowded-out output" value={ok ? f1(s.crowdedOut) : '—'} />
          {acc && s.mNeeded !== null ? <Stat label="Money supply needed" value={ok ? f1(s.mNeeded) : '—'} /> : null}
          <Stat label="Check C + I + G = Y" value={ok ? (s.identity ? '✓' : '✗') : '—'} />
        </StatGrid>
      ) : null}
    </Fig>
  )
}
