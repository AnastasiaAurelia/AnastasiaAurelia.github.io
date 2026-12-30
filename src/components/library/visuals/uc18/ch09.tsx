import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { HatchDef } from '../uc11/draw'
import { ACCENT, Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, RectArea, Seg, Trace, XDrag, narrow, pnum as num, sample, psnum as snum, ticks, wrapWords } from './shared'
import { HBar } from './bars'
import { BASE_FLOWS, BASE_WSPS, US2010, naturalEmployment, naturalRate, pricePressure, psWage, shrinkFactor, steadyState, unemploymentPath, us2010Derived, type WsPs } from './math-ch09'

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'i9-2':
      return <I92Fig />
    default:
      return null
  }
}

const pct = (frac: number, d = 2): string => `${num(frac * 100, d)}%`

/* ───────────────────────── f9-1 ───────────────────────── */

function F91Fig() {
  const d = US2010
  const k = us2010Derived()
  const uid = `uc18h${useId().replace(/:/g, '')}`
  const rows = [
    { title: 'Total population', segs: [
      { from: 0, to: d.surveyed, series: 'lib-c4' as const, text: String(d.surveyed) },
      { from: d.surveyed, to: d.population, series: 'lib-c4' as const, hatch: true, text: String(k.notSurveyed.toFixed(1)) },
    ] },
    { title: 'Non-institutionalized civilian population', segs: [
      { from: 0, to: d.outOfLaborForce, series: 'lib-c3' as const, text: '84.0' },
      { from: d.outOfLaborForce, to: d.surveyed, series: 'lib-c1' as const, text: '153.8' },
    ] },
    { title: 'Civilian labor force', segs: [
      { from: 0, to: d.employed, series: 'lib-c1' as const, text: '139.0' },
      { from: d.employed, to: d.laborForce, series: 'lib-c2' as const, text: '14.8' },
    ] },
  ]
  const pop = d.population
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="The 2010 United States population, labor force, employment and unemployment drawn as nested bars."
      evidence="SYNTHESIS"
      note="Each bar zooms into one segment of the bar above it. The unemployment rate divides the unemployed segment (14.8) by the whole of the last bar (153.8), not by the population."
    >
      <ChartPlot
        x={[0, 320]}
        y={[0, 3]}
        xTicks={(w) => (w < 380 ? [0, 100, 200, 300] : ticks(0, 320, 40))}
        yTicks={[]}
        xFormat={String}
        xLabel="millions of people"
        height={(w) => (w < 430 ? 340 : 330)}
        label={`Three nested bars on one scale, in millions. Total population ${pop}: 237.8 surveyed plus 70.9 not surveyed (children, institutionalized, armed forces). Non-institutionalized civilian population 237.8: 84.0 out of the labor force and 153.8 in the civilian labor force. Civilian labor force 153.8: 139.0 employed and 14.8 unemployed. Unemployment rate ${pct(k.unemploymentRate, 1)}, participation ${pct(k.participation, 1)}, employment-population ratio ${pct(k.employmentPopulation, 1)}.`}
      >
        {(c: ChartCtx) => {
          const slot = c.box.b - c.box.t
          const rowY = (i: number) => c.box.t + slot * ((i + 0.62) / 3)
          const chars = Math.max(14, Math.floor((c.box.r - c.box.l) / 6.3))
          const h = 26
          return (
            <g>
              <HatchDef id={`${uid}lib-c4`} series="lib-c4" />
              {rows.map((r, i) => (
                <g key={r.title}>
                  {wrapWords(r.title, chars).map((ln, k2) => (
                    <HaloText key={k2} x={c.box.l} y={rowY(i) - h / 2 - 8 - 13 * (wrapWords(r.title, chars).length - 1 - k2)} size={11} bold>
                      {ln}
                    </HaloText>
                  ))}
                  <HBar c={c} row={rowY(i)} h={h} segs={r.segs} hatchId={(s) => `${uid}${s}`} />
                </g>
              ))}
              <line x1={c.sx(d.outOfLaborForce)} x2={c.sx(0)} y1={rowY(1) + h / 2} y2={rowY(2) - h / 2 - 22} className="stroke-ink-muted" strokeWidth={1.25} strokeDasharray="5 4" />
              <line x1={c.sx(d.surveyed)} x2={c.sx(d.laborForce)} y1={rowY(1) + h / 2} y2={rowY(2) - h / 2 - 22} className="stroke-ink-muted" strokeWidth={1.25} strokeDasharray="5 4" />
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c4', text: 'Population surveyed (grey) and not surveyed: children, institutionalized, armed forces (hatched)' },
          { series: 'lib-c3', text: 'Out of the labor force' },
          { series: 'lib-c1', text: 'In the labor force; employed' },
          { series: 'lib-c2', text: 'Unemployed' },
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="Unemployment rate 14.8/153.8" value={pct(k.unemploymentRate, 1)} emphasis />
        <Stat label="Participation 153.8/237.8" value={pct(k.participation, 1)} />
        <Stat label="Employment-population 139/237.8" value={pct(k.employmentPopulation, 1)} />
        <Stat label="Not surveyed 308.7 − 237.8" value="70.9 million" />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

function I91Fig() {
  const [s, setS] = useState(BASE_FLOWS.s)
  const [f, setF] = useState(BASE_FLOWS.f)
  const [u0, setU0] = useState(BASE_FLOWS.u0 * 100)
  const path = useMemo(() => unemploymentPath({ s, f, u0: u0 / 100 }), [s, f, u0])
  const star = steadyState(s, f)
  const factor = shrinkFactor(s, f)
  const pts = path.map((u, t) => [t, u * 100] as [number, number])
  const reset = () => {
    setS(BASE_FLOWS.s)
    setF(BASE_FLOWS.f)
    setU0(BASE_FLOWS.u0 * 100)
  }
  return (
    <Fig
      id="i9-1"
      number="9.2"
      kind="Interactive"
      title="Flows of separations and hires pull the unemployment rate toward s/(s+f)."
      note="Each month a fraction s of the employed becomes unemployed and a fraction f of the unemployed finds a job. The dashed line is where inflows equal outflows. This flow model is an author-built illustration beyond the course slides."
    >
      <ChartPlot
        x={[-0.5, 24.5]}
        y={[0, 20]}
        xTicks={(w) => (w < 380 ? ticks(0, 24, 6) : ticks(0, 24, 3))}
        yTicks={ticks(0, 20, 5)}
        xFormat={String}
        yFormat={(v) => `${v}%`}
        xLabel="month"
        yLabel="unemployment rate"
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.62)))}
        label={`Unemployment rate over 24 months from ${num(u0, 1)}% with separation rate ${num(s, 3)} and job-finding rate ${num(f, 2)} per month. It moves toward the steady state ${pct(star)}, shown as a dashed line; the gap shrinks by the factor ${num(factor, 3)} each month. At month 3 it is ${pct(path[3])}, at month 6 ${pct(path[6])}, at month 24 ${pct(path[24])}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={star * 100} series="lib-c2" width={1.75} />
            <Trace pts={pts} c={c} series="lib-c1" width={2.25} />
            {pts.map(([x, y]) => (
              <ChartMarker key={x} c={c} at={[x, y]} series="lib-c1" size={x === 0 ? 5.5 : 3.5} />
            ))}
            <Lbl c={c} at={[24.5, star * 100]} dx={-4} dy={star * 100 > 14 ? 16 : -8} anchor="end" size={11} series="lib-c2" bold>
              {narrow(c, 380) ? `${num(star * 100, 2)}%` : `steady state ${num(star * 100, 2)}%`}
            </Lbl>
            <Lbl c={c} at={[0, u0]} dx={8} dy={u0 > star * 100 ? -9 : 17} size={11} bold>
              {narrow(c, 380) ? 'start' : `start: ${num(u0, 1)}%`}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Unemployment rate u(t), months 0 to 24' },
          { series: 'lib-c2', text: 'Steady state s/(s + f)' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Separation rate s" unit="per month" value={s} min={0.005} max={0.1} step={0.005} format={(v) => num(v, 3)} onChange={setS} />
          <SliderField label="Job-finding rate f" unit="per month" value={f} min={0.05} max={0.6} step={0.01} format={(v) => num(v, 2)} onChange={setF} />
          <SliderField label="Initial unemployment rate u0" unit="percent" value={u0} min={0} max={20} step={0.5} format={(v) => num(v, 1)} onChange={setU0} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      {s + f >= 1 ? (
        <p className="mt-2 text-sm leading-snug" role="status" style={{ color: ACCENT }}>
          Rates this large make the model jump past the steady state each month; lower s or f
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Steady state s/(s + f)" value={pct(star)} emphasis />
        <Stat label="Unemployment at month 3" value={pct(path[3])} />
        <Stat label="Unemployment at month 6" value={pct(path[6])} />
        <Stat label="Monthly shrink factor 1 − s − f" value={num(factor, 3)} />
        <Stat label="Separations per 100 employed" value={num(100 * s, 1)} sub="each month" />
        <Stat label="Hires per 100 unemployed" value={num(100 * f, 0)} sub="each month" />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

/** WS curve W/P = z/u with u in percent: points from `from` to `to` (percent). */
const wsPts = (z: number, from = 0.2, to = 12): [number, number][] => sample((x) => (z * 100) / x, from, to, 260)

function F92Fig() {
  return (
    <Fig
      id="f9-2"
      number="9.3"
      title="Wage setting and price setting meet at the natural rate of unemployment."
      note="The WS curve slopes down because lower unemployment strengthens workers. The PS line is flat because firms’ cost-plus pricing does not depend on unemployment. Left of E, workers demand more than firms can pay."
    >
      <ChartPlot
        x={[0, 12]}
        y={[0, 1.4]}
        xTicks={ticks(0, 12, 2)}
        yTicks={ticks(0, 1.4, 0.2)}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => num(v, 1)}
        xLabel="unemployment rate u"
        yLabel="real wage W/P"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label="Wage setting and price setting. The WS curve W/P = 0.05/u slopes down through (4%, 1.25), (5%, 1.0), (6.25%, 0.8), (8%, 0.625), (10%, 0.5) and (12%, 0.4167). The PS line W/P = 0.8 is horizontal. They meet at E, the natural rate u_n = 6.25% with real wage 0.8. At u = 4% prices rise above expectations, P/Pe = 1.5625; at u = 10% they fall below expectations, P/Pe = 0.625."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <RectArea c={c} x0={3.85} y0={0.8} x1={4.15} y1={1.25} series="lib-c3" opacity={0.3} />
              <Trace pts={wsPts(0.05, 4, 12)} c={c} series="lib-c1" width={2.75} />
              <Seg c={c} a={[0, 0.8]} b={[12, 0.8]} series="lib-c2" width={2.75} />
              <Seg c={c} a={[6.25, 0]} b={[6.25, 0.8]} dashed />
              <Seg c={c} a={[0, 0.8]} b={[6.25, 0.8]} dashed />
              <Arr c={c} from={[4, 0.84]} to={[4, 1.2]} series="lib-c3" width={2.5} />
              <Arr c={c} from={[10, 0.76]} to={[10, 0.55]} series="lib-c3" width={2.5} />
              <ChartMarker c={c} at={[4, 1.25]} series="lib-c1" size={4.5} />
              <ChartMarker c={c} at={[10, 0.5]} series="lib-c1" size={4.5} />
              <ChartMarker c={c} at={[6.25, 0.8]} series="lib-ink" size={6} />
              <Lbl c={c} at={[6.25, 0.8]} dx={9} dy={-9} size={11} bold>
                E
              </Lbl>
              <Lbl c={c} at={[6.25, 0]} dx={5} dy={-6} size={11} bold>
                {wide ? 'u_n = 6.25%' : '6.25%'}
              </Lbl>
              <Lbl c={c} at={[0, 0.8]} dx={6} dy={-5} size={11} bold>
                0.8
              </Lbl>
              <Lbl c={c} at={[4.3, 1.25]} dx={8} dy={-8} size={11} series="lib-c1" bold>
                {wide ? 'WS: W/P = z/u' : 'WS'}
              </Lbl>
              <Lbl c={c} at={[12, 0.8]} dx={-4} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'PS: W/P = 1/(1+m)' : 'PS'}
              </Lbl>
              <Lbl c={c} at={[4, 1.25]} dx={-9} dy={4} anchor="end" size={11} bold>
                1.5625
              </Lbl>
              <Lbl c={c} at={[10, 0.5]} dy={17} anchor="middle" size={11} bold>
                0.625
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[4, 1.0]} dx={-10} anchor="end" size={11} series="lib-c3" bold>
                    prices above
                  </Lbl>
                  <Lbl c={c} at={[4, 1.0]} dx={-10} dy={13} anchor="end" size={11} series="lib-c3" bold>
                    expectations
                  </Lbl>
                  <Lbl c={c} at={[10, 0.65]} dx={9} size={11} series="lib-c3" bold>
                    prices below
                  </Lbl>
                  <Lbl c={c} at={[10, 0.65]} dx={9} dy={13} size={11} series="lib-c3" bold>
                    expectations
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'WS: W/P = z/u = 0.05/u' },
          { series: 'lib-c2', text: 'PS: W/P = 1/(1 + m) = 0.8' },
          { series: 'lib-c3', text: 'Price pressure: P/Pe = u_n/u (arrows, shaded gap at u = 4%)' },
        ]}
      />
      <Reading items={['E: natural rate u_n = 6.25%, real wage 0.8. At u = 4% P/Pe = 1.5625 (prices above expectations, up arrow); at u = 10% P/Pe = 0.625 (prices below expectations, down arrow).']} />
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function WsPsPanel({ kind }: { kind: 'benefits' | 'markup' }) {
  const ben = kind === 'benefits'
  const e1: [number, number] = ben ? [7.5, 0.8] : [7, 1 / 1.4]
  const label = ben ? 'Panel A: more generous benefits (z from 0.05 to 0.06). WS shifts up, PS fixed at 0.8; E moves from (6.25%, 0.8) to (7.5%, 0.8).' : 'Panel B: weaker competition (m from 0.25 to 0.40). PS falls from 0.8 to 0.7143, WS fixed; E moves from (6.25%, 0.8) to (7%, 0.7143).'
  return (
    <ChartPlot
      x={[0, 12]}
      y={[0, 1.4]}
      xTicks={(w) => (w < 380 ? ticks(0, 12, 4) : ticks(0, 12, 2))}
      yTicks={ticks(0, 1.4, 0.2)}
      xFormat={(v) => `${v}%`}
      yFormat={(v) => num(v, 1)}
      xLabel="unemployment rate u"
      yLabel="real wage W/P"
      height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.85)))}
      label={label}
    >
      {(c: ChartCtx) => (
        <g>
          {ben ? (
            <g>
              <Trace pts={wsPts(0.05, 4, 12)} c={c} series="lib-c4" dashed width={2} />
              <Trace pts={wsPts(0.06, 4.8, 12)} c={c} series="lib-c1" width={2.75} />
              <Seg c={c} a={[0, 0.8]} b={[12, 0.8]} series="lib-c2" width={2.75} />
            </g>
          ) : (
            <g>
              <Seg c={c} a={[0, 0.8]} b={[12, 0.8]} series="lib-c4" dashed width={2} />
              <Trace pts={wsPts(0.05, 4, 12)} c={c} series="lib-c1" width={2.75} />
              <Seg c={c} a={[0, 1 / 1.4]} b={[12, 1 / 1.4]} series="lib-c2" width={2.75} />
            </g>
          )}
          <Seg c={c} a={[6.25, 0]} b={[6.25, 0.8]} dashed />
          <Seg c={c} a={[e1[0], 0]} b={e1} dashed />
          <Arr c={c} from={[6.25 + 0.15, ben ? 0.8 : 0.78]} to={[e1[0] - 0.15, e1[1] + (ben ? 0 : 0.01)]} series="lib-ink" width={2.25} />
          <ChartMarker c={c} at={[6.25, 0.8]} series="lib-c4" size={5.5} />
          <ChartMarker c={c} at={e1} series="lib-c1" size={6} />
          <Lbl c={c} at={[6.25, 0.8]} dx={-8} dy={-9} anchor="end" size={11} bold>
            E0
          </Lbl>
          <Lbl c={c} at={e1} dx={8} dy={-10} size={11} bold>
            E1
          </Lbl>
          <Lbl c={c} at={[12, ben ? 0.8 : 1 / 1.4]} dx={-4} dy={-8} anchor="end" size={11} series="lib-c2" bold>
            PS
          </Lbl>
          <Lbl c={c} at={[ben ? 4.8 : 4, ben ? 1.25 : 1.25]} dx={8} dy={-8} size={11} series="lib-c1" bold>
            {ben ? 'WS1' : 'WS'}
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F93Fig() {
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="More generous benefits shift the WS curve up; weaker competition shifts the PS line down."
      note="In both panels the new intersection lies to the right of the old one. Benefits act through the WS curve and slide the equilibrium along the old PS line; the markup acts through the PS line and slides the equilibrium along the old WS curve."
    >
      <PanelGrid cols={2}>
        <Panel title="A. More generous benefits (z: 0.05 to 0.06)" footer={<span>E0: u_n = 6.25%, W/P = 0.8. E1: u_n = 7.50%, W/P = 0.8. u_n up 1.25 points, real wage unchanged.</span>}>
          <WsPsPanel kind="benefits" />
        </Panel>
        <Panel title="B. Weaker competition (m: 0.25 to 0.40)" footer={<span>E0: u_n = 6.25%, W/P = 0.8. E1: u_n = 7.00%, W/P = 0.7143. u_n up 0.75 points, real wage down 10.7%.</span>}>
          <WsPsPanel kind="markup" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c4', text: 'Initial curve (dashed)' },
          { series: 'lib-c1', text: 'WS curve (new in panel A)' },
          { series: 'lib-c2', text: 'PS line (new in panel B)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92Fig() {
  const [p, setP] = useState<WsPs>(BASE_WSPS)
  const [uc, setUc] = useState(0.04)
  const set = (k: keyof WsPs) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const un = naturalRate(p)
  const w = psWage(p)
  const inside = un < 0.12
  const baseUn = naturalRate(BASE_WSPS)
  const reset = () => {
    setP(BASE_WSPS)
    setUc(0.04)
  }
  return (
    <Fig
      id="i9-2"
      number="9.5"
      kind="Interactive"
      title="The wage-setting and price-setting laboratory: change benefits, competition and energy prices."
      note="The curves show the real wage demanded by workers (WS) and the real wage firms can afford (PS). The ghost curves are the baseline. Move z and the WS curve moves; move m or q and the PS line moves."
    >
      <ChartPlot
        x={[0, 12]}
        y={[0, 1.4]}
        xTicks={ticks(0, 12, 2)}
        yTicks={ticks(0, 1.4, 0.2)}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => num(v, 1)}
        xLabel="unemployment rate u"
        yLabel="real wage W/P"
        height={(wd) => Math.round(Math.min(420, Math.max(300, wd * 0.7)))}
        label={`Wage setting WS: W/P = ${num(p.z, 3)}/u, and price setting PS: W/P = ${num(w, 4)}. ${inside ? `They meet at the natural rate ${pct(un)} with real wage ${num(w, 4)}.` : 'The intersection lies beyond 12%, outside the plotted range.'} Faint ghost curves show the baseline (WS 0.05/u, PS 0.8). The chosen unemployment rate ${pct(uc)} gives price pressure P/Pe = ${num(pricePressure(p, uc), 4)}.`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={wsPts(BASE_WSPS.z)} c={c} series="lib-c4" dashed width={1.75} opacity={0.6} />
              </ClipBox>
              <Seg c={c} a={[0, psWage(BASE_WSPS)]} b={[12, psWage(BASE_WSPS)]} series="lib-c4" dashed width={1.75} />
              <ChartMarker c={c} at={[baseUn * 100, psWage(BASE_WSPS)]} series="lib-c4" shape="ring" size={5} />
              <ClipBox c={c}>
                <Trace pts={wsPts(p.z)} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <Seg c={c} a={[0, w]} b={[12, w]} series="lib-c2" width={2.75} />
              <Seg c={c} a={[uc * 100, 0]} b={[uc * 100, Math.min(1.4, p.z / uc)]} series="lib-c3" width={1.75} dashed />
              <ChartMarker c={c} at={[uc * 100, Math.min(1.4, p.z / uc)]} series="lib-c3" size={4.5} />
              <HaloText x={Math.min(c.box.r - 4, c.sx(uc * 100) + 8)} y={c.sy(Math.min(1.4, p.z / uc)) - 9} anchor={uc * 100 > 8 ? 'end' : 'start'} size={11} series="lib-c3" bold>
                {wide ? `P/Pᵉ = ${num(pricePressure(p, uc), 4)}` : num(pricePressure(p, uc), 3)}
              </HaloText>
              {inside ? (
                <g>
                  <Seg c={c} a={[un * 100, 0]} b={[un * 100, w]} dashed />
                  <Seg c={c} a={[0, w]} b={[un * 100, w]} dashed />
                  <ChartMarker c={c} at={[un * 100, w]} series="lib-ink" size={6} />
                  <Lbl c={c} at={[un * 100, w]} dx={9} dy={-9} size={11} bold>
                    E
                  </Lbl>
                </g>
              ) : null}
              <XDrag c={c} domain={[2, 12]} value={uc * 100} step={0.25} onChange={(v) => setUc(Number((v / 100).toFixed(6)))} y={c.box.b} label="Chosen unemployment rate" series="lib-c3" format={(v) => `${num(v, 2)}%`} />
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'WS: W/P = z/u' },
          { series: 'lib-c2', text: 'PS: W/P = 1/((1 + m) q^0.2)' },
          { series: 'lib-c3', text: 'Chosen unemployment rate (drag the dot on the axis, or use the arrow keys) and its price pressure' },
          { series: 'lib-c4', text: 'Ghost: baseline curves and equilibrium' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Benefits index z" value={p.z} min={0.02} max={0.1} step={0.005} format={(v) => num(v, 3)} onChange={set('z')} />
          <SliderField label="Markup m" value={p.m} min={0} max={0.8} step={0.05} format={(v) => num(v, 2)} onChange={set('m')} />
          <SliderField label="Energy price index q" value={p.q} min={0.5} max={3} step={0.1} format={(v) => num(v, 1)} onChange={set('q')} />
          <SliderField label="Chosen unemployment rate u_c" value={uc} min={0.02} max={0.12} step={0.0025} format={(v) => num(v, 4)} onChange={setUc} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      {!inside ? (
        <p className="mt-2 text-sm leading-snug" role="status" style={{ color: ACCENT }}>
          Natural rate above 12%, outside the plotted range
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Natural rate u_n = z(1 + m) q^0.2" value={pct(un)} emphasis />
        <Stat label="Real wage W/P" value={num(w, 4)} />
        <Stat label="Natural employment (millions)" value={num(naturalEmployment(p), 3)} />
        <Stat label="P/Pᵉ at the chosen rate" value={num(pricePressure(p, uc), 4)} />
        <Stat label="Change of u_n from baseline" value={`${snum((un - baseUn) * 100, 2)} points`} />
      </StatGrid>
    </Fig>
  )
}
