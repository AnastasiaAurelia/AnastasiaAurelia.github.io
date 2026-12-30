import type { ReactNode } from 'react'
import { ChartPlot, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { InsetTable } from '../uc17/shared'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, RectArea, Seg, Trace, VRule, narrow, pnum as num, sample, ticks } from './shared'
import { I101Fig } from './ch10-lab'
import { BASE10, CONF_SHOCK, MARKUP_SHOCK, SLUMP, adOutput, derive, isRate10, lmRate10, shortRun, zlbPrice, type Econ } from './math-ch10'

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-4':
      return <F104Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-5':
      return <F105Fig />
    default:
      return null
  }
}

const panelHeight = (w: number): number => Math.round(Math.min(360, Math.max(270, w * 0.85)))

/** Marker with a short label beside it. */
function Dot({ c, at, series = 'lib-ink', size = 5.5, label, dx = 9, dy = -9, anchor = 'start' }: { c: ChartCtx; at: [number, number]; series?: ChartColour; size?: number; label?: ReactNode; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <g>
      <ChartMarker c={c} at={at} series={series} size={size} />
      {label ? (
        <Lbl c={c} at={at} dx={dx} dy={dy} anchor={anchor} size={11} series={series === 'lib-ink' ? undefined : series} bold>
          {label}
        </Lbl>
      ) : null}
    </g>
  )
}

/** Price-over-output points of an AD curve (null prices break the path); the vertical zero-lower-bound segment is separate. */
const adPts = (p: Econ, y0: number, y1: number, n = 260): [number, number][] => {
  const d = derive(p)
  return sample((Y) => (Y > d.a ? d.b / (Y - d.a) : NaN), y0, y1, n)
}
const asPts = (k: number, Pe: number, y0: number, y1: number, n = 300): [number, number][] => sample((Y) => (Y < 2000 ? (k * Pe) / (2000 - Y) : NaN), y0, y1, n)

const t2 = (v: number, d = 2): string => String(Number(v.toFixed(d))).replace('-', '−')

/* ───────────────────────── f10-1 ───────────────────────── */

