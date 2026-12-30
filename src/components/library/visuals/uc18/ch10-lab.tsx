import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton } from '../uc13/draw'
import { OnOff } from '../uc13/shared'
import { ACCENT, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Trace, VRule, narrow, pnum as num, sample, ticks } from './shared'
import { BASE10, LABOR, derive, isRate10, lmRate10, nextPe, runToMedium, shortRun, zlbPrice, type Econ, type ShortRun, type SolveResult } from './math-ch10'

const hStrip = (w: number): number => Math.round(Math.min(300, Math.max(240, w * 0.8)))
const chartHeight = (w: number): number => Math.round(Math.min(360, Math.max(280, w * 0.8)))

/** One small time-series chart: values at t = 0..n. */
function Strip({ title, ys, series, fmt, label, digits }: { title: string; ys: number[]; series: ChartColour; fmt: (v: number) => string; label: string; digits: number }) {
  const lo = Math.min(...ys)
  const hi = Math.max(...ys)
  const pad = hi - lo < 1e-9 ? Math.max(0.5, Math.abs(hi) * 0.02) : (hi - lo) * 0.15
  const dom: [number, number] = [lo - pad, hi + pad]
  const tmax = Math.max(4, ys.length - 1)
  const step = Math.max(1, Math.ceil(tmax / 4))
  return (
    <Panel title={title}>
      <ChartPlot x={[-0.2, tmax + 0.2]} y={dom} xTicks={ticks(0, tmax, step)} yTicks={niceTicks(dom[0], dom[1], 4)} xFormat={String} yFormat={(v) => num(v, digits)} xLabel="period t" height={hStrip} label={label}>
        {(c) => (
          <g>
            <Trace pts={ys.map((y, t) => [t, y] as [number, number])} c={c} series={series} width={2.25} />
            {ys.length <= 40 ? ys.map((y, t) => <ChartMarker key={t} c={c} at={[t, y]} series={series} size={t === ys.length - 1 ? 5 : 3} />) : <ChartMarker c={c} at={[ys.length - 1, ys[ys.length - 1]]} series={series} size={5} />}
            <Lbl c={c} at={[ys.length - 1, ys[ys.length - 1]]} dx={ys.length - 1 > tmax / 2 ? -7 : 7} dy={-9} anchor={ys.length - 1 > tmax / 2 ? 'end' : 'start'} size={11} series={series} bold>
              {fmt(ys[ys.length - 1])}
            </Lbl>
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

const pct = (v: number): string => `${num(v * 100, 2)}%`

export function I101Fig() {
  const [p, setP] = useState<Econ>(BASE10)
  const [lambda, setLambda] = useState(1)
  const [floor, setFloor] = useState(true)
  const [pes, setPes] = useState<number[]>([1])
  const reset = () => {
    setP(BASE10)
    setLambda(1)
    setFloor(true)
    setPes([1])
  }
  const set = (k: keyof Econ) => (v: number) => {
    setP((q) => ({ ...q, [k]: v }))
    setPes([1])
  }
  const d = derive(p)
  const base = useMemo(() => derive(BASE10), [])
  const states: SolveResult[] = useMemo(() => pes.map((Pe) => shortRun(p, Pe, floor)), [p, pes, floor])
  const last = states[states.length - 1]
  const cur: ShortRun | null = last.ok ? last.v : null
  const okStates: ShortRun[] = states.flatMap((s) => (s.ok ? [s.v] : []))
  const medium = d.Pstar !== null && d.gap > 0
  const Pe = pes[pes.length - 1]
  const step = () => {
    if (!cur) return
    const nx = nextPe(Pe, cur.P, lambda)
    if (Number.isFinite(nx) && Math.abs(nx) < 1e9) setPes((q) => [...q, nx])
  }
  const run = () => {
    const more = runToMedium(p, floor, lambda, Pe)
    if (more.length) setPes((q) => [...q, ...more])
  }
  const pz = floor && d.Yz < LABOR ? zlbPrice(p, d) : null
  const bindsNever = floor && d.Yz >= LABOR && d.gap > 0
  const blockMsg = d.gap <= 0 ? 'Demand exceeds the labor force: model not meaningful' : last.ok ? null : last.reason === 'negative' ? 'Output is negative: model not meaningful' : 'Output cannot exceed the labor force'
  const iNeg = cur !== null && cur.i < 0 && !floor

  const lmEff = (Pp: number) => (Y: number) => {
    const v = lmRate10(p.M, Pp, Y)
    return floor ? Math.max(0, v) : v
  }
  const adMain = (from: number, to: number) => sample((P) => d.a + d.b / P, from, to, 200).map(([P, Y]) => [Y, P] as [number, number])
  const baseAd = sample((P) => base.a + base.b / P, 0.3, 2.2, 200).map(([P, Y]) => [Y, P] as [number, number])
  const asLine = (k: number, Pe0: number) => sample((Y) => (Y < LABOR ? (k * Pe0) / (LABOR - Y) : NaN), 1700, 1999.5, 300)

  const label = cur
    ? `AS-AD and IS-LM at period ${pes.length - 1}: expected price ${num(Pe, 4)}, price ${num(cur.P, 4)}, output ${num(cur.Y, 2)}, interest rate ${num(cur.i, 3)}. Natural output ${num(d.Yn, 2)}. Faint curves show the baseline economy.`
    : `No equilibrium is displayed. ${blockMsg ?? ''}`

  return (
    <Fig
      id="i10-1"
      number="10.3"
      kind="Interactive"
      title="The AS-AD laboratory: hit the economy with a shock, see the short run, then step through the adjustment of expectations to the medium run."
      note="Faint curves show the baseline economy; solid ones your settings. Step to move the expected price toward the actual price; the dots show the path, which ends where AS crosses AD at the natural level of output."
    >
      <PanelGrid cols={2}>
        <Panel title="AS-AD">
          <ChartPlot x={[1700, 2000]} y={[0.5, 1.6]} xTicks={(w) => (w < 380 ? [1700, 1850, 2000] : ticks(1700, 2000, 100))} yTicks={ticks(0.5, 1.6, 0.1).filter((_, n) => n % 2 === 0)} xFormat={String} yFormat={(v) => num(v, 1)} xLabel="output Y" yLabel="price level P" height={chartHeight} label={label}>
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={baseAd} c={c} series="lib-c4" width={1.75} opacity={0.5} />
                  <Trace pts={asLine(base.k, 1)} c={c} series="lib-c4" width={1.75} opacity={0.5} />
                </ClipBox>
                <VRule c={c} x={base.Yn} series="lib-c4" width={1.25} />
                {d.gap > 0 ? (
                  <g>
                    <ClipBox c={c}>
                      <Trace pts={pz === null ? adMain(0.3, 2.2) : adMain(pz, 2.2)} c={c} series="lib-c1" width={2.5} />
                      {pz !== null ? <Trace pts={[[d.Yz, 0], [d.Yz, pz]]} c={c} series="lib-c1" width={4.5} /> : null}
                      <Trace pts={asLine(d.k, Pe)} c={c} series="lib-c3" width={2.5} />
                      {okStates.slice(0, -1).map((s, n) => (
                        <ChartMarker key={n} c={c} at={[s.Y, s.P]} series="lib-c3" size={3.5} />
                      ))}
                    </ClipBox>
                    {d.Yn !== base.Yn ? <VRule c={c} x={d.Yn} series="lib-c4" width={1.75} /> : null}
                    {cur ? <ChartMarker c={c} at={[cur.Y, cur.P]} series="lib-ink" size={6} /> : null}
                    {cur ? (
                      <Lbl c={c} at={[cur.Y, cur.P]} dx={cur.Y > 1900 ? -9 : 9} dy={-9} anchor={cur.Y > 1900 ? 'end' : 'start'} size={11} bold>
                        {`E${pes.length - 1}`}
                      </Lbl>
                    ) : null}
                  </g>
                ) : null}
                <Lbl c={c} at={[base.Yn, 1.6]} dx={5} dy={13} size={11} bold>
                  Yn
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="IS-LM">
          <ChartPlot x={[1700, 2000]} y={[-1, 8]} xTicks={(w) => (w < 380 ? [1700, 1850, 2000] : ticks(1700, 2000, 100))} yTicks={ticks(-1, 8, 1).filter((_, n) => n % 2 === 0)} xFormat={String} yFormat={String} xLabel="output Y" yLabel="interest rate i (percent)" height={chartHeight} label={label}>
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <ClipBox c={c}>
                  <Trace pts={[[1700, isRate10(BASE10, base, 1700)], [2000, isRate10(BASE10, base, 2000)]]} c={c} series="lib-c4" width={1.75} opacity={0.5} />
                  <Trace pts={sample((Y) => lmRate10(BASE10.M, 1, Y), 1700, 2000, 2)} c={c} series="lib-c4" width={1.75} opacity={0.5} />
                  {d.gap > 0 ? <Trace pts={[[1700, isRate10(p, d, 1700)], [2000, isRate10(p, d, 2000)]]} c={c} series="lib-c1" width={2.5} /> : null}
                  {cur ? <Trace pts={sample(lmEff(cur.P), 1700, 2000, 220)} c={c} series="lib-c2" width={2.5} /> : null}
                </ClipBox>
                {cur ? <ChartMarker c={c} at={[cur.Y, cur.i]} series="lib-ink" size={6} /> : null}
                {cur && !narrow(c, 360) ? (
                  <Lbl c={c} at={[cur.Y, cur.i]} dx={cur.Y > 1900 ? -9 : 9} dy={cur.i > 6 ? 16 : -9} anchor={cur.Y > 1900 ? 'end' : 'start'} size={11} bold>
                    {`E${pes.length - 1}`}
                  </Lbl>
                ) : null}
                <Lbl c={c} at={[1710, 7.2]} size={11} series="lib-c1" bold>
                  IS
                </Lbl>
                <Lbl c={c} at={[1995, 7.2]} anchor="end" size={11} series="lib-c2" bold>
                  LM
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'AD (thick vertical part where the zero bound binds), IS' },
          { series: 'lib-c3', text: 'AS for the current expected price; lighter dots: earlier periods' },
          { series: 'lib-c2', text: 'LM for the current price level' },
          { series: 'lib-c4', text: 'Baseline economy (faint) and natural output Y_n' },
        ]}
      />
      {okStates.length > 0 ? (
        <PanelGrid cols={3}>
          <Strip title="Output Y(t)" ys={okStates.map((s) => s.Y)} series="lib-c1" fmt={(v) => num(v, 1)} digits={0} label={`Output over periods 0 to ${okStates.length - 1}, now ${num(okStates[okStates.length - 1].Y, 2)}`} />
          <Strip title="Price level P(t)" ys={okStates.map((s) => s.P)} series="lib-c3" fmt={(v) => num(v, 3)} digits={3} label={`Price level over periods 0 to ${okStates.length - 1}, now ${num(okStates[okStates.length - 1].P, 4)}`} />
          <Strip title="Interest rate i(t)" ys={okStates.map((s) => s.i)} series="lib-c2" fmt={(v) => num(v, 2)} digits={1} label={`Interest rate over periods 0 to ${okStates.length - 1}, now ${num(okStates[okStates.length - 1].i, 3)}`} />
        </PanelGrid>
      ) : null}
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Autonomous consumption c0" unit="billions" value={p.c0} min={0} max={400} step={5} format={(v) => num(v, 0)} onChange={set('c0')} />
          <SliderField label="Government spending G" unit="billions" value={p.G} min={0} max={800} step={5} format={(v) => num(v, 0)} onChange={set('G')} />
          <SliderField label="Taxes T" unit="billions" value={p.T} min={0} max={800} step={5} format={(v) => num(v, 0)} onChange={set('T')} />
          <SliderField label="Autonomous investment Ibar" unit="billions" value={p.Ibar} min={0} max={300} step={5} format={(v) => num(v, 0)} onChange={set('Ibar')} />
          <SliderField label="Money supply M" unit="billions" value={p.M} min={200} max={1600} step={10} format={(v) => num(v, 0)} onChange={set('M')} />
          <SliderField label="Markup m" value={p.m} min={0.05} max={0.6} step={0.005} format={(v) => num(v, 3)} onChange={set('m')} />
          <SliderField label="Wage-setting term z" value={p.z} min={0.02} max={0.08} step={0.002} format={(v) => num(v, 3)} onChange={set('z')} />
          <SliderField label="Investment response to interest d2" value={p.d2} min={5} max={60} step={1} format={(v) => num(v, 0)} onChange={set('d2')} />
          <SliderField label="Expectation-adjustment speed lambda" value={lambda} min={0.1} max={1} step={0.05} format={(v) => num(v, 2)} onChange={setLambda} />
        </ControlGrid>
        <OnOff
          label="Zero lower bound on i"
          value={floor}
          onChange={(v) => {
            setFloor(v)
            setPes([1])
          }}
        />
        <div className="flex flex-wrap gap-2">
          <ActionButton onClick={step}>Step one period</ActionButton>
          <button type="button" onClick={run} disabled={!medium || !cur} className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-50">
            Run to medium run
          </button>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-2 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        {blockMsg ? <p style={{ color: ACCENT }}>{blockMsg}</p> : null}
        {d.gap > 0 && d.Pstar === null ? <p style={{ color: ACCENT }}>No medium-run equilibrium: demand exceeds the natural level at every price</p> : null}
        {cur?.bound ? (
          <p style={{ color: ACCENT }}>
            Zero lower bound binds: i = 0 and AD is vertical at Y = 4A = {num(d.Yz, 2)}. A lower price cannot lift output to {num(d.Yn, 2)}; each step only lowers the price.
          </p>
        ) : null}
        <p className="text-ink-muted">
          Expectation adjustment: each step closes {num(lambda * 100, 0)}% of the gap between the expected and the actual price (lambda = {num(lambda, 2)}).
        </p>
        {bindsNever ? <p className="text-ink-muted">Zero lower bound does not bind: AD never reaches the vertical segment</p> : null}
      </div>
      <StatGrid cols={4}>
        <Stat label="Period t" value={String(pes.length - 1)} />
        <Stat label="Expected price Pe" value={num(Pe, 4)} />
        <Stat label="Price P" value={cur ? num(cur.P, 4) : '—'} emphasis />
        <Stat label="Output Y" value={cur ? num(cur.Y, 2) : '—'} emphasis />
        <Stat label="Natural output Y_n" value={num(d.Yn, 2)} />
        <Stat label="Output gap Y − Y_n" value={cur ? num(cur.Y - d.Yn, 2) : '—'} />
        <Stat label="Interest rate i (percent)" value={cur ? num(cur.i, 3) : '—'} sub={iNeg ? 'below zero: not possible with cash available' : undefined} />
        <Stat label="Consumption C" value={cur ? num(cur.C, 2) : '—'} />
        <Stat label="Investment I" value={cur ? num(cur.I, 2) : '—'} />
        <Stat label="Private saving S" value={cur ? num(cur.S, 2) : '—'} />
        <Stat label="Unemployment u" value={cur ? pct(1 - cur.Y / LABOR) : '—'} />
        <Stat label="Natural rate u_n" value={pct(d.un)} />
        <Stat label="Real wage 1/(1 + m)" value={num(1 / (1 + p.m), 4)} />
        <Stat label="Convergence ratio r = k/(L − a)" value={d.r === null ? 'n/a' : num(d.r, 4)} />
        <Stat label="Medium-run price P*" value={d.Pstar === null ? 'no medium-run equilibrium' : num(d.Pstar, 4)} />
      </StatGrid>
    </Fig>
  )
}
