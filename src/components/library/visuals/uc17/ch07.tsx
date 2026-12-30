import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { VBracket } from '../uc11/draw'
import { Area, Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Trace, VRule, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import {
  F71,
  F72,
  F73_POINTS,
  F73_SEGMENTS,
  F74_KINKS,
  F74_ORIGINAL,
  F74_PATH,
  F75,
  F75_POINTS,
  I71_DEFAULT,
  I72_DEFAULT,
  VERDICT_TEXT,
  decompose,
  i71CMax,
  indifferenceC,
  reservationWage,
  subsistenceWage,
  supply,
  supplyCurve,
} from './math-ch07'

const sg = (v: number, d: number) => fixed(v, d, true)
const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(400, Math.max(260, w * 0.72)))
const half = (w: number) => Math.round(Math.min(320, Math.max(240, w * 0.8)))

/* ───────────────────────── f7-1 ───────────────────────── */

function F71Fig() {
  const w = F71.wage
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The time budget line: leisure costs the wage."
      note="The horizontal axis counts leisure; hours of work are 24 minus leisure and run leftwards. The slope of the budget line is the wage, the price of an hour of leisure in dollars of consumption. An allowance shifts the line up without changing its slope."
    >
      <ChartPlot
        x={[0, 24]}
        y={[0, 360]}
        xTicks={(wd) => thin(ticks(0, 24, 4), wd, 300)}
        yTicks={ticks(0, 360, 60)}
        xLabel="Leisure n (hours per day)"
        yLabel="Consumption c ($ per day)"
        padBottom={24}
        padRight={20}
        height={(wd) => tall(wd) + 24}
        label="Time budget line with wage 12 dollars per hour and no other income: c = 288 − 12n from (0, 288) to (24, 0). A dashed line for an allowance of 24 dollars, c = 312 − 12n, runs from (0, 312) to (24, 24). Point P = (16, 96) on the first line: 16 hours of leisure, 8 hours of work, consumption 96. A second scale under the horizontal axis counts hours of work from 24 at the left to 0 at the right. A bracket on the vertical axis marks full income 24w = 288."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[0, F71.line(0, w, F71.allowance)], [24, F71.line(24, w, F71.allowance)]]} c={c} series="lib-c3" width={2.25} dashed />
                <Trace pts={[[0, F71.line(0, w, 0)], [24, F71.line(24, w, 0)]]} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <Lbl c={c} at={[10, F71.line(10, w, 0)]} dx={8} dy={-8} series="lib-c1" bold size={11}>
                {short ? 'slope −12' : 'slope = −w = −12'}
              </Lbl>
              <Lbl c={c} at={[2, F71.line(2, w, F71.allowance)]} dx={6} dy={-8} series="lib-c3" bold size={11}>
                {short ? 'm = 24' : 'with allowance m = 24'}
              </Lbl>
              <VRule c={c} x={F71.P[0]} y0={0} y1={F71.P[1]} series="muted" dotted />
              <HRule c={c} y={F71.P[1]} x0={0} x1={F71.P[0]} series="muted" dotted />
              <ChartMarker c={c} at={F71.P} series="lib-c2" size={5.5} />
              <Lbl c={c} at={F71.P} dx={-8} dy={-10} anchor="end" series="lib-c2" bold size={11}>
                {short ? 'P: c = 96' : '16 h leisure, 8 h work, c = 96'}
              </Lbl>
              <VBracket x={c.box.l + 10} y1={c.sy(0)} y2={c.sy(288)} series="muted" />
              <Lbl c={c} at={[0, 288]} dx={18} dy={-8} size={11}>
                {short ? '24w' : 'full income 24w'}
              </Lbl>
              <g className="fill-ink-muted" fontSize={11}>
                {ticks(0, 24, 4).map((n) => (
                  <text key={n} x={c.sx(n)} y={c.box.b + 33} textAnchor="middle">
                    {24 - n}
                  </text>
                ))}
                <text x={c.box.l - 6} y={c.box.b + 33} textAnchor="end">
                  work
                </text>
              </g>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line c = 288 − 12n (slope −w = −12)' },
          { series: 'lib-c3', text: 'With an allowance of 24 dollars: c = 312 − 12n (dashed)' },
          { series: 'lib-c2', text: 'P = (16, 96): 16 hours of leisure, 8 hours of work, consumption 96' },
        ]}
      />
      <Reading
        items={[
          'The second row of numbers under the horizontal axis counts hours of work from 24 (left) to 0 (right) — "hours of work".',
          'The bracket on the vertical axis marks full income 24w = 288: what the worker would consume by working all 24 hours.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

function I71Fig() {
  const [s, setS] = useState<{ a: number; m: number; w0: number; w1: number }>({ ...I71_DEFAULT })
  const d = decompose(s.a, s.m, s.w0, s.w1)
  const cMax = i71CMax(s.m, s.w0, s.w1)
  const ok = !d.corner && !d.noChange
  const A: [number, number] = [d.n0, d.c0]
  const B: [number, number] = [d.nc, d.cc]
  const C: [number, number] = [d.n1, d.c1]
  const yStep = cMax > 600 ? 200 : cMax > 300 ? 100 : 50
  const yMax = Math.ceil(cMax / yStep) * yStep
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="Pull apart the substitution and income effects of a wage change."
      note="Points A, B and C are the old optimum, the compensated optimum on the imaginary budget line BC*, and the new optimum. Moving A to B changes only the price of leisure; moving B to C changes only purchasing power. With m = 0 the two effects on hours are equal and opposite."
    >
      <ControlGrid>
        <StrictSliderField name="Consumption weight a" label="Consumption weight a" value={s.a} min={0.2} max={0.8} step={0.05} onChange={(v) => setS({ ...s, a: v })} format={fmtN} />
        <StrictSliderField name="Non-labor income m" label="Non-labor income m" value={s.m} min={0} max={200} step={5} unit="dollars per day" onChange={(v) => setS({ ...s, m: v })} format={fmtN} />
        <StrictSliderField name="Old wage w0" label="Old wage w0" value={s.w0} min={2} max={30} step={1} unit="dollars per hour" onChange={(v) => setS({ ...s, w0: v })} format={fmtN} />
        <StrictSliderField name="New wage w1" label="New wage w1" value={s.w1} min={2} max={60} step={1} unit="dollars per hour" onChange={(v) => setS({ ...s, w1: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...I71_DEFAULT })} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 24]}
          y={[0, yMax]}
          xTicks={(wd) => thin(ticks(0, 24, 4), wd, 300)}
          yTicks={ticks(0, yMax, yStep)}
          xLabel="Leisure n (hours per day)"
          yLabel="Consumption c ($ per day)"
          height={(wd) => Math.round(Math.min(440, Math.max(280, wd * 0.8)))}
          label={`Labor-leisure choice with utility c^a n^(1−a). Old budget line c = ${24 * s.w0 + s.m} − ${s.w0}n and new budget line c = ${24 * s.w1 + s.m} − ${s.w1}n.${ok ? ` Old optimum A = (${fixed(d.n0, 2)}, ${fixed(d.c0, 2)}), compensated optimum B = (${fixed(d.nc, 2)}, ${fixed(d.cc, 2)}) on the dashed imaginary line, new optimum C = (${fixed(d.n1, 2)}, ${fixed(d.c1, 2)}). Arrow A to B is the substitution effect, B to C the income effect.` : ' No decomposition is drawn.'}`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 440)
            return (
              <g>
                <ClipBox c={c}>
                  {ok ? <Trace pts={sampleFn((n) => indifferenceC(d.u0, s.a, n), 1, 24, 160)} c={c} series="muted" width={1.5} /> : null}
                  {ok ? <Trace pts={sampleFn((n) => indifferenceC(d.u1, s.a, n), 1, 24, 160)} c={c} series="muted" width={1.5} opacity={0.6} /> : null}
                  <Trace pts={[[0, 24 * s.w0 + s.m], [24, s.m]]} c={c} series="lib-c1" width={2.5} />
                  {s.w1 !== s.w0 ? <Trace pts={[[0, 24 * s.w1 + s.m], [24, s.m]]} c={c} series="lib-c2" width={2.5} /> : null}
                  {ok ? <Trace pts={[[0, d.cc + s.w1 * d.nc], [24, d.cc + s.w1 * (d.nc - 24)]]} c={c} series="lib-c3" width={2} dashed /> : null}
                </ClipBox>
                {!d.corner ? (
                  <g>
                    <ChartMarker c={c} at={A} series="lib-c1" size={5} />
                    <Lbl c={c} at={A} dx={9} dy={-9} bold size={12}>
                      A
                    </Lbl>
                  </g>
                ) : null}
                {ok ? (
                  <g>
                    <Arr c={c} from={A} to={B} series="lib-c3" width={2} />
                    <Arr c={c} from={B} to={C} series="lib-c2" width={2} />
                    <ChartMarker c={c} at={B} series="lib-c3" size={5} />
                    <ChartMarker c={c} at={C} series="lib-c2" size={5} />
                    <Lbl c={c} at={B} dx={-9} dy={-9} anchor="end" bold size={12}>
                      B
                    </Lbl>
                    <Lbl c={c} at={C} dx={9} dy={-9} bold size={12}>
                      C
                    </Lbl>
                    <Lbl c={c} at={[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]} dx={-8} dy={short ? 14 : 4} anchor="end" series="lib-c3" bold size={11}>
                      {short ? 'subst.' : 'substitution effect'}
                    </Lbl>
                    <Lbl c={c} at={[(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]} dx={8} dy={short ? -14 : -6} series="lib-c2" bold size={11}>
                      {short ? 'income' : 'income effect'}
                    </Lbl>
                  </g>
                ) : null}
                {s.w1 === s.w0 && !d.corner ? (
                  <Lbl c={c} at={[12, yMax]} dy={22} anchor="middle" size={11}>
                    A = B = C
                  </Lbl>
                ) : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Old budget line (slope −w0)' },
          { series: 'lib-c2', text: 'New budget line (slope −w1)' },
          { series: 'lib-c3', text: 'Imaginary line BC* through B with slope −w1 (dashed)' },
          { series: 'lib-ink', text: 'Grey curves: indifference curves through A and C' },
        ]}
      />
      {d.corner ? (
        <StatGrid cols={3}>
          <Stat label="Status" value="corner solution" sub="the worker chooses not to work (0 hours)" emphasis />
          <Stat label="Hours of work at A" value={fixed(Math.max(0, Math.min(24, d.h0)), 2)} sub="hours" />
          <Stat label="Hours of work at C" value={fixed(Math.max(0, Math.min(24, d.h1)), 2)} sub="hours" />
        </StatGrid>
      ) : (
        <StatGrid cols={3}>
          <Stat label="Leisure at A, B, C" value={`${fixed(d.n0, 2)}, ${fixed(d.nc, 2)}, ${fixed(d.n1, 2)}`} sub="n0, n_c, n1 (hours)" />
          <Stat label="Hours of work at A → C" value={`${fixed(d.h0, 2)} → ${fixed(d.h1, 2)}`} sub="24 − n (hours)" />
          <Stat label="Substitution effect on hours" value={sg(d.substitution, 2)} sub="n0 − n_c" />
          <Stat label="Income effect on hours" value={sg(d.income, 2)} sub="n_c − n1" />
          <Stat label="Total change in hours" value={d.noChange ? '0.00' : sg(d.total, 2)} sub="(24 − n1) − (24 − n0)" emphasis />
          <Stat label="Verdict" value={d.noChange ? 'no change' : VERDICT_TEXT[d.verdict]} emphasis />
        </StatGrid>
      )}
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {d.noChange ? <p>no wage change: all three points coincide</p> : null}
        {d.corner ? <p>corner solution: the worker chooses not to work (0 hours); the decomposition is not shown</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72Panel({ kind }: { kind: 'leisure' | 'labor' }) {
  const leis = kind === 'leisure'
  const pts = leis ? F72.leisure : F72.labor
  const [p1, p2] = pts
  const slope = (p2[1] - p1[1]) / (p2[0] - p1[0])
  const line = (x: number) => p1[1] + slope * (x - p1[0])
  const x0 = leis ? 9 : 5
  const x1 = leis ? 19 : 15
  return (
    <ChartPlot
      x={[0, 24]}
      y={[0, 20]}
      xTicks={(wd) => thin(ticks(0, 24, 4), wd, 300)}
      yTicks={ticks(0, 20, 5)}
      xLabel={leis ? 'Leisure (hours)' : 'Hours of labor'}
      yLabel="Wage ($ per hour)"
      height={half}
      label={leis ? 'Demand for leisure: wage on the vertical axis, leisure on the horizontal axis. Points (16, 8) and (12, 14) joined by a downward-sloping line. Dotted guides at wages 8 and 14.' : 'Supply of labor: wage on the vertical axis, hours of labor on the horizontal axis. Points (8, 8) and (12, 14) joined by an upward-sloping line. Dotted guides at wages 8 and 14.'}
    >
      {(c: ChartCtx) => (
        <g>
          <HRule c={c} y={F72.W1} series="muted" dotted />
          <HRule c={c} y={F72.W2} series="muted" dotted />
          <ClipBox c={c}>
            <Trace pts={[[x0, line(x0)], [x1, line(x1)]]} c={c} series={leis ? 'lib-c1' : 'lib-c2'} width={2.75} />
          </ClipBox>
          {pts.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <ChartMarker c={c} at={[x, y]} series={leis ? 'lib-c1' : 'lib-c2'} size={5} />
              <Lbl c={c} at={[x, y]} dx={leis ? 8 : -8} dy={leis ? -9 : 17} anchor={leis ? 'start' : 'end'} bold size={11}>
                {`(${x}, ${y})`}
              </Lbl>
            </g>
          ))}
          <Lbl c={c} at={[0, F72.W1]} dx={6} dy={-5} size={11}>
            W1
          </Lbl>
          <Lbl c={c} at={[0, F72.W2]} dx={6} dy={-5} size={11}>
            W2
          </Lbl>
          <Lbl c={c} at={[leis ? x0 : x1, leis ? line(x0) : line(x1)]} dx={leis ? -6 : 6} dy={leis ? -8 : -10} anchor={leis ? 'end' : 'start'} series={leis ? 'lib-c1' : 'lib-c2'} bold size={11}>
            {leis ? 'demand' : 'supply'}
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F72Fig() {
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="From demand for leisure to supply of labor."
      note="The left panel shows how much leisure the worker demands at each wage, the right panel the same choice expressed as hours of labor. The wage is the price of leisure in both. As long as the substitution effect dominates, labor supply slopes upward."
    >
      <PanelGrid>
        <Panel title="Demand for leisure" footer="At W1 = 8 the worker takes 16 hours of leisure; at W2 = 14, 12 hours.">
          <F72Panel kind="leisure" />
        </Panel>
        <Panel title="Supply of labor" footer="Labor = 24 − leisure: the same two choices are 8 and 12 hours of work.">
          <F72Panel kind="labor" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand for leisure: (16, 8) and (12, 14)' },
          { series: 'lib-c2', text: 'Supply of labor: (8, 8) and (12, 14)' },
        ]}
      />
      <Reading items={['The dotted horizontal guides at W1 = 8 and W2 = 14 carry across both panels. The conversion between the panels is labor = 24 − leisure (16 → 8, 12 → 12).']} />
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

function I72Fig() {
  const [s, setS] = useState<{ N: number; w: number }>({ ...I72_DEFAULT })
  const r = supply(s.N, s.w)
  const wR = reservationWage(s.N)
  const wS = subsistenceWage(s.N)
  const curve = supplyCurve(s.N)
  return (
    <Fig
      id="i7-2"
      number="7.4"
      kind="Interactive"
      title="One formula, three shapes of labor supply."
      note="Hours are on the horizontal axis and the wage on the vertical axis, as in a supply diagram. N is non-labor income minus subsistence consumption. For N > 0 a higher wage raises hours, for N < 0 it lowers them. This family has only one of the three shapes at a time."
      evidence="SYNTHESIS"
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Net unearned income N" label="Net unearned income N" value={s.N} min={-120} max={120} step={5} unit="dollars per day" onChange={(v) => setS({ ...s, N: v })} format={fmtN} />
        <StrictSliderField name="Selected wage w" label="Selected wage w" value={s.w} min={1} max={40} step={0.5} unit="dollars per hour" onChange={(v) => setS({ ...s, w: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...I72_DEFAULT })} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 24]}
          y={[0, 40]}
          xTicks={(wd) => thin(ticks(0, 24, 4), wd, 300)}
          yTicks={ticks(0, 40, 10)}
          xLabel="Hours of work h (per day)"
          yLabel="Wage w ($ per hour)"
          height={tall}
          label={`Labor supply for net unearned income N = ${s.N}: hours h = 12 − N/(2w) plotted as wage against hours, ${r.shape}.${wR !== null ? ` Reservation wage ${fixed(wR, 2)}: below it the worker does not work.` : ''}${wS !== null ? ` Below wage ${fixed(wS, 2)} subsistence is not affordable.` : ''} Selected wage ${s.w}: ${r.state === 'subsistence' ? 'no interior optimum' : `h = ${fixed(r.h, 2)}`}.`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 440)
            return (
              <g>
                {wR !== null ? <Area pts={[[0, 0], [24, 0], [24, wR], [0, wR]]} c={c} series="lib-c3" opacity={0.14} /> : null}
                {wS !== null ? <Area pts={[[0, 0], [24, 0], [24, wS], [0, wS]]} c={c} series="lib-c1" opacity={0.14} /> : null}
                {wR !== null ? (
                  <g>
                    <HRule c={c} y={wR} series="lib-c3" width={1.5} />
                    <Lbl c={c} at={[24, wR]} dx={-6} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                      {short ? `w_R = ${fixed(wR, 1)}` : `reservation wage ${fixed(wR, 2)}`}
                    </Lbl>
                    <Lbl c={c} at={[0, 0]} dx={8} dy={-6} size={11}>
                      not working
                    </Lbl>
                  </g>
                ) : null}
                {wS !== null ? (
                  <Lbl c={c} at={[24, 0]} dx={-6} dy={-6} anchor="end" series="lib-c1" bold size={11}>
                    {short ? 'no subsistence' : 'subsistence not affordable'}
                  </Lbl>
                ) : null}
                <ClipBox c={c}>
                  <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                {r.state !== 'subsistence' ? (
                  <g>
                    <VRule c={c} x={r.h} y0={0} y1={s.w} series="muted" dotted />
                    <HRule c={c} y={s.w} x0={0} x1={r.h} series="muted" dotted />
                    <ChartMarker c={c} at={[r.h, s.w]} series="lib-c2" size={6} />
                    <Lbl c={c} at={[r.h, s.w]} dx={r.h > 18 ? -9 : 9} dy={-9} anchor={r.h > 18 ? 'end' : 'start'} series="lib-c2" bold size={11}>
                      {`h = ${fixed(r.h, 2)}`}
                    </Lbl>
                  </g>
                ) : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Labor supply h = 12 − N/(2w)' },
          { series: 'lib-c2', text: 'Selected wage and its hours (dotted guides)' },
          ...(wR !== null ? [{ series: 'lib-c3' as const, text: 'Reservation wage N/24 and the band below it: not working' }] : []),
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Hours of work h" value={r.state === 'subsistence' ? '—' : fixed(r.h, 2)} sub="hours per day" emphasis />
        <Stat label="Leisure n = 24 − h" value={r.state === 'subsistence' ? '—' : fixed(r.leisure, 2)} sub="hours per day" />
        <Stat label="Elasticity ε = (12 − h)/h" value={r.elasticity === null ? '—' : fixed(r.elasticity, 2)} />
        <Stat label="Shape" value={r.shape} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {r.state === 'below-reservation' ? <p>below the reservation wage: h = 0</p> : null}
        {r.state === 'below-reservation' ? <p>not working: elasticity not defined</p> : null}
        {r.state === 'subsistence' ? <p>subsistence cannot be met: no interior optimum</p> : null}
        {r.state === 'interior' && r.h >= 24 ? <p>h = 24: no interior elasticity at the boundary</p> : null}
        {r.state === 'interior' && s.N === 0 ? <p>N = 0: hours are 12 at every wage (vertical supply)</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73Fig() {
  const P = F73_POINTS
  const names = ['A', 'B', 'C', 'D']
  return (
    <Fig
      id="f7-3"
      number="7.5"
      title="An individual's labor supply curve: up, vertical, then backward."
      note="Wage per hour on the vertical axis, weekly hours on the horizontal axis. The first three points follow the textbook example of a janitor earning 10 and then 15 dollars an hour; the last point is illustrative. The shape, not the exact numbers, is the point."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        x={[30, 55]}
        y={[5, 35]}
        xTicks={ticks(30, 55, 5)}
        yTicks={ticks(5, 35, 5)}
        xLabel="Hours per week"
        yLabel="Wage ($ per hour)"
        height={tall}
        label="Individual labor supply: piecewise-linear curve through A = (42, 10), B = (48, 15), C = (48, 20) and D = (44, 30). From A to B the substitution effect dominates (upward), from B to C the effects offset (vertical), from C to D the income effect dominates (backward-bending)."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <Trace pts={P} c={c} series="lib-c1" width={2.75} />
              {P.map((p, i) => (
                <g key={names[i]}>
                  <ChartMarker c={c} at={p} series="lib-c2" size={5} />
                  <Lbl c={c} at={p} dx={i === 0 ? -9 : i === 3 ? -9 : 9} dy={i === 2 ? 4 : i === 1 ? 14 : -8} anchor={i === 0 || i === 3 ? 'end' : 'start'} bold size={11}>
                    {short ? names[i] : `${names[i]} (${p[0]}, ${p[1]})`}
                  </Lbl>
                </g>
              ))}
              <Lbl c={c} at={[45, 12.5]} dx={-10} dy={10} anchor="end" series="lib-c1" bold size={11}>
                {short ? 'subst.' : F73_SEGMENTS[0]}
              </Lbl>
              <Lbl c={c} at={[48, 17.5]} dx={-10} dy={4} anchor="end" series="lib-c1" bold size={11}>
                {short ? 'offset' : F73_SEGMENTS[1]}
              </Lbl>
              <Lbl c={c} at={[46, 25]} dx={-10} dy={-2} anchor="end" series="lib-c1" bold size={11}>
                {short ? 'income' : F73_SEGMENTS[2]}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Reading
        items={[
          'A to B (upward): substitution effect dominates. B to C (vertical): effects offset. C to D (backward): income effect dominates.',
          'A = (42, 10), B = (48, 15) and C = (48, 20) follow the textbook example; D = (44, 30) is an illustrative point.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74Fig() {
  return (
    <Fig
      id="f7-4"
      number="7.6"
      title="A budget set with a tax above 20,000 dollars and a guarantee of 10,000 dollars."
      note="Hours per year of leisure are on the horizontal axis, so work decreases to the right. The tax lowers the price of leisure on the top segment from 20 to 16 dollars an hour. The guarantee makes every point to the right of 1,500 hours of leisure give the same consumption."
    >
      <ChartPlot
        x={[0, 2000]}
        y={[0, 40000]}
        xTicks={(wd) => thin(ticks(0, 2000, 500), wd, 300)}
        yTicks={ticks(0, 40000, 10000)}
        yFormat={(v) => v.toLocaleString('en-US')}
        xLabel="Leisure n (hours per year)"
        yLabel="Consumption c ($)"
        height={tall}
        label="Budget set of the labor-leisure choice. Original line c = 40,000 − 20n (dashed) from (0, 40,000) to (2,000, 0). New budget: c = 36,000 − 16n from (0, 36,000) to the kink at (1,000, 20,000), then the original slope down to (1,500, 10,000), then a flat plateau at 10,000 up to 2,000 hours of leisure."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <Trace pts={[[0, F74_ORIGINAL(0)], [2000, F74_ORIGINAL(2000)]]} c={c} series="lib-c3" width={2} dashed />
              <Trace pts={F74_PATH} c={c} series="lib-c1" width={3} />
              {F74_KINKS.map((p) => (
                <ChartMarker key={p[0]} c={c} at={p} series="lib-c2" size={5.5} />
              ))}
              <Lbl c={c} at={[500, 28000]} dx={10} dy={-8} series="lib-c1" bold size={11}>
                {short ? 'wage 16' : 'take-home wage 16'}
              </Lbl>
              <Lbl c={c} at={[1250, 15000]} dx={10} dy={-8} series="lib-c1" bold size={11}>
                wage 20
              </Lbl>
              <Lbl c={c} at={[1750, 10000]} dy={-9} anchor="middle" series="lib-c1" bold size={11}>
                {short ? '10,000' : 'guarantee 10,000'}
              </Lbl>
              <Lbl c={c} at={[1000, 20000]} dx={9} dy={-9} size={11}>
                kink
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c3', text: 'Original line c = 40,000 − 20n (dashed)' },
          { series: 'lib-c1', text: 'New budget set: take-home wage 16 above 20,000, wage 20 between, guarantee 10,000 flat' },
          { series: 'lib-c2', text: 'Kink (1,000, 20,000) and start of the plateau (1,500, 10,000)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

function F75Fig() {
  const E = F75_POINTS
  const S = (s0: number) => [[0, s0], [14, s0 + 14]] as [number, number][]
  const D = (d0: number) => [[0, d0], [14, d0 - 14]] as [number, number][]
  return (
    <Fig
      id="f7-5"
      number="7.7"
      title="Free trade and child labor: a demand shift and three possible supply shifts."
      note="Child labor is on the horizontal axis and the child wage on the vertical axis. Children who are not working are in school. The demand shift alone moves the market to L = 9; richer families shift supply inwards, and a large enough shift gives less child labor than before trade."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        x={[0, 14]}
        y={[0, 24]}
        xTicks={(wd) => thin(ticks(0, 14, 2), wd, 300)}
        yTicks={ticks(0, 24, 4)}
        xLabel="Child labor L (thousands of children working)"
        yLabel="Child wage w"
        height={tall}
        label="Market for child labor. Supply S1: w = 2 + L; demand D1: w = 14 − L; new demand D2: w = 20 − L (dashed); smaller inward supply shift S2: w = 5 + L; larger shift S3: w = 12 + L. Equilibria: E1 = (6, 8) before trade; (9, 11) with the demand shift alone; (7.5, 12.5) on S2 and D2; (4, 16) on S3 and D2. A dotted vertical guide at L = 6."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <VRule c={c} x={6} y0={0} y1={8} series="muted" dotted />
              <ClipBox c={c}>
                <Trace pts={S(F75.S1)} c={c} series="lib-c1" width={2.5} />
                <Trace pts={D(F75.D1)} c={c} series="lib-c2" width={2.5} />
                <Trace pts={D(F75.D2)} c={c} series="lib-c2" width={2.5} dashed />
                <Trace pts={S(F75.S2)} c={c} series="lib-c3" width={2.25} />
                <Trace pts={S(F75.S3)} c={c} series="lib-c4" width={2.25} />
              </ClipBox>
              <Lbl c={c} at={[12, 14]} dx={4} dy={-6} series="lib-c1" bold size={11}>
                S1
              </Lbl>
              <Lbl c={c} at={[11.5, 16.5]} dx={0} dy={-6} series="lib-c3" bold size={11}>
                S2
              </Lbl>
              <Lbl c={c} at={[9.5, 21.5]} dx={0} dy={-6} series="lib-c4" bold size={11}>
                S3
              </Lbl>
              <Lbl c={c} at={[1, 13]} dx={-2} dy={-6} series="lib-c2" bold size={11}>
                D1
              </Lbl>
              <Lbl c={c} at={[1.5, 18.5]} dx={-2} dy={-6} series="lib-c2" bold size={11}>
                D2
              </Lbl>
              {(['E1', 'Eno', 'E2', 'E3'] as const).map((k) => (
                <ChartMarker key={k} c={c} at={E[k]} series="lib-ink" size={5} />
              ))}
              <Lbl c={c} at={E.E1} dx={-9} dy={18} anchor="end" bold size={11}>
                {short ? 'L = 6' : 'L = 6, w = 8'}
              </Lbl>
              <Lbl c={c} at={E.Eno} dx={9} dy={14} bold size={11}>
                L = 9
              </Lbl>
              <Lbl c={c} at={E.E2} dx={9} dy={-9} bold size={11}>
                L = 7.5
              </Lbl>
              <Lbl c={c} at={E.E3} dx={9} dy={-9} bold size={11}>
                L = 4
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'S1: w = 2 + L (original supply)' },
          { series: 'lib-c2', text: 'D1: w = 14 − L; D2: w = 20 − L (dashed, after trade)' },
          { series: 'lib-c3', text: 'S2: w = 5 + L (small inward shift)' },
          { series: 'lib-c4', text: 'S3: w = 12 + L (large inward shift)' },
        ]}
      />
      <Reading items={['Equilibria: E1 = (6, 8) before trade; (9, 11) with demand alone; (7.5, 12.5) on S2; (4, 16) on S3.']} />
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'i7-2':
      return <I72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'f7-5':
      return <F75Fig />
    default:
      return null
  }
}