function F101Fig() {
  const k = derive(BASE10).k
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="Wage setting and price setting fix the natural rate, and the same two relations give an upward-sloping supply curve through the point (natural output, expected price)."
      note="Left: the wage that workers demand falls with unemployment, the wage that firms can pay is fixed by the markup; they meet at the natural rate. Right: AS shows the price firms charge at each output for a given expected price; at Y_n the price equals the expected price, whatever that is."
    >
      <PanelGrid cols={2}>
        <Panel title="Natural rate: WS meets PS">
          <ChartPlot
            x={[2, 12]}
            y={[0.4, 1.4]}
            xTicks={(w) => (w < 380 ? [2, 5, 8, 11] : ticks(2, 12, 2))}
            yTicks={ticks(0.4, 1.4, 0.2)}
            xFormat={(v) => `${v}%`}
            yFormat={(v) => num(v, 1)}
            xLabel="unemployment rate u"
            yLabel="real wage W/P"
            height={panelHeight}
            label="Wage setting WS: W/P = 0.04/u through (4%, 1.0), (5%, 0.8) and (8%, 0.5). Price setting PS: W/P = 0.8, horizontal. They meet at the natural rate u_n = 5% with real wage 0.8; dashed lines drop to both axes."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample((u) => 4 / u, 2, 12, 260)} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                <Seg c={c} a={[2, 0.8]} b={[12, 0.8]} series="lib-c2" width={2.75} />
                <Seg c={c} a={[5, 0.4]} b={[5, 0.8]} dashed />
                <Dot c={c} at={[5, 0.8]} label="E" dx={9} dy={-9} />
                <Lbl c={c} at={[5, 0.4]} dx={5} dy={-6} size={11} bold>
                  {narrow(c, 330) ? '5%' : 'u_n = 5%'}
                </Lbl>
                <Lbl c={c} at={[2, 0.8]} dx={5} dy={-6} size={11} bold>
                  0.8
                </Lbl>
                <Lbl c={c} at={[2.9, 1.3]} dx={6} size={11} series="lib-c1" bold>
                  WS
                </Lbl>
                <Lbl c={c} at={[12, 0.8]} dx={-4} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                  PS
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Supply: AS through (Y_n, Pe)">
          <ChartPlot
            x={[1700, 1990]}
            y={[0, 3]}
            xTicks={[1700, 1800, 1900]}
            yTicks={ticks(0, 3, 0.5)}
            xFormat={(v) => String(v)}
            yFormat={(v) => num(v, 1)}
            xLabel="output Y"
            yLabel="price level P"
            height={panelHeight}
            label="Aggregate supply P = k Pe/(2000 − Y) with k = 100. For Pe = 1 it passes (1800, 0.5), (1900, 1), (1950, 2), (1966.7, 3); for Pe = 1.2 it passes (1800, 0.6), (1900, 1.2), (1950, 2.4), (1960, 3). Curves are cut at P = 3. A dashed vertical line marks natural output Y_n = 1900; the two curves cross it at P = 1 and P = 1.2."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={asPts(k, 1, 1700, 1990)} c={c} series="lib-c1" width={2.75} />
                  <Trace pts={asPts(k, 1.2, 1700, 1990)} c={c} series="lib-c2" width={2.75} />
                </ClipBox>
                <VRule c={c} x={1900} series="lib-c4" width={1.75} />
                <Dot c={c} at={[1900, 1]} series="lib-c1" label="Pe = 1" dx={-9} dy={17} anchor="end" />
                <Dot c={c} at={[1900, 1.2]} series="lib-c2" label={narrow(c, 330) ? '1.2' : 'Pe = 1.2'} dx={-9} dy={-8} anchor="end" />
                <Lbl c={c} at={[1900, 3]} dx={5} dy={13} size={11} bold>
                  Y_n
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'WS: W/P = z/u = 0.04/u; AS for Pe = 1' },
          { series: 'lib-c2', text: 'PS: W/P = 1/(1 + m) = 0.8; AS for Pe = 1.2' },
          { series: 'lib-c4', text: 'Natural output Y_n = 1900' },
        ]}
      />
      <Reading items={['Left: E is the natural rate u_n = (1 + m) z = 5%, real wage 0.8. Right: AS P = 100 Pe/(2000 − Y); both curves cross Y_n = 1900 at P = Pe (1 and 1.2); a higher Pe lifts the curve in proportion. Curves are not drawn beyond P = 3.']} />
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

const LM_SET = [
  { P: 0.9, series: 'lib-c2' as const },
  { P: 1, series: 'lib-c3' as const },
  { P: 1.25, series: 'lib-c4' as const },
]

