import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BandRect, CheckField, ClipG, Curve, Fig, HaloText, Hint, Panel, PanelGrid, Pt, STROKE, SelectField, Seg, Status, VLine, boxSw, decimate, f, sample, tidy } from './shared'
import { DArrow, DBox, DText, LoopMark, Pipe, Sign, StaticFrame, VPipe, Valve, arrowMid, type Pnt, type Role } from './diagram'
import { Cloud } from './cld'
import {
  DEFECT_BASE,
  DT_OPTIONS,
  F85_RUNS,
  I81_DEFAULT,
  I82_DEFAULT,
  I82_SUMMER,
  I82_WINTER,
  LN2,
  defectCurve,
  dstar,
  exactDefect,
  f85Run,
  fallingState,
  gapFraction,
  i81,
  i82,
  risingState,
  summerRoom,
  winterRoom,
  winterWithHeat,
  type I81State,
  type I82State,
} from './math-ch08'

const hh = (w: number) => Math.round(Math.min(260, Math.max(190, w * 0.42)))

/** Arrow with a circled polarity sign at its midpoint. */
function Link({ pts, s, role }: { pts: Pnt[]; s: '+' | '−'; role: Role }) {
  const m = arrowMid(pts)
  return (
    <g>
      <DArrow pts={pts} role={role} width={2.2} />
      <Sign x={m[0]} y={m[1]} s={s} role={role} />
    </g>
  )
}

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  return (
    <Fig id="f8-1" number="8.1" title="The anatomy of a goal-seeking loop, as a causal loop diagram and as a stock-and-flow diagram." evidence={['SYNTHESIS']} note="Left: the causal structure; counting negative links (one) shows the loop is balancing. Right: the same loop as a stock, a flow and two constants. The goal and the adjustment time are inputs; only the state and the flow are inside the loop.">
      <PanelGrid cols={2}>
        <div className="min-w-0 space-y-3">
          <Panel title="Causal loop diagram">
            <StaticFrame w={288} h={282} maxWidth={340} label="Causal loop diagram: State S raises Gap (minus link); Gap raises Corrective flow equals Gap divided by tau (plus link); Corrective flow raises State (plus link). Goal S-star, outside the loop, raises Gap (plus link). One negative link, so the loop B is balancing.">
              <DBox x={84} y={14} w={120} h={40} lines={['State S']} role="c1" bold />
              <DBox x={150} y={122} w={130} h={48} lines={['Gap =', 'Goal − State']} role="muted" />
              <DBox x={8} y={214} w={142} h={48} lines={['Corrective flow', '= Gap / τ']} role="c3" />
              <DBox x={186} y={218} w={92} h={38} lines={['Goal S*']} role="c4" bold />
              <Link pts={[[204, 40], [262, 70], [262, 122]]} s="−" role="c2" />
              <Link pts={[[196, 170], [176, 238], [152, 238]]} s="+" role="c1" />
              <Link pts={[[40, 214], [22, 100], [84, 36]]} s="+" role="c1" />
              <Link pts={[[232, 218], [232, 172]]} s="+" role="c1" />
              <LoopMark cx={92} cy={140} clockwise code="B" role="c3" />
              <DText x={92} y={186} lines={['balancing']} role="c3" size={12} bold />
            </StaticFrame>
          </Panel>
          <Panel title="Variant: above the goal">
            <StaticFrame w={288} h={262} maxWidth={340} label="Variant above the goal: State raises Excess equals State minus Goal (plus link); Excess raises Elimination equals Excess divided by tau (plus link); Elimination lowers State (minus link). Still one negative link.">
              <DBox x={10} y={10} w={120} h={40} lines={['State']} role="c1" bold />
              <DBox x={10} y={92} w={130} h={52} lines={['Excess =', 'State − Goal']} role="muted" />
              <DBox x={10} y={192} w={130} h={52} lines={['Elimination', '= Excess / τ']} role="c3" />
              <Link pts={[[70, 50], [70, 92]]} s="+" role="c1" />
              <Link pts={[[70, 144], [70, 192]]} s="+" role="c1" />
              <Link pts={[[140, 218], [196, 218], [196, 30], [132, 30]]} s="−" role="c2" />
            </StaticFrame>
          </Panel>
        </div>
        <Panel title="Stock-and-flow diagram">
          <StaticFrame w={288} h={282} maxWidth={340} label="Stock-and-flow diagram: a cloud on the left feeds the State S stock through a valve labelled Corrective flow (units per time). Two constants, Goal S-star and Adjustment time tau, point to the valve, and an information arrow runs from the State box back to the valve. The equation reads flow equals S-star minus S, divided by tau.">
            <Cloud x={32} y={112} scale={1.1} />
            <Pipe x1={58} x2={124} y={112} />
            <Valve x={88} y={112} />
            <DText x={88} y={46} lines={['Corrective flow', '(units/time)']} bold size={13} />
            <DBox x={124} y={80} w={150} h={64} lines={['State S']} role="c1" bold size={14} />
            <DText x={46} y={206} lines={['Goal S*']} role="c4" bold />
            <DText x={186} y={206} lines={['Adjustment time τ', '(time)']} role="c4" bold />
            <DArrow pts={[[50, 192], [60, 154], [82, 124]]} role="c4" width={2} />
            <DArrow pts={[[160, 192], [120, 160], [96, 126]]} role="c4" width={2} />
            <DArrow pts={[[236, 80], [236, 66], [88, 66], [88, 98]]} role="muted" width={1.6} dashed />
            <DText x={236} y={52} lines={['information']} role="muted" size={12} italic />
            <DText x={144} y={256} lines={['flow = (S* − S) / τ']} bold size={15} />
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'positive link (+)' },
          { swatch: lineSwatch(STROKE[1]), label: 'negative link (−): the only one in the loop' },
          { swatch: lineSwatch(STROKE[3]), label: 'constants (goal, adjustment time)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

const XT = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]
const xTicksTau = (w: number) => (w < 380 ? [0, 1, 2, 3, 4, 5] : XT)

