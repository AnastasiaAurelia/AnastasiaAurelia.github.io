import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StackBars } from './bars'
import { ACCENT, ChartMarker, ClipBox, Fig, HRule, Inactive, Key, Lbl, Panel, PanelGrid, Trace, VRule, pnum as num, psnum as snum, sample } from './shared'
import { DEFEND_LIMIT, MF_BASE, defendOrDevalue, isCurve, lmCurve, mfFlags, solveMf, uipE, type Mf, type Regime } from './math-ch13'

/* ───────────────────────── i13-1 ───────────────────────── */

interface Lab {
  regime: Regime
  G: number
  M: number
  Ystar: number
  Ee: number
  /** Foreign interest rate in percent. */
  istarPct: number
  Ebar: number
}
const LAB0: Lab = { regime: 'float', G: 200, M: 175, Ystar: 1000, Ee: 1, istarPct: 5, Ebar: 1 }
const toMf = (s: Lab): Mf => ({ G: s.G, M: s.M, Ystar: s.Ystar, Ee: s.Ee, istar: s.istarPct / 100, Ebar: s.Ebar })
const pctTick = (v: number): string => `${num(v * 100, 0)}%`
/** Axis bounds that grow (in steps of 5 points) only when the current point would fall outside the default range. */
const span = (lo: number, hi: number, v: number): [number, number] => [Math.min(lo, Math.floor(v * 20) / 20), Math.max(hi, Math.ceil(v * 20) / 20)]