function F102Fig() {
  const d = derive(BASE10)
  const eq = LM_SET.map((s) => {
    const Y = adOutput(d, s.P)
    return { ...s, Y, i: isRate10(BASE10, d, Y) }
  })
  return (
    <Fig
      id="f10-2"
      number="10.2"
      title="Each price level gives one IS-LM equilibrium; plotted against the price level they form the aggregate demand curve."
      note="The IS curve is the same in all three diagrams; only real money M/P changes with the price level. Each equilibrium on the left is one point of the AD curve on the right."
    >
      <PanelGrid cols={2}>
        <Panel title="IS-LM for three price levels">
          <ChartPlot
            x={[1600, 2000]}
            y={[0, 8]}
            xTicks={(w) => (w < 380 ? [1600, 1800, 2000] : ticks(1600, 2000, 100))}
            yTicks={ticks(0, 8, 1)}
            xFormat={(v) => String(v)}
            yFormat={String}
            xLabel="output Y"
            yLabel="interest rate i (percent)"
            height={panelHeight}
            label="IS: i = 22 − 0.01 Y, fixed. LM(P) = 0.01 Y − 16/P for P = 0.9, 1 and 1.25 (the P = 0.9 line is drawn only for i ≥ 0, Y ≥ 1777.8). Equilibria: (1988.89, 2.111) for P = 0.9, (1900, 3) for P = 1, (1740, 4.6) for P = 1.25. Dashed guides drop to the output axis."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={[[1600, 6], [2000, 2]]} c={c} series="lib-c1" width={2.75} />
                  {eq.map((e) => (
                    <Trace key={e.P} pts={sample((Y) => lmRate10(BASE10.M, e.P, Y), 1600, 2000, 2)} c={c} series={e.series} width={2.5} />
                  ))}
                </ClipBox>
                {eq.map((e) => (
                  <g key={e.P}>
                    <Seg c={c} a={[e.Y, 0]} b={[e.Y, e.i]} dashed />
                    <Dot c={c} at={[e.Y, e.i]} series={e.series} size={5.5} label={num(e.i, 2)} dx={-8} dy={-9} anchor="end" />
                  </g>
                ))}
                <Lbl c={c} at={[1620, 5.8]} dx={4} dy={-8} size={11} series="lib-c1" bold>
                  IS
                </Lbl>
                <Lbl c={c} at={[1625, 3.2]} dx={0} dy={-8} size={11} series="lib-c4" bold>
                  {narrow(c, 330) ? '1.25' : 'P = 1.25'}
                </Lbl>
                <Lbl c={c} at={[1625, 0]} dx={0} dy={-8} size={11} series="lib-c3" bold>
                  {narrow(c, 330) ? '1' : 'P = 1'}
                </Lbl>
                <Lbl c={c} at={[1790, 0.25]} dx={0} dy={-8} size={11} series="lib-c2" bold>
                  {narrow(c, 330) ? '0.9' : 'P = 0.9'}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Aggregate demand">
          <ChartPlot
            x={[1600, 2000]}
            y={[0.8, 1.4]}
            xTicks={(w) => (w < 380 ? [1600, 1800, 2000] : ticks(1600, 2000, 100))}
            yTicks={ticks(0.8, 1.4, 0.1)}
            xFormat={(v) => String(v)}
            yFormat={(v) => num(v, 1)}
            xLabel="output Y"
            yLabel="price level P"
            height={panelHeight}
            label="Aggregate demand Y = 1100 + 800/P slopes down through (1988.89, 0.9), (1900, 1) and (1740, 1.25), the equilibria of the left panel at the same output values, joined by dashed vertical guides."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample((P) => adOutput(d, P), 0.8, 1.4, 160).map(([P, Y]) => [Y, P] as [number, number])} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                {eq.map((e) => (
                  <g key={e.P}>
                    <Seg c={c} a={[e.Y, 0.8]} b={[e.Y, e.P]} dashed />
                    <Dot c={c} at={[e.Y, e.P]} series={e.series} size={5.5} label={narrow(c, 330) ? String(e.P) : `P = ${e.P}`} dx={9} dy={-8} anchor="start" />
                  </g>
                ))}
                <Lbl c={c} at={[1640, 1.3]} dx={0} dy={0} size={11} series="lib-c1" bold>
                  AD
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'IS (fixed) and AD: Y = 1100 + 800/P' },
          { series: 'lib-c2', text: 'LM for P = 0.9 (M/P = 888.89)' },
          { series: 'lib-c3', text: 'LM for P = 1 (M/P = 800)' },
          { series: 'lib-c4', text: 'LM for P = 1.25 (M/P = 640)' },
        ]}
      />
      <Reading items={['Equilibria: P = 0.9 → (Y, i) = (1988.89, 2.111); P = 1 → (1900, 3.000); P = 1.25 → (1740, 4.600). A higher price lowers real money, LM shifts up, i rises and Y falls: AD slopes down.']} />
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103Fig() {
  const e0 = shortRun(BASE10, 1, false)
  const e1 = shortRun(CONF_SHOCK, 1, false)
  const d1 = derive(CONF_SHOCK)
  const e2 = shortRun(CONF_SHOCK, d1.Pstar ?? 1, false)
  if (!e0.ok || !e1.ok || !e2.ok) return null
  const [s0, s1, s2] = [e0.v, e1.v, e2.v]
  const d0 = derive(BASE10)
  const Pe2 = s2.P
  const rows = [
    ['Before', ...rowOf(s0)],
    ['Short run', ...rowOf(s1)],
    ['Medium run', ...rowOf(s2)],
  ]
  const lm0 = (Y: number) => lmRate10(BASE10.M, 1, Y)
  const lm1 = (Y: number) => lmRate10(BASE10.M, s1.P, Y)
  const lm2 = (Y: number) => lmRate10(BASE10.M, s2.P, Y)
  return (
    <Fig
      id="f10-3"
      number="10.5"
      title="A fall in consumer confidence moves the economy to a short-run point with lower output, and the medium run restores output with a lower price and a lower interest rate."
      note="The consumer-confidence shock moves IS and AD to the left once. Afterwards only expectations move: AS shifts right as the expected price is revised down, real money rises and LM shifts right until output is back at the natural level of 1900."
    >
      <PanelGrid cols={2}>
        <Panel title="IS-LM">
          <ChartPlot
            x={[1860, 1920]}
            y={[1.5, 3.5]}
            xTicks={[1860, 1890, 1920]}
            yTicks={ticks(1.5, 3.5, 0.5)}
            xFormat={(v) => String(v)}
            yFormat={(v) => num(v, 1)}
            xLabel="output Y"
            yLabel="interest rate i (percent)"
            height={panelHeight}
            label="IS-LM after c0 falls from 200 to 170. IS0: i = 22 − 0.01 Y moves to IS1: i = 20.8 − 0.01 Y. LM0 (P = 1): i = 0.01 Y − 16; LM1 (P = 0.9375): i = 0.01 Y − 17.0667; LM2 (P = 0.93023): i = 0.01 Y − 17.2. E0 = (1900, 3), E1 = (1893.33, 1.867), E2 = (1900, 1.8); arrows run E0 to E1 to E2."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={[[1860, 3.4], [1920, 2.8]]} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={[[1860, isRate10(CONF_SHOCK, d1, 1860)], [1920, isRate10(CONF_SHOCK, d1, 1920)]]} c={c} series="lib-c1" width={2.5} dashed />
                  <Trace pts={[[1860, lm0(1860)], [1920, lm0(1920)]]} c={c} series="lib-c2" width={2.5} />
                  <Trace pts={[[1860, lm1(1860)], [1920, lm1(1920)]]} c={c} series="lib-c2" width={2.5} dashed />
                  <Trace pts={[[1860, lm2(1860)], [1920, lm2(1920)]]} c={c} series="lib-c2" width={2.5} dotted />
                </ClipBox>
                <Arr c={c} from={[1899, 2.95]} to={[1894.5, 1.95]} series="lib-ink" width={2} />
                <Arr c={c} from={[1894.5, 1.8]} to={[1898.6, 1.8]} series="lib-ink" width={2} />
                <Dot c={c} at={[s0.Y, s0.i]} label="E0" dx={9} dy={-8} />
                <Dot c={c} at={[s1.Y, s1.i]} label="E1" dx={-9} dy={-9} anchor="end" />
                <Dot c={c} at={[s2.Y, s2.i]} label="E2" dx={9} dy={16} />
                <Lbl c={c} at={[1862, 3.37]} dx={0} dy={-6} size={11} series="lib-c1" bold>
                  IS0
                </Lbl>
                <Lbl c={c} at={[1862, 2.17]} dx={0} dy={-6} size={11} series="lib-c1" bold>
                  IS1
                </Lbl>
                <Lbl c={c} at={[1912, lm0(1912)]} dx={0} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                  LM0
                </Lbl>
                <Lbl c={c} at={[1914, lm1(1914)]} dx={0} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                  LM1
                </Lbl>
                <Lbl c={c} at={[1878, lm2(1878)]} dx={-6} dy={16} anchor="end" size={11} series="lib-c2" bold>
                  LM2
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="AS-AD">
          <ChartPlot
            x={[1860, 1920]}
            y={[0.9, 1.02]}
            xTicks={[1860, 1890, 1920]}
            yTicks={ticks(0.9, 1.02, 0.02)}
            xFormat={(v) => String(v)}
            yFormat={(v) => num(v, 2)}
            xLabel="output Y"
            yLabel="price level P"
            height={panelHeight}
            label="AS-AD after the shock. AD0: Y = 1100 + 800/P shifts to AD1: Y = 1040 + 800/P. AS with Pe = 1: P = 100/(2000 − Y) shifts to AS with Pe = 0.93023. A dashed vertical line marks Y_n = 1900. E0 = (1900, 1), E1 = (1893.33, 0.9375), E2 = (1900, 0.93023)."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={adPts(BASE10, 1860, 1920)} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={adPts(CONF_SHOCK, 1860, 1920)} c={c} series="lib-c1" width={2.5} dashed />
                  <Trace pts={asPts(d0.k, 1, 1860, 1920)} c={c} series="lib-c3" width={2.5} />
                  <Trace pts={asPts(d0.k, Pe2, 1860, 1920)} c={c} series="lib-c3" width={2.5} dashed />
                </ClipBox>
                <VRule c={c} x={1900} series="lib-c4" width={1.75} />
                <Arr c={c} from={[1899, 0.995]} to={[1894.5, 0.945]} series="lib-ink" width={2} />
                <Arr c={c} from={[1893.6, 0.934]} to={[1899.4, 0.9305]} series="lib-ink" width={2} />
                <Dot c={c} at={[s0.Y, s0.P]} label="E0" dx={9} dy={-6} />
                <Dot c={c} at={[s1.Y, s1.P]} label="E1" dx={-9} dy={-9} anchor="end" />
                <Dot c={c} at={[s2.Y, s2.P]} label="E2" dx={9} dy={16} />
                <Lbl c={c} at={[1900, 1.02]} dx={5} dy={13} size={11} bold>
                  Y_n
                </Lbl>
                <Lbl c={c} at={[1914, 0.9816]} dx={0} dy={-8} anchor="end" size={11} series="lib-c1" bold>
                  AD0
                </Lbl>
                <Lbl c={c} at={[1914, 0.9153]} dx={0} dy={-8} anchor="end" size={11} series="lib-c1" bold>
                  AD1
                </Lbl>
                <Lbl c={c} at={[1909, 1.0989]} dx={-6} dy={0} anchor="end" size={11} series="lib-c3" bold>
                  AS
                </Lbl>
                <Lbl c={c} at={[1913, 1.0742]} dx={6} dy={0} size={11} series="lib-c3" bold>
                  AS′
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'IS0 / AD0 solid, IS1 / AD1 dashed' },
          { series: 'lib-c2', text: 'LM0 solid, LM1 dashed, LM2 dotted' },
          { series: 'lib-c3', text: 'AS (Pe = 1) solid, AS′ (Pe = 0.93) dashed' },
          { series: 'lib-c4', text: 'Natural output Y_n = 1900' },
        ]}
      />
      <InsetTable caption="Equilibrium values before the shock, in the short run and in the medium run" head={['', 'Y', 'P', 'i', 'C', 'I', 'S']} rows={rows} />
      <Reading items={['E0 → E1: the shock moves IS and AD left; output 1893.33, P 0.9375, i 1.867. E1 → E2: expectations fall, AS moves right and LM moves right until Y = 1900 with P 0.9302 and i 1.8.']} />
    </Fig>
  )
}