function F82Fig() {
  const gap = useMemo(() => sample(gapFraction, 0, 5, 200), [])
  const up = useMemo(() => sample(risingState, 0, 5, 200), [])
  const down = useMemo(() => sample(fallingState, 0, 5, 200), [])
  return (
    <Fig id="f8-2" number="8.2" title="Exponential approach: what one time constant and one half-life mean on a graph." note="Time is measured in time constants, so the picture holds for every first-order balancing loop. The same fraction of the remaining gap is closed in every interval of equal length; approaching a goal from below or above gives mirror-image curves.">
      <div className="space-y-4">
        <Panel title="Fraction of the gap remaining G(t) / G(0)">
          <ChartPlot x={[0, 5]} y={[0, 1]} xTicks={xTicksTau} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yLabel="gap remaining" height={(w) => hh(w) + 20} label="Fraction of the gap remaining, exp(−t/τ), against time in time constants. It is 0.5 at 0.693 τ (the half-life), 0.368 at τ (63.2 percent closed), 0.135 at 2 τ, 0.0498 at 3 τ (95 percent closed) and 0.0183 at 4 τ. The tangent at time 0 reaches zero at exactly τ.">
            {(c) => (
              <g>
                {[LN2, 1, 2, 3, 4].map((x) => (
                  <Seg key={x} c={c} a={[x, 0]} b={[x, gapFraction(x)]} series="muted" dash="2 3" />
                ))}
                <Curve c={c} pts={[[0, 1], [1, 0]]} series="lib-c2" dash="7 5" />
                <Curve c={c} pts={gap} series="lib-c1" />
                {[LN2, 1, 2, 3, 4].map((x) => (
                  <Pt key={x} c={c} x={x} y={gapFraction(x)} series="lib-c1" r={4.5} />
                ))}
                <HaloText x={c.sx(LN2) + 10} y={c.sy(0.5) - 8}>
                  half-life: 50% at 0.693 τ
                </HaloText>
                <HaloText x={c.sx(1) + 10} y={c.sy(gapFraction(1)) - 8}>
                  one time constant: 63.2% closed
                </HaloText>
                <HaloText x={c.sx(2) + 8} y={c.sy(gapFraction(2)) - 8}>
                  13.5%
                </HaloText>
                <HaloText x={c.sx(3) + 8} y={c.sy(gapFraction(3)) - 26}>
                  95% closed (4.98% left)
                </HaloText>
                <HaloText x={c.sx(4) + 8} y={c.sy(gapFraction(4)) - 8}>
                  1.8%
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="State approaching a goal from below and from above">
          <ChartPlot x={[0, 5]} y={[0, 100]} xTicks={xTicksTau} yTicks={[0, 20, 40, 60, 80, 100]} xLabel="Time in time constants (t / τ)" yLabel="state" height={(w) => hh(w) + 20} label="Rising state 100 − 80 exp(−t/τ) from 20 towards the goal 100, and falling state 80 exp(−t/τ) from 80 towards the goal 0. At t = τ the rising curve is 70.57 and the falling curve 29.43.">
            {(c) => (
              <g>
                <Seg c={c} a={[0, 100]} b={[5, 100]} series="muted" dash="6 4" />
                <Seg c={c} a={[0, 0]} b={[5, 0]} series="muted" dash="6 4" />
                <VLine c={c} x={1} series="muted" dash="2 3" />
                <Curve c={c} pts={up} series="lib-c3" />
                <Curve c={c} pts={down} series="lib-c4" />
                <Pt c={c} x={1} y={risingState(1)} series="lib-c3" r={5} />
                <Pt c={c} x={1} y={fallingState(1)} series="lib-c4" r={5} />
                <HaloText x={c.sx(1) + 9} y={c.sy(risingState(1)) + 16} series="lib-c3">
                  70.57
                </HaloText>
                <HaloText x={c.sx(1) + 9} y={c.sy(fallingState(1)) - 8} series="lib-c4">
                  29.43
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(100) + 16} anchor="end">
                  goal 100
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(0) - 7} anchor="end">
                  goal 0
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'gap fraction' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'tangent at t = 0' },
          { swatch: lineSwatch(STROKE[2]), label: 'approach from below' },
          { swatch: lineSwatch(STROKE[3]), label: 'approach from above' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const yearTick = (v: number) => String(1987 + v)

function F83Fig() {
  const curves = useMemo(() => [0.5, 0.75, 1].map((tau) => sample((t) => defectCurve(tau, t), 0, 5, 200)), [])
  const roles = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig id="f8-3" number="8.3" title="The defect-elimination model: structure, base run and the effect of the elimination time." evidence={['FORMAL MODEL', 'SYNTHESIS']} note="Exact solution of dD/dt = I − (D − D_min)/τ with I = 250 ppm/year and D_min = 0. The floor I τ moves with the elimination time. The two squares are the only data values given in the assignment text; the model's base floor (187.5 ppm) lies above the stated 150 ppm.">
      <PanelGrid cols={2}>
        <Panel title="Structure">
          <StaticFrame w={288} h={350} maxWidth={340} label="Stock-and-flow diagram of the defect model: the stock Defect Rate in ppm, initial value 1500, is filled by Defect Introduction Rate (ppm per year), fed by the constant 250, and drained by Defect Elimination Rate (ppm per year). The elimination rate takes information from Defect Rate, the Theoretical Minimum Defect Rate of 0 ppm and the Average Time to Eliminate Defects of 0.75 year. Loop B1, PDCA improvement, runs around the stock and the outflow.">
            <Cloud x={32} y={100} scale={1.1} />
            <Pipe x1={58} x2={110} y={100} />
            <Valve x={80} y={100} />
            <DText x={80} y={46} lines={['Defect', 'Introduction Rate', '(ppm/year)']} bold size={12} />
            <DText x={80} y={152} lines={['250']} role="c4" bold size={14} />
            <DArrow pts={[[80, 140], [80, 114]]} role="c4" width={2} />
            <DBox x={110} y={68} w={140} h={64} lines={['Defect Rate', '(ppm)', 'initial 1500']} role="c1" titleLines={1} size={12.5} />
            <VPipe x={180} y1={132} y2={250} />
            <Valve x={180} y={190} />
            <DText x={198} y={190} lines={['Defect', 'Elimination', 'Rate', '(ppm/year)']} anchor="start" bold size={12} />
            <Cloud x={180} y={276} scale={1.1} />
            <DArrow pts={[[130, 132], [130, 190], [166, 190]]} role="muted" width={1.5} dashed />
            <LoopMark cx={155} cy={160} r={17} clockwise={false} code="B1" role="c3" />
            <DText x={266} y={14} lines={['B1: PDCA improvement']} anchor="end" role="c3" size={12} bold />
            <DText x={70} y={226} lines={['Theoretical Minimum', 'Defect Rate (0 ppm)']} role="c4" size={12} />
            <DText x={70} y={306} lines={['Average Time to', 'Eliminate Defects', '(0.75 year)']} role="c4" size={12} />
            <DArrow pts={[[136, 220], [150, 206], [166, 196]]} role="muted" width={1.5} dashed />
            <DArrow pts={[[126, 292], [148, 256], [168, 204]]} role="muted" width={1.5} dashed />
          </StaticFrame>
        </Panel>
        <Panel title="Defect rate against time">
          <ChartPlot x={[0, 5]} y={[0, 1600]} xTicks={[0, 1, 2, 3, 4, 5]} xFormat={yearTick} yTicks={[0, 400, 800, 1200, 1600]} xLabel="Year" yLabel="defect rate (ppm)" height={(w) => hh(w) + 80} label="Defect rate against year, 1987 to 1992. Three exact curves D(t) = 250 τ + (1500 − 250 τ) exp(−t/τ) for τ = 0.5, 0.75 (base case) and 1.0 year fall from 1500 towards the floors 125, 187.5 and 250 ppm. Base case: 670.3 at t = τ, 533.5 at one year, 193.8 at four years. Two data anchors: 1500 in 1987 and about 150 in 1991, the only values stated in Assignment 3.">
            {(c) => (
              <g>
                {[125, 187.5, 250].map((v, i) => (
                  <Seg key={v} c={c} a={[0, v]} b={[5, v]} series={roles[i]} dash="2 3" width={1.4} />
                ))}
                <ClipG c={c}>
                  <Curve c={c} pts={curves[0]} series="lib-c1" dash="7 5" />
                  <Curve c={c} pts={curves[2]} series="lib-c3" dash="7 5" />
                  <Curve c={c} pts={curves[1]} series="lib-c2" width={3.6} />
                </ClipG>
                <HaloText x={c.box.r - 3} y={c.sy(250) - 6} anchor="end" series="lib-c3">
                  250
                </HaloText>
                <HaloText x={c.box.r - 3} y={c.sy(125) + 15} anchor="end" series="lib-c1">
                  125
                </HaloText>
                <HaloText x={c.sx(1.1)} y={c.sy(187.5) - 30} anchor="start" series="lib-c2">
                  base floor 187.5
                </HaloText>
                {[[0.75, 670.3], [1, 533.5], [4, 193.8]].map(([x, y]) => (
                  <Pt key={x} c={c} x={x} y={y} series="lib-c2" r={4.5} />
                ))}
                <HaloText x={c.sx(0.75) + 10} y={c.sy(670.3) - 8} series="lib-c2">
                  t = τ: 63% of gap closed
                </HaloText>
                <HaloText x={c.sx(1) + 10} y={c.sy(533.5) + 4} series="lib-c2">
                  533.5
                </HaloText>
                <HaloText x={c.sx(4) - 4} y={c.sy(193.8) - 22} anchor="middle" series="lib-c2">
                  193.8
                </HaloText>
                <Seg c={c} a={[4, 150]} b={[4, 880]} series="muted" dash="2 3" width={1.2} />
                <rect x={c.sx(0) - 5} y={c.sy(1500) - 5} width={10} height={10} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} />
                <rect x={c.sx(4) - 5} y={c.sy(150) - 5} width={10} height={10} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} />
                <HaloText x={c.sx(0) + 12} y={c.sy(1500) + 4}>
                  1987: 1500
                </HaloText>
                <HaloText x={c.box.r - 3} y={c.sy(880) - 20} anchor="end">
                  stated in Assignment 3
                </HaloText>
                <HaloText x={c.box.r - 3} y={c.sy(880)} anchor="end">
                  (about 150 ppm by 1991)
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0], '7 5'), label: 'τ = 0.5 year (floor 125)' },
          { swatch: lineSwatch(STROKE[1]), label: 'τ = 0.75 year, base case (floor 187.5)' },
          { swatch: lineSwatch(STROKE[2], '7 5'), label: 'τ = 1.0 year (floor 250)' },
          { swatch: <span className="block h-3 w-3 border-2 border-ink" />, label: 'data stated in Assignment 3' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81Fig() {
  const [s, setS] = useState<I81State>(I81_DEFAULT)
  const set = <K extends keyof I81State>(k: K) => (v: I81State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i81(s), [s])
  const exact = useMemo(() => sample((t) => exactDefect(s, t), 0, s.H, 200), [s])
  const eulerPts = useMemo(() => decimate(r.euler.t.map((t, i) => [t, r.euler.D[i]] as [number, number]), 400), [r.euler])
  const [yLo, yHi] = r.yRange
  const flowsData = useMemo(() => {
    const tt = sample((t) => t, 0, s.H, 120).map(([t]) => t)
    const elim = tt.map((t) => [t, (exactDefect(s, t) - s.Dmin) / s.tau] as [number, number])
    const net = tt.map((t, i) => [t, s.I - elim[i][1]] as [number, number])
    return { elim, net }
  }, [s])
  const fVals = [0, s.I, ...flowsData.elim.map((p) => p[1]), ...flowsData.net.map((p) => p[1])]
  const fLo = Math.min(...fVals)
  const fHi = Math.max(...fVals)
  const fPad = (fHi - fLo || 1) * 0.1
  const xTicks = (w: number) => {
    const t = tidy(0, s.H, w < 380 ? 4 : 8)
    return t.length ? t : [0, s.H]
  }
  const dtOptions = DT_OPTIONS.map((v) => ({ value: String(v), label: `${v} year${v === 1 ? '' : 's'}` }))
  const showMarkers = s.euler && eulerPts.length <= 140
  const last = r.euler.t.length ? r.euler.t[r.euler.t.length - 1] : 0
  return (
    <Fig id="i8-1" number="8.4" kind="Interactive" title="Defect-elimination laboratory: parameters, equilibrium and the time step." note="The solid curve is the exact solution, the markers are Euler steps. Change the parameters to move the equilibrium D_min + I τ; change dt to see integration error, which is a property of the simulation and not of the defect process.">
      <ControlGrid>
        <SliderField label="Initial defect rate D0" value={s.D0} min={0} max={3000} step={10} unit="ppm" onChange={set('D0')} format={(v) => f(v, 0)} />
        <SliderField label="Theoretical minimum Dmin" value={s.Dmin} min={0} max={500} step={5} unit="ppm" onChange={set('Dmin')} format={(v) => f(v, 0)} />
        <SliderField label="Defect introduction rate I" value={s.I} min={0} max={1000} step={10} unit="ppm/year" onChange={set('I')} format={(v) => f(v, 0)} />
        <SliderField label="Average time to eliminate defects τ" value={s.tau} min={0.1} max={3} step={0.05} unit="years" onChange={set('tau')} format={(v) => f(v, 2)} />
        <SliderField label="Horizon H" value={s.H} min={1} max={10} step={0.5} unit="years" onChange={set('H')} format={(v) => f(v, 1)} />
        <SelectField label="Time step dt" value={String(s.dt)} onChange={(v) => set('dt')(Number(v))} options={dtOptions} />
      </ControlGrid>
      <ButtonRow>
        <CheckField label="show Euler" checked={s.euler} onChange={set('euler')} />
        <CheckField label="show flows panel" checked={s.flows} onChange={set('flows')} />
        <ResetButton onClick={() => setS(I81_DEFAULT)} />
      </ButtonRow>
      <div className="mt-4 space-y-4">
        <Panel title="Defect rate D(t) (ppm)">
          <ChartPlot x={[0, s.H]} y={[yLo, yHi]} xTicks={xTicks} yTicks={tidy(yLo, yHi, 6)} xLabel="Years" yLabel="defect rate (ppm)" height={(w) => hh(w) + 60} label={`Defect rate in ppm from ${f(s.D0, 0)} towards the equilibrium ${f(r.Dstar, 1)} over ${f(s.H, 1)} years: exact exponential curve${s.euler ? ` and Euler steps of ${s.dt} year (x = dt/τ = ${f(r.x, 3)}, ${r.status.text})` : ''}.`}>
            {(c) => (
              <g>
                {yLo < 0 ? <BandRect c={c} x={[0, s.H]} y={[yLo, 0]} series="muted" opacity={0.16} /> : null}
                {yLo < 0 ? (
                  <HaloText x={c.box.r - 4} y={c.sy(0) + 15} anchor="end">
                    impossible (negative defect rate)
                  </HaloText>
                ) : null}
                <Seg c={c} a={[0, 0]} b={[s.H, 0]} series="muted" width={1.4} />
                {s.Dmin > 0 ? <Seg c={c} a={[0, s.Dmin]} b={[s.H, s.Dmin]} series="muted" dash="2 3" /> : null}
                <Seg c={c} a={[0, r.Dstar]} b={[s.H, r.Dstar]} series="lib-ink" dash="2 3" />
                {s.tau <= s.H ? <VLine c={c} x={s.tau} series="muted" dash="5 4" /> : null}
                {s.tau * LN2 <= s.H ? <VLine c={c} x={s.tau * LN2} series="muted" dash="2 3" /> : null}
                <ClipG c={c}>
                  <Curve c={c} pts={exact} series="lib-c1" width={2.6} />
                  {s.euler ? <Curve c={c} pts={eulerPts} series="lib-c2" width={1.8} /> : null}
                </ClipG>
                {showMarkers ? eulerPts.map(([x, y], i) => <Pt key={i} c={c} x={x} y={y} series="lib-c2" r={3} />) : null}
                <HaloText x={c.box.r - 4} y={c.sy(r.Dstar) - 6} anchor="end">
                  equilibrium {f(r.Dstar, 1)}
                </HaloText>
                {s.Dmin > 0 ? (
                  <HaloText x={c.box.l + 6} y={c.sy(s.Dmin) + 15}>
                    theoretical minimum
                  </HaloText>
                ) : null}
                {s.tau <= s.H ? (
                  <HaloText x={c.sx(s.tau) + 5} y={c.box.t + 14}>
                    t = τ
                  </HaloText>
                ) : null}
                {s.tau * LN2 <= s.H ? (
                  <HaloText x={c.sx(s.tau * LN2) - 5} y={c.box.t + 30} anchor="end">
                    t = τ ln 2
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        {s.flows ? (
          <Panel title="Flows (ppm per year)">
            <ChartPlot x={[0, s.H]} y={[fLo - fPad, fHi + fPad]} xTicks={xTicks} yTicks={tidy(fLo - fPad, fHi + fPad, 5)} xLabel="Years" yLabel="ppm / year" height={hh} label="Introduction rate I (constant), elimination rate (D − Dmin)/τ along the exact path, and their difference, the net flow.">
              {(c) => (
                <g>
                  <Seg c={c} a={[0, 0]} b={[s.H, 0]} series="muted" width={1.2} />
                  <Seg c={c} a={[0, s.I]} b={[s.H, s.I]} series="lib-c3" width={2.2} />
                  <Curve c={c} pts={flowsData.elim} series="lib-c4" />
                  <Curve c={c} pts={flowsData.net} series="lib-c1" dash="7 5" />
                </g>
              )}
            </ChartPlot>
          </Panel>
        ) : null}
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Exact D(t)' },
          ...(s.euler ? [{ swatch: lineSwatch(STROKE[1]), label: 'Euler steps' }] : []),
          { swatch: lineSwatch('stroke-ink', '2 3'), label: 'equilibrium D_min + I τ' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 't = τ (and t = τ ln 2, dotted)' },
          ...(s.flows
            ? [
                { swatch: lineSwatch(STROKE[2]), label: 'Introduction I' },
                { swatch: lineSwatch(STROKE[3]), label: 'Elimination (D − Dmin)/τ' },
                { swatch: lineSwatch(STROKE[0], '7 5'), label: 'Net flow' },
              ]
            : []),
        ]}
      />
      {s.euler && r.euler.divergedAt !== null ? (
        <Status>
          Euler diverged at step {r.euler.divergedAt}; reduce dt below 2 τ = {f(2 * s.tau, 2)} years. No further points are drawn (the last plotted point is at t = {f(last, 3)}).
        </Status>
      ) : null}
      {s.euler && r.euler.divergedAt === null && r.euler.firstNegative !== null ? <Status>Euler gives a negative defect rate at t = {f(r.euler.firstNegative, 3)} years, which is impossible.</Status> : null}
      {r.notes
        .filter((n) => !n.startsWith('Euler'))
        .map((n) => (
          <Status key={n}>{n.charAt(0).toUpperCase() + n.slice(1)}.</Status>
        ))}
      <StatGrid cols={3}>
        <Stat label="Equilibrium D* = Dmin + I τ" value={`${f(r.Dstar, 1)} ppm`} emphasis />
        <Stat label="Half-life τ ln 2" value={`${f(r.halfLife, 3)} years`} sub={`${f(r.halfLifeMonths, 1)} months`} />
        <Stat label="Time to close 95% of the gap (3 τ)" value={`${f(r.t95, 2)} years`} />
        <Stat label="Exact D at t = 1" value={`${f(r.exact1, 1)} ppm`} />
        <Stat label="Euler D at the step nearest t = 1" value={r.euler1 ? `${f(r.euler1.D, 1)} ppm` : '—'} sub={r.euler1 ? `at t = ${f(r.euler1.t, 3)}` : 'no step in range'} />
        <Stat label="x = dt / τ" value={f(r.x, 3)} sub={`Euler factor 1 − x = ${f(r.factor, 3)}`} />
        <Stat label="Euler status" value={r.status.text} emphasis />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

function F84Fig() {
  const sum = useMemo(() => sample(summerRoom, 0, 50, 200), [])
  const win = useMemo(() => sample(winterRoom, 0, 50, 200), [])
  const occ = useMemo(() => sample(winterWithHeat, 0, 50, 200), [])
  return (
    <Fig id="f8-4" number="8.5" title="The blackout room: summer warming and winter cooling with the same 10-hour half-life." note="Time constant τ = 10/ln 2 = 14.43 hours in both seasons. The winter gap starts twice as large (40 against 20 degrees) and of opposite sign, so it closes twice as fast in degrees per hour, and the same fraction is closed in the same time.">
      <ChartPlot x={[0, 50]} y={[20, 100]} xTicks={[0, 10, 20, 30, 40, 50]} yTicks={[20, 30, 40, 50, 60, 70, 80, 90, 100]} xLabel="Hours after the power cut" yLabel="temperature (°F)" height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.65)))} label="Room temperature in °F against hours after the power cut. Summer: 90 − 20 × 0.5^(t/10), rising from 70 towards 90, with recorded points 70, 80 and 85 at 0, 10 and 20 hours. Winter: 30 + 40 × 0.5^(t/10), falling from 70 towards 30, reaching 50 °F after one half-life of 10 hours. A faint dotted curve for the winter room with occupants (internal heat 0.2 °F per hour) levels at 32.9 °F and crosses 50 at 11.17 hours.">
        {(c) => (
          <g>
            <Seg c={c} a={[0, 90]} b={[50, 90]} series="muted" dash="6 4" />
            <Seg c={c} a={[0, 30]} b={[50, 30]} series="muted" dash="6 4" />
            <Seg c={c} a={[0, 50]} b={[10, 50]} series="muted" dash="2 3" />
            <VLine c={c} x={10} series="muted" dash="2 3" />
            <Curve c={c} pts={occ} series="lib-c3" dash="2 4" opacity={0.7} />
            <Curve c={c} pts={sum} series="lib-c1" />
            <Curve c={c} pts={win} series="lib-c2" />
            {[[0, 70], [10, 80], [20, 85]].map(([x, y]) => (
              <Pt key={x} c={c} x={x} y={y} series="lib-c1" r={5} />
            ))}
            <Pt c={c} x={10} y={50} series="lib-c2" r={5} />
            <HaloText x={c.box.r - 4} y={c.sy(90) - 6} anchor="end">
              outside, summer 90
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(30) + 16} anchor="end">
              outside, winter 30
            </HaloText>
            <HaloText x={c.sx(20)} y={c.sy(85) + 24} anchor="middle" series="lib-c1">
              recorded (Recitation 3)
            </HaloText>
            <HaloText x={c.sx(10) + 10} y={c.sy(50) - 8} series="lib-c2">
              50°F after one half-life
            </HaloText>
            <HaloText x={c.sx(27)} y={c.sy(winterWithHeat(27)) - 9} anchor="start" series="lib-c3">
              with occupants
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Summer room (towards 90 °F)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Winter room (towards 30 °F)' },
          { swatch: lineSwatch(STROKE[2], '2 4'), label: 'Winter room with occupants, q = 0.2 °F/h (crosses 50 at 11.17 h)' },
          { swatch: <span className="block h-3 w-3 rounded-full bg-[var(--lib-c1)]" />, label: 'recorded data (Recitation 3, Part D)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

function PresetButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
      {children}
    </button>
  )
}

function I82Fig() {
  const [s, setS] = useState<I82State>(I82_DEFAULT)
  const set = <K extends keyof I82State>(k: K) => (v: I82State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i82(s), [s])
  const tEnd = 5 * s.h
  const curve = useMemo(() => sample((t) => r.Teq + (s.T0 - r.Teq) * Math.exp(-t / r.tau), 0, tEnd, 200), [r.Teq, r.tau, s.T0, tEnd])
  const [yLo, yHi] = r.yRange
  const yAll = s.q > 0 ? [yLo, yHi, s.Tout] : [yLo, yHi]
  const lo = Math.min(...yAll)
  const hi = Math.max(...yAll)
  const marks = [1, 2, 3, 4, 5].map((k) => k * s.h)
  const timeText = r.time === null ? null : `${f(r.time, 2)} hours (${f(r.halfLives, 2)} half-lives)`
  const beyond = r.time !== null && r.time > tEnd
  return (
    <Fig id="i8-2" number="8.6" kind="Interactive" title="Blackout calculator: from a half-life to a time-to-target." note="The room is a first-order balancing loop whose goal is the outside temperature (plus any internal heat gain times τ). Change the half-life to model better or worse insulation; the time to any target scales with it.">
      <ControlGrid>
        <SliderField label="Outside temperature Tout" value={s.Tout} min={-20} max={110} step={1} unit="°F" onChange={set('Tout')} format={(v) => f(v, 0)} />
        <SliderField label="Initial room temperature T0" value={s.T0} min={30} max={90} step={1} unit="°F" onChange={set('T0')} format={(v) => f(v, 0)} />
        <SliderField label="Half-life h" value={s.h} min={1} max={50} step={0.5} unit="hours" onChange={set('h')} format={(v) => f(v, 1)} />
        <SliderField label="Internal heat gain q" value={s.q} min={0} max={2} step={0.05} unit="°F/hour" onChange={set('q')} format={(v) => f(v, 2)} />
        <SliderField label="Target temperature" value={s.Ttarget} min={-20} max={110} step={1} unit="°F" onChange={set('Ttarget')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <PresetButton onClick={() => setS(I82_SUMMER)}>Recitation summer case</PresetButton>
        <PresetButton onClick={() => setS(I82_WINTER)}>Recitation winter case</PresetButton>
        <ResetButton onClick={() => setS(I82_DEFAULT)} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot x={[0, tEnd]} y={[lo, hi]} xTicks={(w) => (w < 380 ? [0, 2, 4, 5].map((k) => k * s.h) : [0, 1, 2, 3, 4, 5].map((k) => k * s.h))} xFormat={(v) => String(Math.round(v * 100) / 100)} yTicks={tidy(lo, hi, 6)} xLabel="Hours" yLabel="temperature (°F)" height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.6)))} label={`Room temperature in °F over ${f(tEnd, 1)} hours (five half-lives), from ${s.T0} towards the equilibrium ${f(r.Teq, 2)}. ${r.time !== null ? `It reaches ${s.Ttarget} °F after ${f(r.time, 2)} hours.` : r.note ?? ''}`}>
          {(c) => (
            <g>
              {marks.map((m) => (
                <VLine key={m} c={c} x={m} series="muted" dash="2 4" width={1} />
              ))}
              <Seg c={c} a={[0, r.Teq]} b={[tEnd, r.Teq]} series="muted" dash="6 4" />
              {s.q > 0 ? <Seg c={c} a={[0, s.Tout]} b={[tEnd, s.Tout]} series="muted" dash="2 3" /> : null}
              <Seg c={c} a={[0, s.Ttarget]} b={[tEnd, s.Ttarget]} series="lib-c3" dash="2 3" width={1.6} />
              <Curve c={c} pts={curve} series="lib-c1" width={2.6} />
              {r.time !== null && !beyond ? <Pt c={c} x={r.time} y={s.Ttarget} series="lib-c3" r={6} /> : null}
              <HaloText x={c.box.r - 4} y={c.sy(r.Teq) + (s.T0 >= r.Teq ? 15 : -6)} anchor="end">
                equilibrium {f(r.Teq, 2)}
              </HaloText>
              {s.q > 0 ? (
                <HaloText x={c.box.l + 6} y={c.sy(s.Tout) + (s.Tout <= r.Teq ? 15 : -6)}>
                  outside {f(s.Tout, 0)}
                </HaloText>
              ) : null}
              <HaloText x={c.box.l + 6} y={c.sy(s.Ttarget) + (s.Ttarget >= r.Teq ? -6 : 15)} series="lib-c3">
                target {f(s.Ttarget, 0)}
              </HaloText>
              {r.time !== null && !beyond ? (
                <HaloText x={c.sx(r.time) + (r.time > tEnd * 0.7 ? -9 : 9)} y={c.sy(s.Ttarget) + (s.Ttarget >= r.Teq ? 20 : -12)} anchor={r.time > tEnd * 0.7 ? 'end' : 'start'} series="lib-c3">
                  {f(r.time, 2)} h
                </HaloText>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Room temperature T(t)' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'equilibrium' },
          ...(s.q > 0 ? [{ swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'outside temperature (equilibrium minus internal heat)' }] : []),
          { swatch: lineSwatch(STROKE[2], '2 3'), label: 'target (marker: crossing time)' },
          { swatch: boxSw(0, true), label: 'faint dotted verticals: multiples of the half-life' },
        ]}
      />
      {r.note ? <Status>{r.note.charAt(0).toUpperCase() + r.note.slice(1)}.</Status> : null}
      {beyond ? <Status>The crossing is after {f(r.time, 2)} hours, beyond the five half-lives drawn.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="Time constant τ = h / ln 2" value={`${f(r.tau, 2)} hours`} />
        <Stat label="Equilibrium Teq = Tout + q τ" value={`${f(r.Teq, 2)} °F`} />
        <Stat label="Initial rate (Teq − T0) / τ" value={`${f(r.rate, 3)} °F per hour`} />
        <Stat label="Time to target" value={timeText ?? (s.Ttarget === s.T0 ? '0 hours (already there)' : 'never reached')} emphasis />
        <Stat label="T at t = h" value={`${f(r.T1, 2)} °F`} />
        <Stat label="T at t = 2h" value={`${f(r.T2, 2)} °F`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

function F85Fig() {
  const exact = useMemo(() => sample((t) => exactDefect(DEFECT_BASE, t), 0, 5, 200), [])
  const runs = useMemo(() => F85_RUNS.map((dt) => f85Run(dt).map((p) => [p.t, p.D] as [number, number])), [])
  const series = ['lib-c2', 'lib-c3', 'lib-c4', 'lib-ink'] as const
  const radius = [2.2, 2.8, 3.8, 4.4]
  const one = [exactDefect(DEFECT_BASE, 1), ...F85_RUNS.map((_dt, i) => runs[i].find((p) => Math.abs(p[0] - 1) < 1e-9)?.[1] ?? NaN)]
  const rowLabel = ['exact', 'dt = 0.0625', 'dt = 0.125', 'dt = 0.5', 'dt = 1']
  const dstarV = dstar(DEFECT_BASE)
  return (
    <Fig id="f8-5" number="8.7" title="Time-step sensitivity: Euler runs of the defect model with dt from 0.0625 to 1 year." note="Each Euler step multiplies the gap to equilibrium by 1 − dt/τ instead of exp(−dt/τ). With τ = 0.75 year, steps of 0.0625 and 0.125 year are accurate; a 1-year step is longer than the time constant and overshoots.">
      <ChartPlot x={[0, 5]} y={[-400, 1600]} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={[-400, 0, 400, 800, 1200, 1600]} xLabel="Years" yLabel="defect rate (ppm)" height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.7)))} label="Defect rate in ppm over five years: the exact curve 187.5 + 1312.5 exp(−t/0.75) and Euler runs with dt 0.0625, 0.125, 0.5 and 1 year. The dt = 0.5 run reaches the floor 187.5 monotonically (1500, 625, 333.3, 236.1, 203.7, 192.9 …); the dt = 1 run overshoots to −250 ppm after one year, which is impossible, then oscillates (1500, −250, 333.3, 138.9, 203.7, 182.1).">
        {(c) => (
          <g>
            <BandRect c={c} x={[0, 5]} y={[-400, 0]} series="muted" opacity={0.16} />
            <Seg c={c} a={[0, 0]} b={[5, 0]} series="lib-ink" width={2} />
            <Seg c={c} a={[0, dstarV]} b={[5, dstarV]} series="muted" dash="2 3" />
            <Curve c={c} pts={exact} series="lib-c1" width={2.8} />
            {runs.map((pts, i) => (
              <g key={F85_RUNS[i]}>
                <Curve c={c} pts={pts} series={series[i]} width={1.6} />
                {pts.map(([x, y], k) => (
                  <Pt key={k} c={c} x={x} y={y} series={series[i]} r={radius[i]} />
                ))}
              </g>
            ))}
            <HaloText x={c.box.l + 8} y={c.sy(-200)}>
              impossible (negative defect rate)
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(dstarV) - 22} anchor="end">
              equilibrium 187.5
            </HaloText>
            <HaloText x={c.sx(1) + 10} y={c.sy(-250) + 4}>
              −250 ppm: overshoot past the goal
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Exact D(t)' },
          { swatch: lineSwatch(STROKE[1]), label: 'dt = 0.0625 (x = dt/τ = 0.083)' },
          { swatch: lineSwatch(STROKE[2]), label: 'dt = 0.125 (x = 0.167)' },
          { swatch: lineSwatch(STROKE[3]), label: 'dt = 0.5 (x = 0.667)' },
          { swatch: lineSwatch('stroke-ink'), label: 'dt = 1 (x = 1.333)' },
        ]}
      />
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Defect rate at year 1 by method (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">At year 1 (ppm)</caption>
          <thead>
            <tr className="border-b border-line-strong">
              {rowLabel.map((l) => (
                <th key={l} className="px-3 py-1 text-right font-normal text-ink-muted">
                  {l}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {one.map((v, i) => (
                <td key={i} className="px-3 py-1 text-right font-mono">
                  {f(v, 1)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Hint>Euler factor 1 − x per step: 0.917, 0.833, 0.333 and −0.333. A negative factor flips the sign of the gap at every step.</Hint>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch08Visual({ id }: { id: string }): ReactNode {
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
