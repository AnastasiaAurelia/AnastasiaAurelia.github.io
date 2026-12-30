import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { DArr } from '../uc17/shared'
import { Dot, Fig, Key, Lbl, Lines, Panel, PanelGrid, Reading, Seg, Trace, VRule, fixed, snum, ticks } from './shared'
import { F62_CONTROL, F62_TREATED, F63_A, F63_B, I61_DEFAULT, I62_DEFAULT, I62_T, ddTable, gapSeries, isZero, meanPair, preTrend, type DdInputs, type DdTable } from './math-ch06'

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-2':
      return <I62Fig />
    case 'f6-2':
      return <F62Fig />
    default:
      return null
  }
}

/** Push label baselines (pixels) apart so that neighbours are at least `min` px away; returns the adjusted values in input order. */
function spread(ys: number[], min = 13): number[] {
  const order = ys.map((y, i) => [y, i] as const).sort((a, b) => a[0] - b[0])
  const out = [...ys]
  let prev = Number.NEGATIVE_INFINITY
  for (const [y, i] of order) {
    out[i] = Math.max(y, prev + min)
    prev = out[i]
  }
  return out
}

const stepFor = (lo: number, hi: number) => (hi - lo <= 10 ? 1 : hi - lo <= 20 ? 2 : 5)
const periodFmt = (v: number) => (v === 0 ? 'Before' : v === 1 ? 'After' : '')

/* ───────────────────────── 2 × 2 plot (f6-1 and i6-1) ───────────────────────── */

function DdPlot({ t, range, extra }: { t: DdTable; range: [number, number]; extra: boolean }) {
  const step = stepFor(range[0], range[1])
  const first = Math.ceil(range[0] / step) * step
  const desc = `Control ${fixed(t.C0, 1)} to ${fixed(t.C1, 1)}; treated ${fixed(t.T0, 1)} to ${fixed(t.T1, 1)}; counterfactual treated path ${fixed(t.T0, 1)} to ${fixed(t.counterfactual, 1)}. DD = ${fixed(t.dd, 1)}.`
  return (
    <ChartPlot
      x={[-0.4, 1.4]}
      y={range}
      xTicks={[0, 1]}
      xFormat={periodFmt}
      yTicks={ticks(first, range[1], step)}
      yFormat={(v) => fixed(v, 0)}
      yLabel="Full-time-equivalent employees per store"
      height={(w) => Math.round(Math.min(420, Math.max(330, w * 0.78)))}
      label={desc}
    >
      {(c) => {
        const left = spread([c.sy(t.C0), c.sy(t.T0)])
        const rightValues = [c.sy(t.C1), c.sy(t.T1), c.sy(t.counterfactual)]
        if (extra) rightValues.push(c.sy(t.noPolicy))
        const right = spread(rightValues)
        return (
          <g>
            <Trace pts={[[0, t.C0], [1, t.C1]]} c={c} series="lib-c1" width={2.75} />
            <Trace pts={[[0, t.T0], [1, t.T1]]} c={c} series="lib-c2" width={2.75} />
            <Trace pts={[[0, t.T0], [1, t.counterfactual]]} c={c} series="lib-c2" dashed width={2.25} />
            {extra ? <Trace pts={[[0, t.T0], [1, t.noPolicy]]} c={c} series="lib-c3" dashed width={2.25} /> : null}
            <Dot c={c} at={[0, t.C0]} r={5.5} series="lib-c1" />
            <Dot c={c} at={[1, t.C1]} r={5.5} series="lib-c1" />
            <Dot c={c} at={[0, t.T0]} r={5.5} series="lib-c2" />
            <Dot c={c} at={[1, t.T1]} r={5.5} series="lib-c2" />
            <Dot c={c} at={[1, t.counterfactual]} r={5.5} series="lib-c2" hollow />
            {extra ? <Dot c={c} at={[1, t.noPolicy]} r={5} series="lib-c3" hollow /> : null}
            <DArr c={c} a={[1, t.counterfactual]} b={[1, t.T1]} series="lib-c4" width={2.5} />
            <Lbl c={c} at={[1, (t.counterfactual + t.T1) / 2]} dx={-10} dy={4} anchor="end" size={11} series="lib-c4" bold>
              DD = {fixed(t.dd, 1)}
            </Lbl>
            <HaloText x={c.sx(0) - 9} y={left[0] + 4} anchor="end" size={11} bold>
              {fixed(t.C0, 1)}
            </HaloText>
            <HaloText x={c.sx(0) - 9} y={left[1] + 4} anchor="end" size={11} bold>
              {fixed(t.T0, 1)}
            </HaloText>
            {[t.C1, t.T1, t.counterfactual, ...(extra ? [t.noPolicy] : [])].map((v, i) => (
              <HaloText key={i} x={c.sx(1) + 9} y={right[i] + 4} size={11} bold>
                {fixed(v, 1)}
              </HaloText>
            ))}
          </g>
        )
      }}
    </ChartPlot>
  )
}

