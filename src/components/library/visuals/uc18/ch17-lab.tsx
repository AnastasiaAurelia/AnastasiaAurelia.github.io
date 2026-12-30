import { useEffect, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ChartMarker, Fig, HRule, Key, Lbl, Panel, PanelGrid, Seg, Trace, VRule, XDrag, narrow, num, sample, ticks } from './shared'
import { AT_STEADY_TOL, GAP_LIMIT, SOLOW_BASE, SWITCH_BASE, SWITCH_PRE, SWITCH_T, cStar, cStarOfS, investment, kPath, kStar, output, periodsToCloseGap, required, solveSwitch, yGrowth, yStar, type Solow, type Switch } from './math-ch17'

const T = 60
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))
const f3 = (v: number) => num(v, 3)
const f2 = (v: number) => num(v, 2)

/* ───────────────────────── i17-1: steady state and convergence ───────────────────────── */

export function I171Fig() {
  const [p, setP] = useState<Solow>(SOLOW_BASE)
  const [k0, setK0] = useState(1)
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(false)
  const running = playing && t < T
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setT((v) => Math.min(T, v + 1)), 250)
    return () => clearInterval(id)
  }, [running])
  const set = (k: keyof Solow) => (v: number) => setP((q) => ({ ...q, [k]: v }))

  const ks = kStar(p)
  const path = kPath(p, k0, T)
  const kt = path[t]
  const atSteady = Math.abs(k0 - ks) <= AT_STEADY_TOL
  const periods = periodsToCloseGap(p, k0)
  const xMax = Math.ceil(Math.max(10, 1.25 * ks, 1.25 * k0) / 5) * 5
  const yMaxLeft = Math.max(output(p, xMax), 1) * 1.05
  const yHi = Math.max(k0, ks, ...path) * 1.1
  const reset = () => {
    setP(SOLOW_BASE)
    setK0(1)
    setT(0)
    setPlaying(false)
  }
  return (
    <Fig
      id="i17-1"
      number="17.3"
      kind="Interactive"
      title="Explore how the saving rate, depreciation and population growth set the steady state, and watch capital per worker converge."
      note="Move the sliders and see the intersection of the curve and the line shift; the path on the right always approaches k* from the side on which it starts and never crosses it."
    >
      <PanelGrid cols={2}>
        <Panel title="Solow diagram">
          <ChartPlot
            x={[0, xMax]}
            y={[0, yMaxLeft]}
            xTicks={(w) => niceTicks(0, xMax, w < 380 ? 3 : 5)}
            yTicks={niceTicks(0, yMaxLeft, 4)}
            xFormat={(v) => num(v, 0)}
            yFormat={(v) => num(v, 1)}
            xLabel="capital per worker k"
            yLabel="per worker"
            height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.85)))}
            label={`Solow diagram for α = ${f2(p.alpha)}, s = ${f2(p.s)}, δ = ${f2(p.delta)}, g = ${num(p.g, 3)}: the steady state is k* = ${f3(ks)} where investment equals required investment. The initial capital per worker is ${num(k0, 1)}; the current capital per worker k(${t}) is ${f3(kt)}.`}
          >
            {(c: ChartCtx) => {
              const small = narrow(c, 430)
              return (
                <g>
                  <Trace pts={sample((k) => output(p, k), 0, xMax)} c={c} series="lib-c1" width={1.5} />
                  <Trace pts={sample((k) => investment(p, k), 0, xMax)} c={c} series="lib-c2" width={2.75} />
                  <Trace pts={sample((k) => required(p, k), 0, xMax, 2)} c={c} series="lib-c3" width={2.75} />
                  <Seg c={c} a={[ks, investment(p, ks)]} b={[ks, 0]} dashed series="lib-c4" width={1.5} />
                  {ks <= xMax ? <ChartMarker c={c} at={[ks, investment(p, ks)]} series="lib-c4" size={6} /> : null}
                  <Seg c={c} a={[kt, 0]} b={[kt, investment(p, kt)]} dotted series="lib-c1" width={1.5} />
                  <ChartMarker c={c} at={[kt, 0]} series="lib-c1" shape="diamond" size={5} />
                  <XDrag c={c} domain={[0, xMax]} value={k0} step={0.1} onChange={(v) => setK0(clamp(v, 0.1, 20))} y={c.sy(0)} label="Initial capital per worker k0" series="lib-c1" format={(v) => num(v, 1)} />
                  <Lbl c={c} at={[ks, investment(p, ks)]} dx={7} dy={-9} size={11} series="lib-c4" bold>
                    {small ? 'k*' : `k* = ${f3(ks)}`}
                  </Lbl>
                  <Lbl c={c} at={[xMax, output(p, xMax)]} dx={-5} dy={15} anchor="end" size={11} series="lib-c1" bold>
                    y
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'output y (thin); dot on the axis: drag it to set k0' },
              { series: 'lib-c2', text: 'investment s k^α' },
              { series: 'lib-c3', text: 'required (δ + g) k' },
              { series: 'lib-c4', text: 'steady state k*' },
            ]}
          />
        </Panel>
        <Panel title="Capital per worker over time">
          <ChartPlot
            x={[0, T]}
            y={[0, yHi]}
            xTicks={(w) => (w < 380 ? [0, 20, 40, 60] : ticks(0, 60, 10))}
            yTicks={niceTicks(0, yHi, 4)}
            xFormat={String}
            yFormat={(v) => num(v, 1)}
            xLabel="period t"
            yLabel="capital per worker k(t)"
            height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.85)))}
            label={`Capital per worker k(t) for t = 0 to 60, starting at ${num(k0, 1)} and approaching the dashed line k* = ${f3(ks)} from ${k0 < ks ? 'below' : k0 > ks ? 'above' : 'it, already there'}. At period ${t} it is ${f3(kt)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={ks} series="lib-c4" width={1.75} />
                <Trace pts={path.map((k, i) => [i, k] as [number, number])} c={c} series="lib-c1" width={2.5} />
                <VRule c={c} x={t} series="muted" dotted dashed={false} width={1.25} />
                <ChartMarker c={c} at={[t, kt]} series="lib-c1" size={5.5} />
                <Lbl c={c} at={[T, ks]} dx={-4} dy={k0 > ks ? 14 : -7} anchor="end" size={11} series="lib-c4" bold>
                  k* = {f3(ks)}
                </Lbl>
              </g>
            )}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'k(t); marker at the current period' },
              { series: 'lib-c4', text: 'k* (dashed)' },
            ]}
          />
        </Panel>
      </PanelGrid>
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Capital exponent α" value={p.alpha} min={0.1} max={0.9} step={0.01} format={f2} onChange={set('alpha')} />
          <SliderField label="Saving rate s" value={p.s} min={0.01} max={0.99} step={0.01} format={f2} onChange={set('s')} />
          <SliderField label="Depreciation δ" value={p.delta} min={0.01} max={0.3} step={0.01} format={f2} onChange={set('delta')} />
          <SliderField label="Population growth g" value={p.g} min={0} max={0.1} step={0.005} format={(v) => num(v, 3)} onChange={set('g')} />
          <SliderField label="Initial capital k0" value={k0} min={0.1} max={20} step={0.1} format={(v) => num(v, 1)} onChange={setK0} />
        </ControlGrid>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={running}
            onClick={() => {
              if (running) setPlaying(false)
              else {
                if (t >= T) setT(0)
                setPlaying(true)
              }
            }}
            className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink"
          >
            {running ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false)
              setT((v) => Math.min(T, v + 1))
            }}
            className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink"
          >
            Step
          </button>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        <p>
          period t = {t} of {T}
        </p>
        {atSteady ? <p className="font-semibold">already at the steady state</p> : null}
      </div>
      <StatGrid cols={3}>
        <Stat label="Steady state k*" value={f3(ks)} emphasis />
        <Stat label="Output y* = k*^α" value={f3(yStar(p))} />
        <Stat label="Consumption c* = (1 − s) y*" value={f3(cStar(p))} />
        <Stat label="Required investment (δ + g) k*" value={f3((p.delta + p.g) * ks)} />
        <Stat label={`Capital k(${t})`} value={f3(kt)} />
        <Stat label={`Output y(${t})`} value={f3(output(p, kt))} />
        <Stat label="Growth of y(t)" value={`${f2(100 * yGrowth(p, kt))}%`} />
        <Stat label="Periods to close 90% of the gap" value={atSteady ? '0 periods' : periods === null ? `more than ${GAP_LIMIT} periods` : `${periods}`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i17-2: a change in the saving rate ───────────────────────── */

export function I172Fig() {
  const [s, setS] = useState<Switch>(SWITCH_BASE)
  const set = (k: keyof Switch) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const r = solveSwitch(s)
  const pre: [number, number][] = [
    [-SWITCH_PRE, r.cOld],
    [0, r.cOld],
  ]
  const line: [number, number][] = [[0, r.cOld], ...r.c.map((v, i) => [i, v] as [number, number])]
  const lo = Math.min(r.minC, r.cOld, r.cNew)
  const hi = Math.max(r.c0, r.cOld, r.cNew, ...r.c)
  const yLo = Math.max(0, lo - 0.1 * (hi - lo) - 0.05)
  const yHi = hi + 0.1 * (hi - lo) + 0.05
  const curveMax = cStarOfS(s.alpha, s.delta, s.g, s.alpha)
  const alpha = s.alpha
  const firstText =
    r.same
      ? 'no change'
      : r.firstKind === 'never'
        ? 'never'
        : r.firstKind === 'from0'
          ? 'from t = 0'
          : r.firstKind === 'later'
            ? 'later than period 60'
            : String(r.first)
  const transientUp = r.firstKind === 'never' && r.c0 > r.cOld + 1e-12
  return (
    <Fig
      id="i17-2"
      number="17.6"
      kind="Interactive"
      title="Change the saving rate and follow consumption per worker through the transition, not just at the new steady state."
      note="The path is computed period by period from the law of motion; the vertical jump at t = 0 is the immediate effect of the saving rate on consumption, and the slow drift afterwards is capital accumulation or run-down."
    >
      <PanelGrid cols={2}>
        <Panel title="Consumption per worker c(t)">
          <ChartPlot
            x={[-SWITCH_PRE, SWITCH_T]}
            y={[yLo, yHi]}
            xTicks={(w) => (w < 380 ? [0, 20, 40, 60] : [-5, 0, 10, 20, 30, 40, 50, 60])}
            yTicks={niceTicks(yLo, yHi, 5)}
            xFormat={String}
            yFormat={(v) => num(v, 1)}
            xLabel="period t (saving rate switches at t = 0)"
            yLabel="consumption per worker"
            height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.85)))}
            label={`Consumption per worker before and after the saving rate changes from ${f2(s.sOld)} to ${f2(s.sNew)} at t = 0. It is flat at the old steady-state level ${f3(r.cOld)} until t = 0, jumps to ${f3(r.c0)} at t = 0 and then moves towards the new steady-state level ${f3(r.cNew)}. Its minimum over the horizon is ${f3(r.minC)}.`}
          >
            {(c: ChartCtx) => {
              const small = narrow(c, 430)
              return (
                <g>
                  <HRule c={c} y={r.cOld} series="lib-c3" dashed={false} dotted width={1.75} />
                  <HRule c={c} y={r.cNew} series="lib-c4" width={1.75} />
                  <Trace pts={pre} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={line} c={c} series="lib-c1" width={2.5} />
                  <VRule c={c} x={0} y0={yLo} series="muted" dotted dashed={false} width={1} />
                  <ChartMarker c={c} at={[0, r.c0]} series="lib-c1" size={5} />
                  <Lbl c={c} at={[SWITCH_T, r.cOld]} dx={-4} dy={r.cOld < r.cNew ? 14 : -7} anchor="end" size={11} series="lib-c3" bold>
                    {small ? 'old' : `old steady state ${f3(r.cOld)}`}
                  </Lbl>
                  <Lbl c={c} at={[SWITCH_T, r.cNew]} dx={-4} dy={r.cOld < r.cNew ? -7 : 14} anchor="end" size={11} series="lib-c4" bold>
                    {small ? 'new' : `new steady state ${f3(r.cNew)}`}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'c(t) = (1 − s_new) k(t)^α' },
              { series: 'lib-c3', text: 'old steady-state consumption (dotted)' },
              { series: 'lib-c4', text: 'new steady-state consumption (dashed)' },
            ]}
          />
        </Panel>
        <Panel title="Steady-state consumption c*(s)">
          <ChartPlot
            x={[0, 1]}
            y={[0, curveMax * 1.1]}
            xTicks={ticks(0, 1, 0.25)}
            yTicks={niceTicks(0, curveMax * 1.1, 4)}
            xFormat={(v) => num(v, 2)}
            yFormat={(v) => num(v, 1)}
            xLabel="saving rate s"
            yLabel="c*(s)"
            height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.85)))}
            label={`Steady-state consumption per worker against the saving rate, peaking at s = α = ${f2(alpha)} with value ${f3(curveMax)}. Markers: old saving rate ${f2(s.sOld)} (c* = ${f3(r.cOld)}), new saving rate ${f2(s.sNew)} (c* = ${f3(r.cNew)}), and the golden rule s = ${f2(alpha)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={sample((x) => cStarOfS(s.alpha, s.delta, s.g, x), 0.001, 0.999, 200)} c={c} series="muted" width={2.25} />
                <VRule c={c} x={alpha} series="lib-c4" width={1.5} />
                <ChartMarker c={c} at={[alpha, curveMax]} series="lib-c4" size={5} />
                <ChartMarker c={c} at={[s.sOld, r.cOld]} series="lib-c3" size={5.5} />
                <ChartMarker c={c} at={[s.sNew, r.cNew]} series="lib-c1" shape="diamond" size={4.5} />
                <Lbl c={c} at={[alpha, curveMax]} dx={alpha > 0.6 ? -8 : 8} dy={-8} anchor={alpha > 0.6 ? 'end' : 'start'} size={11} series="lib-c4" bold>
                  s = α
                </Lbl>
              </g>
            )}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c3', text: 's_old (circle)' },
              { series: 'lib-c1', text: 's_new (diamond)' },
              { series: 'lib-c4', text: 'golden rule s = α' },
            ]}
          />
        </Panel>
      </PanelGrid>
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Old saving rate s_old" value={s.sOld} min={0.05} max={0.95} step={0.01} format={f2} onChange={set('sOld')} />
          <SliderField label="New saving rate s_new" value={s.sNew} min={0.05} max={0.95} step={0.01} format={f2} onChange={set('sNew')} />
          <SliderField label="Capital exponent α" value={s.alpha} min={0.2} max={0.8} step={0.01} format={f2} onChange={set('alpha')} />
          <SliderField label="Depreciation δ" value={s.delta} min={0.01} max={0.3} step={0.01} format={f2} onChange={set('delta')} />
          <SliderField label="Population growth g" value={s.g} min={0} max={0.1} step={0.005} format={(v) => num(v, 3)} onChange={set('g')} />
        </ControlGrid>
        <ResetButton onClick={() => setS(SWITCH_BASE)} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        {r.same ? <p>no change: the saving rate does not move, so consumption stays flat</p> : null}
        {r.firstKind === 'never' && !r.same ? <p>the new steady state is not above the old one: consumption never settles above the old level</p> : null}
        {transientUp ? <p>consumption is above the old level for a while, but only temporarily</p> : null}
      </div>
      <StatGrid cols={3}>
        <Stat label="Golden rule s = α" value={f2(alpha)} />
        <Stat label="c* at s_old" value={f3(r.cOld)} />
        <Stat label="c* at s_new" value={f3(r.cNew)} emphasis />
        <Stat label="Consumption at t = 0" value={f3(r.c0)} />
        <Stat label="First period above the old level" value={firstText} />
        <Stat label="Minimum of c(t), t = 0 to 60" value={f3(r.minC)} />
      </StatGrid>
    </Fig>
  )
}