function rowOf(v: { Y: number; P: number; i: number; C: number; I: number; S: number }): string[] {
  return [t2(v.Y), t2(v.P, 4), t2(v.i, 3), t2(v.C), t2(v.I), t2(v.S)]
}

/* ───────────────────────── f10-4 ───────────────────────── */

function F104Fig() {
  const d0 = derive(BASE10)
  const d1 = derive(MARKUP_SHOCK)
  const e1 = shortRun(MARKUP_SHOCK, 1, false)
  if (!e1.ok) return null
  const E0: [number, number] = [1900, 1]
  const E1: [number, number] = [e1.v.Y, e1.v.P]
  const E2: [number, number] = [d1.Yn, d1.Pstar ?? 1]
  const psNew = 1 / 1.375
  return (
    <Fig
      id="f10-4"
      number="10.4"
      title="A markup shock and a benefit shock give the same AS-AD path but different real wages."
      note="In the right panel only u_n L = 110 matters for AS, so the two shocks are indistinguishable. In the left panel the markup shock moves the PS line down, the benefit shock moves the WS curve up."
    >
      <PanelGrid cols={2}>
        <Panel title="Labor market">
          <ChartPlot
            x={[3, 9]}
            y={[0.5, 1.1]}
            xTicks={ticks(3, 9, 1)}
            yTicks={ticks(0.5, 1.1, 0.1)}
            xFormat={(v) => `${v}%`}
            yFormat={(v) => num(v, 1)}
            xLabel="unemployment rate u"
            yLabel="real wage W/P"
            height={panelHeight}
            label="Labor market. WS with z = 0.04 (solid) and z = 0.044 (dashed); PS with m = 0.25 (solid, 0.8) and m = 0.375 (dashed, 0.72727). A = (5%, 0.800) initial; B = (5.5%, 0.727) after the markup shock, WS(0.04) meets the lower PS; C = (5.5%, 0.800) after the benefit shock, WS(0.044) meets the old PS."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample((u) => 4 / u, 3, 9, 200)} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={sample((u) => 4.4 / u, 3, 9, 200)} c={c} series="lib-c1" width={2.5} dashed />
                </ClipBox>
                <Seg c={c} a={[3, 0.8]} b={[9, 0.8]} series="lib-c2" width={2.5} />
                <Seg c={c} a={[3, psNew]} b={[9, psNew]} series="lib-c2" width={2.5} dashed />
                <Dot c={c} at={[5, 0.8]} label="A" dx={-9} dy={-9} anchor="end" />
                <Dot c={c} at={[5.5, psNew]} label="B" dx={9} dy={17} />
                <Dot c={c} at={[5.5, 0.8]} label="C" dx={9} dy={-9} />
                <Lbl c={c} at={[3.1, 1.03]} dx={4} dy={0} size={11} series="lib-c1" bold>
                  WS
                </Lbl>
                <Lbl c={c} at={[9, 0.8]} dx={-4} dy={-7} anchor="end" size={11} series="lib-c2" bold>
                  PS
                </Lbl>
                <Lbl c={c} at={[9, psNew]} dx={-4} dy={16} anchor="end" size={11} series="lib-c2" bold>
                  PS′
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="AS-AD">
          <ChartPlot
            x={[1860, 1920]}
            y={[0.98, 1.04]}
            xTicks={[1860, 1890, 1920]}
            yTicks={ticks(0.98, 1.04, 0.01)}
            xFormat={(v) => String(v)}
            yFormat={(v) => num(v, 2)}
            xLabel="output Y"
            yLabel="price level P"
            height={panelHeight}
            label="AS-AD after either shock. AD: Y = 1100 + 800/P. AS0: P = 100/(2000 − Y); AS1: P = 110/(2000 − Y) (short run, Pe = 1); AS2: P = 1.012658 × 110/(2000 − Y) (medium run). Dashed vertical lines at Y = 1900 (old natural output) and Y = 1890 (new). E0 = (1900, 1), E1 = (1891.21, 1.01111), E2 = (1890, 1.012658)."
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={adPts(BASE10, 1860, 1920)} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={asPts(d0.k, 1, 1860, 1920)} c={c} series="lib-c3" width={2.5} />
                  <Trace pts={asPts(d1.k, 1, 1860, 1920)} c={c} series="lib-c3" width={2.5} dashed />
                  <Trace pts={asPts(d1.k, E2[1], 1860, 1920)} c={c} series="lib-c3" width={2.5} dotted />
                </ClipBox>
                <VRule c={c} x={1900} series="lib-c4" width={1.75} />
                <VRule c={c} x={1890} series="lib-c4" width={1.75} />
                <Arr c={c} from={[1899, 1.0005]} to={[1892.2, 1.0095]} series="lib-ink" width={2} />
                <Arr c={c} from={[1890.9, 1.0118]} to={[1890.25, 1.0124]} series="lib-ink" width={2} />
                <Dot c={c} at={E0} label="E0" dx={9} dy={14} />
                <Dot c={c} at={E1} label="E1" dx={9} dy={-6} />
                <Dot c={c} at={E2} label="E2" dx={-9} dy={-9} anchor="end" />
                <Lbl c={c} at={[1900, 0.98]} dx={5} dy={-6} size={11} bold>
                  Yn
                </Lbl>
                <Lbl c={c} at={[1890, 0.98]} dx={-5} dy={-6} anchor="end" size={11} bold>
                  Yn′
                </Lbl>
                <Lbl c={c} at={[1912, 800 / (1912 - 1100)]} dx={0} dy={-8} anchor="end" size={11} series="lib-c1" bold>
                  AD
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'WS: solid z = 0.04, dashed z = 0.044; AD' },
          { series: 'lib-c2', text: 'PS: solid m = 0.25, dashed (PS′) m = 0.375' },
          { series: 'lib-c3', text: 'AS0 solid, AS1 dashed, AS2 dotted' },
          { series: 'lib-c4', text: 'Natural output 1900 (Yn) and 1890 (Yn′)' },
        ]}
      />
      <Reading
        items={[
          'A: initial, u = 5.0%, real wage 0.800. B: markup shock, u = 5.5%, real wage 0.727 (the real wage falls). C: benefit shock, u = 5.5%, real wage 0.800 (unchanged).',
          'Right: E0 = (1900, 1) → E1 = (1891.21, 1.0111) short run → E2 = (1890, 1.0127) medium run, identical for both shocks.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f10-5 ───────────────────────── */

function F105Fig() {
  const d = derive(SLUMP)
  const k = d.k
  const Pz = zlbPrice(SLUMP, d) ?? 0.8889
  const S = [
    { Pe: 1, P: 0.5, name: 'S0', series: 'lib-c3' as const },
    { Pe: 0.5, P: 0.25, name: 'S1', series: 'lib-c3' as const },
    { Pe: 0.25, P: 0.125, name: 'S2', series: 'lib-c3' as const },
  ]
  const unconstrained = sample((P) => d.a + d.b / P, 0.12, Pz, 120).map(([P, Y]) => [Y, P] as [number, number])
  const attainable = sample((P) => d.a + d.b / P, Pz, 1.2, 120).map(([P, Y]) => [Y, P] as [number, number])
  const isInset = (Y: number) => isRate10(SLUMP, d, Y)
  return (
    <Fig
      id="f10-5"
      number="10.6"
      title="When the interest rate hits zero, AD becomes vertical below natural output and falling prices cannot restore it."
      note="The vertical part of AD lies at Y = 4A = 1800, below the natural level. Each period the expected price falls, AS moves down and the price halves, but output stays at 1800."
    >
      <ChartPlot
        x={[1600, 2000]}
        y={[0, 1.2]}
        xTicks={(w) => (w < 380 ? [1600, 1800, 2000] : ticks(1600, 2000, 100))}
        yTicks={ticks(0, 1.2, 0.2)}
        xFormat={(v) => String(v)}
        yFormat={(v) => num(v, 1)}
        xLabel="output Y"
        yLabel="price level P"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label="Aggregate demand after c0 falls to 100, so A = 450. AD: Y = 900 + 800/P for P ≥ 0.8889, then vertical at Y = 1800 below that price. The unconstrained continuation is a grey dashed line, not attainable because the interest rate would be negative. AS for Pe = 1, 0.5 and 0.25 cross the vertical segment at S0 = (1800, 0.5), S1 = (1800, 0.25) and S2 = (1800, 0.125). Natural output Y_n = 1900 is a dashed vertical line."
      >
        {(c) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={unconstrained} c={c} series="muted" dashed width={1.75} />
                <Trace pts={attainable} c={c} series="lib-c1" width={2.5} />
                <Trace pts={[[d.Yz, 0], [d.Yz, Pz]]} c={c} series="lib-c1" width={4.5} />
                {S.map((s, n) => (
                  <Trace key={s.Pe} pts={asPts(k, s.Pe, 1600, 1999, 400)} c={c} series={s.series} width={2.5} dashed={n === 1} dotted={n === 2} />
                ))}
              </ClipBox>
              <VRule c={c} x={1900} series="lib-c4" width={1.75} />
              {S.slice(0, 2).map((s, n) => (
                <Arr key={s.name} c={c} from={[1800, s.P - 0.02]} to={[1800, S[n + 1].P + 0.02]} series="lib-ink" width={1.75} />
              ))}
              {S.map((s) => (
                <Dot key={s.name} c={c} at={[1800, s.P]} series="lib-ink" size={5} label={s.name} dx={-9} dy={4} anchor="end" />
              ))}
              <Lbl c={c} at={[1900, 1.2]} dx={5} dy={13} size={11} bold>
                Yn
              </Lbl>
              {S.map((s) => (
                <Lbl key={s.Pe} c={c} at={[1960, (k * s.Pe) / 40]} dx={-5} dy={-7} anchor="end" size={11} series="lib-c3" bold>
                  {`Pe = ${s.Pe}`}
                </Lbl>
              ))}
              <Lbl c={c} at={[1805, 1.15]} dx={0} dy={0} size={11} series="lib-c1" bold>
                AD
              </Lbl>
              {wide ? (
                <Lbl c={c} at={[1625, 0.42]} dx={0} dy={0} size={11} bold>
                  grey dashed: not attainable (i &lt; 0)
                </Lbl>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Panel title="Inset: IS-LM at the zero lower bound">
        <ChartPlot
          x={[1600, 2000]}
          y={[-1, 4]}
          xTicks={[1600, 1800, 2000]}
          yTicks={ticks(-1, 4, 1)}
          xFormat={(v) => String(v)}
          yFormat={String}
          xLabel="output Y"
          yLabel="interest rate i"
          height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.5)))}
          label="Inset IS-LM. IS: i = 18 − 0.01 Y. LM is flat at i = 0, the floor. The equilibrium (1800, 0) is marked; the area below i = 0 is shaded grey because it is not attainable."
        >
          {(c) => (
            <g>
              <RectArea c={c} x0={1600} y0={-1} x1={2000} y1={0} series="lib-c4" opacity={0.25} />
              <HRule c={c} y={0} series="lib-c2" dashed={false} width={2.75} />
              <ClipBox c={c}>
                <Trace pts={[[1600, isInset(1600)], [2000, isInset(2000)]]} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <Dot c={c} at={[1800, 0]} label="(1800, 0)" dx={9} dy={-10} />
              <Lbl c={c} at={[1620, 1.9]} dx={0} dy={-8} size={11} series="lib-c1" bold>
                IS
              </Lbl>
              <Lbl c={c} at={[1990, 0]} dx={0} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                LM floor
              </Lbl>
              <Lbl c={c} at={[1990, -0.5]} dx={0} dy={4} anchor="end" size={11} bold>
                i &lt; 0
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </Panel>
      <Key
        items={[
          { series: 'lib-c1', text: 'AD (vertical part thicker); IS in the inset' },
          { series: 'lib-c3', text: 'AS: Pe = 1 solid, Pe = 0.5 dashed, Pe = 0.25 dotted' },
          { series: 'lib-c4', text: 'Natural output Y_n = 1900; grey shading is i < 0' },
        ]}
      />
      <Reading items={['The grey dashed continuation of the AD formula below P = 0.8889 is not attainable: i would be negative. S0 → S1 → S2: Pe falls from 1 to 0.5 to 0.25, the price falls from 0.5 to 0.25 to 0.125, output stays at 1800.']} />
    </Fig>
  )
}