export function I131Fig() {
  const [s, setS] = useState<Lab>(LAB0)
  const set = (k: keyof Lab) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const p = toMf(s)
  const sol = solveMf(s.regime, p)
  const base = useMemo(() => solveMf(s.regime, MF_BASE), [s.regime])
  const flags = mfFlags(sol)
  const peg = s.regime === 'fixed'
  const plot = flags.finite && !flags.negativeY
  const dY = sol.Y - base.Y
  const dM = sol.M - MF_BASE.M
  const isNow = (Y: number) => isCurve(s.regime, p, Y)
  const isBase = (Y: number) => isCurve(s.regime, MF_BASE, Y)
  const lmNow = (Y: number) => lmCurve(sol.M, Y)
  const lmBase = (Y: number) => lmCurve(MF_BASE.M, Y)
  const [iLo, iHi] = span(0, 0.15, plot ? sol.i : 0)
  const a = p.Ee / (1 + p.istar)
  const bars = [
    { x: 0, cat: 'C', value: sol.C },
    { x: 1, cat: 'I', value: sol.I },
    { x: 2, cat: 'G', value: sol.G },
    { x: 3, cat: 'NX', value: sol.NX },
  ]
  const fmtSigned = (v: number) => `${v < 0 ? '−' : ''}${num(Math.abs(v), 1)}`
  const inY = plot && sol.Y >= 700 && sol.Y <= 1300
  const reset = () => setS(LAB0)
  return (
    <Fig
      id="i13-1"
      number="13.3"
      kind="Interactive"
      title="A policy laboratory for the open economy: change G, M, foreign output or expectations under a float or a peg."
      note="Curves are drawn for the baseline economy of the chapter. Under a float the central bank sets M and the exchange rate follows from UIP; under a peg the exchange rate and interest rate are pinned and M adjusts. Change G, M or Y* under each regime and compare the change in Y."
    >
      <div className="mb-4">
        <Toggle
          label="Exchange-rate regime"
          value={s.regime}
          onChange={(v) => setS((q) => ({ ...q, regime: v as Regime }))}
          options={[
            { value: 'float', label: 'Floating' },
            { value: 'fixed', label: 'Fixed (peg)' },
          ]}
        />
      </div>
      <PanelGrid cols={2}>
        <Panel title="IS-LM in the (Y, i) plane">
          <ChartPlot
            x={[700, 1300]}
            y={[iLo, iHi]}
            xTicks={(w) => (w < 380 ? [700, 1000, 1300] : [700, 850, 1000, 1150, 1300])}
            yTicks={niceTicks(iLo, iHi, 5)}
            yFormat={pctTick}
            xLabel="output Y"
            yLabel="interest rate i"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.8)))}
            label={plot ? `IS and LM curves for the current settings (baseline in grey). Equilibrium: Y = ${num(sol.Y, 1)}, i = ${num(sol.i * 100, 2)}%.${peg ? ' Under the peg the interest rate is pinned by parity: a horizontal dashed line.' : ''}` : 'IS and LM curves; the equilibrium output is negative and is not drawn.'}
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample(isBase, 700, 1300, 2)} c={c} series="muted" width={1.25} />
                  <Trace pts={sample(lmBase, 700, 1300, 2)} c={c} series="muted" width={1.25} />
                  <Trace pts={sample(isNow, 700, 1300, 2)} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={sample(lmNow, 700, 1300, 2)} c={c} series="lib-c3" width={2.5} />
                </ClipBox>
                {peg && plot ? <HRule c={c} y={sol.i} series="lib-c4" width={1.75} /> : null}
                {inY && sol.i >= iLo && sol.i <= iHi ? <ChartMarker c={c} at={[sol.Y, sol.i]} series="lib-c2" size={6} /> : null}
                <Lbl c={c} at={[1290, isNow(1290)]} dx={0} dy={-8} anchor="end" size={11} series="lib-c1" bold>
                  IS
                </Lbl>
                <Lbl c={c} at={[710, lmNow(710)]} dx={4} dy={16} size={11} series="lib-c3" bold>
                  LM
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Uncovered interest parity in the (i, E) plane">
          <ChartPlot
            x={span(0, 0.15, plot ? sol.i : 0)}
            y={[0.7, 1.4]}
            xTicks={niceTicks(span(0, 0.15, plot ? sol.i : 0)[0], span(0, 0.15, plot ? sol.i : 0)[1], 4)}
            yTicks={[0.8, 1, 1.2, 1.4]}
            xFormat={pctTick}
            yFormat={(v) => num(v, 1)}
            xLabel="interest rate i"
            yLabel="exchange rate E"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.8)))}
            label={plot ? `UIP curve E = ${num(a, 4)} (1 + i). Current point: i = ${num(sol.i * 100, 2)}%, E = ${num(sol.E, 4)}.` : 'UIP curve; the current equilibrium is not drawn.'}
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample((i) => uipE(p.Ee, p.istar, i), iLo - 0.05, iHi + 0.05, 2)} c={c} series="lib-c4" width={2.5} />
                  <Trace pts={sample((i) => uipE(1, 0.05, i), iLo - 0.05, iHi + 0.05, 2)} c={c} series="muted" width={1.25} />
                </ClipBox>
                {plot && sol.E >= 0.7 && sol.E <= 1.4 ? <ChartMarker c={c} at={[sol.i, sol.E]} series="lib-c2" size={6} /> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'IS' },
          { series: 'lib-c3', text: peg ? 'LM at the forced money supply' : 'LM' },
          { series: 'lib-c4', text: peg ? 'UIP curve; dashed line: the pinned interest rate' : 'UIP curve E = a (1 + i)' },
          { series: 'lib-c2', text: 'Current equilibrium (grey: baseline)' },
        ]}
      />
      <Panel title="Components of Y: C, I, G and NX">
        {plot ? (
          <StackBars
            bars={bars.map((b) => ({ x: b.x, cat: b.cat, segs: [{ value: b.value, series: b.cat === 'NX' ? 'lib-c4' : b.cat === 'G' ? 'lib-c3' : 'lib-c1' }], top: fmtSigned(b.value) }))}
            domain={[-0.6, 3.6]}
            y={[Math.min(0, sol.NX, sol.I) * 1.3 - 20, Math.max(sol.C, sol.G, sol.I, sol.NX, 100) * 1.15]}
            yLabel="units of goods"
            height={260}
            barW={0.6}
            label={`Components of output: C = ${num(sol.C, 1)}, I = ${num(sol.I, 1)}, G = ${num(sol.G, 1)}, NX = ${num(sol.NX, 1)}.`}
          />
        ) : (
          <p className="text-sm leading-snug" style={{ color: ACCENT }}>
            output negative: outside the model's range
          </p>
        )}
      </Panel>
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Government spending G" value={s.G} min={100} max={300} step={5} format={(v) => num(v, 0)} onChange={set('G')} />
          <Inactive off={peg} onUse={() => setS((q) => ({ ...q, regime: 'float' }))}>
            <SliderField label="Money supply M" value={s.M} min={100} max={250} step={5} format={(v) => num(v, 0)} onChange={set('M')} hint={peg ? 'set by the market (changing it returns to a float)' : undefined} />
          </Inactive>
          <SliderField label="Foreign output Y*" value={s.Ystar} min={700} max={1300} step={10} format={(v) => num(v, 0)} onChange={set('Ystar')} />
          <SliderField label="Expected exchange rate E^e" value={s.Ee} min={0.8} max={1.2} step={0.01} format={(v) => num(v, 2)} onChange={set('Ee')} />
          <SliderField label="Foreign interest rate i*" unit="percent" value={s.istarPct} min={2} max={10} step={0.5} format={(v) => num(v, 1)} onChange={set('istarPct')} />
          <Inactive off={!peg} onUse={() => setS((q) => ({ ...q, regime: 'fixed' }))}>
            <SliderField label="Peg level Ebar" value={s.Ebar} min={0.8} max={1.2} step={0.01} format={(v) => num(v, 2)} onChange={set('Ebar')} hint={!peg ? 'active under a peg (changing it switches to a peg)' : undefined} />
          </Inactive>
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite" style={{ color: flags.negativeY || flags.negativeM ? ACCENT : undefined }}>
        {flags.negativeY ? <p>output negative: outside the model's range</p> : null}
        {flags.negativeM ? <p>peg cannot be defended in this model: required money supply is negative</p> : null}
        {!flags.finite ? <p>undefined</p> : null}
      </div>
      {flags.finite ? (
        <StatGrid cols={3}>
          <Stat label="Output Y" value={num(sol.Y, 1)} emphasis />
          <Stat label="Change in Y from baseline" value={snum(dY, 1)} />
          <Stat label="Interest rate i" value={`${num(sol.i * 100, 2)}%`} sub={flags.belowZero ? 'interest rate below zero: outside the range of this model' : undefined} />
          <Stat label="Exchange rate E" value={num(sol.E, 4)} />
          <Stat label="Money supply M" value={num(sol.M, 1)} sub={peg ? 'forced by the peg' : 'central bank choice'} />
          {peg ? <Stat label="Change in reserves" value={snum(dM, 1)} sub={dM < 0 ? 'negative: reserves are lost' : undefined} /> : null}
          <Stat label="Consumption C" value={num(sol.C, 1)} />
          <Stat label="Investment I" value={num(sol.I, 1)} />
          <Stat label="Net exports NX" value={num(sol.NX, 1)} />
        </StatGrid>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

const EE0 = 0.95

export function I132Fig() {
  const [ee, setEe] = useState(EE0)
  const r = defendOrDevalue(ee)
  const noDefence = r.MD < 0
  const curve = useMemo(() => {
    const grid = Array.from({ length: 101 }, (_, k) => 0.8 + (0.2 * k) / 100)
    return {
      defendOk: grid.filter((e) => e >= DEFEND_LIMIT).map((e) => [e, defendOrDevalue(e).YD] as [number, number]),
      defendNo: grid.filter((e) => e <= DEFEND_LIMIT + 0.002).map((e) => [e, defendOrDevalue(e).YD] as [number, number]),
      devalue: grid.map((e) => [e, defendOrDevalue(e).YV] as [number, number]),
      rate: grid.map((e) => [e, defendOrDevalue(e).iD * 100] as [number, number]),
    }
  }, [])
  const reset = () => setEe(EE0)
  return (
    <Fig
      id="i13-2"
      number="13.6"
      kind="Interactive"
      title="Defend the peg or devalue: how an expected devaluation raises the interest rate the central bank must defend."
      note="The peg is at 1. The curve for “defend” shows output when the central bank raises the interest rate to the level UIP requires; the curve for “devalue” shows output when the peg is reset to the expected rate and no further change is expected."
    >
      <ChartPlot
        x={[0.8, 1]}
        y={[300, 1100]}
        xTicks={(w) => (w < 380 ? [0.8, 0.9, 1] : [0.8, 0.85, 0.9, 0.95, 1])}
        yTicks={[300, 500, 700, 900, 1100]}
        xFormat={(v) => num(v, 2)}
        xLabel="expected exchange rate E^e"
        yLabel="output Y"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.72)))}
        label={`Output against the expected exchange rate. If the peg is defended, output falls from 975 to ${num(r.YD, 1)} at E^e = ${num(ee, 3)}; if the peg is devalued to E^e, output is ${num(r.YV, 1)}. The defended curve is dashed where the required money supply would be negative (E^e below 0.84375).`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={975} series="muted" width={1.25} />
            <VRule c={c} x={ee} series="lib-ink" width={1.5} />
            <ClipBox c={c}>
              <Trace pts={curve.devalue} c={c} series="lib-c1" width={2.5} />
              <Trace pts={curve.defendOk} c={c} series="lib-c2" width={2.5} />
              <Trace pts={curve.defendNo} c={c} series="lib-c2" width={2.5} dashed />
            </ClipBox>
            <ChartMarker c={c} at={[ee, r.YV]} series="lib-c1" size={5.5} />
            <ChartMarker c={c} at={[ee, r.YD]} series="lib-c2" size={5.5} />
            <Lbl c={c} at={[1, 975]} dx={-4} dy={-7} anchor="end" size={11} bold>
              baseline 975
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <ChartPlot
        x={[0.8, 1]}
        y={[0, 35]}
        xTicks={(w) => (w < 380 ? [0.8, 0.9, 1] : [0.8, 0.85, 0.9, 0.95, 1])}
        yTicks={[0, 10, 20, 30]}
        xFormat={(v) => num(v, 2)}
        yFormat={(v) => `${v}%`}
        xLabel="expected exchange rate E^e"
        yLabel="required rate i_D"
        height={(w) => Math.round(Math.min(280, Math.max(220, w * 0.5)))}
        label={`Interest rate the central bank must set to defend the peg, against the expected exchange rate. At E^e = ${num(ee, 3)} it is ${num(r.iD * 100, 2)}%.`}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={ee} series="lib-ink" width={1.5} />
            <Trace pts={curve.rate} c={c} series="lib-c4" width={2.5} />
            <ChartMarker c={c} at={[ee, r.iD * 100]} series="lib-c4" size={5.5} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c2', text: 'Y if the peg is defended (dashed: money supply would be negative)' },
          { series: 'lib-c1', text: 'Y if the peg is devalued to E^e' },
          { series: 'lib-c4', text: 'Interest rate UIP requires to defend the peg' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Expected exchange rate E^e" value={ee} min={0.8} max={1} step={0.005} format={(v) => num(v, 3)} onChange={setEe} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      {noDefence ? (
        <p className="mt-3 text-sm leading-snug" role="status" style={{ color: ACCENT }}>
          peg cannot be defended in this model: required money supply is negative
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Interest rate required, i" value={`${num(r.iD * 100, 2)}%`} emphasis />
        <Stat label="Y if defended" value={num(r.YD, 1)} sub={`change from 975: ${snum(r.YD - 975, 1)}`} />
        <Stat label="M if defended" value={num(r.MD, 1)} sub={noDefence ? 'negative: the peg cannot be defended' : `change from 175: ${snum(r.MD - 175, 1)}`} />
        <Stat label="Y if devalued" value={num(r.YV, 1)} sub={`change from 975: ${snum(r.YV - 975, 1)}`} />
        <Stat label="M if devalued" value={num(r.MV, 1)} sub={`change from 175: ${snum(r.MV - 175, 1)}`} />
      </StatGrid>
    </Fig>
  )
}