/* ───────────────────────── f6-1 ───────────────────────── */

const F61_INPUTS: DdInputs = { baseline: 23, gap: -3, common: -1.5, differential: 0, effect: 2.5 }

function F61Fig() {
  const t = ddTable(F61_INPUTS)
  return (
    <Fig
      id="f6-1"
      number="6.1"
      evidence="FORMAL MODEL"
      title="The treated group's actual outcome compared with the counterfactual path that follows the control group's change."
      note="Horizontal axis is the survey period, vertical axis average jobs per store (invented data). The dashed line shows where the treated group would be if its change equalled the control group's; the vertical gap at After is the DD estimate, 2.5."
    >
      <DdPlot t={t} range={[16, 24]} extra={false} />
      <Key
        items={[
          { series: 'lib-c1', text: 'Control (PA-like)' },
          { series: 'lib-c2', text: 'Treated (NJ-like)' },
          { series: 'lib-c2', text: "Counterfactual: treated follows control's change (dashed, open marker)" },
          { series: 'lib-c4', text: 'DD arrow' },
        ]}
      />
      <Reading items={[`Baseline gap (treated minus control) ${snum(t.T0 - t.C0, 1)}. Control change ${snum(t.controlChange, 1)}, treated change ${snum(t.treatedChange, 1)}, DD = ${fixed(t.dd, 1)}.`]} />
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

function I61Fig() {
  const [v, setV] = useState<DdInputs>(I61_DEFAULT)
  const set = (p: Partial<DdInputs>) => setV((cur) => ({ ...cur, ...p }))
  const t = ddTable(v)
  const none = isZero(v.differential)
  return (
    <Fig
      id="i6-1"
      number="6.2"
      kind="Interactive"
      title="Build a 2 by 2 table and see when DD recovers the true effect."
      note="Move any slider and watch which readouts change. Baseline gap and common trend never change the DD; the differential trend shifts the DD one for one."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Control baseline level" label="Control baseline level" value={v.baseline} min={0} max={50} step={0.5} onChange={(x) => set({ baseline: x })} format={(x) => fixed(x, 1)} />
        <StrictSliderField name="Baseline gap" label="Baseline gap (treated minus control)" value={v.gap} min={-10} max={10} step={0.5} onChange={(x) => set({ gap: x })} format={(x) => fixed(x, 1)} />
        <StrictSliderField name="Common trend" label="Common trend" value={v.common} min={-5} max={5} step={0.1} onChange={(x) => set({ common: x })} format={(x) => fixed(x, 1)} />
        <StrictSliderField name="Differential trend" label="Differential trend (treated only, unrelated to the policy)" value={v.differential} min={-3} max={3} step={0.1} onChange={(x) => set({ differential: x })} format={(x) => fixed(x, 1)} />
        <StrictSliderField name="True policy effect" label="True policy effect" value={v.effect} min={-5} max={5} step={0.1} onChange={(x) => set({ effect: x })} format={(x) => fixed(x, 1)} />
      </ControlGrid>
      <ButtonRow label="Reset">
        <ResetButton onClick={() => setV(I61_DEFAULT)} />
      </ButtonRow>
      <div className="mt-6">
        <DdPlot t={t} range={t.range} extra={!none} />
        <Key
          items={[
            { series: 'lib-c1', text: 'Control (PA-like)' },
            { series: 'lib-c2', text: 'Treated (NJ-like)' },
            { series: 'lib-c2', text: "Counterfactual: treated follows control's change (dashed)" },
            ...(none ? [] : [{ series: 'lib-c3' as const, text: 'Treated path without the policy, including the differential trend (dashed)' }]),
            { series: 'lib-c4', text: 'DD arrow' },
          ]}
        />
      </div>
      <Lines>
        <p aria-live="polite" className={none ? '' : 'text-accent'}>
          {none ? 'Common trends holds: DD equals the true effect.' : `Common trends fails: DD is off by ${fixed(Math.abs(t.bias), 1)}.`}
        </p>
      </Lines>
      <StatGrid cols={4} className="mt-4">
        <Stat label="Control before C0" value={fixed(t.C0, 1)} />
        <Stat label="Control after C1" value={fixed(t.C1, 1)} />
        <Stat label="Treated before T0" value={fixed(t.T0, 1)} />
        <Stat label="Treated after T1" value={fixed(t.T1, 1)} />
        <Stat label="Control change" value={fixed(t.controlChange, 1)} />
        <Stat label="Treated change" value={fixed(t.treatedChange, 1)} />
        <Stat label="DD estimate" value={fixed(t.dd, 1)} emphasis />
        <Stat label="Bias = DD − true effect" value={fixed(isZero(t.bias) ? 0 : t.bias, 1)} sub="equals the differential trend" />
        <Stat label="Before-after T1 − T0" value={fixed(t.beforeAfter, 1)} />
        <Stat label="After-only T1 − C1" value={fixed(t.afterOnly, 1)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function GapPanel({ gaps, P, text, name }: { gaps: number[]; P: number; text: [string, string]; name: string }) {
  const r = preTrend(gaps, P)
  const a = r.intercept as number
  const b = r.slope as number
  return (
    <ChartPlot
      x={[0.5, 5.5]}
      y={[-12, -4]}
      xTicks={[1, 2, 3, 4, 5]}
      xFormat={(v) => String(v)}
      yTicks={ticks(-12, -4, 2)}
      yFormat={(v) => fixed(v, 0)}
      xLabel="Period"
      yLabel="Treated minus control gap"
      height={(w) => Math.round(Math.min(360, Math.max(290, w * 0.8)))}
      label={`${name}: gap points ${gaps.join(', ')}. Pre-period line gap = ${fixed(a, 0)} + ${fixed(b, 0)} t, extended to periods 4 and 5. ${text[0]}, ${text[1]}.`}
    >
      {(c) => (
        <g>
          <VRule c={c} x={3.5} series="muted" dashed width={1.5} />
          <Trace pts={[[1, a + b], [3, a + 3 * b]]} c={c} series="lib-c2" width={2.5} />
          <Trace pts={[[3, a + 3 * b], [5, a + 5 * b]]} c={c} series="lib-c2" dashed width={2.25} />
          {gaps.map((g, i) => (
            <Dot key={i} c={c} at={[i + 1, g]} r={5} series="lib-c1" />
          ))}
          <Lbl c={c} at={[0.5, -4]} dx={6} dy={16} size={11} bold>
            {text[0]}
          </Lbl>
          <Lbl c={c} at={[0.5, -4]} dx={6} dy={30} size={11} bold>
            {text[1]}
          </Lbl>
          <Lbl c={c} at={[3.5, -11.6]} dx={5} size={11}>
            policy starts
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F63Fig() {
  const a = preTrend(F63_A, 4)
  const b = preTrend(F63_B, 4)
  const txt = (r: ReturnType<typeof preTrend>): [string, string] => [`naive DD = ${fixed(r.naive, 1)}`, `adjusted = ${fixed(r.adjusted as number, 1)}`]
  return (
    <Fig
      id="f6-3"
      number="6.3"
      title="A flat pre-period gap supports common trends; a rising pre-period gap warns that the jump may be an illusion."
      note="Each point is the treated-minus-control average in one period (invented data). In case B the policy has no effect: the post-period points lie on the extension of the pre-period line."
    >
      <PanelGrid>
        <Panel title="Case A: flat pre-gap">
          <GapPanel gaps={F63_A} P={4} text={txt(a)} name="Case A, flat pre-gap" />
        </Panel>
        <Panel title="Case B: drifting pre-gap">
          <GapPanel gaps={F63_B} P={4} text={txt(b)} name="Case B, drifting pre-gap" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Treated minus control gap in each period' },
          { series: 'lib-c2', text: 'Pre-period fit (solid) and its extension (dashed)' },
        ]}
      />
      <Reading items={[`Case A: naive DD = ${fixed(a.naive, 1)}, adjusted = ${fixed(a.adjusted as number, 1)}. Case B: naive DD = ${fixed(b.naive, 1)}, adjusted = ${fixed(b.adjusted as number, 1)}. The dotted vertical line marks the policy start between periods 3 and 4.`]} />
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62Fig() {
  const D = I62_DEFAULT
  const [s, setS] = useState<number>(D.s)
  const [e, setE] = useState<number>(D.e)
  const [P, setP] = useState<number>(D.P)
  const gaps = gapSeries(s, e, P)
  const r = preTrend(gaps, P)
  const a = r.intercept as number
  const b = r.slope as number
  const ext = [a + b * (P - 1), a + b * I62_T]
  const lo = Math.floor(Math.min(...gaps, ext[0], ext[1]) - 1)
  const hi = Math.ceil(Math.max(...gaps, ext[0], ext[1]) + 1)
  const step = stepFor(lo, hi)
  const reset = () => {
    setS(D.s)
    setE(D.e)
    setP(D.P)
  }
  return (
    <Fig
      id="i6-2"
      number="6.4"
      kind="Interactive"
      title="Change the pre-trend and the effect, and see which estimators move."
      note="The vertical axis is treated minus control. Only the naive estimate responds to the differential trend s; the adjusted estimate stays at the true effect."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="Differential trend s" label="Differential trend s" value={s} min={-2} max={2} step={0.1} onChange={setS} format={(v) => fixed(v, 1)} />
        <StrictSliderField name="True effect e" label="True effect e" value={e} min={-5} max={5} step={0.5} onChange={setE} format={(v) => fixed(v, 1)} />
        <StrictSliderField name="Policy start period P" label="Policy start period P" value={P} min={3} max={5} step={1} onChange={setP} format={(v) => String(v)} />
      </ControlGrid>
      <ButtonRow label="Reset">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={[0.5, I62_T + 0.5]}
          y={[lo, hi]}
          xTicks={ticks(1, I62_T, 1)}
          xFormat={(v) => String(v)}
          yTicks={ticks(Math.ceil(lo / step) * step, hi, step)}
          yFormat={(v) => fixed(v, 0)}
          xLabel="Period"
          yLabel="Treated minus control gap"
          height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.65)))}
          label={`Gap series ${gaps.map((g) => fixed(g, 1)).join(', ')} over six periods; policy starts in period ${P}. Pre-period fit slope ${fixed(b, 2)} extended as a dashed line. Naive DD ${fixed(r.naive, 2)}, adjusted ${fixed(r.adjusted as number, 2)}.`}
        >
          {(c) => (
            <g>
              <VRule c={c} x={P - 0.5} series="muted" dashed width={1.5} />
              <Trace pts={[[1, a + b], [P - 1, a + b * (P - 1)]]} c={c} series="lib-c2" width={2.5} />
              <Trace pts={[[P - 1, a + b * (P - 1)], [I62_T, a + b * I62_T]]} c={c} series="lib-c2" dashed width={2.25} />
              {gaps.map((g, i) => (
                <Dot key={i} c={c} at={[i + 1, g]} r={5} series="lib-c1" />
              ))}
              <Lbl c={c} at={[P - 0.5, lo]} dx={5} dy={-6} size={11}>
                policy starts
              </Lbl>
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Treated minus control gap' },
            { series: 'lib-c2', text: 'Pre-period fit (solid) and extension (dashed)' },
          ]}
        />
      </div>
      <Lines>{P === 3 ? <p>Only 2 pre-periods: slope is exact but untestable.</p> : null}</Lines>
      <StatGrid cols={2} className="mt-4">
        <Stat label="Gap series g₁ … g₆" value={gaps.map((g) => fixed(g, 1)).join(', ')} />
        <Stat label="Pre-trend slope" value={fixed(b, 2)} />
        <Stat label="Naive DD" value={fixed(r.naive, 2)} />
        <Stat label="Adjusted estimate" value={fixed(r.adjusted as number, 2)} emphasis />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const mc = meanPair(F62_CONTROL)
  const mt = meanPair(F62_TREATED)
  const gc = mc[1] - mc[0]
  const gt = mt[1] - mt[0]
  return (
    <Fig
      id="f6-2"
      number="6.5"
      title="Each child's pretest and posttest, joined by a line, for control and treated schools."
      note="Each thin line is one child (invented data). The thick lines are group means; both start at 45, and the treated line rises 9 points more than the control line."
    >
      <ChartPlot
        x={[-0.3, 1.5]}
        y={[30, 70]}
        xTicks={[0, 1]}
        xFormat={(v) => (v === 0 ? 'Pretest' : 'Posttest')}
        yTicks={ticks(30, 70, 10)}
        yFormat={(v) => fixed(v, 0)}
        yLabel="Test score"
        height={(w) => Math.round(Math.min(420, Math.max(330, w * 0.8)))}
        label={`Pretest and posttest scores of six children. Control children: ${F62_CONTROL.map((p) => `${p[0]} to ${p[1]}`).join(', ')}; mean ${fixed(mc[0], 0)} to ${fixed(mc[1], 0)}, gain ${fixed(gc, 0)}. Treated children: ${F62_TREATED.map((p) => `${p[0]} to ${p[1]}`).join(', ')}; mean ${fixed(mt[0], 0)} to ${fixed(mt[1], 0)}, gain ${fixed(gt, 0)}. DD = ${fixed(gt - gc, 0)}.`}
      >
        {(c) => (
          <g>
            {F62_CONTROL.map((p, i) => (
              <Seg key={`c${i}`} c={c} a={[0, p[0]]} b={[1, p[1]]} series="lib-c1" width={1.25} />
            ))}
            {F62_TREATED.map((p, i) => (
              <Seg key={`t${i}`} c={c} a={[0, p[0]]} b={[1, p[1]]} series="lib-c2" width={1.25} />
            ))}
            {[...F62_CONTROL, ...F62_TREATED].map((p, i) => (
              <g key={i}>
                <Dot c={c} at={[0, p[0]]} r={3} series={i < 3 ? 'lib-c1' : 'lib-c2'} />
                <Dot c={c} at={[1, p[1]]} r={3} series={i < 3 ? 'lib-c1' : 'lib-c2'} />
              </g>
            ))}
            <Trace pts={[[0, mc[0]], [1, mc[1]]]} c={c} series="lib-c1" width={4} />
            <Trace pts={[[0, mt[0]], [1, mt[1]]]} c={c} series="lib-c2" width={4} />
            <Dot c={c} at={[0, mc[0]]} r={6} series="lib-ink" />
            <Dot c={c} at={[1, mc[1]]} r={6} series="lib-c1" />
            <Dot c={c} at={[1, mt[1]]} r={6} series="lib-c2" />
            <Lbl c={c} at={[0.5, (mc[0] + mc[1]) / 2]} dy={20} anchor="middle" size={11} series="lib-c1" bold>
              gain {fixed(gc, 0)}
            </Lbl>
            <Lbl c={c} at={[0.5, (mt[0] + mt[1]) / 2]} dy={-12} anchor="middle" size={11} series="lib-c2" bold>
              gain {fixed(gt, 0)}
            </Lbl>
            <DArr c={c} a={[1.12, mc[1]]} b={[1.12, mt[1]]} series="lib-c4" width={2.5} />
            <Lbl c={c} at={[1.12, (mc[1] + mt[1]) / 2]} dx={8} dy={4} size={11} series="lib-c4" bold>
              DD = {fixed(gt - gc, 0)}
            </Lbl>
            <Lbl c={c} at={[0, mc[0]]} dx={-9} dy={4} anchor="end" size={11} bold>
              {fixed(mc[0], 0)}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Control children (thin) and their mean (thick)' },
          { series: 'lib-c2', text: 'Treated children (thin) and their mean (thick)' },
          { series: 'lib-c4', text: 'DD: difference of the two mean gains' },
        ]}
      />
      <Reading items={[`Mean gains: control ${fixed(gc, 0)} (45 to ${fixed(mc[1], 0)}), treated ${fixed(gt, 0)} (45 to ${fixed(mt[1], 0)}); DD = ${fixed(gt - gc, 0)}.`]} />
    </Fig>
  )
}
